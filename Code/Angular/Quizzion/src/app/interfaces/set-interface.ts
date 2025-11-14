
import { ITag } from './tag-interface';
import { IQuestion } from './question-interface';

export interface ISet {
    readonly id?: number;
    readonly title: string;
    readonly lessonPath?: string;
    readonly isPublic: boolean;
    readonly idCreator: number;
    readonly views?: number;
    readonly saves?: number;
    readonly tags?: ITag[];
    readonly questions?: IQuestion[];
}