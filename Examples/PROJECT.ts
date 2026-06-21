import { BaseProject } from "../../MFramework/BaseProject";
import { STORY00 } from "./STORY00/STORY00";
import { STORY01 } from "./STORY01/STORY01";
import { STORY02 } from "./STORY02/STORY02";
import { STORY03 } from "./STORY03/STORY03";

export class PROJECT extends BaseProject {

    public constructor() {
        super();
        this.addStoryline(STORY00); // 0
        this.addStoryline(STORY01); // 1
        this.addStoryline(STORY02); // 2
        this.addStoryline(STORY03); // 3
    }

}