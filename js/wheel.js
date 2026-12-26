/* About me: education, internship and the job I want on one screen; below it, on a screen of its own, one wheel of covers.
   The red box on top switches it between games, films and music; each wheel turns only itself: scroll over it,
   click a cover behind, or use the two arrows. */
(function () {
  const S = window.SITE, U = S.ui, A = S.about, { clamp, mix } = window.M, t = v => window.tr(v), esc = s => window.esc(s), $ = s => document.querySelector(s), doc = document.documentElement;
  const me = $('#me'), mods = $('#mods'), tabs = $('#tabs'), panes = $('#panes'), box = tabs.querySelector('.box'), hist = $('#hist'), rail = $('#merail'), DAMP = 3, STEP = 100,      // DAMP: how heavy the wheels are (1 = light). STEP: length of one cover in the scroll area
    TALL = matchMedia('(max-width: 820px), (max-aspect-ratio: 1/1)');               // upright: the cover on top, its name in the middle below it

  /* ---------- stand-in covers: discs, halves, quarters and bars in the colours of the painting ---------- */
  const C = { bone: '#d7d3c7', sand: '#dcbf8f', ochre: '#b57942', red: '#da3124', wine: '#7d1d14', ink: '#17100b' };
  const SETS = [['red', 'bone', 'ink', 'sand'], ['sand', 'ink', 'red', 'bone'], ['ink', 'bone', 'red', 'ochre'], ['bone', 'red', 'ink', 'ochre'], ['wine', 'sand', 'bone', 'red'], ['ochre', 'ink', 'bone', 'wine']];
  function art(seed, cols, rows) {
    let s = seed * 7919 + 13; const r = () => { s = (s * 48271) % 2147483647; return s / 2147483647; }, set = SETS[seed % SETS.length].map(k => C[k]); let h = `<rect width="${cols * 100}" height="${rows * 100}" fill="${set[0]}"/>`, last = '';
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      let k; do k = 'qqhhdrsb-'[r() * 9 | 0]; while (k === last && k !== 'q'); last = k; const c = set[1 + (r() * 3 | 0)], c2 = set[1 + (r() * 3 | 0)], a = (r() * 4 | 0) * 90, X = x * 100, Y = y * 100, turn = `transform="translate(${X} ${Y}) rotate(${a} 50 50)"`;
      h += k === 'q' ? `<path ${turn} fill="${c}" d="M0 0H100A100 100 0 0 1 0 100Z"/>` : k === 'h' ? `<path ${turn} fill="${c}" d="M0 0H100A50 50 0 0 1 0 0Z"/><path ${turn} fill="${c2}" d="M0 50H100A50 50 0 0 1 0 50Z"/>` : k === 'd' ? `<circle cx="${X + 50}" cy="${Y + 50}" r="50" fill="${c}"/>` : k === 'r' ? `<circle cx="${X + 50}" cy="${Y + 50}" r="50" fill="${c}"/><circle cx="${X + 50}" cy="${Y + 50}" r="17" fill="${set[0]}"/>` : k === 's' ? `<rect x="${X}" y="${Y}" width="100" height="100" fill="${c}"/>` : k === 'b' ? `<path ${turn} fill="${c}" d="M0 0H100V28H0ZM0 36H100V64H0ZM0 72H100V100H0Z"/>` : '';
    }
    return `<svg viewBox="0 0 ${cols * 100} ${rows * 100}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${h}</svg>`;
  }

  // how far the next cover shows past the one in front, and how far the ones behind it do, in cover heights
  const FAN = { wide: [.76, .30], poster: [.60, .19], square: [.68, .27] }, GRID = { wide: [5, 3], poster: [2, 3], square: [3, 3] };
  let serial = 3, close = false;      // close: the section is near the screen, so the covers around the front one may load

  /* ---------- the projector: it stands beside the film posters and throws title, director and year on the right ---------- */
  function projector(el) {
    const P = document.createElement('div'), cv = document.createElement('canvas'), cx = cv.getContext('2d'); P.className = 'prj'; P.setAttribute('aria-hidden', 'true'); P.innerHTML = '<img src="assets/prj-body.webp" alt="" draggable="false"><img class="r1" src="assets/prj-reel1.webp" alt="" draggable="false"><img class="r2" src="assets/prj-reel2.webp" alt="" draggable="false">'; cv.className = 'ray'; cv.setAttribute('aria-hidden', 'true');
    el.insertBefore(P, el.querySelector('.cap3')); el.insertBefore(cv, P); const r1 = P.querySelector('.r1'), r2 = P.querySelector('.r2'), SHUT = [0, .28, .16, .62, .74, .92];      // the light when a new film is put in, one value per film frame
    let W = 0, H = 0, ly = 0, mouth = 0, half = .6, ang = 0, raf = 0, last = 0, fr = -1, cut = -99, seen = false; const LIGHT = '238,208,156';
    const dust = Array.from({ length: 34 }, (_, i) => ({ d: ((i * 61) % 100) / 100, a: ((i * 37) % 100) / 50 - 1, s: .5 + ((i * 23) % 10) / 9, v: ((i * 17) % 10) / 10 - .45 }));
    function lay() {
      const m = el.getBoundingClientRect(), p = P.getBoundingClientRect(); if (!p.width) return; const x = p.left - m.left + p.width * .925, narrow = TALL.matches; mouth = p.height * .148; half = narrow ? .54 : .60; W = Math.max(10, Math.round(doc.clientWidth - m.left - x)); H = Math.round(narrow ? p.height * 4.2 : m.height);
      const top = narrow ? p.top - m.top + p.height * .663 - H / 2 : 0; ly = p.top - m.top + p.height * .663 - top; H = Math.min(H, Math.floor(mods.getBoundingClientRect().bottom - m.top - top)); cv.width = W; cv.height = H; cv.style.cssText = `left:${x}px;top:${top}px;width:${W}px;height:${H}px`; paint(0, 1);
    }
    function paint(t, power) {
      cx.clearRect(0, 0, W, H); if (power <= .01) return; const sx = -mouth / Math.tan(half), far = Math.hypot(W - sx, H * .30), n = 46, g = cx.createConicGradient(-Math.PI, sx, ly), at = a => (a + Math.PI) / (2 * Math.PI);
      g.addColorStop(0, `rgba(${LIGHT},0)`); g.addColorStop(at(-half - .012), `rgba(${LIGHT},0)`);
      for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, k = .74 + .14 * Math.sin(u * 9 + t * .5) + .12 * Math.sin(u * 23 - t * .83 + 2) + .08 * Math.sin(u * 51 + t * 1.3), e = 1 - Math.pow(Math.abs(u), 7) * .35; g.addColorStop(at(u * half), `rgba(${LIGHT},${(k * e).toFixed(3)})`); }
      g.addColorStop(at(half + .012), `rgba(${LIGHT},0)`); g.addColorStop(1, `rgba(${LIGHT},0)`); cx.globalCompositeOperation = 'source-over'; cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      cx.globalCompositeOperation = 'lighter'; for (const q of dust) { const d = ((q.d + t * .010 * q.s) % 1 + 1) % 1, a = Math.sin(q.a * 3 + t * q.v * .22) * half * .93, r = d * far, x = sx + Math.cos(a) * r, y = ly + Math.sin(a) * r; cx.fillStyle = `rgba(${LIGHT},${(.42 * q.s).toFixed(2)})`; cx.beginPath(); cx.arc(x, y, .7 + q.s * .8, 0, 7); cx.fill(); }
      cx.globalCompositeOperation = 'destination-in'; const f = cx.createRadialGradient(sx, ly, 0, sx, ly, far), v = cx.createLinearGradient(0, 0, 0, H); for (const [k, o] of [[0, .46], [.10, .35], [.28, .19], [.55, .115], [.8, .055], [1, 0]]) f.addColorStop(k, `rgba(0,0,0,${Math.min(1, o * power).toFixed(3)})`); cx.fillStyle = f; cx.fillRect(0, 0, W, H);
      for (const [k, o] of [[0, 0], [.16, 1], [.84, 1], [1, 0]]) v.addColorStop(k, `rgba(0,0,0,${o})`); cx.fillStyle = v; cx.fillRect(0, 0, W, H); cx.globalCompositeOperation = 'source-over';
    }
    function turn() { r1.style.transform = `rotate(${(ang * 41 / 37).toFixed(3)}rad)`; r2.style.transform = `rotate(${ang.toFixed(3)}rad)`; }
    function tick(now) {
      raf = 0; if (!seen || !el.classList.contains('show')) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; ang += dt * .95; turn();
      const k = Math.floor(now / 1000 * 24); if (k !== fr) { fr = k; const c = Math.floor((now - cut) / 1000 * 18); paint(now / 1000, (c >= 0 && c < SHUT.length ? SHUT[c] : 1) * (1 + .035 * Math.sin(k * 2.4) + .025 * Math.sin(k * 5.3))); } raf = requestAnimationFrame(tick);
    }
    const run = () => { if (!raf && !window.CALM) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    if (window.IntersectionObserver) new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; if (seen) run(); }).observe(el); else seen = true;
    if (window.ResizeObserver) new ResizeObserver(lay).observe(el); P.firstChild.addEventListener('load', lay);
    return { lay, run, cut() { cut = performance.now(); run(); }, wind(d) { ang += d * 2.1; turn(); } };      // wind: the reels turn along with the posters
  }

  function wheel(l, g) {
    const N = l.items.length, round = N >= 6, LAPS = round ? 6 : 1, el = document.createElement('div'), tab = document.createElement('button'); el.className = 'mod'; el.id = 'pane-' + l.id; el.setAttribute('role', 'tabpanel'); el.setAttribute('aria-labelledby', 'tab-' + l.id);
    tab.type = 'button'; tab.id = 'tab-' + l.id; tab.setAttribute('role', 'tab'); tab.setAttribute('aria-controls', el.id); tabs.appendChild(tab);
    el.innerHTML = `<div class="stg"><div class="scr" tabindex="-1"><div class="stick" aria-hidden="true">${l.items.map((it, k) => `<div class="cv ${l.shape}" data-k="${k}"${it.ratio ? ` style="--r:${it.ratio}"` : ''}>${l.shape === 'square' ? '<i class="lp"></i>' : ''}<div class="fr">${it.cover ? `<img data-src="${it.cover}" alt="" draggable="false">` : art(it.art || serial++, ...GRID[l.shape])}</div><i class="dk"></i></div>`).join('')}</div><div style="height:${(N * LAPS - 1) * STEP}px"></div>${Array.from({ length: N * LAPS }, (q, k) => `<i class="sn" style="top:${k * STEP}px"></i>`).join('')}</div></div><div class="cap3"><div class="tx3" aria-live="polite"></div><p class="ud"><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5l9 14H3z"/></svg></button><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19L3 5h18z"/></svg></button></p></div>`;
    panes.appendChild(el); const film = l.projector ? projector(el) : null; if (film) el.classList.add('film'); const scr = el.querySelector('.scr'), cards = [...el.querySelectorAll('.cv')], tx = el.querySelector('.tx3'), [up, down] = el.querySelectorAll('.ud button'), fan = FAN[l.shape];
    let pos = 0, turns = 0, cur = -1, raf = 0, before = 0, held = false, rest = 0, pull = 0;             // turns: full rounds of the wheel that lie before the start of the scroll area; pull: how far a finger holds it out of place
    const goal = () => turns * N + scr.scrollTop / STEP + pull, mod = i => ((i % N) + N) % N;
    function caption(k) {
      const it = l.items[k]; if (film && cur !== k) film.cut(); cur = k; cards.forEach((c, i) => c.classList.toggle('on', i === k));
      const nm = t(it.name || l.blank.name); tx.innerHTML = `<div class="in${[...nm].reduce((n, c) => n + (c > '\u2e80' ? 2 : 1), 0) > 22 ? ' long' : ''}"><p class="num2">${k + 1} / ${N}</p><h4>${esc(nm)}</h4><p>${esc([t(it.by || (it.name ? '' : l.blank.by)), t(it.year)].filter(Boolean).join(t({ en: ', ', zh: '，' })))}</p>${it.note ? `<p class="why">${esc(t(it.note))}</p>` : ''}</div>`;
    }
    function place() {
      let best = 0, bd = 99;
      cards.forEach((e, k) => {
        let d = k - pos; if (round) d = ((d + N / 2) % N + N) % N - N / 2; const a = Math.abs(d); if (a < bd) { bd = a; best = k; } if (close && a < (el.classList.contains('show') ? 4.6 : 2.6)) { const im = e.querySelector('img[data-src]'); if (im) { im.src = im.dataset.src; im.removeAttribute('data-src'); } } if (a > 3.2) { e.style.visibility = 'hidden'; return; }
        const s = Math.sign(d), m = Math.min(a, 1), q = Math.max(0, a - 1), y = s * (m * fan[0] + q * fan[1]) * e.offsetHeight, z = -(m * 170 + q * 120), near = clamp(1 - a * 1.7, 0, 1), dark = a > 2.4 ? mix(.80, 1, clamp((a - 2.4) / .5, 0, 1)) : m * .58 + q * .157;
        e.style.visibility = 'visible'; e.style.zIndex = 60 - Math.round(a * 10); e.style.transform = `translate(-50%, -50%) translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${(-s * (m * 30 + q * 9)).toFixed(2)}deg)`; e.style.setProperty('--d', dark.toFixed(3)); e.style.setProperty('--o', (near * near * (3 - 2 * near)).toFixed(3));
      });
      if (best !== cur) caption(best);
    }
    function tick(now) { raf = 0; const dt = Math.min(.05, Math.max(0, now - before) / 1000 || .016), g = goal(), was = pos; before = now; pos = window.CALM ? g : mix(pos, g, 1 - Math.exp(-dt * (pull ? 14 : 5.2))); if (Math.abs(pos - g) < .0015) pos = g; if (film) film.wind(pos - was); place(); if (pos !== g) raf = requestAnimationFrame(tick); }
    const wake = () => { if (!raf) { before = performance.now(); raf = requestAnimationFrame(tick); } };
    // The wheel has no end, in both directions: after the last cover comes the first, before the first one the last. The scroll area holds six rounds; once it rests, whole rounds are taken out again, unseen.
    // The way back up the page is everywhere beside the covers: the names on the right, the row with the red box, the menu.
    function rewind(keep) { const k = Math.floor(scr.scrollTop / STEP / N + .001) - keep; if (round && k > 0) { turns += k; scr.scrollTop -= k * N * STEP; } }
    const settle = () => { clearTimeout(rest); rest = setTimeout(() => { if (held) settle(); else if (scr.scrollTop / STEP >= 3 * N) rewind(1); }, 160); };
    function to(i) { if (!round) i = clamp(i, 0, N - 1); else if (i < 0) { const k = Math.ceil(-i / N); turns -= k; i += k * N; } else if (i >= N * LAPS) { turns += LAPS - 2; i -= (LAPS - 2) * N; } scr.scrollTop = i * STEP; wake(); }
    const now = () => Math.round(scr.scrollTop / STEP), edge = s => !round && (s < 0 ? scr.scrollTop < 1 : now() >= N - 1), turn = n => { if (n) to(now() + n); };
    scr.addEventListener('scroll', () => { wake(); settle(); }, { passive: true }); up.addEventListener('click', () => to(now() - 1)); down.addEventListener('click', () => to(now() + 1));
    // One movement turns one cover, however hard it was: what rolls on afterwards does not count. Only a long, steady push turns more.
    let dir = 0, when = 0, mouse = false, load = 0, done = 0, mean = 0, peak = 0, low = 0, coast = false, stale = false, last = 0;
    const begin = a => { load = done = 0; mean = peak = a; coast = stale = false; };
    scr.addEventListener('wheel', e => {
      const s = Math.sign(e.deltaY), n = performance.now(); if (!s || e.ctrlKey) return; const a = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 33 : 1), fresh = n - when > 240 || (s !== dir && a > 3); when = n;
      if (fresh) { begin(a); dir = s; mouse = e.deltaMode === 1 || (a >= 50 && !!e.wheelDeltaY && Math.abs(e.wheelDeltaY) % 120 === 0); }
      if (!mods.classList.contains('live')) { stale = true; return; }            // still the movement that brought the page here
      if (!done && !stale && edge(s)) return; e.preventDefault(); if (stale) return;
      if (mouse) load += done || load ? 1 / DAMP : 1;           // the first notch turns a cover, after it every third one of a quick spin
      else {
        mean = mean * .65 + a * .35; peak = Math.max(peak, mean); if (!coast && done && mean < peak * .8) { coast = true; low = mean; }
        if (coast) { low = Math.min(low, mean); if (n - last > 900 && mean > peak * .55) coast = false; else if (n - last < 250 || mean < low * 2 + 8) return; else begin(a); }       // rolling on, until it is pushed again
        if (done && n - last < 420) return;
        load += load < 1 ? a / 16 : a / (170 * DAMP); if (load > 1 && !done) load = 1;
      }
      const k = Math.floor(load + .01) - done; if (k > 0) { done += k; last = n; if (!edge(s)) turn(s * k); }
    }, { passive: false });
    // a finger: the wheel follows it heavily, and lets go to the next cover
    let t0 = null; const live = () => mods.classList.contains('live');
    scr.addEventListener('touchstart', e => { t0 = live() && e.touches.length === 1 ? { y: e.touches[0].clientY, x: e.touches[0].clientX, on: false, v: 0, py: e.touches[0].clientY, pt: e.timeStamp } : null; }, { passive: true });
    scr.addEventListener('touchmove', e => {
      if (!t0) return; const y = e.touches[0].clientY, d = t0.y - y; if (!t0.on) { if (Math.abs(d) < 3 && Math.abs(e.touches[0].clientX - t0.x) < 3) { if (e.cancelable && !edge(Math.sign(d) || 1)) e.preventDefault(); return; } if (Math.abs(e.touches[0].clientX - t0.x) > Math.abs(d) || edge(Math.sign(d)) || !e.cancelable) { t0 = null; return; } t0.on = held = true; }
      e.preventDefault(); const dt = Math.max(1, e.timeStamp - t0.pt); t0.v = t0.v * .5 + (t0.py - y) / dt * .5; t0.py = y; t0.pt = e.timeStamp; const q = d / (100 * DAMP); pull = round ? q : clamp(q, -now() - .15, N - 1 - now() + .15); wake();
    }, { passive: false });
    const lift = e => { if (!t0) return; const o = t0; t0 = null; if (!o.on) return; held = false; const q = pull, d = q * 100 * DAMP; pull = 0; const quick = e.type === 'touchend' && e.timeStamp - o.pt < 80 && Math.abs(o.v) > .25 && Math.sign(o.v) === Math.sign(d); turn(Math.sign(d) * (Math.abs(d) > 34 || (quick && Math.abs(d) > 10) ? Math.max(1, Math.round(Math.abs(q))) : 0)); wake(); settle(); };
    scr.addEventListener('touchend', lift); scr.addEventListener('touchcancel', lift);
    scr.addEventListener('click', e => { const c = e.target.closest('.cv'); if (!c) return; let d = +c.dataset.k - mod(now()); if (round) d = ((d + N / 2) % N + N) % N - N / 2; if (d) to(now() + d); });
    place();
    return { el, tab, place, film, roll() { if (film) { film.lay(); film.run(); } pos = goal() + (window.CALM ? 0 : 1.7); place(); wake(); }, words() { tab.textContent = t(l.name); up.setAttribute('aria-label', t(U.up)); down.setAttribute('aria-label', t(U.down)); caption(cur); }, to, home() { rewind(0); }, get at() { return cur; } };
  }
  const W = A.lists.map(wheel);

  /* ---------- the box: one list at a time ---------- */
  let shown = 0;
  function frame() { const b = W[shown].tab; box.style.left = b.offsetLeft + 'px'; box.style.width = b.offsetWidth + 'px'; }
  function show(g, roll) {
    shown = g; W.forEach((w, i) => { const on = i === g; w.el.classList.toggle('show', on); w.el.inert = !on; w.tab.setAttribute('aria-selected', on); w.tab.tabIndex = on ? 0 : -1; }); frame(); if (roll) W[g].roll();
  }
  W.forEach((w, i) => w.tab.addEventListener('click', () => { if (i !== shown) show(i, true); }));
  tabs.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show((shown + d + W.length) % W.length, true); W[shown].tab.focus(); } });
  show(0);

  const arrive = () => { close = true; W.forEach(w => w.place()); }; if (window.IntersectionObserver) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); arrive(); } }, { rootMargin: '120% 0px' }); io.observe(mods); } else arrive();

  /* ---------- the red route: past the three headings, then through the row of words that the box moves along ---------- */
  let R = null;
  function lay() {
    if (doc.classList.contains('inview')) return; const M = me.getBoundingClientRect(), narrow = innerWidth <= 820, top = 150, x = hist.getBoundingClientRect().left - M.left - (narrow ? 42 : 46), y = e => e.getBoundingClientRect().top - M.top + top, stops = [...hist.querySelectorAll('h3')].map(e => [x, y(e) + e.offsetHeight / 2]);
    const yb = y(tabs) + tabs.offsetHeight / 2, H = M.height + top, ends = W[W.length - 1].tab.getBoundingClientRect().right - M.left, far = tabs.getBoundingClientRect().right - M.left - 20, tail = far > ends + 24, P = [[x, 0], [x, yb], [tail ? far : ends - 12, yb]], end = P[2];
    rail.setAttribute('viewBox', `0 0 ${M.width} ${H}`); rail.style.height = H + 'px'; rail.innerHTML = `<defs><linearGradient id="mg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="120"><stop offset="0" stop-color="#da3124" stop-opacity="0"/><stop offset="1" stop-color="#da3124"/></linearGradient></defs><path class="r" style="stroke:url(#mg)" d="${window.routePath(P, 24)}"/><path class="tri" style="display:${tail ? 'block' : 'none'}" d="M${end[0]} ${end[1] - 11}l19 11l-19 11z"/>` + stops.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${narrow ? 6.5 : 8.5}"/>`).join('');
    const p = rail.querySelector('.r'), L = p.getTotalLength(); p.style.strokeDasharray = L; R = { p, L, bend: yb, yb, top, at: stops.map(s => s[1]), c: [...rail.querySelectorAll('circle')], tri: rail.querySelector('.tri') }; draw();
  }
  function draw() {
    if (!R) return; const r = me.getBoundingClientRect(), vh = innerHeight, head = vh * .92 - r.top + R.top; let l = Math.min(head, R.yb); if (head > R.yb) l = R.bend + (R.L - R.bend) * clamp((head - R.yb) / (vh * .34), 0, 1); if (window.CALM || scrollY + vh > doc.scrollHeight - 4) l = R.L; l = clamp(l, 0, R.L);
    R.p.style.strokeDashoffset = R.L - l; R.c.forEach((c, i) => c.classList.toggle('in', l >= R.at[i] - 3)); R.tri.style.opacity = l > R.L - 4 ? 1 : 0;
    const live = mods.getBoundingClientRect().bottom < vh + 24; if (!live && mods.classList.contains('live')) W.forEach(w => w.home()); mods.classList.toggle('live', live);      // until the wheel is fully on screen the mouse wheel moves the page
  }
  // "Parts of me" in the hand of the big headings, with capitals as tall as those of the type it stands for. Painted at three times the size, so the bristles stay fine
  let hand = null, inked = 0, wrote = false;
  function sign(anew) {
    const pre = $('#pre'), fs = parseFloat(getComputedStyle(pre).fontSize), text = t(A.pre); if (!anew && fs === inked) return; inked = fs; pre.innerHTML = `<span class="vh">${esc(text)}</span>`;
    hand = window.Brush.title(pre, text, { size: fs * .74 * 3, width: 1e5, wrap: false, rot: -1, seed: 5, weight: .185, small: true }); for (const k of ['width', 'height']) hand.canvas.style[k] = parseFloat(hand.canvas.style[k]) / 3 + 'px'; if (wrote || window.CALM || !window.IntersectionObserver) hand.all();
  }
  if (window.IntersectionObserver) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && hand) { io.disconnect(); wrote = true; hand.write(1200); } }, { rootMargin: '0px 0px -12% 0px' }); io.observe(tabs); }
  addEventListener('scroll', draw, { passive: true }); addEventListener('resize', () => { sign(); W.forEach(w => w.place()); frame(); lay(); });

  window.Me = {
    words() {
      const who = $('#myname'); if (who && A.name) who.textContent = t(A.name);
      hist.innerHTML = A.history.map(h => `<li><h3>${esc(t(h.name))}</h3>${h.rows.map(i => { const r = typeof i === 'number' ? S.resume.rows[i] : i; return `<div class="row"><p class="yr">${esc(t(r[0]))}</p><div><p class="org">${esc(t(r[1]))}</p><p>${esc(t(r[2]))}</p></div></div>`; }).join('')}</li>`).join(''); sign(true); W.forEach(w => w.words()); frame(); lay();
    },
    refresh() { sign(); W.forEach(w => w.place()); frame(); lay(); }, wheels: W, show, get shown() { return shown; }
  };
  if (document.fonts) document.fonts.ready.then(() => { frame(); lay(); }); if (window.ResizeObserver) new ResizeObserver(lay).observe(me);
})();
