import Barrel from "./Barrel";
import AutoTurret from "./AutoTurret";
import { GuardObject } from "./Addons";
import LivingEntity from "../Live";
import ObjectEntity from "../Object";
import Bullet from "./Projectile/Bullet";
import Drone from "./Projectile/Drone";
import Trap from "./Projectile/Trap";
import { Inputs } from "../AI";
import { HealthGroup } from "../../Native/FieldGroups";
import { InputFlags, PhysicsFlags, PositionFlags, StyleFlags } from "../../Const/Enums";

// Classes are created on first use, which avoids circular import crashes.
let Hitbox: any;
const projectiles: any = {};
const RESPAWN = 250;

/** Gives custom barrels their projectile class and hides invisible ones. */
function prepare(barrels: any[]) {
    for (const b of barrels) {
        const d = b.definition || b;
        if (d.bullet.custom) d.bullet.custom.make = projectileClass(d.bullet.custom.base);
        if (b.definition && d.invisible) b.styleData.opacity = 0;
    }
}

function turret(owner: any, t: any) {
    prepare(t.barrels);
    const made: any = new AutoTurret(owner, t.barrels[0], t.size);
    for (const d of t.barrels.slice(1)) new Barrel(made, d);
    made.positionData.values.x = t.x * owner.scaleFactor;
    made.positionData.values.y = t.y * owner.scaleFactor;
    made.ai.inputs.mouse.angle = t.angle;
    if (t.color === -1) made.styleData.values.opacity = 0;
    else made.styleData.values.color = t.color ?? owner.styleData.values.color;
    if (!t.above) made.styleData.values.flags &= ~StyleFlags.showsAboveParent;
    return made;
}

/** A shape drawn as a child of its tank, so it never lags behind. */
function shape(owner: any, s: any) {
    const g: any = new GuardObject(owner.game, owner, s.sides, (s.size / 50) * (s.sides === 1 ? Math.SQRT2 : 1), s.angle, s.spin);
    if (!s.spin && !s.fixed) g.positionData.values.flags &= ~PositionFlags.absoluteRotation;
    g.positionData.values.x = s.x * owner.scaleFactor;
    g.positionData.values.y = s.y * owner.scaleFactor;
    g.styleData.values.color = s.color ?? owner.styleData.values.color;
    g.styleData.values.opacity = s.opacity ?? 1;
    if (s.star) g.styleData.values.flags |= StyleFlags.isStar;
    if (s.above) g.styleData.values.flags |= StyleFlags.showsAboveParent;
    if (s.collidable && s.health && s.showHealth) {
        g.healthData = new HealthGroup(g);
        g.healthData.values.health = g.healthData.values.maxHealth = s.health;
    }
    return g;
}

/** Body shapes, turrets and draw order for a modern tank. */
export function attachModern(owner: any, data: any) {
    prepare(owner.barrels);
    const layers: [number, any][] = owner.barrels.map((b: any) => {
        if (b.definition.above) b.styleData.values.flags |= StyleFlags.showsAboveParent;
        return [b.definition.order, b];
    });
    for (const s of data.shapes) {
        const visual = shape(owner, s);
        layers.push([s.aura ? -1 : s.order, visual]);
        if (s.collidable || s.aura) newHitbox(owner, s, visual);
    }
    for (const t of data.turrets) layers.push([t.order, turret(owner, t)]);
    layers.sort((a, b) => a[0] - b[0]);
    for (const [, entity] of layers) entity.styleData.zIndex = owner.game.entities.zIndex++;
}

