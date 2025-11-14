
export interface IQuestion {
    readonly id?: number;
    readonly questionType: string;
    readonly wording: string;
    readonly answer: string;
    readonly questionSet?: number;
}