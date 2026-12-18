import DevTankDefinitions from "./Const/DevTankDefinitions";
import * as fs from "fs";
import { App, SHARED_COMPRESSOR, WebSocket, WebSocketBehavior } from "uWebSockets.js";
import Client, { ClientWrapper } from "./Client";
import * as config from "./config"
import * as util from "./util";
import GameServer from "./Game";
import TankDefinitions from "./Const/TankDefinitions";
import Achievements from "./Const/Achievements";
import { commandDefinitions } from "./Const/Commands";
import { ColorsHexCode } from "./Const/Enums";

import FFAArena from "./Gamemodes/FFA"
import Teams2Arena from "./Gamemodes/Team2"
import Teams4Arena from "./Gamemodes/Team4"
import MazeArena from "./Gamemodes/Maze"
import SurvivalArena from "./Gamemodes/Survival"
import MothershipArena from "./Gamemodes/Mothership"
import DominationArena from "./Gamemodes/Domination"
import TagArena from "./Gamemodes/Tag"
import SandboxArena from "./Gamemodes/Sandbox"
import BallArena from "./Gamemodes/Misc/Ball"
import DomTestArena from "./Gamemodes/Misc/DomTest"
import FactoryTestArena from "./Gamemodes/Misc/FactoryTest"
import JungleArena from "./Gamemodes/Misc/Jungle"
import TestingArena from "./Gamemodes/Misc/Testing"
const PORT = config.serverPort;
const ENABLE_API = config.enableApi && config.apiLocation;
const ENABLE_CLIENT = config.enableClient && config.clientLocation && fs.existsSync(config.clientLocation);

if (ENABLE_API) util.log(`Rest API hosting is enabled and is now being hosted at /${config.apiLocation}`);
if (ENABLE_CLIENT) util.log(`Client hosting is enabled and is now being hosted from ${config.clientLocation}`);

export const bannedClients = new Set<string>();
const connections = new Map<string, number>();
const allClients = new Set<Client>();
const app = App({});

app.ws("/*", {
    compression: SHARED_COMPRESSOR,
    sendPingsAutomatically: true,
    maxPayloadLength: config.wssMaxMessageSize,
    idleTimeout: 120,
    upgrade: (res, req, context) => {
        res.upgrade({ client: null, ipAddress: "", gamemode: req.getUrl().slice(1) } as ClientWrapper,
            req.getHeader('sec-websocket-key'),
            req.getHeader('sec-websocket-protocol'),
            req.getHeader('sec-websocket-extensions'),
            context);
    },
    open: (ws: WebSocket<ClientWrapper>) => {
        const ipAddress = Buffer.from(ws.getRemoteAddressAsText()).toString();
        let conns = 0;
        if (connections.has(ipAddress)) conns = connections.get(ipAddress) as number;
        if (conns >= config.connectionsPerIp || bannedClients.has(ipAddress)) {
            return ws.close();
        }
        connections.set(ipAddress, conns + 1);
        const game = GameServer.games.find(({ gamemode }) => gamemode === ws.getUserData().gamemode);
        if (!game) {
            return ws.close();
        }
        const client = new Client(ws, game);
        allClients.add(client);
        ws.getUserData().ipAddress = ipAddress;
        ws.getUserData().client = client;
    },
    message: (ws: WebSocket<ClientWrapper>, message, isBinary) => {
        const {client} = ws.getUserData();
        if (!client) throw new Error("Unexistant client for websocket");
        client.onMessage(message, isBinary);
    },
    close: (ws: WebSocket<ClientWrapper>, code, message) => {
        const {client, ipAddress} = ws.getUserData();
        if (client) {
            connections.set(ipAddress, connections.get(ipAddress) as number - 1);
            client.onClose(code, message);
            allClients.delete(client);
        }
    }
} as WebSocketBehavior<ClientWrapper>);

