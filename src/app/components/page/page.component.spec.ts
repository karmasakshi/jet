import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LoggerService } from '@jet/services/logger/logger.service';
import { LoggerServiceMock } from '@jet/services/logger/logger.service.mock';
import { ToolbarTitleService } from '@jet/services/toolbar-title/toolbar-title.service';
import { ToolbarTitleServiceMock } from '@jet/services/toolbar-title/toolbar-title.service.mock';
import { MockBuilder, NG_MOCKS_ROOT_PROVIDERS } from 'ng-mocks';
import { PageComponent } from './page.component';

describe('PageComponent', () => {
  let component: PageComponent;
  let fixture: ComponentFixture<PageComponent>;

  beforeEach(async () => {
    await MockBuilder(PageComponent)
      .keep(NG_MOCKS_ROOT_PROVIDERS)
      .provide(provideRouter([]))
      .provide({ provide: LoggerService, useClass: LoggerServiceMock })
      .provide({ provide: ToolbarTitleService, useClass: ToolbarTitleServiceMock });

    fixture = TestBed.createComponent(PageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
