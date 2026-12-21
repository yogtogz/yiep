import DevTankDefinitions from "./DevTankDefinitions";
import TankDefinitions from "./TankDefinitions";
import { registry } from "./Registry";
import Client from "../Client"
import { AccessLevel, maxPlayerLevel } from "../config";

import ObjectEntity from "../Entity/Object";
import LivingEntity from "../Entity/Live";

import AbstractBoss from "../Entity/Boss/AbstractBoss";
import Defender from "../Entity/Boss/Defender";
import FallenBooster from "../Entity/Boss/FallenBooster";
import FallenOverlord from "../Entity/Boss/FallenOverlord";
import Guardian from "../Entity/Boss/Guardian";
import Summoner from "../Entity/Boss/Summoner";

import ArenaCloser from "../Entity/Misc/ArenaCloser";
import FallenAC from "../Entity/Misc/Boss/FallenAC";
import FallenSpike from "../Entity/Misc/Boss/FallenSpike";
import FallenMegaTrapper from "../Entity/Misc/Boss/FallenMegaTrapper";

import Mothership from "../Entity/Misc/Mothership";
import Dominator from "../Entity/Misc/Dominator";

import AbstractShape from "../Entity/Shape/AbstractShape";
import Crasher from "../Entity/Shape/Crasher";
import Pentagon from "../Entity/Shape/Pentagon";
import Square from "../Entity/Shape/Square";
import Triangle from "../Entity/Shape/Triangle";

import AutoTurret from "../Entity/Tank/AutoTurret";
import Bullet from "../Entity/Tank/Projectile/Bullet";
import TankBody from "../Entity/Tank/TankBody";

import { TeamEntity } from "../Entity/Misc/TeamEntity";
import { AIState } from "../Entity/AI";
import { Entity, EntityStateFlags } from "../Native/Entity";
import { saveToVLog } from "../util";
import { ClientBound, Stat, StatCount, PhysicsFlags, StyleFlags, Tank } from "./Enums";
import { getTankByName } from "./TankDefinitions";
import { sendAchievements, getAchievementByName } from "./Achievements";

const RELATIVE_POS_REGEX = new RegExp(/~(-?\d+)?/);

export const enum CommandID {
    gameSetTank = "game_set_tank",
    gameSetLevel = "game_set_level",
    gameSetScore = "game_set_score",
    gameSetStat = "game_set_stat",
    gameSetStatMax = "game_set_stat_max",
    gameAddUpgradePoints = "game_add_upgrade_points",
    gameTeleport = "game_teleport",
    gameClaim = "game_claim",
    gameGodmode = "game_godmode",
    gameAnnounce = "game_announce",
    gameGoldenName = "game_golden_name",
    gameNeutral = "game_neutral",
    gameAchievement = "game_achievement",
    adminSummon = "admin_summon",
    gameSpawn = "game_spawn",
    gameAddScore = "game_add_score",
    adminSetScoreId = "admin_set_score_id",
    adminSetTeam = "admin_set_team",
    arenaSize = "arena_size",
    arenaShapes = "arena_shapes",
    arenaBosses = "arena_bosses",
    arenaBots = "arena_bots",
    gameGetId = "game_get_id",
    adminSetTankId = "admin_set_tank_id",
    adminSetTankAll = "admin_set_tank_all",
    adminKillAll = "admin_kill_all",
    adminKillEntity = "admin_kill_entity",
    adminCloseArena = "admin_close_arena"
}

export interface CommandDefinition {
    id: CommandID,
    usage?: string,
    description?: string,
    permissionLevel: AccessLevel,
    isCheat: boolean
}

export interface CommandCallback {
    (client: Client, ...args: string[]): string | void 
}

