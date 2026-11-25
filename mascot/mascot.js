/*
 * Alan teammate mascot renderer.
 * One shape model (64-unit grid, proportions traced from the original mascot art),
 * three renderers:
 *   pixel  — rasterised onto the 64 grid, auto-outlined (faithful to the original art)
 *   soft   — smooth "vinyl toy" vector of the same shapes
 *   face   — the screen face only, for avatars at 16–32 px
 * Everything is parameterised: expression, pose, role kit, body tint, accent colour.
 */
(function (global) {
  "use strict";

  // ---------- geometry (64-unit grid) ----------
  const G = {
    L: { x: 19, y: 16, w: 8, h: 34, foot: 5 },
    M: { x: 28, y: 10, w: 9, h: 36, foot: 5 },
    R: { x: 38, y: 16, w: 8, h: 34, foot: 5 },
    S: { x: 28, y: 21, w: 9, h: 11 }, // screen (face), inside M
  };

  // arm: pivot point, direction angle in degrees (0 = up, 90 = right, 180 = down), length
  const POSES = {
    wave: { l: { px: 20, py: 36, a: -32, len: 15 }, r: { px: 45, py: 33, a: 148, len: 13 } },
    down: { l: { px: 20, py: 33, a: 212, len: 13 }, r: { px: 45, py: 33, a: 148, len: 13 } },
    cheer: { l: { px: 20, py: 36, a: -38, len: 15 }, r: { px: 45, py: 36, a: 38, len: 15 } },
    hold: { l: { px: 21, py: 36, a: 118, len: 10, front: true }, r: { px: 44, py: 36, a: 242, len: 10, front: true } },
    point: { l: { px: 20, py: 33, a: 212, len: 13 }, r: { px: 45, py: 36, a: 45, len: 12 } },
    think: { l: { px: 20, py: 33, a: 212, len: 13 }, r: { px: 44, py: 38, a: 330, len: 11, front: true } },
  };

  // ---------- colour ----------
  function hsl(h, s, l) {
    return `hsl(${h} ${s}% ${l}%)`;
  }
  function bodyPalette(tint) {
    const t = TINTS[tint] || TINTS.silver;
    const [h, s] = t;
    const dark = tint === "graphite";
    if (dark)
      return { hi: hsl(h, s, 46), base: hsl(h, s, 34), hi2: hsl(h, s, 38), mid: hsl(h, s, 28), sh: hsl(h, s, 22), foot: hsl(h, s, 16), footHi: hsl(h, s, 22), footSh: hsl(h, s, 12), ol: hsl(h, s, 8) };
    return {
      hi: hsl(h, s, 97),
      hi2: hsl(h, s, 91),
      base: hsl(h, s, 87),
      mid: hsl(h, s, 79),
      sh: hsl(h, Math.max(s - 2, 0), 66),
      foot: hsl(h, Math.max(s - 4, 0), 50),
      footHi: hsl(h, Math.max(s - 4, 0), 60),
      footSh: hsl(h, Math.max(s - 4, 0), 40),
      ol: hsl(h, Math.min(s + 6, 40), 20),
    };
  }
  const TINTS = {
    silver: [226, 14],
    mint: [158, 42],
    sky: [205, 62],
    lilac: [262, 52],
    peach: [22, 78],
    butter: [46, 82],
    rose: [345, 62],
    graphite: [226, 10],
  };
  const SCREEN = {
    scr: "#0b0d12",
    eye: "#67e8f9",
    cheek: "#fb7185",
    g: "#4ade80",
    b: "#60a5fa",
    y: "#fbbf24",
    r: "#f87171",
    w: "#e5e7eb",
    v: "#a78bfa",
    eyeDim: "#2b6f7a",
  };

  // status → colour of the two "code lines" at the top of the screen
  const STATUS_LINES = {
    idle: ["g", "b"],
    working: ["g", "b"],
    needs: ["y", "y"],
    blocked: ["r", "r"],
    done: ["g", "g"],
    paused: ["w", "w"],
    thinking: ["v", "b"],
  };

  // ---------- faces (pixel bitmaps, 9 wide x 11 tall, screen-local) ----------
  // e = eye (cyan), p = cheek, m = mouth (cyan), y = amber, r = red, w = white, d = dim eye
  // rows 1-2 are reserved for the status code lines
  const PX_FACES = {
    happy: [
      ".........", ".........", ".........", ".........",
      "..e...e..",
      ".e.e.e.e.",
      ".........",
      "p.......p",
      "...m.m...",
      "....m....",
      ".........",
    ],
    joy: [
      ".........", ".........", ".........", ".........",
      "..e...e..",
      ".e.e.e.e.",
      ".........",
      "p..mmm..p",
      "...mmm...",
      "....m....",
      ".........",
    ],
    surprised: [
      ".........", ".........", ".........", ".........",
      ".ee...ee.",
      ".ee...ee.",
      ".ee...ee.",
      "p.......p",
      "....m....",
      "...m.m...",
      "....m....",
    ],
    focused: [
      ".........", ".........", ".........", ".........",
      ".........",
      ".eee.eee.",
      ".........",
      "p.......p",
      "...mmm...",
      ".........",
      ".........",
    ],
    thinking: [
      ".........", ".........", ".........", ".........",
      "..ee..ee.",
      "..ee..ee.",
      ".........",
      "p.......p",
      "....mm...",
      ".........",
      ".........",
    ],
    sad: [
      ".........", ".........", ".........", ".........",
      ".e.....e.",
      "..e...e..",
      ".e.....e.",
      "p.......p",
      "....m....",
      "...m.m...",
      ".........",
    ],
    sleep: [
      ".........", ".........", ".........", ".........",
      ".........",
      ".ddd.ddd.",
      ".........",
      ".........",
      "....d....",
      ".........",
      ".........",
    ],
    wink: [
      ".........", ".........", ".........", ".........",
      ".ee......",
      ".ee..eee.",
      ".........",
      "p.......p",
      "...m.m...",
      "....m....",
      ".........",
    ],
    love: [
      ".........", ".........", ".........", ".........",
      "pp.p.pp.p",
      "ppppppppp",
      ".p.p..p..",
      "..p...p..",
      "...m.m...",
      "....m....",
      ".........",
    ],
  };


  // ---------- faces at 2x (the screen is a sharper display than the body) ----------
  // 18 sub-columns wide; keys: start row (sub-rows from screen top), rows
  const PX2_FACES = {
    happy: { at: 8, rows: [
      "....ee......ee....",
      "...e..e....e..e...",
      "..e....e..e....e..",
      "..................",
      ".pp............pp.",
      ".pp....m..m....pp.",
      "........mm........"] },
    joy: { at: 8, rows: [
      "....ee......ee....",
      "...e..e....e..e...",
      "..e....e..e....e..",
      "..................",
      ".pp............pp.",
      ".pp....mmmm....pp.",
      ".......mmmm.......",
      "........mm........"] },
    surprised: { at: 7, rows: [
      "....eee....eee....",
      "...e...e..e...e...",
      "...e.w.e..e.w.e...",
      "...e...e..e...e...",
      "....eee....eee....",
      ".pp............pp.",
      ".pp.....mm.....pp.",
      ".......m..m.......",
      "........mm........"] },
    focused: { at: 10, rows: [
      "...eeee....eeee...",
      "...eeee....eeee...",
      ".pp............pp.",
      ".pp............pp.",
      ".......mmmm......."] },
    thinking: { at: 7, rows: [
      ".....ee......ee...",
      ".....ee......ee...",
      "..................",
      "..................",
      "..................",
      ".pp............pp.",
      ".pp............pp.",
      "..........mm......",
      "........mm........"] },
    sad: { at: 7, rows: [
      "...e..........e...",
      "....ee......ee....",
      "......e....e......",
      "....ee......ee....",
      "...e..........e...",
      ".pp............pp.",
      ".pp.....mm.....pp.",
      ".......m..m......."] },
    sleep: { at: 9, rows: [
      "...d....d..d....d.",
      "....dddd....dddd..",
      "..................",
      "..................",
      "..................",
      "........dd........"] },
    wink: { at: 7, rows: [
      "....ee............",
      "...eeee.....ee....",
      "...eeee....e..e...",
      "...eeee...e....e..",
      "....ee............",
      ".pp............pp.",
      ".pp....m..m....pp.",
      "........mm........"] },
    love: { at: 7, rows: [
      "..pp.pp....pp.pp..",
      ".ppppppp..ppppppp.",
      ".ppppppp..ppppppp.",
      "..ppppp....ppppp..",
      "...ppp......ppp...",
      "....p........p....",
      ".......m..m.......",
      "........mm........"] },
  };
  function px2Screen(o, sx, sy) {
    const col = { e: o.eye, p: SCREEN.cheek, m: o.eye, d: SCREEN.eyeDim, w: "#ffffff" };
    const [l1, l2] = STATUS_LINES[o.status] || STATUS_LINES.idle;
    let out = "";
    const r = (c, rr, w, fill, cls) => (out += `<rect${cls ? ` class="${cls}"` : ""} x="${sx + c / 2}" y="${sy + rr / 2}" width="${w / 2}" height=".5" fill="${fill}"/>`);
    const typing = o.status === "working" ? "am-type" : "";
    r(2, 2, 6, SCREEN[l1], typing); r(11, 2, 6, SCREEN[l2], typing);
    r(2, 4, 4, SCREEN[l1], typing); r(13, 4, 4, SCREEN[l2], typing);
    const f = PX2_FACES[o.expression] || PX2_FACES.happy;
    f.rows.forEach((row, j) => {
      let i = 0;
      while (i < row.length) {
        const ch = row[i];
        if (ch === ".") { i++; continue; }
        let w = 1;
        while (row[i + w] === ch) w++;
        r(i, f.at + j, w, col[ch] || o.eye);
        i += w;
      }
    });
    return out;
  }

  // ---------- helpers ----------
  const rad = (d) => (d * Math.PI) / 180;
  function armTip(arm) {
    return { x: arm.px + Math.sin(rad(arm.a)) * arm.len, y: arm.py - Math.cos(rad(arm.a)) * arm.len };
  }

  // ---------- role kits ----------
  // Each kit: { pose, px: (put) => void, soft: (ctx) => svg string }
  // put(x, y, colorKeyOrHex, z) writes a pixel; helpers below.
  const KITS = {
    none: { pose: null },
    badge: { pose: null },
    lead: { pose: null },
    engineer: { pose: "hold" },
    qa: { pose: "wave" },
    support: { pose: "wave" },
    infra: { pose: "wave" },
    pm: { pose: "hold" },
    designer: { pose: "wave" },
    data: { pose: "point" },
    coffee: { pose: "wave" },
  };

  // ---------- PIXEL renderer ----------
  function renderPixel(opts) {
    const o = normalise(opts);
    const N = 64;
    const P = bodyPalette(o.tint);
    const grid = new Array(N * N).fill(null); // {c: colour, part, z}
    const put = (x, y, c, part, z) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x < 0 || y < 0 || x >= N || y >= N) return;
      const i = y * N + x;
      const cur = grid[i];
      if (cur && cur.z > z) return;
      grid[i] = { c, part, z };
    };

    const pose = POSES[o.pose];

    function pillar(r, part, z) {
      for (let row = 0; row < r.h; row++) {
        for (let c = 0; c < r.w; c++) {
          // rounded top
          if (row === 0 && (c < 2 || c > r.w - 3)) continue;
          if (row === 1 && (c < 1 || c > r.w - 2)) continue;
          const inFoot = row >= r.h - r.foot;
          let k;
          if (inFoot) k = c <= 1 ? "footHi" : c >= r.w - 2 ? "footSh" : "foot";
          else if (row <= 2 && c > 0 && c < r.w - 1) k = "hi";
          else if (c === 1) k = "hi";
          else if (c === 3) k = "hi2";
          else if (c === r.w - 2) k = "sh";
          else if (c === r.w - 3) k = "mid";
          else k = "base";
          put(r.x + c, r.y + row, P[k], part, z);
        }
      }
    }

    function arm(a, part, z) {
      // rasterise rotated capsule: local x in [-2.5,2.5], local y in [-len,0]
      const s = Math.sin(rad(a.a));
      const cs = Math.cos(rad(a.a));
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          const dx = x + 0.5 - a.px;
          const dy = y + 0.5 - a.py;
          // rotate by -a: local coordinates
          const lx = dx * cs + dy * s;
          const ly = -dx * s + dy * cs;
          if (Math.abs(lx) > 2.6 || ly < -a.len || ly > 0.5) continue;
          // round the tip
          if (ly < -a.len + 1.2 && Math.abs(lx) > 1.6) continue;
          const seg = Math.abs(((-ly) % 5) - 0) < 0.6 && -ly > 1 && -ly < a.len - 1;
          const seam = seg || (Math.abs(lx) < 0.5 && -ly > a.len - 6);
          const k = seam ? "mid" : lx < -1.3 ? "hi" : lx > 1.3 ? "sh" : "base";
          put(x, y, P[k], part, z);
        }
    }

    // arms behind (z 1), body (z 2..4), arms in front (z 6), kit (z 7..9)
    if (pose) {
      arm(pose.l, "armL", pose.l.front ? 6 : 1);
      arm(pose.r, "armR", pose.r.front ? 6 : 1);
    }
    pillar(G.L, "L", 2);
    pillar(G.R, "R", 2);
    pillar(G.M, "M", 3);

    // screen
    const S = G.S;
    for (let r = 0; r < S.h; r++) for (let c = 0; c < S.w; c++) put(S.x + c, S.y + r, SCREEN.scr, "S", 4);
    for (let c = 1; c < S.w - 1; c++) put(S.x + c, S.y + S.h, P.hi, "M", 3.5);
    // ----- kits (pixel) -----
    const K = (x, y, c, z = 8) => put(x, y, c, "kit" + z, z);
    const rect = (x, y, w, h, c, z = 8) => {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) K(x + i, y + j, c, z);
    };
    const accent = o.accent;
    const kit = o.kit;
    if (kit === "badge" || kit === "lead" || kit === "pm" || kit === "support") {
      // lanyard + ID badge on the middle pillar, under the screen
      K(29, 33, accent, 7); K(30, 34, accent, 7); K(36, 33, accent, 7); K(35, 34, accent, 7);
      rect(30, 35, 6, 6, "#ffffff", 8);
      rect(30, 35, 6, 2, accent, 8.5);
      rect(31, 38, 2, 2, "#c7cbd6", 8.5);
      rect(34, 38, 1, 1, "#9ca3af", 8.5);
      rect(34, 39, 1, 1, "#9ca3af", 8.5);
    }
    if (kit === "lead") {
      // captain's cap on the head capsule
      rect(29, 6, 7, 1, "#1e293b", 7); rect(28, 7, 9, 2, "#1e293b", 7);
      rect(28, 9, 9, 1, "#f8fafc", 7);
      rect(27, 10, 11, 1, "#0f172a", 7);
      K(32, 7, "#fbbf24", 7.5);
    }
    if (kit === "support") {
      // headset: band over head, ear cups, mic
      for (let i = 0; i < 11; i++) K(27 + i, 8, "#374151", 7);
      K(27, 9, "#374151", 7); K(37, 9, "#374151", 7);
      rect(26, 19, 2, 5, "#1f2937", 7);
      rect(37, 19, 2, 5, "#1f2937", 7);
      K(27, 24, "#374151", 7); K(28, 25, "#374151", 7); K(29, 26, "#374151", 7);
      K(30, 26, accent, 9);
    }
    if (kit === "infra") {
      // hard hat on the middle capsule + wrench in raised hand
      rect(28, 7, 9, 3, "#f59e0b", 7);
      rect(29, 6, 7, 1, "#f59e0b", 7);
      rect(27, 10, 11, 1, "#d97706", 7);
      K(31, 7, "#fcd34d", 7.5); K(31, 8, "#fcd34d", 7.5);
      const t = armTip(POSES.wave.l);
      rect(Math.round(t.x) - 1, Math.round(t.y) - 6, 2, 6, "#9ca3af", 8);
      K(Math.round(t.x) - 2, Math.round(t.y) - 7, "#9ca3af", 8); K(Math.round(t.x) + 1, Math.round(t.y) - 7, "#9ca3af", 8);
      K(Math.round(t.x) - 2, Math.round(t.y) - 8, "#9ca3af", 8); K(Math.round(t.x) + 1, Math.round(t.y) - 8, "#9ca3af", 8);
    }
    if (kit === "qa") {
      // magnifying glass in raised hand
      const t = armTip(POSES.wave.l);
      const cx = Math.round(t.x) - 1, cy = Math.round(t.y) - 5;
      const ring = [".rrr.", "r...r", "r...r", "r...r", ".rrr."];
      ring.forEach((r, j) => [...r].forEach((ch, i) => {
        if (ch === "r") K(cx - 2 + i, cy - 2 + j, "#4b5563", 8);
        else if (j > 0 && j < 4 && i > 0 && i < 4) K(cx - 2 + i, cy - 2 + j, "#bae6fd", 7.5);
      }));
      K(cx + 1, cy + 3, "#4b5563", 8); K(cx + 1, cy + 4, "#4b5563", 8);
    }
    if (kit === "designer") {
      // glasses over the screen + paintbrush
      const gl = ["kkk.kkk", "k.kkk.k", "kkk.kkk"];
      gl.forEach((r, j) => [...r].forEach((ch, i) => ch === "k" && K(29 + i, 24 + j, "#e5e7eb", 6)));
      const t = armTip(POSES.wave.l);
      rect(Math.round(t.x) - 0, Math.round(t.y) - 6, 1, 6, "#92400e", 8);
      rect(Math.round(t.x) - 1, Math.round(t.y) - 9, 3, 3, accent, 8);
    }
    if (kit === "engineer") {
      // laptop held in front
      rect(23, 33, 18, 10, "#1f2937", 7);
      rect(24, 34, 16, 8, "#0b0d12", 7.2);
      rect(25, 35, 4, 1, SCREEN.b, 7.4); rect(26, 37, 6, 1, SCREEN.g, 7.4); rect(26, 39, 3, 1, SCREEN.r, 7.4); rect(30, 39, 5, 1, SCREEN.g, 7.4);
      rect(22, 43, 20, 2, "#4b5563", 7);
      K(37, 35, "#e5e7eb", 7.4); K(38, 35, "#e5e7eb", 7.4);
    }
    if (kit === "pm") {
      // clipboard held in front (sits over the badge)
      rect(26, 33, 13, 13, "#a16207", 7.6);
      rect(27, 35, 11, 10, "#fefce8", 7.8);
      rect(30, 32, 5, 2, "#6b7280", 7.9);
      for (const yy of [37, 39, 41]) { K(28, yy, "#22c55e", 8); rect(30, yy, 6, 1, "#9ca3af", 8); }
    }
    if (kit === "data") {
      // little bar chart floating at the pointing hand
      const t = armTip(POSES.point.r);
      const bx = Math.round(t.x) - 7, by = Math.round(t.y) - 1;
      rect(bx, by - 3, 2, 3, "#60a5fa", 8); rect(bx + 3, by - 6, 2, 6, "#a78bfa", 8); rect(bx + 6, by - 9, 2, 9, "#4ade80", 8);
    }
    if (kit === "coffee") {
      const t = armTip(POSES.wave.l);
      const mx = Math.round(t.x) - 2, my = Math.round(t.y) - 5;
      rect(mx, my, 4, 4, accent, 8);
      rect(mx + 4, my + 1, 1, 2, accent, 8);
      K(mx + 1, my - 2, "#9ca3af", 8); K(mx + 2, my - 3, "#9ca3af", 8);
    }

    // ----- outline pass -----
    const out = grid.slice();
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const cell = grid[y * N + x];
        if (!cell) continue;
        if (String(cell.part).startsWith("kit")) continue;
        if (cell.part === "S") continue;
        const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (const [dx, dy] of nb) {
          const nx = x + dx, ny = y + dy;
          const n = nx < 0 || ny < 0 || nx >= N || ny >= N ? null : grid[ny * N + nx];
          if (!n || (n.part !== cell.part && n.z > cell.z && !String(n.part).startsWith("kit") && n.part !== "S")) {
            out[y * N + x] = { ...cell, c: P.ol };
            break;
          }
        }
      }

    // ----- emit svg with horizontal run merging -----
    let rects = "";
    for (let y = 0; y < N; y++) {
      let x = 0;
      while (x < N) {
        const cell = out[y * N + x];
        if (!cell) { x++; continue; }
        let w = 1;
        while (x + w < N && out[y * N + x + w] && out[y * N + x + w].c === cell.c) w++;
        rects += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${cell.c}"/>`;
        x += w;
      }
    }
    const extras = px2Screen(o, G.S.x, G.S.y) + statusExtras(o, "pixel");
    const vb = o.crop === "bust" ? "14 4 36 36" : "8 2 48 52";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${o.size}" height="${o.size}" shape-rendering="crispEdges" role="img" aria-label="${esc(o.label)}">${rects}${extras}</svg>`;
  }

  // floating status glyphs (! , ? , zZ , sparkle, heart) – same for both renderers
  function statusExtras(o, style) {
    const px = style === "pixel";
    const at = { x: 12, y: 9 };
    if (o.mark === "needs") {
      return px
        ? `<g fill="#f43f5e"><rect x="13" y="6" width="2" height="5"/><rect x="13" y="12" width="2" height="2"/></g>`
        : `<g fill="#f43f5e"><rect x="12.6" y="5.5" width="2.6" height="6" rx="1.3"/><circle cx="13.9" cy="13.6" r="1.4"/></g>`;
    }
    if (o.mark === "done") {
      return px
        ? `<g fill="#fbbf24"><rect x="13" y="7" width="1" height="5"/><rect x="11" y="9" width="5" height="1"/><rect x="12" y="8" width="3" height="3"/></g>`
        : `<path d="M14 5 L15.2 8.8 L19 10 L15.2 11.2 L14 15 L12.8 11.2 L9 10 L12.8 8.8 Z" fill="#fbbf24"/>`;
    }
    if (o.mark === "love") {
      return px
        ? `<g fill="#fb7185"><rect x="11" y="8" width="2" height="1"/><rect x="14" y="8" width="2" height="1"/><rect x="10" y="9" width="7" height="2"/><rect x="11" y="11" width="5" height="1"/><rect x="12" y="12" width="3" height="1"/><rect x="13" y="13" width="1" height="1"/></g>`
        : `<path d="M13.5 15 C9 11.5 9.5 7.8 11.8 7.8 C12.8 7.8 13.3 8.5 13.5 9 C13.7 8.5 14.2 7.8 15.2 7.8 C17.5 7.8 18 11.5 13.5 15 Z" fill="#fb7185"/>`;
    }
    if (o.mark === "sleep") {
      return `<g fill="${o.eye}" font-family="ui-monospace,Menlo,monospace" font-weight="700"><text x="40" y="9" font-size="5">z</text><text x="44" y="6" font-size="3.5">z</text></g>`;
    }
    if (o.mark === "thinking") {
      return px
        ? `<g fill="#a78bfa"><rect x="40" y="8" width="2" height="2"/><rect x="44" y="6" width="2" height="2"/><rect x="48" y="4" width="2" height="2"/></g>`
        : `<g fill="#a78bfa"><circle cx="41" cy="9" r="1.1"/><circle cx="45" cy="7" r="1.1"/><circle cx="49" cy="5" r="1.1"/></g>`;
    }
    if (o.mark === "working") {
      return px
        ? `<g class="am-spin" fill="${o.eye}"><rect x="46" y="6" width="2" height="2"/><rect x="49" y="6" width="2" height="2" opacity=".6"/><rect x="52" y="6" width="2" height="2" opacity=".3"/></g>`
        : `<g fill="${o.eye}"><circle class="am-dot1" cx="47" cy="7" r="1.1"/><circle class="am-dot2" cx="50.5" cy="7" r="1.1"/><circle class="am-dot3" cx="54" cy="7" r="1.1"/></g>`;
    }
    void at;
    return "";
  }

  // ---------- SOFT renderer ----------
  let uid = 0;
  function renderSoft(opts) {
    const o = normalise(opts);
    const P = bodyPalette(o.tint);
    const id = "am" + ++uid;
    const pose = POSES[o.pose];
    const grad = `
      <linearGradient id="${id}b" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="${P.hi}"/><stop offset=".35" stop-color="${P.base}"/>
        <stop offset=".75" stop-color="${P.mid}"/><stop offset="1" stop-color="${P.sh}"/>
      </linearGradient>
      <linearGradient id="${id}f" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="${P.footHi}"/><stop offset="1" stop-color="${P.footSh}"/>
      </linearGradient>
      <radialGradient id="${id}g" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="${o.eye}" stop-opacity=".25"/><stop offset="1" stop-color="${o.eye}" stop-opacity="0"/></radialGradient>`;
    const sw = o.flat ? 0.8 : 0.55;
    const bodyFill = o.flat ? P.base : `url(#${id}b)`;
    const footFill = o.flat ? P.foot : `url(#${id}f)`;
    const pill = (r) => {
      const rx = 3.6;
      const clip = `${id}c${r.x}`;
      return `<clipPath id="${clip}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${rx}"/></clipPath>
        <g clip-path="url(#${clip})"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${bodyFill}"/>
        <rect x="${r.x}" y="${r.y + r.h - r.foot}" width="${r.w}" height="${r.foot}" fill="${footFill}"/>
        ${o.flat ? "" : `<rect x="${r.x + 1.6}" y="${r.y + 2}" width="${0.9}" height="${r.h - r.foot - 3}" rx=".45" fill="${P.hi}" opacity=".9"/>`}</g>
        <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${rx}" fill="none" stroke="${P.ol}" stroke-width="${sw}"/>`;
    };
    const armSvg = (a) => {
      const segs = [];
      for (let d = 5; d < a.len - 0.5; d += 5) segs.push(`<line x1="${a.px - 2.5}" y1="${a.py - d}" x2="${a.px + 2.5}" y2="${a.py - d}" stroke="${P.mid}" stroke-width=".5"/>`);
      return `<g transform="rotate(${a.a} ${a.px} ${a.py})"><rect x="${a.px - 2.6}" y="${a.py - a.len}" width="5.2" height="${a.len + 1}" rx="2.2" fill="${bodyFill}" stroke="${P.ol}" stroke-width="${sw}"/>${segs.join("")}<line x1="${a.px}" y1="${a.py - a.len + 0.6}" x2="${a.px}" y2="${a.py - a.len + 4}" stroke="${P.mid}" stroke-width=".5"/></g>`;
    };
    const S = G.S;
    const [l1, l2] = STATUS_LINES[o.status] || STATUS_LINES.idle;
    const lineCls = o.status === "working" ? ` class="am-type"` : "";
    const codeLines = `<g stroke-linecap="round" stroke-width=".7"${lineCls}>
        <line x1="${S.x + 1.3}" y1="${S.y + 1.5}" x2="${S.x + 3.8}" y2="${S.y + 1.5}" stroke="${SCREEN[l1]}"/>
        <line x1="${S.x + 1.3}" y1="${S.y + 2.7}" x2="${S.x + 3}" y2="${S.y + 2.7}" stroke="${SCREEN[l1]}"/>
        <line x1="${S.x + 5.4}" y1="${S.y + 1.5}" x2="${S.x + 7.7}" y2="${S.y + 1.5}" stroke="${SCREEN[l2]}"/>
        <line x1="${S.x + 6.2}" y1="${S.y + 2.7}" x2="${S.x + 7.7}" y2="${S.y + 2.7}" stroke="${SCREEN[l2]}"/></g>`;
    const face = softFace(o, S);
    const screen = `<rect x="${S.x + 0.4}" y="${S.y}" width="${S.w - 0.8}" height="${S.h}" rx="1.4" fill="${SCREEN.scr}" stroke="${P.ol}" stroke-width="${sw}"/>
      ${o.flat ? "" : `<rect x="${S.x + 0.4}" y="${S.y}" width="${S.w - 0.8}" height="${S.h}" rx="1.4" fill="url(#${id}g)"/>`}
      <rect x="${S.x + 1.2}" y="${S.y + S.h + 0.5}" width="${S.w - 2.4}" height=".6" rx=".3" fill="${P.hi}"/>
      ${codeLines}${face}`;
    const back = pose ? [pose.l, pose.r].filter((a) => !a.front).map(armSvg).join("") : "";
    const front = pose ? [pose.l, pose.r].filter((a) => a.front).map(armSvg).join("") : "";
    const kit = softKit(o);
    const shadow = `<ellipse cx="32.5" cy="51" rx="15" ry="1.6" fill="#000" opacity=".12"/>`;
    const vb = o.crop === "bust" ? "14 4 36 36" : "8 2 48 52";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${o.size}" height="${o.size}" role="img" aria-label="${esc(o.label)}"><defs>${grad}</defs>${o.crop === "bust" ? "" : shadow}${kit.back}${back}${pill(G.L)}${pill(G.R)}${pill(G.M)}${screen}${kit.mid}${front}${kit.front}${statusExtras(o, "soft")}</svg>`;
  }

  function softFace(o, S) {
    const cx1 = S.x + 2.7, cx2 = S.x + 6.3, ey = S.y + 5.6, my = S.y + 8.4, mx = S.x + 4.5;
    const e = o.eye;
    const st = `stroke="${e}" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
    const cheeks = `<ellipse cx="${S.x + 1.4}" cy="${S.y + 7.6}" rx=".9" ry=".5" fill="${SCREEN.cheek}" opacity=".9"/><ellipse cx="${S.x + 7.6}" cy="${S.y + 7.6}" rx=".9" ry=".5" fill="${SCREEN.cheek}" opacity=".9"/>`;
    const arcEye = (x) => `<path d="M${x - 1} ${ey + 0.5} Q${x} ${ey - 1.1} ${x + 1} ${ey + 0.5}" ${st}/>`;
    const smile = `<path d="M${mx - 0.9} ${my - 0.3} Q${mx} ${my + 0.8} ${mx + 0.9} ${my - 0.3}" ${st}/>`;
    switch (o.expression) {
      case "joy":
        return `${arcEye(cx1)}${arcEye(cx2)}${cheeks}<path d="M${mx - 1.2} ${my - 0.5} Q${mx} ${my + 1.8} ${mx + 1.2} ${my - 0.5} Z" fill="${e}"/>`;
      case "surprised":
        return `<ellipse cx="${cx1}" cy="${ey}" rx=".75" ry="1.1" fill="${e}"/><ellipse cx="${cx2}" cy="${ey}" rx=".75" ry="1.1" fill="${e}"/>${cheeks}<ellipse cx="${mx}" cy="${my + 0.4}" rx=".65" ry=".8" ${st}/>`;
      case "focused":
        return `<line x1="${cx1 - 1}" y1="${ey + 0.3}" x2="${cx1 + 1}" y2="${ey + 0.3}" ${st}/><line x1="${cx2 - 1}" y1="${ey + 0.3}" x2="${cx2 + 1}" y2="${ey + 0.3}" ${st}/>${cheeks}<line x1="${mx - 0.8}" y1="${my}" x2="${mx + 0.8}" y2="${my}" ${st}/>`;
      case "thinking":
        return `<circle cx="${cx1 + 0.4}" cy="${ey - 0.4}" r=".7" fill="${e}"/><circle cx="${cx2 + 0.4}" cy="${ey - 0.4}" r=".7" fill="${e}"/>${cheeks}<path d="M${mx - 0.4} ${my} L${mx + 1} ${my - 0.4}" ${st}/>`;
      case "sad":
        return `<path d="M${cx1 - 1} ${ey - 0.6} L${cx1 + 0.8} ${ey + 0.1} L${cx1 - 1} ${ey + 0.8}" ${st}/><path d="M${cx2 + 1} ${ey - 0.6} L${cx2 - 0.8} ${ey + 0.1} L${cx2 + 1} ${ey + 0.8}" ${st}/>${cheeks}<path d="M${mx - 0.9} ${my + 0.5} Q${mx} ${my - 0.6} ${mx + 0.9} ${my + 0.5}" ${st}/>`;
      case "sleep":
        return `<path d="M${cx1 - 1} ${ey} Q${cx1} ${ey + 0.9} ${cx1 + 1} ${ey}" stroke="${SCREEN.eyeDim}" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M${cx2 - 1} ${ey} Q${cx2} ${ey + 0.9} ${cx2 + 1} ${ey}" stroke="${SCREEN.eyeDim}" stroke-width=".8" fill="none" stroke-linecap="round"/><circle cx="${mx}" cy="${my}" r=".4" fill="${SCREEN.eyeDim}"/>`;
      case "wink":
        return `<ellipse cx="${cx1}" cy="${ey}" rx=".75" ry="1" fill="${e}"/>${arcEye(cx2)}${cheeks}${smile}`;
      case "love":
        return `<path d="M${cx1} ${ey + 1} C${cx1 - 1.6} ${ey - 0.2} ${cx1 - 0.9} ${ey - 1.4} ${cx1} ${ey - 0.6} C${cx1 + 0.9} ${ey - 1.4} ${cx1 + 1.6} ${ey - 0.2} ${cx1} ${ey + 1} Z" fill="${SCREEN.cheek}"/><path d="M${cx2} ${ey + 1} C${cx2 - 1.6} ${ey - 0.2} ${cx2 - 0.9} ${ey - 1.4} ${cx2} ${ey - 0.6} C${cx2 + 0.9} ${ey - 1.4} ${cx2 + 1.6} ${ey - 0.2} ${cx2} ${ey + 1} Z" fill="${SCREEN.cheek}"/>${smile}`;
      default:
        return `${arcEye(cx1)}${arcEye(cx2)}${cheeks}${smile}`;
    }
  }

  function softKit(o) {
    const a = o.accent;
    const r = { back: "", mid: "", front: "" };
    const badge = `<path d="M29.4 32.3 L31.3 35.6 M35.6 32.3 L33.7 35.6" stroke="${a}" stroke-width=".7" stroke-linecap="round"/>
      <rect x="29.6" y="35.2" width="5.8" height="6.4" rx=".9" fill="#fff" stroke="#9ca3af" stroke-width=".35"/>
      <path d="M29.6 36.1 a.9 .9 0 0 1 .9-.9 h4 a.9 .9 0 0 1 .9.9 v1.1 h-5.8z" fill="${a}"/>
      <circle cx="31.4" cy="39.1" r=".9" fill="#cbd5e1"/><rect x="32.8" y="38.5" width="1.8" height=".45" rx=".2" fill="#9ca3af"/><rect x="32.8" y="39.5" width="1.3" height=".45" rx=".2" fill="#cbd5e1"/>`;
    const tipL = armTip(POSES.wave.l);
    switch (o.kit) {
      case "badge":
        r.mid = badge; break;
      case "lead":
        r.mid = badge;
        r.front = `<path d="M27.4 10.4 Q27.2 5.6 32.5 5.2 Q37.8 5.6 37.6 10.4 Z" fill="#1e293b" stroke="#0f172a" stroke-width=".4"/>
          <rect x="27.3" y="9" width="10.4" height="1.6" fill="#f8fafc"/>
          <path d="M26.2 10.4 H38.8 Q38.6 12 32.5 12 Q26.4 12 26.2 10.4 Z" fill="#0f172a"/>
          <path d="M32.5 6.3 l.55 1.1 1.2.15 -.9.8 .25 1.2 -1.1-.6 -1.1.6 .25-1.2 -.9-.8 1.2-.15z" fill="#fbbf24"/>`;
        break;
      case "support":
        r.mid = badge + `<path d="M27.2 20 V12.5 Q32.5 6.2 37.8 12.5 V20" stroke="#374151" stroke-width="1.1" fill="none"/>
          <rect x="25.9" y="18.6" width="2.4" height="5" rx="1" fill="#1f2937"/><rect x="36.7" y="18.6" width="2.4" height="5" rx="1" fill="#1f2937"/>
          <path d="M27.4 23.4 Q28 27 30.4 27.2" stroke="#374151" stroke-width=".6" fill="none"/><circle cx="30.6" cy="27.2" r=".7" fill="${a}"/>`;
        break;
      case "infra":
        r.front = `<path d="M27.6 10.6 Q27.6 5.4 32.5 5.4 Q37.4 5.4 37.4 10.6 Z" fill="#f59e0b" stroke="#92400e" stroke-width=".4"/>
          <rect x="26.4" y="10.2" width="12.2" height="1.5" rx=".7" fill="#d97706" stroke="#92400e" stroke-width=".35"/>
          <rect x="31.8" y="5.6" width="1.4" height="4.6" rx=".5" fill="#fcd34d"/>
          <g transform="translate(${tipL.x} ${tipL.y}) rotate(-20)"><rect x="-.7" y="-7" width="1.4" height="6" rx=".5" fill="#9ca3af" stroke="#4b5563" stroke-width=".3"/><path d="M-2 -9.6 a2 2 0 1 0 4 0 l-.9 0 0 1.2 -2.2 0 0 -1.2z" fill="#9ca3af" stroke="#4b5563" stroke-width=".3"/></g>`;
        break;
      case "qa":
        r.front = `<g transform="translate(${tipL.x} ${tipL.y}) rotate(-25)"><rect x="-.6" y="-4" width="1.2" height="3.5" rx=".5" fill="#4b5563"/><circle cx="0" cy="-6.6" r="2.7" fill="#bae6fd" fill-opacity=".55" stroke="#4b5563" stroke-width=".8"/><path d="M-1.4 -7.6 q.6 -1 1.6 -1.1" stroke="#fff" stroke-width=".4" fill="none"/></g>`;
        break;
      case "designer":
        r.mid = `<g fill="none" stroke="#e5e7eb" stroke-width=".55"><rect x="${G.S.x + 1.2}" y="${G.S.y + 4.3}" width="3" height="2.6" rx=".9"/><rect x="${G.S.x + 4.8}" y="${G.S.y + 4.3}" width="3" height="2.6" rx=".9"/><line x1="${G.S.x + 4.2}" y1="${G.S.y + 5.2}" x2="${G.S.x + 4.8}" y2="${G.S.y + 5.2}"/></g>`;
        r.front = `<g transform="translate(${tipL.x} ${tipL.y}) rotate(-15)"><rect x="-.5" y="-6.5" width="1" height="6" rx=".4" fill="#92400e"/><rect x="-.8" y="-7.4" width="1.6" height="1.2" fill="#9ca3af"/><path d="M-.9 -7.4 Q0 -11 .9 -7.4 Z" fill="${a}"/></g>`;
        break;
      case "engineer":
        r.front = `<rect x="23" y="32.6" width="19" height="11" rx="1" fill="#1f2937" stroke="#111827" stroke-width=".4"/>
          <rect x="24" y="33.6" width="17" height="9" rx=".5" fill="#0b0d12"/>
          <g stroke-linecap="round" stroke-width=".7"><line x1="25.4" y1="35.2" x2="29" y2="35.2" stroke="${SCREEN.b}"/><line x1="26.4" y1="37" x2="32" y2="37" stroke="${SCREEN.g}"/><line x1="26.4" y1="38.8" x2="28.6" y2="38.8" stroke="${SCREEN.r}"/><line x1="29.6" y1="38.8" x2="34.6" y2="38.8" stroke="${SCREEN.g}"/><line x1="25.4" y1="40.6" x2="27.6" y2="40.6" stroke="${SCREEN.b}"/></g>
          <circle cx="38" cy="35" r=".35" fill="#e5e7eb"/><circle cx="39.2" cy="35" r=".35" fill="#e5e7eb"/>
          <path d="M21.6 43.6 h21.8 l-1.2 1.8 h-19.4z" fill="#4b5563" stroke="#111827" stroke-width=".35"/>`;
        break;
      case "pm":
        r.front = `<rect x="26" y="33" width="13" height="13.5" rx="1" fill="#a16207" stroke="#713f12" stroke-width=".4"/>
          <rect x="27" y="35" width="11" height="10.5" rx=".4" fill="#fefce8"/>
          <rect x="30" y="32.2" width="5" height="2.2" rx=".6" fill="#6b7280"/>
          ${[37, 39.4, 41.8].map((yy, i) => `<path d="M28 ${yy} l.6 .6 1.1-1.2" stroke="${i < 2 ? "#22c55e" : "#cbd5e1"}" stroke-width=".5" fill="none" stroke-linecap="round"/><line x1="30.6" y1="${yy}" x2="36.4" y2="${yy}" stroke="#cbd5e1" stroke-width=".55" stroke-linecap="round"/>`).join("")}`;
        break;
      case "data": {
        const t = armTip(POSES.point.r);
        r.front = `<g transform="translate(${t.x - 6.8} ${t.y - 1.2})"><rect x="0" y="-3" width="1.8" height="3" rx=".4" fill="#60a5fa"/><rect x="2.6" y="-6" width="1.8" height="6" rx=".4" fill="#a78bfa"/><rect x="5.2" y="-9" width="1.8" height="9" rx=".4" fill="#4ade80"/></g>`;
        break;
      }
      case "coffee":
        r.front = `<g transform="translate(${tipL.x} ${tipL.y})"><rect x="-2.2" y="-4.6" width="4" height="4.4" rx=".7" fill="${a}" stroke="#374151" stroke-width=".35"/><path d="M1.8 -3.6 h.6 a1 1 0 0 1 0 2.2 h-.6" stroke="${a}" stroke-width=".6" fill="none"/><path d="M-.8 -5.4 q-.6 -.8 0 -1.6 M.4 -5.6 q-.6 -.8 0 -1.6" stroke="#9ca3af" stroke-width=".35" fill="none"/></g>`;
        break;
    }
    return r;
  }

  // ---------- FACE renderer (avatars, 16–40 px) ----------
  function renderFace(opts) {
    const o = normalise(opts);
    const P = bodyPalette(o.tint);
    const S = G.S;
    if (o.style === "pixel") {
      // 12-unit pixel tile: body-tinted squircle with the 2x screen face
      let t = "";
      const rows = [[2, 8], [1, 10], [0, 12], [0, 12], [0, 12], [0, 12], [0, 12], [0, 12], [0, 12], [0, 12], [1, 10], [2, 8]];
      rows.forEach(([x, w], y) => {
        t += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${y < 3 ? P.hi : y > 9 ? P.mid : P.base}"/>`;
      });
      t += `<rect x="1.5" y="1.5" width="9" height="9" fill="${SCREEN.scr}"/>`;
      const ring = o.ring ? `<rect x=".25" y=".25" width="11.5" height="11.5" fill="none" stroke="${o.ring}" stroke-width=".5"/>` : "";
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" width="${o.size}" height="${o.size}" shape-rendering="crispEdges" role="img" aria-label="${esc(o.label)}">${t}${px2Screen(o, 1.5, 1.2)}${ring}</svg>`;
    }
    const id = "af" + ++uid;
    const ring = o.ring ? `<rect x="0.6" y="0.6" width="22.8" height="22.8" rx="7" fill="none" stroke="${o.ring}" stroke-width="1.2"/>` : "";
    const [l1, l2] = STATUS_LINES[o.status] || STATUS_LINES.idle;
    const F = { x: 0, y: 0 };
    const lines = `<g stroke-linecap="round" stroke-width=".75"${o.status === "working" ? ' class="am-type"' : ""}>
      <line x1="1.4" y1="1.6" x2="3.6" y2="1.6" stroke="${SCREEN[l1]}"/><line x1="5.4" y1="1.6" x2="7.6" y2="1.6" stroke="${SCREEN[l2]}"/></g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${o.size}" height="${o.size}" role="img" aria-label="${esc(o.label)}">
      <defs><linearGradient id="${id}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${P.hi}"/><stop offset="1" stop-color="${P.mid}"/></linearGradient></defs>
      <rect x="1" y="1" width="22" height="22" rx="6.8" fill="${o.style === "flat" ? P.base : `url(#${id})`}" stroke="${o.style === "flat" ? P.ol : P.sh}" stroke-width="${o.style === "flat" ? 0.9 : 0.6}"/>
      <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4" fill="${SCREEN.scr}"/>
      <g transform="translate(4 2.4) scale(1.78)">${lines}${softFace(o, F)}</g>${ring}</svg>`;
  }

  // ---------- options ----------
  function normalise(opts) {
    const o = Object.assign(
      { flat: false, style: "soft", expression: "happy", pose: "wave", kit: "none", tint: "silver", accent: "#6366f1", eye: SCREEN.eye, status: "idle", mark: null, size: 160, label: "Alan teammate", crop: null },
      opts || {},
    );
    if (o.kit && KITS[o.kit] && KITS[o.kit].pose && !(opts && opts.pose)) o.pose = KITS[o.kit].pose;
    if (o.pose === "none") o.pose = null;
    return o;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  }

  // Preset moods = expression + status + mark, the vocabulary the UI uses
  const MOODS = {
    idle: { expression: "happy", status: "idle" },
    hello: { expression: "happy", status: "idle", pose: "wave", mark: "love" },
    working: { expression: "focused", status: "working", mark: "working" },
    thinking: { expression: "thinking", status: "thinking", mark: "thinking", pose: "think" },
    needs: { expression: "surprised", status: "needs", mark: "needs", pose: "wave" },
    blocked: { expression: "sad", status: "blocked", pose: "down" },
    done: { expression: "joy", status: "done", mark: "done", pose: "cheer" },
    paused: { expression: "sleep", status: "paused", mark: "sleep", pose: "down" },
  };

  global.AlanMascot = {
    pixel: renderPixel,
    soft: renderSoft,
    face: renderFace,
    render: (o) => ((o && o.style) === "pixel" ? renderPixel(o) : (o && o.style) === "flat" ? renderSoft({ ...o, flat: true }) : renderSoft(o)),
    TINTS: Object.keys(TINTS),
    KITS: Object.keys(KITS),
    EXPRESSIONS: Object.keys(PX_FACES),
    POSES: Object.keys(POSES),
    MOODS,
    palette: bodyPalette,
  };
})(typeof window !== "undefined" ? window : globalThis);
