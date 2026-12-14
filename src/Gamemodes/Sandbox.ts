import GameServer from "../Game";
import ArenaEntity, { ArenaState } from "../Native/Arena";

import ShapeManager from "../Misc/ShapeManager";
import { ArenaFlags } from "../Const/Enums";

/**
 * Manage shape count
 */
export class SandboxShapeManager extends ShapeManager {
    protected get wantedShapes() {
        let i = 0;
        for (const client of this.game.clients) {
            if (client.camera) i += 1;
        }
        return Math.floor(i * 12.5);
    }
}

/**
 * Sandbox Gamemode Arena
 */
export default class SandboxArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "sandbox";

    /** Limits shape count to floor(12.5 * player count) */
    protected shapes: ShapeManager = new SandboxShapeManager(this);

    public constructor(game: GameServer) {
        super(game);

        this.arenaData.values.flags |= ArenaFlags.canUseCheats;
        this.state = ArenaState.OPEN; // Sandbox should start instantly, no countdown
        this.game.enableAchievements = false;

        this.setSandboxArenaSize(0);
    }
    
    public setSandboxArenaSize(playerCount: number) {
        const arenaSize = Math.floor(25 * Math.sqrt(Math.max(playerCount, 1))) * 100;
        this.updateBounds(arenaSize, arenaSize);
    }

    public tick(tick: number) {
        this.setSandboxArenaSize(this.game.clients.size);

        super.tick(tick);
    }
}
