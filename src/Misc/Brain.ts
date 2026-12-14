import TankBody from "../Entity/Tank/TankBody";
import LivingEntity from "../Entity/Live";
import ObjectEntity from "../Entity/Object";
import { InputFlags, StyleFlags } from "../Const/Enums";

export interface Seen { e: any; x: number; y: number; vx: number; vy: number; d: number }
export interface Senses { enemies: Seen[]; shapes: Seen[]; threats: Seen[] }
export interface Action { mx: number; my: number; ax: number; ay: number; shoot: boolean; special: boolean; target: number }

/** Spawn protection, god mode and invisibility: bots leave these tanks alone. */
export const isProtected = (e: any) => e.isInvulnerable || e.damageReduction === 0 || !!(e.styleData.values.flags & StyleFlags.isFlashing) || e.styleData.values.opacity < 0.05;

export function sense(tank: any): Senses {
    const list = tank.game.entities, me = tank.positionData.values, team = tank.relationsData.values.team;
    const seen: Senses = { enemies: [], shapes: [], threats: [] };
    for (let id = 0; id <= list.lastId; ++id) {
        const e: any = list.inner[id];
        if (!e || e.hash === 0 || e === tank || !ObjectEntity.isObject(e) || !LivingEntity.isLive(e) || !(e as any).isPhysical) continue;
        const a = e as any;
        const x = a.positionData.values.x - me.x, y = a.positionData.values.y - me.y, d = Math.hypot(x, y);
        if (d > 2200 || a.relationsData.values.team === team) continue;
        const s = { e: a, x, y, vx: a.velocity?.x || 0, vy: a.velocity?.y || 0, d };
        const owner = a.relationsData.values.owner;
        if (owner && owner !== a && ObjectEntity.isObject(owner)) seen.threats.push(s);
        else if (a.cameraEntity) { if (!isProtected(a)) seen.enemies.push(s); }
        else seen.shapes.push(s);
    }
    for (const group of [seen.enemies, seen.shapes, seen.threats]) group.sort((a, b) => a.d - b.d);
    return seen;
}

/** Goals in order: survive, fight what it can beat, farm the best shape, explore. Bullets are dodged throughout. */
export function decide(tank: any, s: Senses, mind: any): Action {
    const hp = tank.healthData.values.health / tank.healthData.values.maxHealth;
    if (hp < 0.4) mind.fleeing = true;
    else if (hp > 0.85) mind.fleeing = false;
    mind.side ??= Math.random() < 0.5 ? -1 : 1;
    if (Math.random() < 0.02) mind.side *= -1;
    const me = tank.positionData.values, foe = s.enemies[0];
    const level = (e: any) => e.cameraEntity.cameraData?.values.level ?? 90;
    let mx = 0, my = 0, aim: Seen | undefined, special = false, target = 2;
    if (foe && (mind.fleeing || level(foe.e) > level(tank) + 15) && foe.d < 1200) {
        mx = -foe.x / foe.d; my = -foe.y / foe.d; aim = foe; target = 0; special = true;
    } else if (foe && !mind.fleeing && foe.d < 1000) {
        const k = foe.d > 550 ? 1 : foe.d < 350 ? -1 : 0, side = 0.7 * mind.side;
        mx = (k * foe.x - side * foe.y) / foe.d; my = (k * foe.y + side * foe.x) / foe.d; aim = foe; target = 0;
    } else {
        let best: Seen | undefined, value = 0;
        for (const shape of s.shapes) {
            const v = (shape.e.scoreReward || 10) / (shape.d + 250) / (mind.fleeing ? shape.d : 1);
            if (v > value) { value = v; best = shape; }
        }
        if (best && !(mind.fleeing && best.d > 600)) {
            const k = best.d > 350 ? 1 : best.d < 180 ? -1 : 0;
            mx = (k * best.x) / (best.d || 1); my = (k * best.y) / (best.d || 1); aim = best; target = 1;
        } else {
            if (mind.heading === undefined || Math.random() < 0.02) mind.heading = Math.random() * Math.PI * 2;
            mx = Math.cos(mind.heading); my = Math.sin(mind.heading);
        }
    }
    for (const t of s.threats.slice(0, 6)) {
        if (t.d > 450 || t.x * t.vx + t.y * t.vy >= 0) continue;
        const side = Math.sign(t.x * t.vy - t.y * t.vx) || 1, n = Math.hypot(t.vx, t.vy) || 1;
        mx -= (side * t.vy * 1.5) / n; my += (side * t.vx * 1.5) / n;
    }
    const arena = tank.game.arena;
    if (Math.abs(me.x) > arena.width * 0.44) mx -= Math.sign(me.x) * 2;
    if (Math.abs(me.y) > arena.height * 0.44) my -= Math.sign(me.y) * 2;
    const lead = aim ? Math.min(30, aim.d / 25) : 0;
    return { mx, my, ax: aim ? aim.x + aim.vx * lead : mx * 300, ay: aim ? aim.y + aim.vy * lead : my * 300, shoot: !!aim, special, target };
}

export function apply(tank: any, a: Action) {
    const n = Math.hypot(a.mx, a.my) || 1, me = tank.positionData.values;
    tank.inputs.movement.set({ x: a.mx / n, y: a.my / n });
    tank.inputs.mouse.set({ x: me.x + a.ax, y: me.y + a.ay });
    tank.inputs.flags = (a.shoot ? InputFlags.leftclick : 0) | (a.special ? InputFlags.rightclick : 0);
}

export const isTank = (e: any) => TankBody.isTank(e);
