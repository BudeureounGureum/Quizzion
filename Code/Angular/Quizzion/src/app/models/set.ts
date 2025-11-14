import { signal } from '@angular/core';
import { Question } from './question';
import { Tag } from './tag';
import { ISet } from '../interfaces/set-interface';

export class Set {
  private readonly id_: number;
  private title_: string;
  private lessonPath_: string;
  private isPublic_: boolean;
  private readonly creatorID_: number;
  private views_: number;
  private saves_: number;
  readonly tags = signal<Tag[]>([]);
  readonly questions = signal<Question[]>([]);

  constructor(setData: ISet) {
    this.id_ = setData.id? setData.id : -1;
    this.title_ = setData.title;
    this.lessonPath_ = setData.lessonPath? setData.lessonPath : '';
    this.isPublic_ = setData.isPublic;
    this.creatorID_ = setData.creatorID;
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

  public get creatorID(): number {
    return this.creatorID_;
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
    
    return setService.getTags(this.id_).subscribe({
      next: (data: any[]) => {
        this.tags.set(data.map((tag: any) => Tag.fromJson(tag)));
      },
      error: (error: any) => { 
        console.error('Erreur lors de la récupération des tags:', error); 
      }
    });
  }

  public loadQuestions(setService: any) {
    if (this.id_ === -1) return;
    
    return setService.getQuestions(this.id_).subscribe({
      next: (data: any[]) => {
        this.questions.set(data.map((question: any) => Question.fromJson(question)));
      },
      error: (error: any) => { 
        console.error('Erreur lors de la récupération des questions:', error); 
      }
    });
  }

  public static fromJson(setData: ISet): Set {
    const set = new Set(
      {
      id: setData.id,
      title: setData.title,
      lessonPath: setData.lessonPath,
      isPublic: setData.isPublic,
      creatorID: setData.creatorID,
      views: setData.views,
      saves: setData.saves,
      }
    );
    return set;
  }
}
