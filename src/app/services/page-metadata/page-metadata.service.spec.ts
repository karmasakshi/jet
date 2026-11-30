import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PageMetadata } from '@jet/interfaces/page-metadata.interface';
import { TranslocoService, TranslocoTestingModule } from '@jsverse/transloco';
import { PageMetadataService } from './page-metadata.service';

const englishMetadata = { description: 'Test description', title: 'Test title' };
const arabicMetadata = { description: 'وصف تجريبي', title: 'عنوان تجريبي' };
const metadataKey = 'page-metadata';
const componentKey = 'test-page';
const translations = {
  ar: {
    [componentKey]: { [metadataKey]: arabicMetadata },
    constants: { [metadataKey]: { description: 'الوصف الافتراضي', title: 'العنوان الافتراضي' } },
  },
  en: {
    [componentKey]: { [metadataKey]: englishMetadata },
    constants: { [metadataKey]: { description: 'Default description', title: 'Default title' } },
  },
};

@Component({ selector: 'jet-test-page', template: '' })
class TestPageComponent {}

describe('PageMetadataService', () => {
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
            data: { pageMetadata: { noIndex: true } },
            path: 'hidden',
          },
          { component: TestPageComponent, path: 'profile' },
        ]),
        { provide: TitleStrategy, useExisting: PageMetadataService },
      ],
    });

    const harness = await RouterTestingHarness.create('/hidden');
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );

    await harness.navigateByUrl('/profile');
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
  });

  it('applies Open Graph overrides and derives the canonical from the route', async () => {
    const image = 'https://cdn.example.com/profile.jpg';
    const pageMetadata: Partial<PageMetadata> = { og: { image, type: 'profile' } };
    TestBed.configureTestingModule({
      imports: [
        TranslocoTestingModule.forRoot({
          langs: translations,
          translocoConfig: { availableLangs: ['ar', 'en'] },
        }),
      ],
      providers: [
        provideRouter([{ component: TestPageComponent, data: { pageMetadata }, path: 'profile' }]),
        { provide: TitleStrategy, useExisting: PageMetadataService },
      ],
    });

    await RouterTestingHarness.create('/profile?ref=email#bio');
    expect(document.title).toBe(englishMetadata.title);
    TestBed.inject(TranslocoService).setActiveLang('ar');
    expect(document.title).toBe(arabicMetadata.title);
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      arabicMetadata.description,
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
