import ShapeManager from "../../Misc/ShapeManager";
import GameServer from "../../Game";
import ArenaEntity, { ArenaState } from "../../Native/Arena";

class ManyShapeManager extends ShapeManager {
    protected get wantedShapes() {
        return 10000;
    }
}

export default class HugeMapArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "hugemap";

    public constructor(game: GameServer) {
        super(game);
        this.state = ArenaState.OPEN;
        this.updateBounds(50_000, 50_000);
        this.shapes = new ManyShapeManager(this);
    }
}
