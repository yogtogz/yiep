import Barrel from "./Barrel";
import AutoTurret from "./AutoTurret";
import { GuardObject } from "./Addons";
import LivingEntity from "../Live";
import ObjectEntity from "../Object";
import Bullet from "./Projectile/Bullet";
import Drone from "./Projectile/Drone";
import Trap from "./Projectile/Trap";
import { Inputs } from "../AI";
import { InputFlags, PhysicsFlags, PositionFlags, StyleFlags } from "../../Const/Enums";

// Classes are created on first use, which avoids circular import crashes.
let Part: any;
const projectiles: any = {};

/** Gives custom barrels their projectile class, so Barrel.ts needs no import from this file. */
function prepare(barrels: any[]) {
    for (const b of barrels) if (b.bullet.custom) b.bullet.custom.make = projectileClass(b.bullet.custom.base);
}

function turret(owner: any, t: any) {
    prepare(t.barrels);
    const made: any = new AutoTurret(owner, t.barrels[0], t.size);
    for (const d of t.barrels.slice(1)) new Barrel(made, d);
    made.positionData.values.x = t.x * owner.scaleFactor;
    made.positionData.values.y = t.y * owner.scaleFactor;
    made.ai.inputs.mouse.angle = t.angle;
    if (!t.above) made.styleData.values.flags &= ~StyleFlags.showsAboveParent;
    return made;
}

/** Body shapes, turrets and draw order for a modern tank. */
export function attachModern(owner: any, data: any) {
    prepare(owner.barrels.map((b: any) => b.definition));
    const layers: [number, any][] = owner.barrels.map((b: any) => {
        if (b.definition.above) b.styleData.values.flags |= StyleFlags.showsAboveParent;
        return [b.definition.order, b];
    });
    for (const s of data.shapes) {
        if (s.solid) { newPart(owner, s); continue; }
        const g: any = new GuardObject(owner.game, owner, s.sides, s.size / 50 * (s.sides === 1 ? Math.SQRT2 : 1), s.angle, s.spin);
        if (!s.spin && !s.fixed) g.positionData.values.flags &= ~PositionFlags.absoluteRotation;
        g.positionData.values.x = s.x * owner.scaleFactor;
        g.positionData.values.y = s.y * owner.scaleFactor;
        g.styleData.values.color = s.color ?? owner.styleData.values.color;
        if (s.star) g.styleData.values.flags |= StyleFlags.isStar;
        if (s.above) g.styleData.values.flags |= StyleFlags.showsAboveParent;
        layers.push([s.order, g]);
    }
    for (const t of data.turrets) layers.push([t.order, turret(owner, t)]);
    layers.sort((a, b) => a[0] - b[0]);
    for (const [, entity] of layers) entity.styleData.zIndex = owner.game.entities.zIndex++;
}

