import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AlertService } from '../alert/alert.service';
import { AlertServiceMock } from '../alert/alert.service.mock';
import { LoggerService } from '../logger/logger.service';
import { LoggerServiceMock } from '../logger/logger.service.mock';
import { ProgressBarService } from '../progress-bar/progress-bar.service';
import { ProgressBarServiceMock } from '../progress-bar/progress-bar.service.mock';
import { NavItemService } from './nav-item.service';

describe('NavItemService', () => {
  let service: NavItemService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AlertService, useClass: AlertServiceMock },
        { provide: LoggerService, useClass: LoggerServiceMock },
        { provide: ProgressBarService, useClass: ProgressBarServiceMock },
      ],
    });
    service = TestBed.inject(NavItemService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
