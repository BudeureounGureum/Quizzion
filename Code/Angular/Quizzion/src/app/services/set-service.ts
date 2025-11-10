import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Set } from '../models/set';

@Injectable({
  providedIn: 'root'
})
export class SetService {
  private readonly http = inject(HttpClient);
  private readonly BackEndURL = 'http://localhost:8090';

  /*getCreatedSets(userID: number): Observable<Set[]> {
    return this.http.get<Set[]>(this.BackEndURL + '/api/user/' + userID + '/createdSets').pipe(

    );*/
}
