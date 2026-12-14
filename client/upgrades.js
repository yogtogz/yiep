// Upgrade menu, starter picker, Leave/Cheats/Admin buttons and hotkeys (B: god mode, I: entity ID).
// Must load before game_load.js so it can read the upgrade packet first.
(() => {
    const PACKET = 0x20, NativeSocket = window.WebSocket;
    let socket, starters = null, tanks = new Map(), colors = {}, state = "";
    const load = () => Promise.all(["api/tanks", "api/colors"].map(u => fetch(u).then(r => r.json()))).then(([t, c]) => {
        t.forEach((d, i) => d && tanks.set(d.id ?? i, d));
        colors = c;
    });
    let ready = load().catch(() => {});

    window.WebSocket = class extends NativeSocket {
        constructor(...args) {
            super(...args);
            this.addEventListener("message", e => {
                const v = new Uint8Array(e.data);
                if (v[0] !== PACKET && v[0] !== 0x21 && v[0] !== 0x22) return;
                e.stopImmediatePropagation(); // the game itself does not know these packets
                socket = this;
                if (v[0] === 0x21) { // Kick Hammer: browsers only let scripts close tabs they opened
                    window.close();
                    return location.replace("about:blank");
                }
                let at = 1;
                const read = () => {
                    let n = 0, shift = 0, byte;
                    do { byte = v[at++]; n |= (byte & 0x7f) << shift; shift += 7; } while (byte & 0x80);
                    return n >>> 0;
                };
                const signed = () => { const n = read(); return (n >>> 1) ^ -(n & 1); };
                if (v[0] === 0x22) {
                    const ids = Array.from({ length: read() }, signed);
                    starters = ids;
                    ready.then(() => show(0, 0));
                    return;
                }
                const tank = signed(), level = signed(), cheat = signed();
                state = tank + "," + level;
                if (level < 0) starters = null;
                ready.then(() => {
                    if (state !== tank + "," + level) return;
                    if (tank >= 0) starters = null;
                    show(tank, level);
                    toolbar(level >= 0, !!cheat);
                });
            });
            this.addEventListener("close", () => { starters = null; show(0, -1); toolbar(false); });
        }
    };

    const send = id => {
        const bytes = [PACKET];
        let n = ((id << 1) ^ (id >> 31)) >>> 0;
        do { bytes.push((n & 0x7f) | (n > 0x7f ? 0x80 : 0)); n >>>= 7; } while (n);
        if (socket?.readyState === NativeSocket.OPEN) socket.send(new Uint8Array(bytes));
    };

    const hex = (id, fallback) => colors[id] !== undefined ? "#" + colors[id].toString(16).padStart(6, "0") : fallback;

    function draw(def) {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 160;
        const g = canvas.getContext("2d");
        const shapes = def.modern?.shapes || [], turrets = def.modern?.turrets || [];
        let reach = 70;
        for (const b of def.barrels) reach = Math.max(reach, Math.hypot((b.distance || 0) + b.size, Math.abs(b.offset) + b.width / 2));
        for (const s of shapes) reach = Math.max(reach, Math.hypot(s.x, s.y) + s.size);
        g.translate(80, 80);
        g.scale(74 / reach, 74 / reach);
        g.lineWidth = 6;
        g.lineJoin = "round";
        g.strokeStyle = "#555";
        const paint = fill => { g.fillStyle = fill; g.fill(); g.stroke(); };
        const poly = (sides, radius, fill, x = 0, y = 0, angle = 0) => {
            g.beginPath();
            if (sides < 3) g.arc(x, y, radius, 0, 7);
            else for (let i = 0; i < sides; i++) {
                const a = angle + (i + 0.5) * Math.PI * 2 / sides;
                g.lineTo(x + radius * Math.cos(a), y + radius * Math.sin(a));
            }
            g.closePath();
            paint(fill);
        };
        const barrel = b => {
            g.save();
            g.rotate(b.angle);
            g.translate(b.distance || 0, b.offset);
            const w = b.width / 2, far = b.isTrapezoid ? w * 1.75 : w;
            const start = b.trapezoidDirection ? far : w, end = b.trapezoidDirection ? w : far;
            g.beginPath();
            g.moveTo(0, -start); g.lineTo(b.size, -end); g.lineTo(b.size, end); g.lineTo(0, start);
            g.closePath();
            paint(hex(b.color, "#999"));
            g.restore();
        };
        const body = def.bossColor ?? def.bodyColor;
        const bodyColor = hex(body, "#00b2e1");
        const shape = s => poly(s.sides, s.size, hex(s.color ?? body, bodyColor), s.x, s.y, s.angle);
        if (/smasher|landmine/.test(def.postAddon)) poly(6, 57, "#555");
        if (def.postAddon === "spike") for (let i = 0; i < 4; i++) poly(3, 66, "#555", 0, 0, i * Math.PI / 6);
        shapes.filter(s => !s.above).forEach(shape);
        def.barrels.forEach(barrel);
        const radius = def.sides === 4 ? 46 : def.baseSizeOverride || 50;
        poly(def.sides, radius, bodyColor);
        shapes.filter(s => s.above).forEach(shape);
        for (const t of turrets) {
            for (const b of t.barrels.length ? t.barrels : [{ angle: t.angle, offset: 0, size: 40, width: 28 }]) {
                g.save(); g.translate(t.x, t.y); barrel(b); g.restore();
            }
            poly(1, t.size, "#999", t.x, t.y);
        }
        if (/auto/.test(def.postAddon)) poly(1, 20, "#999");
        return canvas;
    }

    const el = (tag, props = {}, ...children) => {
        const node = Object.assign(document.createElement(tag), props);
        node.append(...children);
        return node;
    };
    const CSS = `.ui{position:fixed;z-index:50;font:bold 13px Ubuntu,sans-serif;color:#fff}
.ui *{box-sizing:border-box;font:inherit}.ui b,.ui span,.ui h3{-webkit-text-stroke:3px #333;paint-order:stroke fill}
#upg{top:70px;left:12px;display:grid;grid-template-columns:repeat(3,clamp(70px,12vmin,104px));gap:8px;max-height:calc(100vh - 290px);min-height:110px;overflow-y:auto;scrollbar-width:thin}
#upg.start{top:50%;left:50%;transform:translate(-50%,-50%);grid-template-columns:repeat(3,clamp(90px,16vmin,130px));max-height:80vh}
#upg:empty{display:none}#upg h3{grid-column:1/-1;margin:0;text-align:center;font-size:24px}
#upg button{position:relative;aspect-ratio:1;border:4px solid #555;border-radius:6px;padding:0;cursor:pointer;color:#fff;overflow:hidden}
#upg button:hover{filter:brightness(1.12)}#upg canvas{width:100%;height:100%;object-fit:contain;padding:8px 8px 14px}
#upg span{position:absolute;left:0;right:0;bottom:2px;font-size:12px;line-height:1.1;text-align:center}
#bar{top:8px;left:12px;display:flex;gap:8px}
#bar button{width:54px;height:54px;border:4px solid #555;border-radius:8px;background:#999;color:#fff;font-size:24px;cursor:pointer}
#menu{top:70px;left:370px;width:300px;max-height:70vh;overflow:auto;background:#777e;border:4px solid #555;border-radius:8px;padding:10px}
#menu button{margin:3px;padding:6px 10px;border:3px solid #555;border-radius:6px;background:#00b2e1;color:#fff;cursor:pointer}
#menu input{width:calc(50% - 8px);margin:3px;padding:5px;border:3px solid #555;border-radius:6px;background:#eee;color:#222}`;

    // Keep clicks on the menus from shooting in the game
    const box = (id, parent = document.body) => {
        const node = el("div", { id, className: "ui" });
        for (const type of ["mousedown", "mouseup", "click", "touchstart", "touchend", "wheel", "keydown", "keyup"]) node.addEventListener(type, e => e.stopPropagation());
        if (!document.getElementById("ui-css")) document.head.append(el("style", { id: "ui-css", textContent: CSS }));
        parent.append(node);
        return node;
    };
    const run = command => window.input?.execute(command);
    const button = (text, action, title = text) => el("button", { textContent: text, title, onclick: e => { e.target.blur(); action(); } });

    let panel, bar, menu, open = "";
    function show(tankId, level) {
        const ids = starters || (tanks.get(tankId)?.upgrades || []).filter(id => tanks.get(id)?.levelRequirement <= level);
        const list = level < 0 ? [] : ids.map(id => tanks.get(id)).filter(Boolean);
        panel ||= box("upg");
        panel.classList.toggle("start", !!starters);
        const tints = ["#96faf5", "#b4fa96", "#fa9696", "#fae196", "#96b4fa", "#d296fa"];
        panel.replaceChildren(...(starters && list.length ? [el("h3", { textContent: "Choose your tank" })] : []), ...list.map((def, i) => {
            const node = el("button", {}, draw(def), el("span", { textContent: def.name }));
            const tint = tints[i % tints.length];
            node.style.background = `linear-gradient(${tint} 50%, color-mix(in srgb, ${tint} 75%, #000) 50%)`;
            node.onclick = () => { node.blur(); send(def.id); };
            return node;
        }));
    }

    function toolbar(alive, cheat) {
        bar ||= box("bar");
        if (!cheat) openMenu("");
        bar.replaceChildren(...(alive ? [button("\u21A9", () => location.reload(), "Leave"),
            ...(cheat ? [button("\u2697", () => openMenu("cheats"), "Cheats"), button("\u26E8", () => openMenu("admin"), "Admin")] : [])] : []));
        if (!alive) openMenu("");
    }

    function openMenu(name) {
        open = open === name ? "" : name;
        menu?.remove();
        menu = null;
        if (!open) return;
        menu = box("menu");
        const quick = (text, command) => button(text, () => run(command));
        if (open === "cheats") {
            menu.append(el("b", { textContent: "Cheats" }), el("br"), quick("God mode (B)", "game_godmode"), quick("Level 45", "game_set_level 45"),
                quick("Level 75", "game_set_level 75"), quick("+33 stat points", "game_add_upgrade_points 33"), quick("+1M score", "game_set_score 1000000"),
                quick("Developer tank", "game_set_tank Developer"), quick("Entity ID (I)", "game_get_id"));
            return;
        }
        const row = (label, fields, make) => {
            const inputs = fields.map(placeholder => el("input", { placeholder }));
            menu.append(el("div", {}, ...inputs, button(label, () => run(make(...inputs.map(i => i.value.trim()))))));
        };
        menu.append(el("b", { textContent: "Admin (point at something and press I for its ID)" }));
        row("Set tank of ID", ["ID", "Tank name"], (id, tank) => `admin_set_tank_id ${id} ${tank}`);
        row("Set everyone's tank", ["Tank name"], tank => `admin_set_tank_all ${tank}`);
        row("Spawn", ["Shape or boss", "Count"], (name, count) => `game_spawn ${name.replace(/ /g, "")} ${count || 1}`);
        row("Kill all of name", ["Entity name"], name => `admin_kill_entity ${name}`);
        row("Announce", ["Message"], text => `game_announce "${text}"`);
        row("Run command", ["Any command"], command => command);
        menu.append(quick("Kill all", "admin_kill_all"), quick("Close arena", "admin_close_arena"), quick("Show console", "con_toggle"));
    }

    window.addEventListener("keydown", e => {
        if (e.repeat || e.ctrlKey || e.metaKey || e.target.tagName === "INPUT" || !bar?.childElementCount) return;
        if (e.code === "KeyB") run("game_godmode");
        if (e.code === "KeyI") run("game_get_id");
    }, true);
})();
