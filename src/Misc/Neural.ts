import * as fs from "fs";
import AIPlayer from "../Entity/Tank/AIPlayer";
import { Action, apply, decide, sense, Senses } from "./Brain";

// Make HIDDEN bigger on a stronger server (this starts a new brain).
const HIDDEN = [192, 128, 96];
const INPUTS = 150;
const HEADS = [9, 4, 5, 2, 2]; // move, what to aim at, aim offset, shoot, right click
const SIZES = [INPUTS, ...HIDDEN, 23]; // 22 action scores + 1 value estimate
const FILE = "neural_brain.bin"; // .bin so that nodemon does not restart on every save

/** A small actor-critic network with Adam, written out so it needs no packages. */
class Net {
    public p: Float32Array[] = [];
    private g: Float32Array[]; private m: Float32Array[]; private v: Float32Array[];
    private steps = 0;

    public constructor() {
        for (let l = 0; l < SIZES.length - 1; ++l) {
            const scale = Math.sqrt(2 / SIZES[l]) * (l === SIZES.length - 2 ? 0.05 : 1);
            this.p.push(Float32Array.from({ length: SIZES[l] * SIZES[l + 1] }, () => (Math.random() * 2 - 1) * scale), new Float32Array(SIZES[l + 1]));
        }
        [this.g, this.m, this.v] = [0, 1, 2].map(() => this.p.map(a => new Float32Array(a.length)));
        try {
            const raw = fs.readFileSync(FILE);
            const data = new Float32Array(new Uint8Array(raw).buffer);
            if (data.length === this.p.reduce((n, a) => n + a.length, 0)) {
                let at = 0;
                for (const a of this.p) { a.set(data.subarray(at, at + a.length)); at += a.length; }
            }
        } catch {}
    }

    public save() {
        try {
            fs.writeFileSync(FILE + ".tmp", Buffer.concat(this.p.map(a => Buffer.from(a.buffer))));
            fs.renameSync(FILE + ".tmp", FILE);
        } catch {}
    }

    public forward(x: Float32Array): Float32Array[] {
        const acts = [x];
        for (let l = 0; l < SIZES.length - 1; ++l) {
            const I = SIZES[l], W = this.p[2 * l], b = this.p[2 * l + 1], input = acts[l], out = new Float32Array(SIZES[l + 1]);
            for (let o = 0; o < out.length; ++o) {
                let sum = b[o];
                for (let i = 0, row = o * I; i < I; ++i) sum += W[row + i] * input[i];
                out[o] = l === SIZES.length - 2 || sum > 0 ? sum : sum * 0.01;
            }
            acts.push(out);
        }
        return acts;
    }

    public backward(acts: Float32Array[], delta: Float32Array) {
        for (let l = SIZES.length - 2; l >= 0; --l) {
            const I = SIZES[l], W = this.p[2 * l], gW = this.g[2 * l], gb = this.g[2 * l + 1], input = acts[l], next = new Float32Array(I);
            for (let o = 0; o < delta.length; ++o) {
                const d = delta[o];
                gb[o] += d;
                for (let i = 0, row = o * I; i < I; ++i) { gW[row + i] += d * input[i]; next[i] += d * W[row + i]; }
            }
            if (l > 0) for (let i = 0; i < I; ++i) next[i] *= input[i] > 0 ? 1 : 0.01;
            delta = next;
        }
    }

    public step(batch: number) {
        ++this.steps;
        const rate = 3e-4 * Math.sqrt(1 - 0.999 ** this.steps) / (1 - 0.9 ** this.steps);
        this.p.forEach((p, k) => {
            const g = this.g[k], m = this.m[k], v = this.v[k];
            for (let i = 0; i < p.length; ++i) {
                const d = g[i] / batch;
                m[i] = 0.9 * m[i] + 0.1 * d;
                v[i] = 0.999 * v[i] + 0.001 * d * d;
                p[i] -= rate * m[i] / (Math.sqrt(v[i]) + 1e-8);
                g[i] = 0;
            }
        });
    }
}

