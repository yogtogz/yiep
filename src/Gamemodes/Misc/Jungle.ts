import GameServer from "../../Game";
import ArenaEntity from "../../Native/Arena";

import ShapeManager from "../../Misc/ShapeManager";
import TankBody from "../../Entity/Tank/TankBody";
import AbstractShape from "../../Entity/Shape/AbstractShape";
import Client from "../../Client";
import { TeamEntity } from "../../Entity/Misc/TeamEntity";
import { Color } from "../../Const/Enums";
import { SandboxShapeManager } from "../Sandbox";
import MazeGenerator, { MazeGeneratorConfig } from "../../Misc/MazeGenerator";

/**
 * Manage shape count
 */
class JungleShapeManager extends SandboxShapeManager {
    protected spawnShape(): AbstractShape {
        const shape = super.spawnShape();
        shape.physicsData.values.size *= 2.6;
        shape.healthData.values.health = (shape.healthData.values.maxHealth *= 8.6);
        shape.physicsData.values.absorbtionFactor /= 6;
        shape.scoreReward *= 2;

        return shape;
    }
}

const MAZE_CONFIG: MazeGeneratorConfig = {
    size: 30,
    baseSeedCount: 25,
    seedCountVariation: 15,
    turnChance: 0.2,
    branchChance: 0.2,
    terminationChance: 0.3
};

/**
 * Sandbox Gamemode Arena
 */
export default class JungleArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "jungle";
    /** Limits shape count to floor(12.5 * player count) */
    protected shapes: ShapeManager = new JungleShapeManager(this);

    protected playerTeam: TeamEntity;
    public mazeGenerator: MazeGenerator = new MazeGenerator(MAZE_CONFIG);

    public constructor(game: GameServer) {
        super(game);

        this.playerTeam = new TeamEntity(game, Color.TeamBlue);

        this.updateBounds(15000, 15000);

        // Generate and place walls
        this.mazeGenerator.generate();
        this.mazeGenerator.placeWalls(this);
    }

    public isValidSpawnLocation(x: number, y: number): boolean {
        const { gridX, gridY } = this.mazeGenerator.getGridCell(this, x, y);
        // Prevent tanks and shapes from spawning inside walls
        return this.mazeGenerator.isCellOccupied(gridX, gridY) === false;
    }

    public spawnPlayer(tank: TankBody, client: Client): void {
        super.spawnPlayer(tank, client);

        tank.relationsData.values.team = this.playerTeam;
        tank.styleData.values.color = this.playerTeam.teamData.values.teamColor;
        if (client.camera) client.camera.relationsData.team = tank.relationsData.values.team;
    }

    public tick(tick: number) {
        const arenaSize = Math.floor(25 * Math.sqrt(Math.max(this.game.clients.size, 1))) * 100;
        if (this.width !== arenaSize || this.height !== arenaSize) {
            this.updateBounds(arenaSize, arenaSize);
        }

        super.tick(tick);
    }
}
