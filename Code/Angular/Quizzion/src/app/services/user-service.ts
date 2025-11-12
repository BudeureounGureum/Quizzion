import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';
import { Observable, tap, map } from 'rxjs';
import { IUser } from '../interfaces/user-interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly BackEndURL: string = 'http://localhost:8090';

  readonly user = signal<User | null>(null);

  getUser(id: number) : Observable<User | null> {
    return this.http.get<IUser>(this.BackEndURL + '/api/user/'+id).pipe(
      tap( (userData: IUser) => {
        const user: User = User.fromJson(userData);
        this.user.set(user);
      }),
      map( (userData: any) => {return this.user()})
    );
  }

  postUser(user: IUser) : Observable<IUser | null> {
    return this.http.post<IUser>(this.BackEndURL + '/api/user/', user).pipe(
      tap( (userData: IUser) => {
        const newUser: User = User.fromJson(userData);
        this.user.set(newUser);
      }),
      map( (userData: any) => {return userData})
    );
  }
}