/** A separate body part with its own health bar and optional aura. */
function newPart(holder: any, options: any) {
    Part ??= class extends LivingEntity {
        public constructor(holder: any, o: any) {
            super(holder.game);
            const self = this as any;
            Object.assign(self, { holder, o, holderHash: holder.hash, tankId: holder._currentTank, spun: 0, down: 0, age: 0 });
            this.relationsData.values.owner = holder;
            this.relationsData.values.team = holder.relationsData.values.team;
            this.physicsData.values.sides = o.sides;
            this.physicsData.values.size = o.size;
            this.physicsData.values.absorbtionFactor = 0;
            this.physicsData.values.pushFactor = o.knockback || 0.1; // 0 would make the part untouchable
            this.physicsData.values.flags |= PhysicsFlags.noOwnTeamCollision;
            this.positionData.values.flags |= PositionFlags.absoluteRotation;
            this.styleData.values.color = o.color ?? holder.styleData.values.color;
            this.damagePerTick = o.damage ?? holder.damagePerTick ?? 0;
            if (o.health) this.healthData.values.health = this.healthData.values.maxHealth = o.health;
            else this.isPhysical = false;
            if (o.aura) this.styleData.values.opacity = 0.25;
            if (!o.above) this.styleData.values.zIndex = Math.max(0, holder.styleData.values.zIndex - 1);
            self.follow();
        }
        public follow() {
            const { holder, o, spun } = this as any;
            const at = holder.getWorldPosition(), a = holder.positionData.values.angle, s = holder.physicsData.values.size / 50;
            this.positionData.x = at.x + (o.x * Math.cos(a) - o.y * Math.sin(a)) * s;
            this.positionData.y = at.y + (o.x * Math.sin(a) + o.y * Math.cos(a)) * s;
            this.positionData.angle = a + o.angle + spun;
            this.physicsData.size = o.size * s * (o.sides > 2 ? Math.SQRT1_2 : 1);
        }
        public onKill(killed: any, weapon: any) {
            const holder = (this as any).holder;
            if (LivingEntity.isLive(holder)) holder.onKill(killed, weapon);
        }
        public applyPhysics() {
            const self = this as any;
            // Parts never drift. A destroyed one comes back after 10 seconds.
            if (self.o.health && !self.down && this.healthData.values.health <= 0) {
                self.down = 250;
                this.isPhysical = false;
                this.styleData.opacity = 0;
            }
        }
        public tick(tick: number) {
            const self = this as any, h = self.holder, o = self.o;
            this.styleData.zIndex = Math.max(0, h.styleData.values.zIndex + (o.above ? 1 : -1));
            if (h.hash !== self.holderHash || h.deletionAnimation || h._currentTank !== self.tankId) return this.destroy(false);
            self.spun += o.spin;
            self.follow();
            if (self.down) {
                if (--self.down === 0) {
                    this.healthData.health = this.healthData.values.maxHealth;
                    this.isPhysical = true;
                    this.styleData.opacity = o.aura ? 0.25 : 1;
                }
                return;
            }
            super.tick(tick);
            if (o.health && o.regen) this.healthData.health = Math.min(this.healthData.values.maxHealth, this.healthData.values.health + o.regen / 25);
            if (o.aura && ++self.age % Math.max(1, Math.round(o.aura.every * 25)) === 0) self.pulse();
        }
        public pulse() {
            const aura = (this as any).o.aura, heal = aura.kind === "heal", list = this.game.entities;
            const team = this.relationsData.values.team, p = this.positionData.values;
            for (let id = 0; id <= list.lastId; ++id) {
                const e: any = list.inner[id];
                if (!e || e.hash === 0 || e === this || !ObjectEntity.isObject(e) || !LivingEntity.isLive(e) || !(e as any).isPhysical) continue;
                const target = e as any;
                if ((target.relationsData.values.team === team) !== heal) continue;
                const owner = target.relationsData.values.owner;
                const isShot = owner !== null && ObjectEntity.isObject(owner);
                if (isShot && (heal || !aura.hitsShots)) continue;
                const at = target.getWorldPosition();
                if (Math.hypot(at.x - p.x, at.y - p.y) > this.physicsData.values.size + target.physicsData.values.size) continue;
                if (heal) target.healthData.health = Math.min(target.healthData.values.maxHealth, target.healthData.values.health + aura.amount);
                else target.receiveDamage(this, aura.amount);
            }
        }
    };
    new Part(holder, options);
}

/** Projectiles that carry their own barrels, turrets or spin. */
function projectileClass(base: string): any {
    const Base: any = base === "drone" ? Drone : base === "trap" ? Trap : Bullet;
    return projectiles[base] ??= class extends Base {
        public constructor(barrel: any, tank: any, def: any, angle: number, data: any) {
            super(barrel, tank, def, angle);
            const self = this as any;
            self.data = data;
            prepare(data.barrels);
            prepare(data.onDeath);
            self.cameraEntity = tank.cameraEntity;
            self.reloadTime = tank.reloadTime;
            self.scaleFactor = self.physicsData.values.size / 50;
            self.inputs = self.ai?.inputs ?? new Inputs();
            for (const d of data.barrels) new Barrel(self, d).styleData.values.color = self.styleData.values.color;
            self.dying = data.onDeath.map((d: any) => { return new Barrel(self, d); });
            for (const t of data.turrets) turret(self, t);
            for (const p of data.parts || []) {
                const g: any = new GuardObject(self.game, self, p.sides, p.size / 50 * (p.sides === 1 ? Math.SQRT2 : 1), 0, 0);
                g.positionData.values.flags &= ~PositionFlags.absoluteRotation;
                g.positionData.values.x = p.x * self.scaleFactor;
                g.positionData.values.y = p.y * self.scaleFactor;
                g.styleData.values.color = p.color ?? self.styleData.values.color;
            }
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
