import { Component, inject, OnDestroy} from '@angular/core';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { MatButtonModule } from '@angular/material/button';
import { Router} from '@angular/router';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-landing-page',
  imports: [NavigationBanner, MatButtonModule],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css'
})
export class LandingPage {
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);

  redirectToRegisterPage() {
    this.router.navigate(['register-page']);
  }
}
