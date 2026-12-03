import { NavItem } from '@jet/interfaces/nav-item.interface';
import { homeFillIcon } from '@jet/svgs/home-fill';
import { personFillIcon } from '@jet/svgs/person-fill';
import { tuneFillIcon } from '@jet/svgs/tune-fill';
import { marker } from '@jsverse/transloco-keys-manager/marker';

export const NAV_ITEMS: NavItem[] = [
  { nameKey: marker('constants.home'), path: '/', svgIcon: homeFillIcon },
  { nameKey: marker('constants.profile'), path: '/profile', svgIcon: personFillIcon },
  { nameKey: marker('constants.settings'), path: '/settings', svgIcon: tuneFillIcon },
];
