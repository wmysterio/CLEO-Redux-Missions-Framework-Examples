import { BaseMission } from "../../BaseMission";
import { MISSI13 } from "./MISSI13";
import { MISSI14 } from "./MISSI14";
import { MISSI15 } from "./MISSI15";

export class MISSI12 extends BaseMission {

    public onInitEvent(): void {
        log(__dirname);
        switch (Math.RandomIntInRange(1, 4)) {
            case 1:
                this.setSubMission(MISSI13);
                break;
            case 2:
                this.setSubMission(MISSI14);
                break;
            case 3:
                this.setSubMission(MISSI15);
                break;
        }
    }

}