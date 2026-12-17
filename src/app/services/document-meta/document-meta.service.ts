import { DestroyRef, DOCUMENT, inject, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PRIMARY_OUTLET, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { catchError, of, Subscription, switchMap } from 'rxjs';
import { WebSite, WithContext } from 'schema-dts';
import { LoggerService } from '../logger/logger.service';

interface DocumentMeta {
  description: string;
  noIndex: boolean;
  og: { image: string; type: string };
  title: string;
  twitter: { card: 'app' | 'player' | 'summary_large_image' | 'summary' };
}

const DEFAULT_DOCUMENT_META: Omit<DocumentMeta, 'description' | 'title'> = {
  noIndex: false,
  og: { image: new URL('/og-image.jpg', import.meta.env.NG_APP_APP_URL).href, type: 'website' },
  twitter: { card: 'summary_large_image' },
};
const DEFAULT_DESCRIPTION_KEY = marker('constants.document-meta.description');
const DEFAULT_TITLE_KEY = marker('constants.document-meta.title');
const SITE_NAME = 'Jet';

const WEBSITE_JSON_LD: WithContext<WebSite> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: new URL('/', import.meta.env.NG_APP_APP_URL).href,
};

@Service()
export class DocumentMetaService extends TitleStrategy {
  readonly #destroyRef = inject(DestroyRef);
  readonly #document = inject(DOCUMENT);
  readonly #meta = inject(Meta);
  readonly #title = inject(Title);
  readonly #translocoService = inject(TranslocoService);
  readonly #loggerService = inject(LoggerService);

  #translationSubscription: Subscription | undefined;

  public constructor() {
    super();

    this.#translationSubscription = undefined;
    this.#destroyRef.onDestroy(() => this.#translationSubscription?.unsubscribe());
    this.#loggerService.logServiceInitialization('DocumentMetaService');
  }

  public override updateTitle(routerStateSnapshot: RouterStateSnapshot): void {
    let route = routerStateSnapshot.root;
    let documentMeta: Partial<DocumentMeta> | undefined;
    let descriptionKey: string = DEFAULT_DESCRIPTION_KEY;
    let titleKey: string = DEFAULT_TITLE_KEY;

    while (true) {
      documentMeta = route.data['documentMeta'] ?? documentMeta;
      descriptionKey = route.data['descriptionKey'] ?? descriptionKey;
      titleKey = route.data['titleKey'] ?? titleKey;
      const child = route.children.find((i) => i.outlet === PRIMARY_OUTLET);
      if (!child) {
        break;
      }
      route = child;
    }

    const routeTitle = this.buildTitle(routerStateSnapshot);
    const image = documentMeta?.og?.image ?? DEFAULT_DOCUMENT_META.og.image;
    const url = new URL(routerStateSnapshot.url, import.meta.env.NG_APP_APP_URL);
    url.search = '';
    url.hash = '';

    this.#translationSubscription?.unsubscribe();
    this.#translationSubscription = this.#translocoService.langChanges$
      .pipe(
        switchMap((language) =>
          this.#translocoService
            .selectTranslate<string[]>([titleKey, descriptionKey], {}, language)
            .pipe(catchError(() => of([]))),
        ),
      )
      .subscribe(([translatedTitle, translatedDescription]) => {
        this.#updateTitle(documentMeta?.title ?? routeTitle ?? translatedTitle ?? SITE_NAME);
        this.#updateDescription(documentMeta?.description ?? translatedDescription ?? '');
      });
    this.#updateCanonical(url.href);
    this.#updateWebsiteJsonLd(url.pathname === '/');
    this.#updateNoIndex(documentMeta?.noIndex ?? DEFAULT_DOCUMENT_META.noIndex);
    this.#updateOpenGraphImage(image);
    this.#updateOpenGraphType(documentMeta?.og?.type ?? DEFAULT_DOCUMENT_META.og.type);
    this.#updateOpenGraphSiteName(SITE_NAME);
    this.#updateTwitterCard(documentMeta?.twitter?.card ?? DEFAULT_DOCUMENT_META.twitter.card);
  }

  #updateTitle(title: string): void {
    this.#title.setTitle(title);
    this.#meta.updateTag({ content: title, property: 'og:title' });
  }

  #updateDescription(description: string): void {
    this.#meta.updateTag({ content: description, name: 'description' });
    this.#meta.updateTag({ content: description, property: 'og:description' });
  }

  #updateCanonical(url: string): void {
    const existing = this.#document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const link = existing ?? this.#document.createElement('link');
    link.rel = 'canonical';
    link.href = url;
    if (!existing) {
      this.#document.head.appendChild(link);
    }
    this.#meta.updateTag({ content: url, property: 'og:url' });
  }

  #updateWebsiteJsonLd(isHomePage: boolean): void {
    const existing = this.#document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"]',
    );
    if (!isHomePage) {
      existing?.remove();
      return;
    }

    const script = existing ?? this.#document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(WEBSITE_JSON_LD).replaceAll('<', '\\u003c');
    if (!existing) {
      this.#document.head.appendChild(script);
    }
  }

  #updateNoIndex(noIndex: boolean): void {
    if (noIndex) {
      this.#meta.updateTag({ content: 'noindex', name: 'robots' });
    } else {
      this.#meta.removeTag('name="robots"');
    }
  }

  #updateOpenGraphImage(image: string): void {
    this.#meta.updateTag({ content: image, property: 'og:image' });
  }

  #updateOpenGraphType(type: string): void {
    this.#meta.updateTag({ content: type, property: 'og:type' });
  }

  #updateOpenGraphSiteName(siteName: string): void {
    this.#meta.updateTag({ content: siteName, property: 'og:site_name' });
  }

  #updateTwitterCard(card: DocumentMeta['twitter']['card']): void {
    this.#meta.updateTag({ content: card, name: 'twitter:card' });
  }
}
