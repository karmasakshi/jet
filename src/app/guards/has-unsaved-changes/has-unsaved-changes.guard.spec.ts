import { TestBed } from '@angular/core/testing';
import { CanDeactivateFn, GuardResult, MaybeAsync } from '@angular/router';
import { HasUnsavedChanges } from '@jet/interfaces/has-unsaved-changes.interface';
import { hasUnsavedChangesGuard } from './has-unsaved-changes.guard';

describe('hasUnsavedChangesGuard', () => {
  const executeGuard: CanDeactivateFn<HasUnsavedChanges> = (
    ...guardParameters
  ): MaybeAsync<GuardResult> =>
    TestBed.runInInjectionContext((): MaybeAsync<GuardResult> =>
      hasUnsavedChangesGuard(...guardParameters),
    );

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
