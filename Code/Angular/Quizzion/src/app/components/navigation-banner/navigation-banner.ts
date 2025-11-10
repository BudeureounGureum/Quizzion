import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router} from '@angular/router';
import { UserService } from '../../services/user-service';
import { Subscription } from 'rxjs';
import { User } from '../../models/user';

@Component({
  selector: 'app-navigation-banner',
  imports: [MatButtonModule],
  templateUrl: './navigation-banner.html',
  styleUrl: './navigation-banner.css'
})
export class NavigationBanner {
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private userSubscription: Subscription | null = null;

  redirectToLoginPage() {
    this.userSubscription = this.userService.getUser(1).subscribe({
      next: (result: User | null) => {this.router.navigate(['flashcard-game-page']);},
      error: err => {this.router.navigate(['flashcard-game-page']);}//console.error('Error fetching user:', err);}
    });
  }

  ngOnDestroy(): void {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }

  redirectToLandingPage() {
    this.router.navigate(['/landing-page']);
  }
}
