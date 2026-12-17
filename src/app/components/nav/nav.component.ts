import { Component, inject, Signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { NavItem } from '@jet/interfaces/nav-item.interface';
import { LoggerService } from '@jet/services/logger/logger.service';
import { NavItemService } from '@jet/services/nav-item/nav-item.service';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  imports: [MatButton, MatIcon, MatProgressSpinner, RouterLink, TranslocoModule],
  selector: 'jet-nav',
  styles: ``,
  templateUrl: './nav.component.html',
})
export class NavComponent {
  readonly #loggerService = inject(LoggerService);
  readonly #navItemService = inject(NavItemService);

  protected readonly navItemPath: Signal<NavItem['path'] | undefined>;
  protected readonly navItems: NavItem[];
  protected readonly pendingNavItemPath: Signal<NavItem['path'] | undefined>;

  public constructor() {
    this.navItemPath = this.#navItemService.navItemPath;

    this.navItems = this.#navItemService.navItems;

    this.pendingNavItemPath = this.#navItemService.pendingNavItemPath;

    this.#loggerService.logComponentInitialization('NavComponent');
  }
}