/** The invisible solid half of a body part: takes hits, deals body damage and runs auras. */
function newHitbox(holder: any, options: any, visual: any) {
    Hitbox ??= class extends LivingEntity {
        public constructor(holder: any, o: any, visual: any) {
            super(holder.game);
            Object.assign(this as any, { holder, o, visual, holderHash: holder.hash, tankId: holder._currentTank, down: 0, age: 0 });
            this.relationsData.values.owner = holder;
            this.relationsData.values.team = holder.relationsData.values.team;
            this.physicsData.values.sides = o.sides;
            this.physicsData.values.absorbtionFactor = 0;
            this.physicsData.values.pushFactor = Math.max(0.1, (o.knockback ?? 1) * 8);
            this.physicsData.values.flags |= PhysicsFlags.noOwnTeamCollision;
            this.styleData.values.opacity = 0; // never sent to clients
            this.damagePerTick = (o.damage ?? 1) * (holder.damagePerTick ?? 0);
            if (o.health) this.healthData.values.health = this.healthData.values.maxHealth = o.health;
            this.isPhysical = !!o.collidable;
            (this as any).follow();
        }
        public follow() {
            const { holder, o } = this as any;
            const at = holder.getWorldPosition(), a = holder.positionData.values.angle, s = holder.physicsData.values.size / 50;
            this.positionData.x = at.x + (o.x * Math.cos(a) - o.y * Math.sin(a)) * s;
            this.positionData.y = at.y + (o.x * Math.sin(a) + o.y * Math.cos(a)) * s;
            this.physicsData.size = o.size * s * (o.sides > 2 ? Math.SQRT1_2 : 1);
        }
        /** Parts without their own health pass hits on to the tank. */
        public receiveDamage(source: LivingEntity, amount: number) {
            const self = this as any;
            if (!self.o.health || self.o.unbreakable) self.holder.receiveDamage(source, amount);
            else if (!self.holder.isInvulnerable) super.receiveDamage(source, amount);
        }
        public onKill(killed: any, weapon: any) {
            const holder = (this as any).holder;
            if (LivingEntity.isLive(holder)) holder.onKill(killed, weapon);
        }
        public applyPhysics() {
            const self = this as any;
            if (self.o.health && !self.down && this.healthData.values.health <= 0) {
                self.down = RESPAWN;
                this.isPhysical = false;
                self.visual.styleData.opacity = 0;
            }
        }
        public tick(tick: number) {
            const self = this as any, h = self.holder, o = self.o;
            if (h.hash !== self.holderHash || h.deletionAnimation || h._currentTank !== self.tankId) return this.destroy(false);
            self.follow();
            if (self.down) {
                if (--self.down === 0) {
                    this.healthData.health = this.healthData.values.maxHealth;
                    this.isPhysical = true;
                    self.visual.styleData.opacity = o.opacity ?? 1;
                }
                return;
            }
            super.tick(tick);
            if (o.health) {
                if (tick % 25 === 0) this.healthData.health = Math.min(this.healthData.values.maxHealth, this.healthData.values.health + this.healthData.values.maxHealth / 50);
                if (self.visual.healthData) self.visual.healthData.health = this.healthData.values.health;
            }
            if (o.aura && ++self.age % Math.max(1, Math.round((o.aura.every || 0.5) * 25)) === 0) self.pulse();
        }
        public pulse() {
            const self = this as any, aura = self.o.aura, list = this.game.entities;
            const shooting = self.holder.inputs?.attemptingShot();
            if ((aura.when === "shooting" && !shooting) || (aura.when === "idle" && shooting)) return;
            const team = this.relationsData.values.team, p = this.positionData.values;
            for (let id = 0; id <= list.lastId; ++id) {
                const e: any = list.inner[id];
                if (!e || e.hash === 0 || e === this || !ObjectEntity.isObject(e) || !LivingEntity.isLive(e)) continue;
                const target = e as any;
                if (!target.isPhysical || (target.relationsData.values.team === team) !== (aura.kind === "heal")) continue;
                const owner = target.relationsData.values.owner;
                const isShot = owner !== null && ObjectEntity.isObject(owner);
                if (isShot && (aura.kind === "heal" || !aura.hitsShots)) continue;
                const at = target.getWorldPosition();
                const dx = at.x - p.x, dy = at.y - p.y;
                if (Math.hypot(dx, dy) > this.physicsData.values.size + target.physicsData.values.size) continue;
                if (aura.kind === "heal") target.healthData.health = Math.min(target.healthData.values.maxHealth, target.healthData.values.health + aura.amount);
                else if (aura.kind === "push") target.addAcceleration(Math.atan2(dy, dx), aura.amount);
                else if (aura.kind === "pull") target.addAcceleration(Math.atan2(-dy, -dx), aura.amount);
                else target.receiveDamage(this, aura.amount);
            }
        }
    };
    new Hitbox(holder, options, visual);
}

/** Projectiles that carry their own barrels, turrets, body parts or spin. */
function projectileClass(base: string): any {
    const Base: any = base === "drone" ? Drone : base === "trap" ? Trap : Bullet;
    return projectiles[base] ??= class extends Base {
        public constructor(barrel: any, tank: any, def: any, angle: number, data: any) {
            super(barrel, tank, def, angle);
            const self = this as any;
            self.data = data;
            self.cameraEntity = tank.cameraEntity;
            self.reloadTime = tank.reloadTime;
            self.scaleFactor = self.physicsData.values.size / 50;
            self.inputs = self.ai?.inputs ?? new Inputs();
            prepare(data.barrels);
            prepare(data.onDeath);
            for (const d of data.barrels) prepare([new Barrel(self, d)]);
            self.dying = data.onDeath.map((d: any) => new Barrel(self, d));
            for (const t of data.turrets) turret(self, t);
            for (const p of data.parts || []) shape(self, { ...p, angle: 0, spin: 0, opacity: 1 });
            self.scale(1);
        }
        public get sizeFactor() { return (this as any).physicsData.values.size / 50; }
        public onKill(killed: any, weapon: any) { (this as any).tank.onKill?.(killed, weapon); }
        public destroy(animate = true) {
            const self = this as any, dying = self.dying, burst = self.data.burst;
            self.dying = null;
            const expired = self.game.tick - self.spawnTick >= self.lifeLength;
            // Burst projectiles only explode for the reasons the pack lists
            if (dying && (!burst || self.detonated || (expired ? burst.onExpire : burst.onDestroyed))) for (const b of dying) b.shoot();
            super.destroy(animate);
        }
        public tick(tick: number) {
            const self = this as any;
            self.reloadTime = self.tank.reloadTime;
            self.positionData.angle += self.data.spin;
            if (!self.ai) self.inputs.flags |= InputFlags.leftclick;
            if (self.data.burst?.onSecondary && tick - self.spawnTick > 5 && self.tank.inputs?.attemptingRepel()) {
                self.detonated = true;
                return this.destroy(true);
            }
            super.tick(tick);
        }
    };
}
