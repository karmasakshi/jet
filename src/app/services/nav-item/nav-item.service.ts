import { DestroyRef, inject, Service, signal, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  PRIMARY_OUTLET,
  Router,
} from '@angular/router';
import { NAV_ITEMS } from '@jet/constants/nav-items.constant';
import { NavItem } from '@jet/interfaces/nav-item.interface';
import { filter } from 'rxjs';
import { AlertService } from '../alert/alert.service';
import { LoggerService } from '../logger/logger.service';
import { ProgressBarService } from '../progress-bar/progress-bar.service';
import { SvgIconService } from '../svg-icon/svg-icon.service';

@Service()
export class NavItemService {
  readonly #destroyRef = inject(DestroyRef);
  readonly #router = inject(Router);
  readonly #alertService = inject(AlertService);
  readonly #loggerService = inject(LoggerService);
  readonly #progressBarService = inject(ProgressBarService);
  readonly #svgIconService = inject(SvgIconService);

  public readonly navItemPath: WritableSignal<NavItem['path'] | undefined>;
  public readonly navItems: NavItem[];
  public readonly pendingNavItemPath: WritableSignal<NavItem['path'] | undefined>;

  public constructor() {
    this.navItemPath = signal(undefined);

    this.navItems = NAV_ITEMS;

    this.pendingNavItemPath = signal(undefined);

    this.#svgIconService.addSvgIcons(this.navItems.map(({ svgIcon }) => svgIcon));

    this.#router.events
      .pipe(
        filter(
          (event) =>
            event instanceof NavigationStart ||
            event instanceof NavigationCancel ||
            event instanceof NavigationEnd ||
            event instanceof NavigationError,
        ),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          this.pendingNavItemPath.set(this.#getPath(event.url));
          this.#progressBarService.showQueryProgressBar();
          return;
        }

        if (event instanceof NavigationEnd) {
          this.navItemPath.set(this.#getPath(event.url));
        }

        if (event instanceof NavigationError) {
          this.#loggerService.logException(event.error);
          this.#alertService.showExceptionAlert(event.error);
        }

        this.pendingNavItemPath.set(undefined);
        this.#progressBarService.hideProgressBar();
      });

    this.#loggerService.logServiceInitialization('NavItemService');
  }

  #getPath(url: string): string {
    const segments = this.#router.parseUrl(url).root.children[PRIMARY_OUTLET]?.segments ?? [];

    return `/${segments.map(({ path }) => path).join('/')}`;
  }
}
