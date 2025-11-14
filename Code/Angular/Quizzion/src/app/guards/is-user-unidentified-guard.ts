import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user-service';

export const isUserUnidentifiedGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userService = inject(UserService);

  const currentUser = userService.loggedInUser();

  if (currentUser) {
    router.navigate(['home-page']);
    return false;
  }

  return true;
};
