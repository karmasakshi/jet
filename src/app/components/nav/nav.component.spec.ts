import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatIconTestingModule } from '@angular/material/icon/testing';
import { provideRouter } from '@angular/router';
import { LoggerService } from '@jet/services/logger/logger.service';
import { LoggerServiceMock } from '@jet/services/logger/logger.service.mock';
import { NavItemService } from '@jet/services/nav-item/nav-item.service';
import { NavItemServiceMock } from '@jet/services/nav-item/nav-item.service.mock';
import { SvgIconService } from '@jet/services/svg-icon/svg-icon.service';
import { SvgIconServiceMock } from '@jet/services/svg-icon/svg-icon.service.mock';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { NavComponent } from './nav.component';

describe('NavComponent', () => {
  let component: NavComponent;
  let fixture: ComponentFixture<NavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MatIconTestingModule,
        NavComponent,
        TranslocoTestingModule.forRoot({ langs: { en: {} } }),
      ],
      providers: [
        provideRouter([]),
        { provide: LoggerService, useClass: LoggerServiceMock },
        { provide: NavItemService, useClass: NavItemServiceMock },
        { provide: SvgIconService, useClass: SvgIconServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NavComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