export const commandDefinitions = {
    game_set_tank: {
        id: CommandID.gameSetTank,
        usage: "[tank]",
        description: "Changes your tank to the given class",
        permissionLevel: AccessLevel.BetaAccess,
        isCheat: true
    },
    game_set_level: {
        id: CommandID.gameSetLevel,
        usage: "[level]",
        description: "Changes your level to the given integer",
        permissionLevel: AccessLevel.BetaAccess,
        isCheat: true
    },
    game_set_score: {
        id: CommandID.gameSetScore,
        usage: "[score]",
        description: "Changes your score to the given integer",
        permissionLevel: AccessLevel.BetaAccess,
        isCheat: true
    },
    game_set_stat: {
        id: CommandID.gameSetStat,
        usage: "[stat num] [points]",
        description: "Set the value of the given attribute. Values can be greater than the maximum capacity. [stat num] is equivalent to the number that appears in the UI",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: true
    },
    game_set_stat_max: {
        id: CommandID.gameSetStatMax,
        usage: "[stat num] [max]",
        description: "Sets the max value of the given attribute. [stat num] is equivalent to the number that appears in the UI",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: true
    },
    game_add_upgrade_points: {
        id: CommandID.gameAddUpgradePoints,
        usage: "[points]",
        description: "Adds upgrade points",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: true
    },
    game_teleport: {
        id: CommandID.gameTeleport,
        usage: "[x] [y]",
        description: "Teleports you to the given position",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: true
    },
    game_claim: {
        id: CommandID.gameClaim,
        usage: "[entityName]",
        description: "Attempts claiming an entity of the given type",
        permissionLevel: AccessLevel.BetaAccess,
        isCheat: false
    },
    game_godmode: {
        id: CommandID.gameGodmode,
        usage: "[?value]",
        description: "Toggles godmode.",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: true
    },
    game_announce: {
        id: CommandID.gameAnnounce,
        usage: "[message] [?color] [?time] [?id]",
        description: "Announce a message to the current game server. Example usage: 'Hello World' 0xFF0000 3000 msgId",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: false
    },
    game_golden_name: {
        id: CommandID.gameGoldenName,
        description: "Toggles the golden nickname color that appears upon using cheats",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: false
    },
    game_neutral: {
        id: CommandID.gameNeutral,
        description: "Sets your tank's team to the neutral team",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: false
    },
    game_achievement: {
        id: CommandID.gameAchievement,
        usage: "[achievementName]",
        description: "Increments the given achievement. Example usage: game_achievement \"Shiny!\"",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: false
    },
    game_get_id: { id: CommandID.gameGetId, usage: "", description: "Shows the ID of the tank or entity nearest your mouse", permissionLevel: AccessLevel.BetaAccess, isCheat: true },
    admin_set_tank_id: { id: CommandID.adminSetTankId, usage: "[id] [tank]", description: "Changes the tank of the entity with that ID", permissionLevel: AccessLevel.FullAccess, isCheat: true },
    admin_set_tank_all: { id: CommandID.adminSetTankAll, usage: "[tank]", description: "Changes every player's and bot's tank", permissionLevel: AccessLevel.FullAccess, isCheat: true },
    admin_set_score_id: { id: CommandID.adminSetScoreId, usage: "[id] [score]", description: "Sets the score (xp) of the entity with that ID", permissionLevel: AccessLevel.FullAccess, isCheat: true },
    admin_set_team: { id: CommandID.adminSetTeam, usage: "[team] [?id]", description: "Moves you (or the tank with that ID) to a team: blue, red, green, purple or neutral", permissionLevel: AccessLevel.FullAccess, isCheat: true },
    arena_size: { id: CommandID.arenaSize, usage: "[size|auto]", description: "Sets the map size", permissionLevel: AccessLevel.FullAccess, isCheat: true },
    arena_shapes: { id: CommandID.arenaShapes, usage: "[count|auto]", description: "Sets how many shapes the map keeps", permissionLevel: AccessLevel.FullAccess, isCheat: true },
    arena_bosses: { id: CommandID.arenaBosses, usage: "[on|off|minutes|auto]", description: "Turns boss spawning on or off, or sets the minutes between bosses", permissionLevel: AccessLevel.FullAccess, isCheat: true },
    arena_bots: { id: CommandID.arenaBots, usage: "[count|auto]", description: "Sets how many bots the map keeps", permissionLevel: AccessLevel.FullAccess, isCheat: true },
    game_add_score: { id: CommandID.gameAddScore, usage: "[score]", description: "Adds to your score", permissionLevel: AccessLevel.BetaAccess, isCheat: true },
    game_spawn: {
        id: CommandID.gameSpawn,
        usage: "[name] [?count]",
        description: "Spawns shapes or bosses near you. Run it with no name to list them",
        permissionLevel: AccessLevel.BetaAccess,
        isCheat: true
    },
    admin_summon: {
        id: CommandID.adminSummon,
        usage: "[entityName] [?count] [?x] [?y]",
        description: "Spawns entities at the given coordinates",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: false
    },
    admin_kill_all: {
        id: CommandID.adminKillAll,
        description: "Kills all living entities in the arena",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: false
    },
    admin_kill_entity: {
        id: CommandID.adminKillEntity,
        usage: "[entityName]",
        description: "Kills all entities of the given type (might include self)",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: false
    },
    admin_close_arena: {
        id: CommandID.adminCloseArena,
        description: "Closes the current arena",
        permissionLevel: AccessLevel.FullAccess,
        isCheat: false
    }
} as Record<CommandID, CommandDefinition>

