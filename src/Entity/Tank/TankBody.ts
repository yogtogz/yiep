import { nearby } from "../../Misc/Nearby";
import { kick } from "../../Misc/Neural";
import * as util from "../../util";

import type GameServer from "../../Game";
import type { CameraEntity } from "../../Native/Camera";

import AbstractShape from "../Shape/AbstractShape";
import AbstractBoss from "../Boss/AbstractBoss";
import NecromancerSquare from "./Projectile/NecromancerSquare";
import LivingEntity from "../Live";
import ObjectEntity from "../Object";
import Barrel from "./Barrel";

import { Color, StyleFlags, StatCount, Tank, CameraFlags, Stat, InputFlags, PhysicsFlags, PositionFlags, NameFlags, HealthFlags, EntityTags } from "../../Const/Enums";
import { Entity } from "../../Native/Entity";
import { NameGroup, ScoreGroup } from "../../Native/FieldGroups";
import { Addon, AddonById } from "./Addons";
import { attachModern } from "./Modern";
import { getTankById, TankDefinition, visibilityRateDamage } from "../../Const/TankDefinitions";
import { sendAchievementEvent } from "../../Const/Achievements";
import { DevTank } from "../../Const/DevTankDefinitions";
import { Inputs } from "../AI";
import { ArenaState } from "../../Native/Arena";
import { AccessLevel, maxPlayerLevel } from "../../config";

/**
 * Abstract type of entity which barrels can connect to.
 * - `cameraEntity` is required and must be a `Camera`
 */
export type BarrelBase = ObjectEntity & { cameraEntity: CameraEntity, reloadTime: number, inputs: Inputs };

/**
 * The Tank Body, which could also be called the Player class, converts defined
 * tank data into diep entities. Controls speeds, barrels, addons, and names.
 * Created for each spawn.
 */
export default class TankBody extends LivingEntity implements BarrelBase {
    /** Always existant name field group, present on all tanks. */
    public nameData: NameGroup = new NameGroup(this);
    /** Always existant score field group, present on all tanks. */
    public scoreData: ScoreGroup = new ScoreGroup(this);

    /** The camera entity which stores stats and level data about the tank. */
    public cameraEntity: CameraEntity;
    /** The inputs of the client, lets the barrels know when to shoot etc. */
    public inputs: Inputs;

    /** The tank's barrels, if any. */
    public barrels: Barrel[] = [];
    /** The tank's addons, if any. */
    private addons: Addon[] = [];

    /** Size of the tank at level 1. Defined by tank loader.  */
    public baseSize = 50;
    private normalColor?: number;
    /** The definition of the currentTank */
    public definition: TankDefinition = getTankById(Tank.Basic) as TankDefinition;
    /** Reload time base, used for barrel's reloads. */
    public reloadTime = 15;
    /** The current tank definition / tank id. */
    private _currentTank: Tank | DevTank = Tank.Basic;
    /** Sets tanks to be invulnerable - example, godmode, or AC */
    public isInvulnerable: boolean = false;

    public constructor(game: GameServer, camera: CameraEntity, inputs: Inputs) {
        super(game);
        this.cameraEntity = camera;
        this.inputs = inputs;

        this.physicsData.values.size = 50;
        this.physicsData.values.sides = 1;
        this.styleData.values.color = Color.Tank;

        this.relationsData.values.team = camera;
        this.relationsData.values.owner = camera;

        this.cameraEntity.cameraData.spawnTick = game.tick;
        this.cameraEntity.cameraData.flags |= CameraFlags.showingDeathStats;
        this.cameraEntity.cameraData.killedBy = "";

        // spawn protection
        this.styleData.values.flags |= StyleFlags.isFlashing;
        this.damageReduction = 0;
        if (this.game.playersOnMap) this.setGlobalEntity();

        this.damagePerTick = 5;
        this.maxDamageMultiplier = 6;
        this.setTank(Tank.Basic);

        this.entityTags |= EntityTags.isTank;
    }

