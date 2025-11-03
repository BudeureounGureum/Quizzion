import { Component, inject, OnDestroy} from '@angular/core';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { MatButton } from '@angular/material/button';
import { Router} from '@angular/router';
import { UserService } from '../../services/user-service';
import { Subscription } from 'rxjs';
import { User } from '../../models/user';

@Component({
  selector: 'app-landing-page',
  imports: [NavigationBanner, MatButton],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css'
})
export class LandingPage implements OnDestroy {
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private userSubscription: Subscription | null = null;

  redirectToRegisterPage() {
    this.userSubscription = this.userService.getUser(1).subscribe({
      next: (result: User | null) => {this.router.navigate(['flashcard-game-page']);},
      error: err => {console.error('Error fetching user:', err);}
    });
  }

  ngOnDestroy(): void {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }
}