/** Everything the network is told: itself, its tank, the game mode and its surroundings. */
function observe(tank: any, s: Senses): Float32Array {
    const out: number[] = [], me = tank.positionData.values, arena = tank.game.arena, def = tank.definition;
    const hp = (e: any) => e.healthData.values.health / e.healthData.values.maxHealth;
    out.push(hp(tank), tank.cameraEntity.cameraData.values.level / 45, tank.physicsData.values.size / 200, tank.reloadTime / 15,
        (tank.velocity.x || 0) / 20, (tank.velocity.y || 0) / 20, me.x / arena.width * 2, me.y / arena.height * 2, tank.isInvulnerable ? 1 : 0);
    const kinds = def.barrels.map((b: any) => b.bullet.type);
    out.push(kinds.length / 10, kinds.includes("drone") ? 1 : 0, kinds.includes("trap") ? 1 : 0, def.sides / 8, def.speed, def.fieldFactor,
        def.maxHealth / 500, def.barrels[0]?.bullet.speed || 0);
    const hot = (size: number, at: number) => { for (let i = 0; i < size; ++i) out.push(i === at ? 1 : 0); };
    hot(16, Math.abs(tank.currentTank) % 16);
    hot(12, Array.from(String(tank.game.gamemode)).reduce((n, c) => n + c.charCodeAt(0), 0) % 12);
    for (const group of [s.enemies, s.threats, s.shapes]) {
        const sectors = new Array(12).fill(0);
        for (const e of group) {
            const i = Math.floor(((Math.atan2(e.y, e.x) / (Math.PI * 2)) + 1) * 12) % 12;
            sectors[i] = Math.max(sectors[i], 1 - e.d / 2200);
        }
        out.push(...sectors);
    }
    const near = (group: any[], count: number, scale: number) => {
        for (let i = 0; i < count; ++i) {
            const e = group[i];
            out.push(...(e ? [e.x / scale, e.y / scale, e.vx / 25, e.vy / 25, hp(e.e)] : [0, 0, 0, 0, 0]));
        }
    };
    near(s.enemies, 4, 1000); near(s.threats, 3, 500); near(s.shapes, 3, 1000);
    const x = new Float32Array(INPUTS);
    x.set(out.slice(0, INPUTS).map(v => (Number.isFinite(v) ? v : 0)));
    return x;
}

function softmax(out: Float32Array, at: number, size: number, favourite: number) {
    // The scripted bot's choice gets a head start, so the player is competent from the first minute
    const logits = Array.from({ length: size }, (_, i) => out[at + i] + (i === favourite ? 2 : 0));
    const top = Math.max(...logits), exp = logits.map(v => Math.exp(v - top)), sum = exp.reduce((a, b) => a + b, 0);
    return exp.map(v => v / sum);
}

interface Step { x: Float32Array; acts: number[]; prior: number[]; reward: number; done: boolean; ret?: number }

class NeuralPlayer {
    private net: Net | null = null;
    private bot: AIPlayer | null = null;
    private arena: any = null;
    private history: Step[] = [];
    private queue: Step[] = [];
    private action: Action | null = null;
    private mind: any = {};
    private last = { score: 0, hp: 1 };
    private respawnAt = 0;
    private batch = 0;

    public get tank() { return this.bot?.tank; }
    public is(tank: any) { return !!this.bot && this.bot.tank === tank; }

    /** Only one exists across all maps; spawning again moves it. */
    public start(game: any) {
        this.stop();
        this.net ??= new Net();
        this.arena = game.arena;
    }

    public stop() {
        this.bot?.destroy();
        this.bot = null;
        this.arena = null;
        this.net?.save();
    }

    public reward(amount: number) {
        const step = this.history[this.history.length - 1];
        if (step) step.reward += amount;
    }

    public gameOver(arena: any, won: (tank: any) => boolean) {
        if (arena === this.arena && this.bot) this.reward(won(this.bot.tank) ? 10 : -10);
    }

    /** Called by the map's own tick, so it pauses whenever that map is empty. */
    public tick(arena: any, tick: number) {
        if (arena !== this.arena) return;
        if (this.bot && !this.bot.tick(tick)) {
            this.reward(-5);
            const last = this.history[this.history.length - 1];
            if (last) last.done = true;
            this.bot = null;
            this.respawnAt = tick + 75;
        }
        if (!this.bot) {
            if (tick < this.respawnAt || !arena.isOpen()) return;
            this.bot = new AIPlayer(arena.game, { name: "Neural Net" });
            arena.spawnPlayer(this.bot.tank, { camera: this.bot.camera, isBot: true } as any);
            (this.bot as any).ai.viewRange = 0;
            this.action = null;
            this.last = { score: 0, hp: 1 };
        }
        const tank: any = this.bot.tank;
        if (!this.action || tick % 3 === 0) this.think(tank);
        apply(tank, this.action!);
        this.train();
        if (tick % 1500 === 0) this.net!.save();
    }

