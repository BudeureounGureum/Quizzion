
export interface IUser {
    readonly id?: number;
    readonly username: string;
    readonly password: string;
    readonly email: string;
    readonly revisionStreak: number;
    readonly createdSets?: number;
    readonly savedSets?: number;
}