import { TestBed } from '@angular/core/testing';
import { CanActivateFn, GuardResult, MaybeAsync } from '@angular/router';
import { isAdminGuard } from './is-admin.guard';

describe('isAdminGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters): MaybeAsync<GuardResult> =>
    TestBed.runInInjectionContext((): MaybeAsync<GuardResult> => isAdminGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
