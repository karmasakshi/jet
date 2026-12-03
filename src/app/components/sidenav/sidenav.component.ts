import { Component, inject, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { NAV_ITEMS } from '@jet/constants/nav-items.constant';
import { AnalyticsEventDirective } from '@jet/directives/analytics-event/analytics-event.directive';
import { NavItem } from '@jet/interfaces/nav-item.interface';
import { LoggerService } from '@jet/services/logger/logger.service';
import { SvgIconService } from '@jet/services/svg-icon/svg-icon.service';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  imports: [
    AnalyticsEventDirective,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatToolbarModule,
    MatTooltipModule,
    RouterLink,
    TranslocoModule,
  ],
  selector: 'jet-sidenav',
  styles: ``,
  templateUrl: './sidenav.component.html',
})
export class SidenavComponent {
  readonly #loggerService = inject(LoggerService);
  readonly #svgIconService = inject(SvgIconService);

  protected readonly clickNavItem = output<void>();
  protected readonly navItems: NavItem[];

  public readonly navItemPath = input.required<string | undefined>();

  public constructor() {
    this.#svgIconService.addSvgIcons(NAV_ITEMS.map(({ svgIcon }) => svgIcon));

    this.navItems = NAV_ITEMS;

    this.#loggerService.logComponentInitialization('SidenavComponent');
  }
}
