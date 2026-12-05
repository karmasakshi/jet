import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  GuardResult,
  MaybeAsync,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { UserService } from '@jet/services/user/user.service';
import { UserServiceMock } from '@jet/services/user/user.service.mock';
import { isSignedInGuard } from './is-signed-in.guard';

describe('isSignedInGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters): MaybeAsync<GuardResult> =>
    TestBed.runInInjectionContext((): MaybeAsync<GuardResult> =>
      isSignedInGuard(...guardParameters),
    );

  const activatedRouteSnapshot = {} as ActivatedRouteSnapshot;
  const routerStateSnapshot = { url: '/profile' } as RouterStateSnapshot;

  let userService: UserServiceMock;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: UserService, useClass: UserServiceMock }],
    });
    userService = TestBed.inject(UserService) as unknown as UserServiceMock;
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });

  it('should wait for the initial session before allowing a signed-in user', async () => {
    const waitForInitialSession = vi.spyOn(userService, 'waitForInitialSession');
    userService.setIsSignedIn(true);

    const guardResult = await executeGuard(activatedRouteSnapshot, routerStateSnapshot);

    expect(waitForInitialSession).toHaveBeenCalled();
    expect(guardResult).toBe(true);
  });

  it('should redirect a signed-out user to sign in', async () => {
    const guardResult = await executeGuard(activatedRouteSnapshot, routerStateSnapshot);

    expect(guardResult).toBeInstanceOf(UrlTree);
    expect((guardResult as UrlTree).toString()).toBe('/sign-in?returnUrl=%2Fprofile');
  });
});
