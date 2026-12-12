import GameServer from "../../Game";
import ArenaEntity from "../../Native/Arena";
import Client from "../../Client";
import TankBody from "../../Entity/Tank/TankBody";
import { TeamEntity } from "../../Entity/Misc/TeamEntity";
import { Color, NameFlags } from "../../Const/Enums";
import { randomFrom } from "../../util";

import ShapeManager from "../../Misc/ShapeManager";
import Dominator from "../../Entity/Misc/Dominator";
import TeamBase from "../../Entity/Misc/TeamBase";
import { SandboxShapeManager } from "../Sandbox";

const TEAM_COLORS = [Color.TeamBlue, Color.TeamRed, Color.TeamGreen, Color.TeamPurple];

export default class DomTestArena extends ArenaEntity {
    static override GAMEMODE_ID: string = "spike";
    protected shapes: ShapeManager = new SandboxShapeManager(this);

    public teams: TeamEntity[] = [];
    public playerTeamMap: WeakMap<Client, TeamEntity> = new WeakMap();

    public constructor(game: GameServer) {
        super(game);

        this.updateBounds(2500, 2500);

        for (const teamColor of TEAM_COLORS) {
            this.teams.push(new TeamEntity(this.game, teamColor));
        }

        const spike = new Dominator(this, new TeamBase(game, this, 0, 0, 750, 750, false));
        spike.nameData.flags &= ~NameFlags.hiddenName;
    }

    public decideTeam(client: Client): TeamEntity {
        const team = this.playerTeamMap.get(client) || randomFrom(this.teams);
        this.playerTeamMap.set(client, team);
        return team;
    }

    public spawnPlayer(tank: TankBody, client: Client) {
        const team = this.decideTeam(client);
        TeamEntity.setTeam(team, tank);
        super.spawnPlayer(tank, client);
    }

    public tick(tick: number) {
        const arenaSize = Math.floor(25 * Math.sqrt(Math.max(this.game.clients.size, 1))) * 100;
        if (this.width !== arenaSize || this.height !== arenaSize) this.updateBounds(arenaSize, arenaSize);

        super.tick(tick);
    }
}
