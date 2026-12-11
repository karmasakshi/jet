import { computed, signal, Signal, WritableSignal } from '@angular/core';
import { COLOR_SCHEME_OPTIONS } from '@jet/constants/color-scheme-options.constant';
import { DEFAULT_SETTINGS } from '@jet/constants/default-settings.constant';
import { LANGUAGE_OPTIONS } from '@jet/constants/language-options.constant';
import { DistilledSettings } from '@jet/interfaces/distilled-settings.interface';
import { Settings } from '@jet/interfaces/settings.interface';
import { Direction } from '@jet/types/direction.type';

export class SettingsServiceMock {
  readonly #settings: WritableSignal<Settings>;

  public readonly direction: Signal<Direction>;
  public readonly settings: Signal<Settings>;

  public constructor() {
    this.#settings = signal(this.#toSettings(null));

    this.direction = computed(() => this.#settings().languageOption.direction);

    this.settings = this.#settings.asReadonly();
  }

  public updateSettings(_partialSettings: Partial<Settings>): void {
    // Do nothing
  }

  #toSettings(distilledSettings: null | Partial<DistilledSettings>): Settings {
    return {
      colorSchemeOption:
        COLOR_SCHEME_OPTIONS.find((i) => i.value === distilledSettings?.colorScheme) ??
        DEFAULT_SETTINGS.colorSchemeOption,
      languageOption:
        LANGUAGE_OPTIONS.find((i) => i.value === distilledSettings?.language) ??
        DEFAULT_SETTINGS.languageOption,
    };
  }
}
