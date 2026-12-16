import type GameServer from "../../Game";
import { CameraEntity } from "../../Native/Camera";
import { Entity } from "../../Native/Entity";
import { Stat, StatCount } from "../../Const/Enums";
import TankDefinitions, { getTankById, TankDefinition } from "../../Const/TankDefinitions";

import TankBody from "./TankBody";
import { AI, AIState, Inputs } from "../AI";
import * as util from "../../util";

export interface AIPlayerOptions {
    /** Bot display name. Defaults to "Bot". */
    name?: string;
    /** Start at default tank (id: 0) instead of picking a random tank on spawn. Defaults to true. */
    startAtDefaultTank?: boolean;
    /** Pick a random tank on spawn (if startAtDefaultTank is false) and pick random upgrades when leveling up. Defaults to true. */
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
    public static readonly DEFAULT_TANK_ID = 0;

    public game: GameServer;
    public camera: CameraEntity;
    public tank: TankBody;
    public ai: AI;
    public options: Required<AIPlayerOptions>;

    private _lastCheckedLevel = 1;
    /** Driven by Misc/Brain.ts instead of the drone AI */
    public manual = false;
    public noUpgrade = false;

    public takeOver() {
        this.manual = true;
        const i = this.game.entities.AIs.indexOf(this.ai);
        if (i !== -1) this.game.entities.AIs.splice(i, 1);
    }
    private heading = Math.random() * Math.PI * 2;

    public constructor(game: GameServer, options: AIPlayerOptions = {}) {
        this.game = game;

        this.options = {
            name: options.name ?? "Bot",
            startAtDefaultTank: options.startAtDefaultTank ?? true,
            randomTank: options.randomTank ?? true,
            canLevelUp: options.canLevelUp ?? true,
            startingScore: options.startingScore ?? 0,
            isClaimable: options.isClaimable ?? true,
            doAimPrediction: options.doAimPrediction ?? true,
            viewRange: options.viewRange ?? 1700,
        };
        this.camera = new CameraEntity(game);
        const initialInputs = new Inputs();

        this.tank = new TankBody(game, this.camera, initialInputs);
        this.camera.cameraData.player = this.tank;
        this.tank.nameData.values.name = this.options.name;

        this.ai = new AI(this.tank, this.options.isClaimable);
        this.ai.doAimPrediction = this.options.doAimPrediction;
        this.ai.viewRange = this.options.viewRange;
        this.tank.inputs = this.ai.inputs;

        if (this.options.randomTank && !this.options.startAtDefaultTank) {
            this.pickRandomTankFromJson();
        } else {
            this.tank.setTank(AIPlayer.DEFAULT_TANK_ID);
        }

        if (this.options.startingScore > 0) {
            this.camera.addScore(this.options.startingScore);
        }
    }

    public tick(tick: number): boolean {
        if (!Entity.exists(this.tank) || !Entity.exists(this.camera)) {
            this.destroy();
            return false;
        }

        if (!this.manual && this.ai.state === AIState.idle) {
            this.ai.inputs.mouse.x += this.tank.positionData.values.x;
            this.ai.inputs.mouse.y += this.tank.positionData.values.y;
            // Wander, and turn back before reaching the edge of the map
            const { x, y } = this.tank.positionData.values;
            const arena = this.game.arena;
            if (Math.abs(x) > arena.width * 0.4 || Math.abs(y) > arena.height * 0.4) this.heading = Math.atan2(-y, -x);
            else if (Math.random() < 0.01) this.heading = Math.random() * Math.PI * 2;
            this.ai.inputs.movement.set({ x: Math.cos(this.heading), y: Math.sin(this.heading) });
        }

        if (this.options.canLevelUp) {
            this.handleLeveling();
        }

        return true;
    }

    public pickRandomTankFromJson() {
        const allTanks = TankDefinitions.filter(Boolean) as TankDefinition[];
        const playableTanks = allTanks.filter((t) => !t.flags?.devOnly);

        if (playableTanks.length > 0) {
            const chosen = util.randomFrom(playableTanks);
            this.tank.setTank(chosen.id);
        } else {
            this.tank.setTank(AIPlayer.DEFAULT_TANK_ID);
        }
    }

    public pickRandomUpgrade() {
        const upgradeIds = this.tank.definition.upgrades;
        if (!upgradeIds || upgradeIds.length === 0) return;

        // Filter out any devOnly tanks just in case
        const validUpgrades = upgradeIds.filter((id) => {
            const def = getTankById(id);
            return def && !def.flags?.devOnly;
        });

        if (validUpgrades.length > 0) {
            const nextTankId = util.randomFrom(validUpgrades);
            this.tank.setTank(nextTankId);
        }
    }

    private handleLeveling() {
        const camData = this.camera.cameraData;
        const currentLevel = camData.values.level;

        while (camData.values.statsAvailable > 0) {
            const upgradableStats: Stat[] = [];

            for (let i: Stat = 0; i < StatCount; i++) {
                if (camData.statLevels[i] < camData.statLimits[i]) {
                    upgradableStats.push(i);
                }
            }

            if (upgradableStats.length === 0) break;

            // Spend points where this kind of tank needs them: shooters on damage and reload, rammers on body and health
            const melee = !this.tank.definition.barrels.some(b => b.bullet.type !== "none");
            const wants = melee ? [Stat.BodyDamage, Stat.MaxHealth, Stat.MovementSpeed, Stat.HealthRegen, Stat.Reload] : [Stat.Reload, Stat.BulletDamage, Stat.BulletPenetration, Stat.MovementSpeed, Stat.MaxHealth, Stat.BulletSpeed, Stat.HealthRegen, Stat.BodyDamage];
            const ranked = wants.filter(s => upgradableStats.includes(s));
            const chosenStat = ranked.length ? ranked[Math.floor(Math.random() ** 2 * ranked.length)] : util.randomFrom(upgradableStats);
            camData.statLevels[chosenStat]++;
            camData.statsAvailable--;
            this.tank.calculateStatData();
        }

        if (currentLevel > this._lastCheckedLevel) {
            this._lastCheckedLevel = currentLevel;

            if (!this.noUpgrade && this.options.randomTank && this.tank.definition.upgrades?.length) {
                const nextUpgradeDef = getTankById(this.tank.definition.upgrades[0]);
                const requiredLevel = nextUpgradeDef?.levelRequirement ?? 15;

                if (currentLevel >= requiredLevel) {
                    this.pickRandomUpgrade();
                }
            }
        }
    }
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

