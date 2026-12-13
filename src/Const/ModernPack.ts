import { ColorsHexCode } from "./Enums";

const STATS = ["Movement Speed", "Reload", "Bullet Damage", "Bullet Penetration", "Bullet Speed", "Body Damage", "Max Health", "Health Regen"];
const DRONES = ["drone", "necrodrone", "swarm", "minion"];
const colorIds = new Map<number, number>();

/** Game color ids pass through; new hex colors are registered from id 20 up. */
export function color(c: any): number | undefined {
    if (typeof c === "number") return c >= 0 && c < 19 ? c : undefined;
    const m = /^#([0-9a-f]{6})(ff)?$/i.exec(c || "");
    if (!m) return undefined;
    const hex = parseInt(m[1], 16);
    if (!colorIds.has(hex)) {
        const id = 20 + colorIds.size;
        (ColorsHexCode as any)[id] = hex;
        colorIds.set(hex, id);
    }
    return colorIds.get(hex);
}

function convertBarrels(list: any[], tank: any, depth: number, parts: any[] = (tank.bodyShapes || []).filter((s: any) => s.collidable)) {
    const made: any[][] = [], barrels: any[] = [], onDeath: any[] = [];
    list.forEach((b: any, i: number) => {
        if (b.mountTurret != null) return;
        const parent = b.mount != null ? list[b.mount] : null;
        if (parent && b.bulletType === "none" && parent.bulletType === "trap") {
            (made[b.mount] || []).forEach(d => d.addon = "trapLauncher");
            return;
        }
        const angle = b.angle || 0, flags = b.flags || {}, pr = tank.projectiles?.[b.projectile];
        let distance = b.startDistance || 0, offset = b.offset || 0;
        const move = (x: number, y: number) => {
            distance += x * Math.cos(angle) + y * Math.sin(angle);
            offset += -x * Math.sin(angle) + y * Math.cos(angle);
        };
        if (parent) {
            const a = parent.angle || 0, c = (parent.startDistance || 0) + (parent.distance ?? 95) / 2, o = parent.offset || 0;
            move(Math.cos(a) * c - Math.sin(a) * o, Math.sin(a) * c + Math.cos(a) * o);
        }
        const part = b.mountPart != null ? parts[b.mountPart] : null;
        if (part) move(part.xOffset || 0, part.yOffset || 0);

        const h = b.heightMultiplier ?? 1, m = b.muzzleScale ?? 1, width = 42 * h * (m < 1 ? m : 1);
        let type: string = b.bulletType || "bullet";
        if (flags.holdsRaised) type = "necrodrone";
        else if (type === "drone" && pr?.sides === 0 && pr.barrels?.length === 1) type = "minion";
        else if (type === "drone" && b.lifetime != null && pr?.drone?.idle) type = "swarm";
        const drone = DRONES.includes(type);

        let custom: any;
        if (depth < 3 && ["bullet", "drone", "trap"].includes(type) && (pr?.barrels || pr?.turrets || pr?.spin || pr?.burst || pr?.parts)) {
            const sub = convertBarrels(pr.barrels || [], tank, depth + 1, (pr.parts || []).filter((s: any) => s.collidable));
            const bodies = (pr.parts || []).map((s: any) => ({ sides: s.sides < 3 ? 1 : s.sides, size: s.size ?? 50, x: s.xOffset || 0, y: s.yOffset || 0, color: color(s.color) }));
            custom = { parts: bodies, base: type, burst: pr.burst, spin: pr.spin || 0, barrels: sub.barrels, onDeath: sub.onDeath, turrets: convertTurrets(pr, pr.barrels || [], tank, depth + 1) };
        }
        const speed = b.speedMultiplier ?? 1;
        const def: any = {
            angle, offset, distance, size: b.distance ?? 95, width, delay: b.delay || 0, reload: b.reloadMultiplier ?? 1,
            recoil: type === "none" ? 0 : b.recoilMultiplier ?? 1, isTrapezoid: m !== 1, trapezoidDirection: m < 1 ? Math.PI : 0,
            addon: null, order: b.order || 0, above: !!b.aboveBody, color: color(b.color), forceFire: !drone && !!flags.forceFire, burstOnly: !!flags.firesOnDeath, onSecondary: !!flags.firesOnSecondary,
            bullet: {
                type, custom,
                sizeRatio: (b.bulletSizeMultiplier ?? 1) * h * 42 / width * (type === "trap" ? 0.8 : 1),
                health: b.penetrationMultiplier ?? 1, damage: b.damageMultiplier ?? 1,
                speed: Array.isArray(speed) ? (speed[0] + speed[1]) / 2 : speed,
                scatterRate: b.spreadMultiplier ?? 1,
                lifeLength: b.lifetime ?? (type === "trap" ? 8 : drone && type !== "swarm" ? -1 : 1),
                absorbtionFactor: b.knockbackMultiplier ?? 1,
                sides: pr?.sides > 0 ? pr.sides : pr?.sides === 0 ? 1 : undefined, color: color(pr?.color)
            }
        };
        if (drone) {
            def.droneCount = type === "necrodrone" ? 0 : b.numDrones ?? (type === "swarm" ? 4294967295 : 6);
            def.canControlDrones = b.droneControllable !== false && pr?.drone?.controllable !== false;
        }
        const copies = drone || type === "none" ? 1 : b.numBullets || 1;
        made[i] = Array.from({ length: copies }, () => ({ ...def }));
        (flags.firesOnDeath ? onDeath : barrels).push(...made[i]);
    });
    barrels.sort((a, b) => a.order - b.order);
    return { barrels, onDeath };
}

