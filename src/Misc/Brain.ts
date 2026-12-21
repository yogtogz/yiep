import LivingEntity from "../Entity/Live";
import ObjectEntity from "../Entity/Object";
import { InputFlags, StyleFlags } from "../Const/Enums";
import { nearby } from "./Nearby";

const isLiving = (e: any): boolean => ObjectEntity.isObject(e) && LivingEntity.isLive(e);

export interface Seen { e: any; x: number; y: number; vx: number; vy: number; d: number; human: boolean }
export interface Senses { enemies: Seen[]; shapes: Seen[]; threats: Seen[] }
export interface Action { mx: number; my: number; ax: number; ay: number; shoot: boolean; special: boolean; target: number }

/** Spawn protection, god mode and invisibility: bots leave these tanks alone. */
export const isProtected = (e: any) => e.isInvulnerable || e.damageReduction === 0 || !!(e.styleData.values.flags & StyleFlags.isFlashing) || e.styleData.values.opacity < 0.05;

/** What a tank can do, read from its definition: which way it fires, how far, and whether it only rams. */
export interface Profile { off: number; range: number; melee: boolean; drones: boolean }
const profiles = new WeakMap<object, Profile>();
export function profile(tank: any): Profile {
    const def = tank.definition;
    let p = profiles.get(def);
    if (!p) {
        const guns = def.barrels.filter((b: any) => b.bullet.type !== "none" && !b.burstOnly && !b.onSecondary);
        // The barrel closest to straight ahead is the one to point at the target
        const best = guns.reduce((a: any, b: any) => (!a || Math.abs(Math.atan2(Math.sin(b.angle), Math.cos(b.angle))) < Math.abs(Math.atan2(Math.sin(a.angle), Math.cos(a.angle))) ? b : a), null);
        const kinds = guns.map((b: any) => b.bullet.type);
        p = {
            off: best ? Math.atan2(Math.sin(best.angle), Math.cos(best.angle)) : 0,
            range: kinds.includes("drone") ? 1000 : kinds.includes("trap") ? 450 : best ? Math.min(1100, 350 + (best.bullet.speed || 1) * 500 * Math.min(best.bullet.lifeLength || 1, 1.6)) : 0,
            melee: !best, drones: kinds.includes("drone")
        };
        profiles.set(def, p);
    }
    return p;
}

