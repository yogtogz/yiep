// Upgrade menu, starter picker, Leave/Cheats/Admin buttons and hotkeys (B: god mode, I: entity ID).
// Must load before game_load.js so it can read the upgrade packet first.
(() => {
    const PACKET = 0x20, NativeSocket = window.WebSocket;
    let socket, starters = null, tanks = new Map(), colors = {}, state = "", current = { tank: 0, level: -1, cheat: 0 }, ignored = null;
    const load = () => Promise.all(["api/tanks", "api/colors"].map(u => fetch(u).then(r => r.json()))).then(([t, c]) => {
        t.forEach((d, i) => d && tanks.set(d.id ?? i, d));
        colors = c;
    });
    let ready = load().catch(() => {}), pendingConvert = null;

    window.WebSocket = class extends NativeSocket {
        constructor(...args) {
            super(...args);
            this.addEventListener("message", e => {
                const v = new Uint8Array(e.data);
                if (v[0] !== PACKET && v[0] !== 0x21 && v[0] !== 0x22 && v[0] !== 0x26) return;
                e.stopImmediatePropagation(); // the game itself does not know these packets
                socket = this;
                if (v[0] === 0x21) { // Kick Hammer: browsers only let scripts close tabs they opened
                    window.close();
                    return location.replace("about:blank");
                }
                if (v[0] === 0x26) { // the server's conversion of a tank being edited
                    try { pendingConvert?.(JSON.parse(new TextDecoder().decode(v.subarray(1, v.indexOf(0, 1))))); } catch {}
                    return;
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
                if (level < 0 || tank !== current.tank) ignored = null; // a new tank or a new life offers its upgrades again
                current = { tank, level, cheat };
                if (level < 0) starters = null;
                ready.then(() => {
                    if (state !== tank + "," + level) return;
                    if (tank >= 0) starters = null;
                    show(tank, level);
                    toolbar(level >= 0, cheat);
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

    const shade = (color, k) => "#" + [1, 3, 5].map(i => Math.round(parseInt(color.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");

    /** Everything a tank is made of, bottom layer first, with the body in between (above-body parts come after it). */
    function layers(def) {
        const body = def.bossColor ?? def.bodyColor, bodyColor = hex(body, "#00b2e1"), shapes = def.modern?.shapes || [];
        const out = [], lift = (above, order) => (above ? 1e6 : 0) + (order || 0);
        // a part that spins or stays fixed carries the barrels and parts mounted on it
        const carries = i => i != null && !!shapes[i] && !!(shapes[i].spin || shapes[i].fixed);
        const barrel = (b, distance = b.distance || 0, offset = b.offset) => g => {
            if (b.invisible) return;
            g.save(); g.rotate(b.angle); g.translate(distance, offset);
            const w = b.width / 2, far = b.isTrapezoid ? w * 1.75 : w, start = b.trapezoidDirection ? far : w, end = b.trapezoidDirection ? w : far;
            g.beginPath(); g.moveTo(0, -start); g.lineTo(b.size, -end); g.lineTo(b.size, end); g.lineTo(0, start); g.closePath();
            fill(g, hex(b.color, "#999999")); g.restore();
        };
        const poly = (sides, radius, color, x = 0, y = 0, angle = 0, alpha = 1) => g => {
            g.save(); g.globalAlpha = alpha; g.beginPath();
            if (sides < 3) g.arc(x, y, radius, 0, 7);
            else for (let i = 0; i < sides; i++) { const a = angle + (i + 0.5) * Math.PI * 2 / sides; g.lineTo(x + radius * Math.cos(a), y + radius * Math.sin(a)); }
            g.closePath(); fill(g, color); g.restore();
        };
        const shapePaint = (s, x, y, angle) => poly(s.sides, s.size, hex(s.color ?? body, bodyColor), x, y, angle, s.opacity ?? 1);
        for (const b of def.barrels) if (!carries(b.part)) out.push([lift(b.above, b.order), barrel(b)]);
        shapes.forEach((s, i) => {
            if (carries(s.mountPart)) return;
            if (!carries(i)) return out.push([s.aura ? -1e6 : lift(s.above, s.order), shapePaint(s, s.x, s.y, s.angle)]);
            const kids = [];
            for (const b of def.barrels) if (b.part === i) kids.push([b.order || 0, barrel(b, b.own[0], b.own[1])]);
            shapes.forEach((m, mi) => { if (m.mountPart === i) kids.push([m.order || 0, shapePaint(m, m.lx, m.ly, m.angle)]); });
            kids.sort((a, b) => a[0] - b[0]);
            out.push([lift(s.above, s.order), (g, ticks) => {
                g.save(); g.translate(s.x, s.y); g.rotate((s.angle || 0) + (s.spin || 0) * ticks);
                for (const [order, paint] of kids) if (order <= (s.order || 0)) paint(g);
                shapePaint(s, 0, 0, 0)(g);
                for (const [order, paint] of kids) if (order > (s.order || 0)) paint(g);
                g.restore();
            }]);
        });
        for (const t of def.modern?.turrets || []) out.push([lift(t.above, t.order), g => {
            for (const b of t.barrels.length ? t.barrels : [{ angle: t.angle, offset: 0, size: 40, width: 28 }]) { g.save(); g.translate(t.x, t.y); barrel(b)(g); g.restore(); }
            poly(1, t.size, t.color === -1 ? "#999999" : hex(t.color ?? body, "#999999"), t.x, t.y, 0, t.color === -1 ? 0 : 1)(g);
        }]);
        out.sort((a, b) => a[0] - b[0]);
        const base = [];
        if (/smasher|landmine/.test(def.postAddon)) base.push(poly(6, 57, "#555555"));
        if (def.postAddon === "spike") for (let i = 0; i < 4; i++) base.push(poly(3, 66, "#555555", 0, 0, i * Math.PI / 6));
        const bodyPaint = poly(def.sides, def.sides === 4 ? 46 : def.baseSizeOverride || 50, bodyColor);
        return [...base, ...out.filter(l => l[0] < 1e6).map(l => l[1]), bodyPaint, ...out.filter(l => l[0] >= 1e6).map(l => l[1])];
    }
    const fill = (g, color) => { g.fillStyle = color; g.fill(); g.strokeStyle = shade(color, 0.76); g.stroke(); };

    /** Draws one tank, the same way for the upgrade boxes and the tank editor. */
    function paintDef(canvas, def, turn = 0, ticks = 0, zoom = 1, parts = layers(def)) {
        const size = canvas.width, shapes = def.modern?.shapes || [], g = canvas.getContext("2d");
        let reach = 78;
        for (const b of def.barrels) reach = Math.max(reach, Math.hypot((b.distance || 0) + b.size, Math.abs(b.offset) + b.width));
        for (const s of shapes) reach = Math.max(reach, Math.hypot(s.x, s.y) + s.size);
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, size, size);
        g.translate(size / 2, size / 2);
        g.scale(size * 0.46 / reach * zoom, size * 0.46 / reach * zoom);
        g.rotate(turn);
        g.lineWidth = 7; g.lineJoin = "round";
        for (const paint of parts) paint(g, ticks);
    }

    // One loop turns every visible preview, like the vanilla upgrade boxes
    const previews = new Set();
    let last = 0;
    requestAnimationFrame(function spin(now) {
        requestAnimationFrame(spin);
        if (now - last < 50 || document.hidden) return; // 20 frames a second is plenty for a menu
        last = now;
        for (const p of previews) { if (p.canvas.isConnected) p.render(now / 2600, now / 40); else previews.delete(p); }
    });

    function draw(def) {
        const canvas = document.createElement("canvas"), parts = layers(def);
        canvas.width = canvas.height = 128 * Math.min(1.5, window.devicePixelRatio || 1);
        const render = (turn, ticks) => paintDef(canvas, def, turn, ticks, 1, parts);
        render(0, 0);
        previews.add({ canvas, render });
        return canvas;
    }

    // The game keeps pulling focus back to its canvas, which turned every key typed in my boxes into a game key
    const holdsFocus = node => node && /^(INPUT|SELECT|TEXTAREA)$/.test(node.tagName) && node.closest?.(".ui");
    const nativeFocus = HTMLElement.prototype.focus, nativeBlur = HTMLElement.prototype.blur;
    HTMLElement.prototype.focus = function (...args) {
        if (holdsFocus(document.activeElement) && this !== document.activeElement && !this.closest(".ui")) return;
        return nativeFocus.apply(this, args);
    };
    HTMLElement.prototype.blur = function () {
        if (holdsFocus(this) && !this.leaving) return;
        return nativeBlur.call(this);
    };
    // Escape or Enter hands the keyboard back to the game
    document.addEventListener("keydown", e => {
        if ((e.key === "Escape" || e.key === "Enter") && holdsFocus(e.target)) { e.target.leaving = true; nativeBlur.call(e.target); e.target.leaving = false; }
    }, true);

    const el = (tag, props = {}, ...children) => {
        const node = Object.assign(document.createElement(tag), props);
        node.append(...children);
        return node;
    };
    const CSS = `.ui{position:fixed;z-index:50;font:bold 13px Ubuntu,sans-serif;color:#fff}
.ui *{box-sizing:border-box;font:inherit}.ui b,.ui span,.ui h3{-webkit-text-stroke:3px #333;paint-order:stroke fill}
#upg{top:76px;left:12px;display:grid;grid-template-columns:repeat(3,clamp(72px,12vmin,108px));gap:8px;max-height:calc(100vh - 100px);overflow-y:auto;scrollbar-width:thin;padding:0 4px 4px 0}
#upg.start{top:50%;left:50%;transform:translate(-50%,-50%);grid-template-columns:repeat(3,clamp(96px,17vmin,136px));max-height:86vh}
#upg:empty{display:none}#upg h3{grid-column:1/-1;margin:0;text-align:center;font-size:26px}#upg h4{grid-column:1/-1;margin:0;font-size:15px;-webkit-text-stroke:3px #333;paint-order:stroke fill}
#upg button.card{position:relative;aspect-ratio:1;border:4px solid #444;border-radius:5px;padding:0;cursor:pointer;color:#fff;overflow:hidden;box-shadow:0 2px 0 #0004}
#upg button.card:hover{filter:brightness(1.1)}#upg canvas{position:absolute;inset:0;width:100%;height:100%;padding-bottom:12%}
#upg span{position:absolute;left:0;right:0;bottom:3px;font-size:13px;line-height:1.05;text-align:center}
#upg .ignore{grid-column:1/-1;padding:5px;border:4px solid #444;border-radius:5px;background:#777;color:#fff;cursor:pointer}
#bar{top:12px;left:12px;display:flex;gap:8px}
#bar button{width:52px;height:52px;border:4px solid #444;border-radius:6px;background:#8a8a8a;color:#fff;font-size:24px;cursor:pointer}#bar button:hover{background:#9a9a9a}
#menu{top:76px;left:380px;width:310px;max-height:70vh;overflow:auto;background:#777e;border:4px solid #444;border-radius:6px;padding:10px}
#menu button{margin:3px;padding:6px 10px;border:3px solid #444;border-radius:5px;background:#00b2e1;color:#fff;cursor:pointer}
#menu input{width:calc(50% - 8px);margin:3px;padding:5px;border:3px solid #444;border-radius:5px;background:#eee;color:#222}
#menu .section{margin:8px 0 2px;opacity:.85;border-bottom:2px solid #5558}#menu .cmd{padding:4px 6px;margin:3px 0;background:#6667;border-radius:4px;cursor:pointer}#menu .cmd:hover{background:#00b2e1}
#pw{top:50%;left:50%;transform:translate(-50%,-50%);padding:14px;background:#777e;border:4px solid #444;border-radius:6px;text-align:center}#pw input{margin:8px 0;padding:6px;width:220px;border:3px solid #444;border-radius:5px}`;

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

    let panel, bar, menu, open = "", commandList = null;
    function show(tankId, level) {
        const ids = starters || (tanks.get(tankId)?.upgrades || []).filter(id => tanks.get(id)?.levelRequirement <= level);
        const hidden = !starters && ignored === tankId;
        const list = level < 0 ? [] : ids.map(id => tanks.get(id)).filter(Boolean);
        panel ||= box("upg");
        panel.classList.toggle("start", !!starters);
        const tints = ["#96faf5", "#b4fa96", "#fa9696", "#fae196", "#96b4fa", "#d296fa"];
        if (hidden) { // ignored: one small button brings the upgrades back
            panel.classList.remove("start");
            return panel.replaceChildren(...(list.length ? [el("button", { className: "ignore", textContent: "Show upgrades", onclick: () => { ignored = null; show(tankId, level); } })] : []));
        }
        panel.replaceChildren(...(list.length ? [el(starters ? "h3" : "h4", { textContent: starters ? "Choose your tank" : "Upgrades" })] : []), ...list.map((def, i) => {
            const node = el("button", { className: "card" }, draw(def), el("span", { textContent: def.name }));
            const tint = tints[i % tints.length];
            node.style.background = `linear-gradient(${tint} 50%, ${shade(tint, 0.8)} 50%)`;
            node.onclick = () => { node.blur(); send(def.id); };
            return node;
        }), ...(list.length && !starters ? [el("button", { className: "ignore", textContent: "Ignore", onclick: () => { ignored = tankId; show(tankId, level); } })] : []));
    }

    function toolbar(alive, cheat) {
        bar ||= box("bar");
        if (!cheat || !alive) openMenu("");
        bar.replaceChildren(...(alive ? [button("\u21A9", () => location.reload(), "Leave"),
            ...(cheat ? [button("\u2697", () => openMenu("cheats"), "Cheats"), button("\u26E8", () => openMenu("admin"), "Admin")] : []),
            ...(cheat > 1 ? [button("\u270E", openEditor, "Tank editor")] : [])] : []));
    }

    function openEditor() {
        if (window.openTankEditor) return window.openTankEditor();
        document.head.append(el("script", { src: "editor.js?v=" + Date.now(), onload: () => window.openTankEditor() }));
    }
    const sendText = (type, text) => socket?.readyState === NativeSocket.OPEN && socket.send(new Uint8Array([type, ...new TextEncoder().encode(text), 0]));
    let convertQueue = Promise.resolve(), lastColors = 0;
    window.tankEditorHooks = {
        send: bytes => socket?.readyState === NativeSocket.OPEN && socket.send(new Uint8Array(bytes)), hex, run, box, el, button, paintDef, layers,
        /** Asks the server how a tank in the pack format turns into the one the game uses */
        convert: tank => convertQueue = convertQueue.then(() => new Promise(resolve => {
            const done = def => { if (pendingConvert === done) pendingConvert = null; clearTimeout(timer); resolve(def); };
            const timer = setTimeout(() => done(null), 3000);
            pendingConvert = done;
            sendText(0x25, JSON.stringify(tank));
        })).then(def => { if (def && Date.now() - lastColors > 5000) { lastColors = Date.now(); fetch("api/colors").then(r => r.json()).then(c => { colors = c; }).catch(() => {}); } return def; })
    };

    const menuCommands = () => commandList ??= fetch("api/commands", { cache: "no-store" }).then(r => r.json()).catch(() => []);
    function openMenu(name) {
        open = open === name ? "" : name;
        menu?.remove();
        menu = null;
        if (!open) return;
        menu = box("menu");
        const quick = (text, command) => button(text, () => run(command));
        if (open === "cheats") {
            menu.append(el("b", { textContent: "Cheats" }), el("br"), quick("God mode (B)", "game_godmode"), quick("Level 45", "game_set_level 45"),
                quick("Level 75", "game_set_level 75"), quick("+33 stat points", "game_add_upgrade_points 33"), quick("+1M score", "game_add_score 1000000"),
                quick("Developer tank", "game_set_tank Developer"), quick("Entity ID (I)", "game_get_id"));
            return;
        }
        if (open === "commands") {
            const search = el("input", { placeholder: "Search commands", style: "width:100%" }), results = el("div");
            const fillIn = async () => {
                const wanted = search.value.toLowerCase();
                results.replaceChildren(...(await menuCommands()).filter(c => c.id.includes(wanted)).map(c => el("div", { className: "cmd", onclick: () => { prompt_.value = c.id + " "; prompt_.focus(); } },
                    el("b", { textContent: c.id }), el("small", { textContent: " " + c.usage }), el("br"), el("small", { textContent: c.description }))));
            };
            const prompt_ = el("input", { placeholder: "Command to run", style: "width:calc(100% - 70px)" });
            prompt_.onkeydown = e => { if (e.key === "Enter") { run(prompt_.value); prompt_.value = ""; } };
            search.oninput = fillIn;
            menu.append(el("b", { textContent: "Commands" }), el("br"), search, el("div", {}, prompt_, button("Run", () => { run(prompt_.value); prompt_.value = ""; })), results);
            fillIn();
            return;
        }
        const row = (label, fields, make) => {
            const inputs = fields.map(placeholder => el("input", { placeholder }));
            menu.append(el("div", {}, ...inputs, button(label, () => run(make(...inputs.map(i => i.value.trim()))))));
        };
        const section = title => menu.append(el("div", { className: "section", textContent: title }));
        menu.append(el("b", { textContent: "Admin" }), el("small", { textContent: "  Point at something and press I for its ID" }));
        section("Players and bots");
        row("Set tank of ID", ["ID", "Tank or shape"], (id, tank) => `admin_set_tank_id ${id} ${tank}`);
        row("Set everyone's tank", ["Tank name"], tank => `admin_set_tank_all ${tank}`);
        row("Set xp of ID", ["ID", "Score"], (id, score) => `admin_set_score_id ${id} ${score}`);
        row("Set team", ["Team", "ID (blank: you)"], (team, id) => `admin_set_team ${team} ${id}`);
        section("Spawning");
        row("Spawn", ["Shape or boss", "Count"], (name, count) => `game_spawn ${name.replace(/ /g, "")} ${count || 1}`);
        row("Kill all of name", ["Entity name"], name => `admin_kill_entity ${name}`);
        section("Map");
        row("Map size", ["Size or auto"], size => `arena_size ${size}`);
        row("Shapes", ["Count or auto"], count => `arena_shapes ${count}`);
        row("Bosses", ["on, off, minutes, auto"], value => `arena_bosses ${value}`);
        row("Bots", ["Count or auto"], count => `arena_bots ${count}`);
        row("Announce", ["Message"], text => `game_announce "${text}"`);
        menu.append(quick("Kill all", "admin_kill_all"), quick("Close arena", "admin_close_arena"), button("Command list", () => openMenu("commands")), quick("Console", "con_toggle"));
    }

    // Password box (Ctrl + Windows key + `)
    function askPassword() {
        if (document.getElementById("pw")) return;
        const dialog = box("pw"), input = el("input", { type: "password", placeholder: "Password", autocomplete: "off" });
        const submit = () => { sendText(0x27, input.value); dialog.remove(); };
        input.onkeydown = e => { if (e.key === "Enter") submit(); if (e.key === "Escape") dialog.remove(); };
        dialog.append(el("b", { textContent: "Password" }), el("br"), input, el("br"), button("OK", submit), button("Cancel", () => dialog.remove()));
        setTimeout(() => input.focus());
    }

    // Menus can also be driven from the game's command box
    const localCommand = text => {
        const [name, arg] = text.trim().split(/\s+/);
        if (name === "close_menu") { openMenu(""); window.closeTankEditor?.(); return true; }
        if (name === "open_menu") { if (arg === "editor") openEditor(); else if (["cheats", "admin", "commands"].includes(arg)) { open = ""; openMenu(arg); } else if (arg === "password") askPassword(); return true; }
        return false;
    };
    const hookInput = setInterval(() => {
        if (!window.input?.execute || window.input.execute.hooked) return;
        const original = window.input.execute;
        window.input.execute = function (text) { return localCommand(String(text)) || original.apply(this, arguments); };
        window.input.execute.hooked = true;
        clearInterval(hookInput);
    }, 500);

    // Hotkeys work whenever a tank is alive, unless a text box is in use
    let mHeld = false;
    window.addEventListener("keyup", e => { if (e.code === "KeyM") mHeld = false; }, true);
    window.addEventListener("keydown", e => {
        if (e.ctrlKey && e.metaKey && e.code === "Backquote") { e.preventDefault(); return askPassword(); }
        const typing = document.getElementById("textInputContainer")?.style.display === "block" || (e.target.tagName === "INPUT" && e.target.closest(".ui"));
        if (e.repeat || e.ctrlKey || e.metaKey || typing || current.level < 0) return;
        if (e.code === "KeyM") mHeld = true;
        const digit = /^(?:Digit|Numpad)([1-8])$/.exec(e.code);
        if (mHeld && digit) socket?.send(new Uint8Array([0x28, ((8 - +digit[1]) << 1)])); // all the points you can into that stat
        if (!current.cheat) return;
        if (e.code === "KeyB") run("game_godmode");
        if (e.code === "KeyI") run("game_get_id");
    }, true);

    // Spectators zoom with the wheel
    let zoom = 0;
    window.addEventListener("wheel", e => {
        if (tanks.get(current.tank)?.name !== "Spectator" || e.target.closest?.(".ui")) return;
        zoom += e.deltaY > 0 ? 1 : -1;
        let n = ((zoom << 1) ^ (zoom >> 31)) >>> 0;
        const bytes = [0x24];
        do { bytes.push((n & 0x7f) | (n > 0x7f ? 0x80 : 0)); n >>>= 7; } while (n);
        socket?.send(new Uint8Array(bytes));
    }, { passive: true });
})();
