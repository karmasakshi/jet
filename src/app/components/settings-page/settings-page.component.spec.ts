import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlertService } from '@jet/services/alert/alert.service';
import { AlertServiceMock } from '@jet/services/alert/alert.service.mock';
import { LoggerService } from '@jet/services/logger/logger.service';
import { LoggerServiceMock } from '@jet/services/logger/logger.service.mock';
import { ProgressBarService } from '@jet/services/progress-bar/progress-bar.service';
import { ProgressBarServiceMock } from '@jet/services/progress-bar/progress-bar.service.mock';
import { ServiceWorkerService } from '@jet/services/service-worker/service-worker.service';
import { ServiceWorkerServiceMock } from '@jet/services/service-worker/service-worker.service.mock';
import { SettingsService } from '@jet/services/settings/settings.service';
import { SettingsServiceMock } from '@jet/services/settings/settings.service.mock';
import { SvgIconService } from '@jet/services/svg-icon/svg-icon.service';
import { SvgIconServiceMock } from '@jet/services/svg-icon/svg-icon.service.mock';
import { WebStorageService } from '@jet/services/web-storage/web-storage.service';
import { WebStorageServiceMock } from '@jet/services/web-storage/web-storage.service.mock';
import { MockBuilder, NG_MOCKS_ROOT_PROVIDERS } from 'ng-mocks';
import { SettingsPageComponent } from './settings-page.component';

describe('SettingsPageComponent', () => {
  let component: SettingsPageComponent;
  let fixture: ComponentFixture<SettingsPageComponent>;

  beforeEach(async () => {
    await MockBuilder(SettingsPageComponent)
      .keep(NG_MOCKS_ROOT_PROVIDERS)
      .provide({ provide: AlertService, useClass: AlertServiceMock })
      .provide({ provide: LoggerService, useClass: LoggerServiceMock })
      .provide({ provide: ProgressBarService, useClass: ProgressBarServiceMock })
      .provide({ provide: ServiceWorkerService, useClass: ServiceWorkerServiceMock })
      .provide({ provide: SettingsService, useClass: SettingsServiceMock })
      .provide({ provide: SvgIconService, useClass: SvgIconServiceMock })
      .provide({ provide: WebStorageService, useClass: WebStorageServiceMock });

    fixture = TestBed.createComponent(SettingsPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
