import ArenaEntity from "../../Native/Arena";
import ObjectEntity from "../Object";

import { PhysicsFlags, Color } from "../../Const/Enums";

/**
 * Only used for maze walls and nothing else.
 */
export default class MazeWall extends ObjectEntity {
    public static newFromBounds(
        arena: ArenaEntity,
        minX: number,
        minY: number,
        maxX: number,
        maxY: number
    ): MazeWall {
        if (minX > maxX) [minX, maxX] = [maxX, minX];
        if (minY > maxY) [minY, maxY] = [maxY, minY];

        const width = maxX - minX;
        const height = maxY - minY;

        const centerX = (minX + maxX) / 2;
        const centerY = (minY + maxY) / 2;

        return new MazeWall(arena, centerX, centerY, width, height);
    }

    public constructor(arena: ArenaEntity, x: number, y: number, width: number, height: number) {
        super(arena.game);
        arena.walls?.push(this as any);

        this.setGlobalEntity();

        this.positionData.values.x = x;
        this.positionData.values.y = y;

        this.physicsData.values.width = height;
        this.physicsData.values.size = width;
        this.physicsData.values.sides = 2;
        this.physicsData.values.flags |= PhysicsFlags.isSolidWall;
        this.physicsData.values.pushFactor = 2;
        this.physicsData.values.absorbtionFactor = 0;

        this.relationsData.values.team = arena;

        this.styleData.values.borderWidth = 10;
        this.styleData.values.color = Color.Box;
    }

    public tick(tick: number) {} // No need to tick walls
    
    public applyPhysics() {} // These never move, so no need to do this either
}

