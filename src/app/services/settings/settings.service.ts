import { computed, effect, inject, Service, signal, Signal, WritableSignal } from '@angular/core';
import { COLOR_SCHEME_OPTIONS } from '@jet/constants/color-scheme-options.constant';
import { DEFAULT_SETTINGS } from '@jet/constants/default-settings.constant';
import { LANGUAGE_OPTIONS } from '@jet/constants/language-options.constant';
import { LocalStorageKey } from '@jet/enums/local-storage-key.enum';
import { DistilledSettings } from '@jet/interfaces/distilled-settings.interface';
import { Settings } from '@jet/interfaces/settings.interface';
import { Direction } from '@jet/types/direction.type';
import { LoggerService } from '../logger/logger.service';
import { WebStorageService } from '../web-storage/web-storage.service';

@Service()
export class SettingsService {
  readonly #loggerService = inject(LoggerService);
  readonly #webStorageService = inject(WebStorageService);

  readonly #settings: WritableSignal<Settings>;

  public readonly direction: Signal<Direction>;
  public readonly settings: Signal<Settings>;

  public constructor() {
    const distilledSettings: null | Partial<DistilledSettings> =
      this.#webStorageService.getLocalStorageItem<Partial<DistilledSettings>>(
        LocalStorageKey.DistilledSettings,
      );

    this.#settings = signal(this.#toSettings(distilledSettings));

    this.direction = computed(() => this.#settings().languageOption.direction);

    this.settings = this.#settings.asReadonly();

    effect(
      () => {
        this.#loggerService.logEffectRun('distilledSettings');

        const distilledSettings: DistilledSettings = this.#toDistilledSettings(this.#settings());

        this.#webStorageService.setLocalStorageItem(
          LocalStorageKey.DistilledSettings,
          distilledSettings,
        );
      },
      { debugName: 'distilledSettings' },
    );

    this.#loggerService.logServiceInitialization('SettingsService');
  }

  public updateSettings(partialSettings: Partial<Settings>): void {
    this.#settings.update((settings) => ({ ...settings, ...partialSettings }));
  }

  #toSettings(distilledSettings: null | Partial<DistilledSettings>): Settings {
    return {
      colorSchemeOption:
        COLOR_SCHEME_OPTIONS.find(
          (colorSchemeOption) => colorSchemeOption.value === distilledSettings?.colorScheme,
        ) ?? DEFAULT_SETTINGS.colorSchemeOption,
      languageOption:
        LANGUAGE_OPTIONS.find(
          (languageOption) => languageOption.value === distilledSettings?.language,
        ) ?? DEFAULT_SETTINGS.languageOption,
    };
  }

  #toDistilledSettings(settings: Settings): DistilledSettings {
    return {
      colorScheme: settings.colorSchemeOption.value,
      language: settings.languageOption.value,
    };
  }
}
