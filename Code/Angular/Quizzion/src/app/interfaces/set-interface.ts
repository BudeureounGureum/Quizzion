import {IQuestion} from '../interfaces/question-interface';
import {ITag} from '../interfaces/tag-interface';

export interface ISet {
    id: number;
    title: string;
    lessonPath?: string;
    public: boolean;
    readonly questions: IQuestion[];
    tags: ITag[];
}