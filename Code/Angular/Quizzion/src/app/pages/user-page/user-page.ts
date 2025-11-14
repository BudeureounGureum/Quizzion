import { Component, inject, signal, OnInit, OnDestroy, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { UserService } from '../../services/user-service';
import { SetService } from '../../services/set-service';
import { ImageService } from '../../services/image-service';
import { Set } from '../../models/set';
import { ISet } from '../../interfaces/set-interface';

@Component({
  selector: 'app-user-page',
  imports: [
    CommonModule,
    NavigationBanner,
    MatIconModule,
    MatDividerModule
  ],
  templateUrl: './user-page.html',
  styleUrl: './user-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserPage implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private readonly setService = inject(SetService);
  private readonly imageService = inject(ImageService);

  user = computed(() => this.userService.viewedUser());
  publicSets = signal<Set[]>([]);
  
  userInitial = computed(() => {
    const currentUser = this.user();
    if (!currentUser) return '?';
    return currentUser.username().charAt(0).toUpperCase();
  });

  isLoading = signal<boolean>(true);

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const userId = params['userId'];
      if (!userId) {
        this.router.navigate(['/home-page']);
        return;
      }

      // Check if viewing own profile
      const loggedInUser = this.userService.loggedInUser();
      if (loggedInUser && loggedInUser.id === parseInt(userId, 10)) {
        this.router.navigate(['/saved-sets-page']);
        return;
      }

      // Load user data
      this.isLoading.set(true);
      this.userService.getUserById(parseInt(userId, 10)).subscribe({
        next: () => {
          this.userService.getUserPublicSets(parseInt(userId, 10)).subscribe({
            next: (setsData: ISet[]) => {
              const sets = setsData.map(setData => Set.fromJson(setData));
              this.publicSets.set(sets);
              this.isLoading.set(false);
            },
            error: (err: Error) => {
              console.error('Error loading user sets:', err);
              this.isLoading.set(false);
            }
          });
        },
        error: (err: Error) => {
          console.error('Error loading user:', err);
          this.router.navigate(['/home-page']);
        }
      });
    });
  }

  ngOnDestroy(): void {
    this.userService.clearViewedUser();
  }

  getSetImageUrl(set: Set): string {
    const firstImageQuestion = set.questions().find(q => q.questionType === 1);
    return firstImageQuestion 
      ? this.imageService.getImageUrl(firstImageQuestion.wording)
      : '';
  }

  selectSet(set: Set): void {
    this.setService.currentSet.set(set);
    this.router.navigate(['set-page']);
  }
}
