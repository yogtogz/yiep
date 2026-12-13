// Upgrade menu: 3 per row, scrolls when it would pass the bottom of the screen.
// Must load before game_load.js so it can read the upgrade packet first.
(() => {
    const PACKET = 0x20, NativeSocket = window.WebSocket;
    let socket, tanks = new Map(), colors = {}, state = "";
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
                if (v[0] !== PACKET) return;
                e.stopImmediatePropagation(); // the game itself does not know this packet
                socket = this;
                let at = 1;
                const read = () => {
                    let n = 0, shift = 0, byte;
                    do { byte = v[at++]; n |= (byte & 0x7f) << shift; shift += 7; } while (byte & 0x80);
                    return (n >>> 1) ^ -(n & 1);
                };
                const tank = read(), level = read();
                state = tank + "," + level;
                ready.then(() => { if (state === tank + "," + level) show(tank, level); });
            });
            this.addEventListener("close", () => show(0, -1));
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

    let panel;
    function show(tankId, level) {
        const upgrades = (tanks.get(tankId)?.upgrades || []).map(id => tanks.get(id)).filter(t => t && t.levelRequirement <= level);
        if (!panel) {
            const style = document.createElement("style");
            style.textContent = "#upg{position:fixed;top:8px;left:8px;z-index:50;display:grid;grid-template-columns:repeat(3,clamp(64px,11vmin,100px));gap:6px;max-height:calc(100vh - 140px);overflow-y:auto;scrollbar-width:thin;font:bold 11px Ubuntu,sans-serif}" +
                "#upg:empty{display:none}#upg button{aspect-ratio:1;display:flex;flex-direction:column;align-items:center;padding:3px;border:3px solid #555;border-radius:6px;color:#fff;cursor:pointer;overflow:hidden;text-shadow:0 0 3px #000,0 0 3px #000}" +
                "#upg button:hover{filter:brightness(1.2)}#upg canvas{width:100%;flex:1;min-height:0}";
            panel = document.createElement("div");
            panel.id = "upg";
            for (const type of ["mousedown", "mouseup", "click", "touchstart", "touchend", "wheel"]) panel.addEventListener(type, e => e.stopPropagation());
            document.head.append(style);
            document.body.append(panel);
        }
        const tints = ["#7adbf0", "#8ff06a", "#f08080", "#f0d96c", "#6c96f0", "#c38bf0"];
        panel.replaceChildren(...upgrades.map((def, i) => {
            const button = document.createElement("button"), label = document.createElement("span");
            button.style.background = tints[i % tints.length];
            label.textContent = def.name;
            button.append(draw(def), label);
            button.onclick = () => { button.blur(); send(def.id); };
            return button;
        }));
    }
})();
