import Barrel from "./Barrel";
import AutoTurret from "./AutoTurret";
import { GuardObject } from "./Addons";
import LivingEntity from "../Live";
import ObjectEntity from "../Object";
import Bullet from "./Projectile/Bullet";
import Drone from "./Projectile/Drone";
import Trap from "./Projectile/Trap";
import { Inputs } from "../AI";
import { nearby } from "../../Misc/Nearby";
import { HealthGroup } from "../../Native/FieldGroups";
import { HealthFlags, InputFlags, PhysicsFlags, PositionFlags, StyleFlags } from "../../Const/Enums";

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
    made.isPhysical = false;
    made.physicsData.values.pushFactor = made.physicsData.values.absorbtionFactor = 0;
    made.positionData.values.x = t.x * owner.scaleFactor;
    made.positionData.values.y = t.y * owner.scaleFactor;
    made.ai.inputs.mouse.angle = t.angle;
    if (t.color === -1) made.styleData.values.opacity = 0;
    else made.styleData.values.color = t.color ?? owner.styleData.values.color;
    if (!t.above) made.styleData.values.flags &= ~StyleFlags.showsAboveParent;
    return made;
}

let Mounted: any;
/** A part that spins or stays fixed in the world, and carries the barrels and parts mounted on it. */
const mountedClass = () => Mounted ??= class extends GuardObject {
    public tick(tick: number) {
        super.tick(tick);
        for (const child of this.children) child.tick(tick);
    }
};

/** A shape drawn as a child of its tank, so it never lags behind. */
function shape(owner: any, s: any, carrier = false) {
    const g: any = new (carrier ? mountedClass() : GuardObject)(owner.game, owner, s.sides, (s.size / 50) * (s.sides === 1 ? Math.SQRT2 : 1), s.angle, s.spin);
    if (!s.spin && !s.fixed) g.positionData.values.flags &= ~PositionFlags.absoluteRotation;
    g.positionData.values.x = s.x * owner.scaleFactor;
    g.positionData.values.y = s.y * owner.scaleFactor;
    g.styleData.values.color = s.color ?? owner.styleData.values.color;
    g.styleData.values.opacity = s.opacity ?? 1;
    g.isPhysical = false; // decoration only, the hitbox handles collisions
    g.physicsData.values.pushFactor = g.physicsData.values.absorbtionFactor = 0;
    if (carrier) g.scaleFactor = owner.scaleFactor; // barrels on it are sized like the tank's own
    if (s.star) g.styleData.values.flags |= StyleFlags.isStar;
    if (s.above) g.styleData.values.flags |= StyleFlags.showsAboveParent;
    if (s.collidable && s.health && s.showHealth) {
        g.healthData = new HealthGroup(g);
        g.healthData.values.health = g.healthData.values.maxHealth = s.health;
    }
    return g;
}

/** Creates barrels, body shapes and turrets in the pack's layer order (bottom first), so every client draws them the same way. */
export function attachModern(owner: any, data: any, barrelDefs?: any[]) {
    type Item = { key: number; make: () => any };
    owner.preSpawn = null;
    owner.preSpawnWait = 3;
    const items: Item[] = [], shapes: any[] = data.shapes;
    const lift = (above: boolean, order: number) => (above ? 1e6 : 0) + order;
    const carries = (i: number) => i != null && !!shapes[i] && !!(shapes[i].spin || shapes[i].fixed);
    const carried = new Map<number, { barrels: any[]; shapes: [any, number][] }>();
    const slot = (i: number) => carried.get(i) ?? (carried.set(i, { barrels: [], shapes: [] }), carried.get(i)!);
    for (const d of barrelDefs || []) {
        if (carries(d.part)) { slot(d.part).barrels.push(d); continue; }
        items.push({ key: lift(d.above, d.order), make: () => {
            const b = new Barrel(owner, d);
            owner.barrels.push(b);
            if (d.preSpawn) (owner.preSpawn ??= []).push([b, d.preSpawn]);
            if (d.above) b.styleData.values.flags |= StyleFlags.showsAboveParent;
            return b;
        } });
    }
    shapes.forEach((s: any, index: number) => { if (carries(s.mountPart)) slot(s.mountPart).shapes.push([s, index]); });
    shapes.forEach((s: any, index: number) => {
        if (carries(s.mountPart)) return; // made inside the part it is mounted on
        items.push({ key: s.aura ? -1e6 : lift(s.above, s.order), make: () => {
            const mine = carried.get(index), visual = shape(owner, s, !!mine);
            if (s.collidable || s.aura) newHitbox(owner, s, visual, index);
            if (mine) {
                // Inside the part, things above its own layer show over it, the rest under it
                const kids: [number, () => any][] = [];
                for (const d of mine.barrels) kids.push([d.order, () => {
                    const b = new Barrel(visual, { ...d, distance: d.own[0], offset: d.own[1] });
                    owner.barrels.push(b);
                    if (d.order > s.order || d.above) b.styleData.values.flags |= StyleFlags.showsAboveParent;
                    return b;
                }]);
                for (const [ms, mi] of mine.shapes) kids.push([ms.order, () => {
                    const v = shape(visual, { ...ms, x: ms.lx, y: ms.ly }, !!carried.get(mi));
                    if (ms.collidable || ms.aura) newHitbox(owner, ms, v, mi);
                    if (ms.order > s.order) v.styleData.values.flags |= StyleFlags.showsAboveParent;
                    return v;
                }]);
                kids.sort((a, b) => a[0] - b[0]);
                for (const [, make] of kids) make().styleData.zIndex = owner.game.entities.zIndex++;
            }
            return visual;
        } });
    });
    for (const t of data.turrets) items.push({ key: lift(t.above, t.order), make: () => turret(owner, t) });
    items.sort((a, b) => a.key - b.key);
    for (const item of items) item.make().styleData.zIndex = owner.game.entities.zIndex++;
    prepare(owner.barrels);
}