/** Walls as a grid, so bots can see around corners and find their way. */
class Nav {
    public static readonly CELL = 250;
    public cols: number; public rows: number; public blocked: Uint8Array; private stamp = "";
    public constructor(public arena: any) {
        this.cols = Math.ceil(arena.width / Nav.CELL) + 1;
        this.rows = Math.ceil(arena.height / Nav.CELL) + 1;
        this.blocked = new Uint8Array(this.cols * this.rows);
    }
    public refresh(tick: number) {
        const walls = this.arena.walls as any[];
        if (tick % 100 !== 0 && this.stamp) return;
        const stamp = walls.filter(w => w.hash !== 0).length + ":" + this.arena.width;
        if (stamp === this.stamp) return;
        this.stamp = stamp;
        this.blocked.fill(0);
        for (const w of walls) {
            if (w.hash === 0) continue;
            const x = w.positionData.values.x, y = w.positionData.values.y, hw = w.physicsData.values.size / 2, hh = w.physicsData.values.width / 2;
            const [c0, c1, r0, r1] = [this.col(x - hw), this.col(x + hw), this.row(y - hh), this.row(y + hh)];
            for (let r = r0; r <= r1; ++r) for (let c = c0; c <= c1; ++c) this.blocked[r * this.cols + c] = 1;
        }
    }
    public col(x: number) { return Math.max(0, Math.min(this.cols - 1, Math.floor((x + this.arena.width / 2) / Nav.CELL))); }
    public row(y: number) { return Math.max(0, Math.min(this.rows - 1, Math.floor((y + this.arena.height / 2) / Nav.CELL))); }
    public isBlocked(x: number, y: number) { return this.blocked[this.row(y) * this.cols + this.col(x)] === 1; }
    /** True when nothing solid sits on the straight line between the two points. */
    public clear(x0: number, y0: number, x1: number, y1: number) {
        const d = Math.hypot(x1 - x0, y1 - y0), steps = Math.ceil(d / 100);
        for (let i = 1; i < steps; ++i) if (this.isBlocked(x0 + (x1 - x0) * i / steps, y0 + (y1 - y0) * i / steps)) return false;
        return true;
    }
    public rayLength(x: number, y: number, angle: number, max: number) {
        for (let d = 100; d <= max; d += 100) if (this.isBlocked(x + Math.cos(angle) * d, y + Math.sin(angle) * d)) return d;
        return max;
    }
    /** A* over free cells; returns waypoints in world coordinates, or null when no way exists. */
    public path(x0: number, y0: number, x1: number, y1: number): { x: number; y: number }[] | null {
        const start = this.row(y0) * this.cols + this.col(x0);
        let goal = this.row(y1) * this.cols + this.col(x1);
        if (this.blocked[goal]) return null;
        const g = new Map<number, number>([[start, 0]]), from = new Map<number, number>(), open: [number, number][] = [[0, start]];
        const h = (n: number) => Math.hypot((n % this.cols) - (goal % this.cols), Math.floor(n / this.cols) - Math.floor(goal / this.cols));
        const push = (item: [number, number]) => { // binary heap
            open.push(item);
            for (let i = open.length - 1; i > 0;) { const p = (i - 1) >> 1; if (open[p][0] <= open[i][0]) break; [open[p], open[i]] = [open[i], open[p]]; i = p; }
        };
        const pop = () => {
            const top = open[0], last = open.pop()!;
            if (open.length) {
                open[0] = last;
                for (let i = 0; ;) {
                    let m = i; const l = 2 * i + 1, r = l + 1;
                    if (l < open.length && open[l][0] < open[m][0]) m = l;
                    if (r < open.length && open[r][0] < open[m][0]) m = r;
                    if (m === i) break;
                    [open[m], open[i]] = [open[i], open[m]]; i = m;
                }
            }
            return top[1];
        };
        let budget = 6000;
        while (open.length && budget-- > 0) {
            const node = pop();
            if (node === goal) {
                const out = [];
                for (let n = node; n !== start; n = from.get(n)!) out.push({ x: ((n % this.cols) + 0.5) * Nav.CELL - this.arena.width / 2, y: (Math.floor(n / this.cols) + 0.5) * Nav.CELL - this.arena.height / 2 });
                return out.reverse();
            }
            const c = node % this.cols, r = Math.floor(node / this.cols);
            for (let dc = -1; dc <= 1; ++dc) for (let dr = -1; dr <= 1; ++dr) {
                const nc = c + dc, nr = r + dr;
                if ((!dc && !dr) || nc < 0 || nr < 0 || nc >= this.cols || nr >= this.rows) continue;
                const n = nr * this.cols + nc;
                if (this.blocked[n] || (dc && dr && (this.blocked[r * this.cols + nc] || this.blocked[nr * this.cols + c]))) continue;
                const cost = g.get(node)! + (dc && dr ? 1.41 : 1);
                if (cost < (g.get(n) ?? Infinity)) { g.set(n, cost); from.set(n, node); push([cost + h(n), n]); }
            }
        }
        return null;
    }
}
const navs = new WeakMap<object, Nav>();
export function navOf(arena: any, tick = 0): Nav {
    let nav = navs.get(arena);
    if (!nav || nav.arena.width !== arena.width) navs.set(arena, (nav = new Nav(arena)));
    nav.refresh(tick);
    return nav;
}

export function sense(tank: any): Senses {
    const me = tank.positionData.values, team = tank.relationsData.values.team;
    const seen: Senses = { enemies: [], shapes: [], threats: [] };
    // A bot sees what its own camera would show a player
    const fov = tank.cameraEntity?.cameraData?.values.FOV, width = fov ? 1920 / fov / 1.5 : 1800, height = fov ? 1080 / fov / 1.5 : 1800;
    nearby(tank.game, me.x, me.y, width, height, (e: any) => {
        if (e === tank || !isLiving(e) || !e.isPhysical || e.relationsData.values.team === team) return;
        const x = e.positionData.values.x - me.x, y = e.positionData.values.y - me.y, d = Math.hypot(x, y);
        if (Math.abs(x) > width || Math.abs(y) > height) return;
        const s = { e, x, y, vx: e.velocity?.x || 0, vy: e.velocity?.y || 0, d, human: false };
        const owner = e.relationsData.values.owner;
        if (owner && owner !== e && ObjectEntity.isObject(owner)) seen.threats.push(s);
        else if (e.cameraEntity) {
            if (isProtected(e)) return;
            e.isHuman ??= !!e.cameraEntity.getClient?.();
            s.human = e.isHuman;
            seen.enemies.push(s);
        } else seen.shapes.push(s);
    });
    for (const group of [seen.enemies, seen.shapes, seen.threats]) group.sort((a, b) => a.d - b.d);
    return seen;
}

