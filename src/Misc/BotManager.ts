import type ArenaEntity from "../Native/Arena";
import AIPlayer from "../Entity/Tank/AIPlayer";
import { ArenaFlags } from "../Const/Enums";
import { apply, decide, sense } from "./Brain";
import { neural } from "./Neural";
import { starters } from "./Starters";

/** Bots wanted for 0 to 10 players on a map; 11 or more players get 20. */
const BOTS = [0, 8, 10, 12, 13, 14, 15, 16, 17, 18, 19];
const NAMES = ("Tim Bob Alex Sam Jake Liam Noah Emma Olivia Ava Mia Lucas Ethan Zoe Lily Max Leo Ben Kai Aria Nina Omar Ravi Yuki Mateo Sofia Hana Ivan Priya Diego Chloe Ryan Jess Dave Kevin " +
    "Turret Bullet Pentagon Square Triangle Hexagon Trapper Sniper Drone Crasher Smasher Barrel Octagon Arena_Closer Booster Spike Factory Necro Dominator " +
    "Yiep Nova Pixel Orbit Blaze Echo Comet Drift Mango Noodle Vortex Pebble Ghost Raptor Cosmo Waffle Ninja Glitch Maple Biscuit Atlas Panda Kiwi Luna Pickle Titan Muffin Toast Yeti Pudding " +
    "xX_Pro_Xx noob pro lol bruh GG sus idk :) 1v1_me not_a_bot diep.io mom dad teacher chicken potato cheese").split(" ").map(n => n.replace(/_(?!Pro)/g, " "));

export default class BotManager {
    public bots: AIPlayer[] = [];
    private blocked: number[] = []; // when each kicked bot's slot frees up
    private minds = new WeakMap<AIPlayer, any>();
    public constructor(public arena: ArenaEntity) {}

    public kick(bot: AIPlayer) {
        this.bots = this.bots.filter(b => b !== bot);
        bot.destroy();
        this.blocked.push(this.arena.game.tick + 60 * 25);
    }

    public tick(tick: number) {
        neural.tick(this.arena, tick);
        this.blocked = this.blocked.filter(until => until > tick);
        this.bots = this.bots.filter(bot => {
            const alive = bot.tick(tick);
            if (!alive && (bot.tank as any).kicked) this.blocked.push(tick + 60 * 25);
            return alive;
        });
        const players = this.arena.game.clients.size;
        const wanted = Math.max(0, (this.arena.custom.bots ?? (players < BOTS.length ? BOTS[players] : 20)) - this.blocked.length);
        if (this.bots.length > wanted) this.bots.pop()!.destroy();
        const joinable = this.arena.isOpen() && !(this.arena.arenaData.values.flags & ArenaFlags.noJoining);
        // One new bot every few ticks, so they do not all appear at once
        if (joinable && this.bots.length < wanted && tick % 5 === 0) {
            const used = new Set(this.bots.map(b => b.tank.nameData.values.name));
            const free = NAMES.filter(n => !used.has(n));
            const bot = new AIPlayer(this.arena.game, { name: free[Math.floor(Math.random() * free.length)] });
            // Spawning through the arena gives bots the right team and spawn point in every mode
            this.arena.spawnPlayer(bot.tank, { camera: bot.camera, isBot: true } as any);
            bot.takeOver(); // Brain.ts decides, not the drone AI
            const ids = starters();
            if (ids.length > 1) bot.tank.setTank(ids[Math.floor(Math.random() * ids.length)]);
            this.bots.push(bot);
        }
        for (const bot of this.bots) {
            const tank: any = bot.tank;
            let mind = this.minds.get(bot);
            if (!mind) this.minds.set(bot, (mind = {}));
            if (!mind.action || (tick + tank.id) % 3 === 0) {
                const senses = sense(tank);
                mind.action = decide(tank, senses, mind);
                if (tick % 12 === tank.id % 12) neural.teach(tank, senses, mind.action);
            }
            apply(tank, mind.action);
        }
    }
}
