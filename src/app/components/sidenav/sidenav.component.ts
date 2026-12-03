import { Component, inject, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatListItem, MatListItemIcon, MatListItemTitle, MatNavList } from '@angular/material/list';
import { MatToolbar } from '@angular/material/toolbar';
import { MatTooltip } from '@angular/material/tooltip';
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
    MatIcon,
    MatIconButton,
    MatListItem,
    MatListItemIcon,
    MatListItemTitle,
    MatNavList,
    MatToolbar,
    MatTooltip,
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