    public static isTank(entity: Entity | null | undefined): entity is TankBody {
        if (!ObjectEntity.isObject(entity)) return false;

        return !!(entity.entityTags & EntityTags.isTank);
    }

    /** The current tank type / tank id. */
    public get currentTank() {
        return this._currentTank;
    }

    /** This method allows for changing the current tank. */
    public setTank(id: Tank | DevTank) {
        if ((this as any).choosing && id !== (this as any).choosingTank) (this as any).choosing = null; // chose something else, e.g. the Developer tank
        // Delete old barrels and addons
        for (let i = 0; i < this.children.length; ++i) {
            this.children[i].isChild = false;
            this.children[i].delete();
        }

        this.children = [];
        this.barrels = [];
        this.addons = [];

        // Get the new tank data
        const tank = getTankById(id);
        const camera = this.cameraEntity;

        if (!tank) throw new TypeError(`Invalid tank ID: ${tank}`);

        this.definition = tank;
        if (!Entity.exists(camera)) throw new Error("No camera");

        this.physicsData.sides = tank.sides;
        this.styleData.opacity = 1.0;

        for (let i: Stat = 0; i < StatCount; ++i) {
            const { name, max } = tank.stats[i];

            camera.cameraData.statLimits[i] = max;
            camera.cameraData.statNames[i] = name;
            if (camera.cameraData.statLevels[i] > max) {
                camera.cameraData.statsAvailable += (camera.cameraData.statLevels[i] - (camera.cameraData.statLevels[i] = max));
            }
        }

        // Size ratios
        this.baseSize = tank.baseSizeOverride ?? (tank.sides === 4 ? Math.SQRT2 * 32.5 : tank.sides === 16 ? Math.SQRT2 * 25 : 50);
        this.physicsData.size = this.baseSize * this.scaleFactor;
        this.physicsData.absorbtionFactor = this.isInvulnerable ? 0 : tank.absorbtionFactor;

        if (tank.absorbtionFactor === 0) this.positionData.flags |= PositionFlags.canMoveThroughWalls;
        else if (this.positionData.flags & PositionFlags.canMoveThroughWalls) this.positionData.flags ^= PositionFlags.canMoveThroughWalls;

        camera.cameraData.tank = this._currentTank = id;

        // Build addons, then tanks, then addons.
        const preAddon = tank.preAddon;
        if (preAddon) {
            const AddonConstructor = AddonById[preAddon];
            if (AddonConstructor) this.addons.push(new AddonConstructor(this));
        }

        if ((tank as any).modern) attachModern(this, (tank as any).modern, tank.barrels);
        else for (const barrel of tank.barrels) this.barrels.push(new Barrel(this, barrel));

        const postAddon = tank.postAddon;
        if (postAddon) {
            const AddonConstructor = AddonById[postAddon];
            if (AddonConstructor) this.addons.push(new AddonConstructor(this));
        }


        // Yeah, yeah why not
        this.cameraEntity.cameraData.tankOverride = tank.name;
        camera.setFieldFactor(tank.fieldFactor);

        this.scale(1); // Update addons and etc
        this.calculateStatData(); // Re-calculate everything once this is done

        const client = camera.getClient();
        if (client) {
            if (tank.upgradeMessage) client.notify(tank.upgradeMessage, 0x000000, 10000);
            
            if (this.game.enableAchievements) {
                sendAchievementEvent(client, "classChange", {
                    "class": id
                });
            }
        }

        // Playable bosses have their own color and are sized for level 75
        if (this.normalColor !== undefined) {
            this.styleData.color = this.normalColor;
            this.normalColor = undefined;
        }
        const look = tank.bossColor ?? (tank as any).bodyColor;
        if (look !== undefined) {
            this.normalColor = this.styleData.values.color;
            this.styleData.color = look;
            if (tank.bossColor !== undefined && camera.cameraData.values.level < 75) camera.setLevel(75);
        }
    }

