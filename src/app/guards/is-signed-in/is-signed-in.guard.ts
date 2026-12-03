import { inject } from '@angular/core';
import { CanActivateFn, GuardResult, Router } from '@angular/router';
import { QueryParam } from '@jet/enums/query-param.enum';
import { UserService } from '@jet/services/user/user.service';

export const isSignedInGuard: CanActivateFn = async (
  _activatedRouteSnapshot,
  routerStateSnapshot,
): Promise<GuardResult> => {
  const router = inject(Router);
  const userService = inject(UserService);

  await userService.waitForInitialSession();

  return userService.isSignedIn()
    ? true
    : router.createUrlTree(['/sign-in'], {
        queryParams: { [QueryParam.ReturnUrl]: routerStateSnapshot.url },
      });
};
