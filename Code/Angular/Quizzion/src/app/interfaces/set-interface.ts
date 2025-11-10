
export interface ISet {
    readonly id?: number;
    readonly title: string;
    readonly lessonPath?: string;
    readonly public: boolean;
    readonly creatorID: number;
    // readonly userSave?: number[];
    readonly tags: number[];
    readonly questions: number[];
}