    private think(tank: any) {
        const s = sense(tank), teacher = decide(tank, s, this.mind), x = observe(tank, s);
        const score = tank.cameraEntity.cameraData.values.score, hp = tank.healthData.values.health / tank.healthData.values.maxHealth;
        this.reward(Math.min(5, Math.max(0, score - this.last.score) / 300) + Math.min(0, hp - this.last.hp) * 4);
        this.last = { score, hp };
        const moving = Math.hypot(teacher.mx, teacher.my) > 0.1;
        const prior = [moving ? 1 + (Math.round(Math.atan2(teacher.my, teacher.mx) / (Math.PI / 4)) + 8) % 8 : 0, teacher.target, 2, teacher.shoot ? 1 : 0, teacher.special ? 1 : 0];
        const out = this.net!.forward(x)[SIZES.length - 1];
        let at = 0;
        const acts = HEADS.map((size, h) => {
            const p = softmax(out, at, size, prior[h]);
            at += size;
            let roll = Math.random(), i = 0;
            while (i < size - 1 && (roll -= p[i]) > 0) ++i;
            return i;
        });
        const [move, what, offset, shoot, special] = acts;
        const mx = move ? Math.cos((move - 1) * Math.PI / 4) : 0, my = move ? Math.sin((move - 1) * Math.PI / 4) : 0;
        const seen = [s.enemies[0], s.shapes[0], undefined, s.threats[0]][what];
        const base = what === teacher.target ? { x: teacher.ax, y: teacher.ay } : seen ? { x: seen.x, y: seen.y } : { x: mx * 300, y: my * 300 };
        const angle = Math.atan2(base.y, base.x) + (offset - 2) * 0.12, length = Math.hypot(base.x, base.y) || 300;
        this.action = { mx, my, ax: Math.cos(angle) * length, ay: Math.sin(angle) * length, shoot: !!shoot, special: !!special, target: what };
        this.history.push({ x, acts, prior, reward: 0, done: false });
        if (this.history.length > 96) {
            // The newest step has no reward yet, so it stays behind and seeds the returns
            const pending = this.history.pop()!;
            let ret = this.net!.forward(pending.x)[SIZES.length - 1][22];
            for (let i = this.history.length - 1; i >= 0; --i) {
                const step = this.history[i];
                if (step.done) ret = 0;
                step.ret = ret = step.reward + 0.98 * ret;
            }
            this.queue = this.queue.concat(this.history).slice(-512);
            this.history = [pending];
        }
    }

    /** Learns for at most 3 ms per tick, so the game never stutters. */
    private train() {
        const start = Date.now(), net = this.net!;
        while (this.queue.length && Date.now() - start < 3) {
            const step = this.queue.shift()!, acts = net.forward(step.x), out = acts[SIZES.length - 1], delta = new Float32Array(23);
            const advantage = Math.max(-3, Math.min(3, step.ret! - out[22]));
            let at = 0;
            HEADS.forEach((size, h) => {
                const p = softmax(out, at, size, step.prior[h]);
                const entropy = -p.reduce((n, v) => n + v * Math.log(v + 1e-9), 0);
                for (let i = 0; i < size; ++i) delta[at + i] = (p[i] - (i === step.acts[h] ? 1 : 0)) * advantage + 0.01 * p[i] * (Math.log(p[i] + 1e-9) + entropy);
                at += size;
            });
            delta[22] = Math.max(-5, Math.min(5, out[22] - step.ret!)) * 0.5;
            net.backward(acts, delta);
            if (++this.batch >= 32) { net.step(this.batch); this.batch = 0; }
        }
    }
}

export const neural = new NeuralPlayer();

/** Kick Hammer: players are sent away, bots sit out for a minute, the neural player is removed. */
export function kick(victim: any) {
    setTimeout(() => {
        if (neural.is(victim)) return neural.stop();
        const bots = victim.game.arena.bots;
        const bot = bots.bots.find((b: any) => b.tank === victim);
        if (bot) return bots.kick(bot);
        const client = victim.cameraEntity.getClient?.();
        if (client) {
            client.write().u8(0x21).send();
            setTimeout(() => client.terminate(), 300);
        }
    }, 0);
}
