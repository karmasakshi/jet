import { DestroyRef, DOCUMENT, inject, reflectComponentType, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PRIMARY_OUTLET, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { PageMetadata } from '@jet/interfaces/page-metadata.interface';
import { TranslocoService } from '@jsverse/transloco';
import { catchError, of, Subscription, switchMap } from 'rxjs';
import { WebSite, WithContext } from 'schema-dts';
import { LoggerService } from '../logger/logger.service';

const DEFAULT_PAGE_METADATA: Omit<PageMetadata, 'description' | 'title'> = {
  noIndex: false,
  og: { image: new URL('/og-image.jpg', import.meta.env.NG_APP_APP_URL).href, type: 'website' },
  twitter: { card: 'summary_large_image' },
};
const SITE_NAME = 'Jet';
const DEFAULT_METADATA_KEY = 'constants.page-metadata';

/* eslint-disable @typescript-eslint/naming-convention */
const WEBSITE_JSON_LD: WithContext<WebSite> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: new URL('/', import.meta.env.NG_APP_APP_URL).href,
};
/* eslint-enable @typescript-eslint/naming-convention */

@Service()
export class PageMetadataService extends TitleStrategy {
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
    this.#loggerService.logServiceInitialization('PageMetadataService');
  }

  public override updateTitle(routerStateSnapshot: RouterStateSnapshot): void {
    let route = routerStateSnapshot.root;
    let pageMetadata: Partial<PageMetadata> | undefined;
    let component = route.component;

    while (true) {
      pageMetadata = route.data['pageMetadata'] ?? pageMetadata;
      component = route.component ?? component;
      const child = route.children.find((candidate) => candidate.outlet === PRIMARY_OUTLET);
      if (!child) break;
      route = child;
    }

    const componentKey = component
      ? reflectComponentType(component)?.selector.replace(/^jet-/, '')
      : undefined;
    const metadataKeys = [DEFAULT_METADATA_KEY];
    if (componentKey) metadataKeys.push(`${componentKey}.page-metadata`);
    const routeTitle = this.buildTitle(routerStateSnapshot);
    const image = pageMetadata?.og?.image ?? DEFAULT_PAGE_METADATA.og.image;
    const url = new URL(routerStateSnapshot.url, import.meta.env.NG_APP_APP_URL);
    url.search = '';
    url.hash = '';

    this.#translationSubscription?.unsubscribe();
    this.#translationSubscription = this.#translocoService.langChanges$
      .pipe(
        switchMap((language) =>
          this.#translocoService
            .selectTranslateObject<Pick<Partial<PageMetadata>, 'description' | 'title'>>(
              metadataKeys,
              {},
              language,
            )
            .pipe(catchError(() => of([]))),
        ),
      )
      .subscribe(([defaultMetadata, localizedMetadata]) => {
        this.#updateTitle(
          pageMetadata?.title ??
            localizedMetadata?.title ??
            routeTitle ??
            defaultMetadata?.title ??
            SITE_NAME,
        );
        this.#updateDescription(
          pageMetadata?.description ??
            localizedMetadata?.description ??
            defaultMetadata?.description ??
            '',
        );
      });
    this.#updateCanonical(url.href);
    this.#updateWebsiteJsonLd(url.pathname === '/');
    this.#updateNoIndex(pageMetadata?.noIndex ?? DEFAULT_PAGE_METADATA.noIndex);
    this.#updateOpenGraphImage(image);
    this.#updateOpenGraphType(pageMetadata?.og?.type ?? DEFAULT_PAGE_METADATA.og.type);
    this.#updateOpenGraphSiteName(SITE_NAME);
    this.#updateTwitterCard(pageMetadata?.twitter?.card ?? DEFAULT_PAGE_METADATA.twitter.card);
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
    if (!existing) this.#document.head.appendChild(link);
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
    if (!existing) this.#document.head.appendChild(script);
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

  #updateTwitterCard(card: PageMetadata['twitter']['card']): void {
    this.#meta.updateTag({ content: card, name: 'twitter:card' });
  }
}
