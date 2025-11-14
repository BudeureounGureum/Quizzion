import { Component, computed, effect, inject, signal, HostListener } from '@angular/core';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router} from '@angular/router';
import { SetService } from '../../services/set-service';
import { IQuestion } from '../../interfaces/question-interface';

@Component({
  selector: 'app-flashcard-game-page',
  imports: [NavigationBanner, MatButtonModule, MatIconModule],
  templateUrl: './flashcard-game-page.html',
  styleUrl: './flashcard-game-page.css',
  host: {
    '(document:keydown.ArrowLeft)': 'previousCard()',
    '(document:keydown.ArrowRight)': 'nextCard()',
    '(document:keydown.space)': 'onSpaceKey($event)'
  }
})
export class FlashcardGamePage {
  // readonly left side of = means can't reassign variable
  // .asReadOnly means no .set / .update
  private readonly router = inject(Router);
  private readonly setService = inject(SetService);
  private readonly cards: IQuestion[] = this.setService.currentSet()!.questions();
  private readonly _index = signal<number>(1);
  readonly index = this._index.asReadonly();
  private readonly isShowingQuestion = signal<boolean>(true);
  
  private readonly shouldAnimateFlip = signal<boolean>(false);
  private readonly isTransitioning = signal<boolean>(false);
  private readonly transitionDirection = signal<'forward' | 'backward' | null>(null);
  
  readonly questionState = computed<string>(() => {
    const baseClass = this.isShowingQuestion() ? 'shown-flashcard' : 'hidden-flashcard';
    const animClass = this.shouldAnimateFlip() ? ' animate-flip' : '';
    return baseClass + animClass;
  });
  
  readonly answerState = computed<string>(() => {
    const baseClass = this.isShowingQuestion() ? 'hidden-flashcard' : 'shown-flashcard';
    const animClass = this.shouldAnimateFlip() ? ' animate-flip' : '';
    return baseClass + animClass;
  });
  
  readonly flashcardGroupClass = computed<string>(() => {
    if (this.isTransitioning()) {
      const direction = this.transitionDirection();
      return direction === 'backward' 
        ? 'flashcard-group transitioning-backward' 
        : 'flashcard-group transitioning-forward';
    }
    return 'flashcard-group';
  });
  
  readonly toggleButtonClass = computed<string>(() => {
    if (this.isTransitioning()) {
      return 'hidden';
    }
    if (this.shouldAnimateFlip()) {
      return 'disabled';
    }
    return '';
  });
  
  private readonly _setLength: number = this.cards.length;

  get setLength(): number {return this._setLength;};

  readonly questionCardText = computed(() => this.cards[this.index() - 1].wording);
  readonly answerCardText = computed(() => this.cards[this.index() - 1].answer);
  readonly questionType = computed(() => this.cards[this.index() - 1].questionType);

  onSpaceKey(event: Event): void {
    event.preventDefault();
    this.toggleDisplayedText();
  }

  toggleDisplayedText(): void{
    if (this.isTransitioning() || this.shouldAnimateFlip()) {
      return;
    }
    
    this.shouldAnimateFlip.set(true);
    this.isShowingQuestion.update(v => !v);
    
    setTimeout(() => {
      this.shouldAnimateFlip.set(false);
    }, 400);
  }

  previousCard(): void{
    if (this.isTransitioning() || this.index() <= 1) {
      return;
    }

    this.transitionDirection.set('backward');
    this.isTransitioning.set(true);
    
    // Wait for exit animation to complete before changing card
    setTimeout(() => {
      this._index.update(v => v-1);
      this.isShowingQuestion.set(true); 
      
      setTimeout(() => {
        this.isTransitioning.set(false);
        this.transitionDirection.set(null);
      }, 500);
    }, 500);
  }
  
  nextCard(): void{
    if (this.isTransitioning() || this.index() >= this.cards.length) {
      return;
    }
    
    this.transitionDirection.set('forward');
    this.isTransitioning.set(true);
    
    setTimeout(() => {
      this._index.update(v => v+1);
      this.isShowingQuestion.set(true);
      
      setTimeout(() => {
        this.isTransitioning.set(false);
        this.transitionDirection.set(null);
      }, 500);
    }, 500);
  }

  redirectToSetPage() {
    this.router.navigate(['/landing-page']);
  }
}
