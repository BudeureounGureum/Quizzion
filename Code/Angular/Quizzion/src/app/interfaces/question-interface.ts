
export interface IQuestion {
    readonly id?: number;
    readonly questionType: number;
    readonly wording: string;
    readonly answer: string;
    readonly questionSet?: number;
}