    /** See LivingEntity.onKill */
    public onKill(entity: LivingEntity, weapon: LivingEntity) {
        if ((this.definition as any).kickHammer && entity !== this && TankBody.isTank(entity) && (this.cameraEntity as any).getClient?.()?.realAccess >= AccessLevel.FullAccess) kick(entity);
        if (Entity.exists(this.cameraEntity.cameraData.values.player) && entity !== this) {
            this.cameraEntity.addScore(entity.scoreReward);
        }

        const client = this.cameraEntity.getClient();
        if (client) {
            if (entity.nameData && !(entity.nameData.values.flags & NameFlags.hiddenName)) {
                client.notify(`You've killed ${entity.nameData.values.name || "an unnamed tank"}`);
            }

            if (this.game.enableAchievements) {
                const victimIsTank = TankBody.isTank(entity);

                sendAchievementEvent(client, "kill", {
                    "weapon.isTank": TankBody.isTank(weapon),
                    "victim.arenaMobID": entity.arenaMobID,
                    "victim.isTank": victimIsTank,
                    "victim.isBoss": AbstractBoss.isBoss(entity),
                    "victim.isShiny": !!(entity.entityTags & EntityTags.isShiny),
                    "class": this.currentTank,
                    "victim.class": victimIsTank ? entity.currentTank : -1
                });
            }
        }

        // TODO(ABC):
        // This is actually not how necromancers claim squares.
        if (entity.arenaMobID === "square" && this.definition.flags.canClaimSquares && this.barrels.length) {
            // If can claim, pick a random barrel that has drones it can still shoot, then shoot
            const MAX_DRONES_PER_BARREL = 11 + this.cameraEntity.cameraData.values.statLevels.values[Stat.Reload];
            const barrelsToShoot = this.barrels.filter((e) => e.definition.bullet.type === "necrodrone" && e.droneCount < MAX_DRONES_PER_BARREL);

            if (barrelsToShoot.length) {
                const barrelToShoot = util.randomFrom(barrelsToShoot);

                // No destroy it on the next tick to make it look more like the way diep does it.
                entity.destroy(true);
                if (entity.deletionAnimation) {
                    entity.deletionAnimation.frame = 0;
                    entity.styleData.opacity = 1;
                    entity.healthData.flags = HealthFlags.hiddenHealthbar
                }

                const sunchip = NecromancerSquare.fromShape(barrelToShoot, this, this.definition, entity as AbstractShape);
            }
        }
    }

    /** See TankBody.isInvulnerable */
    public setInvulnerability(invulnerable: boolean) {
        if (this.styleData.flags & StyleFlags.isFlashing) this.styleData.flags ^= StyleFlags.isFlashing;

        if (this.isInvulnerable === invulnerable) return;

        if (invulnerable) {
            this.damageReduction = 0.0;
            this.physicsData.absorbtionFactor = 0.0;
        } else {
            this.damageReduction = 1.0;
            this.physicsData.absorbtionFactor = this.definition.absorbtionFactor;
        }

        this.isInvulnerable = invulnerable;
    }

    /** See LivingEntity.receiveDamage */
    public receiveDamage(source: LivingEntity, amount: number): void {
        if (amount > 0 && this.damageReduction !== 0) {
            if (this.game.tick !== this.lastDamageTick && this.styleData.values.opacity < 1) {
                this.styleData.opacity += this.definition.visibilityRateDamaged ?? visibilityRateDamage;
            }

            if (this.styleData.values.opacity > 1) this.styleData.opacity = 1;
        }

        super.receiveDamage(source, amount);

    }

