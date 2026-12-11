import { TestBed } from '@angular/core/testing';
import { LoggerService } from '../logger/logger.service';
import { LoggerServiceMock } from '../logger/logger.service.mock';
import { WebShareService } from './web-share.service';

describe('WebShareService', () => {
  let service: WebShareService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: LoggerService, useClass: LoggerServiceMock }],
    });
    service = TestBed.inject(WebShareService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
