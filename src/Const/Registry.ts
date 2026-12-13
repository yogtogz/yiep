/** Filled by Misc/Spawner.ts. Imports nothing, so anything can use it without import cycles. */
export type SpawnFn = (game: any, x: number, y: number) => any;

export const registry = {
    spawners: new Map<string, SpawnFn>(),
    autoBosses: [] as SpawnFn[],
    packShapes: [] as { spawn: SpawnFn; chance: number; radiusMin: number }[]
};
