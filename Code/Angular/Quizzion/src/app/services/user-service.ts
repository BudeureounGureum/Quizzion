import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';
import { Observable, tap, map, of } from 'rxjs';
import { IUser } from '../interfaces/user-interface';
import { ISet } from '../interfaces/set-interface';
import { ILogin } from '../interfaces/login-interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly BackEndURL: string = 'http://localhost:8090/api/user/';

  readonly loggedInUser = signal<User | null>(new User({id: -1, username: 'James', email: '', revisionStreak: 0}));
  readonly viewedUser = signal<User | null>(null);
  
  private readonly savedSetsCache = signal<ISet[]>([]);
  private readonly createdSetsCache = signal<ISet[]>([]);
  private readonly viewedUserPublicSetsCache = signal<ISet[]>([]);

  getUser(id: number): Observable<User | null> {
    return this.http.get<IUser>(this.BackEndURL + id).pipe(
      map((userData: IUser) => User.fromJson(userData))
    );
  }

  registerUser(user: IUser): Observable<User | null> {
    return this.http.post<IUser>('http://localhost:8090/api/auth/register', user).pipe(
      tap((userData: IUser) => {
        const newUser: User = User.fromJson(userData);
        this.loggedInUser.set(newUser);
      }),
      map((userData: IUser) => this.loggedInUser())
    );
  }

  logUser(user: ILogin): Observable<User | null> {
    return this.http.post<IUser>('http://localhost:8090/api/auth/login', user).pipe(
      tap((userData: IUser) => {
        const loggedUser: User = User.fromJson(userData);
        this.loggedInUser.set(loggedUser);
      }),
      map((userData: IUser) => this.loggedInUser())
    );
  }

  saveSet(setID: number): Observable<ISet | null> {
    return this.http.patch<ISet>(this.BackEndURL + this.loggedInUser()!.id + '/addSaveSet/' + setID, {});
  }

  removeSet(setID: number): Observable<ISet | null> {
    return this.http.patch<ISet>(this.BackEndURL + this.loggedInUser()!.id + '/removeSaveSet/' + setID, {});
  }

  searchUser(username: string): Observable<User | null> {
    return this.http.get<IUser>(this.BackEndURL + 'search=' + username).pipe(
      map((userData: IUser) => User.fromJson(userData))
    );
  }

  getUserSavedSets(forceRefresh: boolean = false): Observable<ISet[]> {
    if (!forceRefresh && this.savedSetsCache().length > 0) {
      return of(this.savedSetsCache());
    }

    return this.http.get<ISet[]>(this.BackEndURL + this.loggedInUser()!.id + '/savedSets').pipe(
      tap((setsData: ISet[]) => {
        this.savedSetsCache.set(setsData);
      }),
      map((setsData: ISet[]) => setsData)
    );
  }

  refreshSavedSets(): Observable<ISet[]> {
    return this.getUserSavedSets(true);
  }

  getUserCreatedSets(forceRefresh: boolean = false): Observable<ISet[]> {
    if (!forceRefresh && this.createdSetsCache().length > 0) {
      return of(this.createdSetsCache());
    }

    return this.http.get<ISet[]>(this.BackEndURL + this.loggedInUser()!.id + '/createdSets').pipe(
      tap((setsData: ISet[]) => {
        this.createdSetsCache.set(setsData);
      }),
      map((setsData: ISet[]) => setsData)
    );
  }

  refreshCreatedSets(): Observable<ISet[]> {
    return this.getUserCreatedSets(true);
  }

  getUserById(userId: number): Observable<User | null> {
    return this.http.get<IUser>(this.BackEndURL + userId).pipe(
      tap((userData: IUser) => {
        const user = User.fromJson(userData);
        this.viewedUser.set(user);
      }),
      map((userData: IUser) => User.fromJson(userData))
    );
  }

  getUserPublicSets(userId: number, forceRefresh: boolean = false): Observable<ISet[]> {
    if (!forceRefresh && this.viewedUser()?.id === userId && this.viewedUserPublicSetsCache().length > 0) {
      return of(this.viewedUserPublicSetsCache());
    }

    return this.http.get<ISet[]>(this.BackEndURL + userId + '/publicSets').pipe(
      tap((setsData: ISet[]) => {
        this.viewedUserPublicSetsCache.set(setsData);
      }),
      map((setsData: ISet[]) => setsData)
    );
  }

  clearViewedUser(): void {
    this.viewedUser.set(null);
    this.viewedUserPublicSetsCache.set([]);
  }

  logout(): Observable<number | null> {
    return this.http.post<number>('http://localhost:8090/api/auth/logout', {}).pipe(
      tap(() => {
        this.loggedInUser.set(null);
        this.savedSetsCache.set([]);
        this.createdSetsCache.set([]);
        this.clearViewedUser();
      }));
  }
}

