import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { SetService } from '../../services/set-service';
import { UserService } from '../../services/user-service';
import { ImageService } from '../../services/image-service';
import { Set } from '../../models/set';
import { Question } from '../../models/question';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-set-page',
  imports: [
    CommonModule,
    NavigationBanner,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './set-page.html',
  styleUrl: './set-page.css',
})
export class SetPage implements OnInit, OnDestroy {
  private readonly setService = inject(SetService);
  private readonly userService = inject(UserService);
  private readonly imageService = inject(ImageService);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly subs: Subscription[] = [];
  private readonly navigationHistory: string[] = [];

  // private loadeddSet = signal(Set.fromJson({
  //     title: 'Sample Set',
  //     lessonPath: 'Rapport-Final-Projet-Quizzion-BOUILLER-DE-MONTAIGNE.pdf',
  //     isPublic: true,
  //     creatorID: 1,
  // }));
  readonly creatorName = signal<string>('');
  readonly flippedCards = signal<boolean[]>([]);
  readonly tags = signal<string[]>([]);
  readonly views = signal<number>(this.setService.currentSet()?.views || 0);
  readonly saves = signal<number>(this.setService.currentSet()?.saves || 0);
  readonly isSaved = signal<boolean>(false);
  readonly isSaving = signal<boolean>(false);
  private wasSaved: boolean = false;

  ngOnInit(): void {
    this.subs.push(
      this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(
        (event: NavigationEnd) => {this.navigationHistory.push(event.urlAfterRedirects);})
    );

    const currentSet = this.setService.currentSet();
    console.log('Current set:', currentSet);
    console.log('Questions count:', currentSet?.questions().length);
    console.log('Tags count:', currentSet?.tags().length);

    if (currentSet) {
      // Update views and saves from current set
      this.views.set(currentSet.views);
      this.saves.set(currentSet.saves);
      
      this.checkIfSaved();
      this.loadCreatorName();
      this.loadTags();
      
      // Load questions and tags if they weren't loaded from sessionStorage
      if (currentSet.questions().length === 0) {
        this.subs.push(
          currentSet.loadQuestions(this.setService).subscribe({
            next: () => {
              console.log('Questions loaded:', currentSet.questions().length);
              this.flippedCards.set(Array(currentSet.questions().length).fill(false));
            },
            error: (err: Error) => console.error('Error loading questions:', err)
          })
        );
      } else {
        // Questions already loaded, initialize flipped cards
        this.flippedCards.set(Array(currentSet.questions().length).fill(false));
      }
      
      if (currentSet.tags().length === 0) {
        this.subs.push(
          currentSet.loadTags(this.setService).subscribe({
            next: () => {
              console.log('Tags loaded:', currentSet.tags().length);
              this.loadTags();
            },
            error: (err: Error) => console.error('Error loading tags:', err)
          })
        );
      }
    } // else {
    //  No set selected, use sample data
    //   this.loadeddSet().questions.set([
    //     Question.fromJson({ id: 1, questionType: 1, wording: 'flashcard-game-page.png', answer: 'Querer' }),
    //     Question.fromJson({ id: 2, questionType: 0, wording: 'Pouvoir', answer: 'Poder' }),
    //     Question.fromJson({ id: 3, questionType: 0, wording: 'Manger', answer: 'Comer' }),
    //     Question.fromJson({ id: 4, questionType: 0, wording: 'Aller', answer: 'Ir' }),
    //     Question.fromJson({ id: 5, questionType: 0, wording: 'Dormir', answer: 'Dormir' }),
    //     Question.fromJson({ id: 6, questionType: 0, wording: 'Jeter', answer: 'Tirar' }),
    //     Question.fromJson({ id: 7, questionType: 0, wording: 'Acheter', answer: 'Comprar' }),
    //     Question.fromJson({ id: 8, questionType: 0, wording: 'Avoir', answer: 'Tener' }),
    //   ]);
    // }
    
    // this.tags.set(['Flashcards', 'Evaluation', 'Memory', 'Rain', 'abc', '123', 'Test', 'Angular', 'MoreTags', 'Extra', 'Sample', 'NotEnoughTags', 'Additional', 'Demo', 'LastOne', 'LastLastOne']);

    this.incrementViewsIfNotCreator();
  }

  private get loadedSet(): Set {
    return this.setService.currentSet()!;
  }

  private checkIfSaved(): void {
    const loadedSetID = this.loadedSet?.id;

    this.subs.push(
      this.userService.getUserSavedSets(true).subscribe({
        next: (sets) => {
          const isSaved = sets.some(set => set.id === loadedSetID);
          this.isSaved.set(isSaved);
          this.wasSaved = isSaved;
        },
        error: (err) => {
          console.error("Erreur lors de la verification de l'enregistrement:", err);
          this.isSaved.set(false);
          this.wasSaved = false;
        }
      })
    );
  }

  get setTitle(): string {
    return this.loadedSet.title || '';
  }

  get isUserCreator(): boolean {
    return this.userService.loggedInUser()?.id === this.loadedSet.idCreator;
  }

  get hasPdf(): boolean {
    return !!(this.loadedSet.lessonPath && this.loadedSet.lessonPath.trim() !== '');
  }

  get hasEnoughQuestionsForMemory(): boolean {
    return this.loadedSet.questions().length >= 12;
  }