function convertTurrets(owner: any, list: any[], tank: any, depth: number): any[] {
    return (owner.turrets || []).map((t: any, i: number) => ({
        x: t.xOffset || 0, y: t.yOffset || 0, angle: t.angle || 0, size: t.baseSize ?? 25,
        above: t.aboveBody !== false, order: t.order || 0,
        barrels: convertBarrels(list.filter(b => b.mountTurret === i).map(b => ({ ...b, mountTurret: undefined, mount: undefined })), tank, depth).barrels
    }));
}

export function convertTank(t: any, id: number) {
    const shapes = t.bodyShapes || [], parts = shapes.filter((s: any) => s.collidable);
    const body = t.body || {}, inv = t.invisibility || {};
    const { barrels } = convertBarrels(t.barrels || [], t, 0);
    const def: any = {
        id, name: String(t.name).trim(), upgradeMessage: t.helpText || "", levelRequirement: t.minLevel || 0, upgrades: [],
        flags: { invisibility: inv.enabled === true, zoomAbility: !!t.scopeDistance, canClaimSquares: !!t.raises || barrels.some(b => b.bullet.type === "necrodrone"), devOnly: false },
        visibilityRateShooting: inv.lossOnAttack ?? 0.23, visibilityRateMoving: inv.lossOnMovement ?? 0.08, invisibilityRate: inv.gain ?? 0.03,
        fieldFactor: t.zoomMultiplier ?? 1, absorbtionFactor: t.knockbackMultiplier ?? 1, speed: t.speedMultiplier ?? 1, maxHealth: t.baseHealth ?? 50,
        preAddon: null, postAddon: null, sides: body.sides || 1, borderWidth: 15, barrels,
        stats: STATS.map((name, i) => ({ name: t.statNames?.[i] ?? name, max: t.statsMaxLevel?.[i] ?? 7 })),
        modern: {
            turrets: convertTurrets(t, t.barrels || [], t, 0),
            shapes: shapes.map((s: any) => {
                const mount = s.mountPart != null ? parts[s.mountPart] : null;
                return {
                    sides: s.sides < 3 ? 1 : s.sides, size: s.size ?? 50,
                    x: (s.xOffset || 0) + (mount?.xOffset || 0), y: (s.yOffset || 0) + (mount?.yOffset || 0),
                    angle: s.angle || 0, spin: s.spinSpeed || 0, color: color(s.color) ?? (s.color == null ? 0 : null),
                    star: !!s.star, fixed: !!s.fixedRotation, above: !!s.aboveBody, order: s.order || 0, solid: !!(s.collidable || s.aura),
                    health: s.collidable ? s.health : undefined, regen: s.regen, damage: s.damage, knockback: s.knockback, aura: s.aura
                };
            })
        }
    };
    if (color(body.color) !== undefined) def.bodyColor = color(body.color);
    if (t.baseBodyDamage != null) def.bodyDamage = t.baseBodyDamage - 5;
    if (body.size && body.size !== 50) def.baseSizeOverride = body.size;
    return def;
}

/** Converts pasted modern pack tanks (no "stats" field) and links their upgrades. The array index is the tank id. */
export function loadModern(raw: any[]): any[] {
    const modern = (t: any) => !!t && !t.stats;
    const ids = new Map<number, number>();
    raw.forEach((t, i) => { if (modern(t)) ids.set(t.id, i); });
    const defs = raw.map((t, i) => modern(t) ? convertTank(t, i) : t);
    // 0-55 are the stock tanks shared with the pack's numbering
    const resolve = (ref: number) => ids.get(ref) ?? (ref <= 55 && defs[ref] ? ref : undefined);
    const link = (from?: number, to?: number) => {
        if (from !== undefined && to !== undefined && !defs[from].upgrades.includes(to)) defs[from].upgrades.push(to);
    };
    raw.forEach((t, i) => {
        if (!modern(t)) return;
        for (const ref of t.advancesInto || []) link(i, resolve(ref));
        for (const ref of t.upgradesFrom || []) link(resolve(ref), i);
    });
    return defs;
}
