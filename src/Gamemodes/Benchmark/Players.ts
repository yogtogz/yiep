import { DevTank } from "../../Const/DevTankDefinitions";
import { InputFlags, Stat, Tank } from "../../Const/Enums";
import { Inputs } from "../../Entity/AI";

import ShapeManager from "../../Misc/ShapeManager";
import TankBody from "../../Entity/Tank/TankBody";
import GameServer from "../../Game";
import ArenaEntity, { ArenaState } from "../../Native/Arena";
import { CameraEntity } from "../../Native/Camera";

class CustomShapeManager extends ShapeManager {
    protected get wantedShapes() {
        return 500;
    }
}

export default class PlayersArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "players";

    public constructor(game: GameServer) {
        super(game);
        this.state = ArenaState.OPEN;
        this.updateBounds(8_000, 8_000);
        this.shapes = new CustomShapeManager(this);

        const PLAYER_COUNT = 100;
        for (let i = 0; i < PLAYER_COUNT; ++i) {
            // const tank = this.spawnTestTank(Tank.Factory);
            const tank = this.spawnTestTank(Tank.MachineGun);
            const posX = Math.cos((i / PLAYER_COUNT) * Math.PI * 2) * this.width / 2;
            const posY = Math.sin((i / PLAYER_COUNT) * Math.PI * 2) * this.height / 2;
            tank.positionData.values.x = posX;
            tank.positionData.values.y = posY;
            tank.cameraEntity.cameraData.statLevels[Stat.Reload] = 7;
            tank.cameraEntity.cameraData.statLevels[Stat.BulletDamage] = 7;
            tank.cameraEntity.cameraData.statLevels[Stat.BulletPenetration] = 7;
            tank.cameraEntity.cameraData.statLevels[Stat.BulletSpeed] = 7;
            tank.setInvulnerability(true);
            tank.inputs.flags |= InputFlags.leftclick;

            const tankTick = tank.tick.bind(tank);
            tank.tick = function(tick: number) {
                // tank.positionData.x = posX;
                // tank.positionData.y = posY;
                tankTick(tick);
                this.setVelocity(0, 0);
            };
        }
    }

    private spawnTestTank(id: Tank | DevTank) {
        const testTank = new TankBody(this.game, new CameraEntity(this.game), new Inputs());
        testTank.cameraEntity.cameraData.player = testTank;
        testTank.setTank(id);
        testTank.cameraEntity.setLevel(45);
        return testTank;
    }
}
