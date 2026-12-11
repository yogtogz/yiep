import AbstractShape from "../../Entity/Shape/AbstractShape";
import Crasher from "../../Entity/Shape/Crasher";
import ShapeManager from "../../Misc/ShapeManager";
import GameServer from "../../Game";
import ArenaEntity, { ArenaState } from "../../Native/Arena";

class ManyCrashersManager extends ShapeManager {
    protected get wantedShapes() {
        return 4000;
    }

    protected spawnShape(): AbstractShape {
        const shape = new Crasher(this.arena.game, Math.random() < 0.3);
        const loc = this.arena.findSpawnLocation();
        shape.positionData.values.x = loc.x;
        shape.positionData.values.y = loc.y;
        return shape;
    }
}

export default class CrashersArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "crashers";

    public constructor(game: GameServer) {
        super(game);
        this.state = ArenaState.OPEN;
        this.updateBounds(8_000, 8_000);
        this.shapes = new ManyCrashersManager(this);
    }
}
