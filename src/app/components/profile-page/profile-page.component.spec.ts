import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlertService } from '@jet/services/alert/alert.service';
import { AlertServiceMock } from '@jet/services/alert/alert.service.mock';
import { LoggerService } from '@jet/services/logger/logger.service';
import { LoggerServiceMock } from '@jet/services/logger/logger.service.mock';
import { ProfileService } from '@jet/services/profile/profile.service';
import { ProfileServiceMock } from '@jet/services/profile/profile.service.mock';
import { ProgressBarService } from '@jet/services/progress-bar/progress-bar.service';
import { ProgressBarServiceMock } from '@jet/services/progress-bar/progress-bar.service.mock';
import { SvgIconService } from '@jet/services/svg-icon/svg-icon.service';
import { SvgIconServiceMock } from '@jet/services/svg-icon/svg-icon.service.mock';
import { UserService } from '@jet/services/user/user.service';
import { UserServiceMock } from '@jet/services/user/user.service.mock';
import { MockBuilder, NG_MOCKS_ROOT_PROVIDERS } from 'ng-mocks';
import { ProfilePageComponent } from './profile-page.component';

describe('ProfilePageComponent', () => {
  let component: ProfilePageComponent;
  let fixture: ComponentFixture<ProfilePageComponent>;

  beforeEach(async () => {
    await MockBuilder(ProfilePageComponent)
      .keep(NG_MOCKS_ROOT_PROVIDERS)
      .provide({ provide: AlertService, useClass: AlertServiceMock })
      .provide({ provide: LoggerService, useClass: LoggerServiceMock })
      .provide({ provide: ProfileService, useClass: ProfileServiceMock })
      .provide({ provide: ProgressBarService, useClass: ProgressBarServiceMock })
      .provide({ provide: SvgIconService, useClass: SvgIconServiceMock })
      .provide({ provide: UserService, useClass: UserServiceMock });

    fixture = TestBed.createComponent(ProfilePageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
