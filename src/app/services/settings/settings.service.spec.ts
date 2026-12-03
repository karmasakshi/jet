import { TestBed } from '@angular/core/testing';
import { COLOR_SCHEME_OPTIONS } from '@jet/constants/color-scheme-options.constant';
import { DEFAULT_SETTINGS } from '@jet/constants/default-settings.constant';
import { LANGUAGE_OPTIONS } from '@jet/constants/language-options.constant';
import { LocalStorageKey } from '@jet/enums/local-storage-key.enum';
import { LoggerService } from '../logger/logger.service';
import { LoggerServiceMock } from '../logger/logger.service.mock';
import { WebStorageService } from '../web-storage/web-storage.service';
import { WebStorageServiceMock } from '../web-storage/web-storage.service.mock';
import { SettingsService } from './settings.service';

const arabicLanguageOption = LANGUAGE_OPTIONS.find(
  (languageOption) => languageOption.value === 'ar',
)!;

describe('SettingsService', () => {
  let webStorageService: WebStorageServiceMock;

  const createService = (distilledSettings: unknown): SettingsService => {
    vi.spyOn(webStorageService, 'getLocalStorageItem').mockReturnValue(distilledSettings);

    return TestBed.inject(SettingsService);
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: LoggerService, useClass: LoggerServiceMock },
        { provide: WebStorageService, useClass: WebStorageServiceMock },
      ],
    });
    webStorageService = TestBed.inject(WebStorageService) as unknown as WebStorageServiceMock;
  });

  it('should be created', () => {
    expect(createService(null)).toBeTruthy();
  });

  it('should restore settings from distilled settings', () => {
    const service = createService({ colorScheme: 'dark', language: 'ar' });

    expect(service.settings().colorSchemeOption).toBe(
      COLOR_SCHEME_OPTIONS.find((colorSchemeOption) => colorSchemeOption.value === 'dark'),
    );
    expect(service.settings().languageOption).toBe(arabicLanguageOption);
  });

  it('should default each unknown or missing distilled setting', () => {
    const service = createService({ colorScheme: 'unknown' });

    expect(service.settings()).toEqual(DEFAULT_SETTINGS);
  });

  it('should save settings as distilled settings', () => {
    const setLocalStorageItem = vi.spyOn(webStorageService, 'setLocalStorageItem');
    const service = createService(null);

    service.updateSettings({ languageOption: arabicLanguageOption });
    TestBed.tick();

    expect(setLocalStorageItem).toHaveBeenLastCalledWith(LocalStorageKey.DistilledSettings, {
      colorScheme: DEFAULT_SETTINGS.colorSchemeOption.value,
      language: 'ar',
    });
  });
});
