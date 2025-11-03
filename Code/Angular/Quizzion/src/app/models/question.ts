import { signal } from '@angular/core';
import { Set } from './set';
import { IQuestion } from '../interfaces/question-interface';
import { Tag } from './tag';

export class Question {
  private id: number;
  private questionType: string
  private wording: string;
  private answer: string;
  private questionSet = signal<Set|null>(null);

  constructor(questionData: IQuestion) {
    this.id = questionData.id? questionData.id : -1;
    this.questionType = Tag.fromJson(questionData.questionType).getName;
    this.wording = questionData.wording;
    this.answer = questionData.answer;
    this.questionSet.set(Set.fromJson(questionData.questionSet));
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

  public get getId(): number {
    return this.id;
  }

  public get getQuestionType(): string {
    return this.questionType;
  }

  public get getWording(): string {
    return this.wording;
  }

  public get getAnswer(): string {
    return this.answer;
  }
}
