import { signal } from '@angular/core';
import { tap } from 'rxjs';
import { Question } from './question';
import { Tag } from './tag';
import { ISet } from '../interfaces/set-interface';

export class Set {
  private readonly id_: number;
  private title_: string;
  private lessonPath_: string;
  private isPublic_: boolean;
  private readonly idCreator_: number;
  private views_: number;
  private saves_: number;
  readonly tags = signal<Tag[]>([]);
  readonly questions = signal<Question[]>([]);

  constructor(setData: ISet) {
    this.id_ = setData.id? setData.id : -1;
    this.title_ = setData.title;
    this.lessonPath_ = setData.lessonPath? setData.lessonPath : '';
    this.isPublic_ = setData.isPublic;
    this.idCreator_ = setData.idCreator;
    this.views_ = setData.views? setData.views : 0;
    this.saves_ = setData.saves? setData.saves : 0;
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

  public get isPublic(): boolean {
    return this.isPublic_;
  }

  public get idCreator(): number {
    return this.idCreator_;
  }

  public get views(): number {
    return this.views_;
  }
  
  public get saves(): number {
    return this.saves_;
  }

  /**
   * Load tags for this set. Should be called from a component that can manage the subscription.
   * @param setService The SetService instance to use for loading tags
   * @returns Observable that emits the tags and updates the tags signal
   */
  public loadTags(setService: any) {
    if (this.id_ === -1) return;
    
    return setService.getTags(this.id_).pipe(
      tap((data: any[]) => {
        this.tags.set(data.map((tag: any) => Tag.fromJson(tag)));
      })
    );
  }

  public loadQuestions(setService: any) {
    if (this.id_ === -1) return;
    
    return setService.getQuestions(this.id_).pipe(
      tap((data: any[]) => {
        console.log(`Loading questions for set ${this.id_}, received:`, data);
        this.questions.set(data.map((question: any) => Question.fromJson(question)));
        console.log(`Questions array now has ${this.questions().length} items`);
      })
    );
  }

  /**
   * Convert this Set instance to a plain ISet object for serialization
   */
  public toJson(): ISet {
    return {
      id: this.id_,
      title: this.title_,
      lessonPath: this.lessonPath_,
      isPublic: this.isPublic_,
      idCreator: this.idCreator_,
      views: this.views_,
      saves: this.saves_,
      tags: this.tags().map(tag => ({
        id: tag.id,
        name: tag.name
      })),
      questions: this.questions().map(question => question.toJson())
    };
  }

  public static fromJson(setData: ISet): Set {
    const set = new Set(
      {
      id: setData.id,
      title: setData.title,
      lessonPath: setData.lessonPath,
      isPublic: setData.isPublic,
      idCreator: setData.idCreator,
      views: setData.views,
      saves: setData.saves,
      }
    );
    
    // Restore tags if they exist
    if (setData.tags && setData.tags.length > 0) {
      set.tags.set(setData.tags.map(tagData => Tag.fromJson(tagData)));
    }
    
    // Restore questions if they exist
    if (setData.questions && setData.questions.length > 0) {
      set.questions.set(setData.questions.map(questionData => Question.fromJson(questionData)));
    }
    
    return set;
  }
}
