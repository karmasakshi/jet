import { computed, effect, inject, Service, signal, Signal, WritableSignal } from '@angular/core';
import { DEFAULT_SETTINGS } from '@jet/constants/default-settings.constant';
import { LocalStorageKey } from '@jet/enums/local-storage-key.enum';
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
    this.#settings = signal({
      ...DEFAULT_SETTINGS,
      ...this.#webStorageService.getLocalStorageItem<Settings>(LocalStorageKey.Settings),
    });

    this.direction = computed(() => this.#settings().languageOption.direction);

    this.settings = this.#settings.asReadonly();

    effect(
      () => {
        this.#loggerService.logEffectRun('settings');

        const settings = this.#settings();

        this.#webStorageService.setLocalStorageItem(LocalStorageKey.Settings, settings);
      },
      { debugName: 'settings' },
    );

    this.#loggerService.logServiceInitialization('SettingsService');
  }

  public updateSettings(partialSettings: Partial<Settings>): void {
    this.#settings.update((settings) => ({ ...settings, ...partialSettings }));
  }
}
