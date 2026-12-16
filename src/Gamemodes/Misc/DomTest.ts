import GameServer from "../../Game";
import ArenaEntity, { ArenaState } from "../../Native/Arena";
import { Entity } from "../../Native/Entity";
import { neural } from "../../Misc/Neural";
import Client from "../../Client";
import TankBody from "../../Entity/Tank/TankBody";
import { TeamEntity } from "../../Entity/Misc/TeamEntity";
import { ClientBound, Color, ColorsHexCode, NameFlags } from "../../Const/Enums";
import { randomFrom } from "../../util";

import ShapeManager from "../../Misc/ShapeManager";
import Dominator from "../../Entity/Misc/Dominator";
import TeamBase from "../../Entity/Misc/TeamBase";
import { SandboxShapeManager } from "../Sandbox";

const TEAM_COLORS = [Color.TeamBlue, Color.TeamRed, Color.TeamGreen, Color.TeamPurple];

class DomShapeManager extends SandboxShapeManager {
    protected get wantedShapes() {
        return 260;
    }
}

export default class DomTestArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "spike";
    protected shapes: ShapeManager = new DomShapeManager(this);

    public teams: TeamEntity[] = [];
    private spike!: Dominator;
    private holder: TeamEntity | null = null;
    private heldSince = 0;
    public playerTeamMap: WeakMap<Client, TeamEntity> = new WeakMap();

    public constructor(game: GameServer) {
        super(game);

        this.updateBounds(5000, 5000);

        for (const teamColor of TEAM_COLORS) {
            this.teams.push(new TeamEntity(this.game, teamColor));
        }

        const spike = this.spike = new Dominator(this, new TeamBase(game, this, 0, 0, 750, 750, false));
        spike.nameData.flags &= ~NameFlags.hiddenName;
    }

    public decideTeam(client: Client): TeamEntity {
        // Fair teams: the smallest team gets the next player, whoever holds the dominator
        const crowd = this.getAlivePlayers().concat(this.bots.bots.map(bot => bot.tank));
        const size = (t: TeamEntity) => crowd.filter(p => p.relationsData.values.team === t).length;
        const smallest = Math.min(...this.teams.map(size));
        const team = this.playerTeamMap.get(client) || randomFrom(this.teams.filter(t => size(t) === smallest));
        this.playerTeamMap.set(client, team);
        return team;
    }

    public spawnPlayer(tank: TankBody, client: Client) {
        const team = this.decideTeam(client);
        TeamEntity.setTeam(team, tank);
        super.spawnPlayer(tank, client);
    }

    public tick(tick: number) {
        const arenaSize = Math.floor(25 * Math.sqrt(Math.max(this.game.clients.size, 1))) * 200;
        if (this.width !== arenaSize || this.height !== arenaSize) this.updateBounds(arenaSize, arenaSize);

        super.tick(tick);
        const owner = this.spike.relationsData.values.team;
        if (!TeamEntity.isTeam(owner) || !Entity.exists(this.spike)) this.holder = null;
        else if (owner !== this.holder) { this.holder = owner; this.heldSince = tick; }
        else if (this.state === ArenaState.OPEN && tick - this.heldSince >= 5 * 60 * 25) {
            neural.gameOver(this, tank => tank.relationsData.values.team === owner);
            this.game.broadcast().u8(ClientBound.Notification).stringNT(`${owner.teamName} HAS WON THE GAME!`).u32(ColorsHexCode[owner.teamData.values.teamColor]).float(-1).stringNT("").send();
            this.state = ArenaState.OVER;
            setTimeout(() => this.close(), 5000);
        }
    }
}

