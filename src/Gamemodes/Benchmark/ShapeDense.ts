import ShapeManager from "../../Misc/ShapeManager";
import GameServer from "../../Game";
import ArenaEntity, { ArenaState } from "../../Native/Arena";

class ManyShapeManager extends ShapeManager {
    protected get wantedShapes() {
        return 5000;
    }
}

export default class ShapeDenseArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "shapedense";

    public constructor(game: GameServer) {
        super(game);
        this.state = ArenaState.OPEN;
        this.updateBounds(5_000, 5_000);
        this.shapes = new ManyShapeManager(this);
    }
}