/** Where to steer: straight at the goal when it can be seen, else along an A* path around the walls. */
function steer(tank: any, mind: any, gx: number, gy: number) {
    const me = tank.positionData.values, nav = navOf(tank.game.arena, tank.game.tick);
    if (nav.clear(me.x, me.y, gx, gy)) { mind.path = null; return { x: gx - me.x, y: gy - me.y }; }
    const tick = tank.game.tick;
    mind.stagger ??= Math.floor(Math.random() * 25);
    if (!mind.path || tick - mind.pathAt > 50 + mind.stagger || Math.hypot(mind.pathGoal.x - gx, mind.pathGoal.y - gy) > 400) {
        mind.path = nav.path(me.x, me.y, gx, gy);
        mind.pathAt = tick;
        mind.pathGoal = { x: gx, y: gy };
    }
    const path = mind.path as { x: number; y: number }[] | null;
    if (!path || !path.length) return { x: gx - me.x, y: gy - me.y };
    // Aim for the furthest waypoint that can still be seen, which smooths out the grid corners
    let at = 0;
    for (let i = 0; i < Math.min(path.length, 8); ++i) if (nav.clear(me.x, me.y, path[i].x, path[i].y)) at = i;
    return { x: path[at].x - me.x, y: path[at].y - me.y };
}

