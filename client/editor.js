// Tank editor (maximum access only): a pack browser, a layer list, a canvas and a properties panel.
// Edits tanks in the pack format and saves them straight into TankDefinitions.json.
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
        const keys = path.split("."), last = keys.pop(), chain = [o];
        for (const k of keys) chain.push((chain.at(-1)[k] ??= {}));
        if (value === undefined || value === "" || Number.isNaN(value)) delete chain.at(-1)[last]; else chain.at(-1)[last] = value;
        for (let i = keys.length; i > 0; --i) if (!Object.keys(chain[i]).length) delete chain[i - 1][keys[i - 1]];
    };
    const clone = o => JSON.parse(JSON.stringify(o));

    let tanks = [], names = new Map(), refs = new Map(), tank = null, sel = { kind: "tank" }, zoom = 1, undo = [], redo = [], dirty = false, root, view = "list", search = "";
    const blank = () => ({ name: "New tank", minLevel: 0, body: { sides: 0 }, barrels: [{ distance: 95 }], bodyShapes: [], turrets: [], projectiles: [] });
    const above = (kind, item) => kind === "barrels" ? !!item.flags?.aboveBody : kind === "turrets" ? item.aboveBody !== false : !!item.aboveBody;

    // ---- drawing: one function for the pack cards and the big canvas
    function paint(canvas, t, { zoom: z = 1, pick = null } = {}) {
        const g = canvas.getContext("2d"), size = canvas.width;
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, size, size);
        const bodyColor = hex(typeof t.body?.color === "number" ? t.body.color : 2, "#00b2e1");
        const colorOf = (c, fallback) => typeof c === "string" && c.startsWith("#") ? c.slice(0, 7) : typeof c === "number" ? hex(c, fallback) : fallback;
        const alphaOf = c => typeof c === "string" && c.length === 9 ? parseInt(c.slice(7), 16) / 255 : 1;
        const shapes = t.bodyShapes || [];
        let reach = 90;
        for (const b of t.barrels || []) reach = Math.max(reach, (b.startDistance || 0) + (b.distance ?? 95) + Math.abs(b.offset || 0) + 30);
        for (const s of shapes) reach = Math.max(reach, Math.hypot(s.xOffset || 0, s.yOffset || 0) + (s.size ?? 50));
        g.translate(size / 2, size / 2); g.scale(size * 0.45 / reach * z, size * 0.45 / reach * z); g.lineJoin = "round";
        const draw = (fill, stroke, alpha, chosen) => { g.globalAlpha = alpha; g.lineWidth = chosen ? 10 : 6; g.fillStyle = fill; g.fill(); g.strokeStyle = chosen ? "#ffffff" : "#0006"; g.stroke(); g.globalAlpha = 1; };
        const poly = (sides, r, x, y, a) => { g.beginPath(); if (sides < 3) g.arc(x, y, r, 0, 7); else for (let i = 0; i < sides; ++i) g.lineTo(x + r * Math.cos(a + (i + 0.5) * Math.PI * 2 / sides), y + r * Math.sin(a + (i + 0.5) * Math.PI * 2 / sides)); g.closePath(); };
        const spot = i => shapes[i] ? [shapes[i].xOffset || 0, shapes[i].yOffset || 0] : [0, 0];
        const items = [];
        (t.barrels || []).forEach((b, i) => items.push([(b.flags?.aboveBody ? 1e6 : 0) + (b.order || 0), () => {
            if (b.invisible || b.mountTurret != null) return;
            const w = 21 * (b.heightMultiplier ?? 1), tip = w * (b.muzzleScale ?? 1), [mx, my] = b.mountPart != null ? spot(b.mountPart) : [0, 0], len = b.distance ?? 95;
            g.save(); g.translate(mx, my); g.rotate(b.angle || 0); g.translate(b.startDistance || 0, b.offset || 0);
            g.beginPath(); g.moveTo(0, -w); g.lineTo(len, -tip); g.lineTo(len, tip); g.lineTo(0, w); g.closePath();
            draw(colorOf(b.color, "#999999"), 0, alphaOf(b.color), pick?.kind === "barrels" && pick.index === i); g.restore();
        }]));
        shapes.forEach((s, i) => items.push([s.aura ? -1e6 : (s.aboveBody ? 1e6 : 0) + (s.order || 0), () => {
            const [mx, my] = s.mountPart != null ? spot(s.mountPart) : [0, 0];
            poly(s.sides ?? 0, s.size ?? 50, (s.xOffset || 0) + mx, (s.yOffset || 0) + my, s.angle || 0);
            draw(colorOf(s.color, bodyColor), 0, s.aura ? 0.25 : alphaOf(s.color), pick?.kind === "bodyShapes" && pick.index === i);
        }]));
        (t.turrets || []).forEach((u, i) => items.push([(u.aboveBody === false ? 0 : 1e6) + (u.order || 0), () => {
            poly(0, u.baseSize ?? 25, u.xOffset || 0, u.yOffset || 0, 0); draw(colorOf(u.color, "#999999"), 0, alphaOf(u.color), pick?.kind === "turrets" && pick.index === i);
        }]));
        items.sort((a, b) => a[0] - b[0]);
        for (const [, f] of items.filter(x => x[0] < 1e6)) f();
        poly(t.body?.sides ?? 0, t.body?.size ?? 50, 0, 0, 0); draw(bodyColor, 0, 1, pick?.kind === "tank");
        for (const [, f] of items.filter(x => x[0] >= 1e6)) f();
    }

    // ---- editing helpers
    const remember = () => { undo.push(JSON.stringify(tank)); if (undo.length > 100) undo.shift(); redo = []; dirty = true; };
    const change = fn => { remember(); fn(); refresh(false); };
    const stepHistory = (from, to) => { if (!from.length) return; to.push(JSON.stringify(tank)); tank = JSON.parse(from.pop()); dirty = true; sel = { kind: "tank" }; refresh(true); };

    function field([path, kind, label, extra], item, panelRefresh) {
        const value = get(item, path);
        let input;
        const put = v => change(() => set(item, path, v));
        if (kind === BOOL) input = el("input", { type: "checkbox", checked: !!value, onchange: e => put(e.target.checked || undefined) });
        else if (kind === "enum") input = el("select", { onchange: e => put(e.target.value) }, el("option", { value: "", textContent: "-" }), ...extra.map(v => el("option", { value: v, textContent: v, selected: v === value })));
        else if (kind === "stats") input = el("span", {}, ...Array.from({ length: 8 }, (_, i) => el("input", { style: "width:11%", value: value?.[i] ?? "", onchange: e => change(() => { const arr = Array.from({ length: 8 }, (_, k) => item[path]?.[k] ?? (path === "statNames" ? "" : 7)); arr[i] = path === "statNames" ? e.target.value : +e.target.value; set(item, path, arr); }) })));
        else if (kind === IDS) input = el("input", { value: (value || []).map(r => names.get(r) ?? r).join(", "), onchange: e => put(e.target.value.split(",").map(s => s.trim()).filter(Boolean).map(s => refs.get(s.toLowerCase()) ?? +s).filter(v => v === v)) });
        else input = el("input", { value: kind === DEG && value != null ? +(value * 180 / Math.PI).toFixed(3) : (typeof value === "number" || typeof value === "string" ? value : ""), placeholder: extra ?? "",
            onchange: e => { const t = e.target.value.trim(); put(kind === TEXT ? t : kind === COLOR ? (t === "" ? undefined : /^\d+$/.test(t) ? +t : t) : t === "" ? undefined : kind === DEG ? +t * Math.PI / 180 : +t); } });
        return el("label", { className: "ed-field" }, el("small", { textContent: label }), input);
    }

    const itemName = (kind, i) => ({ barrels: "Barrel", bodyShapes: "Body part", turrets: "Turret", projectiles: "Projectile" }[kind]) + " " + (i + 1);
    function layerRows() {
        const rows = [];
        for (const kind of ["barrels", "bodyShapes", "turrets"]) (tank[kind] || []).forEach((item, index) => rows.push({ kind, index, item, up: above(kind, item), order: item.aura ? -1e6 : item.order || 0 }));
        const ranked = list => list.sort((a, b) => b.order - a.order);
        return [...ranked(rows.filter(r => r.up)), { kind: "body" }, ...ranked(rows.filter(r => !r.up))];
    }
    /** After a drag: everything above the body row is "above", orders count up from the bottom. */
    function restack(list) {
        const at = list.findIndex(r => r.kind === "body");
        let rank = 0;
        for (let i = list.length - 1; i >= 0; --i) {
            const r = list[i];
            if (r.kind === "body") continue;
            const up = i < at;
            r.item.order = ++rank;
            if (r.kind === "barrels") set(r.item, "flags.aboveBody", up || undefined);
            else r.item.aboveBody = up;
        }
    }

    // ---- pieces of the screen
    const isSel = (kind, index) => sel.kind === kind && sel.index === index;
    function layers() {
        const rows = layerRows(), top = el("div", { className: "ed-add" },
            ...[["barrels", "+ Barrel", { distance: 95 }], ["bodyShapes", "+ Part", { sides: 0, size: 50 }], ["turrets", "+ Turret", {}]].map(([kind, label, start]) => button(label, () => change(() => { (tank[kind] ??= []).push({ ...start, order: rows.length + 1 }); sel = { kind, index: tank[kind].length - 1 }; refresh(true); }))));
        let dragged = null;
        const list = el("div", { className: "ed-layers" }, el("div", { className: "ed-row" + (sel.kind === "tank" ? " on" : ""), onclick: () => { sel = { kind: "tank" }; refresh(true); } }, tank.name || "Tank"));
        for (const r of rows) {
            const row = el("div", { className: "ed-row" + (r.kind === "body" ? " body" : "") + (isSel(r.kind, r.index) ? " on" : ""), draggable: true,
                onclick: () => { if (r.kind !== "body") { sel = { kind: r.kind, index: r.index }; refresh(true); } } },
                r.kind === "body" ? "Tank body  =" : itemName(r.kind, r.index), el("em", {}, r.kind === "barrels" ? (r.item.bulletType || "bullet") : r.kind === "bodyShapes" ? (r.item.aura ? "aura" : r.item.collidable ? "hitbox" : "") : ""));
            row.ondragstart = () => { dragged = r; };
            row.ondragover = e => e.preventDefault();
            row.ondrop = e => { e.preventDefault(); if (!dragged || dragged === r) return; remember(); const moved = rows.indexOf(dragged); const copy = rows.slice(); copy.splice(moved, 1); copy.splice(copy.indexOf(r) + (moved < rows.indexOf(r) ? 1 : 0), 0, dragged); restack(copy); refresh(true); };
            list.append(row);
        }
        const projectiles = (tank.projectiles ??= []).map((p, i) => el("div", { className: "ed-row" + (isSel("projectiles", i) ? " on" : ""), onclick: () => { sel = { kind: "projectiles", index: i }; refresh(true); } }, p.name || itemName("projectiles", i)));
        return el("div", { className: "ed-left" }, el("h4", { textContent: "LAYERS" }), top, list, el("h4", { textContent: "PROJECTILES" }),
            button("+ Projectile", () => change(() => { tank.projectiles.push({ name: "Projectile " + (tank.projectiles.length + 1) }); sel = { kind: "projectiles", index: tank.projectiles.length - 1 }; refresh(true); })), ...projectiles);
    }
    function properties() {
        const panel = el("div", { className: "ed-right" });
        if (sel.kind === "tank") { panel.append(el("h4", { textContent: "TANK" }), el("div", { className: "ed-grid" }, ...SCHEMA.tank.map(f => field(f, tank)))); return panel; }
        const item = tank[sel.kind]?.[sel.index];
        if (!item) { sel = { kind: "tank" }; return properties(); }
        const raw = el("textarea", { value: JSON.stringify(item, null, 1), rows: 8, onchange: e => { try { const next = JSON.parse(e.target.value); change(() => { for (const k of Object.keys(item)) delete item[k]; Object.assign(item, next); }); refresh(true); } catch { e.target.style.outline = "3px solid #f55"; } } });
        panel.append(el("h4", { textContent: itemName(sel.kind, sel.index).toUpperCase() }), el("div", { className: "ed-grid" }, ...SCHEMA[sel.kind].map(f => field(f, item))),
            el("div", {}, button("Duplicate", () => change(() => { tank[sel.kind].splice(sel.index + 1, 0, clone(item)); sel.index++; refresh(true); })),
                button("Delete", () => change(() => { tank[sel.kind].splice(sel.index, 1); sel = { kind: "tank" }; refresh(true); }))),
            el("details", {}, el("summary", { textContent: "Raw JSON (anything the fields above do not cover)" }), raw));
        return panel;
    }

    let canvas;
    function refresh(full) {
        if (view === "list") return renderList();
        if (full) {
            root.querySelector(".ed-body").replaceChildren(layers(), el("div", { className: "ed-mid" }, canvas = el("canvas", { width: 720, height: 720 })), properties());
        } else root.querySelector(".ed-left").replaceWith(layers());
        paint(canvas, tank, { zoom, pick: sel });
        root.querySelector(".ed-state").textContent = dirty ? "Unsaved changes" : "Saved";
        root.querySelector(".ed-zoom").textContent = Math.round(zoom * 100) + "%";
    }
    const shell = (...top) => { root.replaceChildren(el("div", { className: "ed-top" }, el("b", { textContent: "\u270E TANK EDITOR" }), ...top, button("\u2715", () => window.openTankEditor())), el("div", { className: "ed-body" })); };

    function renderList() {
        view = "list";
        shell(el("span", { textContent: "Custom Pack" }));
        const cards = tanks.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));
        const grid = el("div", { className: "ed-cards" }, el("div", { className: "ed-card", onclick: () => open(null) }, el("div", { className: "ed-new", textContent: "+" }), "New tank"),
            ...cards.map(t => {
                const preview = el("canvas", { width: 160, height: 160 });
                setTimeout(() => paint(preview, t));
                return el("div", { className: "ed-card", onclick: () => open(t) }, preview, el("b", { textContent: t.name.trim() }), el("small", { textContent: (t.minLevel > 0 ? "LV " + t.minLevel : "") + "  #" + t.id }));
            }));
        root.querySelector(".ed-body").replaceChildren(el("div", { className: "ed-pack" }, el("h2", { textContent: "Tanks " + tanks.length }),
            el("input", { className: "ed-search", placeholder: "Search tanks...", value: search, oninput: e => { search = e.target.value; const at = e.target.selectionStart; renderList(); const box = root.querySelector(".ed-search"); box.focus(); box.setSelectionRange(at, at); } }), grid));
    }

    function open(t) {
        tank = clone(t || blank()); sel = { kind: "tank" }; undo = []; redo = []; dirty = false; zoom = 1; view = "edit";
        const state = el("span", { className: "ed-state" }), level = el("span", { className: "ed-zoom" });
        shell(button("< Custom Pack", () => { if (!dirty || confirm("Leave without saving?")) renderList(); }), el("span", { textContent: "/ " + (tank.name || "") }),
            button("\u21B6", () => stepHistory(undo, redo)), button("\u21B7", () => stepHistory(redo, undo)),
            button("\u2212", () => { zoom = Math.max(0.3, zoom / 1.25); refresh(false); }), level, button("+", () => { zoom = Math.min(4, zoom * 1.25); refresh(false); }), button("Fit", () => { zoom = 1; refresh(false); }), state,
            el("button", { className: "go", textContent: "Save to server", onclick: () => {
                send([0x23, ...new TextEncoder().encode(JSON.stringify(tank, (k, v) => Array.isArray(v) && !v.length ? undefined : v)), 0]);
                dirty = false; refresh(false);
                setTimeout(() => run("util_reload_tanks"), 1500);
            } }));
        refresh(true);
    }

    const CSS = `#editor{inset:0;background:#666f;display:flex;flex-direction:column;font:bold 13px Ubuntu,sans-serif}
#editor .ed-top{display:flex;gap:8px;align-items:center;padding:8px 12px;background:#777;border-bottom:4px solid #444}#editor .ed-top b{font-size:18px;margin-right:10px}#editor .ed-top .go{margin-left:auto}
#editor .ed-body{flex:1;min-height:0;display:flex}#editor .ed-pack{flex:1;overflow:auto;padding:14px}#editor h2,#editor h4{margin:6px 0}
#editor .ed-search{width:100%;padding:8px;margin:6px 0 12px;border:3px solid #444;border-radius:6px;background:#555;color:#fff;font:inherit}
#editor .ed-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}#editor .ed-card{background:#7b7b7b;border:3px solid #555;border-radius:6px;padding:8px;text-align:center;cursor:pointer;display:flex;flex-direction:column;gap:2px;align-items:center}
#editor .ed-card:hover{border-color:#00b2e1}#editor .ed-card canvas{width:100%;background:#cdcdcd;border-radius:4px}#editor .ed-new{width:100%;aspect-ratio:1;display:grid;place-items:center;font-size:56px;background:#00b2e1;border-radius:4px}
#editor .ed-left{width:290px;padding:10px;background:#777;border-right:4px solid #444;overflow:auto}#editor .ed-right{width:370px;padding:10px;background:#777;border-left:4px solid #444;overflow:auto}
#editor .ed-mid{flex:1;display:grid;place-items:center;background:#cdcdcd;min-width:0;overflow:hidden}#editor .ed-mid canvas{max-width:100%;max-height:100%;aspect-ratio:1}
#editor .ed-row{display:flex;justify-content:space-between;padding:7px 10px;margin:3px 0;background:#5f5f5f;border-radius:5px;cursor:pointer}#editor .ed-row.on{background:#00b2e1}#editor .ed-row.body{background:#444;cursor:grab}#editor .ed-row em{opacity:.7;font-style:normal}
#editor .ed-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 10px}#editor .ed-field input:not([type=checkbox]),#editor .ed-field select{width:100%}#editor .ed-field{display:flex;flex-direction:column}#editor small{opacity:.85}
#editor input,#editor select,#editor textarea{padding:5px;border:3px solid #444;border-radius:5px;background:#555;color:#fff;font:inherit;min-width:0}#editor input[type=checkbox]{align-self:flex-start;width:22px;height:22px}
#editor button{margin:2px;padding:6px 10px;border:3px solid #444;border-radius:5px;background:#8a8a8a;color:#fff;cursor:pointer}#editor button:hover{background:#9a9a9a}#editor button.go{background:#2fbf5f}#editor textarea{width:100%}`;

    window.openTankEditor = async () => {
        if (root) { root.remove(); root = null; return; }
        const [all, raw] = await Promise.all(["api/tanks", "api/rawtanks"].map(u => fetch(u, { cache: "no-store" }).then(r => r.json())));
        tanks = raw;
        names = new Map(); refs = new Map();
        for (const t of all) if (t && t.id >= 0) { const ref = t.packId ?? t.id; names.set(ref, t.name.trim()); refs.set(t.name.trim().toLowerCase(), ref); }
        document.getElementById("ed-css") || document.head.append(el("style", { id: "ed-css", textContent: CSS }));
        root = box("editor");
        renderList();
    };
})();
