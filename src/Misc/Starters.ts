import PackContent from "../Const/PackContent.json";
import TankDefinitions from "../Const/TankDefinitions";
import DevTankDefinitions from "../Const/DevTankDefinitions";
import { StyleFlags } from "../Const/Enums";

/** Ids of the pack's starter tanks that are in TankDefinitions.json. */
export function starters(): number[] {
    const names: string[] = (PackContent as any).starters || [];
    const ids = names.map(n => TankDefinitions.findIndex(t => !!t && t.name.trim() === n));
    return Array.from(new Set(ids.filter(i => i >= 0)));
}

/** With several starters the tank is hidden until the player picks one. */
export function beginChoice(client: any, tank: any) {
    const ids = starters();
    if (ids.length < 2) return;
    tank.setTank(-1 - DevTankDefinitions.findIndex((t: any) => t.name === "Choosing"));
    Object.assign(tank, { choosing: ids, choosingTank: tank.currentTank, chooseUntil: tank.game.tick + 750 });
    tank.isPhysical = false;
    tank.styleData.opacity = 0;
    const writer = client.write().u8(0x22).vu(ids.length);
    for (const id of ids) writer.vi(id);
    writer.send();
}

export function pickStarter(tank: any, id: number) {
    if (!tank.choosing?.includes(id)) return;
    tank.choosing = null;
    tank.setTank(id);
    tank.isPhysical = true;
    tank.styleData.opacity = 1;
    tank.styleData.flags |= StyleFlags.isFlashing; // spawn protection starts now
    tank.cameraEntity.cameraData.spawnTick = tank.game.tick;
}
