import { signal } from '@angular/core';
import { Set } from './set';
import { IQuestion } from '../interfaces/question-interface';

export class Question {
  private readonly id_: number;
  private questionType_: number
  private wording_: string;
  private answer_: string;
  readonly questionSet = signal<Set|null>(null);

  constructor(questionData: IQuestion) {
    this.id_ = questionData.id? questionData.id : -1;
    this.questionType_ = questionData.questionType; //Tag.fromJson(questionData.questionType).getName;
    this.wording_ = questionData.wording;
    this.answer_ = questionData.answer;
    //this.questionSet.set(Set.fromJson(questionData.questionSet));
  }

  static fromJson(questionData: IQuestion): Question {
    const question = new Question({
      id: questionData.id? questionData.id : -1,
      questionType: questionData.questionType,
      wording: questionData.wording,
      answer: questionData.answer,
      questionSet: questionData.questionSet
    });
    return question;
  }

  public get id(): number {
    return this.id_;
  }

  public get questionType(): number {
    return this.questionType_;
  }

  public get wording(): string {
    return this.wording_;
  }

  public get answer(): string {
    return this.answer_;
  }

}
