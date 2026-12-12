import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoggerService } from '@jet/services/logger/logger.service';
import { LoggerServiceMock } from '@jet/services/logger/logger.service.mock';
import { ProgressBarService } from '@jet/services/progress-bar/progress-bar.service';
import { ProgressBarServiceMock } from '@jet/services/progress-bar/progress-bar.service.mock';
import { SvgIconService } from '@jet/services/svg-icon/svg-icon.service';
import { SvgIconServiceMock } from '@jet/services/svg-icon/svg-icon.service.mock';
import { ToolbarTitleService } from '@jet/services/toolbar-title/toolbar-title.service';
import { ToolbarTitleServiceMock } from '@jet/services/toolbar-title/toolbar-title.service.mock';
import { MockBuilder, NG_MOCKS_ROOT_PROVIDERS } from 'ng-mocks';
import { ToolbarComponent } from './toolbar.component';

describe('ToolbarComponent', () => {
  let component: ToolbarComponent;
  let fixture: ComponentFixture<ToolbarComponent>;

  beforeEach(async () => {
    await MockBuilder(ToolbarComponent)
      .keep(NG_MOCKS_ROOT_PROVIDERS)
      .provide({ provide: LoggerService, useClass: LoggerServiceMock })
      .provide({ provide: ProgressBarService, useClass: ProgressBarServiceMock })
      .provide({ provide: SvgIconService, useClass: SvgIconServiceMock })
      .provide({ provide: ToolbarTitleService, useClass: ToolbarTitleServiceMock });

    fixture = TestBed.createComponent(ToolbarComponent);
    fixture.componentRef.setInput('isLargeViewport', undefined);
    fixture.componentRef.setInput('shouldAddSafeAreaPadding', undefined);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
