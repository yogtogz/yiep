import { Color } from "./Enums";
import { color, convertTank } from "./ModernPack";
import PackContent from "./PackContent.json";

const SHRINK = Math.pow(1.01, -74); // tank sizes grow with level; boss tanks are sized for level 75

/** Adds the Spawners, PermBuilder and Bosses trees to the developer tanks. */
export function addExtraTanks(dev: any[], tanks: any[]) {
    const developer = dev[0];
    const add = (name: string, fields: any = {}): number => {
        const id = -(dev.length + 1);
        dev.push({
            name, blink: true, upgradeMessage: "", upgrades: [],
            flags: { invisibility: false, zoomAbility: false, canClaimSquares: false, devOnly: true },
            visibilityRateShooting: 0.23, visibilityRateMoving: 0.08, invisibilityRate: 0.03,
            fieldFactor: 0.75, absorbtionFactor: 1, speed: 1.2, maxHealth: 50,
            preAddon: null, postAddon: null, sides: 1, borderWidth: 15, barrels: [],
            stats: developer.stats, ...fields, id
        });
        return id;
    };
    const barrel = (size: number, width: number, bullet: any, extra: any = {}) => ({
        angle: 0, offset: 0, size, width, delay: 0, reload: 1, recoil: 0, isTrapezoid: false, trapezoidDirection: 0, addon: null,
        ...extra,
        bullet: { type: "bullet", sizeRatio: 1, health: 1, damage: 1, speed: 1, scatterRate: 1, lifeLength: 1, absorbtionFactor: 1, ...bullet }
    });
    const spawner = (name: string, spawn: string, reload: number) =>
        add(name + " Spawner", { barrels: [barrel(95, 50, { type: "spawn", spawn }, { reload, isTrapezoid: true })] });

    const key = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
    const shapeNames = ["Square", "Triangle", "Pentagon", "Alpha Pentagon", "Hexagon"];
    const shapes = shapeNames.map(n => spawner(n, key(n), 0.2));
    for (const s of (PackContent as any).shapes) {
        if (!shapeNames.some(n => key(n) === key(s.name))) shapes.push(spawner(s.name, key(s.name), 0.2));
    }
    const builtIn = ["Guardian", "Summoner", "Fallen Overlord", "Fallen Booster", "Defender", "Fallen AC", "Fallen Spike", "Fallen Mega Trapper"];
    const packNames = (PackContent as any).bosses.map((b: any) => b.name);
    const bossSpawners = [...builtIn, ...packNames].map(n => spawner(n, key(n), 0.5));

    // Playable bosses
    const boss = (name: string, color: Color, barrels: any[], extra: any = {}) =>
        add(name + " Boss", { bossColor: color, barrels, maxHealth: 3000, fieldFactor: 0.8, speed: 0.8, baseSizeOverride: 50, ...extra });
    const tuned = (tankId: number, bullet: any, extra: any = {}) =>
        tanks[tankId].barrels.map((b: any) => ({ ...b, ...extra, bullet: { ...b.bullet, ...bullet } }));
    const ring = (count: number, make: any, turn = 0) =>
        Array.from({ length: count }, (_, i) => ({ ...make, angle: Math.PI * 2 * (i / count + turn) }));
    const drone = (size: number, droneCount: number, lifeLength: number, sizeRatio: number) =>
        barrel(size * SHRINK, 71.4 * SHRINK, { type: "drone", sizeRatio, health: 12.5, damage: 0.56, speed: 1.7, lifeLength },
            { angle: Math.PI, reload: 0.36, isTrapezoid: true, droneCount, canControlDrones: true });
    const find = (name: string) => tanks.findIndex(t => t?.name === name);

    const bosses = [
        boss("Guardian", Color.EnemyCrasher, [drone(100, 24, 1.5, 21 / 35.7)], { sides: 3, baseSizeOverride: 135 * Math.SQRT1_2 * SHRINK }),
        boss("Summoner", Color.EnemySquare, ring(4, drone(135, 7, -1, 55 * Math.SQRT1_2 / 35.7)).map(b => ({ ...b, bullet: { ...b.bullet, sides: 4, color: Color.NecromancerSquare } })),
            { sides: 4, baseSizeOverride: 150 * Math.SQRT1_2 * SHRINK }),
        boss("Fallen Overlord", Color.Fallen, tuned(find("Overlord"), { sizeRatio: 0.5, speed: 1.7, damage: 0.56, health: 12.5 }, { droneCount: 7, reload: 0.36 })),
        boss("Fallen Booster", Color.Fallen, tuned(find("Booster"), { speed: 1.7, health: 6.25 })),
        boss("Defender", Color.EnemyTriangle,
            ring(3, barrel(120 * SHRINK, 71.4 * SHRINK, { type: "trap", sizeRatio: 0.8, health: 12.5, damage: 4, speed: 5, lifeLength: 8 }, { reload: 5, forceFire: true, addon: "trapLauncher" }), 1 / 6),
            {
                sides: 3, baseSizeOverride: 150 * Math.SQRT1_2 * SHRINK,
                modern: { shapes: [], turrets: [0, 1, 2].map(i => ({ x: Math.cos(i * 2 * Math.PI / 3) * 60 * SHRINK, y: Math.sin(i * 2 * Math.PI / 3) * 60 * SHRINK, angle: i * 2 * Math.PI / 3, size: 25, above: true, order: 1, barrels: [] })) }
            }),
        boss("Fallen AC", Color.Fallen, tanks[find("Arena Closer")].barrels, { speed: 2 }),
        boss("Fallen Spike", Color.Fallen, [], { postAddon: "spike", speed: 1.8 }),
        boss("Fallen Mega Trapper", Color.Fallen, tuned(find("Mega Trapper"), { speed: 1.7, damage: 20, health: 20 }, { reload: 4 }))
    ];
    for (const b of (PackContent as any).bosses) {
        const d = convertTank(b.tankDef, 0), f = b.scale ?? 1;
        const grow = (o: any) => ({ ...o, x: o.x * f, y: o.y * f });
        bosses.push(boss(b.name, b.neutralTeam ? Color.Neutral : Color.Fallen,
            d.barrels.map((x: any) => ({ ...x, size: x.size * f, width: x.width * f, offset: x.offset * f, distance: (x.distance ?? 0) * f })),
            { sides: d.sides, baseSizeOverride: 50 * f, maxHealth: b.maxHealth ?? 3000, modern: { shapes: d.modern.shapes.map(grow), turrets: d.modern.turrets.map(grow) } }));
    }

    const builder = dev.find(t => t.name === "Builder");
    const permBuilder = add("PermBuilder", {
        ...builder, name: "PermBuilder", blink: true,
        barrels: builder.barrels.map((b: any) => ({ ...b, bullet: { ...b.bullet, type: "permwall" } }))
    });
    const wallDelete = spawner("Wall Delete", "walldelete", 0.3);
    const shapeSpawner = add("Shape Spawner", { upgrades: shapes });
    const bossSpawner = add("Boss Spawner", { upgrades: bossSpawners });
    const spawnersCategory = add("Spawners", { upgrades: [shapeSpawner, bossSpawner] });
    const bossesCategory = add("Bosses", { upgrades: bosses });
    // Experimental: toys for developers
    const special = (name: string, fields: any) => add(name, { modern: { shapes: [], turrets: [] }, maxHealth: 500, ...fields });
    const part = (fields: any) => ({ sides: 1, size: 50, x: 0, y: 0, angle: 0, spin: 0, color: Color.Box, opacity: 1, order: 0, ...fields });
    const aura = (size: number, kind: string, amount: number, every: number) => part({ size, opacity: 0.2, color: Color.Border, aura: { kind, amount, every, hitsShots: true } });
    const spread = (count: number, make: any) => Array.from({ length: count }, (_, i) => ({ ...make, angle: (Math.PI * 2 * i) / count, delay: i / count }));
    const blast = spread(20, barrel(70, 30, { speed: 1.2, damage: 6, lifeLength: 0.6 }, { burstOnly: true }));
    const toys = [
        spawner("Neural Network Player", "neural", 4),
        special("Kick Hammer", {
            kickHammer: true, blink: false, speed: 1.4, barrels: [barrel(150, 18, { type: "none" })],
            modern: { turrets: [], shapes: [part({ sides: 4, size: 55, x: 165, color: Color.EnemyTank, collidable: true, damage: 60, knockback: 1, order: 1 })] }
        }),
        special("Black Hole", { bodyColor: Color.Border, modern: { turrets: [], shapes: [aura(650, "pull", 5, 0.04), aura(170, "damage", 20, 0.2)] } }),
        special("Nuke", {
            barrels: [barrel(105, 70, { sizeRatio: 1.4, health: 40, damage: 15, speed: 0.7, lifeLength: 1.2, custom: { base: "bullet", spin: 0.1, barrels: [], onDeath: blast, turrets: [], burst: { onExpire: true, onDestroyed: true, onSecondary: true } } }, { reload: 12, recoil: 5 })]
        }),
        special("Bullet Hell", { barrels: spread(24, barrel(85, 18, { damage: 0.6, speed: 0.8 }, { reload: 0.6 })) }),
        special("Blink", { blink: true, speed: 1.6, barrels: [barrel(95, 42, { damage: 3, speed: 1.6 }, { reload: 0.5 })] })
    ];
    const experimental = add("Experimental", { upgrades: toys });

    const wallsCategory = add("Walls", { upgrades: [builder.id, permBuilder, wallDelete] });

    // Tanks that look and sit like shapes, for the ID tank changer ("admin_set_tank_id 12 square")
    const SQ = Math.SQRT1_2;
    const disguise = (name: string, sides: number, size: number, bodyColor: number, maxHealth: number) =>
        add(name + " Shape", { sides, baseSizeOverride: size, bodyColor, maxHealth, speed: 0.15, barrels: [], absorbtionFactor: 0.3, fieldFactor: 1 });
    const disguises = [
        disguise("Square", 4, 55 * SQ, Color.EnemySquare, 10), disguise("Triangle", 3, 55 * SQ, Color.EnemyTriangle, 30),
        disguise("Pentagon", 5, 75 * SQ, Color.EnemyPentagon, 100), disguise("Alpha Pentagon", 5, 150 * SQ, Color.EnemyPentagon, 3000),
        disguise("Hexagon", 6, 100 * SQ, Color.EnemyHexagon, 300), disguise("Crasher", 3, 35 * SQ, Color.EnemyCrasher, 10)
    ];
    for (const s of (PackContent as any).shapes) if (!/^(square|triangle|pentagon|alphapentagon|hexagon|crasher)$/.test(key(s.name))) disguises.push(disguise(s.name, s.sides < 3 ? 1 : s.sides, s.size * SQ, color(s.color) ?? Color.EnemyCrasher, s.maxHealth));
    const shapeTanks = add("Shape Tanks", { upgrades: disguises });

    // Every tank leads back to its own category or the Developer tank, and every category can teleport
    const back = (category: number, leaves: number[]) => { for (const id of leaves) dev[~id].upgrades = [category, developer.id]; };
    back(shapeSpawner, shapes); back(bossSpawner, bossSpawners); back(spawnersCategory, [shapeSpawner, bossSpawner]); back(bossesCategory, bosses);
    back(experimental, toys); back(wallsCategory, [builder.id, permBuilder, wallDelete]); back(shapeTanks, disguises);
    for (const category of [spawnersCategory, bossesCategory, experimental, wallsCategory, shapeTanks]) back(developer.id, [category]);
    developer.upgrades = developer.upgrades.filter((id: number) => id !== builder.id);
    developer.upgrades.push(spawnersCategory, wallsCategory, bossesCategory, experimental, shapeTanks);
    // Hidden tank worn while picking a starter
    add("Choosing", { speed: 0, flags: { invisibility: true, zoomAbility: false, canClaimSquares: false, devOnly: true }, visibilityRateShooting: 0, visibilityRateMoving: 0, invisibilityRate: 1, fieldFactor: 1 });

    // Developer upgrades are never level locked
    for (const t of dev) {
        t.levelRequirement = 0;
        t.upgradeMessage ??= "";
    }
}
