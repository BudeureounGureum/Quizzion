import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { isUserUnidentifiedGuard } from './is-user-unidentified-guard';

describe('isUserUnidentifiedGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => isUserUnidentifiedGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
