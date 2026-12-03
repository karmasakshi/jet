import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { LoggerService } from '../logger/logger.service';
import { LoggerServiceMock } from '../logger/logger.service.mock';
import { SettingsService } from '../settings/settings.service';
import { SettingsServiceMock } from '../settings/settings.service.mock';
import { DocumentSettingsService } from './document-settings.service';

describe('DocumentSettingsService', () => {
  let service: DocumentSettingsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslocoTestingModule.forRoot({ langs: { en: {} } })],
      providers: [
        { provide: LoggerService, useClass: LoggerServiceMock },
        { provide: SettingsService, useClass: SettingsServiceMock },
      ],
    });
    service = TestBed.inject(DocumentSettingsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
