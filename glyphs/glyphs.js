/*
 * Alan teammate monograms.
 * Letters are drawn with round-capped strokes whose weight matches the Alan mark:
 * mark capsules are 3 units wide on an 11-wide grid, so stroke = 0.27 x letter width.
 * Letter box: 10 x 12 units.
 */
(function (g) {
  "use strict";
  const L = {
    A: "M1.4 10.8 L5 1.2 L8.6 10.8 M2.9 7 H7.1",
    B: "M1.8 1.2 V10.8 M1.8 1.2 H5.4 A2.4 2.4 0 0 1 5.4 6 H1.8 M1.8 6 H5.9 A2.4 2.4 0 0 1 5.9 10.8 H1.8",
    C: "M8.4 2.8 A4.2 4.8 0 1 0 8.4 9.2",
    D: "M1.8 1.2 V10.8 H4.4 A4 4.8 0 0 0 4.4 1.2 Z",
    E: "M8 1.2 H1.8 V10.8 H8 M1.8 6 H6.6",
    F: "M8 1.2 H1.8 V10.8 M1.8 6 H6.6",
    G: "M8.4 2.8 A4.2 4.8 0 1 0 8.8 6.8 H5.4",
    H: "M1.6 1.2 V10.8 M8.4 1.2 V10.8 M1.6 6 H8.4",
    I: "M5 1.2 V10.8",
    J: "M7.4 1.2 V7.6 A3.1 3.2 0 0 1 1.4 8.4",
    K: "M1.8 1.2 V10.8 M8.2 1.2 L1.9 7.2 M4.1 5.1 L8.4 10.8",
    L: "M1.8 1.2 V10.8 H8",
    M: "M1.2 10.8 V1.2 L5 7.2 L8.8 1.2 V10.8",
    N: "M1.6 10.8 V1.2 L8.4 10.8 V1.2",
    O: "M5 1.2 A3.8 4.8 0 1 1 4.99 1.2 Z",
    P: "M1.8 10.8 V1.2 H5.4 A2.7 2.7 0 0 1 5.4 6.6 H1.8",
    Q: "M5 1.2 A3.8 4.8 0 1 1 4.99 1.2 Z M6.2 8.2 L8.8 10.8",
    R: "M1.8 10.8 V1.2 H5.4 A2.7 2.7 0 0 1 5.4 6.6 H1.8 M5.2 6.6 L8.4 10.8",
    S: "M8 2.6 Q6.8 1.2 5 1.2 Q1.8 1.2 1.9 3.5 Q2 5.5 5 6 Q8.2 6.5 8.2 8.5 Q8.2 10.8 5 10.8 Q2.8 10.8 1.6 9.4",
    T: "M1.2 1.2 H8.8 M5 1.2 V10.8",
    U: "M1.6 1.2 V7.2 A3.4 3.6 0 0 0 8.4 7.2 V1.2",
    V: "M1.2 1.2 L5 10.8 L8.8 1.2",
    W: "M0.6 1.2 L2.7 10.8 L5 4.4 L7.3 10.8 L9.4 1.2",
    X: "M1.4 1.2 L8.6 10.8 M8.6 1.2 L1.4 10.8",
    Y: "M1.2 1.2 L5 6.4 L8.8 1.2 M5 6.4 V10.8",
    Z: "M1.6 1.2 H8.4 L1.6 10.8 H8.4",
  };

  // teammate colours: Alan's status + chart tones, light / dark
  const COLORS = {
    green: ["#14854E", "#5FB480"],
    blue: ["#3774BE", "#6CA0E5"],
    purple: ["#775FB4", "#A490DF"],
    orange: ["#D95926", "#F2825A"],
    pink: ["#C2477F", "#EA7BAF"],
    amber: ["#B88700", "#E8B54F"],
    teal: ["#0E8A8A", "#4FC3C3"],
    graphite: ["#3F3F46", "#A1A1AA"],
  };
  const isDark = () => document.documentElement.classList.contains("dark");
  const col = (c) => (COLORS[c] || COLORS.blue)[isDark() ? 1 : 0];

  const letter = (ch, x, y, s, color, w) =>
    `<path d="${L[ch.toUpperCase()] || L.A}" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width="${w / s}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // status ring / pip, drawn around a 24-unit tile
  function status(st, shape, color) {
    const W = "var(--warning)", R = "var(--danger)", G = "var(--success)";
    const ringPath = shape === "capsule" ? `<rect x="4.4" y="-2.1" width="15.2" height="28.2" rx="7.6"` : shape === "circle" ? `<circle cx="12" cy="12" r="14.1"` : `<rect x="-2.1" y="-2.1" width="28.2" height="28.2" rx="9.4"`;
    if (st === "needs") return `${ringPath} fill="none" stroke="${W}" stroke-width="1.5"/>`;
    if (st === "stuck") return `${ringPath} fill="none" stroke="${R}" stroke-width="1.5"/>`;
    if (st === "working") return `${ringPath} fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="16 63" class="gl-orbit" pathLength="79"/>`;
    if (st === "done") return `<circle cx="${shape === "capsule" ? 17.5 : 21}" cy="21" r="4.2" fill="${G}" stroke="var(--background)" stroke-width="1.4"/><path d="M${shape === "capsule" ? 15.6 : 19.1} 21 l1.3 1.3 2.4-2.6" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    return "";
  }

  /*
   * style:
   *  solid    colour tile, white capsule letter
   *  tint     Alan avatar style: colour at 16% + coloured letter
   *  capsule  tall pill (one capsule of the mark), white letter
   *  outline  coloured ring, coloured letter, no fill
   *  inter    plain Inter initial on a solid tile (baseline for comparison)
   */
  function glyph(o) {
    const { ch = "A", color = "blue", style = "solid", size = 40, st = "idle", lead = false } = o;
    const c = col(color);
    const paused = st === "paused";
    const w = 2.6; // stroke in tile units (matches mark ratio)
    let tile = "", fg = "#fff", shape = "squircle";
    if (style === "solid") tile = `<rect width="24" height="24" rx="7.4" fill="${c}"/>`;
    if (style === "tint") { tile = `<rect width="24" height="24" rx="7.4" fill="${c}" fill-opacity="${isDark() ? 0.24 : 0.14}"/>`; fg = c; }
    if (style === "outline") { tile = `<rect x="1" y="1" width="22" height="22" rx="6.6" fill="none" stroke="${c}" stroke-width="1.8"/>`; fg = c; }
    if (style === "capsule") { tile = `<rect x="6.5" y="0" width="11" height="24" rx="5.5" fill="${c}"/>`; shape = "capsule"; }
    if (style === "circle") { tile = `<circle cx="12" cy="12" r="12" fill="${c}"/>`; shape = "circle"; }
    if (style === "inter") tile = `<rect width="24" height="24" rx="7.4" fill="${c}"/>`;
    let mark;
    if (style === "inter") mark = `<text x="12" y="16.6" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="600" font-size="13" fill="#fff">${ch.toUpperCase()}</text>`;
    else if (style === "capsule") mark = letter(ch, 8.6, 7.4, 0.68, fg, w * 0.66);
    else mark = letter(ch, 7, 5.6, 1.0, fg, w).replace(/scale\(1\)/, "scale(1)");
    // letter sized ~10x12 inside 24 box → scale 1 sits at (7,6) .. (17,18)
    const leadTab = lead ? (shape === "capsule" ? `<rect x="9" y="-4.9" width="6" height="2.4" rx="1.2" fill="var(--foreground)"/>` : `<rect x="8" y="-4.9" width="8" height="2.4" rx="1.2" fill="var(--foreground)"/>`) : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3.4 -5.4 30.8 32.4" width="${size}" height="${size * 32.4 / 30.8}" style="${paused ? "opacity:.45;filter:grayscale(1)" : ""}" role="img" aria-label="${ch}">${tile}${mark}${status(st, shape, c)}${leadTab}</svg>`;
  }

  g.AlanGlyph = { glyph, letters: Object.keys(L), path: (ch) => L[ch], COLORS: Object.keys(COLORS), col };
})(window);
