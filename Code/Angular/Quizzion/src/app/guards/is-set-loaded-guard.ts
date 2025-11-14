import { CanActivateFn, Router } from '@angular/router';
import { SetService } from '../services/set-service';
import { inject } from '@angular/core';

export const isSetLoadedGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const setService = inject(SetService);

  const currentSet = setService.currentSet();

  if (!currentSet) {
    router.navigate(['home-page']);
    return false;
  }

  return true;
};
