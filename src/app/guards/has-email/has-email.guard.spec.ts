import { TestBed } from '@angular/core/testing';
import { CanActivateFn, GuardResult, MaybeAsync } from '@angular/router';
import { hasEmailGuard } from './has-email.guard';

describe('hasEmailGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters): MaybeAsync<GuardResult> =>
    TestBed.runInInjectionContext((): MaybeAsync<GuardResult> => hasEmailGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
