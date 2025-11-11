import { Component, computed, effect, inject, signal, HostListener } from '@angular/core';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router} from '@angular/router';
import { UserService } from '../../services/user-service';
//import { IQuestion } from '../../interface/interface-question';

interface question{
  wording: string;
  answer: string;
}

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
  private readonly userService = inject(UserService);
  /*private readonly cards: question[] = [  //will be an input<>
    { wording: 'Question 1', answer: 'Answer 1' },
    { wording: 'Question 2', answer: 'Answer 2' },
  ];*/
  private readonly cards: question[] = this.userService.user()?.savedSets()[0].questions().map( q => {
    return {
      wording: q.wording,
      answer: q.answer
    };
  }) || [{wording: 'No cards available', answer: 'No cards available'},
    {wording: 'No cards available', answer: 'No cards available'}
  ];
  private readonly _index = signal<number>(1);
  readonly index = this._index.asReadonly();
  private readonly isShowingQuestion = signal<boolean>(true);
  
  // Track whether flip animation should be active
  private readonly shouldAnimateFlip = signal<boolean>(false);
  
  // Track whether card transition animation should be active
  private readonly isTransitioning = signal<boolean>(false);
  
  // Track transition direction (for different animations)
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
    // Hide during card transitions, disable during flip animations
    if (this.isTransitioning()) {
      return 'hidden';
    }
    if (this.shouldAnimateFlip()) {
      return 'disabled';
    }
    return '';
  });
  
  private readonly _setLength: number = this.cards.length // computed<number>(() => this.cards.length);

  get setLength(): number {return this._setLength;};

  readonly questionCardText = computed(() => this.cards[this.index() - 1].wording);

  readonly answerCardText = computed(() => this.cards[this.index() - 1].answer);

  onSpaceKey(event: Event): void {
    event.preventDefault();
    this.toggleDisplayedText();
  }

  toggleDisplayedText(): void{
    // Don't toggle if animations are in progress
    if (this.isTransitioning() || this.shouldAnimateFlip()) {
      return;
    }
    
    // Enable animation before toggling
    this.shouldAnimateFlip.set(true);
    this.isShowingQuestion.update(v => !v);
    
    // Reset animation flag after animation completes
    setTimeout(() => {
      this.shouldAnimateFlip.set(false);
    }, 400);
  }

  previousCard(): void{
    // Don't allow if already transitioning or at first card
    if (this.isTransitioning() || this.index() <= 1) {
      return;
    }
    
    // Trigger backward transition animation
    this.transitionDirection.set('backward');
    this.isTransitioning.set(true);
    
    // Wait for exit animation to complete before changing card
    setTimeout(() => {
      this._index.update(v => v-1);
      this.isShowingQuestion.set(true); // Reset to show question for new card
      
      // Reset transition flag after enter animation completes
      setTimeout(() => {
        this.isTransitioning.set(false);
        this.transitionDirection.set(null);
      }, 500);
    }, 500);
  }
  
  nextCard(): void{
    // Don't allow if already transitioning or at last card
    if (this.isTransitioning() || this.index() >= this.cards.length) {
      return;
    }
    
    // Trigger forward transition animation
    this.transitionDirection.set('forward');
    this.isTransitioning.set(true);
    
    // Wait for exit animation to complete before changing card
    setTimeout(() => {
      this._index.update(v => v+1);
      this.isShowingQuestion.set(true); // Reset to show question for new card
      
      // Reset transition flag after enter animation completes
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
