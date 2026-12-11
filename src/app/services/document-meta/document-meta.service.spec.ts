import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { LoggerService } from '../logger/logger.service';
import { LoggerServiceMock } from '../logger/logger.service.mock';
import { DocumentMetaService } from './document-meta.service';

describe('DocumentMetaService', () => {
  let service: DocumentMetaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslocoTestingModule.forRoot({ langs: { en: {} } })],
      providers: [{ provide: LoggerService, useClass: LoggerServiceMock }],
    });
    service = TestBed.inject(DocumentMetaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
