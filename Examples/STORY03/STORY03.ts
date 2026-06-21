import { BaseStoryline } from "../../BaseStoryline";
import { MISSI12 } from "./MISSI12";

export class STORY03 extends BaseStoryline {

    public constructor() {
        super();
        this.addMission(MISSI12);
    }

}