  openPdf(): void {
    if (this.hasPdf) {
      const pdfUrl = this.imageService.getImageUrl(this.loadedSet.lessonPath);
      window.open(pdfUrl, '_blank');
    }
  }

  launchFlashcardGame(): void {
    this.onLeave();
    this.router.navigate(['/flashcard-game-page']);
  }

  launchExamGame(): void {
    this.onLeave();
    this.router.navigate(['/exam-game-page']);
  }

  launchMemoryGame(): void {
    if (!this.hasEnoughQuestionsForMemory) return;
    this.onLeave();
    this.router.navigate(['/memory-game-page']);
  }

  private incrementViewsIfNotCreator(): void {
    if (!this.isUserCreator) {
      this.views.update(v => v + 1);
    }
  }

  navigateToCreatorProfile(): void {
    const creatorId = this.loadedSet.idCreator;
    const loggedInUserId = this.userService.loggedInUser()?.id;
    
    if (creatorId === loggedInUserId) {
      this.router.navigate(['saved-sets-page']);
    } else {
      this.router.navigate(['user-page'], { queryParams: { userId: creatorId } });
    }
  }

  get questions(): Question[] {
    return this.loadedSet.questions();
  }

  flipCard(index: number): void {
    this.flippedCards.update(flipped => {
      const updated = [...flipped];
      updated[index] = !updated[index];
      return updated;
    });
  }

  isCardFlipped(index: number): boolean {
    return this.flippedCards()[index];
  }

  getQuestionImageUrl(question: Question): string {
    return this.imageService.getImageUrl(question.wording);
  }

  onLeave(): void {
    this.subs.push(this.setService.addView().subscribe({
        error: (err) => {
          console.error("Erreur lors de l'ajout d'une vue':", err);
        }}));
    let changeSave: Subscription | null = null;
    if(this.wasSaved && !this.isSaved()) {
      changeSave = this.userService.removeSet(this.loadedSet.id).subscribe({
        error: (err) => {
          console.error("Erreur lors de la suppression du set enregistré:", err);
        }
      });
    } else if(!this.wasSaved && this.isSaved()) {
      changeSave = this.userService.saveSet(this.loadedSet.id).subscribe({
        error: (err) => {
          console.error("Erreur lors de l'enregistrement du set:", err);
        }
      });
    }
    changeSave? this.subs.push(changeSave): null;
  }

  private loadCreatorName(): void {
    const creatorId = this.loadedSet.idCreator;
    this.subs.push(
      this.userService.getUser(creatorId).subscribe({
        next: (user) => {
          this.creatorName.set(user?.username() || 'Unknown');
        },
        error: (err) => {
          console.error('Erreur lors du chargement du créateur:', err);
          this.creatorName.set('Unknown');
        }
      })
    );
  }

  private loadTags(): void {
    const tagNames = this.loadedSet.tags().map(tag => tag.name);
    this.tags.set(tagNames);
  }

  modifySet(): void {
    // Check if user is the creator before allowing modification
    if (!this.isUserCreator) {
      console.error('Unauthorized: Only the creator can modify this set');
      return;
    }
    this.onLeave();
    this.router.navigate(['set-modification-page']);
  }

  saveSet(): void {
    if (this.isSaving()) return;

    console.log('Save button clicked. Current state:', this.isSaved());
    console.log('Was saved:', this.wasSaved);
    this.isSaving.set(true);
    const newSavedState = !this.isSaved();
    console.log('New state will be:', newSavedState);
    console.log('Set ID:', this.loadedSet.id);
    
    setTimeout(() => {
      const apiCall = newSavedState 
        ? this.userService.saveSet(this.loadedSet.id)
        : this.userService.removeSet(this.loadedSet.id);
      
      console.log('Making API call:', newSavedState ? 'saveSet' : 'removeSet');
      
      this.subs.push(
        apiCall.subscribe({
          next: () => {
            console.log('Save/unsave successful, new state:', newSavedState);
            this.isSaved.set(newSavedState);
            this.wasSaved = newSavedState;
            console.log('Updated isSaved signal to:', this.isSaved());
            console.log('Updated wasSaved to:', this.wasSaved);
            
            if (newSavedState) {
              this.saves.update(s => s + 1);
            } else {
              this.saves.update(s => Math.max(0, s - 1));
            }
            
            // Refresh saved sets cache to update home page
            this.subs.push(
              this.userService.refreshSavedSets().subscribe({
                next: () => console.log('Saved sets cache refreshed'),
                error: (err) => console.error('Error refreshing saved sets:', err)
              })
            );
          },
          error: (err) => {
            console.error('Error saving/removing set:', err);
            this.isSaving.set(false);
          },
          complete: () => {
            console.log('API call completed');
            setTimeout(() => {
              this.isSaving.set(false);
            }, 500);
          }
        })
      );
    }, 300);
  }

  goBack(): void {
    // Find the most recent page in history that's not set-modification-page or set-page
    let targetUrl: string | null = null;
    
    for (let i = this.navigationHistory.length - 2; i >= 0; i--) {
      const url = this.navigationHistory[i];
      if (!url.includes('set-modification-page') && !url.includes('set-page')) {
        targetUrl = url;
        break;
      }
    }
    
    if (targetUrl) {
      this.onLeave();
      this.router.navigateByUrl(targetUrl);
    } else {
      this.onLeave();
      this.router.navigate(['/']);
    }
  }

  ngOnDestroy(): void {
    this.subs.forEach(sub => sub.unsubscribe());
  }
}
