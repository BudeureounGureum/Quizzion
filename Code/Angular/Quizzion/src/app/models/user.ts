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
    this.password.set(data.password? data.password : '');
    this.email = data.email;
    this.revisionStreak.set(data.revisionStreak);
  }

  static fromJson(data: IUser): User {
    const user = new User({
      id: data.id,
      username: data.username,
      password: data.password,
      email: data.email,
      revisionStreak: data.revisionStreak,
    });
    return user;
  }

  static toJson(user: User, password: boolean): IUser {
    return {
      id: user.id,
      username: user.username(),
      password: password?user.password(): '',
      email: user.email,
      revisionStreak: user.revisionStreak(),
    };
  }
}
