import { neural } from "./Neural";
import { registry, SpawnFn } from "../Const/Registry";
import { Color } from "../Const/Enums";
import { color, convertTank } from "../Const/ModernPack";
import PackContent from "../Const/PackContent.json";
import { attachModern } from "../Entity/Tank/Modern";
import AbstractShape from "../Entity/Shape/AbstractShape";
import Square from "../Entity/Shape/Square";
import Triangle from "../Entity/Shape/Triangle";
import Pentagon from "../Entity/Shape/Pentagon";
import Hexagon from "../Entity/Shape/Hexagon";
import Crasher from "../Entity/Shape/Crasher";
import AbstractBoss from "../Entity/Boss/AbstractBoss";
import Guardian from "../Entity/Boss/Guardian";
import Summoner from "../Entity/Boss/Summoner";
import FallenOverlord from "../Entity/Boss/FallenOverlord";
import FallenBooster from "../Entity/Boss/FallenBooster";
import Defender from "../Entity/Boss/Defender";
import FallenAC from "../Entity/Misc/Boss/FallenAC";
import FallenSpike from "../Entity/Misc/Boss/FallenSpike";
import FallenMegaTrapper from "../Entity/Misc/Boss/FallenMegaTrapper";

// Classes are only touched inside functions, so import order does not matter.
function register(name: string, make: (game: any) => any, isShape = false): SpawnFn {
    const spawn: SpawnFn = (game, x, y) => {
        const entity = make(game);
        entity.positionData.values.x = x;
        entity.positionData.values.y = y;
        if (isShape) entity.relationsData.values.owner = entity.relationsData.values.team = game.arena;
        return entity;
    };
    registry.spawners.set(name, spawn);
    return spawn;
}

registry.spawners.set("neural", game => neural.start(game));
registry.spawners.set("walldelete", (game, x, y) => {
    for (const wall of game.arena.walls) {
        if (wall.hash !== 0 && Math.abs(wall.positionData.values.x - x) < wall.physicsData.values.size / 2 + 120 && Math.abs(wall.positionData.values.y - y) < wall.physicsData.values.width / 2 + 120) wall.delete();
    }
    game.arena.walls = game.arena.walls.filter((wall: any) => wall.hash !== 0);
});
register("square", g => new Square(g), true);
register("triangle", g => new Triangle(g), true);
register("pentagon", g => new Pentagon(g), true);
register("alphapentagon", g => new Pentagon(g, true), true);
register("hexagon", g => new Hexagon(g), true);
register("crasher", g => new Crasher(g), true);

registry.autoBosses.push(
    register("guardian", g => new Guardian(g)),
    register("summoner", g => new Summoner(g)),
    register("fallenoverlord", g => new FallenOverlord(g)),
    register("fallenbooster", g => new FallenBooster(g)),
    register("defender", g => new Defender(g))
);
register("fallenac", g => new FallenAC(g));
register("fallenspike", g => new FallenSpike(g));
register("fallenmegatrapper", g => new FallenMegaTrapper(g));

const key = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

let PackShape: any;
for (const s of (PackContent as any).shapes) {
    const shapeColor = color(s.color) ?? Color.EnemyCrasher;
    const make = (game: any) => {
        PackShape ??= class extends AbstractShape {
            public constructor(game: any, s: any, shapeColor: number) {
                super(game);
                this.nameData.values.name = s.name;
                this.healthData.values.health = this.healthData.values.maxHealth = s.maxHealth;
                this.physicsData.values.size = s.size * Math.SQRT1_2;
                this.physicsData.values.sides = s.sides;
                this.styleData.values.color = shapeColor;
                this.physicsData.values.absorbtionFactor = s.knockbackMultiplier ?? 0.1;
                this.physicsData.values.pushFactor = s.knockbackOnTouch ?? 10;
                this.damagePerTick = s.damageOnTouch ?? 4;
                this.scoreReward = s.xpBounty;
            }
        };
        return new PackShape(game, s, shapeColor);
    };
    const name = registry.spawners.has(key(s.name)) ? "pack" + key(s.name) : key(s.name);
    registry.packShapes.push({ spawn: register(name, make, true), chance: s.spawn?.densityMultiplier ?? 0.001, radiusMin: s.spawn?.radiusMin ?? 0 });
}

let PackBoss: any;
// The pack also lists copies of the built-in bosses; the built-in ones are used
const BUILT_IN = ["guardian", "summoner", "defender", "fallenbooster", "fallenoverlord", "fallenac", "fallenspike", "fallenmegatrapper"];
for (const boss of (PackContent as any).bosses) {
    if (BUILT_IN.includes(key(boss.name))) continue;
    const definition = convertTank(boss.tankDef, -1);
    const make = (game: any) => {
        PackBoss ??= class extends AbstractBoss {
            public movementSpeed = 1;
            public constructor(game: any, boss: any, definition: any) {
                super(game);
                this.nameData.values.name = boss.name;
                this.relationsData.values.team = game.arena;
                this.styleData.values.color = definition.bodyColor ?? (boss.neutralTeam ? Color.Neutral : Color.Fallen);
                this.reloadTime = 15 * Math.pow(0.914, boss.statLevels?.[1] ?? 7);
                this.healthData.values.health = this.healthData.values.maxHealth = boss.maxHealth ?? 3000;
                this.scoreReward = boss.xpBounty ?? 30000;
                this.damagePerTick = boss.damageOnTouch ?? 10;
                this.physicsData.values.sides = definition.sides;
                attachModern(this, definition.modern, definition.barrels);
                this.scale(Math.pow(1.01, 74) * (boss.scale ?? 1));
            }
            public tick(tick: number) {
                super.tick(tick);
                if (this.ai.state === 0) this.positionData.angle += this.ai.passiveRotation;
                else this.positionData.angle = Math.atan2(this.inputs.mouse.y - this.positionData.values.y, this.inputs.mouse.x - this.positionData.values.x);
            }
        };
        return new PackBoss(game, boss, definition);
    };
    registry.autoBosses.push(register(key(boss.name), make));
}
