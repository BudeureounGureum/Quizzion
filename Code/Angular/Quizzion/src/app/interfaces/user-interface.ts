
export interface IUser {
    readonly id?: number;
    readonly username: string;
    readonly password?: string;
    readonly email: string;
    readonly revisionStreak: number;
}