/* Paper Pilots — parametric SVG renderer.
   paperPilot({fold, paper, eyes, extra, state, size, num}) -> SVG string
   pilotFromName(name) -> default look seeded from the name */
(function (g) {
  const INK = '#20211f';

  const FOLDS = {
    dart:     { label: 'Dart',      trait: 'classic & quick',
      wing: [[4,30],[50,3],[62,9],[28,22]], body: [[4,30],[54,13],[60,31],[26,38]] },
    glider:   { label: 'Glider',    trait: 'soars longer',
      wing: [[4,30],[40,1],[63,5],[28,22]], body: [[4,30],[56,13],[61,29],[26,38]], ridge: true },
    wide:     { label: 'Wide wing', trait: 'stable & calm',
      wing: [[7,28],[30,4],[63,5],[34,20]], body: [[7,28],[50,12],[60,28],[34,39],[13,37]] },
    stubby:   { label: 'Stubby',    trait: 'small & brave',
      wing: [[10,28],[36,6],[52,8],[30,21]], body: [[10,28],[48,13],[53,32],[22,39]] },
    longnose: { label: 'Long nose', trait: 'reaches far',
      wing: [[0,31],[54,6],[60,12],[30,23]], body: [[0,31],[54,16],[59,29],[28,36]] },
    finned:   { label: 'Tail fin',  trait: 'stays on course',
      wing: [[4,30],[50,4],[62,10],[28,22]], body: [[4,30],[54,14],[60,31],[26,38]],
      fin: [[42,16],[50,-1],[55,1],[54,15]] },
  };

  const PAPERS = {
    paper:  { label: 'Paper',  c: '#ffffff', w: '#ecebe5' },
    coral:  { label: 'Coral',  c: '#ff8f78', w: '#ef7660' },
    teal:   { label: 'Teal',   c: '#74c9b8', w: '#5bb3a2' },
    violet: { label: 'Violet', c: '#b49cf7', w: '#9d83ea' },
    butter: { label: 'Butter', c: '#ffdb6e', w: '#f2c851' },
    lime:   { label: 'Lime',   c: '#cdea5c', w: '#b8d644' },
    sky:    { label: 'Sky',    c: '#8fcbff', w: '#71b6f2' },
    rose:   { label: 'Rose',   c: '#f7b0c8', w: '#eb93b1' },
  };

  const EYES = { dot: 'Dot', oval: 'Oval', shine: 'Shine', sleepy: 'Sleepy', shy: 'Shy' };
  const EXTRAS = { none: 'None', scarf: 'Scarf', stripe: 'Stripe', cap: 'Cap', star: 'Sticker', callsign: 'Callsign' };
  const STATES = {
    idle:    { label: 'Idle',      story: 'parked & blinking' },
    working: { label: 'Working',   story: 'in flight' },
    needs:   { label: 'Needs you', story: 'turns back to look at you' },
    stuck:   { label: 'Stuck',     story: 'one wing crumpled' },
    paused:  { label: 'Paused',    story: 'folded flat, napping' },
    done:    { label: 'Done',      story: 'landed, safe & sound' },
  };

  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const pts = (arr) => arr.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const poly = (arr, fill, sw, extra = '') =>
    `<polygon points="${pts(arr)}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" ${extra}/>`;

  function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

  function pilotFromName(name) {
    const h = hash(name.trim().toLowerCase() || 'pilot');
    const pick = (o, k) => Object.keys(o)[(h >>> k) % Object.keys(o).length];
    return { fold: pick(FOLDS, 0), paper: pick(PAPERS, 5), eyes: pick(EYES, 11), extra: pick(EXTRAS, 17), num: 1 + (h % 98) };
  }

  function eyesSvg(kind, state, e1, e2, small) {
    const r = small ? 4.4 : 2.2;
    const dx = state === 'working' ? -1 : 0;
    const a = [e1[0] + dx, e1[1]], b = [e2[0] + dx, e2[1]];
    const sw = small ? 3 : 1.3;
    const arc = (p, up) => `<path d="M${p[0] - 2},${p[1]} q2,${up ? -2.4 : 2} 4,0" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
    if (state === 'paused') return arc(a, false) + arc(b, false);
    if (state === 'done') return arc(a, true) + arc(b, true);
    if (state === 'stuck') {
      const chev = (p, dir) => `<path d="M${p[0] - 1.6 * dir},${p[1] - 1.6} l${1.8 * dir},1.6 l${-1.8 * dir},1.6" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
      return chev(a, 1) + chev(b, -1);
    }
    const big = state === 'needs' ? 1.25 : 1;
    let out = '<g class="pp-eyes">';
    for (const p of [a, b]) {
      if (kind === 'oval' && !small) out += `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${1.7 * big}" ry="${2.6 * big}" fill="${INK}"/>`;
      else out += `<circle cx="${p[0]}" cy="${p[1]}" r="${r * big}" fill="${INK}"/>`;
      if (kind === 'shine' && !small) out += `<circle cx="${p[0] - 0.6}" cy="${p[1] - 0.7}" r="0.6" fill="#fff"/>`;
      if (kind === 'sleepy' && !small) out += `<path d="M${p[0] - 2.2},${p[1] - 0.6} h4.4" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>`;
    }
    out += '</g>';
    if (kind === 'shy' && !small) out += `<ellipse cx="${b[0] + 1}" cy="${b[1] + 3}" rx="2" ry="1.1" fill="#f58aa8" opacity=".75"/>`;
    return out;
  }

  function extraSvg(extra, f, P, num) {
    const N = f.body[0], S = f.body[1];
    const accent = P === PAPERS.teal ? '#ff8f78' : '#5bb3a2';
    switch (extra) {
      case 'scarf': {
        const m = lerp(N, S, 0.42), lo = [m[0] + 1.2, m[1] + 6.2];
        return `<g class="pp-scarf"><path d="M${m[0] - 1.6},${m[1] - 0.5} L${m[0] + 1.8},${m[1] - 1.2} L${lo[0] + 1.8},${lo[1]} L${lo[0] - 1.6},${lo[1] + 0.6}Z" fill="${accent}" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/>` +
          `<path class="pp-tail" d="M${m[0] + 1.2},${m[1] + 1} q6,-1 10,2 l-1,2.6 q-4,-2.4 -9,-1.6Z" fill="${accent}" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/></g>`;
      }
      case 'stripe': {
        const w = f.wing, a1 = lerp(w[0], w[1], 0.62), a2 = lerp(w[0], w[1], 0.72), b1 = lerp(w[3], w[2], 0.55), b2 = lerp(w[3], w[2], 0.68);
        return poly([a1, a2, b2, b1], accent, 0.9);
      }
      case 'cap': {
        const c = lerp(N, S, 0.3);
        return `<g transform="translate(${c[0]},${c[1] - 0.6}) rotate(-14)"><path d="M-4,0 a4,3.4 0 0 1 8,0Z" fill="${INK}"/><path d="M-5.6,0 h4" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/><circle cx="0.8" cy="-1.6" r=".7" fill="#cdea5c"/></g>`;
      }
      case 'star': {
        const c = lerp(f.body[0], f.body[2], 0.62);
        const s = [];
        for (let i = 0; i < 10; i++) { const r = i % 2 ? 1.3 : 3, t = -Math.PI / 2 + (i * Math.PI) / 5; s.push([c[0] + r * Math.cos(t), c[1] - 1 + r * Math.sin(t)]); }
        return poly(s, '#ffd23f', 0.8);
      }
      case 'callsign': {
        const c = lerp(f.body[0], f.body[2], 0.64);
        return `<text x="${c[0]}" y="${c[1] - 0.2}" font-family="ui-monospace,Menlo,monospace" font-size="5.4" font-weight="700" fill="${INK}" text-anchor="middle" transform="rotate(-12 ${c[0]} ${c[1]})">${String(num).padStart(2, '0')}</text>`;
      }
    }
    return '';
  }

  function paperPilot(o) {
    const f = FOLDS[o.fold] || FOLDS.dart, P = PAPERS[o.paper] || PAPERS.paper;
    const state = o.state || 'idle', size = o.size || 64;
    const small = size < 34;
    const sw = small ? 3.2 : size < 70 ? 1.6 : 1.3;
    const N = f.body[0], S = f.body[1];
    const cx = f.body.reduce((t, p) => t + p[0], 0) / f.body.length, cy = f.body.reduce((t, p) => t + p[1], 0) / f.body.length;
    const e1 = lerp(N, [cx, cy], small ? 0.5 : 0.42), e2 = lerp(N, [cx, cy], small ? 0.86 : 0.68);
    e1[1] += 1; e2[1] += 0.6;
    let plane = '';

    if (state === 'paused') {
      plane = poly([[4, 32], [30, 27], [62, 30], [34, 36]], P.c, sw) +
        eyesSvg(o.eyes, state, small ? [20, 31] : [16, 31.4], small ? [30, 30] : [23, 30.6], small) +
        (small ? '' : `<text class="pp-z" x="44" y="20" font-family="ui-sans-serif,system-ui" font-size="7" fill="${INK}" opacity=".6">z<tspan font-size="5" dx="1" dy="-4">z</tspan></text>`);
    } else {
      let wing = f.wing;
      if (state === 'stuck') wing = [wing[0], [wing[1][0] - 6, wing[1][1] + 7], [wing[2][0] - 3, wing[2][1] + 5], wing[3]];
      plane += poly(wing, P.w, sw);
      if (state === 'stuck' && !small) {
        const a = lerp(wing[0], wing[1], 0.55), b = lerp(wing[3], wing[2], 0.5);
        plane += `<path d="M${a[0]},${a[1]} l2,4 l-2,3 l3,4" fill="none" stroke="${INK}" stroke-width=".9" stroke-linejoin="round" opacity=".8"/>`;
        plane += `<path d="M${b[0] + 6},${b[1] - 18} l-1,3 M${b[0] + 10},${b[1] - 17} l-2,3 M${b[0] + 2},${b[1] - 18} l0,3" stroke="${INK}" stroke-width="1" stroke-linecap="round"/>`;
      }
      if (f.fin && !small) plane += poly(f.fin, P.w, sw);
      if (f.ridge && !small) plane += `<path d="M${lerp(N, f.wing[1], 0.3).join(',')} L${f.wing[1][0] - 3},${f.wing[1][1] + 4}" stroke="${INK}" stroke-width=".9" fill="none"/>`;
      plane += poly(f.body, P.c, sw);
      if (!small) plane += `<path d="M${lerp(N, S, 0.1).join(',')} L${lerp(N, S, 0.98).join(',')}" stroke="${INK}" stroke-width=".8" opacity=".35"/>`;
      if (!small && o.extra && o.extra !== 'none') plane += extraSvg(o.extra, f, P, o.num || 7);
      plane += eyesSvg(o.eyes, state, e1, e2, small);
    }

    let deco = '';
    if (!small) {
      if (state === 'working') deco = `<path class="pp-trail" d="M58,24 q6,6 12,0 t12,2" fill="none" stroke="${INK}" stroke-width="1.1" stroke-dasharray="2.4 3" stroke-linecap="round" opacity=".55"/>`;
      if (state === 'needs') deco = `<g class="pp-ask"><circle cx="12" cy="10" r="5.2" fill="#cdea5c" stroke="${INK}" stroke-width="1"/><text x="12" y="12.6" font-family="ui-sans-serif,system-ui" font-size="7.2" font-weight="700" fill="${INK}" text-anchor="middle">?</text></g>`;
      if (state === 'done') deco = `<path d="M2,37.5 H62" stroke="${INK}" stroke-width="1" stroke-linecap="round" opacity=".5"/><path d="M8,10 l2.4,2.6 l5,-5.4" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    }

    const vb = small ? '-2 -2 68 44' : (state === 'working' ? '-2 -4 84 48' : '-2 -4 68 48');
    const w = state === 'working' && !small ? size * 84 / 68 : size;
    return `<svg class="pp pp-${state}${small ? ' pp-small' : ''}" viewBox="${vb}" width="${w}" height="${size * (small ? 44 / 68 : 48 / 68)}" role="img" aria-label="${STATES[state].label} paper pilot" overflow="visible">` +
      `${deco}<g class="pp-plane">${plane}</g></svg>`;
  }

  g.PaperPilots = { paperPilot, pilotFromName, FOLDS, PAPERS, EYES, EXTRAS, STATES };
})(window);
