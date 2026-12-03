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
  let toolbarTitleService: ToolbarTitleService;

  const createComponent = async (): Promise<void> => {
    fixture = TestBed.createComponent(PageComponent);
    component = fixture.componentInstance;
    toolbarTitleService = TestBed.inject(ToolbarTitleService);
    await fixture.whenStable();
  };

  it('should create', async () => {
    await configureTestingModule({ titleKey: 'routeTitle' });
    await createComponent();

    expect(component).toBeTruthy();
  });

  it('should default the toolbar title to the route title', async () => {
    await configureTestingModule({ titleKey: 'routeTitle' });
    await createComponent();

    expect(toolbarTitleService.toolbarTitle()).toBe('Route Title');
  });

  it('should prefer the route toolbar title over the route title', async () => {
    await configureTestingModule({ titleKey: 'routeTitle', toolbarTitleKey: 'routeToolbarTitle' });
    await createComponent();

    expect(toolbarTitleService.toolbarTitle()).toBe('Route Toolbar Title');
  });

  it('should prefer the toolbar title input over the route', async () => {
    await configureTestingModule({ titleKey: 'routeTitle' });
    await createComponent();

    fixture.componentRef.setInput('toolbarTitle', 'Runtime Title');
    await fixture.whenStable();

    expect(toolbarTitleService.toolbarTitle()).toBe('Runtime Title');
  });
});
