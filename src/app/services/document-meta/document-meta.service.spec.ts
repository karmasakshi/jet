import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { DocumentMeta } from '@jet/interfaces/document-meta.interface';
import { TranslocoService, TranslocoTestingModule } from '@jsverse/transloco';
import { DocumentMetaService } from './document-meta.service';

const englishDocumentMeta = { description: 'Test description', title: 'Test title' };
const arabicDocumentMeta = { description: 'وصف تجريبي', title: 'عنوان تجريبي' };
const pageKey = 'test-page';
const documentMetaKey = 'document-meta';
const descriptionKey = `${pageKey}.${documentMetaKey}.description`;
const titleKey = `${pageKey}.${documentMetaKey}.title`;
const translations = {
  ar: {
    constants: {
      [documentMetaKey]: { description: 'الوصف الافتراضي', title: 'العنوان الافتراضي' },
    },
    [pageKey]: { [documentMetaKey]: arabicDocumentMeta },
  },
  en: {
    constants: {
      [documentMetaKey]: { description: 'Default description', title: 'Default title' },
    },
    [pageKey]: { [documentMetaKey]: englishDocumentMeta },
  },
};

@Component({ selector: 'jet-test-page', template: '' })
class TestPageComponent {}

describe('DocumentMetaService', () => {
  it('removes the robots tag when navigating to an indexable page', async () => {
    TestBed.configureTestingModule({
      imports: [
        TranslocoTestingModule.forRoot({
          langs: translations,
          translocoConfig: { availableLangs: ['ar', 'en'] },
        }),
      ],
      providers: [
        provideRouter([
          {
            component: TestPageComponent,
            data: { documentMeta: { noIndex: true } },
            path: 'hidden',
          },
          { component: TestPageComponent, path: 'profile' },
        ]),
        { provide: TitleStrategy, useExisting: DocumentMetaService },
      ],
    });

    const harness = await RouterTestingHarness.create('/hidden');
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );

    await harness.navigateByUrl('/profile');
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
    expect(document.title).toBe('Default title');
  });

  it('applies Open Graph overrides and derives the canonical from the route', async () => {
    const image = 'https://cdn.example.com/profile.jpg';
    const documentMeta: Partial<DocumentMeta> = { og: { image, type: 'profile' } };
    TestBed.configureTestingModule({
      imports: [
        TranslocoTestingModule.forRoot({
          langs: translations,
          translocoConfig: { availableLangs: ['ar', 'en'] },
        }),
      ],
      providers: [
        provideRouter([
          {
            component: TestPageComponent,
            data: { descriptionKey, documentMeta, titleKey },
            path: 'profile',
          },
        ]),
        { provide: TitleStrategy, useExisting: DocumentMetaService },
      ],
    });

    await RouterTestingHarness.create('/profile?ref=email#bio');
    expect(document.title).toBe(englishDocumentMeta.title);
    TestBed.inject(TranslocoService).setActiveLang('ar');
    expect(document.title).toBe(arabicDocumentMeta.title);
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      arabicDocumentMeta.description,
    );
    expect(document.head.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe(
      'profile',
    );
    expect(document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      image,
    );
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      new URL('/profile', import.meta.env.NG_APP_APP_URL).href,
    );
  });
});
