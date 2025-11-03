import { ISet } from "../interfaces/set-interface";

export interface IUser {
    readonly id: number;
    readonly username: string;
    readonly password: string;
    readonly email: string;
    readonly revisionStreak: number;
    readonly createdSets?: ISet[];
    readonly savedSets?: ISet[];
}