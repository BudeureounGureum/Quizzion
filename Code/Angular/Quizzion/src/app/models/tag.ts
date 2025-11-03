import { ITag } from "../interfaces/tag-interface";

export class Tag {
  private id: number;
  private name: string;

  constructor(tagData: ITag) {
    this.id = tagData.id;
    this.name = tagData.name;
  }

  public get getId(): number {
    return this.id;
  }

  public get getName(): string {
    return this.name;
  }

  public static fromJson(tagData: ITag): Tag {
    const tag = new Tag({
      id: tagData.id,
      name: tagData.name
    });
    return tag;
  }
}
