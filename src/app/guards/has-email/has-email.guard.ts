import { inject } from '@angular/core';
import { CanActivateFn, GuardResult, Router } from '@angular/router';
import { UserService } from '@jet/services/user/user.service';

export const hasEmailGuard: CanActivateFn = async (): Promise<GuardResult> => {
  const router = inject(Router);
  const userService = inject(UserService);

  await userService.waitForInitialSession();

  return userService.hasEmail() ? true : router.createUrlTree(['/not-found']);
};
