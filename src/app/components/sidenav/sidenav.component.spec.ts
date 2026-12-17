import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoggerService } from '@jet/services/logger/logger.service';
import { LoggerServiceMock } from '@jet/services/logger/logger.service.mock';
import { NavItemService } from '@jet/services/nav-item/nav-item.service';
import { NavItemServiceMock } from '@jet/services/nav-item/nav-item.service.mock';
import { MockBuilder, NG_MOCKS_ROOT_PROVIDERS } from 'ng-mocks';
import { SidenavComponent } from './sidenav.component';

describe('SidenavComponent', () => {
  let component: SidenavComponent;
  let fixture: ComponentFixture<SidenavComponent>;

  beforeEach(async () => {
    await MockBuilder(SidenavComponent)
      .keep(NG_MOCKS_ROOT_PROVIDERS)
      .provide({ provide: LoggerService, useClass: LoggerServiceMock })
      .provide({ provide: NavItemService, useClass: NavItemServiceMock });

    fixture = TestBed.createComponent(SidenavComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
