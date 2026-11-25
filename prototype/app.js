/* Alan Pilots — clickable prototype (round 1).
   Static mock data, no backend. Every screen in the judge's list (debate-3-verdict.md §H) is reachable from the
   sidebar or the "Tour" panel. Built on Alan's real tokens and the AlanMascot renderer. */
(function () {
  "use strict";
  const M = window.AlanMascot;

  // ---------------------------------------------------------------- icons
  const P = {
    home: "M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    inbox: "M22 12h-6l-2 3h-4l-2-3H2 M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
    list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35",
    plus: "M12 5v14M5 12h14",
    more: "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    chev: "M9 18l6-6-6-6",
    chevd: "M6 9l6 6 6-6",
    x: "M18 6 6 18M6 6l12 12",
    up: "M12 19V5M5 12l7-7 7 7",
    pr: "M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 9v12 M13 6h3a2 2 0 0 1 2 2v7",
    check: "M20 6 9 17l-5-5",
    task: "M9 11l3 3L22 4 M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
    doc: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6",
    pause: "M6 4h4v16H6zM14 4h4v16h-4z",
    stop: "M6 6h12v12H6z",
    sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",
    moon: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
    clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2",
    arrow: "M5 12h14M12 5l7 7-7 7",
    badge: "M3 5h18v14H3z M7 15h4 M7 11h2 M15 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
    shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z",
    compass: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36z",
    cmd: "M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z",
    panel: "M3 3h18v18H3z M15 3v18",
    snooze: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M9 9h6l-6 6h6",
    repeat: "M17 1l4 4-4 4 M3 11V9a4 4 0 0 1 4-4h14 M7 23l-4-4 4-4 M21 13v2a4 4 0 0 1-4 4H3",
    swap: "M16 3l4 4-4 4 M20 7H4 M8 21l-4-4 4-4 M4 17h16",
    slack: "M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z",
    cloud: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",
    map: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15",
    mic: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z M19 10v2a7 7 0 0 1-14 0v-2 M12 19v3",
    wave: "M2 12h2 M6 8v8 M10 4v16 M14 7v10 M18 10v4 M22 12h-2",
    pin: "M12 17v5 M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
    sliders: "M21 4h-7 M10 4H3 M21 12h-9 M8 12H3 M21 20h-5 M12 20H3 M14 2v4 M8 10v4 M16 18v4",
    tclock: "M12 6v6l4 2 M22 12A10 10 0 1 1 12 2a10 10 0 0 1 10 10z",
    trash: "M3 6h18 M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2 M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6 M10 11v6 M14 11v6",
    spark: "M12 3v18 M3 12h18 M5.6 5.6l12.8 12.8 M18.4 5.6L5.6 18.4",
    knot: "M12 3a5 5 0 0 1 4.6 3 5 5 0 0 1 3.4 8.4A5 5 0 0 1 12 21a5 5 0 0 1-4.6-3A5 5 0 0 1 4 9.6 5 5 0 0 1 12 3z",
    star4: "M12 2c.8 5.2 4.8 9.2 10 10-5.2.8-9.2 4.8-10 10-.8-5.2-4.8-9.2-10-10 5.2-.8 9.2-4.8 10-10z",
    cube: "M12 2l9 5v10l-9 5-9-5V7z M12 22V12 M21 7l-9 5-9-5",
    play: "M7 4l13 8-13 8z",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68 1.65 1.65 0 0 0 10 3.17V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
    pencil: "M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z",
    flag: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z M4 22v-7",
  };
  const ic = (n, s = 14, w = 1.75) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // ---------------------------------------------------------------- data
  const TEAM = {
    juno: { id: "juno", name: "Juno", role: "Release Lead", tint: "m4", accent: "#D95926", kit: "lead", lead: true, squad: ["raj", "mo"], status: "working", preview: "Raj is on the flaky e2e · Mo is on CI", joined: "3 Nov", stats: [41, 23, 31], budget: [3.1, 10], job: "Keeps the weekly release on track: plans the week on Monday, hands work to Raj and Mo, and ships Thursday by 10." },
    ada: { id: "ada", name: "Ada", role: "Product Engineer", tint: "m1", accent: "#14854E", kit: "engineer", status: "needs", preview: "Budget at 80%. Finish and pause?", joined: "29 Oct", stats: [34, 21, 26], budget: [8.0, 10], job: "Takes a ticket all the way to a tested pull request and follows it through review." },
    raj: { id: "raj", name: "Raj", role: "QA Tester", tint: "m2", accent: "#3774BE", kit: "qa", status: "needs", preview: "Merge #2462? Your word needed", joined: "6 Nov", reportsTo: "juno", stats: [18, 9, 12], budget: [1.4, 5], job: "Tests every pull request in a real browser and posts the video and a pass/fail list." },
    mo: { id: "mo", name: "Mo", role: "Infra & CI", tint: "m5", accent: "#C2477F", kit: "infra", status: "blocked", preview: "Stuck: CI cache key expired", joined: "6 Nov", reportsTo: "juno", stats: [22, 14, 8], budget: [2.2, 5], job: "Keeps CI fast and green. Once a week tries one fix for the slowest job and shows before/after." },
    mae: { id: "mae", name: "Mae", role: "Support Triage", tint: "m3", accent: "#775FB4", kit: "support", status: "idle", preview: "Triaged 6 tickets this morning", joined: "1 Nov", stats: [57, 0, 19], budget: [0.9, 5], job: "Reads #support twice a day, reproduces bugs and files them with steps and screenshots." },
  };
  const ORDER = ["juno", "ada", "mae"]; // top-level (Raj, Mo nest under Juno)

  const MOODMAP = { working: "working", needs: "needs", blocked: "blocked", idle: "idle", paused: "paused", done: "done", hello: "hello", thinking: "thinking" };

  const S = {
    route: "home", param: null,
    theme: localStorage.getItem("at-theme") || "light",
    style: "flat",
    overlay: null, menu: null,
    inboxIdx: 0, autoAdvance: true, resolvedToday: 9,
    standupSeen: false,
    tabs: [{ r: "home", p: null }],
    expanded: { juno: true, ada: true },
    rules: {
      ada: ["Small PRs, one change each; explain the why in the description.", "Run the EU checkout suite before calling anything done."],
      juno: ["Release goes out Thursday by 10:00 IST.", "Never merge on a Friday."],
    },
    ruleAdded: false, clearanceGranted: false, reportOpen: false,
    nova: null, // created by the Promote moment
    composer: {},
    threads: {}, // extra messages typed in the prototype
    homeMode: "pilot",
    tour: false, tourMin: false,
    fresh: /world=new/.test(location.hash), // #world=new: a brand-new team with no Pilots (round 19 experiment)
    hired: [],
    handoffState: 2,
    stopped: false,
    panel: localStorage.getItem("at-panel") === "1",
  };
  const ASKS = [
    { id: "a1", tm: "raj", type: "Reviews", age: "12m", title: "Merge #2462: fix the flaky checkout e2e?", ctx: "20 of 20 CI runs are green since the fix (a race in cart hydration). Juno told me you'd approved the merge, but merging needs your word, not a relayed one.", rec: "Merge #2462", alt: "Wait for one more nightly run", prov: "Relayed by Juno · not accepted", chips: [["pr", "#2462"], ["task", "AIE-2210"]] },
    { id: "a2", tm: "ada", type: "Decisions", age: "25m", title: "Budget at 80%: finish EUR rounding and pause the rest?", ctx: "I've used $8.00 of today's $10. The rounding fix is nearly done (PR #2449 is green). Two smaller tickets are queued behind it.", rec: "Keep the cap: finish #2449, pause the rest", alt: "Raise today's cap to $20", chips: [["pr", "#2449"]] },
    { id: "a3", tm: "mo", type: "Blocked", age: "1h", title: "CI cache key expired. Can you re-share it?", ctx: "The S3 cache key in the CI secrets expired last night, so every job is cold (+6m each). I can't rotate it myself: it needs an AWS admin.", rec: "I'll re-share the key", alt: "Run without cache today", chips: [["task", "AIE-2214"]] },
    { id: "a4", tm: "mae", type: "Decisions", age: "2h", title: "Two customers hit the same SSO error. Start a hotfix?", ctx: "Acme and Globex both see 'invalid tenant' after the Azure change. Same root cause as AIE-2190. Ada is busy, so I'd start a session myself and hand the fix to her for review.", rec: "Start a hotfix session", alt: "Leave it for Ada tomorrow", chips: [["task", "AIE-2190"]] },
  ];
  const SESSIONS = [
    { id: "s-ui", title: "Pilots Design Lang - UI/UX", owner: null, status: "run", age: "2m", parent: "AL-5207", shared: true },
    { id: "s-masc", title: "Design Mascot for Pilots", owner: null, status: "done", age: "16m", parent: "AL-5207", shared: true },
    { id: "s-onb", title: "Create Onboarding Flow", owner: null, status: "done", age: "32m", parent: "AL-5207", shared: true },
    { id: "s-rel", title: "Draft release notes v0.3.124", owner: null, status: "done", age: "5m", repo: "alan" },
    { id: "s-dep", title: "Why did last night's deploy fail?", owner: null, status: "idle", age: "2h", repo: "alan" },
    { id: "s-bill", title: "Refactor billing webhooks", owner: null, status: "run", age: "now", repo: "alan" },
    { id: "s-f124", title: "feature 0.3.124", owner: null, status: "done", age: "1d" },
    { id: "s-vid", title: "Release Video | HyperFrames", owner: null, status: "done", age: "1d" },
    { id: "s-feat", title: "Create Alan 0.3.124 Feature List", owner: null, status: "done", age: "2d" },
    { id: "s-env", title: "Set Up Alan Environment", owner: null, status: "done", age: "2d" },
    { id: "t-ank1", title: "Fix SSO redirect loop", owner: null, team: "Ankit", status: "run", age: "4m" },
    { id: "t-ank2", title: "Billing portal copy pass", owner: null, team: "Ankit", status: "done", age: "3h" },
    { id: "t-riy1", title: "Onboarding checklist v2", owner: null, team: "Riya", status: "run", age: "9m" },
    { id: "t-riy2", title: "Mobile nav audit", owner: null, team: "Riya", status: "done", age: "1d" },
    { id: "s-eur", title: "Fix EUR rounding in checkout", owner: "ada", status: "run", age: "now", task: "AIE-2201", pr: "#2449" },
    { id: "s-reg", title: "Run checkout regression", owner: "ada", status: "done", age: "40m", pr: "#2449" },
    { id: "s-e2e", title: "Fix flaky e2e: checkout.spec", owner: "raj", status: "needs", age: "12m", task: "AIE-2210", pr: "#2462" },
    { id: "s-ci", title: "Speed up CI cache", owner: "mo", status: "fail", age: "1h", task: "AIE-2214" },
    { id: "s-plan", title: "Plan release week 47", owner: "juno", status: "done", age: "3h" },
    { id: "s-tri", title: "Triage #support, morning", owner: "mae", status: "done", age: "2h" },
  ];

  // ---------------------------------------------------------------- helpers
  const tm = (id) => (id === "nova" ? S.nova : TEAM[id]);
  if (S.fresh) S.tour = false;
  const openAsks = () => (S.fresh ? [] : ASKS.filter((a) => !a.done && !a.snoozed));
  const pilotIds = () => (S.fresh ? S.hired.slice() : [...ORDER, "raj", "mo", ...(S.nova ? ["nova"] : [])].filter((x, i, a) => a.indexOf(x) === i)).filter((x) => !(S.deleted || []).includes(x));
  const asksFor = (id) => openAsks().filter((a) => a.tm === id);
  const moodOf = (t) => M.MOODS[MOODMAP[t.status] || "idle"];
  const MON = window.MONSTERS;
  const MACC = { m1: "#14854E", m2: "#3774BE", m3: "#775FB4", m4: "#D95926", m5: "#C2477F", m6: "#B88700" };
  const MNAME = { m1: "Green", m2: "Blue", m3: "Purple", m4: "Orange", m5: "Pink", m6: "Yellow" };
  // colours: any monster can wear any colour (hue-shifted from its native colour)
  const MHUE = { m1: 88, m2: 207, m3: 264, m4: 29, m5: 345, m6: 48 }; // measured from the aviator fur
  const MNATIVE = { m1: "green", m2: "blue", m3: "purple", m4: "orange", m5: "pink", m6: "amber" };
  const COLS = [
    ["white", "#E5E7EB"], ["brown", "#8B5E3C"], ["red", "#DC2626", 0], ["orange", "#D95926", 25], ["amber", "#B88700", 45], ["green", "#14854E", 125],
    ["teal", "#0E8A8A", 175], ["blue", "#3774BE", 212], ["purple", "#775FB4", 262], ["pink", "#C2477F", 330], ["grey", "#71717A"],
  ];
  const colOf = (k) => COLS.find((c) => c[0] === k) || COLS[5];
  function monFilter(mon, col) {
    col = col || MNATIVE[mon];
    if (col === MNATIVE[mon]) return "";
    if (col === "grey") return "filter:grayscale(1) brightness(1.08)";
    if (col === "white") return "filter:grayscale(1) brightness(1.55) contrast(.85)";
    if (col === "brown") return "filter:grayscale(1) sepia(1) saturate(1.7) brightness(.72)";
    const c = colOf(col);
    return `filter:hue-rotate(${c[2] - MHUE[mon]}deg) saturate(1.1)`;
  }
  const accentOf = (mon, col) => colOf(col || MNATIVE[mon])[1];
  const MOODOF = { working: "working", needs: "needs", blocked: "stuck", stuck: "stuck", paused: "paused" };
  const moodSrc = (mon, st) => (window.MOODFACES || {})[`${mon}-${MOODOF[st] || "idle"}`] || MON["av" + mon.slice(1)];
  // ---- aviators: one character per pilot. A mood face per status, one standing body, blinking lids.
  //      Colour shifts only the fur layer (and the lids), so the cap, goggles and scarf stay as drawn.
  const AVI = window.AVIATORS;
  const AVMOOD = { idle: "idle", hello: "idle", done: "idle", working: "working", needs: "needs", stuck: "stuck", blocked: "stuck", paused: "paused" };
  // every pilot has its own build: Juno stands tallest (the captain), Mo is a tiny puffball, Ada is wide and short
  const BODY_SCALE = { m4: 1, m2: 0.94, m6: 0.9, m3: 0.84, m1: 0.8, m5: 0.74 };
  const ffOf = (mon, col) => monFilter(mon, col).replace(/^filter:/, "") || "none";
  const lidsOf = (list, uid) => {
    if (!list || !list.length) return "";
    const h = seed(uid);
    const dur = (4.2 + (h % 30) / 10).toFixed(1), delay = ((h % 23) / 10).toFixed(1), kind = ["", " dbl", " soft"][h % 3];
    return list.map((e) => `<i class="lid${kind}" style="left:${e.l}%;top:${e.t}%;width:${e.w}%;height:${e.h}%;--lc:${e.c};animation-duration:${dur}s;animation-delay:-${delay}s"></i>`).join("");
  };
  const badgeFor = (st, size) => size < 22 ? "" : st === "working" ? `<i class="mb dots"><b></b><b></b><b></b></i>` : st === "needs" ? `<i class="mb bang">!</i>` : st === "paused" ? `<i class="mb zz">z</i>` : "";
  const seed = (k) => { let h = 7; for (const ch of k) h = (h * 31 + ch.charCodeAt(0)) % 997; return h; };
  const lids = (key, uid) => {
    const list = (window.EYES || {})[key] || [];
    if (!list.length) return "";
    const h = seed(uid);
    const dur = (3.6 + (h % 30) / 10).toFixed(1), delay = ((h % 23) / 10).toFixed(1), dbl = h % 3 === 0 ? " dbl" : "";
    return list.map((e) => `<i class="lid${dbl}" style="left:${e.l}%;top:${e.t}%;width:${e.w}%;height:${e.h}%;--lc:${e.c};animation-duration:${dur}s;animation-delay:-${delay}s"></i>`).join("");
  };
  const avLegacy = (mon, size, st, col) => { const mood = MOODOF[st] || "idle"; return `<span class="mav st-${st || "idle"}" style="--s:${size}px;--c:${accentOf(mon, col)}"><span class="mclip" style="${monFilter(mon, col)}"><img src="${moodSrc(mon, st)}" alt="">${size >= 20 && mood !== "paused" ? lids(`${mon}-${mood}`, mon + mood + size) : ""}</span>${badgeFor(st, size)}</span>`; };
  const av = (mon, size, st, col) => {
    if (!AVI) return avLegacy(mon, size, st, col);
    const m = AVI.mood[`${mon}-${AVMOOD[st] || "idle"}`];
    return `<span class="mav av2 st-${st || "idle"}" style="--s:${size}px;--c:${accentOf(mon, col)};--ff:${ffOf(mon, col)}"><span class="mclip"><span class="mface"><img src="${m.b}" alt=""><img class="fur" src="${m.f}" alt="">${size >= 20 ? lidsOf(m.eyes, mon + st + size) : ""}</span></span>${badgeFor(st, size)}</span>`;
  };
  const asleep = (t) => !!t && (t.status === "paused" || (!t.onboard && !t.firstRun && !t.fresh && !t.typing && !t.replying && !t.moodFx && ["idle", "done", undefined].includes(t.status) && !openAsks().some((a) => a.tm === t.id) && !SESSIONS.some((x) => x.owner === t.id && x.status === "run")));
  const liveStatus = (t) => (t.status === "paused" || t.status === "blocked" ? t.status : openAsks().some((a) => a.tm === t.id) ? "needs" : t.status);
  const face = (t, size = 24) => { const st = asleep(t) ? "paused" : liveStatus(t); const h = av(t.tint, size, st === "blocked" ? "stuck" : st, t.col); return t.moodFx ? h.replace('class="mav ', `class="mav fx-${t.moodFx} `) : h; };
  const bubbleFor = (st) => st === "working" ? `<i class="tb"><b></b><b></b><b></b></i>` : st === "needs" ? `<i class="tb bang">!</i>` : st === "blocked" ? `<i class="tb bad">?</i>` : st === "paused" ? `<i class="tb zz">z z</i>` : st === "done" ? `<i class="tb ok">✓</i>` : "";
  const bodyLegacy = (t, size = 120) => { const st = t.id ? liveStatus(t) : t.status || "idle"; return `<span class="mbw st-${st}"><span class="mbin" style="${monFilter(t.tint, t.col)}"><img class="mbody" src="${MON["body" + t.tint.slice(1)]}" style="height:${size}px" alt="${esc(t.name || "")}">${st === "paused" ? "" : lids("body" + t.tint.slice(1), (t.id || t.tint) + size)}</span>${bubbleFor(st)}</span>`; };
  const body = (t, size = 120) => {
    if (!AVI) return bodyLegacy(t, size);
    const st = t.id ? (asleep(t) ? "paused" : liveStatus(t)) : t.status || "idle";
    const b0 = AVI.body[t.tint], zz = st === "paused" && b0.sleep;
    const b = zz ? b0.sleep : b0;
    const h = Math.round(size * (zz ? 0.82 : BODY_SCALE[t.tint] || 1));
    const lay = `<img class="mbody" src="${b.b}" style="height:${h}px" alt="${esc(t.name || "")}"><img class="mbody fur" src="${b.f}" style="height:${h}px" alt="">`;
    return `<span class="mbw av2 st-${st}${t.moodFx ? " fx-" + t.moodFx : ""}" style="--ff:${ffOf(t.tint, t.col)};height:${size}px"><span class="mbin">${lay}${st === "paused" ? "" : lidsOf(b.eyes, (t.id || t.tint) + size)}</span>${bubbleFor(st)}</span>`;
  };

  // the name is the brief: guess the job from what people call their pilot
  const JOBS = [
    [/\b(ui|ux)\b|ui\/ux|design/i, "UI/UX reviewer", "review screens for layout, spacing, copy and accessibility problems, and open small PRs to fix them", "the screens that changed this week"],
    [/\bqa\b|test/i, "QA tester", "test every pull request in a real browser and post what passed and what failed", "the open PRs"],
    [/seo|aeo/i, "SEO", "audit pages for search and AI-answer visibility, and fix titles, metadata and content gaps", "your top 20 pages"],
    [/release|changelog|notes/i, "Release writer", "write release notes from what actually merged, every release", "the next release"],
    [/support|triage|help/i, "Support triage", "read #support, reproduce bugs and file them with steps and screenshots", "this morning's tickets"],
    [/infra|\bci\b|devops|\bops\b|deploy/i, "Infra & CI", "keep CI fast and green and fix flaky or slow jobs", "the slowest CI job"],
    [/bug|fix|debug/i, "Bug fixer", "pick up bugs, reproduce them and ship small tested fixes", "the oldest open bug"],
    [/docs?\b|writ|copy/i, "Writer", "keep docs and product copy clear and up to date", "the docs pages that are out of date"],
    [/\bpm\b|product|spec/i, "Product manager", "turn ideas into specs and tasks and keep work moving", "your backlog"],
    [/data|analytic|metric/i, "Data analyst", "answer data questions with the chart and the query behind it", "this week's key numbers"],
    [/sec(urity)?\b/i, "Security reviewer", "review changes for security issues and patch vulnerable dependencies", "last week's merged PRs"],
    [/front|react/i, "Frontend engineer", "build and polish UI features and ship them as small PRs", "the open frontend tickets"],
    [/back|\bapi\b|server/i, "Backend engineer", "build APIs and services and keep them tested", "the open backend tickets"],
    [/lead|manager|captain/i, "Lead", "plan the week and hand work to other pilots", "this week's plan"],
  ];
  const guessJob = (name) => { const j = JOBS.find(([re]) => re.test(name || "")); return j ? { role: j[1], desc: j[2], first: j[3] } : null; };
  const dotmark = (k = "") => `<span class="dotmark ${k}">${"<i></i>".repeat(9)}</span>`;
  const sessMark = (s) => (s.owner ? `<span style="width:16px;display:grid;place-items:center">${face(tm(s.owner), 16)}</span>` : dotmark(s.status === "run" ? "run" : s.status === "needs" ? "needs" : s.status === "fail" ? "fail" : s.status === "done" ? "done" : ""));
  const chip = (kind, label, extra = "") => {
    if (kind === "pr") return `<span class="chip pr" ${extra}>${ic("pr", 12)}<span class="k">alan</span>${label}</span>`;
    if (kind === "task") return `<span class="chip" ${extra}>${ic("task", 12)}${label}</span>`;
    if (kind === "sess") return `<span class="chip" ${extra}>${dotmark("done")}${label}</span>`;
    if (kind === "doc") return `<span class="chip" ${extra}>${ic("doc", 12)}${label}</span>`;
    if (kind === "tm") { const t = tm(label); return `<span class="chip tm" data-go="tm:${t.id}">${face(t, 16)}${t.name}</span>`; }
    return `<span class="chip">${label}</span>`;
  };
  const statusLine = (t) => {
    const n = asksFor(t.id).length;
    if (t.status === "paused") return { txt: "Asleep · paused by you", cls: "" };
    if (asleep(t)) return { txt: "Asleep · wakes when you message", cls: "" };
    if (S.stopped && t.id === "ada") return { txt: "Stopped · resume anytime", cls: "" };
    if (n) return { txt: asksFor(t.id)[0].title, cls: "ask" };
    if (t.status === "blocked") return { txt: t.preview, cls: "bad" };
    return { txt: t.preview, cls: "" };
  };
  const ring = (used, cap, size = 34) => {
    const r = 15, c = 2 * Math.PI * r, f = Math.min(used / cap, 1);
    const col = f >= 0.8 ? "var(--warning)" : "var(--foreground)";
    return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-label="$${used.toFixed(2)} of $${cap}"><circle cx="18" cy="18" r="${r}" fill="none" stroke="var(--muted)" stroke-width="3.5"/><circle cx="18" cy="18" r="${r}" fill="none" stroke="${col}" stroke-width="3.5" stroke-dasharray="${c * f} ${c}" stroke-linecap="round" transform="rotate(-90 18 18)"/></svg>`;
  };
  function toast(msg, undo, label) {
    document.querySelectorAll(".toast").forEach((t) => t.remove());
    const d = document.createElement("div");
    d.className = "toast";
    d.innerHTML = esc(msg) + (undo ? ` <button class="btn sm ghost" style="color:inherit" data-act="${undo}">${label || "Undo"}</button>` : "");
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 3200);
  }

  // ---------------------------------------------------------------- sidebar
  const PINS = ["juno", "ada", "raj"];
  const spaceOf = (r, p) => (r === "tm" || r === "profile" || r === "team" ? "pilots" : r === "session" && (SESSIONS.find((x) => x.id === p) || {}).owner ? "pilots" : "sessions");
  const sdot = (st) => dotmark(st === "run" ? "run" : st === "needs" ? "needs" : st === "fail" ? "fail" : st === "done" ? "done" : "");

  function rail() {
    const n = openAsks().length;
    const sp = spaceOf(S.route, S.param);
    return `<nav class="rail">
      <div class="rail-top"></div>
      <button class="rbtn${sp === "sessions" ? " on" : ""}" data-act="space:sessions" title="Home · sessions  ⌘1">${ic("home", 18)}</button>
      <button class="rbtn${sp === "pilots" ? " on" : ""}" data-act="space:pilots" title="Pilots  ⌘2">${ic("users", 18)}${n ? `<span class="rbadge">${n}</span>` : ""}</button>
      <button class="rbtn" data-act="palette" title="Search  ⌘K">${ic("search", 18)}</button>
      <div style="position:relative"><button class="rbtn${S.menu === "rail" ? " on" : ""}" data-act="railmenu" title="More">${ic("more", 18)}</button>
        ${S.menu === "rail" ? `<div class="menu" style="left:46px;top:0"><button data-go="mascot">${ic("badge", 13)} Mascot sheet</button><button data-go="why">${ic("book", 13)} Why it works this way</button><button data-act="tour">${ic("compass", 13)} Tour</button></div>` : ""}</div>
      <span style="flex:1"></span>
      <button class="rbtn" data-act="theme" title="Theme">${ic(S.theme === "dark" ? "sun" : "moon", 17)}</button>
      <button class="rbtn" data-act="toast:Settings" title="Settings">${ic("cmd", 17)}</button>
      <span class="me" style="margin:6px 0 12px">SH</span>
    </nav>`;
  }

  function sidebar() {
    return spaceOf(S.route, S.param) === "pilots" ? sidePilots() : sideSessions();
  }
  const sideFoot = () => `<div class="side-foot"><button class="team-switch nav-row" style="height:30px;color:var(--foreground)"><span class="tm">S</span><span class="grow">Supatest</span>${ic("chevd", 12)}</button></div>`;

  function sideSessions() {
    const n = openAsks().length;
    const mine = SESSIONS.filter((x) => !x.owner);
    const faces = pilotIds().slice(0, 3).map(tm);
    const srow = (x) => `<button class="arow${S.route === "session" && S.param === x.id ? " on" : ""}" data-go="session:${x.id}">${dotmark(x.status === "run" ? "run" : "")}<span class="at"><span class="atl">${esc(x.title)}</span></span>${x.shared ? `<span class="ash">${ic("users", 13)}</span>` : ""}<span class="age">${x.age}</span></button>`;
    const more = ["Tasks", "Epics", "Cycles", "Docs", "Skills", "Automations", "Dashboard"];
    return `<aside class="side">
      <div class="titlebar"><span class="lights"><i></i><i></i><i></i></span></div>
      <button class="team-switch nav-row" style="height:32px;color:var(--foreground)"><span class="tm">S</span><span class="grow">Supatest</span>${ic("chevd", 12)}</button>
      <div class="scroll">
        <button class="nav-row" data-act="newsess"><span class="ic">${ic("plus")}</span><span class="grow">New Session</span></button>
        <button class="nav-row" data-act="inbox"><span class="ic">${ic("inbox")}</span><span class="grow">Inbox</span>${n ? `<span class="count">${n}</span>` : ""}</button>
        <button class="nav-row" data-act="toast:Pull Requests"><span class="ic">${ic("pr")}</span><span class="grow">Pull Requests</span></button>
        <button class="nav-row" data-act="moretoggle"><span class="ic">${ic("more")}</span><span class="grow">More</span>${ic(S.moreOpen ? "chevd" : "chev", 12)}</button>
        ${S.moreOpen ? more.map((m) => `<button class="nav-row kid" data-act="toast:${m}" style="padding-left:32px">${m}</button>`).join("") : ""}
        <button class="nav-row tmentry" data-act="space:pilots">${faces.length ? `<span class="fstack">${faces.map((t) => face(t, 18)).join("")}</span>` : `<span class="ic">${ic("users")}</span>`}<span class="grow">Pilots</span>${n ? `<span class="count">${n}</span>` : ""}${ic("chev", 12)}</button>
        <div class="sec asec">
          <div class="aseg-row"><div class="aseg">${[["mine", "Mine"], ["team", "Team"]].map(([k, l]) => `<button class="${(S.sscope || "mine") === k ? "on" : ""}" data-act="sscope:${k}">${l}</button>`).join("")}</div><span class="grow"></span><button class="ibtn" title="Search sessions" data-act="toast:Search sessions">${ic("search", 14)}</button><button class="ibtn" title="Filter" data-act="toast:Filter: status, repo, pilot">${ic("sliders", 14)}</button></div>
          ${(S.sscope || "mine") === "mine" ? `
          <div class="agrp"><span class="me sm">SH</span>You</div>
          <button class="arow task" data-act="toast:AL-5207 · Develop bot design language"><span class="ai">${ic("tclock", 14)}</span><span class="at"><span class="atl">Develop bot design language</span><small><code>AL-5207</code> Research &amp; Scoping</small></span><span class="age">2m</span></button>
          <div class="akids">${mine.filter((x) => x.parent).map(srow).join("")}</div>
          ${mine.filter((x) => !x.parent && !x.team).map(srow).join("")}` : ["Ankit", "Riya"].map((who) => `<div class="agrp"><span class="me sm">${who.slice(0, 2).toUpperCase()}</span>${who}</div>${SESSIONS.filter((x) => x.team === who).map(srow).join("")}`).join("")}
        </div>
      </div>
      <div class="side-foot"><span class="me">SH</span><span class="grow" style="flex:1">Shubh</span><button class="ibtn" data-go="why" title="Why it works this way">${ic("book")}</button><button class="ibtn" data-go="mascot" title="Mascot sheet">${ic("badge")}</button><button class="ibtn" data-act="tour" title="Tour">${ic("compass")}</button></div>
    </aside>`;
  }

  function sidePilots() {
    const all = pilotIds().map(tm);
    const cur = S.route === "tm" || S.route === "profile" ? S.param : S.route === "session" ? (SESSIONS.find((x) => x.id === S.param) || {}).owner : null;
    const pins = S.fresh ? [] : PINS.map((id) => TEAM[id]);
    const rest = S.fresh ? all : all.filter((t) => !PINS.includes(t.id));
    const asks = openAsks();
    const types = ["Decisions", "Reviews", "Blocked"].map((g) => [g, asks.filter((a) => a.type === g)]).filter(([, l]) => l.length);
    const t = cur && tm(cur);
    const kids = t ? SESSIONS.filter((x) => x.owner === t.id && (!S.fresh || x.id.startsWith("s-first-"))) : [];
    const working = kids.filter((x) => x.status !== "done"), done = kids.filter((x) => x.status === "done");
    const listRow = (m) => { const sl = statusLine(m); const n = asksFor(m.id).length; return `<button class="tm-row${cur === m.id ? " on" : ""}" data-go="tm:${m.id}">${face(m, 30)}<span class="who"><b>${esc(m.name)}${m.lead ? ` <span class="tag" style="font-size:10px;padding:0 6px">Lead</span>` : ""}${m.reportsTo ? ` <span class="muted" style="font-weight:400;font-size:11px">· ${tm(m.reportsTo).name}'s squad</span>` : ""}</b><i class="${sl.cls}">${esc(sl.txt)}</i></span>${n ? `<span class="count">${n}</span>` : m.status === "working" ? `<i class="bluedot"></i>` : ""}</button>`; };
    return `<aside class="side">
      <div class="titlebar"><span class="lights"><i></i><i></i><i></i></span></div>
      <div class="side-h back"><button class="ibtn" data-act="space:sessions" title="Back to Alan">${ic("chev", 15)}</button><b>Pilots</b><span class="grow"></span><button class="ibtn" data-act="newtm" title="New pilot">${ic("plus", 15)}</button><button class="ibtn" data-go="team" title="The team">${ic("more", 15)}</button></div>
      <div class="scroll">
        <div class="pins">${pins.map((m) => `<button class="pin${cur === m.id ? " on" : ""}" data-go="tm:${m.id}">${face(m, 48)}<span>${esc(m.name)}</span>${asksFor(m.id).length ? `<i class="pbadge">${asksFor(m.id).length}</i>` : ""}</button>`).join("")}</div>
        ${rest.length ? `<button class="psec" data-act="sec:list">${ic(S.secShut?.list ? "chev" : "chevd", 11)} All pilots <span>${rest.length}</span></button>` : ""}
        ${S.secShut?.list ? "" : rest.map(listRow).join("")}
        <button class="tm-row hire" data-act="newtm"><span class="hplus">${ic("plus", 14)}</span><span class="who"><b>Hire a pilot</b><i>Pick a job or start blank</i></span></button>
        ${asks.length ? `<button class="psec" data-act="sec:asks">${ic(S.secShut?.asks ? "chev" : "chevd", 11)} Needs you <span>${asks.length}</span></button>${S.secShut?.asks ? "" : types.map(([g, l]) => `<div class="grp">${g} ${l.length}</div>${l.map((a) => `<button class="srow ask" data-act="inbox:${a.id}">${ic("inbox", 13)}<span class="t"><b>${esc(a.title)}</b><small>${tm(a.tm).name} · ${a.age}</small></span></button>`).join("")}`).join("")}` : `<div class="psec">Needs you</div><div class="muted" style="padding:2px 10px 6px;font-size:12px">Nothing waiting on you</div>`}
        ${ASKS.some((x) => x.snoozed && !x.done) ? `<div class="grp">${ic("snooze", 12)} ${ASKS.filter((x) => x.snoozed && !x.done).length} snoozed</div>` : ""}
        ${S.fresh ? "" : `<button class="grp rtoggle" data-act="resolvedtoggle">${ic(S.resolvedOpen ? "chevd" : "chev", 11)} ${(S.resolved || []).length + 2} resolved today</button>`}
        ${S.resolvedOpen ? [...(S.resolved || []), "Approve dev image build", "Merge #2441: docs nav fix"].map((r) => `<div class="srow done"><s>${esc(r)}</s></div>`).join("") : ""}
        ${t ? `<div class="psec">${esc(t.name)}'s sessions</div>
          ${working.length ? `<div class="grp">Working ${working.length}</div>${working.map((x) => `<button class="srow${S.route === "session" && S.param === x.id ? " on" : ""}" data-go="session:${x.id}">${sdot(x.status)}<span class="t"><b>${esc(x.title)}</b><small>${x.task || ""}${x.pr ? ` · PR ${x.pr}` : ""} · ${x.age}</small></span></button>`).join("")}` : `<div class="muted" style="padding:2px 10px 6px;font-size:12px">Nothing running</div>`}
          ${done.length ? `<div class="grp">${ic("flag", 12)} Done ${done.length}</div>${done.map((x) => `<button class="srow${S.route === "session" && S.param === x.id ? " on" : ""}" data-go="session:${x.id}">${sdot("done")}<span class="t"><b>${esc(x.title)}</b><small>${x.pr ? `PR ${x.pr} ✓ · ` : ""}${x.age}</small></span></button>`).join("")}` : ""}` : ""}
      </div>
      ${sideFoot()}
    </aside>`;
  }

  // ---------------------------------------------------------------- tabs
  const routeTitle = (r, p) => {
    if (r === "home") return [ic("home", 13), "Home"];
    if (r === "crew") return [ic("users", 13), "Pilots"];
    if (r === "team") return [ic("users", 13), "The team"];
    if (r === "sessions") return [ic("list", 13), "All sessions"];
    if (r === "mascot") return [ic("badge", 13), "Mascot sheet"];
    if (r === "why") return [ic("book", 13), "Why it works this way"];
    if (r === "tm" || r === "profile") { const t = tm(p); return t ? [face(t, 14), r === "profile" ? `${t.name} · Badge` : t.name] : ["", ""]; }
    if (r === "session") { const s = SESSIONS.find((x) => x.id === p); return s ? [s.owner ? face(tm(s.owner), 14) : dotmark(), s.title] : ["", ""]; }
    return ["", r];
  };
  function tabs() {
    return `<div class="tabs">${S.tabs.map((t, i) => {
      const [i1, title] = routeTitle(t.r, t.p);
      const on = t.r === S.route && t.p === S.param;
      return `<button class="tab${on ? " on" : ""}" data-go="${t.r}${t.p ? ":" + t.p : ""}">${i1}<span style="overflow:hidden;text-overflow:ellipsis">${esc(title)}</span>${S.tabs.length > 1 ? `<span class="x" data-act="closetab:${i}">${ic("x", 12)}</span>` : ""}</button>`;
    }).join("")}<span class="spacer"></span>
    <div class="proto-tools"><button class="ibtn" data-act="theme" title="Theme">${ic(S.theme === "dark" ? "sun" : "moon")}</button>
    </div></div>`;
  }

  // ---------------------------------------------------------------- composer
  // Alan's model picker: provider rail + grouped model list
  const MODELS = [["alan", null, [["Auto", "Balanced"]]], ["claude", "Anthropic", [["Claude Opus 5.5"], ["Claude Sonnet 5.5"]]], ["openai", "OpenAI", [["GPT-5.4"]]], ["gemini", "Gemini", [["Gemini 4 Argon"]]], ["grok", "Grok", [["Grok 4.7"]]], ["kimi", "Kimi", [["Kimi K3.1 Pro"], ["Kimi K3"]]], ["deepseek", "DeepSeek", [["DeepSeek V4.1 Flash"]]]];
  const RAIL = { alan: '<svg viewBox="0 0 24 24" width="18" height="18"><rect x="5" y="9" width="3.4" height="9" rx="1.7" fill="currentColor"/><rect x="10.3" y="5" width="3.4" height="9" rx="1.7" fill="currentColor"/><rect x="15.6" y="9" width="3.4" height="9" rx="1.7" fill="currentColor"/></svg>', claude: ic("spark", 17), openai: ic("knot", 17), gemini: ic("star4", 17), grok: ic("x", 16), kimi: ic("cube", 17), deepseek: ic("cmd", 16) };
  function modelPick(key, muted) {
    const m = S.model || "DeepSeek V4.1 Flash";
    const open = S.mpOpen === key;
    return `<button class="pick mp${muted ? " muted" : ""}${open ? " on" : ""}" data-act="mp:${key}">Alan Code · ${esc(m)} ${ic("chevd", 11)}</button>${open ? `<div class="mpop"><div class="mrail">${MODELS.map(([k]) => `<span class="${k === "alan" ? "on" : ""}">${RAIL[k]}</span>`).join("")}<span class="grow"></span><span>${ic("gear", 16)}</span></div><div class="mlist">${MODELS.map(([k, g, list]) => `${g ? `<div class="mg">${g}</div>` : ""}${list.map(([n, sub]) => `<button class="mi${n === m ? " sel" : ""}" data-act="setmodel:${n}"><span class="mic">${k === "alan" ? ic("sliders", 15) : RAIL[k]}</span><span class="grow">${n}</span>${sub ? `<span class="muted">${sub}</span>${ic("chev", 13)}` : n === m ? ic("check", 14) : ""}</button>`).join("")}${k === "alan" ? "<hr>" : ""}`).join("")}</div></div>` : ""}`;
  }
  function composer(opts) {
    const o = Object.assign({ placeholder: "Ask anything…", key: "x", tm: null, replying: null, ghost: null, keys: false, note: null }, opts);
    const t = o.tm && tm(o.tm);
    return `<div class="composer-wrap"><div class="inner">
      <div class="composer">
        ${o.replying ? `<div class="replying">${ic("repeat", 12)} Replying to <b>${esc(o.replying)}</b></div>` : ""}
        ${o.note ? `<div class="replying">${o.note}</div>` : ""}
        ${S.quote && S.quote[o.key] ? `<div class="quotebox"><span>${esc(S.quote[o.key])}</span><button class="ibtn" data-act="unquote:${o.key}">${ic("x", 12)}</button></div>` : ""}
        <textarea rows="1" data-composer="${o.key}" placeholder="${esc(o.placeholder)}"></textarea>
        ${o.ghost ? `<div class="ghost-reply"><span>${esc(o.ghost)}</span> <kbd>Tab</kbd></div>` : ""}
        <div class="bar">
          <button class="ibtn" title="Attach">${ic("plus")}</button>
          <span class="grow"></span>
          <span class="mpwrap">${modelPick(o.key)}</span>
          <button class="send" data-act="send:${o.key}" title="Send">${ic("up", 14, 2.2)}</button>
        </div>
      </div></div></div>`;
  }

  // ---------------------------------------------------------------- message primitives
  const bubblify = (html) => html.replace(/<p>/g, '<div class="bub">').replace(/<\/p>/g, "</div>").replace(/<(ol|ul)>/g, '<div class="bub"><$1>').replace(/<\/(ol|ul)>/g, "</$1></div>");
  const plain = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 90);
  const tmMsg = (t, html, opts = {}) => {
    const key = S.route === "tm" ? S.param : "x";
    const b = bubblify(html);
    const cut = b.search(/<div class="(event|card|quick|receipt|callout)/);
    const parts = cut < 0 ? [b, ""] : [b.slice(0, cut), b.slice(cut)];
    const st = opts.status ? `<div class="stlabel ${opts.status}"><i></i>${opts.status === "needs" ? "Needs you" : "Addressed"}</div>` : "";
    return `<div class="turn bgroup">
      <div class="nm">${esc(t.name)} <small>${opts.time || ""}</small></div>
      ${st}
      <div class="brow"><div class="av">${face(t, 28)}</div><div class="bubs2">${opts.headline ? `<div class="bub head">${opts.headline}</div>` : ""}${parts[0]}</div></div>
      ${parts[1] ? `<div class="attach">${parts[1]}</div>` : ""}
      <div class="hoveracts"><button data-act="copy" title="Copy">${ic("doc", 13)}</button><button data-act="reply:${key}:${encodeURIComponent(plain(opts.headline || html))}" title="Reply">${ic("repeat", 13)}</button><button data-act="toast:More actions" title="More">${ic("more", 13)}</button></div>
    </div>`;
  };

  const userMsg = (html, t, q) => `<div class="user"><div class="ub${t ? " tinted" : ""}" ${t ? `style="--tm-c:${t.accent}"` : ""}>${q ? `<div class="q">${q}</div>` : ""}${html}</div></div>`;
  const workRow = (label, steps, id) => `<div class="work" data-act="toggle:${id}">${dotmark("done")}<span>${label}</span><span class="chev">${ic("chev", 12)}</span></div><div class="steps">${steps.map((s) => `<div class="${s.startsWith("!") ? "fail" : ""}">${s.replace(/^!/, "")}</div>`).join("")}</div>`;
  const shot = (kind) => {
    const k = {
      cart: `<div style="padding:8px;font:10px var(--font-sans);color:var(--foreground)"><b style="font-size:10.5px">Cart</b><div style="display:flex;justify-content:space-between;margin-top:6px"><span>Hoodie × 2</span><span>€ 79,98</span></div><div style="display:flex;justify-content:space-between"><span>VAT 19%</span><span>€ 12,77</span></div><div style="display:flex;justify-content:space-between;border-top:1px solid var(--border);margin-top:4px;padding-top:4px;font-weight:700"><span>Total</span><span style="color:var(--success)">€ 92,75 ✓</span></div></div>`,
      before: `<div style="padding:8px;font:10px var(--font-sans);color:var(--foreground)"><b style="font-size:10.5px">Before</b><div style="display:flex;justify-content:space-between;margin-top:6px"><span>Total</span><span style="color:var(--danger)">€ 92,74</span></div><div style="margin-top:6px;height:5px;width:70%;background:var(--border);border-radius:3px"></div><div style="margin-top:4px;height:5px;width:50%;background:var(--border);border-radius:3px"></div></div>`,
      ci: `<div style="padding:8px;font:10px var(--font-mono);color:var(--foreground)"><div style="color:var(--success)">✓ checkout.spec 20/20</div><div style="color:var(--success)">✓ eu-vat.spec 12/12</div><div style="color:var(--success)">✓ rounding.unit 41/41</div><div style="color:var(--muted-foreground)">3 suites · 2m 14s</div></div>`,
    }[kind];
    return `<div class="shot"><div class="img">${k}</div><div class="lbl"><span>${{ cart: "after.png", before: "before.png", ci: "ci-run.png" }[kind]}</span><span>${ic("search", 11)}</span></div></div>`;
  };

  // ---------------------------------------------------------------- views
  function viewHome() {
    return `<div class="pane"><div class="scrollable"><div class="alanhome">
      <svg viewBox="0 0 11 12" width="44" height="48" fill="currentColor" class="amark"><rect x="0" y="3" width="3" height="9" rx="1.5"/><rect x="4" y="0" width="3" height="6" rx="1.5"/><rect x="8" y="3" width="3" height="9" rx="1.5"/></svg>
      <div class="composer acomp">
        <div class="atop"><button class="pick">${ic("cloud", 14)} Cloud ${ic("chevd", 11)}</button><button class="pick">${ic("pr", 13)} alan · main ${ic("chevd", 11)}</button><span class="grow" style="flex:1"></span><button class="ibtn">${ic("users", 14)}</button></div>
        <textarea data-composer="home" rows="2" placeholder="Plan, Build, / for skills, @ for context"></textarea>
        <div class="bar"><button class="ibtn">${ic("plus")}</button><button class="ibtn">${ic("map", 15)}</button><span class="grow"></span><span class="mpwrap">${modelPick("home", true)}</span></div>
      </div>
    </div></div></div>`;
  }

  function viewTeam() {
    const teamIds = pilotIds();
    return `<div class="pane"><div class="phead"><div class="title">${ic("users", 14)} The team</div><span class="grow"></span><button class="btn sm" data-act="standup">${ic("clock", 13)} Standup</button><button class="btn sm primary" data-act="newtm">${ic("plus", 12)} Hire</button></div>
      <div class="scrollable"><div class="wide">
        <div class="grid g4">${teamIds.map((id) => { const t = tm(id); const sl = statusLine(t); return `<div class="desk alive" data-go="tm:${id}">${t.lead ? `<span class="corner tag">Lead</span>` : ""}${asksFor(id).length ? `<span class="corner count solid">${asksFor(id).length}</span>` : ""}${body(t, 104)}<div class="nm">${esc(t.name)}</div><div class="rl">${t.role}${t.reportsTo ? ` · ${tm(t.reportsTo).name}'s squad` : ""}</div><div class="st" style="${sl.cls === "ask" ? "color:var(--warning)" : sl.cls === "bad" ? "color:var(--danger)" : ""}">${esc(sl.txt)}</div></div>`; }).join("")}
          <div class="desk new" data-act="newtm">${ic("plus", 22)}<div style="font-weight:500;color:var(--foreground);margin-top:6px">Hire a pilot</div><div style="font-size:12px;text-align:center">Pick a job or start blank</div></div></div>
      </div></div></div>`;
  }
  function emptyInbox(compact) {
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:${compact ? "8px 0" : "30px 0"};text-align:center" class="alive">
      <img class="mbody" src="${MON.mood6}" style="height:${compact ? 84 : 140}px" alt="">
      <b style="font-size:${compact ? 13 : 16}px">Nothing waiting on you</b><span class="muted" style="font-size:12px">${S.resolvedToday} resolved today · your team will ping you if that changes</span></div>`;
  }
  function workRowLine(s) {
    const t = s.owner && tm(s.owner);
    return `<div class="standup-row" data-go="session:${s.id}" style="grid-template-columns:22px 1fr auto">${sessMark(s)}<div class="t"><b>${esc(s.title)}</b><small>${t ? `${t.name}'s session` : "You"}${s.task ? ` · ${s.task}` : ""}${s.pr ? ` · PR ${s.pr} ${s.status === "done" ? "✓" : ""}` : ""}</small></div><span class="muted" style="font-size:11.5px">${s.age}</span></div>`;
  }

  // ----- pilot home thread
  function viewPilot(id) {
    const t = tm(id);
    if (!t) return viewHome();
    const asks = asksFor(id);
    const head = `<div class="phead float">
      <span class="grow"></span>
      <button class="fpill" data-act="settings:${id}" title="Open ${esc(t.name)}'s badge"><span class="alive">${face(t, 28).replace(/<i class="mb[^"]*">.*?<\/i>/, "")}</span><b>${esc(t.name)}</b>${t.status === "paused" ? `<span class="fstat" title="Paused">${ic("pause", 12)}</span>` : liveStatus(t) === "working" ? `<span class="fstat" title="Working">${dotmark("run")}</span>` : ""}${asks.length ? `<span class="fwarn">${asks.length}</span>` : ""}</button>
      <span class="grow fr"><button class="ibtn${S.panel ? " on" : ""}" data-act="panel" title="Toggle panel  ⌘\\">${ic("panel", 15)}</button><button class="ibtn" data-act="menu:tm:${id}" title="More">${ic("more")}</button></span>
    </div>`;
    let thread = "";
    if (t.firstRun) thread = threadFirstRun(t);
    else if (id === "ada") thread = threadAda(t);
    else if (id === "juno") thread = threadJuno(t);
    else if (id === "raj") thread = threadRaj(t);
    else if (id === "nova") thread = threadNova(t);
    else if (id === "mo") thread = threadMo(t);
    else if (t.onboard) thread = threadNew(t);
    else thread = threadGeneric(t);
    thread += (S.threads[id] || []).join("");
    if (t.replying) thread += `<div class="turn bgroup"><div class="nm">${esc(t.name)}</div><div class="brow"><div class="av">${face(t, 28)}</div><div class="bubs2"><div class="bub typing"><i></i><i></i><i></i></div></div></div></div>`;
    const jd = S.justDone && S.justDone.tm === id ? S.justDone : null;
    const left = openAsks();
    const strip = jd ? `<div class="composer-wrap" style="padding-bottom:8px"><div class="inner"><div class="donestrip"><span class="dsc">${ic("check", 13, 2.4)}</span><span><b>Done.</b> ${esc(t.name)} is on it.</span><span class="grow"></span>${left.length ? `<span class="muted">${left.length} more need${left.length > 1 ? "" : "s"} you</span><button class="btn sm" data-act="inbox:${left[0].id}">Next: ${esc(tm(left[0].tm).name)} ›</button>` : `<span class="muted">Nothing else needs you</span>`}</div></div></div>` : "";
    const pbar = t.status === "paused" ? `<div class="composer-wrap" style="padding-bottom:8px"><div class="inner"><div class="donestrip paused"><span class="dsc">${ic("pause", 11, 2.6)}</span><span><b>${esc(t.name)} is asleep.</b> Send a message to wake it, or resume.</span><span class="grow"></span><button class="btn sm primary" data-act="unpause:${id}">Resume</button></div></div></div>` : "";
    return `<div class="pane">${head}<div class="scrollable" id="thread"><div class="col transcript devin">${thread}</div></div>
      ${pbar}${strip}${composer({ key: id, tm: id, placeholder: t.status === "paused" ? `Message to wake ${t.name}…` : "Reply…" })}</div>
      ${overviewPanel(t)}`;
  }

  function threadAda(t) {
    const a2 = ASKS.find((a) => a.id === "a2");
    return `
      <div class="divider">Yesterday</div>
      ${userMsg("Can you take the EUR rounding bug? Customers in Germany see totals €0,01 off.", t)}
      ${tmMsg(t, `<p>On it. I'll reproduce it in a session first, then fix it and show you before and after.</p><div class="event">${dotmark("done")} Started ${chip("sess", "Fix EUR rounding in checkout", 'data-go="session:s-eur"')} <span class="act muted">tracks ${chip("task", "AIE-2201")}</span></div>`, { time: "16:02" })}
      ${workRow("Worked for 33m · 2 sessions · 1 PR", ["Reproduced in a session: VAT rounded per line, not per total", "Wrote a failing test, eu-vat.spec (12 cases)", "Changed roundMoney() to banker's rounding at the total", "Opened PR #2449: +94 −2", "Started “Run checkout regression”: 20/20 green"], "w1")}
      <div class="turn bgroup"><div class="nm">${t.name} <small>16:41</small></div><div class="brow"><div class="av">${face(t, 28)}</div><div class="bubs2"><div class="bub head">Checkout's fixed. PR #2449 is green. Nothing needs you.</div></div></div><div class="attach">
        <div class="card report">
          <div class="ch">${ic("check", 14)} Report · Fix EUR rounding <span class="grow"></span><span class="tag ok">Done</span></div>
          <div class="proof">${shot("before")}${shot("cart")}${shot("ci")}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;padding:10px 14px">
            <span class="check ok">${ic("check", 12)} Walkthrough · 5 passed</span><span class="check">${ic("pr", 12)} #2449 · ready to merge</span><span class="check"><span style="color:var(--success)">+94</span> <span style="color:var(--danger)">−2</span></span><span class="check">${ic("clock", 12)} 33m</span>
          </div>
          ${S.reportOpen ? `<div class="cb"><dl class="fields">
            <dt>Outcome</dt><dd>Fixed. Totals now round once, at the end, using banker's rounding. Verified on 12 EU VAT cases and a browser walkthrough.</dd>
            <dt>Deliverable</dt><dd>${chip("pr", "#2449")} · ${chip("sess", "Run checkout regression", 'data-go="session:s-reg"')}</dd>
            <dt>Needs</dt><dd>Nothing to land it. I didn't merge it: merging needs your OK.</dd>
            <dt>Cost</dt><dd>$1.84 · 2 sessions · 142 turns</dd>
            <dt>Lesson</dt><dd>Money is rounded per line in three places. Added to my notebook so I check all three next time. <span class="tag">Notebook</span></dd>
          </dl></div>` : ""}
          <div class="cf"><button class="btn sm ghost" data-act="report">${S.reportOpen ? "Hide full report" : "Full report"} ${ic(S.reportOpen ? "chevd" : "chev", 12)}</button><span class="grow"></span><button class="btn sm" data-go="session:s-eur">Open session</button><button class="btn sm primary" data-act="toast:Merged #2449 · Ada will watch the deploy">Merge #2449</button></div>
        </div>
      </div></div>
      <div class="receipt">${ic("book", 13)} Updated memory: <b>money is rounded per line in 3 places</b></div>
      <div class="divider">Today</div>
      ${userMsg("nice. btw don't touch migrations in this repo, Prasad owns those", t)}
      ${tmMsg(t, `<p>Got it, I'll leave migrations alone and ask Prasad if a fix needs one.</p>
        ${S.ruleAdded ? `<div class="event">${ic("shield", 13)} <span>Added to <b>ground rules</b>: “Don't touch migrations. Ask Prasad.” Every session I start inherits it.</span><span class="act"><button class="btn sm ghost" data-act="unrule">Undo</button></span></div>` : `<div class="quick" style="margin:8px 0 0"><button data-act="rule">${ic("shield", 12)} Make this a ground rule?</button><button data-act="toast:Kept for this chat only">Just this once</button></div>`}`, { time: "09:12" })}
      ${tmMsg(t, `<p>Quick one before I go further:</p>`, { time: "10:05", status: a2 && !a2.done ? "needs" : "addressed" })}
      ${a2 && !a2.done ? `<div style="margin:-14px 0 24px 42px">${askCard(a2)}</div>` : userMsg(esc(a2.answer || a2.rec), t, "Q: " + esc(a2.title))}
      ${tmMsg(t, `<p>Also, a track-record thing: my last 12 PRs merged without changes. Want me to merge on green from now on? I'd still ask for anything touching payments.</p>
        ${S.clearanceGranted ? `<div class="event">${ic("badge", 13)} <span>Clearance added to Ada's badge: <b>May merge on green, except payments</b> · granted by Shubh, 20 Nov</span><span class="act"><button class="btn sm ghost" data-act="unclear">Revoke</button></span></div>` : `<div class="quick" style="margin:8px 0 0"><button data-act="clear">Yes, merge on green</button><button data-act="toast:OK. Ada will keep asking before each merge">Not yet</button><button data-act="settings:ada">See track record</button></div>`}`, { time: "10:06" })}
      ${S.stopped ? `<div class="card"><div class="ch">${ic("stop", 13)} Stopped everything <span class="grow"></span><span class="tag">by Shubh</span></div><div class="cb">Stopped 2 sessions. 1 PR left open (#2449), nothing merged, nothing half-written. Resume any time and I'll pick up where I left off.</div><div class="cf"><span class="grow"></span><button class="btn sm primary" data-act="resume">Resume Ada</button></div></div>` : ""}`;
  }

  function handoffCard(fromId, toId, side) {
    const f = TEAM[fromId], to = TEAM[toId];
    const steps = ["Sent", "Accepted", "Working", "Delivered"];
    return `<div class="card handoff">
      <div class="ch">${ic("arrow", 14)} Handoff <span class="grow"></span><span class="tag ${S.handoffState >= 3 ? "ok" : "info"}">${steps[S.handoffState]}</span></div>
      <div class="flow">${face(f, 28)}<b>${f.name}</b><span class="arrow">${ic("arrow", 14)}</span>${face(to, 28)}<b>${to.name}</b><span class="grow" style="flex:1"></span>${chip("task", "AIE-2210")} <span class="muted" style="font-size:12px">assignee: <s>Juno</s> → Raj</span></div>
      <dl class="kv">
        <dt>Goal</dt><dd>Make <span class="mono">checkout.spec</span> stop flaking</dd>
        <dt>Done when</dt><dd>20 green CI runs in a row</dd>
        <dt>Stop if</dt><dd>The fix touches payment code. Come back to ${side === "to" ? "Juno" : "me"} first.</dd>
        <dt>Report back</dt><dd>A report card when green, or one question if stuck</dd>
        <dt>Budget</dt><dd>$4 · by Wednesday</dd>
      </dl>
      <div class="stepper">${steps.map((s, i) => `<span class="${i < S.handoffState ? "done" : i === S.handoffState ? "cur" : ""}">${s}</span>`).join("")}</div>
      <div class="cf"><span class="botline" style="margin:0" data-act="toggle:hb">${face(side === "to" ? f : to, 16)}<span class="txt">${side === "to" ? "Juno: Hold the merge until Shubh says go." : "Raj: Found it, a race in cart hydration. Fixing now."}</span><span class="rep">↳ 3 replies</span></span><span class="grow"></span>${side === "from" && S.handoffState < 3 ? `<button class="btn sm" data-act="handoff">Simulate progress</button>` : ""}</div>
    </div>`;
  }

  function threadJuno(t) {
    return `
      ${tmMsg(t, `<p>Monday plan. Release v0.3.125 ships Thursday by 10:00.</p><ol><li><b>Raj</b> takes the flaky checkout e2e. It failed 3 of the last 10 runs.</li><li><b>Mo</b> speeds up CI. The cache is cold and every job is slower.</li><li>I'll draft the changelog and watch the release branch.</li></ol>`, { time: "Mon 09:00", headline: "Week 47: two handoffs, release on Thursday." })}
      ${handoffCard("juno", "raj", "from")}
      <div class="botline" data-go="tm:mo">${face(TEAM.mo, 16)}<span class="txt">Handoff to Mo: speed up CI cache · <span style="color:var(--danger)">Blocked</span>: needs a key from you</span><span class="rep">Open ›</span></div>
      ${tmMsg(t, `<p>Raj's fix is green 20/20. I passed your “ship it” from standup to Raj, but merging needs your word directly, so it's in your Needs you now.</p>`, { time: "11:40" })}
      ${tmMsg(t, `<p>Mo is stuck on an expired CI cache key. It's an AWS admin thing, so I can't solve it in the squad.</p>`, { time: "11:52" })}`;
  }

  function threadRaj(t) {
    const a1 = ASKS.find((a) => a.id === "a1");
    return `
      <div class="botline">${face(TEAM.juno, 16)}<span class="txt">Juno handed you work · Mon 09:02</span></div>
      ${handoffCard("juno", "raj", "to")}
      ${tmMsg(t, `<p>Accepted. Reproducing it with 50 parallel runs first.</p>`, { time: "Mon 09:05" })}
      ${workRow("Worked for 1h 12m · 3 sessions", ["Ran checkout.spec 50× in parallel: 7 failures", "Traced to cart hydration racing the price fetch", "Await price before hydrate, PR #2462 +18 −6", "20/20 green on CI"], "w2")}
      ${tmMsg(t, `<p>Juno passed on an approval, but merging needs your word. Merge #2462?</p>`, { time: "11:41", headline: "Fixed. 20/20 green. One thing needs you.", status: a1 && !a1.done ? "needs" : "addressed" })}
      ${a1 && !a1.done ? `<div style="margin:-14px 0 24px 42px">${askCard(a1)}</div>` : userMsg(esc(a1.answer), t, "Q: " + esc(a1.title)) + `<div class="prov" style="justify-content:flex-end;display:flex;margin:-18px 0 22px">${ic("shield", 11)} Approval: you, first-hand</div>`}`;
  }

  function threadNova(t) {
    return `
      <div class="divider">Earlier, as a session</div>
      ${userMsg("Draft release notes for v0.3.124 from the merged PRs")}
      <div class="turn transcript prose"><p>Here's the draft: 14 PRs grouped into Features, Fixes and Under the hood. ${chip("doc", "Release notes v0.3.124")}</p></div>
      <div class="divider">${ic("badge", 12)} Became a pilot · 20 Nov · badge issued by Shubh</div>
      ${tmMsg(t, `<p>Hi, I'm ${t.name}.</p>`, { time: "now" })}
      <div style="margin:-18px 0 24px 42px" class="transcript prose"><p>I'll own release notes from now on: a draft every Thursday by 10, built from what actually merged, with links to each PR.</p><p>What should I start on?</p></div>
      <div class="quick" style="margin-top:-14px;margin-bottom:22px"><button data-act="nova:work">Put me to work</button><button data-act="nova:show">Show me what you can do</button><button data-act="settings:nova">Set ground rules</button></div>
      <div style="margin-left:42px" class="card"><div class="ch">${ic("doc", 14)} Here's how I understand my job <span class="grow"></span><span class="tag">Draft · edit anything</span></div>
        <div class="cb"><dl class="fields report" style="display:grid;grid-template-columns:110px 1fr;gap:8px 12px;margin:0">
          <dt class="muted">Job</dt><dd>Release notes for every release of <span class="mono">alan</span></dd>
          <dt class="muted">Cadence</dt><dd>Draft Thursday 10:00 IST · final after the release tag</dd>
          <dt class="muted">Proof</dt><dd>Every line links its PR; I flag PRs with no description</dd>
          <dt class="muted">Ground rules</dt><dd>Kept from our session: “Group by Features / Fixes / Under the hood”, “No internal ticket IDs”</dd>
        </dl></div>
        <div class="cf"><span class="grow"></span><button class="btn sm" data-act="settings:nova">Edit in badge</button><button class="btn sm primary" data-act="toast:Job confirmed · Nova starts Thursday">Looks right</button></div></div>`;
  }

  function threadFirstRun(t) {
    const r = t.firstRun, L = r.leash;
    let h = `<div class="divider">${esc(t.name)} joined as ${esc(t.role)} · just now</div>`;
    h += tmMsg(t, `<p>Hi, I'm ${esc(t.name)}. I got started on my first job right away. Here's what I did:</p><div class="card frun"><div class="ch">${dotmark("done")} ${esc(t.name)}'s first run <span class="grow"></span><span class="tag ok">Done</span></div><div class="cb"><div class="frsteps">${r.steps.map((x) => `<div class="frs">${ic("check", 12, 2.6)}<span>${esc(x)}</span></div>`).join("")}</div><div class="frwin">${ic("check", 13, 2.6)}<span>${esc(r.result)}</span></div></div></div>`, { time: "now" });
    h += `<div class="frlimits"><div class="receipt">${ic("shield", 13)} Asks you before merging anything · <b>always on</b></div>`;
    h += `<div class="receipt">${ic("clock", 13)} ${L.budget ? "Spends up to <b>$5 a day</b>, then checks with you" : "<b>No daily spend limit</b>"}</div>`;
    if (L.slack) h += `<div class="receipt">${ic("slack", 13)} In Slack as <b>@${esc(t.name)}</b></div>`;
    h += `</div>`;
    h += tmMsg(t, `<p>${esc(r.next)}</p>`, { time: "now" });
    return h;
  }
  // onboarding hires a member of the cast: same face, same name, a fresh start
  function hirePilot(o) {
    const base = { id: o.id, name: o.name, role: o.role, tint: o.tint, col: o.col, accent: accentOf(o.tint, o.col), kit: "badge", status: o.status || "working", preview: o.preview || o.first, joined: "21 Nov", stats: [0, 0, 0], budget: [0.4, 5], job: o.job, firstRun: o.firstRun, leash: o.firstRun.leash, lead: false, squad: null, reportsTo: null, onboard: null, tpl: null, guess: null };
    if (o.id === "nova") S.nova = Object.assign(S.nova || {}, base); else TEAM[o.id] = Object.assign(TEAM[o.id] || {}, base);
    if (!S.hired.includes(o.id)) S.hired.push(o.id);
    if (!SESSIONS.some((x) => x.id === "s-first-" + o.id)) SESSIONS.unshift({ id: "s-first-" + o.id, title: o.first, owner: o.id, status: "done", age: "now" });
    S.expanded[o.id] = true;
    return tm(o.id);
  }

  function threadNew(t) {
    if (t.tpl) return threadHired(t);
    const typing = `<div class="turn bgroup"><div class="nm">${esc(t.name)}</div><div class="brow"><div class="av">${face(t, 28)}</div><div class="bubs2"><div class="bub"><span class="typing"><i></i><i></i><i></i></span></div></div></div></div>`;
    if (t.fresh) { setTimeout(() => { t.fresh = false; render(); }, 700); return `<div class="divider">${esc(t.name)} joined · just now</div>${typing}`; }
    let h = `<div class="divider">${esc(t.name)} joined · just now</div>`;
    h += tmMsg(t, `<p>Hi, I'm ${esc(t.name)}.</p>`, { time: "now" });
    const sugg = ["Review our UI and UX", "Fix bugs from the backlog", "Test every pull request", "Write the release notes"];
    if (t.guess && !t.reask) {
      h += `<div class="transcript prose" style="margin:-18px 0 22px 42px"><p>Going by my name, I think I'm here as your <b>${t.guess.role}</b>: I'd ${t.guess.desc}. Is that right?</p></div>`;
      if (t.onboard === "confirm") h += `<div class="quick" style="margin:-12px 0 22px 42px"><button data-act="onb:${t.id}:yes">Yes, that's it</button><button data-act="onb:${t.id}:edit">Not quite, let me explain</button></div>`;
    } else {
      h += `<div class="transcript prose" style="margin:-18px 0 22px 42px"><p>${t.reask ? "Got it. So what should I work on?" : "What should I work on?"} Tell me in a sentence, or pick one:</p></div>`;
      if (t.onboard === "ask") h += `<div class="quick" style="margin:-12px 0 22px 42px">${sugg.map((x) => `<button data-act="onb:${t.id}:${x}">${x}</button>`).join("")}</div>`;
    }
    if (t.onboard === "set" || t.onboard === "ready") {
      h += `<div class="quick" style="margin:-12px 0 22px 38px"><button class="picked" disabled>✓ ${esc(t.said)}</button><span class="muted" style="font-size:12px;align-self:center">Answered in the chat</span></div>`;
      if (t.typing) return h + typing;
      h += tmMsg(t, `<p>Got it. Here's my job as I understand it. Change anything that's off:</p>`, { time: "now" });
      h += `<div class="card" style="margin:-12px 0 24px 42px"><div class="ch">${face(t, 18)} ${esc(t.name)} · ${esc(t.role)} <span class="grow"></span><span class="tag">${t.onboard === "ready" ? "Saved" : "Draft"}</span></div>
        <div class="cb"><dl class="fields report" style="display:grid;grid-template-columns:96px 1fr;gap:8px 12px;margin:0">
          <dt class="muted">Job</dt><dd>${esc(t.job)}</dd>
          <dt class="muted">First up</dt><dd>${t.guess && t.said === "Yes, that's it" ? "Look at " + t.guess.first + " and bring you the top 3 things to fix" : "Read the repo and come back with a short plan"}</dd>
          <dt class="muted">Ground rules</dt><dd>Opens PRs, never merges · asks before spending</dd>
        </dl></div>
        ${t.onboard === "set" ? `<div class="cf"><span class="grow"></span><button class="btn sm" data-act="settings:${t.id}">Edit</button><button class="btn sm primary" data-act="onb:${t.id}:ok">Looks right</button></div>` : ""}</div>`;
      if (t.onboard === "ready") h += tmMsg(t, `<p>Great, I'm all set. Send me a first task whenever you like, or I'll start with what's in “First up”.</p>`, { time: "now" });
    }
    return h;
  }

  function threadHired(t) {
    const j = jobOf(t.tpl);
    const typing = `<div class="turn bgroup"><div class="nm">${esc(t.name)}</div><div class="brow"><div class="av">${face(t, 28)}</div><div class="bubs2"><div class="bub"><span class="typing"><i></i><i></i><i></i></span></div></div></div></div>`;
    let h = `<div class="divider">${esc(t.name)} joined as ${j.t} · just now</div>`;
    if (t.fresh) { setTimeout(() => { t.fresh = false; render(); }, 700); return h + typing; }
    h += tmMsg(t, `<p>Hi, I'm ${esc(t.name)}${t.name === j.t ? "" : `, your ${j.t}`}. Here's how I'll work. Change anything before I start:</p>`, { time: "now" });
    h += `<div class="card" style="margin:-12px 0 24px 42px"><div class="ch">${face(t, 18)} ${esc(t.name)}${t.name === j.t ? "" : " · " + j.t} <span class="grow"></span><span class="tag">${t.onboard === "intro" || t.onboard === "tweak" ? "Draft" : "Saved"}</span></div>
      <div class="cb"><dl class="fields report" style="display:grid;grid-template-columns:96px 1fr;gap:8px 12px;margin:0">
        <dt class="muted">Job</dt><dd>${esc(t.job)}</dd>
        <dt class="muted">Routine</dt><dd>${j.routine}</dd>
        <dt class="muted">Proof</dt><dd>${j.proof}</dd>
        <dt class="muted">Rules</dt><dd>Opens PRs, never merges · ${(S.rules[t.id] || []).join(" · ")}</dd>
        <dt class="muted">First up</dt><dd>${j.first}</dd>
      </dl></div>
      ${t.onboard === "intro" ? `<div class="cf"><span class="grow"></span><button class="btn sm" data-act="onb:${t.id}:tweak">Tweak something</button><button class="btn sm primary" data-act="onb:${t.id}:start">Start now</button></div>` : ""}</div>`;
    if (t.onboard === "tweak") h += tmMsg(t, `<p>Sure. Tell me what to change, like “only review the web app” or “run the routine at 9 instead”.</p>`, { time: "now" });
    if (t.onboard === "running") h += tmMsg(t, `<p>On it. Starting with: ${j.first.toLowerCase()}.</p><div class="event">${dotmark("run")} Started ${chip("sess", j.first, `data-go="session:s-${t.id}"`)}</div>`, { time: "now" });
    return h;
  }

  function threadMo(t) {
    const a = ASKS.find((x) => x.id === "a3");
    const sc = S.secScope || "mo";
    return `<div class="callout warnc"><b>CI cache misses on every job</b><span>The S3 cache key in the CI secrets expired last night, so jobs start cold (+6m each).</span><div><a href="#" data-act="toast:Opened CI secrets">Open CI secrets</a> · <a href="#" data-act="toast:Showing build output">View output</a></div></div>
      ${tmMsg(t, `<p>CI is slow because the cache key expired. I can't rotate it myself: it needs an AWS admin.</p><p>Paste a fresh key below and I'll save it and re-run CI.</p>`, { time: "09:30", headline: "Stuck: I need a fresh CI cache key.", status: a.done ? "addressed" : "needs" })}
      ${a.done ? `<div class="receipt">${ic("shield", 13)} Saved secret <b class="mono">CI_CACHE_KEY</b> for ${sc === "org" ? "the org" : sc === "repo" ? "repo alan" : "Mo"}</div><div class="receipt">${ic("clock", 13)} Created automation: <b>re-run CI with cache when the key changes</b></div>${tmMsg(t, `<p>Thanks! CI is warm again: jobs are back to about 4 minutes.</p>`, { time: "now" })}` : `<div class="card secret"><div class="ch">${ic("shield", 14)} Save secret: <span class="mono">CI_CACHE_KEY</span></div><div class="cb"><div class="muted" style="font-size:12.5px;margin-bottom:8px">S3 cache key for GitHub Actions. Only CI jobs use it.</div><input class="input mono" type="password" value="sk_live_cache_7f3a9c2e" style="margin-bottom:10px"><div class="muted" style="font-size:12px;margin-bottom:6px">Save for</div><div class="mode">${[["org", "Org"], ["mo", "Mo"], ["repo", "Repo"]].map(([k, l]) => `<button class="${sc === k ? "on" : ""}" data-act="secscope:${k}">${l}</button>`).join("")}</div></div><div class="cf"><span class="grow"></span><button class="btn sm" data-act="dismiss:a3">Dismiss</button><button class="btn sm primary" data-act="savesecret">Save</button></div></div>`}`;
  }

  function threadGeneric(t) {
    const a = asksFor(t.id)[0];
    const lines = {
      mo: [`<p>CI is slow because the S3 cache key expired last night. Every job starts cold, +6m each.</p>`, "Stuck: I need a fresh cache key."],
      mae: [`<p>Morning triage is done: 6 tickets read, 4 duplicates closed, 2 reproduced and filed with screenshots.</p>`, "Morning triage done. One decision for you."],
    }[t.id] || [`<p>All quiet. Anything for me?</p>`, ""];
    return `${tmMsg(t, lines[0], { time: "09:30", headline: lines[1], status: a ? "needs" : ASKS.some((x) => x.tm === t.id && x.done) ? "addressed" : null })}
      ${a ? `<div style="margin:-14px 0 24px 42px">${askCard(a)}</div>` : (() => { const d = ASKS.find((x) => x.tm === t.id && x.done); return d ? userMsg(esc(d.answer), t, "Q: " + esc(d.title)) : ""; })()}`;
  }

  function askCard(a) {
    const t = tm(a.tm);
    return `<div class="askc" data-ask="${a.id}">
      <div class="askc-q"><span class="askc-dot"></span>${esc(a.title)}</div>
      <div class="askc-ctx">${esc(a.ctx)}</div>
      ${a.prov ? `<div class="askc-prov">${ic("shield", 11)} ${esc(a.prov)}</div>` : ""}
      <div class="askc-act"><button class="btn ghost sm" data-act="snooze:${a.id}">Snooze</button><span class="grow"></span><button class="btn" data-act="answer:${a.id}:alt">${esc(a.alt)}</button><button class="btn primary" data-act="answer:${a.id}:rec" title="${esc(t.name)} recommends this">${esc(a.rec)}</button></div>
      <div class="askc-rec">${ic("check", 11)} ${esc(t.name)} recommends <b>${esc(a.rec)}</b> · asked ${a.age} ago · or just reply below</div>
    </div>`;
  }

  function overviewPanel(t) {
    const kids = SESSIONS.filter((s) => s.owner === t.id);
    const asks = asksFor(t.id);
    return `<aside class="rpanel${S.panel ? "" : " shut"}">
      <div class="rtabs"><button class="rtab on">Overview</button><button class="rtab" data-act="settings:${t.id}">Badge</button><button class="rtab" data-act="toast:Activity log: every message, hand-off and approval, append-only">Activity</button></div>
      <div class="rbody">
        <div style="display:flex;gap:12px;align-items:center;margin-bottom:14px" class="alive">${body(t, 86)}<div><div style="font-weight:600;font-size:15px">${t.name}</div><div class="muted" style="font-size:12px">${t.role}</div><div style="display:flex;gap:6px;align-items:center;margin-top:6px;font-size:12px" title="$${t.budget[0].toFixed(2)} of $${t.budget[1]} today">${ring(t.budget[0], t.budget[1], 18)} <span class="muted">${Math.round((t.budget[0] / t.budget[1]) * 100)}% of today's budget</span></div></div></div>
        ${asks.length ? `<div class="rsec"><h4>Needs you <span class="count">${asks.length}</span></h4>${asks.map((a) => `<div class="wrow" data-act="inbox:${a.id}">${ic("inbox", 14)}<div class="t"><b>${esc(a.title)}</b><small>${a.type} · ${a.age}${a.prov ? " · relayed" : ""}</small></div></div>`).join("")}</div>` : ""}
        ${t.lead ? `<div class="rsec"><h4>Squad</h4><div class="grid g2">${t.squad.map((id) => { const m = TEAM[id]; const sl = statusLine(m); return `<div class="desk alive" data-go="tm:${id}" style="padding:10px 8px">${body(m, 70)}<div class="nm" style="font-size:13px">${m.name}</div><div class="st" style="min-height:0;font-size:11.5px;${sl.cls === "ask" ? "color:var(--warning)" : sl.cls === "bad" ? "color:var(--danger)" : ""}">${esc(sl.txt)}</div></div>`; }).join("")}</div></div>` : ""}
        <div class="rsec"><h4>Working</h4>${kids.filter((s) => s.status !== "done").map((s) => `<div class="wrow" data-go="session:${s.id}">${sessMark(s)}<div class="t"><b>${esc(s.title)}</b><small>${s.task || ""}${s.pr ? ` · PR ${s.pr}` : ""} · ${s.age}</small></div></div>`).join("") || `<div class="muted" style="padding:4px 8px">Nothing running</div>`}</div>
        <div class="rsec"><h4>Done</h4>${kids.filter((s) => s.status === "done").map((s) => `<div class="wrow" data-go="session:${s.id}">${dotmark("done")}<div class="t"><b>${esc(s.title)}</b><small>${s.pr ? `PR ${s.pr} ✓ · ` : ""}${s.age}</small></div></div>`).join("") || `<div class="muted" style="padding:4px 8px">—</div>`}</div>
        <div class="rsec"><h4>Routines</h4>${t.tpl ? `<div class="wrow">${ic("clock", 14)}<div class="t"><b>${jobOf(t.tpl).routine}</b><small>Set up by the ${jobOf(t.tpl).t} job · <a href="#" data-act="toast:Edit routine">Edit</a></small></div></div>` : t.onboard ? `<div class="muted" style="padding:4px 8px">None yet. ${esc(t.name)} will suggest some once it knows the job.</div>` : `<div class="wrow">${ic("clock", 14)}<div class="t"><b>${t.id === "juno" ? "Plan the week" : t.id === "mae" ? "Read #support" : "Check review comments"}</b><small>${t.id === "juno" ? "Mondays 09:00" : t.id === "mae" ? "09:00 and 15:00 daily" : "Every 2 hours"} · <a href="#" data-act="toast:You can now create routines yourself, not just the pilot">Edit</a></small></div></div>`}</div>
        <div class="rsec"><h4>Ground rules <a href="#" data-act="settings:${t.id}" style="font-weight:500">Edit</a></h4>${(S.rules[t.id] || ["None yet"]).map((r) => `<div class="wrow" style="cursor:default">${ic("shield", 13)}<div class="t" style="white-space:normal"><span style="font-size:12.5px">${esc(r)}</span></div></div>`).join("")}</div>
      </div></aside>`;
  }

  // ----- session view (plain or pilot-owned)
  function viewSession(id) {
    const s = SESSIONS.find((x) => x.id === id);
    if (!s) return viewHome();
    const t = s.owner && tm(s.owner);
    const nudge = id === "s-rel" && !S.nova;
    const head = `<div class="phead">
      <div class="crumbs">${t ? `<a href="#" data-go="tm:${t.id}" class="chip tm" style="font-size:13px">${face(t, 16)}${t.name}</a><span>/</span>` : `${dotmark(s.status === "run" ? "run" : "done")}`}<b>${esc(s.title)}</b>${s.task ? chip("task", s.task) : ""}</div>
      <span class="grow"></span>
      ${nudge ? `<span class="tag info" style="display:inline-flex;gap:6px;align-items:center;padding:3px 4px 3px 10px">Third release-notes session this week. Make a pilot for it? <button class="btn sm primary" data-act="promote" style="height:22px">Make a pilot</button></span>` : ""}
      ${!t ? `<button class="btn sm ghost" data-act="handto:${id}">${ic("arrow", 12)} Hand to…</button>` : ""}
      <button class="ibtn" data-act="menu:sess:${id}" title="More">${ic("more")}</button>
    </div>`;
    const inherited = t && S.rules[t.id] ? `<div class="event" style="margin:0 0 20px">${ic("shield", 13)} <span>Inherits <b>${t.name}'s ground rules</b> (${S.rules[t.id].length}): ${esc(S.rules[t.id][S.rules[t.id].length - 1])}</span><span class="act"><a href="#" data-act="settings:${t.id}">View</a></span></div>` : "";
    let body = "";
    if (id === "s-rel") body = `${userMsg("Draft release notes for v0.3.124 from the merged PRs. Group by Features / Fixes / Under the hood, no internal ticket IDs.")}
      ${workRow("Worked for 2m 10s · read 14 PRs", ["Listed merged PRs since v0.3.123", "Grouped 14 PRs into 3 sections", "Wrote Release notes v0.3.124"], "w3")}
      <div class="turn prose"><p>Here's the draft. 14 PRs: 5 features, 7 fixes, 2 under the hood. Two PRs had no description, so I wrote those lines from the diff. Check them: ${chip("pr", "#2431")} ${chip("pr", "#2440")}.</p>
      <div class="card"><div class="ch">${ic("doc", 14)} Release notes v0.3.124 <span class="grow"></span><span class="tag">Document</span></div><div class="cb" style="font:14px/1.6 var(--font-reading)"><b>Features</b><ul style="margin:4px 0 8px;padding-left:18px"><li>Pilots can open pull requests as you</li><li>Session tabs remember scroll position</li></ul><b>Fixes</b><ul style="margin:4px 0 0;padding-left:18px"><li>EUR totals no longer round per line</li><li>…</li></ul></div></div></div>`;
    else if (t) body = `${inherited}${userMsg(`${t.name}: ${esc(s.title)}. Report back with proof.`, null, `${face(t, 14)} Sent by ${t.name}, not you`)}
      ${workRow("Worked for 21m · 9 commands", ["Read checkout/money.ts and 3 callers", "Ran eu-vat.spec: 4 failures", "Patched roundMoney()", "Re-ran: 12/12 green"], "w4")}
      <div class="turn prose"><p>Patched <code class="mono" style="font-size:.85em;background:color-mix(in srgb,var(--foreground) 7%,transparent);padding:.1em .35em;border-radius:4px">roundMoney()</code> to round once at the total. 12/12 EU cases pass. Reporting to ${t.name}.</p></div>`;
    else body = `${userMsg(esc(s.title))}<div class="turn prose"><p>Looking into it…</p></div>`;
    const comp = t
      ? composer({ key: "sess-" + id, placeholder: `Message this session directly…`, note: `${ic("users", 12)} You're talking to the session directly · <b>${t.name} will see this</b>` })
      : composer({ key: "sess-" + id, placeholder: "Reply, or type @Juno take this…" });
    return `<div class="pane">${head}<div class="scrollable"><div class="col transcript">${body}${(S.threads["sess-" + id] || []).join("")}</div></div>${comp}</div>`;
  }

  // ----- all sessions page
  function viewSessions() {
    const f = S.sessFilter || "all";
    const list = SESSIONS.filter((s) => f === "all" || (f === "mine" ? !s.owner : s.owner));
    return `<div class="pane"><div class="phead"><div class="title">${ic("list", 14)} All sessions</div><span class="grow"></span><button class="btn sm primary" data-act="newsess">${ic("plus", 12)} New session</button></div>
      <div class="scrollable"><div class="wide">
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:14px"><div class="mode">${[["all", "All"], ["mine", "Mine"], ["tm", "Pilots'"]].map(([k, l]) => `<button class="${f === k ? "on" : ""}" data-act="sf:${k}">${l}</button>`).join("")}</div>
        <span class="muted" style="font-size:12px;display:inline-flex;align-items:center;gap:6px;white-space:nowrap">One list, two kinds: ${dotmark("done")} your sessions show the bare screen · ${face(TEAM.ada, 14)} pilots' sessions show their face</span></div>
        <div class="panel" style="padding:6px">
          <div style="display:grid;grid-template-columns:22px 1fr 120px 100px 90px 60px;gap:10px;padding:6px 8px;font-size:12px;color:var(--muted-foreground)"><span></span><span>Session</span><span>Owner</span><span>Task</span><span>PR</span><span>Updated</span></div>
          ${list.map((s) => { const t = s.owner && tm(s.owner); return `<div class="standup-row" data-go="session:${s.id}" style="grid-template-columns:22px 1fr 120px 100px 90px 60px">${sessMark(s)}<span style="font-weight:500">${esc(s.title)}</span><span>${t ? `<span class="chip tm">${face(t, 14)}${t.name}</span>` : `<span class="muted">You</span>`}</span><span class="muted">${s.task || "—"}</span><span class="muted">${s.pr || "—"}</span><span class="muted">${s.age}</span></div>`; }).join("")}
        </div></div></div></div>`;
  }

  // ----- profile / badge (employee file)
  function viewProfile(id) {
    const t = tm(id);
    if (!t) return viewHome();
    const tab = S.ptab || "job";
    const clear = [["Opens PRs, never merges", "default"], ["Asks before spending over $1 in one go", "default"]];
    if (S.clearanceGranted && id === "ada") clear.unshift(["May merge on green, except payments", "granted by Shubh · 20 Nov"]);
    const tabs = ["job", "rules", "notebook", "routines", ...(t.lead ? ["squad"] : []), "budget", "channels", "advanced"];
    const label = { job: "Job", rules: "Ground rules", notebook: "Notebook", routines: "Routines", squad: "Squad", budget: "Budget", channels: "People & channels", advanced: "Advanced" };
    let content = "";
    if (tab === "job") content = `<div class="doc"><h4>Job <span class="muted" style="font-weight:400">· you own this</span></h4><p style="margin:0 0 8px">${esc(t.job)}</p><h4>Done looks like</h4><ul><li>Every change lands as a small PR with proof (screenshots, checks, before/after)</li><li>Nothing merged without the clearance for it</li></ul><h4>Reports to</h4><p style="margin:0">${t.reportsTo ? `${tm(t.reportsTo).name} (Lead), then Shubh` : "Shubh"}</p></div>`;
    if (tab === "rules") content = `<div class="doc"><h4>Ground rules <span class="muted" style="font-weight:400">· you own these · every session ${t.name} starts inherits them</span></h4><ul>${(S.rules[id] || []).map((r, i) => `<li${S.ruleAdded && id === "ada" && i === S.rules.ada.length - 1 ? ' class="edited"' : ""}>${esc(r)}</li>`).join("") || "<li class='muted'>None yet</li>"}</ul><p class="muted" style="font:12.5px var(--font-sans);margin:10px 0 0">Add a rule here, or say it in chat and tap “Make this a ground rule?”</p></div>`;
    if (tab === "notebook") content = `<div class="doc"><h4>Notebook <span class="muted" style="font-weight:400">· ${t.name} writes this, you can edit</span></h4><h4>Lessons</h4><ul><li>Money is rounded per line in three places: cart, invoice, refund. Check all three. <span class="muted" style="font-size:12px">from Fix EUR rounding · 19 Nov</span></li><li>Staging needs <span class="mono" style="font-size:12px">DOGFOOD_PAT</span> before e2e runs. <span class="muted" style="font-size:12px">12 Nov</span></li></ul><h4>Now</h4><ul><li>Waiting on budget decision, then AIE-2206</li></ul></div>`;
    if (tab === "routines") content = `<div class="doc"><h4>Routines</h4><ul><li>Check review comments · every 2 hours</li><li>When a session finishes · write a report card</li></ul><button class="btn sm" style="margin-top:10px" data-act="toast:Routine builder (new): people can now create routines, not just the pilot">${ic("plus", 12)} Add routine</button></div>`;
    if (tab === "squad") content = `<div class="grid g3">${t.squad.map((sid) => { const m = TEAM[sid]; return `<div class="desk alive" data-go="tm:${sid}">${body(m, 100)}<div class="nm">${m.name}</div><div class="rl">${m.role}</div><div class="st">${esc(statusLine(m).txt)}</div></div>`; }).join("")}<div class="desk new" data-act="toast:Grant: pick pilots Juno may lead. They'll see Juno's handoffs; approvals still come from you">${ic("plus", 20)}<div>Add to squad</div></div></div>`;
    if (tab === "budget") content = `<div class="doc"><div style="display:flex;gap:14px;align-items:center">${ring(t.budget[0], t.budget[1], 64)}<div><div style="font:600 20px var(--font-sans)">$${t.budget[0].toFixed(2)} <span class="muted" style="font-weight:400;font-size:14px">of $${t.budget[1]} today</span></div><div class="muted" style="font:13px var(--font-sans)">At 80% ${t.name} asks you instead of stopping. Resets at midnight IST.</div></div></div><h4 style="margin-top:14px">This week</h4><div style="display:flex;gap:6px;align-items:flex-end;height:60px">${[3.2, 5.1, 2.4, 6.8, 8.0].map((v, i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px"><div style="width:100%;height:${v * 6}px;background:var(--foreground);opacity:${i === 4 ? 1 : 0.35};border-radius:4px"></div><span class="muted" style="font:11px var(--font-sans)">${["Mon", "Tue", "Wed", "Thu", "Fri"][i]}</span></div>`).join("")}</div></div>`;
    if (tab === "channels") content = `<div class="doc"><h4>People</h4><ul><li>Owner: Shubh</li><li>Subscribers: Prasad (sees ${t.name} in his sidebar, can answer asks)</li></ul><h4>Channels</h4><div style="display:flex;flex-direction:column;gap:8px;font:13px var(--font-sans)"><div class="wrow" style="cursor:default">${ic("slack", 14)}<div class="t"><b>Slack</b><small>Asks arrive as DMs with buttons · answers count as “you, in Slack”</small></div><span class="tag ok">On</span></div><div class="wrow" style="cursor:default">${ic("inbox", 14)}<div class="t"><b>Desktop notifications</b><small>Only when finished or needs you</small></div><span class="tag ok">On</span></div><div class="wrow" style="cursor:default">${ic("users", 14)}<div class="t"><b>Mobile</b><small>Needs you + chat on your phone</small></div><span class="tag">Later</span></div></div></div>`;
    if (tab === "advanced") content = `<div class="doc" style="font:13px var(--font-sans)"><dl class="kvs"><dt>Model</dt><dd>Alan Code · default</dd><dt>Runs on</dt><dd>Cloud machine · 4 CPU / 16 GB</dd><dt>Instructions loaded</dt><dd>Org → Team → Job → Ground rules · about 9k tokens</dd><dt>Limits</dt><dd>30 sessions a day · 8 at once · 3 levels deep</dd></dl><h4 style="margin-top:16px">Off-boarding</h4><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="toast:${t.name} paused. Nothing runs until you resume.">${ic("pause", 12)} Pause</button><button class="btn" data-act="toast:${t.name} turned back into a session. History and PRs stay.">${ic("swap", 12)} Turn back into a session</button><button class="btn warn" data-act="stopall:${id}">${ic("stop", 12)} Stop everything</button><button class="btn" style="color:var(--destructive)" data-act="toast:Delete needs a confirm. Sessions and PRs stay in history.">Delete</button></div><p class="muted" style="margin:8px 0 0;font-size:12px">Pausing or turning back never loses work. You can bring ${t.name} back any time.</p></div>`;
    return `<div class="pane"><div class="phead"><div class="crumbs"><a href="#" data-go="tm:${id}" class="chip tm" style="font-size:13px">${face(t, 16)}${t.name}</a><span>/</span><b>Badge</b></div><span class="grow"></span><button class="btn sm" data-go="tm:${id}">Back to chat</button></div>
      <div class="scrollable"><div class="wide" style="max-width:980px">
        <div style="display:grid;grid-template-columns:360px 1fr;gap:20px;align-items:start">
          <div class="idcard">
            <div class="band" style="background:color-mix(in srgb, ${t.accent} 22%, var(--muted))"><div class="face">${face(t, 84)}</div><div style="position:absolute;right:10px;top:10px" class="alive">${body(t, 96, { mark: null })}</div></div>
            <div class="body">
              <div class="nm">${t.name}</div>
              <div class="muted">${t.role}${t.reportsTo ? ` · in ${tm(t.reportsTo).name}'s squad` : ""} · reports to ${t.reportsTo ? tm(t.reportsTo).name : "Shubh"}</div>
              <div style="margin:12px 0;font-size:12.5px">${t.stats[0]} sessions · ${t.stats[1]} PRs merged · ${t.stats[2]} asks answered</div>
              <div style="display:flex;gap:10px;align-items:center;padding:10px;border-radius:12px;background:var(--muted)" title="$${t.budget[0].toFixed(2)} of $${t.budget[1]} today">${ring(t.budget[0], t.budget[1], 34)}<div style="font-size:12.5px"><b>Budget</b><div class="muted">${Math.round((t.budget[0] / t.budget[1]) * 100)}% of today · hover for $</div></div></div>
              <div style="margin-top:12px"><div style="font-size:12px;font-weight:600;color:var(--muted-foreground);margin-bottom:6px">Clearances</div>${clear.map(([c, w]) => `<div style="display:flex;gap:8px;align-items:flex-start;padding:5px 0;font-size:12.5px">${ic("shield", 13)}<div><div${w !== "default" ? ' class="edited"' : ""}>${c}</div><div class="muted" style="font-size:11.5px">${w}</div></div></div>`).join("")}</div>
              <div style="display:flex;justify-content:space-between;border-top:1px dashed var(--border);margin-top:12px;padding-top:10px;font:500 11px var(--font-mono);color:var(--muted-foreground)"><span>ALAN · SUPATEST</span><span>Joined ${t.joined}</span><span>@${t.id}</span></div>
            </div>
          </div>
          <div><div class="mode" style="margin-bottom:12px;flex-wrap:wrap">${tabs.map((k) => `<button class="${tab === k ? "on" : ""}" data-act="ptab:${k}">${label[k]}</button>`).join("")}</div>${content}</div>
        </div></div></div></div>`;
  }

  // ----- mascot reference
  function viewMascot() {
    const moods = [["1", "All quiet"], ["2", "Working"], ["3", "Needs you"], ["4", "Stuck"], ["5", "Done"], ["6", "Paused"]];
    const st = ["idle", "working", "needs", "stuck", "done", "paused"];
    const fam = [["juno", "Lead"], ["ada", ""], ["raj", ""], ["mae", ""], ["mo", ""]];
    return `<div class="pane"><div class="phead"><div class="title">${ic("badge", 14)} Mascot sheet</div></div><div class="scrollable"><div class="wide">
      <p class="muted" style="max-width:720px">The monster family. Every pilot is a little monster with its own colour and silhouette; plain sessions keep Alan's 3×3 dot mark. Each one wears its mood on its face, and moves with it.</p>
      <div class="panel" style="margin-bottom:14px"><h3>The family</h3><div class="grid" style="grid-template-columns:repeat(6,1fr);align-items:end">${[...fam.map(([id, l]) => { const t = TEAM[id]; return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px" class="alive">${body(t, 150)}<b>${t.name}</b><span class="muted" style="font-size:12px">${t.role}</span></div>`; }), `<div style="display:flex;flex-direction:column;align-items:center;gap:4px" class="alive">${body({ tint: "m6", col: "amber", name: "Nova", status: "idle" }, 150)}<b>Nova</b><span class="muted" style="font-size:12px">Release Writer</span></div>`].join("")}</div></div>
      <div class="panel" style="margin-bottom:14px"><h3>One pilot, every status</h3><div class="grid" style="grid-template-columns:repeat(6,1fr);align-items:end">${st.map((k, n) => `<div style="display:flex;flex-direction:column;align-items:center;gap:8px">${av("m2", 120, k, "blue")}<b style="font-size:12.5px">${moods[n][1]}</b></div>`).join("")}</div><p class="muted" style="margin:12px 0 0;font-size:12.5px">The same face in every status: only the expression and goggles change. Eyes blink on each pilot’s own rhythm; small places carry the status in the ring.</p></div>
      <div class="panel"><h3>Every pilot, every mood</h3><div class="moodgrid"><span></span>${["All quiet", "Working", "Needs you", "Stuck", "Paused"].map((l) => `<b>${l}</b>`).join("")}${["juno", "ada", "raj", "mae", "mo"].map((id) => `<span class="mg-n">${TEAM[id].name}</span>${["idle", "working", "needs", "stuck", "paused"].map((st) => `<span class="mg-c">${av(TEAM[id].tint, 56, st, TEAM[id].col)}${av(TEAM[id].tint, 24, st, TEAM[id].col)}</span>`).join("")}`).join("")}</div><p class="muted" style="margin:12px 0 0;font-size:12.5px">The face changes with the work, and the motion makes it readable at a glance: breathing when quiet, a busy bob and typing dots when working, a wiggle and “!” when it needs you, a shake when stuck, grey and dozing when paused.</p></div>
    </div></div></div>`;
  }

  // ----- why page (decision log, short)
  function viewWhy() {
    const rows = [
      ["Metaphor", "New", "One character, two states: a session is Alan, a pilot is Alan with a badge. Intern by default; Lead when you give it a squad."],
      ["Identity", "Both", "Capsule body from the Alan mark; the screen face shows status. Name, colour, outfit (Devin's faces + Capy's accessories)."],
      ["Creation", "Both", "Make this a pilot from any session (Capy's promote) or hire from a goal-first template (Devin). Both end in issuing a badge."],
      ["Conversation", "Both", "Alan's chat renderer, no bot bubbles (Capy), with Devin's voice: a two-line headline, proof inline, one question with a recommendation."],
      ["Needs you", "Devin", "One inbox overlay with snooze, auto-advance, Replying to. The ask is the source of truth; a linked Task mirrors it."],
      ["Work units", "Both", "Session is the only noun for work. Task link optional. Switch verbs everywhere: Make a pilot · Hand to · Talk to this session directly · Turn back."],
      ["Pilot ↔ pilot", "Both", "Handoff card (Goal · Done when · Stop if · Report back · Budget) moves the Task assignee. Bot chatter collapses. Relayed approvals refused."],
      ["Memory & rules", "Both", "Job and Ground rules (yours, inherited by every session) + Notebook (theirs). Corrections become rules with one tap."],
      ["Reporting", "New", "Report card: headline, proof strip, then Outcome · Deliverable · Needs · Cost · Lesson (Capy's five fields under Devin's proof)."],
      ["Cost & trust", "New", "No dollar meter in the header. Budget ring on the badge, ask at 80%. Clearances are earned, dated and revocable. No “act quietly”."],
      ["Channels", "Devin", "Slack asks with buttons and subscribers next; mobile later."],
      ["Employee file", "Both", "Badge on top: face, role, track record, clearances, budget. Tabs: Job · Ground rules · Notebook · Routines · Squad · Budget · People & channels."],
    ];
    return `<div class="pane"><div class="phead"><div class="title">${ic("book", 14)} Why it works this way</div></div><div class="scrollable"><div class="wide">
      <p class="muted" style="max-width:760px">Two agents argued for Devin and for Capy. A third, a senior UX and engineering judge, decided. This is the short version; the full write-up becomes the design PDF at the end.</p>
      <div class="panel" style="padding:6px">${rows.map(([a, w, d]) => `<div style="display:grid;grid-template-columns:170px 70px 1fr;gap:12px;padding:10px;border-bottom:1px solid var(--border);align-items:start"><b>${a}</b><span class="tag ${w === "New" ? "purple" : w === "Devin" ? "info" : "ok"}">${w === "Both" ? "Hybrid" : w === "New" ? "New for Alan" : w}</span><span style="font-size:13px">${d}</span></div>`).join("")}</div>
    </div></div></div>`;
  }

  // ---------------------------------------------------------------- overlays
  function overlay() {
    if (S.overlay === "inbox") return inboxOverlay();
    if (S.overlay === "settings") return settingsModal();
    if (S.overlay === "delpilot") { const t = tm(S.delId); const n = SESSIONS.filter((x) => x.owner === t.id && x.status !== "done").length; return `<div class="scrim" data-act="close"><div class="modal confirm">
      <div class="cf-h">${face(t, 36).replace(/<i class="mb[^"]*">.*?<\/i>/, "")}<div><b>Delete ${esc(t.name)}?</b><p>${n ? `${n} running session${n > 1 ? "s" : ""} will stop. ` : ""}${esc(t.name)} leaves the team and stops answering. Past sessions, PRs and the activity log stay.</p></div></div>
      <div class="cf-f"><button class="btn" data-act="close">Cancel</button><button class="btn dangerbtn" data-act="delpilot:${t.id}">Delete ${esc(t.name)}</button></div></div></div>`; }
    if (S.overlay === "standup") return standupSheet();
    if (S.overlay === "promote" || S.overlay === "newtm") return hireSheet();
    if (S.overlay === "issuing") return issuing();
    if (S.overlay === "palette") return palette();
    if (S.overlay === "handto") return handTo();
    return "";
  }
  function settingsModal() {
    const t = tm(S.setTm);
    if (!t) return "";
    const tab = S.setTab || "general";
    const nav = [["general", "General", "gear"], ["Access"], ["sharing", "Sharing", "users"], ["slack", "Slack", "slack"], ["teams", "Microsoft Teams", "inbox"], ["Tools"], ["connections", "Connections", "cmd"], ["automations", "Automations", "clock"], ["secrets", "Secrets", "shield"], ["machines", "Machines", "panel"], ["Behavior"], ["memory", "Memory", "book"], ["clearances", "Clearances", "badge"], ["usage", "Usage limits", "clock"], ["prs", "Pull requests", "pr"], ["analytics", "Analytics", "list"]];
    const row = (icon, label, right, act) => `<button class="srow2" ${act ? `data-act="${act}"` : ""}>${ic(icon, 15)}<span>${label}</span><span class="grow"></span><span class="muted">${right}</span>${ic("chev", 12)}</button>`;
    const clear = [["Opens PRs, never merges", "default"], ["Asks before spending over $1 in one go", "default"]];
    if (S.clearanceGranted && t.id === "ada") clear.unshift(["May merge on green, except payments", "granted by Shubh · 20 Nov"]);
    const j = t.tpl ? jobOf(t.tpl) : null;
    const panes = {
      general: `${S.edit && S.edit.id === t.id ? (() => { const E = S.edit, pv = Object.assign({}, t, { tint: E.tint, col: E.col, accent: accentOf(E.tint, E.col) }); return `<div class="hero-card editing"><div class="alive">${body(pv, 120)}</div>
          <input class="hn-in edit" data-edit="name" value="${esc(E.name)}" aria-label="Name" placeholder="Name">
          <div class="elabel">Look</div><div class="cshapes ecs">${["m1", "m2", "m3", "m4", "m5", "m6"].map((m) => `<button class="${E.tint === m ? "on" : ""}" data-act="emon:${m}">${av(m, 44, "idle", E.col)}</button>`).join("")}</div>
          <div class="ccols ecols">${COLS.map(([k, hex]) => `<button class="${(E.col || MNATIVE[E.tint]) === k ? "on" : ""}" data-act="ecol:${k}" title="${k}" style="--dot:${hex}"></button>`).join("")}</div>
          <div class="eacts"><button class="btn" data-act="ecancel">Cancel</button><button class="btn primary" data-act="esave">Save</button></div></div>`; })() : `<div class="hero-card"><div class="alive">${body(t, 132)}</div><div class="hname"><button class="hn-btn" data-act="edit:${t.id}" title="Edit name and look">${esc(t.name)}</button><button class="ibtn hn-pen" data-act="edit:${t.id}" title="Edit name and look">${ic("pencil", 15)}</button></div><button class="rep" data-act="stab:analytics">${t.stats[1]} PRs merged ${ic("chev", 11)}</button></div>`}
        <div class="slist">${row("users", "Shared with", "1 person", "stab:sharing")}${row("slack", "Slack", t.id === "ada" ? "@ada" : t.leash && t.leash.slack ? "@" + esc(t.name) : "Set up", "stab:slack")}${row("inbox", "Microsoft Teams", "Set up", "stab:teams")}</div>
        <h4 class="sh">Instructions</h4><textarea class="instr" data-instr="${t.id}" placeholder="e.g. Keep pull requests small and explain why in the description">${esc((S.rules[t.id] || []).join("\n"))}</textarea>
        <div class="danger"><div><b>Archive</b><span>Stop ${esc(t.name)} from responding. You can unarchive it later.</span></div><button class="btn warn" data-act="toast:${esc(t.name)} archived">Archive</button></div>`,
      sharing: `<h4 class="sh">Who can use ${esc(t.name)}</h4><div class="slist"><div class="srow2">${ic("users", 15)}<span>Shubh</span><span class="grow"></span><span class="muted">Owner</span></div><div class="srow2">${ic("users", 15)}<span>Prasad</span><span class="grow"></span><span class="muted">Can message and answer asks</span></div></div>
        <h4 class="sh">What it can access</h4><div class="slist"><label class="srow2"><input type="checkbox" checked> <span>Open pull requests as me</span></label>${t.lead ? t.squad.map((id) => `<label class="srow2"><input type="checkbox" checked> ${face(TEAM[id], 18)}<span>Lead ${TEAM[id].name}</span></label>`).join("") : ""}<label class="srow2"><input type="checkbox"> <span>Message other pilots</span></label></div>`,
      slack: `<h4 class="sh">Set up</h4><div class="slist">${[["Add authorization", 1], ["Add to Slack", t.leash ? (t.leash.slack ? 1 : 0) : 1], ["Select channels", t.leash && t.leash.slack ? 1 : 0], ["Share with org members", 0]].map(([l, d], i) => `<div class="srow2"><span class="stepn${d ? " d" : ""}">${d ? "✓" : i + 1}</span><span>${l}</span></div>`).join("")}</div>
        <h4 class="sh">How it looks</h4><div class="mock"><div><b>Shubh</b> anything waiting on me?</div><div>${face(t, 18)} <b>${esc(t.name)}</b> One thing: PR #2449 is green and ready. Merge it?</div><div><b>Shubh</b> looks good, merge it</div><div>${face(t, 18)} <b>${esc(t.name)}</b> Merged.</div></div>`,
      teams: `<p class="muted">Message ${esc(t.name)} from Teams, and get its questions as Teams messages with buttons.</p><button class="btn primary" data-act="toast:Teams set up">Set up</button>`,
      connections: `<div class="slist">${[["GitHub", "Connected"], ["Linear", "Connected"], ["Sentry", "Add"], ["Slack", "Connected"]].map(([n, st]) => `<div class="srow2">${ic("cmd", 15)}<span>${n}</span><span class="grow"></span><span class="muted">${st}</span></div>`).join("")}</div><button class="btn" style="margin-top:12px">Browse connections</button>`,
      automations: `<div class="slist"><div class="srow2">${ic("clock", 15)}<span>${j ? j.routine : t.id === "juno" ? "Plan the week · Mondays 09:00" : t.id === "mae" ? "Read #support · 09:00 and 15:00" : "Check review comments · every 2 hours"}</span><span class="grow"></span><span class="muted">Managed</span></div>${t.id === "mo" && S.secretSaved ? `<div class="srow2">${ic("clock", 15)}<span>Re-run CI with cache when the key changes</span><span class="grow"></span><span class="muted">Created by Mo</span></div>` : ""}</div><button class="btn" style="margin-top:12px" data-act="toast:New automation">${ic("plus", 12)} Add automation</button>`,
      secrets: `<p class="muted">Keys only ${esc(t.name)} can use. It also inherits org secrets.</p><div class="slist">${t.id === "mo" && S.secretSaved ? `<div class="srow2">${ic("shield", 15)}<span class="mono">CI_CACHE_KEY</span><span class="grow"></span><span class="muted">saved just now</span></div>` : ""}<div class="srow2">${ic("shield", 15)}<span class="mono">GITHUB_TOKEN</span><span class="grow"></span><span class="muted">org</span></div></div>`,
      machines: `<div class="slist"><div class="srow2">${ic("panel", 15)}<span>Cloud · 4 CPU / 16 GB</span><span class="grow"></span><span class="muted">Default</span></div><div class="srow2">${ic("panel", 15)}<span>shubh-macbook</span><span class="grow"></span><span class="muted">Local</span></div></div>`,
      memory: `<p class="muted">What ${esc(t.name)} has learned as it works.</p><div class="slist">${[["Job", esc(t.job || "Not set yet"), "you own this"], ["Ground rules", (S.rules[t.id] || ["None yet"]).map(esc).join(" · "), "you own these"], ["Notebook", t.id === "ada" ? "Money is rounded per line in 3 places · staging needs DOGFOOD_PAT" : "Lessons from finished work", "written by " + esc(t.name)]].map(([n, d, w]) => `<div class="mfile">${ic("doc", 15)}<div><b>${n}</b><span>${d}</span><small>${w} · updated today</small></div></div>`).join("")}</div>`,
      clearances: `<p class="muted">What ${esc(t.name)} may do without asking. Earned from its track record, revocable any time.</p><div class="slist">${clear.map(([c, w]) => `<div class="srow2">${ic("shield", 15)}<span${w !== "default" ? ' class="edited"' : ""}>${c}</span><span class="grow"></span><span class="muted">${w}</span></div>`).join("")}</div>`,
      usage: `<div class="slist"><div class="srow2">${ring(t.budget[0], t.budget[1], 28)}<span>${t.leash && !t.leash.budget ? `$${t.budget[0].toFixed(2)} today · no daily limit` : `$${t.budget[0].toFixed(2)} of $${t.budget[1]} today`}</span><span class="grow"></span><span class="muted">resets at midnight</span></div></div><p class="muted">At 80% ${esc(t.name)} asks you in Needs you instead of stopping mid-task. Charged to Shubh.</p>`,
      prs: `<div class="slist"><label class="srow2"><input type="checkbox" checked> <span>Sign pull requests</span><span class="grow"></span><span class="muted">“${esc(t.name)} opened this PR for Supatest”</span></label><label class="srow2"><input type="checkbox" checked> <span>Open pull requests as me</span></label></div>`,
      analytics: `<div class="stats3"><div><b>${t.stats[1]}</b><small>PRs merged</small></div><div><b>$${(t.budget[0] * 6).toFixed(0)}</b><small>spent this week</small></div><div><b>${t.stats[2]}</b><small>“Needs you” resolved</small></div></div><div class="bars">${[2, 4, 3, 5, 6, 3, 7].map((v) => `<i style="height:${v * 9}px"></i>`).join("")}</div><div class="muted" style="font-size:12px">Merged PRs per day, last 7 days</div>`,
    };
    return `<div class="scrim" data-act="close"><div class="setmodal">
      <nav class="setnav">${nav.map((n) => n.length === 1 ? `<div class="setgrp">${n[0]}</div>` : `<button class="${tab === n[0] ? "on" : ""}" data-act="stab:${n[0]}">${ic(n[2], 15)} ${n[1]}</button>`).join("")}</nav>
      <div class="setbody"><div class="seth"><h2>${(nav.find((n) => n[0] === tab) || ["", "General"])[1]}</h2><button class="ibtn" data-act="close">${ic("x")}</button></div><div class="setin">${panes[tab]}</div></div>
    </div></div>`;
  }

  function inboxOverlay() {
    const list = openAsks();
    const top = (extra) => `<div class="ntop">${extra}<span class="grow"></span><button class="ibtn" data-act="close">${ic("x")}</button></div>`;
    if (!list.length) return `<div class="ncatch" data-act="close"></div><div class="ncard">${top(`${ic("inbox", 14)} Needs you`)}${emptyInbox(false)}</div>`;
    const i = Math.min(S.inboxIdx, list.length - 1);
    const a = list[i];
    const t = tm(a.tm);
    return `<div class="ncatch" data-act="close"></div><div class="ncard">
      <div class="ntop"><span class="stlabel needs"><i></i>Needs you</span> <span class="muted">${i + 1}/${list.length}</span><span class="grow"></span>
        <button class="ibtn" data-act="iprev" title="Previous (↑)"><span style="display:inline-flex;transform:rotate(180deg)">${ic("chevd", 14)}</span></button><button class="ibtn" data-act="inext" title="Next (↓)">${ic("chevd", 14)}</button>
        <div style="position:relative"><button class="ibtn" data-act="nmore">${ic("more", 14)}</button>${S.menu === "nmore" ? `<div class="menu" style="right:0;top:30px"><button data-act="close">Collapse inbox</button><button data-act="auto">${S.autoAdvance ? "✓ " : ""}Auto-advance</button></div>` : ""}</div>
        <button class="ibtn" data-act="close">${ic("x")}</button></div>
      <div class="nbody">
        <h3>${esc(a.title)}</h3><div class="nmeta">${a.age} ago · ${chip("tm", a.tm)} ${a.chips.map(([k, l]) => chip(k, l)).join(" ")}</div>
        <div class="ctx">${esc(a.ctx)}</div>
        ${a.prov ? `<div style="margin-bottom:10px"><span class="tag warn">${ic("shield", 11)} ${esc(a.prov)}</span></div>` : ""}
        <div class="rec-line">${ic("check", 14)}<div><b>${esc(t.name)} recommends:</b> ${esc(a.rec)}</div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-act="answer:${a.id}:rec">${esc(a.rec)}</button><button class="btn" data-act="answer:${a.id}:alt">${esc(a.alt)}</button></div>
      </div>
      <div class="nacts"><div style="position:relative"><button class="btn" data-act="snoozemenu">Dismiss ${ic("chevd", 11)}</button>${S.menu === "snooze" ? `<div class="menu" style="bottom:36px;left:0">${["In one hour", "Tomorrow at 9 AM", "Next Monday at 9 AM", "Choose date and time…", "Indefinitely"].map((x) => `<button data-act="snooze:${a.id}:${x}">Snooze: ${x}</button>`).join("")}<hr><button data-act="dismiss:${a.id}">Dismiss</button></div>` : ""}</div><span class="grow"></span><span class="muted" style="font-size:12px">or reply in the composer</span><button class="btn" data-act="answer:${a.id}:rec">Done</button></div>
    </div>`;
  }
  const composerMini = (a) => `<div class="composer"><div class="replying">${ic("repeat", 12)} Replying to <b>${esc(a.title)}</b></div><textarea rows="1" data-composer="ask-${a.id}" placeholder="Ask a question or give direction…"></textarea><div class="bar"><span class="grow"></span><button class="send" data-act="send:ask-${a.id}">${ic("up", 14, 2.2)}</button></div></div>`;

  function standupSheet() {
    const rows = [
      ["juno", "Planned week 47, handed 2 jobs to the squad", "Changelog draft, watch release branch", ""],
      ["ada", "Fixed EUR rounding, PR #2449 green", "Ship #2449, then AIE-2206", "Budget at 80%"],
      ["raj", "Flaky e2e fixed, 20/20 green", "Merge #2462", "Needs your OK"],
      ["mo", "Profiled CI: cold cache is +6m per job", "Re-enable cache", "Key expired"],
      ["mae", "Triaged 6 tickets, filed 2 bugs", "SSO hotfix?", "Decision"],
    ];
    return `<div class="scrim" data-act="close"><div class="modal" style="width:min(760px,94vw)">
      <div class="mh">${ic("clock", 15)}<h2>Standup · Monday</h2><span class="muted">since Friday 18:00</span><button class="ibtn" data-act="close">${ic("x")}</button></div>
      <div style="padding:16px 20px;overflow:auto">
        <div style="display:flex;gap:24px;margin-bottom:14px"><div class="stat"><b>7</b><small>done</small></div><div class="stat"><b style="color:var(--danger)">1</b><small>stuck</small></div><div class="stat"><b style="color:var(--warning)">${openAsks().length}</b><small>need you</small></div><div class="stat"><b>$14.20</b><small>spent · 5 pilots</small></div></div>
        <div style="display:grid;grid-template-columns:150px 1fr 1fr 130px;gap:10px;font-size:12px;color:var(--muted-foreground);padding:0 8px 6px"><span>Pilot</span><span>Since Friday</span><span>Today</span><span>Blocker</span></div>
        ${rows.map(([id, y, td, b]) => { const t = TEAM[id]; return `<div style="display:grid;grid-template-columns:150px 1fr 1fr 130px;gap:10px;align-items:center;padding:8px;border-radius:10px;cursor:pointer" class="standup-row" data-go="tm:${id}" data-act="close"><span style="display:flex;gap:8px;align-items:center">${face(t, 26)}<b>${t.name}</b></span><span>${y}</span><span>${td}</span><span>${b ? `<span class="tag ${b.includes("Key") ? "bad" : "warn"}">${b}</span>` : `<span class="muted">—</span>`}</span></div>`; }).join("")}
      </div>
      <div class="mf"><span class="muted" style="flex:1;font-size:12px">Juno writes this as your Lead. Quiet updates go here instead of pinging you.</span><button class="btn" data-act="close">Later</button><button class="btn primary" data-act="inbox">Triage ${openAsks().length} now</button></div>
    </div></div>`;
  }

  const TEMPLATES = [
    { k: "pe", t: "Product Engineer", d: "Takes a ticket to a tested PR, with proof", kit: "engineer", tint: "m1" },
    { k: "qa", t: "QA Tester", d: "Tests every PR in a browser, posts the video", kit: "qa", tint: "m2" },
    { k: "rel", t: "Release Writer", d: "Release notes every Thursday from merged PRs", kit: "pm", tint: "m6" },
    { k: "ci", t: "CI Keeper", d: "Weekly: one fix for the slowest job, before/after", kit: "infra", tint: "m5" },
    { k: "sup", t: "Support Triage", d: "Reads #support twice a day, files bugs with steps", kit: "support", tint: "m3" },
    { k: "lead", t: "Lead", d: "Plans the week and hands work to a squad", kit: "lead", tint: "m4" },
  ];
  // Ready-made jobs, set up by the Alan team. Each one is a complete pilot: job, routine, proof, rules, first task.
  const JOBLIB = [
    { k: "pe", t: "Product Engineer", tag: "Takes a ticket to a tested PR", mon: "m1", col: "green", job: "Take a ticket all the way to a tested pull request and follow it through review.", when: "Whenever you hand it a ticket", proof: "Screenshots and checks on every PR", routine: "Reply to review comments every 2 hours", rules: ["Small PRs, one change each"], first: "Pick up the top ticket in your backlog" },
    { k: "rev", t: "PR Reviewer", tag: "Reviews every PR within 15 min", mon: "m2", col: "teal", job: "Review every pull request for bugs, risky changes and missing tests, and leave clear comments.", when: "On every new pull request", proof: "Inline comments with the line and the reason", routine: "Check for new pull requests every 15 minutes", rules: ["Comment, never approve or merge"], first: "Review the 3 oldest open pull requests" },
    { k: "qa", t: "QA Tester", tag: "Tests PRs in a real browser", mon: "m2", col: "blue", job: "Test each pull request in a real browser and post what passed and what failed, with a video.", when: "On every pull request that touches the UI", proof: "A video and a pass/fail list on the PR", routine: "Test new UI pull requests as they open", rules: ["Test on staging, never production"], first: "Test the open pull requests that change the UI" },
    { k: "bug", t: "Bug Fixer", tag: "Turns bug reports into fixes", mon: "m5", col: "red", job: "Pick up bugs from Linear and Sentry, reproduce them and ship small tested fixes.", when: "When a bug is filed or Sentry spikes", proof: "Repro steps, a failing test, then the fix", routine: "Check new Sentry errors every hour", rules: ["Reproduce before fixing"], first: "Fix the most frequent Sentry error this week" },
    { k: "ci", t: "CI Keeper", tag: "Keeps CI fast and green", mon: "m5", col: "orange", job: "Keep CI fast and green: fix flaky tests and speed up the slowest jobs.", when: "Weekly, and when CI goes red", proof: "Before/after timings on every fix", routine: "Every Monday: one fix for the slowest job", rules: ["Never skip or delete a test to go green"], first: "Find the flakiest test from the last 50 runs" },
    { k: "rel", t: "Release Writer", tag: "Release notes from what merged", mon: "m6", col: "amber", job: "Write release notes from what actually merged, linking every pull request.", when: "Every release, draft on Thursday", proof: "Every line links its PR", routine: "Thursdays 10:00: draft the release notes", rules: ["No internal ticket IDs in customer copy"], first: "Draft notes for everything merged since the last tag" },
    { k: "docs", t: "Docs Keeper", tag: "Keeps docs in step with main", mon: "m6", col: "brown", job: "Keep the docs and READMEs in step with main, and fix pages that drift.", when: "When code that docs describe changes", proof: "A diff of the doc next to the code change", routine: "Check merged PRs for doc drift daily", rules: ["Ask before rewriting a whole page"], first: "Find the 5 most out-of-date doc pages" },
    { k: "sup", t: "Support Triage", tag: "Turns #support into clean bugs", mon: "m3", col: "purple", job: "Read #support, reproduce issues and file them as bugs with steps and screenshots.", when: "Twice a day, and on new messages", proof: "Steps to reproduce and a screenshot per bug", routine: "09:00 and 15:00: read #support", rules: ["Never reply to customers directly"], first: "Triage today's #support messages" },
    { k: "lead", t: "Lead", tag: "Plans the week, runs a squad", mon: "m4", col: "orange", job: "Plan the week, hand work to other pilots and keep it moving until it ships.", when: "Mondays, and whenever work gets stuck", proof: "A standup every morning", routine: "Mondays 09:00: plan the week", rules: ["Approvals always come from you, never relayed"], first: "Draft this week's plan from the backlog" },
  ];
  const jobOf = (k) => JOBLIB.find((j) => j.k === k);

  function hireSheet() {
    const promote = S.overlay === "promote";
    const d = S.draft;
    const j = jobOf(d.tpl);
    const shapes = ["m1", "m2", "m3", "m4", "m5", "m6"];
    const card = (x) => `<button class="jcard${d.tpl === x.k ? " on" : ""}" data-act="job:${x.k}">${av(x.mon, 22, "idle", x.col)}<span><b>${x.t}</b><small>${x.tag}</small></span></button>`;
    const spec = j
      ? `<dl class="cspec"><dt>Does</dt><dd>${j.job}</dd><dt>When</dt><dd>${j.when}</dd><dt>Proof</dt><dd>${j.proof}</dd><dt>Rules</dt><dd>Opens PRs, never merges · ${j.rules[0]}</dd></dl>`
      : `<div class="cblank">${hintHtml(d)}</div>`;
    return `<div class="scrim" data-act="close"><div class="modal create cwide">
      <div class="mh"><h2>${promote ? "Make this a pilot" : "New pilot"}</h2><span class="muted" style="font-size:12px">${promote ? "Keeps this session's history and rules" : "Name it and pick a look, or start from a job below"}</span><span class="grow" style="flex:1"></span><button class="ibtn" data-act="close">${ic("x")}</button></div>
      <div class="cgrid">
        <div class="cleft">
          <div class="cprev alive">${body({ tint: d.tint, col: d.col, name: d.name }, 138)}</div>
          <div class="cwho"><b>${esc(d.name || "Your pilot")}</b><span>${j ? (d.name === j.t ? "" : j.t + " · ") : guessJob(d.name) ? guessJob(d.name).role + " · " : ""}reports to you</span></div>
          <div id="cspec">${spec}</div>
        </div>
        <div class="cright">
          <label class="clabel">Name</label>
          <input class="cname" data-draft="name" placeholder="Name your pilot" value="${esc(d.name)}" autofocus autocomplete="off">
          <div class="chint" id="chint">${j ? `Named after the job. Call it anything, ${esc(j.t.split(" ")[0])} still knows what to do.` : promote ? "" : ""}</div>
          <label class="clabel">Look</label>
          <div class="cshapes">${shapes.map((m) => `<button class="${d.tint === m ? "on" : ""}" data-act="mon:${m}">${av(m, 60, "idle", d.col)}</button>`).join("")}</div>
          <div class="ccols">${COLS.map(([k, hex]) => `<button class="${(d.col || MNATIVE[d.tint]) === k ? "on" : ""}" data-act="col:${k}" title="${k}" style="--dot:${hex}"></button>`).join("")}</div>
          <label class="clabel">Instructions <span class="muted" style="font-weight:400">· optional</span></label>
          <textarea class="cbrief" data-draft="brief" rows="4" placeholder="${j ? esc(j.job) : "What should it do? e.g. Review every PR in alan, flag missing tests, never merge."}">${esc(d.brief || "")}</textarea>
        </div>
      </div>
      ${promote ? "" : `<div class="jwrap"><div class="jlabel">Or start from a ready-made job</div><div class="jstrip"><button class="jcard blank${!d.tpl ? " on" : ""}" data-act="job:"><span class="plus">${ic("plus", 16)}</span><span><b>Blank</b></span></button>${JOBLIB.map(card).join("")}</div></div>`}
      <div class="mf"><span class="muted" style="flex:1;font-size:12px">${ic("shield", 11)} Opens PRs, never merges · $5/day · asks before spending</span><span class="kbd muted">⌘↵</span><button class="btn" data-act="close">Cancel</button><button class="btn primary" data-act="create" ${d.name.trim() ? "" : "disabled"} id="createBtn">${j ? `Hire ${esc(d.name || j.t)}` : "Create"}</button></div>
    </div></div>`;
  }
  function hintHtml(d) {
    const g = guessJob(d.name);
    if (d.tpl) return "";
    if (!d.name.trim()) return "Name it after a person or after the job. You can tell it what to do in the first chat.";
    if (g) return `Sounds like a <b>${g.role}</b>. ${esc(d.name)} will check that with you in the first chat.`;
    return `${esc(d.name)} will ask what to work on in the first chat.`;
  }
  function issuing() {
    const d = S.draft;
    return `<div class="scrim"><div style="display:flex;flex-direction:column;align-items:center;gap:14px;color:#fff">
      <div id="issue-stage" style="width:220px;height:220px;display:grid;place-items:center;background:var(--background);border-radius:28px;box-shadow:var(--shadow-xl)">
        <span class="dotmark run" style="transform:scale(5);color:var(--foreground)">${"<i></i>".repeat(9)}</span>
      </div>
      <div id="issue-cap" style="font:600 15px var(--font-sans)">Issuing ${esc(d.name)}'s badge…</div></div></div>`;
  }
  function palette() {
    const q = (S.pq || "").toLowerCase();
    const tms = [...Object.values(TEAM), ...(S.nova ? [S.nova] : [])].filter((t) => !q || t.name.toLowerCase().includes(q));
    const ss = SESSIONS.filter((s) => !q || s.title.toLowerCase().includes(q)).slice(0, 6);
    return `<div class="scrim" data-act="close" style="place-items:start center;padding-top:12vh"><div class="modal" style="width:min(620px,94vw)">
      <div style="display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--border)">${ic("search", 15)}<input class="input" style="border:0;padding:4px;font-size:15px" placeholder="Pilots, sessions, actions…" data-pq value="${esc(S.pq || "")}" autofocus></div>
      <div style="padding:8px;overflow:auto;max-height:60vh">
        <div class="sec-h" style="padding:6px 8px">Pilots</div>${tms.map((t) => `<button class="nav-row" style="height:36px;color:var(--foreground)" data-go="tm:${t.id}" data-act="close">${face(t, 22)}<span class="grow"><b style="font-weight:500">${t.name}</b> <span class="muted">· ${t.role}</span></span><span class="muted" style="font-size:12px">${esc(statusLine(t).txt).slice(0, 34)}</span></button>`).join("")}
        <div class="sec-h" style="padding:10px 8px 6px">Sessions</div>${ss.map((s) => `<button class="nav-row" style="height:32px;color:var(--foreground)" data-go="session:${s.id}" data-act="close">${sessMark(s)}<span class="grow">${esc(s.title)}</span><span class="muted" style="font-size:12px">${s.owner ? tm(s.owner).name : "You"}</span></button>`).join("")}
        <div class="sec-h" style="padding:10px 8px 6px">Actions</div>
        <button class="nav-row" data-act="handto:s-dep">${ic("arrow")}<span class="grow">Hand “Why did last night's deploy fail?” to…</span></button>
        <button class="nav-row" data-act="newtm">${ic("plus")}<span class="grow">Hire a pilot</span></button>
        <button class="nav-row" data-act="inbox">${ic("inbox")}<span class="grow">Open Needs you</span></button>
      </div></div></div>`;
  }
  function handTo() {
    const s = SESSIONS.find((x) => x.id === S.handSess);
    return `<div class="scrim" data-act="close"><div class="modal" style="width:min(520px,94vw)">
      <div class="mh">${ic("arrow", 15)}<h2>Hand to a pilot</h2><button class="ibtn" data-act="close">${ic("x")}</button></div>
      <div style="padding:14px 18px"><div class="muted" style="margin-bottom:10px">“${esc(s.title)}” moves under their name. You can still talk to the session directly.</div>
      ${Object.values(TEAM).map((t) => `<button class="nav-row" style="height:44px;color:var(--foreground)" data-act="handpick:${t.id}">${face(t, 28)}<span class="grow"><b style="font-weight:500">${t.name}</b> <span class="muted">· ${t.role}</span><br><span class="muted" style="font-size:11.5px">${esc(statusLine(t).txt)}</span></span>${t.id === "ada" ? `<span class="tag ok">Best fit</span>` : ""}</button>`).join("")}</div>
    </div></div>`;
  }

  // ---------------------------------------------------------------- tour (signature moments)
  const TOUR = [
    ["Standup on open", "Monday digest from your Lead", () => { go("home"); S.overlay = "standup"; }, "Devin's standup idea, written by a Lead, so quiet updates stop pinging you."],
    ["Tryout → hire", "Make a plain session a pilot", () => go("session", "s-rel"), "Capy's “promote any thread”, caught at the moment you're happiest with the work."],
    ["First day", "Nova introduces itself, proposes its job", () => { if (!S.nova) makeNova(); go("tm", "nova"); }, "Devin's 3-line intro + chips; the Job card makes the brief human-owned."],
    ["Needs-you triage", "Answer, snooze, auto-advance", () => { S.overlay = "inbox"; S.inboxIdx = 0; }, "Devin's attention contract: if it's not here, you don't need to worry."],
    ["Report with proof", "Headline, proof strip, 5 fields", () => { go("tm", "ada"); S.reportOpen = true; }, "Devin's inline proof on top of Capy's Outcome / Deliverable / Needs / Cost / Lesson."],
    ["Lead hands off", "Juno → Raj handoff card", () => go("tm", "juno"), "Assignment, not chat: the card moves the Task assignee; bot chatter collapses."],
    ["“I need that from you directly”", "Relayed approval refused", () => go("tm", "raj"), "Devin's trust boundary, made visible with a provenance tag."],
    ["Correction → ground rule", "One tap, inherited by sessions", () => { go("tm", "ada"); S.reportOpen = false; }, "Capy's CREW.md, but owned by you and created from normal conversation."],
    ["Clearance earned", "Track record → merge on green", () => go("tm", "ada"), "Autonomy is earned and written on the badge, dated and revocable."],
    ["Switch both ways", "Hand to · Talk to session directly", () => go("session", "s-eur"), "Pilots and sessions side by side; one renderer, a different breadcrumb root."],
    ["Budget at 80%", "Ask instead of stopping", () => { S.overlay = "inbox"; S.inboxIdx = Math.max(0, openAsks().findIndex((a) => a.id === "a2")); }, "No taxi meter on the face: a ring on the badge and a question at 80%."],
    ["Employee badge", "Profile, clearances, off-boarding", () => go("profile", "ada"), "The badge holds identity, job, trust, budget and reputation in one place."],
  ];
  function tour() {
    if (!S.tour) return "";
    return `<div class="tour${S.tourMin ? " min" : ""}"><div class="th">${ic("compass", 14)} Tour: 12 moments<span class="grow"></span><button class="ibtn" data-act="tourmin">${ic(S.tourMin ? "chevd" : "x", 13)}</button></div>
      <ol>${TOUR.map(([t, s, , why], i) => `<li data-act="tourgo:${i}" class="${S.tourAt === i ? "on" : ""}"><div><b>${t}</b><small>${s}</small>${S.tourAt === i ? `<div class="why">${why}</div>` : ""}</div></li>`).join("")}</ol></div>`;
  }

  // ---------------------------------------------------------------- actions
  function go(route, param = null) {
    if (route === "profile") { S.setTm = param; S.setTab = { job: "memory", rules: "memory", notebook: "memory", routines: "automations", squad: "sharing", budget: "usage", channels: "slack", advanced: "general" }[S.ptab] || "general"; S.overlay = "settings"; route = "tm"; }
    S.route = route; S.param = param; S.menu = null;
    S.last = S.last || {}; S.last[spaceOf(route, param)] = [route, param];
    if (route === "profile") S.ptab = S.ptab && route === "profile" ? S.ptab : "job";
    if (!S.tabs.some((t) => t.r === route && t.p === param)) { S.tabs.push({ r: route, p: param }); if (S.tabs.length > 6) S.tabs.splice(1, 1); }
    if (route === "tm" && TEAM[param] && (TEAM[param].lead || SESSIONS.some((s) => s.owner === param))) S.expanded[param] = true;
  }
  function makeNova() {
    const d = S.draft || { name: "Nova", role: "Release Writer", tint: "m6", kit: "pm" };
    const accent = MACC[d.tint];
    S.nova = { id: "nova", name: d.name || "Nova", role: d.role, tint: d.tint, accent, kit: d.kit, status: "hello", preview: "First day: proposed a job for you to check", joined: "20 Nov", stats: [1, 0, 0], budget: [0.2, 5], job: d.goal || "Release notes for every release: a draft every Thursday by 10, built from merged PRs." };
    S.rules.nova = ["Group by Features / Fixes / Under the hood.", "No internal ticket IDs."];
    const rel = SESSIONS.find((s) => s.id === "s-rel");
    if (rel && S.overlay !== "newtm-issued") rel.owner = S.draftPromote === false ? null : "nova";
  }
  function answer(id, which) {
    const a = ASKS.find((x) => x.id === id);
    if (!a) return;
    a.done = true;
    a.answer = which === "rec" ? a.rec : a.alt;
    S.resolvedToday++;
    const t = tm(a.tm);
    t.status = "working";
    t.preview = { a1: "Merging #2462, watching the deploy", a2: "Finishing #2449, then pausing", a3: "CI warm again: jobs back to 4m", a4: "Started SSO hotfix session" }[id];
    if (id === "a1") S.handoffState = 3;
    const said = { a1: "Merging now. I'll report when it's deployed.", a2: "Got it. Finishing #2449, the rest waits for tomorrow.", a3: "Thanks! Re-running CI with the cache.", a4: "On it. Hotfix session started, Ada will review." }[id] || "On it.";
    const what = { a1: "Merging #2462", a2: "Finishing EUR rounding in checkout", a3: "Re-running CI with cache", a4: "SSO hotfix: invalid tenant" }[id];
    S.justDone = { tm: t.id, id };
    if (what && !SESSIONS.some((x) => x.id === "s-ans-" + id)) SESSIONS.unshift({ id: "s-ans-" + id, title: what, owner: t.id, status: "run", age: "now" });
    t.replying = true;
    setTimeout(() => { t.replying = false; pushMsg(t.id, tmMsg(t, `<p>${esc(which === "rec" ? said : "OK, going with that. " + said.split(". ").slice(-1)[0])}</p>${what ? `<div class="event">${dotmark("run")} Started a session · ${esc(what)}</div>` : ""}`, { time: "now" })); render(); const th = document.getElementById("thread"); if (th) th.scrollTop = th.scrollHeight; }, 900);
    S.resolved = S.resolved || []; S.resolved.unshift(a.title);
    if (S.overlay === "inbox" && !S.autoAdvance) S.overlay = null;
    S.inboxIdx = 0;
    if (S.overlay === "inbox" && openAsks()[0]) go("tm", openAsks()[0].tm);
  }

  const ACT = {
    askdel: (id) => { S.menu = null; S.delId = id; S.overlay = "delpilot"; },
    delpilot: (id) => {
      const pin = PINS.indexOf(id);
      S.deleted = [...(S.deleted || []), id]; if (pin >= 0) PINS.splice(pin, 1);
      if (S.fresh) S.hired = S.hired.filter((x) => x !== id);
      S.tabs = S.tabs.filter((t) => !((t.r === "tm" || t.r === "profile") && t.p === id));
      if ((S.route === "tm" || S.route === "profile") && S.param === id) { const n = pilotIds()[0]; if (n) { S.route = "tm"; S.param = n; } else { S.route = "home"; S.param = null; } }
      S.overlay = null; S.undoDel = { id, pin, fresh: S.fresh };
      toast(`${tm(id).name} deleted`, "undodel");
    },
    undodel: () => { const u = S.undoDel; if (!u) return; S.deleted = (S.deleted || []).filter((x) => x !== u.id); if (u.pin >= 0 && PINS.length < 3) PINS.splice(u.pin, 0, u.id); if (u.fresh) S.hired.push(u.id); S.undoDel = null; go("tm", u.id); },
    mp: (k) => { S.mpOpen = S.mpOpen === k ? null : k; },
    setmodel: (...n) => { if (n.join(":") !== "Auto") S.model = n.join(":"); S.mpOpen = null; },
    edit: (id) => { const t = tm(id); S.edit = { id, name: t.name, tint: t.tint, col: t.col }; },
    emon: (m) => { S.edit.tint = m; S.edit.col = null; },
    ecol: (k) => { S.edit.col = k; },
    ecancel: () => { S.edit = null; },
    esave: () => { const E = S.edit, t = tm(E.id); const nm = (E.name || "").trim() || t.name; t.name = nm; t.tint = E.tint; t.col = E.col; t.accent = accentOf(E.tint, E.col); S.edit = null; toast(`Saved · ${nm}`); },
    pause: (id) => {
      const t = tm(id); if (!t || t.status === "paused") return; S.menu = null;
      t.prevStatus = t.status; t.prevPreview = t.preview; t.status = "paused"; t.preview = "Paused by you";
      const run = SESSIONS.filter((x) => x.owner === id && x.status === "run"); run.forEach((x) => { x.status = "paused"; x.wasRun = true; });
      t.moodFx = "doze"; setTimeout(() => { t.moodFx = null; render(); }, 900);
      S.threads[id] = (S.threads[id] || []).filter((h) => !h.includes("sleepev"));
      pushMsg(id, `<div class="event pausedev sleepev">${ic("pause", 13)} <span>Paused by you${run.length ? ` · ${run.length} session${run.length > 1 ? "s" : ""} on hold` : ""}. Nothing runs until you resume.</span></div>`);
      if (S.route !== "tm" || S.param !== id) toast(`${t.name} paused`, `unpause:${id}`, "Resume");
    },
    unpause: (id) => {
      const t = tm(id); if (!t || t.status !== "paused") return; S.menu = null;
      t.status = t.prevStatus || "idle"; t.preview = t.prevPreview || t.preview;
      const held = SESSIONS.filter((x) => x.owner === id && x.wasRun); held.forEach((x) => { x.status = "run"; x.wasRun = false; });
      t.moodFx = "wake"; setTimeout(() => { t.moodFx = null; render(); }, 1000);
      S.threads[id] = (S.threads[id] || []).filter((h) => !h.includes("sleepev"));
      pushMsg(id, `<div class="event sleepev">${ic("play", 13)} <span>${esc(t.name)} woke up${held.length ? ` · picking ${held.length > 1 ? `${held.length} sessions` : "its session"} back up` : ""}</span></div>`);
    },
    sscope: (k) => { S.sscope = k; },
    sec: (k) => { S.secShut = S.secShut || {}; S.secShut[k] = !S.secShut[k]; },
    pin: (id) => { S.menu = null; if (PINS.includes(id)) return; if (PINS.length >= 3) { const out = PINS.pop(); PINS.push(id); toast(`${tm(id).name} pinned · ${tm(out).name} moved to the list`, `swappin:${id}:${out}`); return; } PINS.push(id); toast(`${tm(id).name} pinned`); },
    swappin: (a, b) => { const i = PINS.indexOf(a); if (i >= 0) PINS[i] = b; },
    unpin: (id) => { S.menu = null; const i = PINS.indexOf(id); if (i >= 0) PINS.splice(i, 1); },
    inbox: (arg) => { S.menu = null; S.justDone = null; S.overlay = null; const l = openAsks(); const x = (arg && l.find((q) => q.id === arg)) || l[0]; if (!x) { toast("Nothing waiting on you"); return; } go("tm", x.tm); S.flash = x.id; },
    nmore: () => { S.menu = S.menu === "nmore" ? null : "nmore"; },
    close: () => { S.overlay = null; S.menu = null; S.edit = null; },
    standup: () => { S.overlay = "standup"; },
    palette: () => { S.overlay = "palette"; S.pq = ""; },
    theme: () => { S.theme = S.theme === "dark" ? "light" : "dark"; localStorage.setItem("at-theme", S.theme); },
    style: (s) => { S.style = s; localStorage.setItem("at-style", s); },
    tour: () => { S.tour = !S.tour; S.tourMin = false; if (S.tour && S.fresh) { S.fresh = false; toast("Showing the demo team for the tour"); } },
    tourmin: () => { if (S.tourMin) S.tourMin = false; else S.tour = false; },
    tourgo: (i) => { S.overlay = null; S.tourAt = +i; TOUR[+i][2](); },
    closetab: (i) => { const t = S.tabs[+i]; S.tabs.splice(+i, 1); if (t.r === S.route && t.p === S.param) { const n = S.tabs[S.tabs.length - 1]; S.route = n.r; S.param = n.p; } },
    homemode: (m) => { S.homeMode = m; },
    newtm: () => { S.draft = { name: "", tint: ["m1", "m2", "m3", "m4", "m5", "m6"][Math.floor(Math.random() * 6)], col: null, tpl: null }; S.overlay = "newtm"; S.draftPromote = false; S.menu = null; },
    job: (k) => { const d = S.draft; const prev = jobOf(d.tpl); const j = jobOf(k); const autoName = !d.name.trim() || (prev && d.name === prev.t); d.tpl = j ? k : null; if (j) { d.tint = j.mon; d.col = j.col; if (autoName) d.name = j.t; } else if (prev && d.name === prev.t) d.name = ""; },
    promote: () => { S.draft = { name: "Nova", role: "Release Writer", tint: "m6", col: null, kit: "pm", goal: "" }; S.overlay = "promote"; S.draftPromote = true; S.menu = null; },
    mon: (m) => { S.draft.tint = m; },
    col: (k) => { S.draft.col = k; },
    create: () => {
      const d = S.draft;
      if (!d.name.trim()) return "norender";
      if (S.overlay === "promote") { makeNova(); S.overlay = null; go("tm", "nova"); toast(`${d.name} is a pilot now.`); return; }
      const j = jobOf(d.tpl);
      const g = j ? null : guessJob(d.name);
      let id = d.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "pilot";
      while (TEAM[id] || id === "nova") id += "-2";
      TEAM[id] = j ? { id, name: d.name.trim(), role: j.t, tint: d.tint, col: d.col, accent: accentOf(d.tint, d.col), kit: "badge", status: "hello", preview: `Ready: ${j.first.toLowerCase()}`, joined: "21 Nov", stats: [0, 0, 0], budget: [0, 5], job: j.job, onboard: "intro", tpl: j.k, fresh: true } : { id, name: d.name.trim(), role: g ? g.role : "New pilot", tint: d.tint, col: d.col, accent: accentOf(d.tint, d.col), kit: "badge", status: "hello", preview: g ? `Checking: am I your ${g.role}?` : "Waiting to hear what its job is", joined: "21 Nov", stats: [0, 0, 0], budget: [0, 5], job: "", onboard: g ? "confirm" : "ask", guess: g, fresh: true };
      if (j) S.rules[id] = [j.rules[0]];
      ORDER.push(id);
      if (S.fresh && !S.hired.includes(id)) S.hired.push(id);
      S.overlay = null;
      go("tm", id);
    },
    onb: (id, k) => {
      const t = TEAM[id];
      if (k === "start") { const j = jobOf(t.tpl); t.onboard = "running"; t.status = "working"; t.preview = j.first; SESSIONS.unshift({ id: "s-" + id, title: j.first, owner: id, status: "run", age: "now" }); S.expanded[id] = true; return; }
      if (k === "tweak") { t.onboard = "tweak"; return; }
      if (k === "yes") setJob(t, t.guess.desc, "Yes, that's it");
      else if (k === "edit") { t.onboard = "ask"; t.reask = true; }
      else if (k === "ok") { t.onboard = "ready"; t.status = "idle"; t.preview = "Ready for a first task"; }
      else setJob(t, k, k);
    },
    panel: () => {
      S.panel = !S.panel; localStorage.setItem("at-panel", S.panel ? "1" : "0");
      const rp = document.querySelector(".rpanel"); if (rp) rp.classList.toggle("shut", !S.panel);
      const b = document.querySelector('[data-act="panel"]'); if (b) b.classList.toggle("on", S.panel);
      return "norender";
    },
    space: (sp) => { let l = (S.last || {})[sp]; if (l && spaceOf(l[0], l[1]) !== sp) l = null; if (l && !(l[0] === S.route && l[1] === S.param)) go(l[0], l[1]); else if (!l) go(sp === "pilots" ? "team" : "home"); },
    railmenu: () => { S.menu = S.menu === "rail" ? null : "rail"; },
    moretoggle: () => { S.moreOpen = !S.moreOpen; },
    settings: (id) => { S.setTm = id; S.setTab = "general"; S.overlay = "settings"; S.menu = null; },
    stab: (k) => { S.setTab = k; },
    reply: (key, enc) => { S.quote = S.quote || {}; S.quote[key] = decodeURIComponent(enc); setTimeout(() => { const ta = document.querySelector(`[data-composer="${key}"]`); if (ta) ta.focus(); }, 0); },
    unquote: (key) => { if (S.quote) delete S.quote[key]; },
    copy: () => { toast("Copied"); return "norender"; },
    resolvedtoggle: () => { S.resolvedOpen = !S.resolvedOpen; },
    savesecret: () => { S.secretSaved = true; answer("a3", "rec"); const a = ASKS.find((x) => x.id === "a3"); a.answer = "Saved CI_CACHE_KEY for Mo"; },
    secscope: (k) => { S.secScope = k; },
    report: () => { S.reportOpen = !S.reportOpen; },
    rule: () => { S.ruleAdded = true; S.rules.ada.push("Don't touch migrations. Ask Prasad."); toast("Added to Ada's ground rules", "unrule"); },
    unrule: () => { S.ruleAdded = false; S.rules.ada = S.rules.ada.filter((r) => !r.startsWith("Don't touch migrations")); },
    clear: () => { S.clearanceGranted = true; toast("Clearance written on Ada's badge · revocable", "unclear"); },
    unclear: () => { S.clearanceGranted = false; },
    answer: (id, w) => answer(id, w),
    snoozemenu: () => { S.menu = S.menu === "snooze" ? null : "snooze"; },
    snooze: (id, when) => { const a = ASKS.find((x) => x.id === id); a.snoozed = true; S.menu = null; toast(`Snoozed until ${when || "tomorrow 9:00"}${a.chips.some((c) => c[0] === "task") ? " · the linked task shows it too" : ""}`); },
    dismiss: (id) => { const a = ASKS.find((x) => x.id === id); a.done = true; a.answer = "Dismissed"; S.menu = null; toast(`Dismissed. ${tm(a.tm).name} will find another way.`); },
    auto: () => { S.autoAdvance = !S.autoAdvance; },
    inext: () => { S.inboxIdx = (S.inboxIdx + 1) % Math.max(openAsks().length, 1); const a = openAsks()[S.inboxIdx]; if (a) go("tm", a.tm); },
    iprev: () => { const n = Math.max(openAsks().length, 1); S.inboxIdx = (S.inboxIdx - 1 + n) % n; const a = openAsks()[S.inboxIdx]; if (a) go("tm", a.tm); },
    handoff: () => { S.handoffState = Math.min(3, S.handoffState + 1); },
    toggle: (id) => { const el = document.querySelector(`[data-act="toggle:${id}"]`); if (el) el.classList.toggle("open"); return "norender"; },
    toast: (...m) => { toast(m.join(":")); return "norender"; },
    ptab: (k) => { S.ptab = k; },
    sf: (k) => { S.sessFilter = k; },
    handto: (id) => { S.handSess = id; S.overlay = "handto"; S.menu = null; },
    handpick: (tid) => { const s = SESSIONS.find((x) => x.id === S.handSess); s.owner = tid; S.overlay = null; S.expanded[tid] = true; toast(`Handed to ${tm(tid).name}. It's in their sessions now; you can still talk to it directly.`); go("session", s.id); },
    menu: (kind, id) => { S.menu = S.menu === kind + id ? null : kind + id; S.menuAt = { kind, id }; },
    stopall: (id) => { S.stopped = true; TEAM.ada.status = "paused"; toast("Stopped 2 sessions. Nothing merged, nothing lost."); go("tm", "ada"); },
    resume: () => { S.stopped = false; TEAM.ada.status = "working"; },
    newsess: () => { const id = "s-new" + Date.now(); SESSIONS.unshift({ id, title: "New session", owner: null, status: "idle", age: "now" }); go("session", id); },
    nova: (k) => { pushMsg("nova", userMsg(k === "work" ? "Put me to work" : "Show me what you can do", S.nova)); setTimeout(() => { pushMsg("nova", tmMsg(S.nova, k === "work" ? `<p>On it. v0.3.125 has 9 merged PRs so far. I'll draft by Thursday 10:00 and ping you only if a PR has no description.</p>` : `<p>Three things: release notes from merged PRs, a “what changed for customers” version for support, and a weekly digest of risky PRs. Want any of the last two?</p>`, { time: "now" })); render(); }, 600); },
  };

  function setJob(t, desc, said) {
    const clean = desc.replace(/^(you('| a)re|you will|i want you to|your job is to)\s+/i, "").replace(/\.$/, "");
    t.job = clean.charAt(0).toUpperCase() + clean.slice(1) + ".";
    t.said = said;
    t.onboard = "set";
    t.typing = true;
    if (!t.guess || said !== "Yes, that's it") { const g = guessJob(desc); t.role = g ? g.role : t.role === "New pilot" ? "Pilot" : t.role; }
    t.preview = "Proposed its job, check it";
    setTimeout(() => { t.typing = false; render(); }, 650);
  }
  function pushMsg(key, html) { (S.threads[key] = S.threads[key] || []).push(html); }

  function send(key) {
    const ta = document.querySelector(`[data-composer="${key}"]`);
    const text = ta && ta.value.trim();
    if (!text) return;
    S.stickBottom = true; ta.value = ""; ta.closest(".composer")?.querySelector(".send")?.classList.remove("ready");
    if (key === "home") {
      const m = text.match(/^@(\w+)/);
      const target = m && Object.values(TEAM).concat(S.nova ? [S.nova] : []).find((t) => t.name.toLowerCase() === m[1].toLowerCase());
      if (target) {
        go("tm", target.id); pushMsg(target.id, userMsg(esc(text.replace(/^@\w+\s*/, "")), target));
        setTimeout(() => { pushMsg(target.id, tmMsg(target, `<p>On it. I'll start a session and come back with proof.</p><div class="event">${dotmark("run")} Started a session · ${esc(text.replace(/^@\w+\s*/, "").slice(0, 40))}…</div>`, { time: "now" })); target.status = "working"; render(); }, 700);
      } else {
        const id = "s-" + Date.now();
        SESSIONS.unshift({ id, title: text.slice(0, 48), owner: null, status: "run", age: "now" });
        go("session", id);
      }
      render(); return;
    }
    if (key.startsWith("ask-")) { const a = ASKS.find((x) => "ask-" + x.id === key); toast(`Sent to ${tm(a.tm).name}. The ask stays open until it's resolved.`); ta.value = ""; return; }
    const t = tm(key);
    if (t && t.onboard === "tweak") { pushMsg(key, userMsg(esc(text), t)); setTimeout(() => { pushMsg(key, tmMsg(t, `<p>Done, I've updated my job: “${esc(text)}”. Ready when you are.</p><div class="quick" style="margin:8px 0 0"><button data-act="onb:${t.id}:start">Start now</button></div>`, { time: "now" })); t.onboard = "intro2"; render(); }, 500); ta.value = ""; render(); return; }
    if (t && (t.onboard === "ask" || t.onboard === "confirm")) { setJob(t, text, text); ta.value = ""; render(); return; }
    if (t) {
      if (t.status === "paused") ACT.unpause(t.id);
      else if (asleep(t)) { t.moodFx = "wake"; setTimeout(() => { t.moodFx = null; render(); }, 1000); }
      const q = S.quote && S.quote[key]; if (q) delete S.quote[key];
      pushMsg(key, userMsg(esc(text), t, q ? esc(q) : null));
      const handoff = text.match(/@(\w+)\s+take this/i);
      t.replying = true;
      setTimeout(() => {
        t.replying = false;
        pushMsg(key, tmMsg(t, /don'?t|never|always/i.test(text) ? `<p>Got it.</p><div class="quick" style="margin:8px 0 0"><button data-act="toast:Added to ${t.name}'s ground rules">${ic("shield", 12)} Make this a ground rule?</button></div>` : `<p>On it. I'll come back with proof, or one question if I get stuck.</p>`, { time: "now" }));
        render(); const th = document.getElementById("thread"); if (th) th.scrollTop = th.scrollHeight;
      }, 600);
      void handoff;
    } else if (key.startsWith("sess-")) {
      const m = text.match(/@(\w+)\s+take this/i);
      const sid = key.slice(5);
      if (m) { const target = Object.values(TEAM).find((x) => x.name.toLowerCase() === m[1].toLowerCase()); if (target) { const s = SESSIONS.find((x) => x.id === sid); s.owner = target.id; toast(`Handed to ${target.name}.`); render(); return; } }
      pushMsg(key, userMsg(esc(text)));
      setTimeout(() => { pushMsg(key, `<div class="turn prose"><p>Sure, working on it.</p></div>`); render(); }, 500);
    }
    render();
  }

  // ---------------------------------------------------------------- render
  function view() {
    if (S.route === "tm") return viewPilot(S.param);
    if (S.route === "session") return viewSession(S.param);
    if (S.route === "sessions") return viewSessions();
    if (S.route === "profile") return viewProfile(S.param);
    if (S.route === "mascot") return viewMascot();
    if (S.route === "why") return viewWhy();
    if (S.route === "team") return viewTeam();
    return viewHome();
  }
  function menuHtml() {
    if (!S.menu || !S.menuAt || S.menu === "snooze") return "";
    const { kind, id } = S.menuAt;
    if (kind === "sess") {
      const s = SESSIONS.find((x) => x.id === id);
      return `<div class="menu" style="top:84px;right:22px">${!s.owner ? `<button data-act="promote">${ic("badge", 13)} Make this a pilot</button><button data-act="handto:${id}">${ic("arrow", 13)} Hand to…</button>` : `<button data-go="tm:${s.owner}">${ic("users", 13)} Back to ${tm(s.owner).name}</button><button data-act="toast:Taken back: the session is yours again, ${tm(s.owner).name} is told">${ic("swap", 13)} Take this back</button>`}<button data-act="toast:Linked to a new task · AIE-2231">${ic("task", 13)} Track as task</button><hr><button data-act="toast:Archived">Archive</button></div>`;
    }
    if (kind === "ctx") {
      const t = tm(id), on = PINS.includes(id);
      return `<div class="menu ctx" style="left:${S.menuAt.x}px;top:${S.menuAt.y}px">${S.fresh ? "" : `<button data-act="${on ? "unpin" : "pin"}:${id}">${ic("pin", 13)} ${on ? "Unpin" : "Pin to top"}</button>`}<button data-act="settings:${id}">${ic("badge", 13)} Open badge</button><hr>${t.status === "paused" ? `<button data-act="unpause:${id}">${ic("play", 13)} Resume</button>` : `<button data-act="pause:${id}">${ic("pause", 13)} Pause</button>`}<hr><button class="danger" data-act="askdel:${id}">${ic("trash", 13)} Delete</button></div>`;
    }
    if (kind === "tm") {
      const t = tm(id);
      return `<div class="menu" style="top:84px;right:420px"><button data-act="settings:${id}">${ic("badge", 13)} Open badge</button><button data-act="${PINS.includes(id) ? "unpin" : "pin"}:${id}">${ic("pin", 13)} ${PINS.includes(id) ? "Unpin" : "Pin to top"}</button>${t.status === "paused" ? `<button data-act="unpause:${id}">${ic("play", 13)} Resume</button>` : `<button data-act="pause:${id}">${ic("pause", 13)} Pause</button>`}<button data-act="stopall:${id}">${ic("stop", 13)} Stop everything</button><hr><button data-act="toast:${t.name} turned back into a session. History and PRs stay.">${ic("swap", 13)} Turn back into a session</button></div>`;
    }
    return "";
  }
  function render() {
    document.documentElement.classList.toggle("dark", S.theme === "dark");
    const app = document.getElementById("app");
    const focus = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.composer || (document.activeElement.hasAttribute("data-pq") ? "pq" : null) : null;
    const drafts = {};
    document.querySelectorAll("[data-composer]").forEach((t) => (drafts[t.dataset.composer] = t.value));
    let ov = overlay();
    if (S.overlay && S.overlay === S._lastOverlay) ov = ov.replace('class="scrim"', 'class="scrim noanim"');
    S._lastOverlay = S.overlay;
    const th0 = document.getElementById("thread"), sk = S.route + ":" + S.param;
    const keep = th0 && S._sk === sk ? { top: th0.scrollTop, bottom: th0.scrollHeight - th0.scrollTop - th0.clientHeight < 60 } : null;
    const before = {}; document.querySelectorAll(".pin[data-go]").forEach((el) => { before[el.dataset.go] = el.getBoundingClientRect().left; });
    app.innerHTML = `<div class="shell">${sidebar()}<div class="main">${tabs()}<div class="canvas">${view()}</div></div></div>${ov}${menuHtml()}${tour()}`;
    const th1 = document.getElementById("thread");
    if (th1) { if (S.stickBottom || (keep && keep.bottom)) th1.scrollTop = th1.scrollHeight; else if (keep) th1.scrollTop = keep.top; }
    S._sk = sk; S.stickBottom = false;
    if (S.flash) { const el = document.querySelector(`.askc[data-ask="${S.flash}"]`); S.flash = null; if (el) { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); } }
    // FLIP: pinned tiles glide to their new spot, new ones fade in
    if (Object.keys(before).length) document.querySelectorAll(".pin[data-go]").forEach((el) => {
      const was = before[el.dataset.go];
      const anim = was === undefined ? [{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "none" }] : was !== el.getBoundingClientRect().left ? [{ transform: `translateX(${was - el.getBoundingClientRect().left}px)` }, { transform: "none" }] : null;
      if (anim) el.animate(anim, { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
    document.querySelectorAll("[data-composer]").forEach((t) => { if (drafts[t.dataset.composer]) t.value = drafts[t.dataset.composer]; });
    const nameIn = document.querySelector(".cname"); if (nameIn && S.overlay && (focus === null)) { nameIn.focus(); nameIn.setSelectionRange(nameIn.value.length, nameIn.value.length); }
    if (focus === "pq") { const i = document.querySelector("[data-pq]"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
    else if (focus) { const t = document.querySelector(`[data-composer="${focus}"]`); if (t) t.focus(); }
    else if (S.overlay === "palette") { const i = document.querySelector("[data-pq]"); if (i) i.focus(); }
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-act]");
    const g = e.target.closest("[data-go]");
    if (e.target.closest("a[href='#']")) e.preventDefault();
    let out;
    if (a) {
      const [name, ...args] = a.dataset.act.split(":");
      if (name === "send") { send(args.join(":")); return; }
      if (name === "close" && a.classList.contains("scrim") && e.target !== a) return;
      if (ACT[name]) out = ACT[name](...args);
    }
    if (g && a && a !== g && g.contains(a) && /^(pin|unpin):/.test(a.dataset.act)) { render(); return; }
    if (g) { const [r, ...p] = g.dataset.go.split(":"); go(r, p.join(":") || null); if (!a || a.dataset.act !== "close") S.overlay = S.overlay === "palette" || S.overlay === "standup" ? null : S.overlay; }
    if (a || g) { if (out !== "norender") render(); }
    else if (S.menu && !e.target.closest(".menu")) { S.menu = null; render(); }
    else if (S.mpOpen && !e.target.closest(".mpop")) { S.mpOpen = null; render(); }
  });
  document.addEventListener("contextmenu", (e) => {
    const r = e.target.closest(".tm-row[data-go^='tm:'], .pin[data-go^='tm:']");
    if (!r) return;
    e.preventDefault();
    S.menu = "ctx"; S.menuAt = { kind: "ctx", id: r.dataset.go.slice(3), x: Math.min(e.clientX, innerWidth - 200), y: Math.min(e.clientY, innerHeight - 140) };
    render();
  });
  document.addEventListener("input", (e) => {
    const d = e.target.dataset;
    if (d.edit && S.edit) S.edit[d.edit] = e.target.value;
    if (d.instr) S.rules[d.instr] = e.target.value.split("\n").map((x) => x.trim()).filter(Boolean);
    if (d.composer) { const b = e.target.closest(".composer")?.querySelector(".send"); if (b) b.classList.toggle("ready", !!e.target.value.trim()); }
    if (d.draft) {
      S.draft[d.draft] = e.target.value;
      const b = document.getElementById("createBtn"); if (b) { b.disabled = !S.draft.name.trim(); const jj = jobOf(S.draft.tpl); b.textContent = jj ? `Hire ${S.draft.name || jj.t}` : "Create"; }
      const w = document.querySelector(".cwho b"); if (w) w.textContent = S.draft.name || "Your pilot";
      const cb = document.querySelector(".cblank"); if (cb) cb.innerHTML = hintHtml(S.draft);
    }
    if (e.target.hasAttribute("data-pq")) { S.pq = e.target.value; render(); }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && (S.overlay === "newtm" || S.overlay === "promote")) { e.preventDefault(); if (ACT.create() !== "norender") render(); return; }
    if ((e.metaKey || e.ctrlKey) && (e.key === "1" || e.key === "2")) { e.preventDefault(); ACT.space(e.key === "1" ? "sessions" : "pilots"); render(); return; }
    if ((e.metaKey || e.ctrlKey) && e.key === "\\") { e.preventDefault(); ACT.panel(); return; }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); S.overlay = S.overlay === "palette" ? null : "palette"; S.pq = ""; render(); return; }
    if (e.key === "Escape" && (S.overlay || S.menu)) { S.overlay = null; S.menu = null; render(); return; }
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("cname")) { e.preventDefault(); if (ACT.create() !== "norender") render(); return; }
    const ta = e.target.closest && e.target.closest("[data-composer]");
    if (ta && e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (e.metaKey) toast("Interrupted. Your message goes first.");
      else if (e.altKey) { toast("Queued. It'll run after the current step."); ta.value = ""; return; }
      send(ta.dataset.composer);
      return;
    }
    if (ta && e.key === "Tab" && ta.dataset.composer === "ada" && !ta.value) { e.preventDefault(); ta.value = "Ship #2449, then pick up AIE-2206"; }
    if (S.overlay === "inbox" && !ta) {
      if (e.key === "ArrowDown" || e.key === "j") { ACT.inext(); render(); }
      if (e.key === "ArrowUp" || e.key === "k") { ACT.iprev(); render(); }
    }
    if (S.overlay === "palette" && e.key === "Enter") { const first = document.querySelector(".modal [data-go]"); if (first) first.click(); }
  });

  // deep links: #go=tm:ada&ov=inbox&theme=dark&style=pixel&tour=0&report=1&moment=4
  function fromHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    if (!h.toString()) return;
    if (h.get("theme")) S.theme = h.get("theme");
    if (h.get("style")) S.style = h.get("style");
    if (h.get("tour") === "0") S.tour = false;
    if (h.get("panel") === "0") S.panel = false;
    if (h.get("panel") === "1") S.panel = true;
    if (h.get("nova") === "1") makeNova();
    if (h.get("go")) { const [r, ...p] = h.get("go").split(":"); go(r, p.join(":") || null); }
    if (h.get("report") === "1") S.reportOpen = true;
    if (h.get("rule") === "1") ACT.rule();
    if (h.get("clear") === "1") S.clearanceGranted = true;
    if (h.get("ptab")) S.ptab = h.get("ptab");
    if (h.get("moment")) ACT.tourgo(+h.get("moment") - 1);
    if (h.get("ov")) { S.overlay = h.get("ov"); if (S.overlay === "settings") { S.setTm = S.param; S.setTab = h.get("tab") || "general"; } if (S.overlay === "promote") ACT.promote(); if (S.overlay === "newtm") ACT.newtm(); }
    if (h.get("snooze") === "1") S.menu = "snooze";
  }
  window.PROTO = { S, ACT, render, go, av, body, JOBLIB, jobOf, COLS, MNATIVE, accentOf, esc, ic, tm, hirePilot }; // used by onboarding.js
  fromHash();
  render();
})();
