import { inject, Injectable, signal } from '@angular/core';
import { ITag } from '../interfaces/tag-interface';
import { map, Observable, of, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Tag } from '../models/tag';
import { ISet } from '../interfaces/set-interface';

@Injectable({
  providedIn: 'root',
})
export class TagService {
  private readonly BackEndURL = 'http://localhost:8090/api/tag';
  private readonly http = inject(HttpClient);

  availableTags = signal<Tag[]>(this.loadAvailableTags());

  private loadAvailableTags(): Tag[] {
    const stored = sessionStorage.getItem('availableTags');
    if (stored) {
      try {
        const tagsData = JSON.parse(stored);
        return tagsData.map((tag: ITag) => Tag.fromJson(tag));
      } catch {
        return [];
      }
    }
    return [];
  }

  searchSetsWithTag(tagID: number): Observable<ISet[] | null> {
    return this.http.get<ISet[]>(this.BackEndURL + '/' + tagID + '/questionsets').pipe(
      map((tagsData: ISet[]) => tagsData)
    );
  }

  getAvailableTags(): Observable<Tag[]> {
    if(this.availableTags().length === 0) {
      return this.http.get<ITag[]>(this.BackEndURL).pipe(
        tap((tagsData: ITag[]) => {
          this.availableTags.set(tagsData.map(tag => Tag.fromJson(tag)));
          sessionStorage.setItem('availableTags', JSON.stringify(tagsData));
        }),
        map((tagsData: ITag[]) => tagsData.map(tag => Tag.fromJson(tag)))
      );
    }
    return of(this.availableTags());
  }
}
