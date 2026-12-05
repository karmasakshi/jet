import { InjectionToken } from '@angular/core';

export const IS_LOGGING_ENABLED = new InjectionToken<boolean>('IS_LOGGING_ENABLED', {
  factory: (): boolean => import.meta.env.NG_APP_IS_LOGGING_ENABLED === 'true',
});
