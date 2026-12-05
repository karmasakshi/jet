import { TestBed } from '@angular/core/testing';
import { CanActivateFn, GuardResult, MaybeAsync } from '@angular/router';
import { isSignedOutGuard } from './is-signed-out.guard';

describe('isSignedOutGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters): MaybeAsync<GuardResult> =>
    TestBed.runInInjectionContext((): MaybeAsync<GuardResult> =>
      isSignedOutGuard(...guardParameters),
    );

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
