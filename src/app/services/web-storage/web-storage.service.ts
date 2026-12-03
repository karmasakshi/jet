import { isPlatformBrowser } from '@angular/common';
import { DOCUMENT, inject, PLATFORM_ID, Service } from '@angular/core';
import { LocalStorageKey } from '@jet/enums/local-storage-key.enum';
import { SessionStorageKey } from '@jet/enums/session-storage-key.enum';
import { LoggerService } from '../logger/logger.service';

@Service()
export class WebStorageService {
  readonly #document = inject(DOCUMENT);
  readonly #platformId = inject(PLATFORM_ID);
  readonly #loggerService = inject(LoggerService);

  readonly #keyPrefix: string;
  readonly #localStorage: null | Storage;
  readonly #sessionStorage: null | Storage;

  public constructor() {
    this.#keyPrefix = `${import.meta.env.NG_APP_APP_ID}.`;

    this.#localStorage = this.#getStorage('localStorage');

    this.#sessionStorage = this.#getStorage('sessionStorage');

    this.#removeUnknownItems(this.#localStorage, Object.values(LocalStorageKey));

    this.#removeUnknownItems(this.#sessionStorage, Object.values(SessionStorageKey));

    this.#loggerService.logServiceInitialization('WebStorageService');
  }

  public clearLocalStorage(): void {
    this.#clearItems(this.#localStorage);
  }

  public clearSessionStorage(): void {
    this.#clearItems(this.#sessionStorage);
  }

  public getLocalStorageItem<T>(localStorageKey: LocalStorageKey): null | T {
    return this.#getItem<T>(this.#localStorage, localStorageKey);
  }

  public getSessionStorageItem<T>(sessionStorageKey: SessionStorageKey): null | T {
    return this.#getItem<T>(this.#sessionStorage, sessionStorageKey);
  }

  public removeLocalStorageItem(localStorageKey: LocalStorageKey): void {
    this.#removeItem(this.#localStorage, localStorageKey);
  }

  public removeSessionStorageItem(sessionStorageKey: SessionStorageKey): void {
    this.#removeItem(this.#sessionStorage, sessionStorageKey);
  }

  public setLocalStorageItem(localStorageKey: LocalStorageKey, value: unknown): void {
    this.#setItem(this.#localStorage, localStorageKey, value);
  }

  public setSessionStorageItem(sessionStorageKey: SessionStorageKey, value: unknown): void {
    this.#setItem(this.#sessionStorage, sessionStorageKey, value);
  }

  #clearItems(storage: null | Storage): void {
    try {
      this.#getAppKeys(storage).forEach((key) => storage?.removeItem(key));
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);
    }
  }

  #getAppKeys(storage: null | Storage): string[] {
    return Object.keys(storage ?? {}).filter((key) => key.startsWith(this.#keyPrefix));
  }

  #getItem<T>(storage: null | Storage, key: LocalStorageKey | SessionStorageKey): null | T {
    try {
      const serializedValue: null | string = storage?.getItem(this.#keyPrefix + key) ?? null;

      return serializedValue === null ? null : (JSON.parse(serializedValue) as T);
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);

      return null;
    }
  }

  #getStorage(webStorageName: 'localStorage' | 'sessionStorage'): null | Storage {
    if (!isPlatformBrowser(this.#platformId)) {
      return null;
    }

    try {
      return this.#document.defaultView?.[webStorageName] ?? null;
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);

      return null;
    }
  }

  #removeItem(storage: null | Storage, key: LocalStorageKey | SessionStorageKey): void {
    try {
      storage?.removeItem(this.#keyPrefix + key);
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);
    }
  }

  #removeUnknownItems(storage: null | Storage, knownKeys: string[]): void {
    try {
      const knownAppKeys: string[] = knownKeys.map((key) => this.#keyPrefix + key);

      this.#getAppKeys(storage)
        .filter((key) => !knownAppKeys.includes(key))
        .forEach((key) => storage?.removeItem(key));
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);
    }
  }

  #setItem(
    storage: null | Storage,
    key: LocalStorageKey | SessionStorageKey,
    value: unknown,
  ): void {
    if (value === undefined) {
      this.#removeItem(storage, key);

      return;
    }

    try {
      storage?.setItem(this.#keyPrefix + key, JSON.stringify(value));
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);
    }
  }
}
