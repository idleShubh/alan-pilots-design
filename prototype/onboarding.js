/* Alan Pilots — first-run onboarding.
   3 story slides → the app's own "New pilot" sheet (the same one the + button opens) → its first chat with a one-time coach note.
   Lives in its own layer (#onb) so it doesn't touch app.js rendering. Uses the internals app.js exposes on window.PROTO.
   Opens the first time you click into Pilots (once per page load), or with #onb=1, or from "Replay intro". */
(function () {
  "use strict";
  const P = window.PROTO;
  if (!P) return;
  const { av, body, esc, ic } = P;

  const O = { open: false, step: 0, seen: false, coach: null };
  const STEPS = 4; // cover + 3 slides; hiring happens in the app's real "New pilot" sheet
  const root = document.createElement("div");
  root.id = "onb";
  document.body.appendChild(root);

  // ------------------------------------------------------------ slide media (live HTML, not screenshots)
  const you = `<span class="o-you">SH</span>`;
  const book = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
  const tick = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

  // cover: type only. One promise, one paragraph, then the three ideas the next cards show.
  // cover: the original poster, kept as is. On top: the paper plane bobs on its trail, the sparks by its
  // nose twinkle, four Pilots blink on their own rhythms, and the whole frame drifts very slowly.
  const COVER_LIDS = [{"l":20.078,"t":47.24,"w":2.067,"h":4.286,"c":"#04a0fc","g":0},{"l":22.922,"t":46.928,"w":1.378,"h":3.674,"c":"#0799e9","g":0},{"l":26.233,"t":64.227,"w":4.478,"h":7.348,"c":"#94ea52","g":1},{"l":41.797,"t":56.914,"w":2.239,"h":3.827,"c":"#fb8b04","g":2},{"l":43.939,"t":55.536,"w":1.636,"h":2.756,"c":"#fb8b04","g":2},{"l":62.039,"t":43.901,"w":1.894,"h":3.062,"c":"#fc88b8","g":3},{"l":64.15,"t":45.447,"w":2.325,"h":3.674,"c":"#fc88b8","g":3}];
  const COVER_LAYERS = {"plane":{"l":57.431,"t":32.407,"w":7.396,"h":6.914},"sparks":{"l":64.097,"t":28.519,"w":3.611,"h":7.284},"gplane":{"l":41.667,"t":80.617,"w":7.743,"h":5.37}};
  function coverHtml() {
    const at = (b) => `left:${b.l}%;top:${b.t}%;width:${b.w}%;height:${b.h}%`;
    const lids = COVER_LIDS.map((e) => `<i class="cv-lid" style="${at(e)};--lc:${e.c};animation-duration:${[5.2, 6.4, 4.6, 5.8][e.g]}s;animation-delay:-${[0.4, 2.6, 1.3, 3.9][e.g]}s"></i>`).join("");
    return `<div class="o-poster cv" role="img" aria-label="Introducing Pilots: AI teammates that own recurring work. Six Pilots in flying caps: Raj with a magnifier, Ada reading, Juno throwing a paper plane, Mo leaping, Mae with a headset, Nova with coffee."><div class="cv-stage">
      <img class="cv-base" src="pilots-cover-base.webp" alt="">
      <div class="cv-glow"></div>
      <img class="cv-sparks" src="pc-sparks.webp" alt="" style="${at(COVER_LAYERS.sparks)}">
      <img class="cv-gplane" src="pc-gplane.webp" alt="" style="${at(COVER_LAYERS.gplane)}">
      <img class="cv-plane" src="pc-plane.webp" alt="" style="${at(COVER_LAYERS.plane)}">
      ${lids}
    </div></div>`;
  }


  function mediaOutcome() {
    const row = (txt, meta, st, i) => `<div class="o-run s${i}" style="--d:${0.9 + i * 0.45}s"><span class="o-dot ${st}"></span><span class="t">${txt}</span><span class="m">${meta}</span></div>`;
    return `<div class="o-media m-outcome">
      <div class="o-goal" style="--d:.15s">${you}<span>Keep checkout green this week</span></div>
      <div class="o-wire" style="--d:.5s"></div>
      <div class="o-lead" style="--d:.55s">${body({ tint: "m4", status: "working" }, 78)}<div class="o-cap"><b>Juno</b><small>owns it · plans the work</small></div></div>
      <div class="o-runs">
        ${row("Reproduce the flaky checkout test", tick + " done", "ok", 0)}
        ${row("Fix the race in cart loading", "PR #2462", "ok", 1)}
        <div class="o-ask" style="--d:2.4s"><span class="o-bang">!</span><span class="t"><b>Merge #2462?</b> It's green 20 of 20 runs. Your word needed.</span><span class="o-btn">Merge</span></div>
      </div>
    </div>`;
  }

  function mediaTeam() {
    const card = (mon, col, name, role, did, note, i) => `<div class="o-pc" style="--d:${0.15 + i * 0.35}s">
      <div class="o-pbody">${body({ tint: mon, col, status: "idle" }, 70)}</div>
      <div class="h"><span><b>${name}</b><small>${role}</small></span></div>
      <div class="did">${did}</div>
      <div class="note" style="--d:${1.5 + i * 0.4}s">${book}<span>${note}</span></div>
    </div>`;
    const arrow = (i) => `<div class="o-hand" style="--d:${0.6 + i * 0.35}s"><i></i></div>`;
    return `<div class="o-media m-team">
      ${card("m4", "orange", "Juno", "Lead", "Planned this week's release", "Ships Thursdays by 10:00", 0)}
      ${arrow(0)}
      ${card("m2", "blue", "Raj", "QA Tester", "Tested 6 pull requests", "Test on staging, never prod", 1)}
      ${arrow(1)}
      ${card("m5", "pink", "Mo", "CI Keeper", "Cut CI from 11 to 4 min", "Cache key lives in CI secrets", 2)}
    </div>`;
  }

  function mediaSlack() {
    const hash = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg>`;
    return `<div class="o-media m-slack"><div class="o-slack">
      <div class="sh">${hash}<b>checkout</b></div>
      <div class="msg" style="--d:.15s">${you}<div><div class="n"><b>Shubh</b><small>10:48 AM</small></div><p>The Apple Pay button is cut off on iPhone SE. <span class="ment">@Ada</span> can you take it?</p></div></div>
      <div class="msg reply" style="--d:.9s">${av("m1", 30, "idle", "green")}<div><div class="n"><b>Ada</b><span class="app">APP</span><small>10:52 AM</small></div><p>Found it: a fixed width clipped it on small screens. Fixed in <span class="lnk">#2471</span> and checked on iPhone SE.</p></div></div>
      <div class="msg reply" style="--d:1.7s">${av("m1", 30, "needs", "green")}<div><div class="n"><b>Ada</b><span class="app">APP</span><small>10:53 AM</small></div><p>Ship it to production today, or wait for Thursday's release?</p><div class="sbtns"><span class="pri">Ship today</span><span>Wait for Thursday</span></div></div></div>
    </div></div>`;
  }

  const SLIDES = [
    { cover: true },
    { media: mediaOutcome, title: "Give a Pilot an outcome, not a task", sub: "It plans the work, runs the sessions and keeps going until it's done. Anything risky waits for your word." },
    { media: mediaTeam, title: "Build a team that remembers", sub: "Each Pilot has one job and keeps notes on your code and your rules. Pilots hand work to each other." },
    { media: mediaSlack, title: "Work with them in Slack", sub: "Each Pilot gets its own Slack identity. Tag one into any thread and it answers right there." },
  ];

  // ------------------------------------------------------------ frame
  const PLANE_ICON = `<svg class="o-pi" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M22 2 2 9.5l8 3.2L22 2zM22 2l-9.3 10.7L15.5 22 22 2z"/></svg>`;
  function dots() { return `<div class="o-dots" aria-label="Step ${O.step + 1} of ${STEPS}">${Array.from({ length: STEPS }, (_, i) => i === O.step ? `<span class="on">${PLANE_ICON}</span>` : `<i class="${i < O.step ? "past" : ""}"></i>`).join("")}</div>`; }
  function html() {
    if (!O.open) return O.coach ? coachHtml() : "";
    const last = O.step === STEPS - 1;
    const s = SLIDES[O.step];
    const foot = `<div class="o-foot">${dots()}<span class="grow"></span>
        ${O.step ? `<button class="btn ghost o-back" data-o="back">Back</button>` : ""}
        ${last ? `<button class="btn primary o-cta" data-o="sheet">Hire your first Pilot</button>` : `<button class="btn primary o-cta" data-o="next">${s.cover ? "Meet your Pilots" : "Continue"}</button>`}
      </div>`;
    const x = `<button class="o-x" data-o="skip" title="Skip intro (Esc)">${ic("x", 14)}</button>`;
    // cover: poster on top; the rest: text on the left, the live illustration on the right
    const body = s.cover ? `${coverHtml()}${foot}`
      : `<div class="o-art-col">${s.media()}</div><div class="o-text-col"><div class="o-text"><span class="o-step">${String(O.step).padStart(2, "0")} / ${String(STEPS - 1).padStart(2, "0")}</span><h2>${s.title}</h2><p>${s.sub}</p></div>${foot}</div>`;
    // one frame for every card: same size, art on the left, words and buttons on the right. Only the content changes between steps.
    const enter = O.enter ? " o-enter" : "";
    O.enter = false;
    return `<div class="o-scrim${enter}"><div class="o-card o-frame${s.cover ? " o-is-cover" : ""}" role="dialog" aria-modal="true" aria-label="Alan Pilots introduction">${x}<div class="o-stagebox">${body}</div></div></div>`;
  }

  function coachHtml() {
    const c = O.coach;
    return `<div class="o-coach" style="top:${c.top}px;left:${c.left}px"><b>This is ${esc(c.name)}'s chat</b><p>${esc(c.name)} reports here, and asks you here (and in Slack) when it needs your word. Check the job card, then press <b>Start now</b>.</p><div class="r"><button class="btn sm primary" data-o="coachok">Got it</button></div></div>`;
  }
  function paint() {
    root.innerHTML = html();
  }
  function openOnb(step = 0) { O.open = true; O.step = step; O.coach = null; O.enter = true; paint(); }
  function closeOnb() { O.open = false; O.seen = true; paint(); }
  function toPilots() { P.ACT.space("pilots"); P.render(); }

  // hiring uses the app's real "New pilot" sheet (name, look, colours, ready-made jobs), the same one the + button opens
  function toSheet() {
    O.open = false; O.seen = true; O.coachNext = true;
    paint();
    P.ACT.newtm();
    P.render();
  }
  // when that sheet creates the Pilot, show the one-time coach note beside its job card
  const appCreate = P.ACT.create;
  P.ACT.create = function () {
    const name = P.S.draft && P.S.draft.name ? P.S.draft.name.trim() : "";
    const out = appCreate.apply(this, arguments);
    if (O.coachNext && name && P.S.overlay !== "newtm") {
      O.coachNext = false;
      setTimeout(() => {
        const card = document.querySelector(".canvas .card") || document.querySelector(".canvas .transcript");
        if (!card) return;
        const r = card.getBoundingClientRect();
        const left = Math.min(r.right + 16, window.innerWidth - 300);
        O.coach = { name, top: Math.max(70, r.top), left: left < r.right ? Math.max(16, r.left) : left };
        if (left < r.right) O.coach.top = r.bottom + 12;
        paint();
      }, 1100);
    }
    return out;
  };

  // ------------------------------------------------------------ events (own layer; app.js never sees data-o)
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-o]");
    if (!b) return;
    e.stopPropagation();
    const [k, v = ""] = b.dataset.o.split(":");
    if (k === "next") O.step = Math.min(O.step + 1, STEPS - 1);
    else if (k === "back") O.step = Math.max(O.step - 1, 0);
    else if (k === "skip") { closeOnb(); toPilots(); return; }
    else if (k === "sheet") { toSheet(); return; }
    else if (k === "coachok") { O.coach = null; }
    paint();
  });
  // the first click into Pilots opens the intro instead (capture phase, before app.js handles it)
  document.addEventListener("click", (e) => {
    if (O.coach && e.target.closest('[data-act^="onb:"]')) { O.coach = null; paint(); }
    if (O.seen || O.open) return;
    const entry = e.target.closest('[data-act="space:pilots"]');
    if (!entry) return;
    e.preventDefault(); e.stopPropagation();
    openOnb(0);
  }, true);
  document.addEventListener("keydown", (e) => {
    if (!O.open) return;
    const typing = e.target.matches && e.target.matches("input,textarea");
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeOnb(); toPilots(); return; }
    if (typing) { e.stopPropagation(); return; }
    if (e.key === "ArrowRight" || e.key === "Enter") { e.preventDefault(); e.stopPropagation(); if (O.step === STEPS - 1) toSheet(); else { O.step++; paint(); } }
    if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); O.step = Math.max(O.step - 1, 0); paint(); }
  }, true);
  window.addEventListener("resize", () => { if (O.coach) { O.coach = null; paint(); } });

  window.PilotsOnboarding = { open: openOnb };
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get("onb")) { P.S.overlay = null; P.render(); openOnb(Math.max(0, Math.min(STEPS - 1, (+h.get("onb") || 1) - 1))); }
})();

