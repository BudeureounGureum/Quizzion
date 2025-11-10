import { signal } from '@angular/core';
import { Question } from './question';
import { Tag } from './tag';
import { ISet } from '../interfaces/set-interface';

export class Set{
  private readonly id_: number;
  private title_: string;
  private lessonPath_: string;
  private public_: boolean;
  private readonly creatorID_: number;
  // usersSave on s'en fou??
  readonly tags = signal<Tag[]>([]);
  readonly questions = signal<Question[]>([]);

  constructor(setData: ISet) {
    this.id_ = setData.id? setData.id : -1;
    this.title_ = setData.title;
    this.lessonPath_ = setData.lessonPath? setData.lessonPath : '';
    this.public_ = true;//setData.isPublic;
    this.creatorID_ = setData.creatorID;
    // if(setData.questions){
    //   this.questions.set(setData.questions.map((q: IQuestion) => Question.fromJson(q)));
    // }
    // if(setData.tags){
    //   this.tags.set(setData.tags.map((t: ITag) => Tag.fromJson(t)));
    // }
  }

  public get id(): number {
    return this.id_;
  }

  public get title(): string {
    return this.title_;
  }

  public get lessonPath(): string {
    return this.lessonPath_;
  }

  public get public(): boolean {
    return this.public_;
  }

  public get creatorID(): number {
    return this.creatorID_;
  }

  // public get getQuestions(): Question[] {
  //   return [...this.questions()];
  // }

  // public get getTags(): Tag[] {
  //   let result: Tag[] = Object.assign([], this.tags); 
  //   return result;
  // }

  public static fromJson(setData: ISet): Set {
    const set = new Set(
      {
      id: setData.id? setData.id : -1,
      title: setData.title,
      lessonPath: setData.lessonPath? setData.lessonPath : '',
      public: setData.public,
      creatorID: setData.creatorID,
      questions: setData.questions,
      tags: setData.tags
      }
    );
    return set;
  }
}
