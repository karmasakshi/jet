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
    service.setLocalStorageItem(LocalStorageKey.Settings, {});
    localStorage.setItem('other-key', 'value');

    service.clearLocalStorage();

    expect(service.getLocalStorageItem(LocalStorageKey.Settings)).toBeNull();
    expect(localStorage.getItem('other-key')).toBe('value');
  });

  it('should clear only app keys from session storage', () => {
    sessionStorage.setItem(`${import.meta.env.NG_APP_APP_ID}.key`, 'value');
    sessionStorage.setItem('other-key', 'value');

    service.clearSessionStorage();

    expect(sessionStorage.getItem(`${import.meta.env.NG_APP_APP_ID}.key`)).toBeNull();
    expect(sessionStorage.getItem('other-key')).toBe('value');
  });

  it('should not throw when storage is full', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage is full', 'QuotaExceededError');
    });

    expect(() => service.setLocalStorageItem(LocalStorageKey.Settings, {})).not.toThrow();
  });

  it('should return null when storage is blocked', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('Storage is blocked', 'SecurityError');
    });

    expect(service.getLocalStorageItem(LocalStorageKey.Settings)).toBeNull();
    expect(() => service.clearLocalStorage()).not.toThrow();
  });

  it('should return null for a value that is not JSON', () => {
    localStorage.setItem(`${import.meta.env.NG_APP_APP_ID}.${LocalStorageKey.Settings}`, '{');

    expect(service.getLocalStorageItem(LocalStorageKey.Settings)).toBeNull();
  });
});
