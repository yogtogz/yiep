// Tank editor (maximum access only): your existing tanks, a custom pack of unsaved ones, a layer list, a canvas and properties.
// The canvas shows what the server builds from the tank, so it matches the game. Saving writes TankDefinitions.json.
(() => {
    const { send, run, box, el, button, paintDef, convert } = window.tankEditorHooks;
    const NUM = "num", DEG = "deg", BOOL = "bool", TEXT = "text", COLOR = "color", IDS = "ids";
    // [path, kind, label, placeholder or choices]
    const SCHEMA = {
        tank: [["name", TEXT, "Name"], ["helpText", TEXT, "Tip"], ["minLevel", NUM, "Unlocks at level", 0], ["upgradesFrom", IDS, "Upgrades from (names, comma separated)"], ["advancesInto", IDS, "Upgrades into (names)"],
            ["baseHealth", NUM, "Base health", 50], ["baseBodyDamage", NUM, "Body damage", 5], ["speedMultiplier", NUM, "Move speed x", 1], ["zoomMultiplier", NUM, "Field of view x", 1], ["knockbackMultiplier", NUM, "Knockback x", 1],
            ["scopeDistance", NUM, "Right-click scope", 0], ["body.sides", NUM, "Body sides (0 = circle)", 0], ["body.size", NUM, "Body size", 50], ["body.color", COLOR, "Body color"], ["body.spinSpeed", NUM, "Auto rotate", 0],
            ["invisibility.enabled", BOOL, "Can turn invisible"], ["invisibility.time", NUM, "Seconds to become invisible"], ["invisibility.hits", NUM, "Hits to become visible again"], ["statsMaxLevel", "stats", "Max per stat (8 numbers)"], ["statNames", "stats", "Stat names (8, blank = default)"]],
        barrels: [["angle", DEG, "Angle  deg", 0], ["offset", NUM, "Offset", 0], ["distance", NUM, "Length", 95], ["startDistance", NUM, "Gap", 0], ["heightMultiplier", NUM, "Width at base x", 1], ["muzzleScale", NUM, "Width at tip / base", 1],
            ["color", COLOR, "Color"], ["bulletType", "enum", "Fires", ["bullet", "drone", "trap", "none"]], ["projectile", NUM, "Projectile #"], ["reloadMultiplier", NUM, "Reload x", 1], ["recoilMultiplier", NUM, "Recoil x", 1], ["delay", NUM, "Fire delay", 0],
            ["damageMultiplier", NUM, "Damage x", 1], ["penetrationMultiplier", NUM, "Penetration x", 1], ["speedMultiplier", NUM, "Bullet speed x", 1], ["bulletSizeMultiplier", NUM, "Bullet size x", 1], ["spreadMultiplier", NUM, "Spread x", 1],
            ["lifetime", NUM, "Lifetime"], ["numBullets", NUM, "Bullets per shot", 1], ["numDrones", NUM, "Drone count"], ["preSpawn", NUM, "Drones it starts with"], ["order", NUM, "Layer order", 0], ["flags.forceFire", BOOL, "Always fire"], ["flags.firesOnSecondary", BOOL, "Fires on right click"],
            ["flags.aboveBody", BOOL, "Above the body"], ["invisible", BOOL, "Invisible"], ["mount", NUM, "Mounted on barrel #"], ["mountPart", NUM, "Mounted on part #"], ["mountTurret", NUM, "Belongs to turret #"]],
        bodyShapes: [["sides", NUM, "Sides (0 = circle)", 0], ["size", NUM, "Size", 50], ["xOffset", NUM, "Offset X", 0], ["yOffset", NUM, "Offset Y", 0], ["angle", DEG, "Angle  deg", 0], ["spinSpeed", NUM, "Spin speed", 0], ["fixedRotation", BOOL, "Fixed rotation"],
            ["color", COLOR, "Color"], ["order", NUM, "Layer order", 0], ["aboveBody", BOOL, "Above the body"], ["star", BOOL, "Star"], ["collidable", BOOL, "Hitbox"], ["health", NUM, "Own health (blank: hits go to tank)"], ["damage", NUM, "Damage x", 1],
            ["knockback", NUM, "Knockback x", 1], ["showHealth", BOOL, "Health bar"], ["unbreakable", BOOL, "Unbreakable"], ["mountPart", NUM, "Attached to part #"], ["aura.kind", "enum", "Aura", ["damage", "heal", "push", "pull"]],
            ["aura.amount", NUM, "Per pulse"], ["aura.every", NUM, "Every (s)", 0.5], ["aura.hitsShots", BOOL, "Also hits bullets"], ["aura.when", "enum", "Active", ["always", "shooting", "idle"]]],
        turrets: [["xOffset", NUM, "Offset X", 0], ["yOffset", NUM, "Offset Y", 0], ["angle", DEG, "Angle  deg", 0], ["baseSize", NUM, "Base size", 25], ["color", COLOR, "Base color"], ["order", NUM, "Layer order", 0], ["aboveBody", BOOL, "Above the body"]],
        projectiles: [["name", TEXT, "Name"], ["sides", NUM, "Sides (0 = circle)"], ["spin", NUM, "Spin"], ["color", COLOR, "Color"], ["burst.onSecondary", BOOL, "Bursts on right click"], ["burst.onDestroyed", BOOL, "Bursts when destroyed"], ["burst.onExpire", BOOL, "Bursts when it expires"]]
    };
    const LISTS = [["barrels", "Barrel"], ["bodyShapes", "Body part"], ["turrets", "Turret"], ["projectiles", "Projectile"]];

    const GROUPS = {
        tank: [["Basics", ["name", "helpText", "minLevel"]], ["Tank tree", ["upgradesFrom", "advancesInto"]], ["Movement and durability", ["baseHealth", "baseBodyDamage", "speedMultiplier", "zoomMultiplier", "knockbackMultiplier", "scopeDistance", "body.sides", "body.size", "body.color", "body.spinSpeed"]],
            ["Invisibility", ["invisibility.enabled", "invisibility.time", "invisibility.hits"]], ["Stats", ["statsMaxLevel", "statNames"]]],
        barrels: [["Shape", ["angle", "offset", "distance", "startDistance", "heightMultiplier", "muzzleScale", "color", "invisible"]], ["Fires", ["bulletType", "projectile", "flags.forceFire", "flags.firesOnSecondary", "delay", "numBullets", "numDrones", "preSpawn"]],
            ["Bullet stats", ["reloadMultiplier", "recoilMultiplier", "damageMultiplier", "penetrationMultiplier", "speedMultiplier", "bulletSizeMultiplier", "spreadMultiplier", "lifetime"]], ["Layer", ["order", "flags.aboveBody"]], ["Mounting", ["mount", "mountPart", "mountTurret"]]],
        bodyShapes: [["Look", ["sides", "size", "xOffset", "yOffset", "angle", "color", "star"]], ["Rotation", ["spinSpeed", "fixedRotation"]], ["Layer", ["order", "aboveBody"]], ["Hitbox", ["collidable", "health", "damage", "knockback", "showHealth", "unbreakable"]],
            ["Aura", ["aura.kind", "aura.amount", "aura.every", "aura.hitsShots", "aura.when"]], ["Mounting", ["mountPart"]]],
        turrets: [["Turret", ["xOffset", "yOffset", "angle", "baseSize", "color", "order", "aboveBody"]]],
        projectiles: [["Projectile", ["name", "sides", "spin", "color", "burst.onSecondary", "burst.onDestroyed", "burst.onExpire"]]]
    };
    const get = (o, path) => path.split(".").reduce((v, k) => v?.[k], o);
    const set = (o, path, value) => {
        const keys = path.split("."), last = keys.pop(), chain = [o];
        for (const k of keys) chain.push((chain.at(-1)[k] ??= {}));
        if (value === undefined || value === "" || Number.isNaN(value)) delete chain.at(-1)[last]; else chain.at(-1)[last] = value;
        for (let i = keys.length; i > 0; --i) if (!Object.keys(chain[i]).length) delete chain[i - 1][keys[i - 1]];
    };
    const clone = o => JSON.parse(JSON.stringify(o));
    const DRAFTS = "yiepTankDrafts";
    const drafts = () => { try { return JSON.parse(localStorage.getItem(DRAFTS) || "[]"); } catch { return []; } };
    const keepDrafts = list => localStorage.setItem(DRAFTS, JSON.stringify(list));

    let existing = [], defs = new Map(), names = new Map(), refs = new Map(), tank = null, source = "existing", draftAt = -1, tab = "existing", sel = { kind: "tank" };
    let zoom = 1, undo = [], redo = [], dirty = false, root, view = "list", search = "", canvas, converted = null, timer = 0;
    const blank = () => ({ name: "New tank", minLevel: 0, body: { sides: 0 }, barrels: [{ distance: 95 }], bodyShapes: [], turrets: [], projectiles: [] });
    const above = (kind, item) => kind === "barrels" ? !!item.flags?.aboveBody : kind === "turrets" ? item.aboveBody !== false : !!item.aboveBody;

    // ---- preview: the server converts the tank, the same drawing code as the upgrade boxes paints it
    function preview() {
        clearTimeout(timer);
        timer = setTimeout(async () => {
            const def = await convert(tank);
            if (def) { converted = def; draw(); }
        }, 200);
    }
    function draw() {
        if (!canvas || !converted) return;
        paintDef(canvas, converted, 0, 0, zoom);
    }

    // ---- editing helpers
    const remember = () => { undo.push(JSON.stringify(tank)); if (undo.length > 100) undo.shift(); redo = []; dirty = true; };
    const change = fn => { remember(); fn(); refresh(false); };
    const stepHistory = (from, to) => { if (!from.length) return; to.push(JSON.stringify(tank)); tank = JSON.parse(from.pop()); dirty = true; sel = { kind: "tank" }; refresh(true); };

    function field([path, kind, label, extra], item) {
        const value = get(item, path);
        let input;
        const put = v => change(() => set(item, path, v));
        if (kind === BOOL) input = el("input", { type: "checkbox", checked: !!value, onchange: e => put(e.target.checked || undefined) });
        else if (kind === "enum") input = el("select", { onchange: e => put(e.target.value) }, el("option", { value: "", textContent: "-" }), ...extra.map(v => el("option", { value: v, textContent: v, selected: v === value })));
        else if (kind === "stats") input = el("span", { className: "ed-stats" }, ...Array.from({ length: 8 }, (_, i) => el("input", { value: value?.[i] ?? "", onchange: e => change(() => { const arr = Array.from({ length: 8 }, (_, k) => item[path]?.[k] ?? (path === "statNames" ? "" : 7)); arr[i] = path === "statNames" ? e.target.value : +e.target.value; set(item, path, arr); }) })));
        else if (kind === IDS) input = el("input", { value: (value || []).map(r => names.get(r) ?? r).join(", "), onchange: e => put(e.target.value.split(",").map(s => s.trim()).filter(Boolean).map(s => refs.get(s.toLowerCase()) ?? +s).filter(v => v === v)) });
        else input = el("input", { value: kind === DEG && value != null ? +(value * 180 / Math.PI).toFixed(3) : (typeof value === "number" || typeof value === "string" ? value : ""), placeholder: extra ?? "",
            onchange: e => { const t = e.target.value.trim(); put(kind === TEXT ? t : kind === COLOR ? (t === "" ? undefined : /^\d+$/.test(t) ? +t : t) : t === "" ? undefined : kind === DEG ? +t * Math.PI / 180 : +t); } });
        return el("label", { className: "ed-field" + (kind === "stats" || kind === IDS ? " wide" : ""), }, el("small", { textContent: label }), input);
    }
    const groupsFor = (kind, item) => GROUPS[kind].map(([title, paths]) => el("details", { className: "ed-group", open: true }, el("summary", { textContent: title }),
        el("div", { className: "ed-grid" }, ...paths.map(p => SCHEMA[kind].find(f => f[0] === p)).filter(Boolean).map(f => field(f, item)))));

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

    // ---- the pieces of the edit screen
    const isSel = (kind, index) => sel.kind === kind && sel.index === index;
    function layers() {
        const rows = layerRows(), top = el("div", { className: "ed-add" },
            ...[["barrels", "+ Barrel", { distance: 95 }], ["bodyShapes", "+ Part", { sides: 0, size: 50 }], ["turrets", "+ Turret", {}]].map(([kind, label, start]) => button(label, () => change(() => { (tank[kind] ??= []).push({ ...start, order: rows.length + 1 }); sel = { kind, index: tank[kind].length - 1 }; refresh(true); }))));
        let dragged = null;
        const list = el("div", { className: "ed-layers" }, el("div", { className: "ed-row title" + (sel.kind === "tank" ? " on" : ""), onclick: () => { sel = { kind: "tank" }; refresh(true); } }, tank.name || "Tank"));
        for (const r of rows) {
            const row = el("div", { className: "ed-row" + (r.kind === "body" ? " body" : "") + (isSel(r.kind, r.index) ? " on" : ""), draggable: true, onclick: () => { if (r.kind !== "body") { sel = { kind: r.kind, index: r.index }; refresh(true); } } },
                r.kind === "body" ? "Tank body  =" : itemName(r.kind, r.index), el("em", {}, r.kind === "barrels" ? (r.item.bulletType || "bullet") : r.kind === "bodyShapes" ? (r.item.aura ? "aura" : r.item.collidable ? "hitbox" : "") : ""));
            row.ondragstart = () => { dragged = r; };
            row.ondragover = e => e.preventDefault();
            row.ondrop = e => { e.preventDefault(); if (!dragged || dragged === r) return; remember(); const moved = rows.indexOf(dragged), copy = rows.slice(); copy.splice(moved, 1); copy.splice(copy.indexOf(r) + (moved < rows.indexOf(r) ? 1 : 0), 0, dragged); restack(copy); refresh(true); };
            list.append(row);
        }
        const projectiles = (tank.projectiles ??= []).map((p, i) => el("div", { className: "ed-row" + (isSel("projectiles", i) ? " on" : ""), onclick: () => { sel = { kind: "projectiles", index: i }; refresh(true); } }, p.name || itemName("projectiles", i)));
        return el("div", { className: "ed-left" }, el("h4", { textContent: "LAYERS" }), top, list, el("h4", { textContent: "PROJECTILES" }),
            button("+ Projectile", () => change(() => { tank.projectiles.push({ name: "Projectile " + (tank.projectiles.length + 1) }); sel = { kind: "projectiles", index: tank.projectiles.length - 1 }; refresh(true); })), ...projectiles);
    }
    function properties() {
        const panel = el("div", { className: "ed-right" });
        if (sel.kind === "tank") { panel.append(el("h4", { textContent: "TANK" }), ...groupsFor("tank", tank)); return panel; }
        const item = tank[sel.kind]?.[sel.index];
        if (!item) { sel = { kind: "tank" }; return properties(); }
        const raw = el("textarea", { value: JSON.stringify(item, null, 1), rows: 8, onchange: e => { try { const next = JSON.parse(e.target.value); change(() => { for (const k of Object.keys(item)) delete item[k]; Object.assign(item, next); }); refresh(true); } catch { e.target.style.outline = "3px solid #f55"; } } });
        panel.append(el("h4", { textContent: itemName(sel.kind, sel.index).toUpperCase() }), ...groupsFor(sel.kind, item),
            el("div", { className: "ed-actions" }, button("Duplicate", () => change(() => { tank[sel.kind].splice(sel.index + 1, 0, clone(item)); sel.index++; refresh(true); })),
                button("Delete", () => change(() => { tank[sel.kind].splice(sel.index, 1); sel = { kind: "tank" }; refresh(true); }))),
            el("details", { className: "ed-group" }, el("summary", { textContent: "Raw JSON" }), raw));
        return panel;
    }

    function refresh(full) {
        if (view === "list") return renderList();
        if (full) root.querySelector(".ed-body").replaceChildren(layers(), el("div", { className: "ed-mid" }, canvas = el("canvas", { width: 720, height: 720 })), properties());
        else root.querySelector(".ed-left").replaceWith(layers());
        draw(); preview();
        root.querySelector(".ed-state").textContent = dirty ? "Unsaved" : "Saved";
        root.querySelector(".ed-zoom").textContent = Math.round(zoom * 100) + "%";
    }
    const shell = (...top) => root.replaceChildren(el("div", { className: "ed-top" }, el("b", { textContent: "\u270E TANK EDITOR" }), ...top), button("\u2715", close, "Close (Esc)"), el("div", { className: "ed-body" }));
    root = null;

    function renderList() {
        view = "list";
        shell();
        root.querySelector(".ed-close")?.remove();
        const mine = drafts(), shown = (tab === "existing" ? existing : mine).filter(t => t.name.toLowerCase().includes(search.toLowerCase()));
        const card = (t, index) => {
            const thumb = el("canvas", { width: 160, height: 160 }), known = t.id !== undefined && defs.get(t.id);
            if (known) paintDef(thumb, known); else convert(t).then(def => def && paintDef(thumb, def)); // saved tanks are already converted
            return el("div", { className: "ed-card", onclick: () => edit(t, tab, index) }, thumb, el("b", { textContent: t.name.trim() }), el("small", { textContent: (t.minLevel > 0 ? "LV " + t.minLevel + "  " : "") + (t.id ? "#" + t.id : "draft") }));
        };
        const picker = el("input", { type: "file", accept: ".diep-pack,.json", style: "display:none", onchange: async e => {
            try { const pack = JSON.parse(await e.target.files[0].text()); keepDrafts([...mine, ...pack.tanks.filter(t => t?.name && !mine.some(d => d.name === t.name)).map(t => { const { id, ...rest } = t; return { ...rest, id }; })]); tab = "pack"; renderList(); }
            catch { alert("That is not a pack file"); }
        } });
        const side = el("div", { className: "ed-side" }, el("h4", { textContent: "TANKS" }),
            el("div", { className: "ed-row" + (tab === "existing" ? " on" : ""), onclick: () => { tab = "existing"; renderList(); } }, "Existing tanks", el("em", {}, existing.length)),
            el("div", { className: "ed-row" + (tab === "pack" ? " on" : ""), onclick: () => { tab = "pack"; renderList(); } }, "Custom pack (unsaved)", el("em", {}, mine.length)),
            button("+ New tank", () => edit(null, "pack", -1)), button("Import a pack file", () => picker.click()), picker,
            el("small", { textContent: "Existing tanks are saved in the game. The custom pack holds tanks you have not saved yet, kept in this browser." }));
        const cards = el("div", { className: "ed-cards" }, ...shown.map(t => card(t, (tab === "existing" ? existing : mine).indexOf(t))));
        root.querySelector(".ed-body").replaceChildren(side, el("div", { className: "ed-pack" }, el("h2", { textContent: (tab === "existing" ? "Existing tanks " : "Custom pack ") + shown.length }),
            el("input", { className: "ed-search", placeholder: "Search tanks...", value: search, oninput: e => { search = e.target.value; const at = e.target.selectionStart; renderList(); const box = root.querySelector(".ed-search"); box.focus(); box.setSelectionRange(at, at); } }), cards));
    }

    function edit(t, from, index) {
        tank = clone(t || blank()); source = from; draftAt = index; sel = { kind: "tank" }; undo = []; redo = []; dirty = !t; zoom = 1; view = "edit"; converted = null;
        const state = el("span", { className: "ed-state" }), level = el("span", { className: "ed-zoom" });
        shell(button("< Back", () => {
            if (dirty && confirm("Keep your changes as a draft in the custom pack? (Cancel throws them away)")) {
                const mine = drafts();
                if (source === "pack" && draftAt >= 0) mine[draftAt] = tank; else mine.push(tank);
                keepDrafts(mine);
            }
            renderList();
        }), button("\u21B6", () => stepHistory(undo, redo)), button("\u21B7", () => stepHistory(redo, undo)),
            button("\u2212", () => { zoom = Math.max(0.3, zoom / 1.25); refresh(false); }), level, button("+", () => { zoom = Math.min(4, zoom * 1.25); refresh(false); }), button("Fit", () => { zoom = 1; refresh(false); }), state,
            el("button", { className: "go", textContent: "Save to server", onclick: async () => {
                send([0x23, ...new TextEncoder().encode(JSON.stringify(tank, (k, v) => Array.isArray(v) && !v.length ? undefined : v)), 0]);
                dirty = false;
                if (source === "pack" && draftAt >= 0) { const mine = drafts(); mine.splice(draftAt, 1); keepDrafts(mine); source = "existing"; draftAt = -1; }
                refresh(false);
                setTimeout(async () => { existing = await fetch("api/rawtanks", { cache: "no-store" }).then(r => r.json()); run("util_reload_tanks"); }, 1500);
            } }));
        root.querySelector(".ed-top").append(...[]);
        refresh(true);
    }

    function close() { root?.remove(); root = null; document.removeEventListener("keydown", onKey, true); }
    function onKey(e) { if (e.key === "Escape" && e.target.tagName !== "INPUT" && e.target.tagName !== "TEXTAREA") close(); }
    window.closeTankEditor = close;

    const CSS = `#editor{inset:0;background:#6a6a6af8;display:flex;flex-direction:column;font:bold 13px Ubuntu,sans-serif}
#editor .ed-top{display:flex;gap:6px;align-items:center;padding:8px 54px 8px 12px;background:#777;border-bottom:4px solid #444}#editor .ed-top b{font-size:17px;margin-right:8px}#editor .ed-top .go{margin-left:auto}
#editor>button{position:absolute;top:8px;right:10px;width:38px}#editor .ed-body{flex:1;min-height:0;display:flex}#editor h2,#editor h4{margin:4px 0 6px;letter-spacing:.04em}
#editor .ed-side{width:250px;padding:10px;background:#777;border-right:4px solid #444;display:flex;flex-direction:column;gap:4px;overflow:auto}#editor .ed-side small{margin-top:10px;opacity:.8;font-weight:normal;line-height:1.3}
#editor .ed-pack{flex:1;overflow:auto;padding:14px}#editor .ed-search{width:100%;margin:2px 0 12px}
#editor .ed-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}#editor .ed-card{background:#7b7b7b;border:3px solid #555;border-radius:6px;padding:6px;text-align:center;cursor:pointer;display:flex;flex-direction:column;gap:2px;align-items:center}
#editor .ed-card:hover{border-color:#00b2e1}#editor .ed-card canvas{width:100%;background:#cdcdcd;border-radius:4px}#editor .ed-card small{opacity:.8;font-weight:normal}
#editor .ed-left{width:260px;padding:10px;background:#777;border-right:4px solid #444;overflow:auto}#editor .ed-right{width:360px;padding:10px;background:#777;border-left:4px solid #444;overflow:auto}
#editor .ed-mid{flex:1;display:grid;place-items:center;background:#cdcdcd;min-width:0;overflow:hidden}#editor .ed-mid canvas{max-width:100%;max-height:100%;aspect-ratio:1}
#editor .ed-row{display:flex;justify-content:space-between;padding:6px 10px;margin:3px 0;background:#5f5f5f;border-radius:5px;cursor:pointer}#editor .ed-row.on{background:#00b2e1}#editor .ed-row.body{background:#454545;cursor:grab}#editor .ed-row.title{background:#505050}#editor .ed-row em{opacity:.7;font-style:normal}
#editor .ed-group{margin:6px 0;border-top:2px solid #5558;padding-top:4px}#editor summary{cursor:pointer;opacity:.9;padding:2px 0}
#editor .ed-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 8px;padding:4px 0}#editor .ed-field{display:flex;flex-direction:column}#editor .ed-field.wide{grid-column:1/-1}#editor small{opacity:.85}
#editor .ed-stats{display:flex;gap:2px}#editor .ed-stats input{width:12.5%;padding:3px;text-align:center}
#editor input:not([type=checkbox]),#editor select,#editor textarea{padding:5px;border:3px solid #444;border-radius:5px;background:#555;color:#fff;font:inherit;min-width:0;width:100%}#editor input[type=checkbox]{width:22px;height:22px}
#editor button{margin:2px;padding:6px 10px;border:3px solid #444;border-radius:5px;background:#8a8a8a;color:#fff;cursor:pointer}#editor button:hover{background:#9a9a9a}#editor button.go{background:#2fbf5f}#editor .ed-actions{margin:8px 0}#editor textarea{width:100%}`;

    window.openTankEditor = async () => {
        if (root) return close();
        existing = await fetch("api/rawtanks", { cache: "no-store" }).then(r => r.json());
        const all = await fetch("api/tanks", { cache: "no-store" }).then(r => r.json());
        names = new Map(); refs = new Map(); defs = new Map();
        for (const t of all) if (t && t.id >= 0) { const ref = t.packId ?? t.id; if (t.packId !== undefined) defs.set(t.packId, t); names.set(ref, t.name.trim()); refs.set(t.name.trim().toLowerCase(), ref); }
        document.getElementById("ed-css") || document.head.append(el("style", { id: "ed-css", textContent: CSS }));
        root = box("editor");
        document.addEventListener("keydown", onKey, true);
        renderList();
    };
})();
