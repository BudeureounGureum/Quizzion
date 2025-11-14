import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { isUserIdentifiedGuard} from './is-user-identified-guard';

describe('isUserIdentifiedGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => isUserIdentifiedGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
