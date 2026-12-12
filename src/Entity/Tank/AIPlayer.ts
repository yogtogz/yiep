import type GameServer from "../Game";
import { CameraEntity } from "../Native/Camera";
import { Entity } from "../Native/Entity";
import { Tank, Stat, StatCount } from "../Const/Enums";
import { getTankById, TankDefinitions } from "../Const/TankDefinitions";
import TankBody from "./Tank/TankBody";
import { AI, AIState, Inputs } from "./AI";
import * as util from "../util";

export interface AIPlayerOptions {
    /** Bot display name. Defaults to "Bot". */
    name?: string;
    /** Start at Tank.Basic instead of picking a random tank immediately. Defaults to true. */
    startAtDefaultTank?: boolean;
    /** Pick a random tank on spawn (or when upgrading if canLevelUp is true). Defaults to false. */
    randomTank?: boolean;
    /** Allow the AI to automatically spend stat points and upgrade tank classes as it scores. Defaults to true. */
    canLevelUp?: boolean;
    /** Starting score if you want the bot to spawn at a higher level. Defaults to 0. */
    startingScore?: number;
    /** Allow players/admins to possess this bot. Defaults to true. */
    isClaimable?: boolean;
    /** Enable aim prediction. Defaults to true. */
    doAimPrediction?: boolean;
    /** Custom view range. Defaults to 1700. */
    viewRange?: number;
}

export default class AIPlayer {
    public game: GameServer;
    public camera: CameraEntity;
    public tank: TankBody;
    public ai: AI;
    public options: Required<AIPlayerOptions>;

    private _lastCheckedLevel = 1;

    public constructor(game: GameServer, options: AIPlayerOptions = {}) {
        this.game = game;

        // Fill in defaults
        this.options = {
            name: options.name ?? "Bot",
            startAtDefaultTank: options.startAtDefaultTank ?? true,
            randomTank: options.randomTank ?? false,
            canLevelUp: options.canLevelUp ?? true,
            startingScore: options.startingScore ?? 0,
            isClaimable: options.isClaimable ?? true,
            doAimPrediction: options.doAimPrediction ?? true,
            viewRange: options.viewRange ?? 1700,
        };

        // 1. Create headless camera and initial inputs
        this.camera = new CameraEntity(game);
        const initialInputs = new Inputs();

        // 2. Create TankBody and link to camera
        this.tank = new TankBody(game, this.camera, initialInputs);
        this.camera.cameraData.player = this.tank;
        this.tank.nameData.values.name = this.options.name;

        // 3. Attach AI controller and sync inputs
        this.ai = new AI(this.tank, this.options.isClaimable);
        this.ai.doAimPrediction = this.options.doAimPrediction;
        this.ai.viewRange = this.options.viewRange;
        this.tank.inputs = this.ai.inputs;

        // 4. Set initial tank class
        if (this.options.randomTank && !this.options.startAtDefaultTank) {
            this.pickRandomTank(false);
        } else {
            this.tank.setTank(Tank.Basic);
        }

        // 5. Apply starting score if specified
        if (this.options.startingScore > 0) {
            this.camera.addScore(this.options.startingScore);
        }
    }

    /**
     * Call this inside your main GameServer tick loop.
     * Handles leveling, stat allocation, idle aim fixes, and cleanup on death.
     */
    public tick(tick: number): boolean {
        // Check if the tank or camera was destroyed/deleted
        if (!Entity.exists(this.tank) || !Entity.exists(this.camera)) {
            this.destroy();
            return false; // Signals to your game loop that this AIPlayer is dead/done
        }

        // Fix idle rotation so the tank spins around itself rather than staring at (0, 0)
        if (this.ai.state === AIState.idle) {
            this.ai.inputs.mouse.x += this.tank.positionData.values.x;
            this.ai.inputs.mouse.y += this.tank.positionData.values.y;
        }

        // Handle leveling up stats and tank upgrades
        if (this.options.canLevelUp) {
            this.handleLeveling();
        }

        return true;
    }

    /**
     * Picks a random valid tank from TankDefinitions.
     * @param onlyUpgrades If true, only picks from the current tank's available upgrades.
     */
    public pickRandomTank(onlyUpgrades: boolean = true) {
        if (onlyUpgrades) {
            const availableUpgrades = this.tank.definition.upgrades;
            if (availableUpgrades && availableUpgrades.length > 0) {
                const chosenUpgrade = util.randomFrom(availableUpgrades);
                this.tank.setTank(chosenUpgrade);
            }
            return;
        }

        // Pick any non-dev/playable tank from TankDefinitions
        const allTankIds = Object.keys(TankDefinitions)
            .map(Number)
            .filter((id) => {
                const def = getTankById(id);
                return def && !def.isDev; // Adjust this filter if your TankDefinition uses a different flag for dev/boss tanks
            });

        if (allTankIds.length > 0) {
            const randomId = util.randomFrom(allTankIds);
            this.tank.setTank(randomId);
        }
    }

    /**
     * Automatically spends available stat points and upgrades tank tiers when level thresholds are met.
     */
    private handleLeveling() {
        const camData = this.camera.cameraData;
        const currentLevel = camData.values.level;

        // 1. Spend any available stat points randomly on stats that aren't maxed
        while (camData.values.statsAvailable > 0) {
            const upgradableStats: Stat[] = [];

            for (let i: Stat = 0; i < StatCount; i++) {
                if (camData.statLevels[i] < camData.statLimits[i]) {
                    upgradableStats.push(i);
                }
            }

            if (upgradableStats.length === 0) break;

            const chosenStat = util.randomFrom(upgradableStats);
            camData.statLevels[chosenStat]++;
            camData.statsAvailable--;
            this.tank.calculateStatData();
        }

        // 2. Check for tank class upgrades when leveling up (Levels 15, 30, 45)
        if (currentLevel > this._lastCheckedLevel) {
            this._lastCheckedLevel = currentLevel;

            const minUpgradeLevel = this.tank.definition.levelRequirement ?? 15;
            if (currentLevel >= minUpgradeLevel && this.tank.definition.upgrades?.length) {
                // If randomTank is enabled, pick a random upgrade branch
                if (this.options.randomTank || this.options.startAtDefaultTank) {
                    this.pickRandomTank(true);
                }
            }
        }
    }

    /**
     * Cleans up the AI, TankBody, and CameraEntity from the game server.
     */
    public destroy() {
        const aiIndex = this.game.entities.AIs.indexOf(this.ai);
        if (aiIndex !== -1) {
            this.game.entities.AIs.splice(aiIndex, 1);
        }

        if (Entity.exists(this.tank)) {
            this.tank.destroy(false);
        }

        if (Entity.exists(this.camera)) {
            this.camera.delete();
        }
    }
}
