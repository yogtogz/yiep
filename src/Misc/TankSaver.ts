import * as fs from "fs";
import TankDefinitions from "../Const/TankDefinitions";
import { loadModern } from "../Const/ModernPack";

const FILE = "src/Const/TankDefinitions.json";

/** Tank editor: adds or updates one pack-format tank in TankDefinitions.json and reloads the live tank list. */
export function saveTank(client: any, text: string) {
    let tank: any;
    try { tank = JSON.parse(text); } catch { return client.notify("Tank editor: that is not valid JSON"); }
    if (!tank || typeof tank.name !== "string" || !tank.name.trim() || tank.stats || text.length > 500000) return client.notify("Tank editor: the tank needs a name and must be in pack format");
    let raw: any[];
    try { raw = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch { return client.notify("Tank editor: could not read " + FILE + " (run the server from the project folder)"); }
    const name = tank.name.trim().toLowerCase();
    const at = raw.findIndex(t => t && !t.stats && (t.id === tank.id || t.name.trim().toLowerCase() === name));
    if (at >= 0) { tank.id ??= raw[at].id; raw[at] = tank; }
    else { tank.id ??= Math.max(100000, ...raw.filter(t => t && !t.stats).map(t => t.id || 0)) + 1; raw.push(tank); }
    try { loadModern(JSON.parse(JSON.stringify(raw))); } catch (e: any) { return client.notify("Tank editor: that tank would not load: " + e.message); }
    fs.writeFileSync(FILE, JSON.stringify(raw, null, 4));
    TankDefinitions.splice(0, TankDefinitions.length, ...loadModern(JSON.parse(JSON.stringify(raw))));
    client.notify(`Tank editor: saved ${tank.name}. Run util_reload_tanks to refresh the menus.`);
}
