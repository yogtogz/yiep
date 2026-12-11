import ArenaEntity from "../Native/Arena";
import GameServer from "../Game";
import MazeGenerator, { MazeGeneratorConfig } from "../Misc/MazeGenerator";

import ShapeManager from "../Misc/ShapeManager";

/**
 * Manage shape count
 */
export class MazeShapeManager extends ShapeManager {
    protected get wantedShapes() {
        // Uncomment to use scaled shape manager (might be slower)
        /*
        const ratio = Math.ceil(Math.pow(this.game.arena.width / 2500, 2));

        return Math.floor(12.5 * ratio);
        */

        return 1300;
    }
}

const GRID_SIZE = 40;
const CELL_SIZE = 635;
const ARENA_SIZE = GRID_SIZE * CELL_SIZE;

const config: MazeGeneratorConfig = {
    size: GRID_SIZE,
    baseSeedCount: 45,
    seedCountVariation: 30,
    turnChance: 0.2,
    branchChance: 0.2,
    terminationChance: 0.2
}

export default class MazeArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "maze";

    protected shapes: ShapeManager = new MazeShapeManager(this);

    public mazeGenerator: MazeGenerator = new MazeGenerator(config);

    public constructor(game: GameServer) {
        super(game);

        this.updateBounds(ARENA_SIZE, ARENA_SIZE);

        this.mazeGenerator.generate();
        this.mazeGenerator.placeWalls(this);

        this.bossManager = null; // Disables boss spawning
    }

    public isValidSpawnLocation(x: number, y: number): boolean {
        const { gridX, gridY } = this.mazeGenerator.getGridCell(this, x, y);
        // Should never spawn inside walls
        return this.mazeGenerator.isCellOccupied(gridX, gridY) === false;
    }
}
