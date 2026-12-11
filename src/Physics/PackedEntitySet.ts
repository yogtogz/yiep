const MAX_ENTITY_COUNT = 16384;
const BITS_PER_WORD = 32;
const WORD_SHIFT = 5; // 2^5 = 32
const SET_WORD_COUNT = Math.ceil(MAX_ENTITY_COUNT / BITS_PER_WORD);

export default class PackedEntitySet {
    public static readonly FULL_SET: PackedEntitySet = (() => {
        const set = new PackedEntitySet();
        set.data.fill(0xFFFFFFFF);
        return set;
    })();

    public readonly data: Uint32Array;
    public constructor() {
        this.data = new Uint32Array(SET_WORD_COUNT);
    }

    public add(entityId: number): void {
        const wordIndex = entityId >>> WORD_SHIFT;
        const bitIndex = entityId & 31;
        this.data[wordIndex] |= (1 << bitIndex);
    }

    public remove(entityId: number): void {
        const wordIndex = entityId >>> WORD_SHIFT;
        const bitIndex = entityId & 31;
        this.data[wordIndex] &= ~(1 << bitIndex);
    }

    public has(entityId: number): boolean {
        const wordIndex = entityId >>> WORD_SHIFT;
        const bitIndex = entityId & 31;
        return (this.data[wordIndex] & (1 << bitIndex)) !== 0;
    }

    public clear(): void {
        this.data.fill(0);
    }
}