/** Goals in order: survive, fight, farm the best shape, explore. Reads walls, bullets and the tank's own barrels. */
export function decide(tank: any, s: Senses, mind: any): Action {
    const prof = profile(tank), me = tank.positionData.values, nav = navOf(tank.game.arena, tank.game.tick);
    const hp = tank.healthData.values.health / tank.healthData.values.maxHealth;
    if (mind.boss) mind.fleeing = false; // bosses never retreat
    else if (hp < 0.4) mind.fleeing = true;
    else if (hp > 0.85) mind.fleeing = false;
    mind.side ??= Math.random() < 0.5 ? -1 : 1;
    if (Math.random() < 0.02) mind.side *= -1;
    const level = (e: any) => e.cameraEntity.cameraData?.values.level ?? 90;
    // Real players are the more interesting target
    const foe = s.enemies.slice(0, 5).reduce((a: Seen | undefined, b) => (!a || b.d * (b.human ? 0.6 : 1) < a.d * (a.human ? 0.6 : 1) ? b : a), undefined);
    const range = prof.melee ? 500 : prof.range, engage = mind.boss ? Math.max(range * 1.6, 1700) : Math.max(range * 1.3, 1100);
    let move = { x: 0, y: 0 }, aim: Seen | undefined, special = false, target = 2, canShoot = true;
    if (foe && mind.fleeing && foe.d < 1400) {
        move = { x: -foe.x, y: -foe.y }; aim = foe; target = 0; special = prof.drones;
    } else if (foe && foe.d < engage) {
        const strong = !mind.boss && level(foe.e) > level(tank) + 25;
        const want = prof.melee ? 0 : range * (strong ? 0.9 : 0.55);
        if (!nav.clear(me.x, me.y, me.x + foe.x, me.y + foe.y)) { move = steer(tank, mind, me.x + foe.x, me.y + foe.y); canShoot = false; }
        else if (prof.melee || foe.d > want * 1.2) move = { x: foe.x, y: foe.y };
        else if (foe.d < want * 0.7) move = { x: -foe.x, y: -foe.y };
        else move = { x: -foe.y * mind.side, y: foe.x * mind.side };
        aim = foe; target = 0;
    } else {
        let best: Seen | undefined, value = 0;
        for (const shape of mind.boss ? [] : s.shapes) {
            const v = (shape.e.scoreReward || 10) / (shape.d + 250);
            if (v > value) { value = v; best = shape; }
        }
        if (best && !(mind.fleeing && best.d > 600)) {
            const want = prof.melee ? 0 : Math.min(range * 0.6, 450);
            const visible = nav.clear(me.x, me.y, me.x + best.x, me.y + best.y);
            move = !visible ? steer(tank, mind, me.x + best.x, me.y + best.y) : best.d > want + 80 ? { x: best.x, y: best.y } : best.d < want * 0.5 ? { x: -best.x, y: -best.y } : { x: 0, y: 0 };
            canShoot = visible; aim = best; target = 1;
        } else {
            // Bosses go looking for players; everything else explores
            if (mind.boss) {
                const prey = (tank.game.arena.getAlivePlayers() as any[]).reduce((a, b) => (!a || Math.hypot(b.positionData.values.x - me.x, b.positionData.values.y - me.y) < Math.hypot(a.positionData.values.x - me.x, a.positionData.values.y - me.y) ? b : a), undefined);
                if (prey) { mind.goal = { x: prey.positionData.values.x, y: prey.positionData.values.y }; mind.goalAt = tank.game.tick; }
            }
            const goal = mind.goal;
            if (!goal || Math.hypot(goal.x - me.x, goal.y - me.y) < 300 || tank.game.tick - mind.goalAt > 750) {
                const arena = tank.game.arena;
                for (let tries = 0; tries < 12; ++tries) {
                    const g = { x: (Math.random() - 0.5) * arena.width * 0.85, y: (Math.random() - 0.5) * arena.height * 0.85 };
                    if (!nav.isBlocked(g.x, g.y)) { mind.goal = g; mind.goalAt = tank.game.tick; break; }
                }
            }
            if (mind.goal) move = steer(tank, mind, mind.goal.x, mind.goal.y);
        }
    }
    const len = Math.hypot(move.x, move.y) || 1;
    let mx = move.x / len * (move.x || move.y ? 1 : 0), my = move.y / len * (move.x || move.y ? 1 : 0);
    for (const t of s.threats.slice(0, 6)) {
        if (t.d > 450 || t.x * t.vx + t.y * t.vy >= 0) continue;
        const side = Math.sign(t.x * t.vy - t.y * t.vx) || 1, n = Math.hypot(t.vx, t.vy) || 1;
        mx -= (side * t.vy * 1.5) / n; my += (side * t.vx * 1.5) / n;
    }
    const arena = tank.game.arena;
    if (Math.abs(me.x) > arena.width * 0.44) mx -= Math.sign(me.x) * 2;
    if (Math.abs(me.y) > arena.height * 0.44) my -= Math.sign(me.y) * 2;
    // Do not walk into a wall that is right in front
    const ahead = Math.atan2(my, mx);
    if ((mx || my) && nav.rayLength(me.x, me.y, ahead, 200) < 200) { mx += Math.cos(ahead + 1.2 * mind.side) * 1.5; my += Math.sin(ahead + 1.2 * mind.side) * 1.5; }
    const lead = aim ? Math.min(30, aim.d / 25) : 0;
    const dx = aim ? aim.x + aim.vx * lead : mx * 300, dy = aim ? aim.y + aim.vy * lead : my * 300;
    // Turn the tank so the barrel that fires (maybe a rear one) points at the target
    const c = Math.cos(prof.off), si = Math.sin(prof.off);
    const inRange = !aim || prof.melee ? false : aim.d < range * 1.15 + 100;
    return { mx, my, ax: dx * c + dy * si, ay: -dx * si + dy * c, shoot: !!aim && canShoot && inRange, special, target };
}

export function apply(tank: any, a: Action) {
    const n = Math.hypot(a.mx, a.my) || 1, me = tank.positionData.values;
    tank.inputs.movement.set({ x: a.mx / n, y: a.my / n });
    tank.inputs.mouse.set({ x: me.x + a.ax, y: me.y + a.ay });
    tank.inputs.flags = (a.shoot ? InputFlags.leftclick : 0) | (a.special ? InputFlags.rightclick : 0);
}
