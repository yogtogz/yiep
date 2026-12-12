import GameServer from "../../Game";
import ArenaEntity from "../../Native/Arena";

import ShapeManager from "../../Misc/ShapeManager";
import TankBody from "../../Entity/Tank/TankBody";
import { CameraEntity } from "../../Native/Camera";
import { Inputs } from "../../Entity/AI";
import { DevTank } from "../../Const/DevTankDefinitions";
import { ArenaFlags, Tank } from "../../Const/Enums";
import Client from "../../Client";
import FallenSpike from "../../Entity/Misc/Boss/FallenSpike";
import FallenOverlord from "../../Entity/Boss/FallenOverlord";
import FallenBooster from "../../Entity/Boss/FallenBooster";
import Guardian from "../../Entity/Boss/Guardian";
import Summoner from "../../Entity/Boss/Summoner";
import Defender from "../../Entity/Boss/Defender";
import { AI } from "../../Entity/AI";
/**
 * Only spawns crashers
 */
class ZeroShapeManager extends ShapeManager {
    protected get wantedShapes() {
        return 1;
    }
}


/**
 * Testing Arena
 */
export default class TestingArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "test";
    protected shapes: ShapeManager = new ZeroShapeManager(this);

    public constructor(game: GameServer) {
        super(game);

        this.updateBounds(4000, 4000);
        new FallenOverlord(game);
          new FallenSpike(game);
          new FallenBooster(game);
          new Defender(game);
          new Guardian(game);
          new Summoner(game);
          const bot = new AIPlayer(this, {
            name: "Yiep Assistant",
            startAtDefaultTank: true,
            randomTank: true,
            canLevelUp: true,
        });
        setInterval(() => {
          new FallenOverlord(game);
          new FallenSpike(game);
          new FallenBooster(game);
          new Defender(game);
          new Guardian(game);
          new Summoner(game);
          const bot = new AIPlayer(this, {
            name: "Yiep Assistant",
            startAtDefaultTank: true,
            randomTank: true,
            canLevelUp: true,
        });
        }, 300000);

        // const tank1 = this.spawnTestTank(Tank.Booster);
        // const tank2 = this.spawnTestTank(Tank.Annihilator);

        // tank1.inputs.mouse.x = - 2 * (tank1.position.x = 10000);
        // tank1.inputs.mouse.y = (tank1.position.y = -400);
        // tank1.setVelocity(0, 0);

        // tank2.inputs.mouse.x = 2 * (tank2.position.x = 10000);
        // tank2.inputs.mouse.y = (tank2.position.y = 400);
        // tank2.setVelocity(0, 0);

        // tank1.cameraEntity.camera.statLevels[Stat.Reload] = tank1.cameraEntity.camera.statLimits[Stat.Reload];
        // tank1.cameraEntity.camera.statLevels[Stat.MovementSpeed] = tank1.cameraEntity.camera.statLimits[Stat.MovementSpeed];
        // tank2.cameraEntity.camera.statLevels[Stat.Reload] = tank2.cameraEntity.camera.statLimits[Stat.Reload];
        // tank2.cameraEntity.camera.statLevels[Stat.MovementSpeed] = tank2.cameraEntity.camera.statLimits[Stat.MovementSpeed];   

        // setTimeout(() => {
        //     tank1.inputs.movement.magnitude = 1;
        //     tank1.inputs.movement.angle = Math.PI;
        //     tank1.inputs.movement.set = () => {};
        //     tank1.inputs.flags |= InputFlags.leftclick;
        //     tank2.inputs.movement.magnitude = 1;
        //     tank2.inputs.movement.angle = Math.PI;
        //     tank2.inputs.movement.set = () => {};
        //     tank2.inputs.flags |= InputFlags.leftclick;
        // }, 10000);
    }

    public spawnPlayer(tank: TankBody, client: Client): void {
        tank.setTank(DevTank.Developer);
    }

    private spawnTestTank(id: Tank | DevTank) {
        const testTank = new TankBody(this.game, new CameraEntity(this.game), new Inputs());
        testTank.cameraEntity.cameraData.player = testTank;
        testTank.setTank(id);
        testTank.cameraEntity.setLevel(45);
        return testTank;
    }
}
