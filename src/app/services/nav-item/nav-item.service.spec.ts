import { TestBed } from '@angular/core/testing';
import { AlertService } from '../alert/alert.service';
import { AlertServiceMock } from '../alert/alert.service.mock';
import { LoggerService } from '../logger/logger.service';
import { LoggerServiceMock } from '../logger/logger.service.mock';
import { ProgressBarService } from '../progress-bar/progress-bar.service';
import { ProgressBarServiceMock } from '../progress-bar/progress-bar.service.mock';
import { SvgIconService } from '../svg-icon/svg-icon.service';
import { SvgIconServiceMock } from '../svg-icon/svg-icon.service.mock';
import { NavItemService } from './nav-item.service';

describe('NavItemService', () => {
  let service: NavItemService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: AlertService, useClass: AlertServiceMock },
        { provide: LoggerService, useClass: LoggerServiceMock },
        { provide: ProgressBarService, useClass: ProgressBarServiceMock },
        { provide: SvgIconService, useClass: SvgIconServiceMock },
      ],
    });
    service = TestBed.inject(NavItemService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
