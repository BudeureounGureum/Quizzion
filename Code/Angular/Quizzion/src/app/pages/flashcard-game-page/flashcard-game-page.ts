import { Component, computed, inject, signal } from '@angular/core';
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
  styleUrl: './flashcard-game-page.css'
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
  }) || [{wording: 'No cards available', answer: 'No cards available'}];
  private readonly _index = signal<number>(1);
  readonly index = this._index.asReadonly();
  private readonly isShowingQuestion = signal<boolean>(true);
  readonly questionState = computed<string>(() => this.isShowingQuestion()? 'shown-flashcard' : 'hidden-flashcard');
  readonly answerState = computed<string>(() => this.isShowingQuestion()? 'hidden-flashcard' : 'shown-flashcard');
  readonly firstQuestionAnswerState = computed<string>(() => this._index()%2 === 0? 'flashcard-group-hidden' : 'flashcard-group-shown');
  readonly secondQuestionAnswerState = computed<string>(() => this._index()%2 === 0? 'flashcard-group-shown' : 'flashcard-group-hidden');
  private readonly _setLength: number = this.cards.length // computed<number>(() => this.cards.length);

  get setLength(): number {return this._setLength;};

  readonly questionCardText = computed(() => this.cards[this.index() - 1].wording);

  readonly answerCardText = computed(() => this.cards[this.index() - 1].answer);

  toggleDisplayedText(): void{
    this.isShowingQuestion.update(v => !v);
  }
  
  nextCard(): void{
    if (this.index() === this.cards.length){ // replace by computed if implement ability to go to the previous flashcard
      this.redirectToSetPage();
    } else {
      this._index.update(v => v+1);
    }
  }

  redirectToSetPage() {
    this.router.navigate(['/landing-page']);
  }
}
