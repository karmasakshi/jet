import { TestBed } from '@angular/core/testing';
import { CanActivateFn, GuardResult, MaybeAsync } from '@angular/router';
import { UserService } from '@jet/services/user/user.service';
import { UserServiceMock } from '@jet/services/user/user.service.mock';
import { isSignedInGuard } from './is-signed-in.guard';

describe('isSignedInGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters): MaybeAsync<GuardResult> =>
    TestBed.runInInjectionContext((): MaybeAsync<GuardResult> =>
      isSignedInGuard(...guardParameters),
    );

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: UserService, useClass: UserServiceMock }],
    });
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