    public calculateStatData() {
        // Body damage
        this.damagePerTick = this.cameraEntity.cameraData.statLevels[Stat.BodyDamage] + 5 + (this.definition.bodyDamage ?? 0);

        // Max health
        const maxHealthCache = this.healthData.values.maxHealth;
        this.healthData.maxHealth = this.definition.maxHealth + 2 * (this.cameraEntity.cameraData.values.level - 1) + this.cameraEntity.cameraData.values.statLevels.values[Stat.MaxHealth] * 20;
        if (this.healthData.values.health === maxHealthCache) this.healthData.health = this.healthData.maxHealth; // just in case
        else if (this.healthData.values.maxHealth !== maxHealthCache) {
            this.healthData.health *= this.healthData.values.maxHealth / maxHealthCache
        }

        // Regen
        this.regenPerTick = (this.healthData.values.maxHealth * 4 * this.cameraEntity.cameraData.values.statLevels.values[Stat.HealthRegen] + this.healthData.values.maxHealth) / 25000;

        // Reload
        this.reloadTime = 15 * Math.pow(0.914, this.cameraEntity.cameraData.values.statLevels.values[Stat.Reload]);

        // Movement speed
        this.cameraEntity.cameraData.movementSpeed =
        this.definition.speed * 2.55 * Math.pow(1.07, this.cameraEntity.cameraData.values.statLevels.values[Stat.MovementSpeed]) / Math.pow(1.015, this.cameraEntity.cameraData.values.level - 1);

        for (const barrel of this.barrels) barrel.calculateStatData();
    }

    /** See LivingEntity.onDeath */
    public onDeath(killer: LivingEntity) {
        const client = this.cameraEntity.getClient();
        if (!client) return this.cameraEntity.delete();
        if (!(this.cameraEntity.cameraData.player === this)) return;
        this.cameraEntity.spectatee = killer;
        this.cameraEntity.cameraData.killedBy = (killer.nameData && killer.nameData.values.name) || (killer as any).ownerName || "";
    }

    /** Destroys the tank body. Extends LivivingEntity.destroy(animate); */
    public destroy(animate=true) {
        // Stats etc
        if (!animate && Entity.exists(this.cameraEntity)) {
            if (this.cameraEntity.cameraData.player === this) {
                this.cameraEntity.cameraData.deathTick = this.game.tick;
                this.cameraEntity.cameraData.respawnLevel = Math.min(Math.max(this.cameraEntity.cameraData.values.level - 1, 1), Math.floor(Math.sqrt(this.cameraEntity.cameraData.values.level) * 3.2796));
            }

            // Wipe this nonsense
            this.barrels = [];
            this.addons = [];
        }
        super.destroy(animate);
    }

    public delete() {
        if (this.cameraEntity.cameraData.values.player === this) this.cameraEntity.cameraData.FOV = 0.4;
        super.delete();
    }

