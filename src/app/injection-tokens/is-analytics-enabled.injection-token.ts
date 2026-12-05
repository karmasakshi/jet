import { isPlatformBrowser } from '@angular/common';
import { inject, InjectionToken, PLATFORM_ID } from '@angular/core';

export const IS_ANALYTICS_ENABLED = new InjectionToken<boolean>('IS_ANALYTICS_ENABLED', {
  factory: (): boolean =>
    isPlatformBrowser(inject(PLATFORM_ID)) &&
    import.meta.env.NG_APP_IS_ANALYTICS_ENABLED === 'true',
});
