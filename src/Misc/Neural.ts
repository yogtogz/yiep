import * as fs from "fs";
import AIPlayer from "../Entity/Tank/AIPlayer";
import { getTankById } from "../Const/TankDefinitions";
import { Action, apply, decide, navOf, profile, sense, Senses } from "./Brain";

// Make HIDDEN bigger on a stronger server (this starts a new brain).
const HIDDEN = [256, 256, 192, 128];
const INPUTS = 170;
const HEADS = [9, 4, 5, 2, 2]; // move, what to aim at, aim offset, shoot, right click
const SIZES = [INPUTS, ...HIDDEN, 23]; // 22 action scores + 1 value estimate
const FILE = "neural_brain.bin"; // .bin so that nodemon does not restart on every save
const CHOOSER = [24, 32, 1]; // scores one possible upgrade at a time

/** A small actor-critic network with Adam, written out so it needs no packages. */
class Net {
    public p: Float32Array[] = [];
    private g: Float32Array[]; private m: Float32Array[]; private v: Float32Array[];
    private steps = 0;
    public get last() { return this.sizes.length - 1; }

    public constructor(private sizes: number[], private file: string) {
        for (let l = 0; l < this.sizes.length - 1; ++l) {
            const scale = Math.sqrt(2 / this.sizes[l]) * (l === this.sizes.length - 2 ? 0.05 : 1);
            this.p.push(Float32Array.from({ length: this.sizes[l] * this.sizes[l + 1] }, () => (Math.random() * 2 - 1) * scale), new Float32Array(this.sizes[l + 1]));
        }
        [this.g, this.m, this.v] = [0, 1, 2].map(() => this.p.map(a => new Float32Array(a.length)));
        try {
            const raw = fs.readFileSync(this.file);
            const data = new Float32Array(new Uint8Array(raw).buffer);
            if (data.length === this.p.reduce((n, a) => n + a.length, 0)) {
                let at = 0;
                for (const a of this.p) { a.set(data.subarray(at, at + a.length)); at += a.length; }
            }
        } catch {}
    }

    public save() {
        try {
            fs.writeFileSync(this.file + ".tmp", Buffer.concat(this.p.map(a => Buffer.from(a.buffer))));
            fs.renameSync(this.file + ".tmp", this.file);
        } catch {}
    }

    public forward(x: Float32Array): Float32Array[] {
        const acts = [x];
        for (let l = 0; l < this.sizes.length - 1; ++l) {
            const I = this.sizes[l], W = this.p[2 * l], b = this.p[2 * l + 1], input = acts[l], out = new Float32Array(this.sizes[l + 1]);
            for (let o = 0; o < out.length; ++o) {
                let sum = b[o];
                for (let i = 0, row = o * I; i < I; ++i) sum += W[row + i] * input[i];
                out[o] = l === this.sizes.length - 2 || sum > 0 ? sum : sum * 0.01;
            }
            acts.push(out);
        }
        return acts;
    }

