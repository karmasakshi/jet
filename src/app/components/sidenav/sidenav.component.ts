import { Component, inject, output, Signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatListItem, MatListItemIcon, MatListItemTitle, MatNavList } from '@angular/material/list';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
import { AnalyticsEventDirective } from '@jet/directives/analytics-event/analytics-event.directive';
import { NavItem } from '@jet/interfaces/nav-item.interface';
import { LoggerService } from '@jet/services/logger/logger.service';
import { NavItemService } from '@jet/services/nav-item/nav-item.service';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  imports: [
    AnalyticsEventDirective,
    MatIcon,
    MatIconButton,
    MatListItem,
    MatListItemIcon,
    MatListItemTitle,
    MatNavList,
    MatProgressSpinner,
    MatToolbar,
    RouterLink,
    TranslocoModule,
  ],
  selector: 'jet-sidenav',
  styles: ``,
  templateUrl: './sidenav.component.html',
})
export class SidenavComponent {
  readonly #loggerService = inject(LoggerService);
  readonly #navItemService = inject(NavItemService);

  protected readonly clickNavItem = output<void>();
  protected readonly navItemPath: Signal<NavItem['path'] | undefined>;
  protected readonly navItems: NavItem[];
  protected readonly pendingNavItemPath: Signal<NavItem['path'] | undefined>;

  public constructor() {
    this.navItemPath = this.#navItemService.navItemPath;

    this.navItems = this.#navItemService.navItems;

    this.pendingNavItemPath = this.#navItemService.pendingNavItemPath;

    this.#loggerService.logComponentInitialization('SidenavComponent');
  }
}
