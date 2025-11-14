import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { isSetLoadedGuard } from './is-set-loaded-guard';

describe('isSetLoadedGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => isSetLoadedGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
