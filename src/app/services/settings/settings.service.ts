import { computed, effect, inject, Service, signal, Signal, WritableSignal } from '@angular/core';
import { COLOR_SCHEME_OPTIONS } from '@jet/constants/color-scheme-options.constant';
import { DEFAULT_SETTINGS } from '@jet/constants/default-settings.constant';
import { LANGUAGE_OPTIONS } from '@jet/constants/language-options.constant';
import { LocalStorageKey } from '@jet/enums/local-storage-key.enum';
import { Settings } from '@jet/interfaces/settings.interface';
import { StoredSettings } from '@jet/interfaces/stored-settings.interface';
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
    const storedSettings: null | Partial<StoredSettings> =
      this.#webStorageService.getLocalStorageItem<Partial<StoredSettings>>(
        LocalStorageKey.StoredSettings,
      );

    this.#settings = signal(this.#toSettings(storedSettings));

    this.direction = computed(() => this.#settings().languageOption.direction);

    this.settings = this.#settings.asReadonly();

    effect(
      () => {
        this.#loggerService.logEffectRun('storedSettings');

        const storedSettings: StoredSettings = this.#toStoredSettings(this.#settings());

        this.#webStorageService.setLocalStorageItem(LocalStorageKey.StoredSettings, storedSettings);
      },
      { debugName: 'storedSettings' },
    );

    this.#loggerService.logServiceInitialization('SettingsService');
  }

  public updateSettings(partialSettings: Partial<Settings>): void {
    this.#settings.update((settings) => ({ ...settings, ...partialSettings }));
  }

  #toSettings(storedSettings: null | Partial<StoredSettings>): Settings {
    return {
      colorSchemeOption:
        COLOR_SCHEME_OPTIONS.find(
          (colorSchemeOption) => colorSchemeOption.value === storedSettings?.colorScheme,
        ) ?? DEFAULT_SETTINGS.colorSchemeOption,
      languageOption:
        LANGUAGE_OPTIONS.find(
          (languageOption) => languageOption.value === storedSettings?.language,
        ) ?? DEFAULT_SETTINGS.languageOption,
    };
  }

  #toStoredSettings(settings: Settings): StoredSettings {
    return {
      colorScheme: settings.colorSchemeOption.value,
      language: settings.languageOption.value,
    };
  }
}