app.get("/*", (res, req) => {
    util.saveToVLog("Incoming request to " + req.getUrl());
    res.onAborted(() => {});
    if (ENABLE_API && req.getUrl().startsWith(`/${config.apiLocation}`)) {
        switch (req.getUrl().slice(config.apiLocation.length + 1)) {
            case "/":
                res.writeStatus("200 OK").end();
                return;
            case "/tanks":
                res.writeStatus("200 OK").end(JSON.stringify([...TankDefinitions, ...DevTankDefinitions]));
                return;
            case "/rawtanks": { // pack-format tanks for the tank editor
                let raw: any[] = [];
                try { raw = JSON.parse(fs.readFileSync("src/Const/TankDefinitions.json", "utf8")).filter((t: any) => t && !t.stats); } catch {}
                res.writeStatus("200 OK").end(JSON.stringify(raw));
                return;
            }
            case "/servers":
                res.writeStatus("200 OK").end(JSON.stringify(GameServer.games.map(({ gamemode, name }) => ({ gamemode, name }))));
                return;
            case "/commands":
                res.writeStatus("200 OK").end(JSON.stringify(config.enableCommands ? Object.values(commandDefinitions) : []));
                return;
            case "/colors":
                res.writeStatus("200 OK").end(JSON.stringify(ColorsHexCode));
                return;
            case "/achievements":
                res.writeStatus("200 OK").end(JSON.stringify(Achievements));
                return;
        }
    }

        if (ENABLE_CLIENT) {
        let file: string | null = null;
        let contentType = "text/html; charset=utf-8";
        switch (req.getUrl()) {
            case "/":
                file = config.clientLocation + "/index.html";
                contentType = "text/html; charset=utf-8";
                break;
            case "/game_load.js":
                file = config.clientLocation + "/game_load.js";
                contentType = "application/javascript; charset=utf-8";
                break;
            case "/input.js":
                file = config.clientLocation + "/input.js";
                contentType = "application/javascript; charset=utf-8";
                break;
            case "/dma.js":
                file = config.clientLocation + "/dma.js";
                contentType = "application/javascript; charset=utf-8";
                break;
            case "/config.js":
                file = config.clientLocation + "/config.js";
                contentType = "application/javascript; charset=utf-8";
                break;
            case "/game.wasm":
                file = config.clientLocation + "/game.wasm";
                contentType = "application/wasm";
                break;
            case "/editor.js":
                        file = config.clientLocation + "/editor.js";
                        contentType = "application/javascript; charset=utf-8";
                        break;
                    case "/upgrades.js":
                        file = config.clientLocation + "/upgrades.js";
                        contentType = "application/javascript; charset=utf-8";
                        break;
                    case "/convert.html":
                file = config.clientLocation + "/convert.html";
                break;
        }

        res.writeHeader("Content-Type", contentType);
        res.writeHeader("Cache-Control", "no-store");

        if (file && fs.existsSync(file)) {
            res.writeStatus("200 OK").end(fs.readFileSync(file));
            return;
        }

        res.writeStatus("404 Not Found").end(fs.readFileSync(config.clientLocation + "/404.html"));
        return;
    }
});

app.listen(PORT, (success) => {
    if (!success) throw new Error("Server failed");

    util.log(`Listening on port ${PORT}`);

    // RULES(0): No two game servers should share the same endpoint
    //
    // NOTES(0): As of now, both servers run on the same process (and thread) here
    const ffa = new GameServer(FFAArena, "FFA");
    const team2 = new GameServer(Teams2Arena, "2 Teams");
    const team4 = new GameServer(Teams4Arena, "4 Teams");
    const maze = new GameServer(MazeArena, "Maze");
    const survival = new GameServer(SurvivalArena, "Survival");
    const mothership = new GameServer(MothershipArena, "Mothership");
    const domination = new GameServer(DominationArena, "Domination");
    const tag = new GameServer(TagArena, "Tag");
    const sandbox = new GameServer(SandboxArena, "Sandbox");
    //const ball = new GameServer(BallArena, "Ball (Exp)");
    const domtest = new GameServer(DomTestArena, "Dominator Battle");
    //const factorytest = new GameServer(FactoryTestArena, "FactoryTest (Exp)");
    const jungle = new GameServer(JungleArena, "The Jungle");
    const testing = new GameServer(TestingArena, "Test");

    util.saveToLog("Servers up", "All servers booted up.", 0x37F554);
    util.log("Dumping endpoint -> gamemode routing table");
    for (const game of GameServer.games) console.log("> " + `localhost:${config.serverPort}/${game.gamemode}`.padEnd(40, " ") + " -> " + game.name);
});

process.on("uncaughtException", (error) => {
    util.saveToLog("Uncaught Exception", '```\n' + error.stack + '\n```', 0xFF0000);

    throw error;
});

