import { signal } from '@angular/core';
import { IUser } from '../interfaces/user-interface';
import { Set } from './set';

export class User {
  readonly id: number;
  readonly username = signal<string>('');
  private readonly password = signal<string>('');
  readonly email: string;
  readonly revisionStreak = signal<number>(0);
  readonly creadtedSets = signal<Set[]>([]);
  readonly savedSets = signal<Set[]>([]);

  constructor(data: IUser){
    this.id = data.id? data.id : -1;
    this.username.set(data.username);
    this.password.set(data.password);
    this.email = data.email;
    this.revisionStreak.set(data.revisionStreak);
    // if(data.createdSets){
    //   this.creadtedSets.set(data.createdSets.map((set: ISet) => Set.fromJson(set)));
    // }
    // if(data.savedSets){
    //   this.savedSets.set(data.savedSets.map((set: ISet) => Set.fromJson(set)));
    // }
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
