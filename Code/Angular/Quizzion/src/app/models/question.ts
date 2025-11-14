import { signal } from '@angular/core';
import { Set } from './set';
import { IQuestion } from '../interfaces/question-interface';

export class Question {
  private readonly id_: number;
  private questionType_: number
  private wording_: string;
  private answer_: string;

  constructor(questionData: IQuestion) {
    this.id_ = questionData.id? questionData.id : -1;
    this.questionType_ = this.normalizeQuestionType(questionData.questionType);
    this.wording_ = questionData.wording;
    this.answer_ = questionData.answer;
  }

  /**
   * Convert string question type to number for internal use
   * "TEXT" -> 0, "IMAGE" -> 1
   */
  private normalizeQuestionType(type: string): number {
    return type === 'TEXT' ? 0 : 1;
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

  /**
   * Convert question back to string format for backend
   * 0 -> "TEXT", 1 -> "IMAGE"
   */
  public toJson(): IQuestion {
    return {
      id: this.id_,
      questionType: this.questionType_ === 0 ? 'TEXT' : 'IMAGE',
      wording: this.wording_,
      answer: this.answer_
    };
  }

}
