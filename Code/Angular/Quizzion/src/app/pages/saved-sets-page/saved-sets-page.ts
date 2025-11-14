import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { NavigationBanner } from "../../components/navigation-banner/navigation-banner";
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { ISet } from '../../interfaces/set-interface';
import { forkJoin, Subscription, switchMap, map, of } from 'rxjs';
import { SetService } from '../../services/set-service';
import { MatIconModule } from "@angular/material/icon";
import { Set } from '../../models/set';

interface SetPreview {
  set: ISet;
  creatorUsername: string;
}

@Component({
  selector: 'app-saved-sets-page',
  imports: [NavigationBanner, MatIconModule],
  templateUrl: './saved-sets-page.html',
  styleUrl: './saved-sets-page.css',
})
export class SavedSetsPage implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private readonly setService = inject(SetService);
  
  private subscriptions: Subscription[] = [];
  
  readonly savedSets = signal<SetPreview[]>([]);
  readonly savedSetsLoading = signal<boolean>(false);

  ngOnInit(): void {
    this.loadSavedSets();
  }

  redirectToSavedSetPage(index: number): void {
    const loadSet: Set = Set.fromJson(this.savedSets()[index].set);
    this.subscriptions.push(loadSet.loadTags(this.setService).subscribe());
    this.subscriptions.push(loadSet.loadQuestions(this.setService).subscribe());
    this.setService.setCurrentSet(loadSet);
    this.router.navigate(['set-page']);
  }

  private loadSavedSets(): void {
    this.savedSetsLoading.set(true);

    const sub: Subscription = this.userService.getUserSavedSets().pipe(
      switchMap((sets: ISet[]) => {
        // Filter out sets without a valid creatorID
        const validSets = sets.filter(set => set.idCreator != null);
        
        if (validSets.length === 0) {
          return of([]);
        }

        const usernameRequests = validSets.map(set => 
          this.userService.getUser(set.idCreator).pipe(
            map(userData => ({
              set: set,
              creatorUsername: userData?.username() || 'Unknown'
            } as SetPreview))
          )
        );

        return forkJoin(usernameRequests);
      })
    ).subscribe({
      next: (setPreviews: SetPreview[]) => {
        this.savedSets.set(setPreviews);
        this.savedSetsLoading.set(false);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des sets enregistrés:', err);
        this.savedSetsLoading.set(false);
      }
    });
    
    this.subscriptions.push(sub);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}
