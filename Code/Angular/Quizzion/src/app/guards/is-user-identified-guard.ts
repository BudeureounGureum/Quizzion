import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user-service';
import { inject } from '@angular/core';

export const isUserIdentifiedGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userService = inject(UserService);

  const currentUser = userService.loggedInUser();

  if (!currentUser) {
    console.warn("Accès illicite. Veuillez vous connecter.");
    router.navigate(['landing-page']);
    return false;
  }

  return true;
};
