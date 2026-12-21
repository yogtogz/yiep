import * as fs from "fs";
import * as util from "../util";
import { AccessLevel } from "../config";
import TankDefinitions from "../Const/TankDefinitions";
import { loadModern } from "../Const/ModernPack";

const FILE = "src/Const/TankDefinitions.json";
const LIMITS: Record<string, number> = { barrels: 64, bodyShapes: 40, turrets: 24, projectiles: 24, parts: 8 };
const lastSave = new WeakMap<object, number>();

/** Rejects anything that could crash the server or pollute objects: odd keys, huge numbers, giant or deeply nested data. */
export function check(value: any, path = "", depth = 0, count = { n: 0 }): string | null {
    if (++count.n > 20000) return "too much data";
    if (depth > 9) return "nested too deeply";
    if (typeof value === "number") return Number.isFinite(value) && Math.abs(value) <= 1e9 ? null : `${path} is not a sensible number`;
    if (typeof value === "string") return value.length <= 400 ? null : `${path} is too long`;
    if (typeof value === "boolean" || value === null) return null;
    if (Array.isArray(value)) {
        const max = LIMITS[path.split(".").pop() || ""] ?? 64;
        if (value.length > max) return `${path} has more than ${max} entries`;
        for (let i = 0; i < value.length; ++i) { const bad = check(value[i], `${path}[${i}]`, depth + 1, count); if (bad) return bad; }
        return null;
    }
    if (typeof value === "object") {
        for (const key of Object.keys(value)) {
            if (!/^[A-Za-z0-9_]{1,40}$/.test(key) || key === "constructor" || key === "prototype") return `${path}.${key} is not an allowed field name`;
            const bad = check(value[key], `${path}.${key}`, depth + 1, count);
            if (bad) return bad;
        }
        return null;
    }
    return `${path} has an unsupported type`;
}

/** Tank editor: adds or updates one pack-format tank in TankDefinitions.json and reloads the live tank list. Full access only (checked by the caller as well). */
export function saveTank(client: any, text: string) {
    const who = client.camera?.cameraData?.player?.nameData?.values.name ?? "unknown";
    if (client.realAccess < AccessLevel.FullAccess) return util.log(`Tank editor: refused a save from ${who}`);
    if (Date.now() - (lastSave.get(client) ?? 0) < 2000) return client.notify("Tank editor: slow down, one save every 2 seconds");
    lastSave.set(client, Date.now());
    let tank: any;
    if (text.length > 500000) return client.notify("Tank editor: that tank is too big");
    try { tank = JSON.parse(text); } catch { return client.notify("Tank editor: that is not valid JSON"); }
    if (!tank || typeof tank !== "object" || Array.isArray(tank) || typeof tank.name !== "string" || !tank.name.trim() || tank.name.length > 40 || tank.stats) return client.notify("Tank editor: the tank needs a name (up to 40 characters) and must be in pack format");
    const problem = check(tank);
    if (problem) return client.notify("Tank editor: " + problem);
    let raw: any[];
    try { raw = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch { return client.notify("Tank editor: could not read " + FILE + " (run the server from the project folder)"); }
    const name = tank.name.trim().toLowerCase();
    const at = raw.findIndex(t => t && !t.stats && ((tank.id !== undefined && t.id === tank.id) || t.name.trim().toLowerCase() === name));
    if (at >= 0) { tank.id = raw[at].id; raw[at] = tank; }
    else { tank.id = Math.max(100000, ...raw.filter(t => t && !t.stats).map(t => t.id || 0)) + 1; raw.push(tank); }
    let live: any[];
    try { live = loadModern(JSON.parse(JSON.stringify(raw))); } catch (e: any) { return client.notify("Tank editor: that tank would not load: " + e.message); }
    try {
        fs.copyFileSync(FILE, FILE + ".bak"); // the previous version, in case of a mistake
        fs.writeFileSync(FILE + ".tmp", JSON.stringify(raw, null, 4));
        fs.renameSync(FILE + ".tmp", FILE);
    } catch { return client.notify("Tank editor: could not write the file"); }
    TankDefinitions.splice(0, TankDefinitions.length, ...live);
    util.log(`Tank editor: ${who} saved "${tank.name.trim()}"`);
    client.notify(`Tank editor: saved ${tank.name.trim()}. Run util_reload_tanks to refresh the menus.`);
}
