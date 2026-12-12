import GameServer from "../../Game";
import ArenaEntity from "../../Native/Arena";

import ShapeManager from "../../Misc/ShapeManager";
import { Inputs } from "../../Entity/AI";
import { CameraEntity } from "../../Native/Camera";
import TankBody from "../../Entity/Tank/TankBody";
import { Color, PhysicsFlags, StyleFlags, Tank } from "../../Const/Enums";
import { SandboxShapeManager } from "../Sandbox";

/**
 * Sandbox Gamemode Arena
 */
export default class SpikeboxArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "spike";
    /** Limits shape count to floor(12.5 * player count) */
    protected shapes: ShapeManager = new SandboxShapeManager(this);

    public constructor(game: GameServer) {
        super(game);

        this.updateBounds(2500, 2500);

        const spike = new TankBody(this.game, new CameraEntity(this.game), new Inputs());

        spike.cameraEntity.cameraData.player = spike;
        spike.setTank(Tank.Spike);
        spike.styleData.flags &= ~StyleFlags.isFlashing;
        spike.physicsData.flags |= PhysicsFlags.isBase;
        /* @ts-ignore */
        spike.damageReduction = 0;
        Object.defineProperty(spike, "damagePerTick", {
            get() {
                return 0;
            },
            set() {}
        });
        spike.physicsData.values.pushFactor = 24;
        spike.physicsData.absorbtionFactor = 0.0;
        spike.cameraEntity.setLevel(101);
        spike.styleData.color = Color.TeamBlue;
    }

    public tick(tick: number) {
        const arenaSize = Math.floor(25 * Math.sqrt(Math.max(this.game.clients.size, 1))) * 100;
        if (this.width !== arenaSize || this.height !== arenaSize) this.updateBounds(arenaSize, arenaSize);

        super.tick(tick);
    }
}
