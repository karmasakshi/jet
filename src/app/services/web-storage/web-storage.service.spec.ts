import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LocalStorageKey } from '@jet/enums/local-storage-key.enum';
import { LoggerService } from '../logger/logger.service';
import { LoggerServiceMock } from '../logger/logger.service.mock';
import { WebStorageService } from './web-storage.service';

describe('WebStorageService', () => {
  let service: WebStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: LoggerService, useClass: LoggerServiceMock }],
    });
    service = TestBed.inject(WebStorageService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    sessionStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should clear only app keys from local storage', () => {
    service.setLocalStorageItem(LocalStorageKey.DistilledSettings, {});
    localStorage.setItem('other-key', 'value');

    service.clearLocalStorage();

    expect(service.getLocalStorageItem(LocalStorageKey.DistilledSettings)).toBeNull();
    expect(localStorage.getItem('other-key')).toBe('value');
  });

  it('should clear only app keys from session storage', () => {
    sessionStorage.setItem(`${import.meta.env.NG_APP_APP_ID}.key`, 'value');
    sessionStorage.setItem('other-key', 'value');

    service.clearSessionStorage();

    expect(sessionStorage.getItem(`${import.meta.env.NG_APP_APP_ID}.key`)).toBeNull();
    expect(sessionStorage.getItem('other-key')).toBe('value');
  });

  it('should remove unknown app keys on initialization', () => {
    localStorage.setItem(`${import.meta.env.NG_APP_APP_ID}.removed-key`, 'value');
    localStorage.setItem(
      `${import.meta.env.NG_APP_APP_ID}.${LocalStorageKey.DistilledSettings}`,
      '{}',
    );
    localStorage.setItem('other-key', 'value');
    sessionStorage.setItem(`${import.meta.env.NG_APP_APP_ID}.removed-key`, 'value');

    TestBed.runInInjectionContext(() => new WebStorageService());

    expect(localStorage.getItem(`${import.meta.env.NG_APP_APP_ID}.removed-key`)).toBeNull();
    expect(
      localStorage.getItem(`${import.meta.env.NG_APP_APP_ID}.${LocalStorageKey.DistilledSettings}`),
    ).toBe('{}');
    expect(localStorage.getItem('other-key')).toBe('value');
    expect(sessionStorage.getItem(`${import.meta.env.NG_APP_APP_ID}.removed-key`)).toBeNull();
  });

  it('should not throw when storage is full', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage is full', 'QuotaExceededError');
    });

    expect(() => service.setLocalStorageItem(LocalStorageKey.DistilledSettings, {})).not.toThrow();
  });

  it('should return null when reading throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Storage is unavailable', 'SecurityError');
    });

    expect(service.getLocalStorageItem(LocalStorageKey.DistilledSettings)).toBeNull();
  });

  it('should not throw when removing or clearing throws', () => {
    service.setLocalStorageItem(LocalStorageKey.DistilledSettings, {});
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new DOMException('Storage is unavailable', 'SecurityError');
    });

    expect(() => service.removeLocalStorageItem(LocalStorageKey.DistilledSettings)).not.toThrow();
    expect(() => service.clearLocalStorage()).not.toThrow();
  });

  it('should remove the item when setting undefined', () => {
    service.setLocalStorageItem(LocalStorageKey.DistilledSettings, {});

    service.setLocalStorageItem(LocalStorageKey.DistilledSettings, undefined);

    expect(service.getLocalStorageItem(LocalStorageKey.DistilledSettings)).toBeNull();
    expect(
      localStorage.getItem(`${import.meta.env.NG_APP_APP_ID}.${LocalStorageKey.DistilledSettings}`),
    ).toBeNull();
  });

  it('should return null for a value that is not JSON', () => {
    localStorage.setItem(
      `${import.meta.env.NG_APP_APP_ID}.${LocalStorageKey.DistilledSettings}`,
      '{',
    );

    expect(service.getLocalStorageItem(LocalStorageKey.DistilledSettings)).toBeNull();
  });

  it('should not read or write when storage is blocked', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('Storage is blocked', 'SecurityError');
    });

    const blockedService = TestBed.runInInjectionContext(() => new WebStorageService());

    expect(() =>
      blockedService.setLocalStorageItem(LocalStorageKey.DistilledSettings, {}),
    ).not.toThrow();
    expect(blockedService.getLocalStorageItem(LocalStorageKey.DistilledSettings)).toBeNull();
    expect(() => blockedService.clearLocalStorage()).not.toThrow();
  });
});

describe('WebStorageService on the server', () => {
  let service: WebStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: LoggerService, useClass: LoggerServiceMock },
        { provide: PLATFORM_ID, useValue: 'server' },
      ],
    });
    service = TestBed.inject(WebStorageService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should not read or write storage', () => {
    localStorage.setItem(
      `${import.meta.env.NG_APP_APP_ID}.${LocalStorageKey.DistilledSettings}`,
      '{}',
    );

    service.setLocalStorageItem(LocalStorageKey.LastUpdateCheckTimestamp, 'value');

    expect(service.getLocalStorageItem(LocalStorageKey.DistilledSettings)).toBeNull();
    expect(
      localStorage.getItem(
        `${import.meta.env.NG_APP_APP_ID}.${LocalStorageKey.LastUpdateCheckTimestamp}`,
      ),
    ).toBeNull();
  });
});