    public backward(acts: Float32Array[], delta: Float32Array) {
        for (let l = this.sizes.length - 2; l >= 0; --l) {
            const I = this.sizes[l], W = this.p[2 * l], gW = this.g[2 * l], gb = this.g[2 * l + 1], input = acts[l], next = new Float32Array(I);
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
    const prof = profile(tank), nav = navOf(arena, tank.game.tick);
    out.push(prof.off / Math.PI, prof.range / 1000, prof.melee ? 1 : 0, prof.drones ? 1 : 0);
    for (let i = 0; i < 12; ++i) out.push(nav.rayLength(me.x, me.y, (i * Math.PI) / 6, 1000) / 1000);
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

const labelsOf = (t: Action) => [Math.hypot(t.mx, t.my) > 0.1 ? 1 + (Math.round(Math.atan2(t.my, t.mx) / (Math.PI / 4)) + 8) % 8 : 0, t.target, 2, t.shoot ? 1 : 0, t.special ? 1 : 0];
const features = (d: any) => {
    const kinds = d.barrels.map((b: any) => b.bullet.type);
    return [d.barrels.length / 10, +kinds.includes("drone"), +kinds.includes("trap"), +kinds.includes("bullet"), d.sides / 8, d.speed, d.fieldFactor, d.maxHealth / 500, (d.modern?.turrets.length || 0) / 4, (d.modern?.shapes.length || 0) / 6, +!d.barrels.length, d.levelRequirement / 100];
};

interface Step { x: Float32Array; acts: number[]; prior: number[]; reward: number; done: boolean; ret?: number }

class NeuralPlayer {
    private net: Net | null = null;
    private chooser: Net | null = null;
    private choice: any = null;
    private decided = -999;
    private baseline = 0;
    private deaths = 0;
    private teaching: { x: Float32Array; prior: number[] }[] = [];
    private bot: AIPlayer | null = null;
    private arena: any = null;
    private history: Step[] = [];
    private queue: Step[] = [];
    private action: Action | null = null;
    private mind: any = {};
    private last = { score: 0, hp: 1 };
    private respawnAt = 0;
    private batch = 0;
    private lastTick = 0;

    public get tank() { return this.bot?.tank; }
    public is(tank: any) { return !!this.bot && this.bot.tank === tank; }

    /** Only one exists across all maps; spawning again moves it. */
    public start(game: any) {
        this.stop();
        this.net ??= new Net([INPUTS, ...HIDDEN, 23], FILE);
        this.chooser ??= new Net(CHOOSER, "neural_chooser.bin");
        this.arena = game.arena;
    }

    public stop() {
        this.bot?.destroy();
        this.bot = null;
        this.arena = null;
        this.net?.save();
        this.chooser?.save();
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
        const dead: any = this.bot?.tank;
        if (this.bot && !this.bot.tick(tick)) {
            if (dead?.kicked) return this.stop(); // Kick Hammer: gone for good
            this.deaths++;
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
            this.bot.noUpgrade = true; // upgrades are chosen below
            this.bot.takeOver();
            this.action = null;
            this.last = { score: 0, hp: 1 };
        }
        const tank: any = this.bot.tank;
        this.choose(tank, tick);
        if (!this.action || tick % 3 === 0) this.think(tank);
        apply(tank, this.action!);
        // A late tick means the server is struggling, so skip learning this time
        const now = Date.now(), late = now - this.lastTick > 45;
        this.lastTick = now;
        if (!late) this.train();
        if (tick % 1500 === 0) this.net!.save();
    }

    /** Scripted bots show the network what good play looks like for each tank and mode. */
    public teach(tank: any, s: Senses, teacher: Action) {
        if (!this.net || this.teaching.length > 1500) return;
        this.teaching.push({ x: observe(tank, s), prior: labelsOf(teacher) });
    }

    /** Each new tier: pick one of the offered tanks or ignore them all, and learn from how the next minute goes. */
    private choose(tank: any, tick: number) {
        const cam = tank.cameraEntity.cameraData.values;
        if (this.choice && tick - this.choice.tick > 1500) {
            const reward = (cam.score - this.choice.score) / 500 - 4 * (this.deaths - this.choice.deaths), adv = Math.max(-3, Math.min(3, reward - this.baseline));
            this.baseline = 0.9 * this.baseline + 0.1 * reward;
            this.choice.acts.forEach((acts: Float32Array[], i: number) => this.chooser!.backward(acts, Float32Array.of((this.choice.probs[i] - (i === this.choice.pick ? 1 : 0)) * adv)));
            this.chooser!.step(1);
            this.choice = null;
        }
        if (this.choice || this.decided === tank.currentTank) return;
        const options = (getTankById(tank.currentTank)?.upgrades || []).map(getTankById).filter((t: any) => t && t.levelRequirement <= cam.level && !t.flags?.devOnly) as any[];
        if (!options.length) return;
        this.decided = tank.currentTank;
        const mine = features(tank.definition);
        const acts = options.map(o => this.chooser!.forward(Float32Array.from([...features(o), ...mine])));
        const logits = [...acts.map(a => a[this.chooser!.last][0]), 0]; // the last choice is "ignore"
        const top = Math.max(...logits), exp = logits.map(v => Math.exp(v - top)), sum = exp.reduce((a, b) => a + b, 0), probs = exp.map(v => v / sum);
        let roll = Math.random(), pick = 0;
        while (pick < probs.length - 1 && (roll -= probs[pick]) > 0) ++pick;
        if (pick < options.length) tank.setTank(options[pick].id);
        this.choice = { acts, probs: probs.slice(0, options.length), pick, tick, score: cam.score, deaths: this.deaths };
    }

    private think(tank: any) {
        const s = sense(tank), teacher = decide(tank, s, this.mind), x = observe(tank, s);
        const score = tank.cameraEntity.cameraData.values.score, hp = tank.healthData.values.health / tank.healthData.values.maxHealth;
        this.reward(Math.min(5, Math.max(0, score - this.last.score) / 300) + Math.min(0, hp - this.last.hp) * 4);
        this.last = { score, hp };
        const prior = labelsOf(teacher);
        const out = this.net!.forward(x)[this.net!.last];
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
        const prof = profile(tank), c = Math.cos(prof.off), si = Math.sin(prof.off);
        const raw = seen ? { x: seen.x, y: seen.y } : { x: mx * 300, y: my * 300 };
        const base = what === teacher.target ? { x: teacher.ax, y: teacher.ay } : { x: raw.x * c + raw.y * si, y: -raw.x * si + raw.y * c };
        const angle = Math.atan2(base.y, base.x) + (offset - 2) * 0.12, length = Math.hypot(base.x, base.y) || 300;
        this.action = { mx, my, ax: Math.cos(angle) * length, ay: Math.sin(angle) * length, shoot: !!shoot, special: !!special, target: what };
        this.history.push({ x, acts, prior, reward: 0, done: false });
        if (this.history.length > 96) {
            // The newest step has no reward yet, so it stays behind and seeds the returns
            const pending = this.history.pop()!;
            let ret = this.net!.forward(pending.x)[this.net!.last][22];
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
        while ((this.queue.length || this.teaching.length) && Date.now() - start < 3) {
            if (this.teaching.length && (!this.queue.length || Math.random() < 0.5)) {
                const lesson = this.teaching.splice(Math.floor(Math.random() * this.teaching.length), 1)[0];
                const acts = net.forward(lesson.x), out = acts[net.last], delta = new Float32Array(23);
                let at = 0;
                HEADS.forEach((size, h) => {
                    const p = softmax(out, at, size, -1);
                    for (let i = 0; i < size; ++i) delta[at + i] = (p[i] - (i === lesson.prior[h] ? 1 : 0)) * 0.5;
                    at += size;
                });
                net.backward(acts, delta);
                if (++this.batch >= 32) { net.step(this.batch); this.batch = 0; }
                continue;
            }
            const step = this.queue.shift()!, acts = net.forward(step.x), out = acts[net.last], delta = new Float32Array(23);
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
    victim.kicked = true; // read by BotManager and the neural player when they notice the death
    const client = victim.cameraEntity.getClient?.();
    if (client) {
        client.write().u8(0x21).send();
        setTimeout(() => client.terminate(), 300);
    }
}
