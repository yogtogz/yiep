import { registry } from "../Const/Registry";
import ArenaEntity from "../Native/Arena";

import AbstractBoss from "../Entity/Boss/AbstractBoss";

import { bossSpawningInterval, tps } from "../config";
import { VectorAbstract } from "../Physics/Vector";

/**
 * Manages boss spawning.
 */
export default class BossManager {
    /** The arena to spawn bosses in. */
    public arena: ArenaEntity;
    /** The current boss spawned into the game */
    public boss: AbstractBoss | null = null;
    /** A random boss will be selected out of these. */

    public constructor(arena: ArenaEntity) {
        this.arena = arena;
    }

    public findBossSpawnLocation(): VectorAbstract {
        const width = this.arena.width / 2;
        const height = this.arena.height / 2;

        const pos = this.arena.findSpawnLocation(width, height);
        return pos;
    }
    
    public spawnBoss() {
        const spawn = registry.autoBosses[Math.floor(Math.random() * registry.autoBosses.length)];
        const { x, y } = this.findBossSpawnLocation();
        this.boss = spawn(this.arena.game, x, y) as AbstractBoss;
        const deleteMixin = this.boss.delete.bind(this.boss); 
        this.boss.delete = () => {
            deleteMixin();
            // Reset arena boss
            this.boss = null;
        }
    }

    public tick(tick: number) { 
        const every = this.arena.custom.bossMinutes ? this.arena.custom.bossMinutes * 60 * tps : bossSpawningInterval;
        if (this.arena.custom.bosses !== false && !this.boss && tick % every === 60 * tps) {
            this.spawnBoss();
        }
    }
}

