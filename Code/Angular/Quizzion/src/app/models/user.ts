import { signal } from '@angular/core';
import { IUser } from '../interfaces/user-interface';
import { Set } from './set';
import { ISet } from '../interfaces/set-interface';

export class User {
  readonly id: number;
  username = signal<string>('');
  password = signal<string>('');
  readonly email: string;
  revisionStreak = signal<number>(0);
  creadtedSets = signal<Set[]>([]);
  savedSets = signal<Set[]>([]);
  constructor(data: IUser){
    this.id = data.id;
    this.username.set(data.username);
    this.password.set(data.password);
    this.email = data.email;
    this.revisionStreak.set(data.revisionStreak);
    if(data.createdSets){
      this.creadtedSets.set(data.createdSets.map((set: ISet) => Set.fromJson(set)));
    }
    if(data.savedSets){
      this.savedSets.set(data.savedSets.map((set: ISet) => Set.fromJson(set)));
    }
  }

  static fromJson(data: IUser): User {
    const user = new User({
      id: data.id,
      username: data.username,
      password: data.password,
      email: data.email,
      revisionStreak: data.revisionStreak,
      createdSets: data.createdSets? data.createdSets : undefined,
      savedSets: data.savedSets? data.savedSets : undefined
    });
    return user;
  }
}
