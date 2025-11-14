import { Component, signal, ChangeDetectionStrategy, inject, OnInit, OnDestroy, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { SetService } from '../../services/set-service';
import { Set } from '../../models/set';
import { Subscription } from 'rxjs';
import { ImageService } from '../../services/image-service';
import { Router } from '@angular/router';
import { Question } from '../../models/question';

@Component({
  selector: 'app-exam-game-page',
  imports: [
    CommonModule, 
    MatIconModule, 
    MatButtonModule, 
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    NavigationBanner
  ],
  templateUrl: './exam-game-page.html',
  styleUrl: './exam-game-page.css',
})
export class ExamGamePage implements OnInit, OnDestroy {
  private readonly formBuilder = inject(FormBuilder);
  private readonly setService = inject(SetService);
  private readonly imageService = inject(ImageService);
  private readonly router = inject(Router);
  private readonly subs: Subscription[] = [];

  answerForm = this.formBuilder.group({
    answer: ['', [Validators.required]]
  });

  private loadedSet = this.setService.currentSet()!;

  // private loadedSet: Set = Set.fromJson({
  //     title: 'Sample Set',
  //     isPublic: true,
  //     creatorID: 1,
  // });
  

  ngOnInit(): void {
    this.subs.push(this.loadedSet.loadTags(this.setService));
    this.subs.push(this.loadedSet.loadQuestions(this.setService));
    // this.loadedSet.questions.set([Question.fromJson({
    //   id: 1,
    //   questionType: 0,
    //   wording: 'Question 1',
    //   answer: 'validAnswer'
    // }), Question.fromJson({
    //   id: 2,
    //   questionType: 1,
    //   wording: 'flashcard-game-page.png',
    //   answer: 'validAnswer2'
    // })]);
  }

  private readonly currentQuestionIndex_ = signal<number>(0);

  private readonly score = signal({ wrong: 0, correct: 0 });

  readonly correctAnimation = signal<boolean>(false);
  readonly wrongAnimation = signal<boolean>(false);
  readonly showCorrectAnswer = signal<boolean>(false);
  readonly correctAnswerText = signal<string>('');
  readonly isAnimating = signal<boolean>(false);

  readonly showRecap = signal<boolean>(false);
  readonly userAnswers = signal<Array<{question: Question, userAnswer: string, isCorrect: boolean}>>([]);

  get currentQuestionIndex(): number {return this.currentQuestionIndex_() + 1;}

  get setLength(): number {return this.loadedSet.questions().length;}

  get wrongs(): number {return this.score().wrong;}

  get corrects(): number {return this.score().correct;}

  get currentQuestion() {
    return this.loadedSet.questions()[this.currentQuestionIndex_()];
  }

  getQuestionImageUrl(question: Question): string {
    return this.imageService.getImageUrl(question.wording);
  }

  submitAnswer() {
    if (this.answerForm.invalid) {
      this.answerForm.markAllAsTouched();
      return;
    }

    const userAnswer = this.answerForm.get('answer')?.value?.trim() || '';
    const correctAnswer = this.currentQuestion.answer.trim();
    const isCorrect = userAnswer.toLowerCase() === correctAnswer.toLowerCase();
    
    this.userAnswers.update(answers => [
      ...answers,
      { question: this.currentQuestion, userAnswer, isCorrect }
    ]);
    
    this.isAnimating.set(true);
    this.answerForm.get('answer')?.disable();
    
    if(isCorrect){
      this.correctAnimation.set(true);
      this.score.set({wrong: this.wrongs, correct: this.corrects+1});
      
      setTimeout(() => {
        this.correctAnimation.set(false);
        this.isAnimating.set(false);
        this.answerForm.get('answer')?.enable();
        this.moveToNextQuestion();
      }, 800);
    }
    else{
      this.wrongAnimation.set(true);
      this.correctAnswerText.set(correctAnswer);
      this.showCorrectAnswer.set(true);
      this.score.set({wrong: this.wrongs+1, correct: this.corrects});
      
      setTimeout(() => {
        this.wrongAnimation.set(false);
        this.showCorrectAnswer.set(false);
        this.isAnimating.set(false);
        this.answerForm.get('answer')?.enable();
        this.moveToNextQuestion();
      }, 2000);
    }
  }

  private moveToNextQuestion() {
    if(this.currentQuestionIndex_() + 1 >= this.setLength){
      this.showRecap.set(true);
    }
    else{
      this.currentQuestionIndex_.update(v => v+1);
      this.answerForm.reset();
      this.answerForm.markAsUntouched();
      this.answerForm.markAsPristine();
    }
  }

  exitQuiz() {
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/set-page']);
    });
  }

  ngOnDestroy(): void {
    this.subs.forEach(sub => sub.unsubscribe());
  }
}
