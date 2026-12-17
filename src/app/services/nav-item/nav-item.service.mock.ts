import { signal } from '@angular/core';
import { NAV_ITEMS } from '@jet/constants/nav-items.constant';

export class NavItemServiceMock {
  public readonly navItemPath = signal<string | undefined>(undefined);
  public readonly navItems = NAV_ITEMS;
  public readonly pendingNavItemPath = signal<string | undefined>(undefined);
}
