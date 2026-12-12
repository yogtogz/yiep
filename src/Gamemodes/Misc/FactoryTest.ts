import GameServer from "../../Game";
import ArenaEntity from "../../Native/Arena";

import ShapeManager from "../../Misc/ShapeManager";
import { Inputs } from "../../Entity/AI";
import { CameraEntity } from "../../Native/Camera";
import TankBody from "../../Entity/Tank/TankBody";
import { Color, PhysicsFlags, StyleFlags, Tank } from "../../Const/Enums";
import { SandboxShapeManager } from "../Sandbox";
import Client from "../../Client";

/**
 * Sandbox Gamemode Arena
 */
export default class FactoryTestArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "factory";
    /** Limits shape count to floor(12.5 * player count) */
    protected shapes: ShapeManager = new SandboxShapeManager(this);

    /** The Fac */
    private nimdac: TankBody;

    public constructor(game: GameServer) {
        super(game);

        this.updateBounds(2500, 2500);

        const nimdac = this.nimdac = new TankBody(this.game, new CameraEntity(this.game), new Inputs());

        nimdac.cameraEntity.cameraData.player = nimdac;
        nimdac.setTank(Tank.Factory);
        nimdac.barrels[0].droneCount = 6;
        nimdac.styleData.flags &= ~StyleFlags.isFlashing;
        nimdac.physicsData.flags |= PhysicsFlags.isBase;
        /* @ts-ignore */
        nimdac.damageReduction = 0;
        /* @ts-ignore */
        nimdac.damagePerTick = 0;
        Object.defineProperty(nimdac, "damagePerTick", {
            get() {
                return 0;
            },
            set() {}
        });
        nimdac.physicsData.values.pushFactor = 50;
        nimdac.physicsData.absorbtionFactor = 0.0;
        nimdac.cameraEntity.setLevel(150);
        nimdac.styleData.color = Color.Neutral;
        nimdac.nameData.name = "The Factory"
    }

    public spawnPlayer(tank: TankBody, client: Client) {
        if (!this.nimdac || !this.nimdac.barrels[0]) {
            return super.spawnPlayer(tank, client);
        }

        const {x, y} = this.nimdac.getWorldPosition();
        const barrel = this.nimdac.barrels[0];
        const shootAngle = barrel.definition.angle + this.nimdac.positionData.values.angle

        tank.positionData.values.x = x + (Math.cos(shootAngle) * barrel.physicsData.values.size * 0.5) - Math.sin(shootAngle) * barrel.definition.offset * this.nimdac.scaleFactor;
        tank.positionData.values.y = y + (Math.sin(shootAngle) * barrel.physicsData.values.size * 0.5) + Math.cos(shootAngle) * barrel.definition.offset * this.nimdac.scaleFactor;
        tank.addVelocity(shootAngle, 40);
    }

    public tick(tick: number) {
        const arenaSize = Math.floor(25 * Math.sqrt(Math.max(this.game.clients.size, 1))) * 100;
        if (this.width !== arenaSize || this.height !== arenaSize) this.updateBounds(arenaSize, arenaSize);
        if (this.nimdac && this.nimdac.inputs) {
            this.nimdac.inputs.mouse.magnitude = 5;
            this.nimdac.inputs.mouse.angle += 0.03;
        }
        super.tick(tick);
    }
}