    public tick(tick: number) {
        this.positionData.angle = Math.atan2(this.inputs.mouse.y - this.positionData.values.y, this.inputs.mouse.x - this.positionData.values.x);

        if (this.isInvulnerable) {
            if (this.game.clients.size !== 1 || this.game.arena.isOpen() === false) {
                // not for ACs
                const client = this.cameraEntity.getClient();
                if (client && client.accessLevel < AccessLevel.FullAccess) this.setInvulnerability(false);
            }
        }

        if (this.deletionAnimation || this.inputs.deleted) this.regenPerTick = 0;

        super.tick(tick);

        // If we're currently in a deletion animation
        if (this.deletionAnimation) return;

        if (this.inputs.deleted) {
            if (this.cameraEntity.cameraData.values.level <= 5) return this.destroy();
            this.lastDamageTick = tick;
            this.healthData.health -= 2 + this.healthData.values.maxHealth / 500;

            if (this.isInvulnerable) this.setInvulnerability(false);

            if (this.styleData.values.flags & StyleFlags.isFlashing) {
                this.styleData.flags ^= StyleFlags.isFlashing;
                this.damageReduction = 1.0;
            }
            return;
            // return this.destroy();
        }

        if (this.definition.flags.zoomAbility && (this.inputs.flags & InputFlags.rightclick)) {
            if (!(this.cameraEntity.cameraData.values.flags & CameraFlags.usesCameraCoords)) {
                const angle = Math.atan2(this.inputs.mouse.y - this.positionData.values.y, this.inputs.mouse.x - this.positionData.values.x)
                this.cameraEntity.cameraData.cameraX = Math.cos(angle) * 1500 + this.positionData.values.x;
                this.cameraEntity.cameraData.cameraY = Math.sin(angle) * 1500 + this.positionData.values.y;
                this.cameraEntity.cameraData.flags |= CameraFlags.usesCameraCoords;
            }
        } else if (this.cameraEntity.cameraData.values.flags & CameraFlags.usesCameraCoords) this.cameraEntity.cameraData.flags ^= CameraFlags.usesCameraCoords;

        if (this.definition.flags.invisibility) {
            if (this.inputs.flags & InputFlags.leftclick) this.styleData.opacity += this.definition.visibilityRateShooting;

            if (this.inputs.flags & (InputFlags.up | InputFlags.down | InputFlags.left | InputFlags.right) || this.inputs.movement.x || this.inputs.movement.y) this.styleData.opacity += this.definition.visibilityRateMoving;

            this.styleData.opacity -= this.definition.invisibilityRate;

            this.styleData.opacity = util.constrain(this.styleData.values.opacity, 0, 1);
        }

        if ((this.styleData.values.flags & StyleFlags.isFlashing) && (this.game.tick >= this.cameraEntity.cameraData.values.spawnTick + 374 || this.inputs.attemptingShot() || this.inputs.movement.magnitude > 0)) {
            this.styleData.flags ^= StyleFlags.isFlashing;
            // Dont worry about invulnerability here - not gonna be invulnerable while flashing ever (see setInvulnerability)
            this.damageReduction = 1.0;
        }

        if (this.definition.sides === 2) {
            this.physicsData.width = this.physicsData.size * (this.definition.widthRatio ?? 1);
            if (this.definition.flags.displayAsTrapezoid === true) this.physicsData.flags |= PhysicsFlags.isTrapezoid;
        } else if (this.definition.flags.displayAsStar === true) this.styleData.flags |= StyleFlags.isStar;

        this.velocity.add({
            x: this.inputs.movement.x * this.cameraEntity.cameraData.values.movementSpeed,
            y: this.inputs.movement.y * this.cameraEntity.cameraData.values.movementSpeed
        });

        this.inputs.movement.set({
            x: 0,
            y: 0
        });
        const spin = (this.definition as any).autoRotate;
        if (spin) {
            this.positionData.flags |= PositionFlags.absoluteRotation;
            this.positionData.angle += spin;
        }
        const def: any = this.definition;
        if (def.kickHammer) {
            // The hammer is unseen until its owner holds right click for a second
            const key = (this as any).hammerVisible + "," + this._currentTank;
            if ((this as any).hammerKey !== key) {
                (this as any).hammerKey = key;
                const apply = (e: any, v: number) => { e.styleData.opacity = v; for (const c of e.children) apply(c, v); };
                apply(this, (this as any).hammerVisible ? 1 : 0);
            }
        }
        // Stuck inside a wall: suffocate (tanks that pass through walls are exempt)
        if (tick % 5 === 0 && !(this.positionData.values.flags & PositionFlags.canMoveThroughWalls) && this.game.arena.walls.length) {
            const { x, y } = this.positionData.values, r = this.physicsData.values.size;
            nearby(this.game, x, y, r, r, (e: any) => {
                if (!(e.physicsData.values.flags & PhysicsFlags.isSolidWall) || e.physicsData.values.sides !== 2) return;
                if (Math.abs(x - e.positionData.values.x) < e.physicsData.values.size / 2 && Math.abs(y - e.positionData.values.y) < e.physicsData.values.width / 2) {
                    this.receiveDamage(e, this.healthData.values.maxHealth / 12);
                }
            });
        }
        const pre = (this as any).preSpawn;
        if (pre && --(this as any).preSpawnWait <= 0) {
            (this as any).preSpawn = null;
            for (const [barrel, count] of pre) for (let n = 0; n < count; ++n) barrel.shoot();
        }
    }
}