export const commandCallbacks = {
    game_set_tank: (client: Client, tankNameArg: string) => {
        const tankDef = getTankByName(tankNameArg);
        const player = client.camera?.cameraData.player;
        if (!tankDef || !Entity.exists(player) || !TankBody.isTank(player)) return;
        if (tankDef.flags.devOnly && client.accessLevel !== AccessLevel.FullAccess) return;
        player.setTank(tankDef.id);
    },
    game_set_level: (client: Client, levelArg: string) => {
        const level = parseInt(levelArg);
        const player = client.camera?.cameraData.player;
        if (!isFinite(level) || !Entity.exists(player) || !TankBody.isTank(player)) return;
        const finalLevel = client.accessLevel == AccessLevel.FullAccess ? level : Math.min(maxPlayerLevel, level);
        client.camera?.setLevel(finalLevel);
    },
    game_set_score: (client: Client, scoreArg: string) => {
        const score = parseInt(scoreArg);
        const camera = client.camera;
        const cameraData = camera?.cameraData;
        const player = cameraData?.player;
        if (!isFinite(score) || score > Number.MAX_SAFE_INTEGER || score < Number.MIN_SAFE_INTEGER || !Entity.exists(player) || !TankBody.isTank(player) || !camera) return;
        camera.setScore(score);
    },
    game_set_stat_max: (client: Client, statIdArg: string, statMaxArg: string) => {
        const statId = StatCount - parseInt(statIdArg);
        const statMax = parseInt(statMaxArg);
        const camera = client.camera?.cameraData;
        const player = client.camera?.cameraData.player;
        if (statId < 0 || statId >= StatCount || !isFinite(statId) || !isFinite(statMax) || !Entity.exists(player) || !TankBody.isTank(player) || !camera) return;
        const clampedStatMax = Math.max(statMax, 0);
        camera.statLimits[statId as Stat] = clampedStatMax;
        camera.statLevels[statId as Stat] = Math.min(camera.statLevels[statId as Stat], clampedStatMax);
    },
    game_set_stat: (client: Client, statIdArg: string, statPointsArg: string) => {
        const statId = StatCount - parseInt(statIdArg);
        const statPoints = parseInt(statPointsArg);
        const camera = client.camera;
        const cameraData = camera?.cameraData;
        const player = camera?.cameraData.player;
        if (statId < 0 || statId >= StatCount || !isFinite(statId) || !isFinite(statPoints) || !Entity.exists(player) || !TankBody.isTank(player) || !camera) return;
        camera.setStat(statId as Stat, statPoints);
    },
    game_add_upgrade_points: (client: Client, pointsArg: string) => {
        const points = parseInt(pointsArg);
        const camera = client.camera;
        const cameraData = camera?.cameraData;
        const player = cameraData?.player;
        if (!isFinite(points) || points > Number.MAX_SAFE_INTEGER || points < Number.MIN_SAFE_INTEGER || !Entity.exists(player) || !TankBody.isTank(player) || !camera || !cameraData) return;
        cameraData.statsAvailable += points;
    },
    game_teleport: (client: Client, xArg: string, yArg: string) => {
        const player = client.camera?.cameraData.player;
        if (!Entity.exists(player) || !ObjectEntity.isObject(player)) return;

        if (!xArg || !yArg) return;

        const x = xArg.match(RELATIVE_POS_REGEX) ? player.positionData.x + parseInt(xArg.slice(1) || "0", 10) : parseInt(xArg, 10);
        const y = yArg.match(RELATIVE_POS_REGEX) ? player.positionData.y + parseInt(yArg.slice(1) || "0", 10) : parseInt(yArg, 10);
        
        if (!isFinite(x) || !isFinite(y)) return;

        player.positionData.x = x;
        player.positionData.y = y;
        player.setVelocity(0, 0);
        player.entityState |= EntityStateFlags.needsCreate | EntityStateFlags.needsDelete;
    },
    game_claim: (client: Client, entityArg: string) => {
        const TEntity = new Map([
          ["ArenaCloser", ArenaCloser],
          ["Dominator", Dominator],
          ["Mothership", Mothership],
          ["Shape", AbstractShape],
          ["Boss", AbstractBoss],
          ["AutoTurret", AutoTurret]
        ] as [string, typeof ObjectEntity][]).get(entityArg)

        if (!TEntity || !client.camera?.game.entities.AIs.length) return;

        const AIs = Array.from(client.camera.game.entities.AIs);
        for (let i = 0; i < AIs.length; ++i) {
            if (!(AIs[i].owner instanceof TEntity) || AIs[i].state === AIState.possessed) continue;
            client.possess(AIs[i]);
            return;
        }
    },
    game_godmode: (client: Client, activeArg?: string) => {
        const player = client.camera?.cameraData.player;
        if (!Entity.exists(player) || !TankBody.isTank(player)) return;

        switch (activeArg) {
            case "on":
                player.setInvulnerability(true);
                break;
            case "off":
                player.setInvulnerability(false);
                break;
            default:
                player.setInvulnerability(!player.isInvulnerable);
                break;
        }

        const godmodeState = player.isInvulnerable ? "ON" : "OFF";
        return `God mode: ${godmodeState}`;
    },
    game_announce: (client: Client, message: string = "", color: string = "0x000000", time: string = "15000", id: string = "") => {
        const game = client.camera?.game
        if (!game) return;

        game.broadcast()
        .u8(ClientBound.Notification)
        .stringNT(message)
        .u32(parseInt(color))
        .float(parseInt(time))
        .stringNT(id).send();
    },
    game_golden_name: (client: Client) => {
        client.setHasCheated(!client.hasCheated());
    },
    game_neutral: (client: Client) => {
        const team = client.camera?.game.arena;
        const player = client.camera?.cameraData.values.player;

        if (!team || !player) return;
        if (!ObjectEntity.isObject(player)) return;
        
        TeamEntity.setTeam(team, player);
    },
    game_achievement: (client: Client, nameArg: string) => {
        const achievement = getAchievementByName(nameArg);
        if (!achievement) return;

        sendAchievements(client, [achievement.hash]);
    },
    game_get_id: (client: Client) => {
        const game = client.camera?.game;
        if (!game) return;
        const { x, y } = client.inputs.mouse;
        let best: any, distance = Infinity;
        for (let id = 0; id <= game.entities.lastId; ++id) {
            const e: any = game.entities.inner[id];
            if (!e || e.hash === 0 || !ObjectEntity.isObject(e) || !LivingEntity.isLive(e) || !(e as any).isPhysical) continue;
            if ((e as any).physicsData.values.flags & (PhysicsFlags.isBase | PhysicsFlags.isSolidWall)) continue; // team bases and walls are not what you point at
            const d = Math.max(0, Math.hypot((e as any).positionData.values.x - x, (e as any).positionData.values.y - y) - (e as any).physicsData.values.size);
            if (d < distance) { distance = d; best = e; }
        }
        return best ? `ID ${best.id}: ${best.nameData?.values.name || best.constructor.name}` : "Nothing found";
    },
    admin_set_tank_id: (client: Client, idArg: string = "", ...words: string[]) => {
        const target: any = client.camera?.game.entities.inner[parseInt(idArg)], tank = findTank(words.join(" "));
        if (!target?.hash || !TankBody.isTank(target)) return "No tank with that ID";
        if (tank === undefined) return "No such tank";
        target.setTank(tank);
    },
    admin_set_tank_all: (client: Client, ...words: string[]) => {
        const game = client.camera?.game, tank = findTank(words.join(" "));
        if (!game || tank === undefined) return "No such tank";
        for (let id = 0; id <= game.entities.lastId; ++id) {
            const e: any = game.entities.inner[id];
            if (e?.hash && TankBody.isTank(e) && e.cameraEntity && e.constructor === TankBody) e.setTank(tank);
        }
    },
    admin_set_score_id: (client: Client, idArg: string = "", scoreArg: string = "") => {
        const target: any = client.camera?.game.entities.inner[parseInt(idArg)], score = parseInt(scoreArg);
        if (!target?.hash || !TankBody.isTank(target) || !isFinite(score) || score < 0) return "Usage: admin_set_score_id [id of a tank] [score]";
        const camera = target.cameraEntity;
        if (camera.setScore) camera.setScore(score); else camera.cameraData.score = score;
    },
    admin_set_team: (client: Client, teamArg: string = "", idArg?: string) => {
        const game = client.camera?.game;
        if (!game) return;
        const target: any = idArg ? game.entities.inner[parseInt(idArg)] : client.camera?.cameraData.player;
        if (!target?.hash || !TankBody.isTank(target)) return "No tank with that ID";
        const want = teamArg.trim().toLowerCase(), teams: any[] = [];
        for (let id = 0; id <= game.entities.lastId; ++id) { const e: any = game.entities.inner[id]; if (e?.hash && TeamEntity.isTeam(e)) teams.push(e); }
        const team = ["neutral", "none", "ffa"].includes(want) ? game.arena : teams.find(t => t.teamName.toLowerCase().includes(want));
        if (!team || !want) return "Teams here: neutral" + teams.map(t => ", " + t.teamName.toLowerCase()).join("");
        TeamEntity.setTeam(team, target);
    },
    arena_size: (client: Client, arg: string = "") => {
        const arena = client.camera?.game.arena, size = parseInt(arg);
        if (!arena) return;
        if (arg === "auto") { delete arena.custom.size; return "Map size is automatic again"; }
        if (!(size >= 500 && size <= 100000)) return "Pick a size from 500 to 100000, or auto";
        arena.custom.size = size;
        arena.updateBounds(size, size);
        return `Map is now ${size} x ${size}`;
    },
    arena_shapes: (client: Client, arg: string = "") => {
        const arena = client.camera?.game.arena, count = parseInt(arg);
        if (!arena) return;
        if (arg === "auto") { delete arena.custom.shapes; return "Shape count is automatic again"; }
        if (!(count >= 0 && count <= 5000)) return "Pick a count from 0 to 5000, or auto";
        arena.custom.shapes = count;
        return `The map now keeps ${count} shapes`;
    },
    arena_bosses: (client: Client, arg: string = "") => {
        const arena = client.camera?.game.arena, minutes = parseFloat(arg);
        if (!arena) return;
        if (arg === "off") { arena.custom.bosses = false; return "Bosses are off"; }
        if (arg === "on") { arena.custom.bosses = true; return "Bosses are on"; }
        if (arg === "auto") { delete arena.custom.bosses; delete arena.custom.bossMinutes; return "Bosses are automatic again"; }
        if (!(minutes >= 0.5 && minutes <= 600)) return "Use on, off, auto, or the minutes between bosses";
        arena.custom.bosses = true; arena.custom.bossMinutes = minutes;
        return `A boss every ${minutes} minutes`;
    },
    arena_bots: (client: Client, arg: string = "") => {
        const arena = client.camera?.game.arena, count = parseInt(arg);
        if (!arena) return;
        if (arg === "auto") { delete arena.custom.bots; return "Bot count is automatic again"; }
        if (!(count >= 0 && count <= 100)) return "Pick a count from 0 to 100, or auto";
        arena.custom.bots = count;
        return `The map now keeps ${count} bots`;
    },
    game_add_score: (client: Client, scoreArg: string) => {
        const camera = client.camera, add = parseInt(scoreArg), player = camera?.cameraData?.player;
        if (!camera || !isFinite(add) || !Entity.exists(player) || !TankBody.isTank(player)) return;
        camera.setScore(Math.min(Number.MAX_SAFE_INTEGER, camera.cameraData.values.score + add));
    },
    game_spawn: (client: Client, nameArg: string = "", countArg: string = "1") => {
        const spawn = registry.spawners.get(nameArg.toLowerCase().replace(/[^a-z0-9]/g, ""));
        const player = client.camera?.cameraData.player;
        const game = client.camera?.game;
        if (!spawn) return "Can spawn: " + Array.from(registry.spawners.keys()).join(", ");
        if (!game || !Entity.exists(player) || !ObjectEntity.isObject(player)) return;
        const count = Math.min(50, Math.max(1, parseInt(countArg) || 1));
        for (let i = 0; i < count; ++i) {
            const angle = Math.random() * Math.PI * 2;
            spawn(game, player.positionData.values.x + Math.cos(angle) * 500, player.positionData.values.y + Math.sin(angle) * 500);
        }
    },
    admin_summon: (client: Client, entityArg: string, countArg?: string, xArg?: string, yArg?: string) => {
        const count = countArg ? parseInt(countArg) : 1;
        let x = parseInt(xArg || "0", 10);
        let y = parseInt(yArg || "0", 10);

        const player = client.camera?.cameraData.player;
        if (Entity.exists(player) && ObjectEntity.isObject(player)) {
            if (xArg && xArg.match(RELATIVE_POS_REGEX)) {
                x = player.positionData.x + parseInt(xArg.slice(1) || "0", 10);
            }
            if (yArg && yArg.match(RELATIVE_POS_REGEX)) {
                y = player.positionData.y + parseInt(yArg.slice(1) || "0", 10);
            }
        }

        const game = client.camera?.game;
        const TEntity = new Map([
            ["Defender", Defender],
            ["Summoner", Summoner],
            ["Guardian", Guardian],
            ["FallenOverlord", FallenOverlord],
            ["FallenBooster", FallenBooster],
            ["FallenAC", FallenAC],
            ["FallenSpike", FallenSpike],
            ["FallenMegaTrapper", FallenMegaTrapper],
            ["ArenaCloser", ArenaCloser],
            ["Mothership", Mothership],
            ["Crasher", Crasher],
            ["Pentagon", Pentagon],
            ["Square", Square],
            ["Triangle", Triangle]
        ] as [string, typeof ObjectEntity][]).get(entityArg);

        if (!isFinite(count) || count < 0 || !game || !TEntity) return;

        for (let i = 0; i < count; ++i) {
            const boss = new TEntity(game);
            if (isFinite(x) && isFinite(y)) {
                boss.positionData.x = x;
                boss.positionData.y = y;
            }
        }
    },
    admin_kill_all: (client: Client) => {
        const game = client.camera?.game;
        if(!game) return;
        for (let id = 0; id <= game.entities.lastId; ++id) {
            const entity = game.entities.inner[id];
            if (
                Entity.exists(entity) &&
                LivingEntity.isLive(entity) &&
                entity !== client.camera?.cameraData.player && 
                !(entity.physicsData.values.flags & PhysicsFlags.showsOnMap)
            ) entity.destroy();
        }
    },
    admin_close_arena: (client: Client) => {
        client?.camera?.game.arena.close();
    },
    admin_kill_entity: (client: Client, entityArg: string) => {
        const TEntity = new Map([
          ["ArenaCloser", ArenaCloser],
          ["Dominator", Dominator],
          ["Bullet", Bullet],
          ["Tank", TankBody],
          ["Shape", AbstractShape],
          ["Boss", AbstractBoss]
        ] as [string, typeof LivingEntity][]).get(entityArg);
        const game = client.camera?.game;
        if (!TEntity || !game) return;

        for (let id = 0; id <= game.entities.lastId; ++id) {
            const entity = game.entities.inner[id];
            if (Entity.exists(entity) && entity instanceof TEntity) entity.destroy();
        }
    }
} as Record<CommandID, CommandCallback>

