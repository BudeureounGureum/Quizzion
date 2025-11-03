import { ISet } from "./set-interface";
import { ITag } from "./tag-interface";

export interface IQuestion {
    readonly id?: number;
    readonly questionType: ITag;
    readonly wording: string;
    readonly answer: string;
    readonly questionSet: ISet;
}