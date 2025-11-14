
export interface ISet {
    readonly id?: number;
    readonly title: string;
    readonly lessonPath?: string;
    readonly isPublic: boolean;
    readonly creatorID: number;
    readonly views?: number;
    readonly saves?: number;
}