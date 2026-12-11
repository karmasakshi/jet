import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { LoggerService } from '@jet/services/logger/logger.service';
import { LoggerServiceMock } from '@jet/services/logger/logger.service.mock';
import { ToolbarTitleService } from '@jet/services/toolbar-title/toolbar-title.service';
import { ToolbarTitleServiceMock } from '@jet/services/toolbar-title/toolbar-title.service.mock';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { PageComponent } from './page.component';

const configureTestingModule = async (routeData: Record<string, string>): Promise<void> => {
  await TestBed.configureTestingModule({
    imports: [
      PageComponent,
      TranslocoTestingModule.forRoot({
        langs: { en: { routeTitle: 'Route Title', routeToolbarTitle: 'Route Toolbar Title' } },
        translocoConfig: { availableLangs: ['en'], defaultLang: 'en' },
      }),
    ],
    providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { data: routeData } } },
      { provide: LoggerService, useClass: LoggerServiceMock },
      { provide: ToolbarTitleService, useClass: ToolbarTitleServiceMock },
    ],
  }).compileComponents();
};

describe('PageComponent', () => {
  let component: PageComponent;
  let fixture: ComponentFixture<PageComponent>;

  const createComponent = async (): Promise<void> => {
    fixture = TestBed.createComponent(PageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  };

  it('should create', async () => {
    await configureTestingModule({ titleKey: 'routeTitle' });
    await createComponent();

    expect(component).toBeTruthy();
  });
});
