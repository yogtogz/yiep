import { createHash, timingSafeEqual } from "crypto";
import { AccessLevel, devPasswordHash } from "../config";

/** Passwords for the other ranks, as SHA-256 hashes. Set BETA_PASSWORD_HASH and RESERVED_PASSWORD_HASH to use your own. */
const betaPasswordHash = process.env.BETA_PASSWORD_HASH ?? "20f343fad9c3a12731ea131fd7f3bf22bea259ed6e09308877e3c5eb07c0914f";
const reservedPasswordHash = process.env.RESERVED_PASSWORD_HASH ?? "5476b0c2b1e4343f90129807a8697a0364c2b4fd9902140c9452fd6e3b316616";

/** Maps where everyone gets the admin tools. The tank editor and kicking still need a real password. */
export const SANDBOX_LIKE = ["sandbox", "test"];

const same = (a: string, b?: string) => !!b && a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** The rank a password unlocks, or null when it matches none. */
export function rankFor(password: string): number | null {
    const hash = createHash("sha256").update(password).digest("hex");
    if (same(hash, devPasswordHash)) return AccessLevel.FullAccess;
    if (same(hash, betaPasswordHash)) return AccessLevel.BetaAccess;
    if (same(hash, reservedPasswordHash)) return AccessLevel.kReserved;
    return null;
}
