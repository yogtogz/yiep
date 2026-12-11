import GameServer from "../../Game";

import { HealthFlags, PhysicsFlags, StyleFlags } from "../../Const/Enums";
import { TeamEntity, TeamGroupEntity } from "./TeamEntity";
import LivingEntity from "../Live";
import BaseDrones from "./BaseDrones";
/**
 * Represents Team Bases in game.
 */
export default class TeamBase extends LivingEntity {

    public constructor(game: GameServer, team: TeamGroupEntity, x: number, y: number, width: number, height: number, shielded: boolean=true, droneSpawnerCount: number=1, droneCount: number=12) {
        super(game);

        this.setGlobalEntity();

        this.relationsData.values.team = team;

        if (team instanceof TeamEntity) team.base = this;

        this.positionData.values.x = x;
        this.positionData.values.y = y;

        this.physicsData.values.width = width;
        this.physicsData.values.size = height;
        this.physicsData.values.sides = 2;
        this.physicsData.values.flags |= PhysicsFlags.noOwnTeamCollision | PhysicsFlags.isBase;
        this.physicsData.values.pushFactor = 2;
        this.physicsData.values.absorbtionFactor = 0;

        this.styleData.values.opacity = 0.1;
        this.styleData.values.borderWidth = 0;
        this.styleData.values.color = team.teamData.teamColor;
        this.styleData.values.flags |= StyleFlags.renderFirst | StyleFlags.hasNoDmgIndicator;

        this.damagePerTick = 5;
        this.minDamageMultiplier = 1;
        this.maxDamageMultiplier = 1;

        this.damageReduction = 0;
        if (!shielded) {
            this.physicsData.values.pushFactor = 0;
            this.damagePerTick = 0;
        } else {
            this.createDrones(droneSpawnerCount, droneCount);
        }

        this.healthData.flags |= HealthFlags.hiddenHealthbar
        this.healthData.health = this.healthData.values.maxHealth = 0xABCFF; // ;)
    }

    public createDrones(droneSpawnerCount: number, droneCount: number) {
        for (let i = 0; i < droneSpawnerCount; ++i) {
            const droneSpawner = new BaseDrones(this, droneCount);
            droneSpawner.positionData.values.x = this.positionData.values.x;
            // Don't spread drones around the base if it is a rectangle
            droneSpawner.positionData.values.y = this.physicsData.values.width === this.physicsData.values.size ? this.positionData.values.y :
                                                 this.physicsData.values.width * (i + 1) / (droneSpawnerCount + 1) - this.physicsData.values.width / 2;
        }
    }

    public tick(tick: number) {
        // No animation. No regen
        this.healthData.health = this.healthData.values.maxHealth;
        this.lastDamageTick = tick;
    }
}
