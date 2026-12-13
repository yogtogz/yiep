import type ArenaEntity from "../Native/Arena";
import AIPlayer from "../Entity/Tank/AIPlayer";
import { ArenaFlags } from "../Const/Enums";

/** Bots wanted for 0 to 10 players on a map; 11 or more players get 20. */
const BOTS = [0, 8, 10, 12, 13, 14, 15, 16, 17, 18, 19];
const NAMES = ["Yiep", "Nova", "Pixel", "Orbit", "Blaze", "Echo", "Comet", "Drift", "Zigzag", "Turbo", "Mango", "Ziggy", "Falcon", "Noodle", "Vortex", "Pebble", "Ghost", "Raptor", "Cosmo", "Waffle", "Ninja", "Sparky", "Glitch", "Tango", "Maple", "Rocket", "Jinx", "Biscuit", "Atlas", "Quartz", "Panda", "Sable", "Kiwi", "Havoc", "Luna", "Bandit", "Cactus", "Frost", "Dynamo", "Pickle", "Onyx", "Scout", "Titan", "Muffin", "Viper", "Zephyr", "Gizmo", "Ember", "Walrus", "Cobalt", "Sprout", "Magnet", "Yeti", "Rogue", "Nimbus", "Toast", "Lynx", "Dizzy", "Meteor", "Pudding"];

export default class BotManager {
    public bots: AIPlayer[] = [];
    public constructor(public arena: ArenaEntity) {}

    public tick(tick: number) {
        this.bots = this.bots.filter(bot => bot.tick(tick));
        const players = this.arena.game.clients.size;
        const wanted = players < BOTS.length ? BOTS[players] : 20;
        if (this.bots.length > wanted) this.bots.pop()!.destroy();
        const joinable = this.arena.isOpen() && !(this.arena.arenaData.values.flags & ArenaFlags.noJoining);
        // One new bot every few ticks, so they do not all appear at once
        if (joinable && this.bots.length < wanted && tick % 5 === 0) {
            const bot = new AIPlayer(this.arena.game, { name: NAMES[Math.floor(Math.random() * NAMES.length)] + " [bot]" });
            // Spawning through the arena gives bots the right team and spawn point in every mode
            this.arena.spawnPlayer(bot.tank, { camera: bot.camera, isBot: true } as any);
            this.bots.push(bot);
        }
    }
}
