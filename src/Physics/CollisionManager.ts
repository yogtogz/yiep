import ObjectEntity from "../Entity/Object";
import PackedEntitySet from "./PackedEntitySet";

export default interface CollisionManager {
    preTick(tick: number): void;
    postTick(tick: number): void;
    
    insert(entity: ObjectEntity): void;
    getFirstMatch(
        centerX: number,
        centerY: number,
        halfWidth: number,
        halfHeight: number,
        predicate: (entity: ObjectEntity) => boolean
    ): ObjectEntity | null;
    retrieve(
        centerX: number,
        centerY: number,
        halfWidth: number,
        halfHeight: number
    ): PackedEntitySet
    retrieveEntitiesByEntity(entity: ObjectEntity): PackedEntitySet;
    forEachCollisionPair(
        callback: (entityA: ObjectEntity, entityB: ObjectEntity) => void
    ): void;
}
