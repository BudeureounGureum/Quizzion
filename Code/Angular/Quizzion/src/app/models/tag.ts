import { ITag } from "../interfaces/tag-interface";

export class Tag {
  private readonly id_: number;
  private readonly name_: string;

  constructor(tagData: ITag) {
    this.id_ = tagData.id? tagData.id : -1;
    this.name_ = tagData.name;
  }

  public get id(): number {
    return this.id_;
  }

  public get name(): string {
    return this.name_;
  }

  public toJson(): ITag {
    return {
      id: this.id_,
      name: this.name_
    };
  }

  public static fromJson(tagData: ITag): Tag {
    const tag = new Tag({
      id: tagData.id,
      name: tagData.name
    });
    return tag;
  }
}
