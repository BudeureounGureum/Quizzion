import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of, tap } from 'rxjs';
import { Set } from '../models/set';
import { ISet } from '../interfaces/set-interface';
import { ITag } from '../interfaces/tag-interface';

@Injectable({
  providedIn: 'root'
})
export class SetService {
  private readonly http = inject(HttpClient);
  private readonly BackEndURL = 'http://localhost:8090/api/questionset/';

  private readonly popularSetsCache = signal<ISet[]>(this.loadFromStorage('popularSetsCache', []));
  readonly currentSet = signal<Set | null>(this.loadCurrentSet());

  private loadCurrentSet(): Set | null {
    const stored = sessionStorage.getItem('currentSet');
    if (stored) {
      try {
        const setData = JSON.parse(stored);
        return Set.fromJson(setData);
      } catch {
        console.warn('Failed to parse currentSet from sessionStorage');
        return null;
      }
    }
    return null;
  }

  private loadFromStorage<T>(key: string, defaultValue: T): T {
    const stored = sessionStorage.getItem(key);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return defaultValue;
      }
    }
    return defaultValue;
  }


  postSet(setData: ISet): Observable<Set | null> {
    return this.http.post<ISet>(this.BackEndURL + 'add', setData).pipe(
      map((data: ISet) => Set.fromJson(data))
    );
  }

  updateSet(setData: ISet): Observable<Set | null> {
    return this.http.put<ISet>(this.BackEndURL + 'update', setData).pipe(
      tap((data: ISet) => {
        const currentSet = this.currentSet();
        const updatedSet = Set.fromJson(data);
        
        // Preserve tags and questions from the current set if they exist
        if (currentSet) {
          updatedSet.tags.set(currentSet.tags());
          updatedSet.questions.set(currentSet.questions());
        }
        
        this.currentSet.set(updatedSet);
        sessionStorage.setItem('currentSet', JSON.stringify(updatedSet.toJson()));
      }),
      map((data: ISet) => this.currentSet())
    );
  }

  deleteSet(setID: number): Observable<void> {
    return this.http.delete<void>(this.BackEndURL + setID + '/delete').pipe(
      tap(() => {
        this.currentSet.set(null);
        sessionStorage.removeItem('currentSet');
      })
    );
  }

  searchSets(query: string): Observable<ISet[] | null> {
    return this.http.get<ISet[]>(this.BackEndURL + 'search=' + query);
  }

  addTag(tagID: number): Observable<ITag | null> {
    return this.http.patch<ITag>(this.BackEndURL + this.currentSet()?.id + '/addtag/' + tagID, {});
  }

  removeTag(tagID: number): Observable<number | null> {
    return this.http.patch<number>(this.BackEndURL + this.currentSet()?.id + '/removetag/' + tagID, {});
  }

  addQuestion(questionID: number): Observable<ISet | null> {
    console.log('Adding question with ID:', questionID, 'to set ID:', this.currentSet()?.id);
    return this.http.patch<ISet>(this.BackEndURL + this.currentSet()?.id + '/addquestion/' + questionID, {});
  }

  removeQuestion(questionID: number): Observable<number | null> {
    return this.http.patch<number>(this.BackEndURL + this.currentSet()?.id + '/removequestion/' + questionID, {});
  }

  addView(): Observable<ISet | null> {
    return this.http.patch<ISet>(this.BackEndURL + this.currentSet()?.id + '/addOneView', {});
  }

  getTags(setID: number): Observable<ITag[]> {
    return this.http.get<ITag[]>(this.BackEndURL + setID + '/tags');
  }

  getQuestions(setID: number): Observable<any[]> {
    return this.http.get(this.BackEndURL + setID + '/getquestions', { responseType: 'text' }).pipe(
      map((response: string) => {
        try {
          return JSON.parse(response);
        } catch (error) {
          console.error('Error parsing questions response:', error);
          console.log('Raw response:', response);
          throw error;
        }
      })
    );
  }

  getPopularSets(forceRefresh: boolean = false): Observable<ISet[]> {
    if (!forceRefresh && this.popularSetsCache().length > 0) {
      return of(this.popularSetsCache());
    }

    return this.http.get<ISet[]>(this.BackEndURL + 'popular').pipe(
      tap((setsData: ISet[]) => {
        this.popularSetsCache.set(setsData);
        sessionStorage.setItem('popularSetsCache', JSON.stringify(setsData));
      }),
      map((setsData: ISet[]) => setsData)
    );
  }

  refreshPopularSets(): Observable<ISet[]> {
    return this.getPopularSets(true);
  }

  setCurrentSet(set: Set | null): void {
    this.currentSet.set(set);
    if (set) {
      // Convert Set instance to ISet plain object for storage (includes tags and questions)
      const setData = set.toJson();
      console.log('Storing currentSet to sessionStorage:', setData);
      sessionStorage.setItem('currentSet', JSON.stringify(setData));
    } else {
      sessionStorage.removeItem('currentSet');
    }
  }
}