/** The invisible solid half of a body part: takes hits, deals body damage and runs auras. */
function newHitbox(holder: any, options: any, visual: any, index: number) {
    Hitbox ??= class extends LivingEntity {
        public constructor(holder: any, o: any, visual: any, index: number) {
            super(holder.game);
            this.healthData.flags |= HealthFlags.hiddenHealthbar; // the visible half shows the bar, if the pack wants one
            Object.assign(this as any, { holder, o, visual, index, holderHash: holder.hash, tankId: holder._currentTank, down: 0, age: 0 });
            // No owner on purpose: the engine treats owned objects that touch a wall like bullets and deletes them
            this.relationsData.values.team = holder.relationsData.values.team;
            this.physicsData.values.sides = o.sides;
            this.physicsData.values.absorbtionFactor = holder.physicsData.values.absorbtionFactor; // things that hit the part push the whole tank
            this.physicsData.values.pushFactor = Math.max(0.1, (o.knockback ?? 1) * 8);
            this.physicsData.values.flags |= PhysicsFlags.noOwnTeamCollision;
            this.styleData.values.opacity = 0; // never sent to clients
            this.damagePerTick = (o.damage ?? 1) * (holder.damagePerTick ?? 0);
            if (o.health) this.healthData.values.health = this.healthData.values.maxHealth = o.health;
            this.isPhysical = !!o.collidable;
            (this as any).follow();
        }
        /** Barrels mounted on a part vanish with it and come back when it does. */
        public carry(gone: boolean) {
            for (const b of (this as any).holder.barrels) {
                if (b.definition.part !== (this as any).index) continue;
                b.disabled = gone;
                b.styleData.opacity = gone || b.definition.invisible ? 0 : 1;
            }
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
                self.carry(true);
            }
        }
        public tick(tick: number) {
            const self = this as any, h = self.holder, o = self.o;
            self.ownerName = h.nameData?.values.name ?? ""; // kill credit while the hitbox has no owner
            if (h.hash !== self.holderHash || h.deletionAnimation || h._currentTank !== self.tankId) return this.destroy(false);
            self.follow();
            // Knockback taken by the part is handed to the tank it belongs to
            const velocity = this.velocity;
            if (velocity.x || velocity.y) { h.addVelocity(Math.atan2(velocity.y, velocity.x), Math.hypot(velocity.x, velocity.y)); this.setVelocity(0, 0); }
            if (self.down) {
                if (--self.down === 0) {
                    this.healthData.health = this.healthData.values.maxHealth;
                    this.isPhysical = true;
                    self.visual.styleData.opacity = o.opacity ?? 1;
                    self.carry(false);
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
            const team = this.relationsData.values.team, p = this.positionData.values, reach = this.physicsData.values.size * 1.5 + 400;
            nearby(this.game, p.x, p.y, reach, reach, (e: any) => {
                if (e.hash === 0 || e === this || !ObjectEntity.isObject(e) || !LivingEntity.isLive(e)) return;
                const target = e as any;
                if (!target.isPhysical || (target.relationsData.values.team === team) !== (aura.kind === "heal")) return;
                const owner = target.relationsData.values.owner;
                const isShot = owner !== null && ObjectEntity.isObject(owner);
                if (isShot && (aura.kind === "heal" || !aura.hitsShots)) return;
                const at = target.getWorldPosition();
                const dx = at.x - p.x, dy = at.y - p.y;
                if (Math.hypot(dx, dy) > this.physicsData.values.size + target.physicsData.values.size) return;
                if (aura.kind === "heal") target.healthData.health = Math.min(target.healthData.values.maxHealth, target.healthData.values.health + aura.amount);
                else if (aura.kind === "push") target.addAcceleration(Math.atan2(dy, dx), aura.amount);
                else if (aura.kind === "pull") target.addAcceleration(Math.atan2(-dy, -dx), aura.amount);
                else target.receiveDamage(this, aura.amount);
            });
        }
    };
    new Hitbox(holder, options, visual, index);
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
