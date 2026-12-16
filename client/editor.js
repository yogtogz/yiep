// Tank editor (maximum access only). Edits tanks in the pack format and saves them straight into TankDefinitions.json.
(() => {
    const { send, hex, run, box, el, button } = window.tankEditorHooks;
    const NUM = "num", DEG = "deg", BOOL = "bool", TEXT = "text", COLOR = "color", IDS = "ids";
    // [path, kind, label, placeholder or choices]
    const SCHEMA = {
        tank: [["name", TEXT, "Name"], ["helpText", TEXT, "Tip"], ["minLevel", NUM, "Unlocks at level", 0], ["upgradesFrom", IDS, "Upgrades from (names, comma separated)"], ["advancesInto", IDS, "Upgrades into (names)"],
            ["baseHealth", NUM, "Base health", 50], ["baseBodyDamage", NUM, "Body damage", 5], ["speedMultiplier", NUM, "Move speed x", 1], ["zoomMultiplier", NUM, "Field of view x", 1], ["knockbackMultiplier", NUM, "Knockback x", 1],
            ["scopeDistance", NUM, "Right-click scope", 0], ["body.sides", NUM, "Body sides (0 = circle)", 0], ["body.size", NUM, "Body size", 50], ["body.color", COLOR, "Body color"], ["body.spinSpeed", NUM, "Auto rotate", 0],
            ["invisibility.enabled", BOOL, "Invisible when still"], ["statsMaxLevel", "stats", "Max per stat (8 numbers)"], ["statNames", "stats", "Stat names (8, blank = default)"]],
        barrels: [["angle", DEG, "Angle  deg", 0], ["offset", NUM, "Offset", 0], ["distance", NUM, "Length", 95], ["startDistance", NUM, "Gap", 0], ["heightMultiplier", NUM, "Width at base x", 1], ["muzzleScale", NUM, "Width at tip / base", 1],
            ["color", COLOR, "Color"], ["bulletType", "enum", "Fires", ["bullet", "drone", "trap", "none"]], ["projectile", NUM, "Projectile #"], ["reloadMultiplier", NUM, "Reload x", 1], ["recoilMultiplier", NUM, "Recoil x", 1], ["delay", NUM, "Fire delay", 0],
            ["damageMultiplier", NUM, "Damage x", 1], ["penetrationMultiplier", NUM, "Penetration x", 1], ["speedMultiplier", NUM, "Bullet speed x", 1], ["bulletSizeMultiplier", NUM, "Bullet size x", 1], ["spreadMultiplier", NUM, "Spread x", 1],
            ["lifetime", NUM, "Lifetime"], ["numBullets", NUM, "Bullets per shot", 1], ["numDrones", NUM, "Drone count"], ["order", NUM, "Layer order", 0], ["flags.forceFire", BOOL, "Always fire"], ["flags.firesOnSecondary", BOOL, "Fires on right click"],
            ["flags.aboveBody", BOOL, "Above the body"], ["invisible", BOOL, "Invisible"], ["mount", NUM, "Mounted on barrel #"], ["mountPart", NUM, "Mounted on part #"], ["mountTurret", NUM, "Belongs to turret #"]],
        bodyShapes: [["sides", NUM, "Sides (0 = circle)", 0], ["size", NUM, "Size", 50], ["xOffset", NUM, "Offset X", 0], ["yOffset", NUM, "Offset Y", 0], ["angle", DEG, "Angle  deg", 0], ["spinSpeed", NUM, "Spin speed", 0], ["fixedRotation", BOOL, "Fixed rotation"],
            ["color", COLOR, "Color"], ["order", NUM, "Layer order", 0], ["aboveBody", BOOL, "Above the body"], ["star", BOOL, "Star"], ["collidable", BOOL, "Hitbox"], ["health", NUM, "Own health (blank: hits go to tank)"], ["damage", NUM, "Damage x", 1],
            ["knockback", NUM, "Knockback x", 1], ["showHealth", BOOL, "Health bar"], ["unbreakable", BOOL, "Unbreakable"], ["mountPart", NUM, "Attached to part #"], ["aura.kind", "enum", "Aura", ["damage", "heal", "push", "pull"]],
            ["aura.amount", NUM, "Per pulse"], ["aura.every", NUM, "Every (s)", 0.5], ["aura.hitsShots", BOOL, "Also hits bullets"], ["aura.when", "enum", "Active", ["always", "shooting", "idle"]]],
        turrets: [["xOffset", NUM, "Offset X", 0], ["yOffset", NUM, "Offset Y", 0], ["angle", DEG, "Angle  deg", 0], ["baseSize", NUM, "Base size", 25], ["color", COLOR, "Base color"], ["order", NUM, "Layer order", 0], ["aboveBody", BOOL, "Above the body"]],
        projectiles: [["name", TEXT, "Name"], ["sides", NUM, "Sides (0 = circle)"], ["spin", NUM, "Spin"], ["color", COLOR, "Color"], ["burst.onSecondary", BOOL, "Bursts on right click"], ["burst.onDestroyed", BOOL, "Bursts when destroyed"], ["burst.onExpire", BOOL, "Bursts when it expires"]]
    };
    const LISTS = [["barrels", "Barrel"], ["bodyShapes", "Body part"], ["turrets", "Turret"], ["projectiles", "Projectile"]];

    const get = (o, path) => path.split(".").reduce((v, k) => v?.[k], o);
    const set = (o, path, value) => {
        const keys = path.split("."), last = keys.pop();
        const chain = [o];
        for (const k of keys) chain.push((chain.at(-1)[k] ??= {}));
        if (value === undefined || value === "" || Number.isNaN(value)) delete chain.at(-1)[last]; else chain.at(-1)[last] = value;
        for (let i = keys.length; i > 0; --i) if (!Object.keys(chain[i]).length) delete chain[i - 1][keys[i - 1]];
    };

    let tanks = [], names = new Map(), refs = new Map(), tank = null, panel, preview, dirty = false;
    const blank = () => ({ name: "New tank", minLevel: 0, body: { sides: 0 }, barrels: [{ distance: 95 }], bodyShapes: [], turrets: [], projectiles: [] });

    function drawPreview() {
        const g = preview.getContext("2d"), size = preview.width;
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, size, size);
        if (!tank) return;
        const bodyColor = hex(typeof tank.body?.color === "number" ? tank.body.color : 2, "#00b2e1"), colorOf = (c, fallback) => typeof c === "string" && c.startsWith("#") ? c.slice(0, 7) : typeof c === "number" ? hex(c, fallback) : fallback;
        const shapes = tank.bodyShapes || [];
        let reach = 90;
        for (const b of tank.barrels || []) reach = Math.max(reach, Math.hypot((b.startDistance || 0) + (b.distance ?? 95) + Math.abs(b.offset || 0), 0) + 40);
        for (const s of shapes) reach = Math.max(reach, Math.hypot(s.xOffset || 0, s.yOffset || 0) + (s.size ?? 50));
        g.translate(size / 2, size / 2); g.scale(size * 0.45 / reach, size * 0.45 / reach); g.lineWidth = 6; g.lineJoin = "round";
        const paint = color => { g.fillStyle = color; g.fill(); g.strokeStyle = "#0006"; g.stroke(); };
        const poly = (sides, r, x, y, a) => { g.beginPath(); if (sides < 3) g.arc(x, y, r, 0, 7); else for (let i = 0; i < sides; ++i) g.lineTo(x + r * Math.cos(a + (i + 0.5) * Math.PI * 2 / sides), y + r * Math.sin(a + (i + 0.5) * Math.PI * 2 / sides)); g.closePath(); };
        const items = [];
        const mounted = i => shapes[i] ? [shapes[i].xOffset || 0, shapes[i].yOffset || 0] : [0, 0];
        for (const b of tank.barrels || []) if (b.mountTurret == null) items.push([(b.flags?.aboveBody ? 1e6 : 0) + (b.order || 0), () => {
            if (b.invisible) return;
            const w = 21 * (b.heightMultiplier ?? 1), tip = w * (b.muzzleScale ?? 1), [mx, my] = b.mountPart != null ? mounted(b.mountPart) : [0, 0];
            g.save(); g.translate(mx, my); g.rotate(b.angle || 0); g.translate(b.startDistance || 0, b.offset || 0);
            g.beginPath(); g.moveTo(0, -w); g.lineTo(b.distance ?? 95, -tip); g.lineTo(b.distance ?? 95, tip); g.lineTo(0, w); g.closePath(); paint(colorOf(b.color, "#999999")); g.restore();
        }]);
        shapes.forEach(s => items.push([s.aura ? -1e6 : (s.aboveBody ? 1e6 : 0) + (s.order || 0), () => {
            const [mx, my] = s.mountPart != null ? mounted(s.mountPart) : [0, 0];
            g.globalAlpha = s.aura ? 0.25 : 1; poly(s.sides ?? 0, s.size ?? 50, (s.xOffset || 0) + mx, (s.yOffset || 0) + my, s.angle || 0); paint(colorOf(s.color, bodyColor)); g.globalAlpha = 1;
        }]));
        (tank.turrets || []).forEach(t => items.push([(t.aboveBody === false ? 0 : 1e6) + (t.order || 0), () => { poly(0, t.baseSize ?? 25, t.xOffset || 0, t.yOffset || 0, 0); paint(colorOf(t.color, "#999999")); }]));
        items.sort((a, b) => a[0] - b[0]);
        for (const [, f] of items.filter(i => i[0] < 1e6)) f();
        poly(tank.body?.sides ?? 0, tank.body?.size ?? 50, 0, 0, 0); paint(bodyColor);
        for (const [, f] of items.filter(i => i[0] >= 1e6)) f();
    }

    function field([path, kind, label, extra], item) {
        const value = get(item, path);
        const on = () => { dirty = true; drawPreview(); };
        let input;
        if (kind === BOOL) input = el("input", { type: "checkbox", checked: !!value, onchange: e => { set(item, path, e.target.checked || undefined); on(); } });
        else if (kind === "enum") input = el("select", { onchange: e => { set(item, path, e.target.value); on(); } }, el("option", { value: "" , textContent: "-" }), ...extra.map(v => el("option", { value: v, textContent: v, selected: v === value })));
        else if (kind === "stats") input = el("span", {}, ...Array.from({ length: 8 }, (_, i) => el("input", { style: "width:11%", value: value?.[i] ?? "", onchange: e => { const arr = Array.from({ length: 8 }, (_, k) => item[path]?.[k] ?? (path === "statNames" ? "" : 7)); arr[i] = path === "statNames" ? e.target.value : +e.target.value; set(item, path, arr); on(); } })));
        else if (kind === IDS) input = el("input", { value: (value || []).map(r => names.get(r) ?? r).join(", "), onchange: e => { set(item, path, e.target.value.split(",").map(s => s.trim()).filter(Boolean).map(s => refs.get(s.toLowerCase()) ?? +s).filter(v => v === v)); on(); } });
        else input = el("input", { value: kind === DEG && value != null ? +(value * 180 / Math.PI).toFixed(3) : (typeof value === "number" || typeof value === "string" ? value : ""), placeholder: extra ?? "",
            onchange: e => { const t = e.target.value.trim(); set(item, path, kind === TEXT ? t : kind === COLOR ? (t === "" ? undefined : /^\d+$/.test(t) ? +t : t) : t === "" ? undefined : kind === DEG ? +t * Math.PI / 180 : +t); on(); } });
        return el("label", { className: "ed-field" }, el("small", { textContent: label }), input);
    }

    function render() {
        panel.querySelector(".ed-body").replaceChildren(
            el("div", { className: "ed-grid" }, ...SCHEMA.tank.map(f => field(f, tank))),
            ...LISTS.map(([key, title]) => {
                tank[key] ??= [];
                return el("div", {}, el("h4", {}, `${title}s `, button("+ Add", () => { tank[key].push(key === "barrels" ? { distance: 95 } : {}); dirty = true; render(); })),
                    ...tank[key].map((item, i) => el("details", { className: "ed-item" }, el("summary", {}, `${title} ${i + 1} `,
                        button("Copy", () => { tank[key].splice(i + 1, 0, JSON.parse(JSON.stringify(item))); render(); }), button("Delete", () => { tank[key].splice(i, 1); render(); })),
                        el("div", { className: "ed-grid" }, ...SCHEMA[key].map(f => field(f, item))))));
            }));
        drawPreview();
    }

    const choose = async id => { tank = JSON.parse(JSON.stringify(tanks.find(t => t.id === id) || blank())); dirty = false; render(); };

    window.openTankEditor = async () => {
        if (panel) { panel.remove(); panel = null; return; }
        const [all, raw] = await Promise.all(["api/tanks", "api/rawtanks"].map(u => fetch(u, { cache: "no-store" }).then(r => r.json())));
        tanks = raw;
        names = new Map(); refs = new Map();
        for (const t of all) if (t && t.id >= 0) { const ref = t.packId ?? t.id; names.set(ref, t.name.trim()); refs.set(t.name.trim().toLowerCase(), ref); }
        document.head.append(el("style", { textContent: `#editor{top:0;right:0;bottom:0;width:min(560px,100vw);background:#6a6a6aee;border-left:4px solid #444;padding:10px;display:flex;flex-direction:column;gap:8px}
#editor .ed-body{overflow:auto;flex:1}#editor .ed-grid{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px}#editor .ed-field{display:flex;flex-direction:column}
#editor small{opacity:.85}#editor input,#editor select{padding:3px;border:2px solid #444;border-radius:4px;background:#eee;color:#222;min-width:0}#editor input[type=checkbox]{align-self:flex-start;width:20px;height:20px}
#editor button{margin:2px;padding:4px 8px;border:3px solid #444;border-radius:5px;background:#00b2e1;color:#fff;cursor:pointer}#editor .ed-item{border:2px solid #444;border-radius:5px;margin:4px 0;padding:4px}
#editor h4{margin:10px 0 2px}#editor canvas{align-self:center;background:#cdcdcd;border-radius:6px}` }));
        panel = box("editor");
        preview = el("canvas", { width: 220, height: 220 });
        const pick = el("select", { onchange: e => choose(+e.target.value) }, el("option", { value: "", textContent: "New tank" }), ...tanks.map(t => el("option", { value: t.id, textContent: t.name.trim() })));
        panel.append(el("div", {}, pick, button("New", () => { pick.value = ""; choose(null); }),
            button("Save to server", () => {
                const bytes = [0x23, ...new TextEncoder().encode(JSON.stringify(tank, (k, v) => Array.isArray(v) && !v.length ? undefined : v)), 0];
                send(bytes); dirty = false;
                setTimeout(() => run("util_reload_tanks"), 1500);
            }), button("Close", () => window.openTankEditor())), preview, el("div", { className: "ed-body" }));
        choose(tanks[0]?.id);
        pick.value = tanks[0]?.id ?? "";
    };
})();
