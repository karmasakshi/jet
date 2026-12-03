import { DOCUMENT, inject, Service } from '@angular/core';
import { LocalStorageKey } from '@jet/enums/local-storage-key.enum';
import { SessionStorageKey } from '@jet/enums/session-storage-key.enum';
import { LoggerService } from '../logger/logger.service';

@Service()
export class WebStorageService {
  readonly #document = inject(DOCUMENT);
  readonly #loggerService = inject(LoggerService);

  readonly #namespace = `${import.meta.env.NG_APP_APP_ID}`;

  public constructor() {
    this.#loggerService.logServiceInitialization('WebStorageService');
  }

  public clearLocalStorage(): void {
    this.#clearItems('localStorage');
  }

  public clearSessionStorage(): void {
    this.#clearItems('sessionStorage');
  }

  public getLocalStorageItem<T>(localStorageKey: LocalStorageKey): null | T {
    return this.#getItem<T>('localStorage', localStorageKey);
  }

  public getSessionStorageItem<T>(sessionStorageKey: SessionStorageKey): null | T {
    return this.#getItem<T>('sessionStorage', sessionStorageKey);
  }

  public removeLocalStorageItem(localStorageKey: LocalStorageKey): void {
    this.#removeItem('localStorage', localStorageKey);
  }

  public removeSessionStorageItem(sessionStorageKey: SessionStorageKey): void {
    this.#removeItem('sessionStorage', sessionStorageKey);
  }

  public setLocalStorageItem(localStorageKey: LocalStorageKey, value: unknown): void {
    this.#setItem('localStorage', localStorageKey, value);
  }

  public setSessionStorageItem(sessionStorageKey: SessionStorageKey, value: unknown): void {
    this.#setItem('sessionStorage', sessionStorageKey, value);
  }

  #clearItems(webStorageName: 'localStorage' | 'sessionStorage'): void {
    try {
      const storage: Storage | undefined = this.#document.defaultView?.[webStorageName];

      if (!storage) {
        return;
      }

      const keyPrefix = `${this.#namespace}.`;

      Object.keys(storage)
        .filter((key) => key.startsWith(keyPrefix))
        .forEach((key) => storage.removeItem(key));
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);
    }
  }

  #getKey(key: LocalStorageKey | SessionStorageKey): string {
    return `${this.#namespace}.${key}`;
  }

  #getItem<T>(
    webStorageName: 'localStorage' | 'sessionStorage',
    key: LocalStorageKey | SessionStorageKey,
  ): null | T {
    try {
      const serializedValue: null | string =
        this.#document.defaultView?.[webStorageName].getItem(this.#getKey(key)) ?? null;

      return serializedValue === null ? null : (JSON.parse(serializedValue) as T);
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);

      return null;
    }
  }

  #removeItem(
    webStorageName: 'localStorage' | 'sessionStorage',
    key: LocalStorageKey | SessionStorageKey,
  ): void {
    try {
      this.#document.defaultView?.[webStorageName].removeItem(this.#getKey(key));
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);
    }
  }

  #setItem(
    webStorageName: 'localStorage' | 'sessionStorage',
    key: LocalStorageKey | SessionStorageKey,
    value: unknown,
  ): void {
    try {
      this.#document.defaultView?.[webStorageName].setItem(
        this.#getKey(key),
        JSON.stringify(value),
      );
    } catch (exception: unknown) {
      this.#loggerService.logException(exception);
    }
  }
}