export const executeCommand = (client: Client, cmd: string, args: string[]) => {
    if (!commandDefinitions.hasOwnProperty(cmd) || !commandCallbacks.hasOwnProperty(cmd)) {
        return saveToVLog(`${client.toString()} tried to run the invalid command ${cmd}`);
    }

    if (client.accessLevel < commandDefinitions[cmd as CommandID].permissionLevel) {
        return saveToVLog(`${client.toString()} tried to run the command ${cmd} with a permission that was too low`);
    }

    const commandDefinition = commandDefinitions[cmd as CommandID];
    if (commandDefinition.isCheat) client.setHasCheated(true);

    const response = commandCallbacks[cmd as CommandID](client, ...args);
    if (response) {
        client.notify(response, 0x00FFA0, 5000, `cmd-callback${commandDefinition.id}`);
    }
}


/** Tank id from a number or a name, ignoring case. */
function findTank(name: string): number | undefined {
    const wanted = name.trim().toLowerCase();
    if (!wanted) return undefined;
    const all: any[] = [...TankDefinitions, ...DevTankDefinitions].filter(Boolean);
    const found = all.find(t => String(t.id) === wanted) ?? all.find(t => t.name.trim().toLowerCase() === wanted) ?? all.find(t => t.name.trim().toLowerCase() === wanted + " shape");
    return found?.id;
}
