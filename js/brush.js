/* Dry-brush lettering. Every heading is painted along the stroke skeletons in
   strokes.js, bristle by bristle, so it can be written on screen in real time. */
(function () {
  let PINK = ['#e2717a', '#e67b83', '#dc6771', '#ea8a90', '#e47780', '#e06d77', '#d5606a'];

  // the same seven tones of wet and dry paint, in any other colour
  const pigment = hex => { const c = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16)); PINK = [0, .05, -.045, .14, .03, -.025, -.075].map(k => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, k > 0 ? v + (255 - v) * k : v * (1 + k * 1.6)))).toString(16).padStart(2, '0')).join('')); };

  const NARROW = .80;

  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function hash(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

  // text -> list of strokes in cap-height units
  function layout(text, r, small) {
    const out = []; let x = 0;
    const chars = (small ? text : text.toUpperCase()).replace(/[\u2018\u2019]/g, "'").normalize('NFD');
    let last = 0;
    for (const ch of chars) {
      if (ch === '\u0301') { out.push([[last + .22, -.15], [last + .50, -.36]]); continue; }
      const g = window.STROKES[ch]; if (!g) continue;
      const [w, strokes] = g, dy = (r() - .5) * (small ? .045 : .07), k = .97 + r() * .06, tilt = (r() - .5) * .05;
      for (const s of strokes) out.push(s.map(p => [x + (p[0] * NARROW + (.5 - p[1]) * (.12 + tilt)) * k, p[1] * k + dy]));
      last = x; x += w * NARROW + (ch === ' ' ? .02 : small ? .185 : .235);
    }
    return { strokes: out, width: Math.max(.1, x - .2) };
  }

  function resample(pts, step) {
    const o = [pts[0].slice()]; let rest = 0;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let d = step - rest;
      while (d <= L) { o.push([a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L]); d += step; }
      rest = L - (d - step);
    }
    o.push(pts[pts.length - 1].slice()); return o;
  }

  // Build all bristle paths once, then paint any part of them
  function build(text, h, opt) {
    const r = rng(opt.seed || hash(text)), lay = layout(text, r, opt.small), w = h * (opt.weight || .20), step = Math.max(2, h * .024), strokes = [];
    let total = 0;
    for (const s of lay.strokes) {
      const jit = h * .012, p = resample(s.map(q => [q[0] * h + (r() - .5) * jit, q[1] * h + (r() - .5) * jit]), step), n = p.length;
      if (n < 3) p.splice(1, 0, [(p[0][0] + p[n - 1][0]) / 2, (p[0][1] + p[n - 1][1]) / 2]);
      const N = [];
      for (let i = 0; i < p.length; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; N.push([-(b[1] - a[1]) / L, (b[0] - a[0]) / L]); }
      const n1 = p.length, m = Math.max(12, Math.round(w / Math.max(.8, h * .0085))), bris = [], tone = r() * 7 | 0;
      // paint body: a ragged ribbon that thins out where the brush lifts
      const rag = [], half = w * .5; let ra = 0, rb = 0;
      for (let i = 0; i < n1; i++) { ra = ra * .45 + (r() - .5) * w * .13; rb = rb * .45 + (r() - .5) * w * .13; const e = Math.min(1, i / 1.5 + .55) * Math.min(1, (n1 - 1 - i) / 3 + .35); rag.push([half * .86 * e + ra, half * .86 * e + rb]); }
      for (let j = 0; j < m; j++) {
        const u = j / (m - 1) - .5, edge = Math.abs(u) * 2, off = u * w * 1.02 + (r() - .5) * w * .03;
        const start = Math.floor(r() * r() * (1 + edge * 5)), end = n1 - 1 - Math.floor(r() * (1 + edge * 5) + r() * n1 * .05), vis = new Int8Array(n1);
        let on = r() < .5 + edge * .4, dry = edge > .8 ? .5 : .16;
        for (let i = start; i <= end; i++) { const late = i / n1; if (r() < (on ? .10 + dry * .3 : .16)) on = !on; const gap = !on && edge < .86 && r() < .012 + Math.max(0, late - .55) * .13; vis[i] = gap ? 2 : on ? 1 : 0; }
        bris.push({ off, vis, c: r() < .5 ? tone : (r() * PINK.length) | 0, lw: Math.max(.8, w / m * (1.0 + r() * 1.1)), wob: r() * 6.28 });
      }
      p.rag = rag; p.tone = tone;
      strokes.push({ p, N, bris, t0: total, len: p.length }); total += p.length + 4;
    }
    return { strokes, total, width: lay.width * h, h, w, colors: opt.colors || PINK };
  }

  function paint(ctx, B, from, to) {
    ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
    for (const s of B.strokes) {
      const a = Math.max(0, Math.floor(from - s.t0)), b = Math.min(s.len - 1, Math.floor(to - s.t0)); if (b <= a) continue;
      ctx.beginPath();
      for (let i = a; i <= b; i++) { const g = s.p.rag[i][0]; ctx[i === a ? 'moveTo' : 'lineTo'](s.p[i][0] + s.N[i][0] * g, s.p[i][1] + s.N[i][1] * g); }
      for (let i = b; i >= a; i--) { const g = s.p.rag[i][1]; ctx.lineTo(s.p[i][0] - s.N[i][0] * g, s.p[i][1] - s.N[i][1] * g); }
      ctx.closePath(); ctx.fillStyle = B.colors[s.p.tone % B.colors.length]; ctx.fill();
      for (const erase of [false, true]) for (const q of s.bris) {
        ctx.beginPath(); let pen = false, any = false;
        for (let i = a; i <= b; i++) {
          if (q.vis[i] !== (erase ? 2 : 1)) { pen = false; continue; }
          const o = q.off + Math.sin(i * .35 + q.wob) * B.w * .012, x = s.p[i][0] + s.N[i][0] * o, y = s.p[i][1] + s.N[i][1] * o;
          if (pen) { ctx.lineTo(x, y); any = true; } else ctx.moveTo(x, y); pen = true;
        }
        if (!any) continue;
        if (erase) { ctx.globalCompositeOperation = 'destination-out'; ctx.strokeStyle = '#000'; ctx.globalAlpha = .8; ctx.lineWidth = q.lw * .8; } else { ctx.strokeStyle = B.colors[q.c % B.colors.length]; ctx.lineWidth = q.lw; }
        ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      }
    }
  }

  // Put a painted heading inside `el`. Long titles wrap; the real text stays in the page for readers.
  function title(el, text, opt) {
    opt = opt || {};
    const box = opt.width || el.clientWidth || 600, dpr = Math.min(2, window.devicePixelRatio || 1), rot = (opt.rot == null ? -2 : opt.rot) * Math.PI / 180;
    let h = opt.size || 90, lines = [text];
    const wide = t => layout(t, () => .5, opt.small).width;
    if (opt.wrap !== false && wide(text) * h > box * .97 && text.includes(' ')) {
      const words = text.split(' '); let best = null;
      for (let i = 1; i < words.length; i++) { const L = [words.slice(0, i).join(' '), words.slice(i).join(' ')], m = Math.max(wide(L[0]), wide(L[1])); if (!best || m < best.m) best = { L, m }; }
      lines = best.L;
    }
    const mw = Math.max(...lines.map(wide)); h = Math.min(h, box * .95 / (mw + .2));
    const lead = h * 1.32, up = /[\u00c9\u00e9]/.test(text) ? h * .26 : 0, W = Math.ceil(mw * h + h * .5), H = Math.ceil(up + lead * lines.length + h * .18 + Math.abs(Math.sin(rot)) * W);
    const cv = document.createElement('canvas'); cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; if (up) cv.style.marginTop = -up + 'px'; cv.className = 'brush'; cv.setAttribute('aria-hidden', 'true');
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); ctx.translate(h * .18, up + h * .24 + (rot < 0 ? Math.abs(Math.sin(rot)) * W : 0)); ctx.rotate(rot);
    const B = lines.map(t => build(t, h, opt)); let total = 0; B.forEach(b => { b.t0 = total; total += b.total; });
    const span = (a, b) => B.forEach((q, i) => { ctx.save(); ctx.translate(i * h * .16, i * lead); paint(ctx, q, a - q.t0 - 1, b - q.t0); ctx.restore(); });
    if (el) { el.querySelectorAll('canvas.brush').forEach(c => c.remove()); el.appendChild(cv); }
    let done = 0, raf = 0;
    const api = {
      canvas: cv,
      all() { cancelAnimationFrame(raf); span(done, total + 1); done = total + 1; return api; },
      write(ms) { if (done >= total) return api; const t0 = performance.now(), tick = now => { const k = Math.min(1, (now - t0) / ms), to = total * (k * (1.5 - .5 * k)); span(done, to); done = to; if (k < 1) raf = requestAnimationFrame(tick); else api.all(); }; raf = requestAnimationFrame(tick); return api; }
    };
    return api;
  }
  window.Brush = { pigment, title, layout, rng, PINK };
})();
