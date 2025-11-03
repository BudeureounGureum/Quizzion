import { signal } from '@angular/core';
import { Question } from './question';
import { Tag } from './tag';
import { ISet } from '../interfaces/set-interface';
import { ITag } from '../interfaces/tag-interface';
import { IQuestion } from '../interfaces/question-interface';

export class Set{
  private readonly id: number;
  private title: string;
  private lessonPath: string;
  private public: boolean;
  private questions = signal<Question[]>([]);
  private tags = signal<Tag[]>([]);

  constructor(setData: ISet) {
    this.id = setData.id;
    this.title = setData.title;
    this.lessonPath = setData.lessonPath? setData.lessonPath : '';
    this.public = true;//setData.isPublic;
    if(setData.questions){
      this.questions.set(setData.questions.map((q: IQuestion) => Question.fromJson(q)));
    }
    if(setData.tags){
      this.tags.set(setData.tags.map((t: ITag) => Tag.fromJson(t)));
    }
  }

  public get getId(): number {
    return this.id;
  }

  public get getTitle(): string {
    return this.title;
  }

  public get getLessonPath(): string {
    return this.lessonPath;
  }

  public get isPublic(): boolean {
    return this.public;
  }

  public get getQuestions(): Question[] {
    return [...this.questions()];
  }

  public get getTags(): Tag[] {
    let result: Tag[] = Object.assign([], this.tags); 
    return result;
  }

  public static fromJson(setData: ISet): Set {
    const set = new Set(
      {
      id: setData.id,
      title: setData.title,
      lessonPath: setData.lessonPath? setData.lessonPath : '',
      public: setData.public,
      questions: setData.questions,
      tags: setData.tags
      }
    );
    return set;
  }
}
