/* The upright homepage: David by Caravaggio. His fist holds one thick rope, and the three things are strung on it, one below the other.
   The rope hangs straight down. A pull to the side winds the things round it, let go and they unwind. Touch one of them, or its name,
   and it is tugged: it sinks and springs back, takes its neighbours along, and the rope quivers like a string. Then everything hangs still again.
   The red line starts at the point of the sword. All positions are in picture units (the painting is 2081 wide). */
(function () {
  const L = {                   // x, y, w, h of every layer
    base: [0, 400, 1880, 2220], hand: [1553, 1103, 272, 259], shirt: [508, 1152, 758, 918], sword: [9, 1980, 1161, 848], face: [771, 618, 381, 333],
    box: [1492, 1484, 347, 448], con: [1521, 1974, 289, 495], rec: [1417, 2514, 498, 399], 'in-box': [1597, 1498, 114, 48], 'in-con': [1597, 1987, 114, 48], 'in-rec': [1597, 2530, 114, 48], end: [1603, 2889, 103, 98], tail: [1346, 1115, 378, 194], label: [1728.2, 2717.1, 56.5]
  };
  const CX = 1654, WR = 62, END = 2912, LOW = 2976, TOP = 440, TIP = [1165, 2822], HILT = [60, 2050], HILT0 = [165, 2122], START = [.836, .853], TITLE = 252 / 597, LEFT = -8;      // LEFT: the whole hilt stays on the screen
  // the things from top to bottom: where the rope goes in, their middle, right and lower edge
  const THING = { cart2: { n: 'box', hole: 1506.7, mid: 1694, edge: 1794, low: 1888, half: 142 }, cart1: { n: 'con', hole: 1995.2, mid: 2208, edge: 1766, low: 2426, half: 112 }, disc: { n: 'rec', hole: 2538.7, mid: 2717, edge: 1873, low: 2870, half: 215 } }, ORDER = ['cart2', 'cart1', 'disc'];
  const { clamp, mix, ss } = window.M;

  window.David = function (S, G) {
    const F = { things: THING, T: 0, k: .2, x0: 0, y0: 0, lab: {} }; let page = null, cam = 0, title = [0, 0, 1, 1], drop = 44;

    /* ---------- where everything stands on the screen ---------- */
    const room = (id, w) => w - 12 - (F.lab[id] || 84);      // from the left edge of the screen to the ring of a thing, with its name beside it
    // The picture stands high, close under the menu, and leaves the lowest part of the screen to the line: the blood on the sword has to be where people look
    F.layout = () => {
      const w = S.vw, h = S.vh, wide = w > 600, tw = Math.min(w * .92, wide ? Math.max(540, h * .5) : h * .62), ty = wide ? clamp(h * .06, 64, 84) : clamp(h * .092, 66, 82), hh = wide ? h * .88 : h; title = [(w - tw) / 2, ty, tw, tw * TITLE];
      const top = ty + tw * TITLE + 6, low = LOW - TIP[1], kh = Math.min((hh - top - 78) / (TIP[1] - TOP), (hh - top - 56) / (LOW - TOP)), kw = Math.min(...ORDER.map(id => room(id, w) / (THING[id].edge + 30 - LEFT))); F.k = Math.max(.06, Math.min(kh, kw));
      const least = Math.max(44, low * F.k + 22), extra = Math.max(0, h - top - 34 - least - (TIP[1] - TOP) * F.k); drop = least + Math.min(18, extra * .12);
      F.y0 = top + (wide ? 0 : Math.min(extra * .18, h * .05)) - TOP * F.k; F.x0 = Math.max(...ORDER.map(id => THING[id].edge + 30 - room(id, w) / F.k), TIP[0] - w / 2 / F.k); F.T = h * 1.08;      // where there is room the line runs down the middle
    };
    const at = F.at = (x, y) => [(x - F.x0) * F.k, F.y0 + y * F.k - cam];
    F.uv = (X, Y) => { const b = L.base, x = X / F.k + F.x0, y = (Y + cam - F.y0) / F.k, f = L.face; return { pt: [(x - b[0]) / b[2], (y - b[1]) / b[3]], face: [(x - f[0]) / f[2], (y - f[1]) / f[3]] }; };
    F.title = () => { const [x, y, w, h] = title, q = y - cam * 1.2; return [[x, q], [x + w, q], [x + w, q + h], [x, q + h]]; };
    // the way down: the picture goes up, and the plan comes up from below and rises to face the viewer
    F.look = (t, r) => {
      cam = t * F.T; const cx = r.x + r.w / 2, cy = r.y + r.h / 2 + F.T * (1 - t), e = (1 - ss(0, 1, t)) * 1.02, D = r.w * 2.1, sn = Math.sin(e), cs = Math.cos(e);
      page = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const z = v * r.h / 2, p = D / (D - z * sn), x = u * r.w / 2; return [cx + x * p, cy + z * cs * p]; }); return page;
    };

    /* ---------- the turn: three weights on one rope that wants to unwind ---------- */
    const H = 1 / 240, th = [0, 0, 0], om = [0, 0, 0]; let acc = 0, awake = false, grab = null;
    const dy = [0, 0, 0], vy = [0, 0, 0], qs = [0, 0], vs = [0, 0], FQ = [3.1 * 6.283, 5.6 * 6.283], S0 = 1262, SL = END - S0; let side = 1;      // how far each thing has sunk; the two waves on the string
    const along = y => clamp((y - S0) / SL, 0, 1), wave = y => { const s = along(y) * Math.PI; return qs[0] * Math.sin(s) + qs[1] * Math.sin(2 * s); }, slope = y => { const s = along(y) * Math.PI; return (qs[0] * Math.cos(s) + 2 * qs[1] * Math.cos(2 * s)) * Math.PI / SL; };
    F.touch = (id, p) => { const i = ORDER.indexOf(id), k = p == null ? 1 : p, s = along(THING[id].mid) * Math.PI; side = -side; vy[i] += 1150 * k; vs[0] += side * 560 * k * Math.sin(s); vs[1] += side * 700 * k * Math.sin(2 * s); om[i] += side * 3.6 * k; awake = true; };
    F.still = () => { for (const a of [th, om, dy, vy, qs, vs]) a.fill(0); awake = false; grab = null; };
    F.wind = a => { for (let i = 0; i < 3; i++) { th[i] = a * (i + 1) / 3; om[i] = 0; } awake = true; };
    F.kick = (id, p) => { om[ORDER.indexOf(id)] += p * 6; awake = true; };
    F.step = dt => {          // true while something moves
      if (!awake && !grab) return false; acc = Math.min(acc + dt, .05);
      while (acc >= H) { acc -= H; for (let i = 0; i < 3; i++) { const up = i ? th[i - 1] : 0, dn = i < 2 ? th[i + 1] - th[i] : 0; let f = -15 * (th[i] - up) + 9 * dn; if (grab && grab.i === i) f += 260 * (grab.to - th[i]) - 26 * om[i]; om[i] = (om[i] + f * H) * Math.exp(-H * 1.1); } for (let i = 0; i < 3; i++) th[i] += om[i] * H;
        for (let i = 0; i < 3; i++) { const f = 430 * ((i ? dy[i - 1] : 0) - dy[i]) + (i < 2 ? 430 * (dy[i + 1] - dy[i]) : 0); vy[i] = (vy[i] + f * H) * Math.exp(-H * 4.6); } for (let i = 0; i < 3; i++) dy[i] += vy[i] * H;
        for (let n = 0; n < 2; n++) { vs[n] = (vs[n] - FQ[n] * FQ[n] * qs[n] * H) * Math.exp(-H * (5 + 3 * n)); qs[n] += vs[n] * H; } }
      let e = 0; for (let i = 0; i < 3; i++) e = Math.max(e, Math.abs(om[i]), Math.abs(th[i]), Math.abs(dy[i]) * .02, Math.abs(vy[i]) * .001); for (let n = 0; n < 2; n++) e = Math.max(e, Math.abs(qs[n]) * .02, Math.abs(vs[n]) * .001); if (e < .006 && !grab) F.still(); return true;
    };
    F.grab = (x, y) => {      // screen point; takes hold of the thing or the piece of rope under it
      const px = x / F.k + F.x0, py = (y + cam - F.y0) / F.k, m = 14 / F.k; if (py < 1330 || py > LOW + m) return false; let i = ORDER.findIndex(id => py < THING[id].low + 50); if (i < 0) i = 2; if (Math.abs(px - CX) > THING[ORDER[i]].half + m) return false; grab = { i, x: px, from: th[i], to: th[i] }; awake = true; return true;
    };
    F.pull = x => { if (grab) grab.to = grab.from + (x / F.k + F.x0 - grab.x) / 260; };
    F.drop = () => { grab = null; };
    const face = i => .98 * Math.tanh(th[i] / .98);       // they turn, but never show their back

    /* ---------- drawing ---------- */
    const rect = (r, f) => [[r[0], r[1]], [r[0] + r[2], r[1]], [r[0] + r[2], r[1] + r[3]], [r[0], r[1] + r[3]]].map(p => { if (f) p = f(p[0], p[1]); return at(p[0], p[1]); });
    const plain = (n, q, g, a) => G.draw('plain', ['d' + n], { uGain: g, uAlpha: a == null ? 1 : a }, G.quad(q), G.Q);
    const paint = (n, st, prog, o) => G.draw('paint', ['d' + n, 'd' + n + 'O'], Object.assign({ uTint: S.tint[{ shirt: 'robe', sword: 'quill', face: 'face' }[n]] || [0, 0, 0, 0], uProg: prog, uAlpha: 1, uBoil: 0, uSeed: 0, uErode: 0, uWet: -1, uGain: 1, uWipe: [0, 0, 0, 0], uAsp: [L[n][2] / 370, L[n][3] / 370] }, o), G.quad(rect(L[n])), G.Q);
    function cord(y0, y1, t0, t1, d0, d1, dip, g, a) {      // a piece of rope; t0, t1: how far it is wound at both ends; d0, d1: how far both ends have sunk; dip: it runs into an opening and gets dark
      const n = 14, o = new Float32Array((n + 1) * 10), ix = new Uint16Array(n * 6), h = WR * .8;
      for (let i = 0; i <= n; i++) { const Y = mix(y0, y1, i / n), y = Y + mix(d0, d1, i / n), wx = CX + wave(Y), u = Y / (WR * 6.4) + mix(t0, t1, i / n) * .3 / 6.283, s = dip ? 1 - clamp((Y - (y1 - 40)) / 40, 0, 1) * .66 : 1, A = at(wx - h, y), B = at(wx + h, y); o.set([A[0], A[1], u, 1, s, B[0], B[1], u, 0, s], i * 10); if (i < n) ix.set([i * 2, i * 2 + 1, i * 2 + 3, i * 2, i * 2 + 3, i * 2 + 2], i * 6); }
      G.draw('plain', ['drope'], { uGain: g, uAlpha: a }, o, ix);
    }
    F.back = st => {
      if (cam > S.vh * 1.05) return; const g = st.dawn, on = clamp(st.p.cart1, 0, 1);
      G.draw('base', ['dbase'], { uGain: 1, uDawn: st.dawn, uWarm: st.warm, uPt: st.pt, uView: [.847, 1], uSun: [.30, .30], uEdge: F.x0 < 0 ? .034 + clamp(-F.x0 / 60, 0, 1) * .051 : 0 }, G.quad(rect(L.base)), G.Q);
      paint('shirt', st, st.p.robe); paint('sword', st, st.p.quill);
      if (on > 0) {           // from the bottom up: every thing lies over the rope that comes out below it, and the rope goes into the opening on its upper edge
        plain('tail', rect(L.tail), g, on); cord(THING.disc.mid, END, face(2), face(2), dy[2], dy[2], false, g, on); plain('end', rect(L.end, (x, y) => [x + wave(END), y + dy[2]]), g, on);
        for (const i of [2, 1, 0]) {
          const T = THING[ORDER[i]], q = Math.cos(face(i)), a = -Math.atan(slope(T.mid)), C = Math.cos(a), N = Math.sin(a), wx = CX + wave(T.mid), put = k => (x, y) => { const u = (x - CX) * k, v = y - T.mid; return [wx + u * C - v * N, T.mid + dy[i] + u * N + v * C]; }, f = put(q), l = g * (1 - .24 * Math.abs(Math.sin(face(i)))); plain(T.n, rect(L[T.n], f), l, on);
          if (T.n === 'rec') { const [x, y, r] = L.label, c = Math.cos(st.disc.a), s = Math.sin(st.disc.a); plain('label', [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(p => { const z = f(x + (p[0] * c - p[1] * s) * r, y + (p[0] * s + p[1] * c) * r); return at(z[0], z[1]); }), l, on); }
          plain('in-' + T.n, rect(L['in-' + T.n], put(1)), g, on); cord(i ? THING[ORDER[i - 1]].mid : 1236, T.hole + 26, i ? face(i - 1) : 0, face(i), i ? dy[i - 1] : 0, dy[i], true, g, on);
        }
      }
      plain('hand', rect(L.hand), g); paint('face', st, st.p.face, { uWipe: st.wipe });
    };
    // the red line: from the point of the sword straight down, behind the plan, round its lower edge and up to the gate where the route begins
    F.line = (st, front) => {
      const l = st.line; if (l.a <= 0) return; const Hm = G.homog(page), t = at(TIP[0] - 6, TIP[1] - 6), low = Hm(.5, 1.10)[1], s = Hm(START[0], START[1]), w = Math.max(4, Math.min(5, S.vw * .011)), P = [t, [t[0], low], [s[0], low], s], d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), A = d(P[0], P[1]), all = A + d(P[1], P[2]) + d(P[2], P[3]);
      const head = l.a < 1 ? (S.vh + 12 - t[1]) * l.a / all : mix(A / all, 1, l.b), tail = l.tail, Q = S.liquid; if (Q && !front) {
        // Blood: it comes out half way down the blade, runs to the point, hangs there as a drop, falls and pulls the line after it
        const T = l.t == null ? 99 : l.t, B = (f, o) => at(HILT0[0] + f * (TIP[0] - 6 - HILT0[0]) - o * .573, HILT0[1] + f * (TIP[1] - 6 - HILT0[1]) + o * .819), hw = Math.max(1.35, 9.5 * F.k), edge = Q.way(Q.curve([B(.47, 3), B(.55, 9), B(.64, -2), B(.74, 8), B(.83, 2), B(.92, 1), B(.985, 0), [t[0], t[1] + w * .5]])), side = Q.way(Q.curve([B(.56, -20), B(.62, -14), B(.68, -9), B(.73, 5)])), run = .34 * ss(.05, .5, T) + .66 * ss(.6, 1.15, T);
        Q.pour(side, 0, side.all * ss(.3, .75, T), hw * .62, { point: 9, rough: .3, seed: 9 }); Q.pour(edge, 0, edge.all * run, s => mix(hw, w * .30, ss(.55, .97, s / edge.all)), { point: 13, rough: .34, seed: 3, r: run < 1 ? hw * 1.75 : 0, long: 3, flat: true });
        if (run >= 1) Q.disc(t[0], t[1] + w * .3, w * .34, w * .5, S.red);
        if (l.a < 1) {
          const n = F.spots().book.tag, toRing = n[1] - t[1], down = Q.way([[t[0], t[1] + w * .3], [t[0], S.vh + 40]]), R = .8 * Math.min(8.8, w * 1.34 * Math.pow(Math.max(1, F.k / .16), .7)), full = ss(1.0, 1.55, T), q = R * Math.pow(full, .6), off = 1.6, hang = q * 3.4, D = T - off, g = 5.2 * toRing, hit = off + Math.sqrt(2 * Math.max(0, toRing - R * 3.4) / g); if (full <= 0) return;
          if (T < hit) Q.pour(down, 0, D < 0 ? hang : Math.min(toRing, hang + g * D * D / 2), D < 0 ? mix(.4, 1, full) : 1, { r: q, long: D < 0 ? 3.4 : 3.4 + 1.3 * ss(0, .3, D) });
          else { const e = T - hit, low = toRing + (S.vh + 14 - n[1]) * ss(.28, .95, e); Q.pour(down, 0, low, s => mix(1, w / 2 * ss(-w * 1.6, w * 1.4, s), ss(0, 1, (e * 320 - s * .8) / 45)), { r: e > .28 && low < S.vh + 10 - t[1] ? w * .8 : 0, long: 4.2 }); Q.land(n[0], n[1], e, R, true); }
          return;
        }
        if (l.b <= .02 && tail <= 0) { const down = Q.way([[t[0], t[1] + w * .3], [t[0], S.vh + 20]]); Q.pour(down, 0, down.all, s => w / 2 * ss(-w * 1.6, w * 1.4, s)); return; }
      }
      if (front) { const e = Hm(START[0], .995), q = 1 - (d(e, s)) / all; if (head > q) G.ribbon(P, Math.max(tail, q), head, w, 1); } else G.ribbon(l.b > .02 ? G.soft(P, 14) : P, tail, head, w, 1);
    };

    /* ---------- where the buttons and their names belong ---------- */
    F.spots = () => {
      const o = {}, f = L.face, a = at(f[0], f[1]), b = at(f[0] + f[2], f[1] + f[3]), t = at(TIP[0] - 6, TIP[1]), h = at(HILT[0], HILT[1]), n = [t[0], t[1] + drop];
      o.face = { r: [a[0], a[1], b[0] - a[0], b[1] - a[1]], tag: at(1186, 700) }; o.book = { r: [n[0] - 16, n[1] - 20, 32 + (F.book || 110), 40], tag: n };
      const len = Math.hypot(t[0] - h[0], t[1] - h[1]), hh = Math.max(26, 110 * F.k); o.quill = { r: [(h[0] + t[0] - len) / 2, (h[1] + t[1] - hh) / 2, len, hh], turn: Math.atan2(t[1] - h[1], t[0] - h[0]) };
      for (const id of ORDER) { const T = THING[id], c = at(CX - T.half, T.hole - 20), e = at(CX + T.half, T.low + 10); o[id] = { r: [c[0], c[1], e[0] - c[0], e[1] - c[1]], tag: at(T.edge + 30, T.mid) }; }
      return o;
    };
    return F;
  };
})();
