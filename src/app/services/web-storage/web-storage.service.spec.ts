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
});
