import { BreakpointObserver } from '@angular/cdk/layout';
import {
  afterNextRender,
  computed,
  DestroyRef,
  DOCUMENT,
  effect,
  inject,
  Service,
  Signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { COLOR_SCHEME_OPTIONS } from '@jet/constants/color-scheme-options.constant';
import { DEFAULT_COLOR_SCHEME_OPTION } from '@jet/constants/default-color-scheme-option.constant';
import { DEFAULT_LANGUAGE_OPTION } from '@jet/constants/default-language-option.constant';
import { LANGUAGE_OPTIONS } from '@jet/constants/language-options.constant';
import { ColorSchemeOption } from '@jet/interfaces/color-scheme-option.interface';
import { LanguageOption } from '@jet/interfaces/language-option.interface';
import { ColorScheme } from '@jet/types/color-scheme.type';
import { Language } from '@jet/types/language.type';
import { TranslocoService } from '@jsverse/transloco';
import { LoggerService } from '../logger/logger.service';
import { SettingsService } from '../settings/settings.service';

@Service()
export class DocumentSettingsService {
  readonly #breakpointObserver = inject(BreakpointObserver);
  readonly #destroyRef = inject(DestroyRef);
  readonly #document = inject(DOCUMENT);
  readonly #meta = inject(Meta);
  readonly #translocoService = inject(TranslocoService);
  readonly #loggerService = inject(LoggerService);
  readonly #settingsService = inject(SettingsService);

  readonly #colorSchemeOption: Signal<ColorSchemeOption>;
  readonly #languageOption: Signal<LanguageOption>;

  public constructor() {
    this.#colorSchemeOption = computed(() => this.#settingsService.settings().colorSchemeOption);

    this.#languageOption = computed(() => this.#settingsService.settings().languageOption);

    afterNextRender(() => {
      this.#setPwaClass();
      this.#setPlatformClass();
    });

    this.#breakpointObserver
      .observe('(prefers-color-scheme: dark)')
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(() => {
        this.#setThemeColorMeta(this.#colorSchemeOption().value);
      });

    effect(
      () => {
        this.#loggerService.logEffectRun('languageOption');

        const languageOption: LanguageOption = this.#languageOption();

        untracked(() => {
          this.#setFontClass(languageOption.value);

          this.#setLanguage(languageOption.value);
        });
      },
      { debugName: 'languageOption' },
    );

    effect(
      () => {
        this.#loggerService.logEffectRun('colorSchemeOption');

        const colorSchemeOption: ColorSchemeOption = this.#colorSchemeOption();

        untracked(() => {
          this.#setColorScheme(colorSchemeOption.value);

          this.#setThemeColorMeta(colorSchemeOption.value);
        });
      },
      { debugName: 'colorSchemeOption' },
    );

    this.#loggerService.logServiceInitialization('DocumentSettingsService');
  }

  #disableUserScalable(): void {
    this.#meta.updateTag({
      content:
        'initial-scale=0.85, interactive-widget=resizes-visual, user-scalable=no, viewport-fit=cover, width=device-width',
      name: 'viewport',
    });
  }

  #setColorScheme(colorScheme: ColorScheme): void {
    const documentElement: HTMLElement = this.#document.documentElement;

    documentElement.classList.remove(...COLOR_SCHEME_OPTIONS.map((i) => `jet-${i.value}`));

    if (colorScheme === DEFAULT_COLOR_SCHEME_OPTION.value) {
      return;
    }

    documentElement.classList.add(`jet-${colorScheme}`);
  }

  #setFontClass(language: Language): void {
    const body: HTMLElement = this.#document.body;

    body.classList.remove(...LANGUAGE_OPTIONS.map((i) => `jet-${i.value}`));

    if (language === DEFAULT_LANGUAGE_OPTION.value) {
      return;
    }

    body.classList.add(`jet-${language}`);
  }

  #setLanguage(language: Language): void {
    this.#document.documentElement.lang = language;

    this.#translocoService.setActiveLang(language);
  }

  #setPlatformClass(): void {
    const platform = this.#document.defaultView?.navigator.platform ?? '';

    const platformClass = ((): null | string => {
      if (/mac/i.test(platform)) {
        return 'macos';
      }

      if (/win/i.test(platform)) {
        return 'windows';
      }

      if (/linux/i.test(platform)) {
        return 'linux';
      }

      if (/android/i.test(platform)) {
        return 'android';
      }

      if (/iphone|ipad|ipod/i.test(platform)) {
        return 'ios';
      }

      return null;
    })();

    if (platformClass !== null) {
      this.#document.body.classList.add(`jet-${platformClass}`);
    }
  }

  #setPwaClass(): void {
    if (!this.#breakpointObserver.isMatched('(display-mode: standalone)')) {
      return;
    }

    this.#document.body.classList.add('jet-pwa');
    this.#disableUserScalable();
  }

  #setThemeColorMeta(colorScheme: ColorScheme): void {
    const systemColorScheme: ColorScheme = this.#breakpointObserver.isMatched(
      '(prefers-color-scheme: dark)',
    )
      ? 'dark'
      : 'light';

    const resolvedColorScheme: ColorScheme =
      colorScheme === 'automatic' ? systemColorScheme : colorScheme;

    const colorSchemeOption: ColorSchemeOption =
      COLOR_SCHEME_OPTIONS.find((i) => i.value === resolvedColorScheme) ??
      DEFAULT_COLOR_SCHEME_OPTION;

    this.#meta.updateTag({ content: colorSchemeOption.themeColor, name: 'theme-color' });
  }
}
