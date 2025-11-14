import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { NavigationBanner } from "../../components/navigation-banner/navigation-banner";
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { ISet } from '../../interfaces/set-interface';
import { forkJoin, Subscription, switchMap, map, of } from 'rxjs';
import { SetService } from '../../services/set-service';
import { MatIconModule } from "@angular/material/icon";
import { Set } from '../../models/set';
import { User } from '../../models/user';

interface SetPreview {
  set: ISet;
  creatorUsername: string;
}
@Component({
  selector: 'app-home-page',
  imports: [NavigationBanner, MatIconModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})

export class HomePage implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private readonly setService = inject(SetService);
  
  private subscriptions: Subscription[] = [];
  
  readonly savedSets = signal<SetPreview[]>([]);
  readonly savedSetsLoading = signal<boolean>(false);
  readonly createdSets = signal<ISet[]>([]);
  readonly createdSetsLoading = signal<boolean>(false);
  readonly popularSets = signal<SetPreview[]>([]);
  readonly popularSetsLoading = signal<boolean>(false);

  ngOnInit(): void {
    this.loadPopularSets();
    this.loadSavedSets();
    this.loadCreatedSets();
  }

  get user(): User | null {
    return this.userService.loggedInUser();
  }

  redirectToSetModificationPage(): void {
    this.setService.setCurrentSet(null);
    this.router.navigate(['set-modification-page']);
  }

  redirectToPopularSetPage(index: number): void {
    const loadSet: Set = Set.fromJson(this.popularSets()[index].set);
    this.subscriptions.push(loadSet.loadTags(this.setService).subscribe());
    this.subscriptions.push(loadSet.loadQuestions(this.setService).subscribe());
    this.setService.setCurrentSet(loadSet);
    this.router.navigate(['set-page'])
  }

  redirectToSavedSetPage(index: number): void {
    const loadSet: Set = Set.fromJson(this.savedSets()[index].set);
    this.subscriptions.push(loadSet.loadTags(this.setService).subscribe());
    this.subscriptions.push(loadSet.loadQuestions(this.setService).subscribe());
    this.setService.setCurrentSet(loadSet);
    this.router.navigate(['set-page'])
  }

  redirectToCreatedSetPage(index: number): void {
    const loadSet: Set = Set.fromJson(this.createdSets()[index]);
    this.subscriptions.push(loadSet.loadTags(this.setService).subscribe());
    this.subscriptions.push(loadSet.loadQuestions(this.setService).subscribe());
    this.setService.setCurrentSet(loadSet);
    this.router.navigate(['set-page'])
  }

  private loadSavedSets(): void {
    this.savedSetsLoading.set(true);

    const sub: Subscription = this.userService.getUserSavedSets().pipe(
      // switchMap allows us to switch from one Observable to another
      switchMap((sets: ISet[]) => {
        // Filter out sets without a valid creatorID
        const validSets = sets.filter(set => set.idCreator != null);
        
        if (validSets.length === 0) {
          return of([]);
        }

        // Create an array of Observables, one for each creator
        // forkJoin waits for ALL Observables to complete, then emits all results
        const usernameRequests = validSets.map(set => 
          this.userService.getUser(set.idCreator).pipe(
            map(userData => ({
              set: set,
              creatorUsername: userData?.username() || 'Unknown'
            } as SetPreview))
          )
        );

        // forkJoin returns an Observable that emits an array of all results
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
        this.savedSets.set([]);
      }
    });
    
    this.subscriptions.push(sub);
  }

  refreshSavedData(): void {
    this.loadSavedSets();
  }

  private loadPopularSets(): void {
    this.popularSetsLoading.set(true);

    const sub: Subscription = this.setService.getPopularSets().pipe(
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
        this.popularSets.set(setPreviews);
        this.popularSetsLoading.set(false);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des sets populaires:', err);
        this.popularSetsLoading.set(false);
        this.popularSets.set([]);
      }
    });
    
    this.subscriptions.push(sub);
  }

  refreshPopularData(): void {
    this.loadPopularSets();
  }

  private loadCreatedSets(): void {
    this.createdSetsLoading.set(true);

    const sub: Subscription = this.userService.getUserCreatedSets().subscribe({
      next: (sets: ISet[]) => {
        this.createdSets.set(sets);
        this.createdSetsLoading.set(false);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des sets créés:', err);
        this.createdSetsLoading.set(false);
        this.createdSets.set([]);
      }
    });
    this.subscriptions.push(sub);
  }

  refreshCreatedData(): void {
    this.loadCreatedSets();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}
