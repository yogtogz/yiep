/** Calls fn for every entity whose grid cell overlaps the box (x, y) +/- (halfW, halfH). Far cheaper than scanning every entity. */
export function nearby(game: any, x: number, y: number, halfW: number, halfH: number, fn: (e: any) => void) {
    const found = game.entities.collisionManager.retrieve(x, y, halfW, halfH);
    for (let i = 0; i < found.data.length; ++i) {
        let chunk = found.data[i];
        while (chunk) {
            const bit = chunk & -chunk;
            chunk ^= bit;
            const e = game.entities.inner[32 * i + 31 - Math.clz32(bit)];
            if (e && e.hash !== 0 && e.positionData && e.physicsData) fn(e);
        }
    }
}
