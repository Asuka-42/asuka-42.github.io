/* The homepage: opening, objects, the camera into the book, the plan that becomes a level,
   the project list and the red route that ties all of it together. */
(function () {
  const S = window.SITE, U = S.ui, { clamp, mix, ss } = window.M, $ = s => document.querySelector(s), doc = document.documentElement;
  const calmMQ = matchMedia('(prefers-reduced-motion: reduce)'); window.CALM = calmMQ.matches;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private window */ } } };
  let lang = store.get('lang') || S.lang; const T = v => window.tr(v);
  const pin = $('#pin'), stage = $('#stage'), canvas = $('#gl'), things = $('#things'), hint = $('#hint'), now = $('#now');
  const G = window.Scene(canvas), BOOKT = 5.90, touch = matchMedia('(hover: none)').matches; let book = null;
  if (!G) doc.classList.add('nogl');

  /* ---------- colour ---------- */
  // One colour in the site is foreign to the painting: the accent. Everything else is sampled from the painting.
  (function () {
    const L = S.look || {}, mean = { title: 0.5007, face: 0.4826, quill: 0.4732, robe: 0.5093 }, rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
    if (G) { for (const n in mean) { const c = n === 'title' && L.title ? L.title : L.accent; if (c) G.tint[n] = [...rgb(c), mean[n]]; } }
    if (L.accent) doc.style.setProperty('--pink', L.accent); if (L.accent) window.Brush.pigment(L.accent);
  })();

  /* ---------- words ---------- */
  const line = (d, c) => `<svg viewBox="0 0 24 24"${c || ''} aria-hidden="true">${d}</svg>`, SIGN = {
    mail: line('<path d="M3 5.5h18v13H3zM3.4 6l8.6 7 8.6-7"/>'),
    phone: line('<path d="M21 16.4v2.7a1.9 1.9 0 0 1-2 1.9C10.700 20.500 3.500 13.300 3 5a1.900 1.900 0 0 1 1.900-2h2.700a1.800 1.800 0 0 1 1.800 1.600c.1.900.3 1.700.6 2.500a1.800 1.800 0 0 1-.4 1.900L8.500 10.100a14.400 14.400 0 0 0 5.400 5.400l1.100-1.100a1.800 1.800 0 0 1 1.900-.4c.8.300 1.600.5 2.500.6a1.800 1.800 0 0 1 1.600 1.800z"/>'),
    wechat: line('<path d="M9.300 15.600a8.600 8.600 0 0 1-2.100-.3L4.500 16.700l.6-2.400A5.700 5.700 0 0 1 2.300 9.500C2.300 6.200 5.400 3.600 9.200 3.600c3.400 0 6.200 2 6.800 4.900M15.700 9.900c3.300 0 6 2.200 6 4.900 0 1.600-.9 3-2.300 3.900l.5 2-2.300-1.200c-.6.1-1.200.2-1.900.2-3.300 0-6-2.200-6-4.900s2.700-4.900 6-4.900zM6.900 8.100v.1M11.500 8.100v.1M13.700 13.500v.1M17.700 13.500v.1"/>'),
    copy: line('<path class="sq" d="M8.500 8.500h12v12h-12zM15.500 8V3.500h-12v12H8"/><path class="ok" d="M4 12.800l5.400 5.400L20.500 6.500"/>', ' class="two"') };
  const HIT = { disc: [290, 412, 146, 118], cart1: [238, 366, 80, 158], cart2: [148, 412, 104, 134], quill: [690, 326, 96, 222], face: [1140, 318, 176, 138], book: [690, 548, 560, 190] };
  // where the ring of each label sits: on the edge of the thing it belongs to
  const TAG = { disc: [423, 436], cart1: [305, 363], cart2: [155, 413], face: [1291, 340], book: [793, 712] }, wide = {};
  const ROWS = [];                         // the lines of the Work list, from top to bottom
  function words() {
    doc.lang = lang === 'zh' ? 'zh-CN' : 'en'; document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T(U[e.dataset.t]); }); document.querySelectorAll('[data-lang]').forEach(b => { b.textContent = T(U.other); b.lang = lang === 'zh' ? 'en' : 'zh-CN'; });
    const part = k => S.groups.find(g => g.id === S.desk[k].group);
    const name = { disc: playing ? U.stop : U.play, face: U.face, book: U.book, cart1: U.projects, cart2: part('cart2').name };
    for (const k in wide) delete wide[k]; for (const k in name) { const b = $('#t-' + k); b.querySelector('span').textContent = T(name[k]); }
    if (G && G.tall) sizes(); $('#t-cart1').href = '#' + part('cart1').hash; $('#t-cart2').href = '#' + part('cart2').hash;
    now.textContent = playing ? T(U.playing) + (S.music.title ? `: ${T(S.music.title)}` : '') : ''; doc.classList.toggle('singing', playing); if (playing) doc.classList.add('sung'); $('.brand').title = T(U.toHome); const bk = $('#back'); if (bk) { bk.title = T(U.toHome); bk.setAttribute('aria-label', T(U.toHome)); bk.querySelector('b').textContent = T(U.home); } $('.brand').setAttribute('aria-label', S.name + ', ' + T(U.home)); $('#mute').title = T(playing ? U.mute : U.unmute); $('#mute').setAttribute('aria-label', $('#mute').title);
    $('#links').innerHTML = [['mail', S.email], ['phone', S.phone], ['wechat', S.wechat]].filter(r => r[1]).map(([k, v]) => `<li><button type="button" class="cp" data-copy="${v}" aria-label="${T(U.copy)} ${T(U[k])} ${v}"><i class="sign">${SIGN[k]}</i><span class="k">${T(U[k])}<small></small></span><span class="v">${v}</span>${SIGN.copy}</button></li>`).join('') + '<li class="told" role="status"></li>';
    ROWS.length = 0; const row = (id, k) => { const p = S.projects.find(q => q.id === id), i = ROWS.push(p) - 1; return `<li><a href="#work-${p.id}" data-i="${i}"><span class="n">${String(k + 1).padStart(2, '0')}</span><b>${window.esc(T(p.name))}</b><span class="k">${window.esc(T(p.kind))}</span><span class="w">${window.esc(T(p.when))}</span></a></li>`; };
    $('#rows').innerHTML = S.groups.map(g => `<li class="part" id="part-${g.id}"><h3>${window.esc(T(g.name))}</h3><ol>${g.items.map(row).join('')}</ol></li>`).join('');
    if (book) book.fill(); window.Me.words();
  }

  // an upright screen leaves room beside the rope for the longest name
  function sizes() { const w = k => $('#t-' + k).querySelector('span').offsetWidth; for (const k of ['cart1', 'cart2', 'disc']) G.fig.lab[k] = w(k) - 9; G.fig.book = w('book'); G.fig.layout(); pin.style.setProperty('--tip', G.fig.spots().book.tag[0] + 'px'); dirty = 3; }

  /* ---------- state of every object ---------- */
  const st = { dawn: 0, warm: 0, pt: [.5, .5], time: 0, seed: 0, wet: -1, quill: 0, wipe: [0, 0, 0, 0], leaves: [], clear: false, boil: { title: 0, face: 0, robe: 0 }, disc: { a: 0, v: 0, up: 0, w: 0, y: 0, rot: 0, size: 1, on: 0 }, cart1: { up: 0, w: 0, y: 0, rot: 0, size: 1, on: 0 }, cart2: { up: 0, w: 0, y: 0, rot: 0, size: 1, on: 0 }, line: { a: 0, drop: 1, b: 0, tail: 0 },
    p: { robe: 0, face: 0, quill: 0, disc: 0, cart1: 0, cart2: 0, title: 0 }, sheet: { on: 0, cover: 0, ink: 0, route: 0, frame: 0, mix: 0, rect: { x: 0, y: 0, w: 1, h: 1 } } };
  const over = {}; let hov = null, held2 = null, lineA = 0, lineT = 0, beadT = 0, gulp = false, idle = 0, turnOf = 0, titleHover = 0, ready = false, introT = -1, introOver = false, dirty = 3, playing = false, tS = 0, poke = {}, fpos = 0, bookHover = 0, sweep = -1, face = { x: .5, y: .5, k: 0 };
  const near = (v, to, rate, dt) => Math.abs(to - v) < .0008 ? to : v + (to - v) * (1 - Math.exp(-dt * rate));

  /* ---------- the record ---------- */
  // The volume runs through the browser's own mixer: iPhones and iPads do not let a page set the volume of a sound, but they do let it mix.
  let audio = null, mix2 = null, gain = null, off = 0; const heard = x => { if (audio) audio.volume = x; };
  function swell(to, sec) {             // from where it is now; it rises gently at first, so that nobody is startled
    clearTimeout(off); clearInterval(swell.t); const from = gain ? gain.gain.value : audio.volume, up = to > from, f = k => from + (to - from) * (up ? Math.pow(k, 1.6) : k * (2 - k));
    if (gain) { const n = mix2.currentTime, c = new Float32Array(65); for (let i = 0; i < 65; i++) c[i] = f(i / 64); gain.gain.cancelScheduledValues(n); try { gain.gain.setValueCurveAtTime(c, n, sec); } catch (e) { gain.gain.setValueAtTime(from, n); gain.gain.linearRampToValueAtTime(to, n + sec); } }
    else { const t = performance.now(); swell.t = setInterval(() => { const k = Math.min(1, (performance.now() - t) / 1000 / sec); heard(clamp(f(k), 0, 1)); if (k === 1) clearInterval(swell.t); }, 60); }
    if (!to) off = setTimeout(() => { if (!playing) audio.pause(); }, sec * 1000 + 80);
  }
  const hush = () => { playing = false; words(); dirty = 3; };
  function start() { const p = audio.play(); if (p && p.catch) p.catch(e => { if (e && e.name === 'NotAllowedError') hush(); }); }
  function toggleMusic() {
    if (!audio) {
      audio = new Audio(); audio.loop = true; audio.preload = 'auto';
      const C = window.AudioContext || window.webkitAudioContext; if (C) { try { mix2 = new C(); gain = mix2.createGain(); gain.gain.value = 0; mix2.createMediaElementSource(audio).connect(gain); gain.connect(mix2.destination); } catch (e) { mix2 = gain = null; } } if (!gain) audio.volume = 0;
      audio.addEventListener('error', hush);
      audio.addEventListener('playing', () => { if (playing && !audio.risen) { audio.risen = true; swell(S.music.level, S.music.fade); } }); audio.src = S.music.src;
    }
    playing = !playing; if (mix2 && mix2.state !== 'running') mix2.resume();
    if (playing) { const going = !audio.paused && audio.readyState > 2; audio.risen = going; if (going) swell(S.music.level, S.music.fade); else start(); } else swell(0, 1.4);
    words(); dirty = 3;
  }

  /* ---------- pointer ---------- */
  document.querySelectorAll('.thing').forEach(b => {
    const k = b.id === 't-quill' ? 'book' : b.id.slice(2), on = () => { if (G && G.tall && hov !== k && k in G.fig.things && introOver && !window.CALM && !held2) G.fig.touch(k); hov = k; over[k] = true; b.classList.add('on'); doc.classList.add('touched'); if (k === 'book') flutter(3); dirty = 3; }, off = () => { over[k] = false; if (hov === k) hov = null; b.classList.remove('on'); dirty = 3; };
    b.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') on(); }); b.addEventListener('pointerleave', off); b.addEventListener('focus', () => { if (b.matches(':focus-visible')) on(); }); b.addEventListener('blur', off);
  });
  $('#t-disc').addEventListener('click', toggleMusic); $('#mute').addEventListener('click', toggleMusic); ['#t-book', '#t-quill'].forEach(q => $(q).addEventListener('click', () => ride(BOOKT)));
  pin.addEventListener('pointermove', e => {
    if (!G) return; if (G.tall) { const r = canvas.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, u = G.fig.uv(X, Y), q = G.titleQuad(); st.pt = u.pt; over.any = e.pointerType !== 'touch'; over.title = over.any && X > q[0][0] && X < q[1][0] && Y > q[0][1] && Y < q[2][1] && tS < .3; if (over.face) { face.x = mix(face.x, clamp(u.face[0], .1, .9), .35); face.y = mix(face.y, clamp(u.face[1], .1, .9), .35); } dirty = 2; return; }
    const r = canvas.getBoundingClientRect(), a = G.at(0, 0), x = (e.clientX - r.left - a[0]) / a[2] / G.PW, y = (e.clientY - r.top - a[1]) / a[2] / G.PH; st.pt = [x, y]; over.any = e.pointerType !== 'touch';
    const q = G.titleQuad(), X = e.clientX - r.left, Y = e.clientY - r.top, c = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2]; const slope = 0; over.title = e.pointerType !== 'touch' && X > q[0][0] && X < q[1][0] && Math.abs(Y - c[1] - slope) < (q[2][1] - q[0][1]) * .5 && tS < .3;
    const F = G.LAYERS.face, fx = (x * G.PW - F[0]) / F[2], fy = (y * G.PH - F[1]) / F[3]; if (over.face) { face.x = mix(face.x, clamp(fx, .1, .9), .35); face.y = mix(face.y, clamp(fy, .1, .9), .35); } dirty = 2;
  });
  pin.addEventListener('pointerleave', () => { over.any = over.title = false; dirty = 3; });
  // a window that is a little too narrow for the desk: drag it sideways
  let pan = null; pin.addEventListener('pointerdown', e => { if (G && !G.tall && G.slack > 30 && tS < .3) pan = { x: e.clientX, p: G.cam.pan, id: e.pointerId }; }); addEventListener('pointermove', e => { if (pan) { const lo = -G.slack - G.ox0, hi = -G.ox0; G.cam.pan = clamp(pan.p + e.clientX - pan.x, lo, hi); if (Math.abs(e.clientX - pan.x) > 12) doc.classList.add('touched'); dirty = 3; } }); ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { pan = null; }));
  // upright: a pull to the side turns the things on the rope. A pull is not a click, so the thing does not open
  let pulled = false, leave = 0; const spot = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  pin.addEventListener('pointerdown', e => { pulled = false; if (G && G.tall && introOver && tS < .2 && !window.CALM && e.button === 0 && G.fig.grab(...spot(e))) { held2 = { x: e.clientX, y: e.clientY, id: e.pointerId }; dirty = 3; } });
  addEventListener('pointermove', e => { if (!held2 || e.pointerId !== held2.id) return; if (Math.hypot(e.clientX - held2.x, e.clientY - held2.y) > 9) { pulled = true; doc.classList.add('touched', 'pulling'); } G.fig.pull(spot(e)[0]); dirty = 3; });
  const loose = e => { if (held2 && e.pointerId === held2.id) { held2 = null; G.fig.drop(); doc.classList.remove('pulling'); dirty = 3; } }; ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, loose));
  // a finger has no hover: the thing answers the moment it is touched
  pin.addEventListener('pointerdown', e => { const b = e.pointerType !== 'mouse' && G && G.tall && introOver && !window.CALM && tS < .3 && e.target.closest('.thing'), k = b && b.id.slice(2); if (k && k in G.fig.things) { G.fig.touch(k); dirty = 3; } });
  things.addEventListener('click', e => {
    if (pulled) { e.preventDefault(); e.stopPropagation(); pulled = false; return; }
    // the page waits a moment before it moves on, so that the answer of the rope can be seen
    const a = e.target.closest('#t-cart1, #t-cart2'); if (!a || !G || !G.tall || window.CALM || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); e.stopPropagation(); const h = a.getAttribute('href'); clearTimeout(leave); leave = setTimeout(() => { if (location.hash === h) go(); else location.hash = h; }, 420);
  }, true); things.addEventListener('dragstart', e => e.preventDefault());
  function flutter(n) { for (let i = 0; i < n; i++) leaves.push({ t: -i * .17 }); }
  const leaves = [];

  /* ---------- opening ---------- */
  const LINE_T = 3.3; if (!window.CALM) doc.classList.add('dripping');      // the button shows its name once the drop has landed
  const PLAY = { cart1: [.7, .95], cart2: [.92, 1.17], disc: [1.14, 1.39], robe: [.5, 1.75], face: [1.45, 1.85], quill: [1.65, 2.0], title: [1.85, 2.85] };
  let hung = false; const hang = () => { hung = true; if (!window.CALM && scrollY < 40) G.fig.wind(2.6); };      // the rope comes in wound up and turns back
  function finishIntro() { if (introOver) return; introOver = true; introT = 99; for (const k in st.p) st.p[k] = 2; st.dawn = 1; if (G && G.tall && !hung) hang(); doc.classList.add('awake'); store.set('seen', '1'); dirty = 3; if (!window.CALM && scrollY < 40 && !(G && G.tall)) [['disc', 900], ['cart1', 1160], ['cart2', 1420], ['book', 1700]].forEach(([k, d]) => setTimeout(() => { if (tS < .1) { poke[k] = 1; if (k === 'book') flutter(2); dirty = 3; } }, 350 + d)); }
  $('#skipintro').addEventListener('click', finishIntro); ['wheel', 'touchmove', 'keydown'].forEach(n => addEventListener(n, () => { if (ready && introT > .15) finishIntro(); }, { passive: true }));

  /* ---------- plan -> blockout -> light, frame by frame ---------- */
  const NF = 64, frames = [], slot = [{ n: 'slot0', i: -1 }, { n: 'slot1', i: -1 }]; let loading = false;
  function loadFrames() {
    if (loading || !G) return; loading = true; const step = innerWidth < 700 ? 2 : 1, order = []; for (const s of [16, 8, 4, 2, 1]) for (let i = 0; i < NF; i += s) if (i % step === 0 && !order.includes(i)) order.push(i); order.splice(1, 0, NF - 1);
    let k = 0; const nextOne = () => { if (k >= order.length) return; const i = order[k++], im = new Image(); im.decoding = 'async'; im.onload = () => { frames[i] = im; dirty = 2; nextOne(); }; im.onerror = nextOne; im.src = `assets/level/f${String(i).padStart(2, '0')}.webp`; }; for (let q = 0; q < 6; q++) nextOne();
  }
  const have = i => { for (let d = 0; d < NF; d++) { if (frames[i - d]) return i - d; if (frames[i + d]) return i + d; } return -1; };
  function showFrame(f) {
    const a = have(clamp(Math.round(f), 0, NF - 1)); if (a < 0) return; const f0 = Math.floor(f), f1 = Math.min(NF - 1, f0 + 1); let x = frames[f0] ? f0 : a, y = frames[f1] ? f1 : a, m = x === y ? 0 : ss(.25, .75, f - f0);
    for (const n of [x, y]) if (!slot.some(s => s.i === n)) { const s = slot.find(q => q.i !== x && q.i !== y); G.upload(s.n, frames[n]); s.i = n; }
    G.tex.fa = G.tex[slot.find(s => s.i === x).n]; G.tex.fb = G.tex[slot.find(s => s.i === y).n]; st.sheet.mix = m; for (const d of [2, 3]) { const q = frames[Math.round(f) + d]; if (q && q.decode && !q.warm) { q.warm = 1; q.decode().catch(() => 0); } }
  }

  /* ---------- scroll ---------- */
  const vh = () => pin.clientHeight || innerHeight; let auto = 0;
  const PACE = .6;                          // speed of the ride after a click on the book: 1 takes 6.4 seconds, .6 takes 10.7
  // The pace of the ride at each point. Until the book faces the reader it runs 1.5 times as fast, and faster still while the red line goes up to the plan;
  // then it nearly waits while the line is drawn through the plan (see ROUTE); where the walls rise out of the plan it runs 30 percent slower
  const rise = p => { const [f, q, w] = G.tall ? [1.36, .82, .786] : [1.75, .55, .89]; return (1 + .5 * (1 - ss(f - .3, f, p))) * (1 + .3 * (1 - ss(q - .1, q + .1, p))) * (1 - .3 * ss(1.9, 2.1, p) * (1 - ss(2.95, 3.15, p))) * (1 - w * ss(f, f + .08, p) * (1 - ss(2.02, 2.12, p))); };
  function ride(to) {                       // the camera ride: scrolls by itself, any input takes over
    const y0 = scrollY, y1 = stage.offsetTop + to * vh(); if (window.CALM) { scrollTo(0, y1); return; } const d = 1000 / PACE * clamp(Math.abs(y1 - y0) / vh() * 1.12, 1.2, 6.4), id = ++auto; let u = 0, was = performance.now();
    const stop = () => { auto++; }; ['wheel', 'touchstart', 'keydown'].forEach(n => addEventListener(n, stop, { passive: true, once: true }));
    const step = n => { if (id !== auto) return; u += clamp(n - was, 0, 100) * rise((scrollY - stage.offsetTop) / vh()); was = n; const k = Math.min(1, u / d), e = k < .5 ? 2 * k * k * (1.15 - .3 * k) : 1 - Math.pow(-2 * k + 2, 2) / 2 * (1.15 - .3 * (1 - k)); scrollTo(0, y0 + (y1 - y0) * e); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
  }
  addEventListener('scroll', () => { dirty = 3; }, { passive: true });

  /* ---------- one frame ---------- */
  let last = 0, boilT = 0;
  function loop(n) {
    requestAnimationFrame(loop); const dt = clamp((n - last) / 1000, 0, .05); last = n; if (!ready || document.hidden || doc.classList.contains('inview')) return;
    const V = vh(), t = (scrollY - stage.offsetTop) / V; if (t > 7.4 && tS > 7) return; tS = window.CALM ? t : near(tS, t, 9, dt); st.time += dt; const sh = st.sheet; let live = Math.abs(t - tS) > .0006;
    // opening
    if (!introOver) { introT += dt; const q = introT; live = true; st.dawn = ss(0, 1.15, q); for (const k in PLAY) st.p[k] = q <= PLAY[k][0] ? 0 : (q - PLAY[k][0]) / (PLAY[k][1] - PLAY[k][0]) * 1.06; st.boil.title = 0; if (G.tall && !hung && q > PLAY.cart1[0]) hang(); if (q > 2.9) finishIntro(); }
    const act = introOver && tS < .5;
    // record
    const D = st.disc, dv = playing ? 1.75 : over.disc && act ? .8 : 0; if (poke.disc) D.v = 1.1; D.v = near(D.v, dv, dv > D.v ? 3 : 1.6, dt); D.a = (D.a + D.v * dt) % 6.28318; if (D.v > .002) live = true;
    // The three cut-outs move like stop-motion: twelve pictures a second, next to a painting that never moves.
    // One of them hops now and then, the one under the pointer lifts and wobbles.
    if (act && !window.CALM && !hov && !held2) { idle += dt; if (idle > (G.tall ? 6 : 3.4)) { idle = 0; const c = ['disc', 'cart1', 'cart2'][turnOf++ % 3]; if (G.tall) G.fig.touch(c, .32); else poke[c] = 1; } } else idle = Math.min(idle, 1.5);
    if (G.tall && tS < 1.2 && hung && G.fig.step(dt)) live = true;
    const step = Math.floor(st.time * 12); if (!G.tall) ['disc', 'cart1', 'cart2'].forEach((c, i) => {
      const k = st[c], on = over[c] && act, side = i === 1 ? -1 : 1; if (poke[c]) { k.w = 5.2; poke[c] = 0; } k.w += ((on ? 1 : 0) - k.up) * 190 * dt; k.w *= Math.exp(-dt * 11); k.up += k.w * dt; if (Math.abs(k.w) < .004 && Math.abs((on ? 1 : 0) - k.up) < .002) { k.w = 0; k.up = on ? 1 : 0; } else live = true;
      const land = clamp(st.p[c], 0, 1), fall = 1 - land; k.on = st.p[c] > 0 ? 1 : 0; if (on || (c === 'disc' && playing)) live = true;
      if (k.step !== step || window.CALM) { k.step = step; const wob = on ? Math.sin(step * 2.4) * .022 : c === 'disc' && playing ? Math.sin(step * 1.3) * .012 : 0; k.y = Math.max(0, k.up) * 13 + fall * fall * 150; k.rot = side * (-.05 * k.up + fall * .22) + wob; k.size = 1 + .055 * Math.max(0, k.up); }
    });
    // face: the paint is dragged aside, never far enough, then painted back
    face.k = near(face.k, over.face && act ? .52 : 0, over.face ? 7 : 3, dt); st.wipe = [face.x, face.y, .24, face.k]; st.boil.face = 0; if (face.k > .002) live = true;
    // under the pointer the book rises a little and turns a few leaves. Its page stays empty: the plan is drawn only after a click or a scroll
    poke.book = 0; bookHover = near(bookHover, over.book && act ? 1 : 0, 5, dt); if (bookHover > .004) live = true;
    // the pen draws the red line: first to the label, then, once the ride has begun, into the plan
    // It is a liquid (see scene.js): blood from the sword on upright screens, ink from the pen on wide ones. It falls and becomes the ring of the button; once somebody really leaves the picture it hurries; a touch that moves the page a little changes nothing
    if ((introOver || introT > 2.1) && lineA < 1) { lineT = window.CALM ? 9 : lineT + dt * (1 + 5 * ss(.14, .5, tS)); lineA = Math.min(1, lineT / LINE_T); if (lineT > (G.tall ? 2.3 : 2.45)) doc.classList.remove('dripping'); live = true; } if (!loading && introOver && (lineA === 1 || tS > .04)) loadFrames();       // not while the drop falls: a tablet would stutter
    st.line.t = lineT; const writing = lineT > 0 && lineT < .8 ? 1 - lineT / .8 : 0;
    // on wide screens a small drop runs down the line now and then, into the ring
    if (act && lineA === 1 && !G.tall && !window.CALM) { beadT += dt; if (beadT > 4.6) beadT = 0; st.line.bead = beadT < .8 ? beadT * beadT / .64 : 0; if (beadT < .95) live = true; const g = beadT > .72 && beadT < 1.2; if (g !== gulp) { gulp = g; $('#t-book').classList.toggle('gulp', g); } } else st.line.bead = 0; st.quill = (Math.sin(st.time * 11) * .014 + Math.sin(st.time * 6.1 + 1) * .012) * writing;
    // scroll stages
    const k = tS, tall = G.tall, eye = tall ? eye0(k) : ss(.06, 1.75, k), lean = tall ? eye : Math.max(eye, .17 * bookHover); const plate = ss(4.55, 5.45, k);
    sh.on = tall ? ss(.03, .14, k) : Math.max(ss(.03, .14, k), ss(.02, .2, bookHover)); sh.cover = ss(.6, 1, eye); sh.ink = tall ? clamp((k - .62) / .72, 0, 1) : clamp((k - .3) / .85, 0, 1); sh.route = routeAt(k, ROUTE[tall ? 'tall' : 'wide']); st.line = { t: lineT, bead: st.line.bead, a: lineA, drop: 1 - ss(.05, .3, k), b: tall ? clamp((k - .82) / .42, 0, 1) : ss(.2, .55, k), tail: ss(1.4, 1.95, k) };
    if (k > .3) st.quill += Math.sin(k * 60) * .012 * (1 - ss(.9, 1.3, k)) * ss(.3, .5, k);
    let f = clamp((k - 2.1) / 2.05, 0, 1); f = f * f * (3 - 2 * f) * .35 + f * .65; const want = f * (NF - 1), still = Math.abs(t - tS) < .002, tgt = still ? Math.round(want) : want; fpos = window.CALM ? (want < 6 ? 0 : want < 50 ? 20 : 63) : near(fpos, tgt, 16, dt); if (Math.abs(fpos - tgt) > .004) live = true; sh.frame = fpos; if (fpos > .02) showFrame(fpos);
    // full view -> plate in the book
    const full = fit(); let r = full; st.clear = plate > 0 && sh.cover > .994; if (st.clear) { const q = book.plateRect(), o = pin.getBoundingClientRect(); if (q) { const rot = plate; r = { x: mix(full.x, q.left - o.left, rot), y: mix(full.y, q.top - o.top, rot), w: mix(full.w, q.width, rot), h: mix(full.h, q.height, rot) }; const ar = 16 / 9, qa = q.width / q.height; if (Math.abs(qa - ar) > .01) { canvas.style.clipPath = plate > .01 ? `inset(${mix(0, q.top - o.top, ss(0, 1, plate))}px ${mix(0, o.right - q.right, ss(0, 1, plate))}px ${mix(0, o.bottom - q.bottom, ss(0, 1, plate))}px ${mix(0, q.left - o.left, ss(0, 1, plate))}px)` : ''; if (qa < ar) { r.w = mix(full.w, q.height * ar, rot); r.x = mix(full.x, q.left - o.left + (q.width - q.height * ar) * .30, rot); } else { r.h = mix(full.h, q.width / ar, rot); r.y = mix(full.y, q.bottom - o.top - q.width / ar, rot); } } } } else canvas.style.clipPath = '';
    sh.rect = r; G.look(lean, r); const inBook = k > 5.42; canvas.style.visibility = inBook ? 'hidden' : 'visible'; book.root.style.opacity = ss(4.62, 5.25, k); book.root.classList.toggle('live', inBook); book.root.style.visibility = k > 4.5 ? 'visible' : 'hidden'; exitLine(ss(5.38, 5.95, k));
    // leaves, title, light under the pointer
    for (const q of leaves) q.t += dt / .85; while (leaves.length && leaves[0].t > 1) leaves.shift(); st.leaves = tS < .6 ? leaves.filter(q => q.t > 0).map(q => { const x = clamp(q.t, 0, 1); return x * x * (3 - 2 * x); }) : []; if (leaves.length) live = true;
    titleHover = near(titleHover, over.title && act ? 1 : 0, 6, dt); st.boil.title = titleHover * .0042; if (titleHover > .01) { live = true; boilT += dt; if (boilT > .14) { boilT = 0; st.seed = (st.seed + 1) % 97; } if (sweep < 0) sweep = 0; } if (sweep >= 0) { sweep += dt / 1.5; st.wet = sweep; if (sweep > 1.2) { sweep = titleHover > .3 ? -.25 : -1; st.wet = -1; } live = true; }
    st.warm = near(st.warm, over.any && act ? 1 : 0, 3, dt); if (st.warm > .002 && st.warm < .998) live = true;
    if (live) dirty = 2; if (dirty > 0) { dirty--; if (!inBook) G.render(st); place(k); }
  }
  // how far the red line has got through the plan, by scroll position: during the ride it moves at one even speed, four seconds in all
  const ROUTE = { wide: [[.55, 0], [.838, .087], [1.125, .162], [1.413, .23], [1.7, .303], [1.75, .321], [1.77, .331], [1.79, .345], [1.81, .365], [1.83, .397], [1.87, .495], [1.92, .629], [1.98, .796], [2.03, .947], [2.07, 1]], tall: [[1.22, 0], [1.29, .022], [1.36, .047], [1.4, .07], [1.44, .108], [1.5, .193], [1.62, .373], [1.8, .632], [1.95, .841], [2.03, .963], [2.07, 1]] };
  const routeAt = (k, R) => { if (k <= R[0][0]) return 0; for (let i = 1; i < R.length; i++) if (k < R[i][0]) return R[i - 1][1] + (R[i][1] - R[i - 1][1]) * (k - R[i - 1][0]) / (R[i][0] - R[i - 1][0]); return 1; };
  const eye0 = k => ss(0, 1.36, k) * .62 + clamp(k / 1.36, 0, 1) * .38;       // upright: the picture follows the finger almost one to one
  function fit() { const w = G.vw, h = G.vh; if (G.tall) { const fw = w * 1.15; return { x: (w - fw) * .42, y: h * .5 - fw * 9 / 32, w: fw, h: fw * 9 / 16 }; } const s = Math.max(w / 16, h / 9); return { x: (w - 16 * s) / 2, y: (h - 9 * s) / 2, w: 16 * s, h: 9 * s }; }

  /* ---------- real buttons that follow the picture ---------- */
  function place(k) {
    const on = k < .42 && introOver; things.style.display = on ? '' : 'none'; doc.classList.toggle('away', k > .12); doc.classList.toggle('stepping', k > 2.04 && k < 4.7); doc.classList.toggle('lit', k > 3.9 && k < 4.75);
    if (on && G.tall) { const o = G.fig.spots(), W = pin.clientWidth; for (const id in o) { const q = o[id], e = $('#t-' + id), sp = e.firstElementChild; e.style.transform = `translate(${q.r[0]}px,${q.r[1]}px)` + (q.turn ? ` rotate(${q.turn}rad)` : ''); e.style.width = q.r[2] + 'px'; e.style.height = q.r[3] + 'px'; if (sp && q.tag) { const w = wide[id] || (wide[id] = sp.offsetWidth), x = Math.min(q.tag[0], W + 3 - w); sp.style.left = x - q.r[0] - (id === 'book' ? 9 : 0) + 'px'; sp.style.top = q.tag[1] - q.r[1] + 'px'; sp.classList.remove('cut'); } } }
    else if (on) for (const id in HIT) { const h = HIT[id], a = G.at(h[0], h[1]), b = G.at(h[0] + h[2], h[1] + h[3]), e = $('#t-' + id), q = TAG[id], g = q && (id === 'book' ? G.deskAt(q[0], q[1]) : G.at(q[0], q[1] - (st[id] && st[id].y || 0))), sp = e.firstElementChild; e.style.transform = `translate(${a[0]}px,${a[1]}px)`; e.style.width = b[0] - a[0] + 'px'; e.style.height = b[1] - a[1] + 'px'; if (g) { sp.style.left = g[0] - a[0] - (id === 'book' ? 9 : 0) + 'px'; sp.style.top = g[1] - a[1] + 'px'; if (id !== 'book') { const w = wide[id] || (wide[id] = sp.offsetWidth), x0 = g[0] - (id === 'cart2' ? w * .5 : 9); sp.classList.toggle('cut', x0 < 0 || x0 + w > pin.clientWidth); } } }
    const q = k < 2.1 ? 0 : fpos / (NF - 1), li = $('#steps').children; $('#steps').style.setProperty('--k', clamp(q, 0, 1)); li[0].classList.toggle('on', q < .16); li[1].classList.toggle('on', q >= .16 && q < .82); li[2].classList.toggle('on', q >= .82);
  }

  /* ---------- the red route through the page ---------- */
  let LR = null; const main = $('#main'), route = $('#route');
  function exitLine(k) { const p = $('#exit path'); if (!LR) return; if (LR.k === k) return; LR.k = k; p.style.strokeDasharray = LR.el; p.style.strokeDashoffset = LR.el * (1 - k); }
  function layRoute() {
    if (!book || doc.classList.contains('inview')) return; const M = main.getBoundingClientRect(), W = M.width, P = pin.clientHeight, e = book.exitPoint(), narrow = W < 820, x0 = Math.min(W - 14, e[0] + (narrow ? 12 : 34));
    const ex = $('#exit'); ex.setAttribute('viewBox', `0 0 ${W} ${P}`); const ep = ex.firstElementChild; ep.setAttribute('d', window.routePath([[e[0] - 2, e[1]], [x0, e[1]], [x0, P + 2]], 20)); LR = { el: ep.getTotalLength(), k: -1 };
    const y = el => el.getBoundingClientRect().top - M.top, top = stage.offsetTop + stage.offsetHeight, H = main.offsetHeight, stops = [...document.querySelectorAll('#rows h3, #rows a')], ix = $('#index'), foot = $('#end'), rx = $('#rows').getBoundingClientRect().left - M.left + (narrow ? 8 : 12);
    const yi = y(ix) + (narrow ? 44 : 70), yl = y($('#rows')) + $('#rows').offsetHeight, fy = y(foot), fh = foot.offsetHeight, bg = Math.max(W, fh * 1760 / 1167), hemX = bg * .066, hemY = fy + bg * 1167 / 1760 * .231;
    const pts = [[x0, top - 2], [x0, yi], [rx, yi], [rx, yl + 46], [hemX, yl + 46], [hemX, hemY]]; if (Math.abs(rx - hemX) < 24) pts.splice(3, 3, [rx, hemY]);
    route.setAttribute('viewBox', `0 0 ${W} ${H}`); route.style.height = H + 'px'; const rp = route.querySelector('.r'); rp.setAttribute('d', window.routePath(pts, 24)); LR.L = rp.getTotalLength(); LR.top = top; LR.bottom = hemY; rp.style.strokeDasharray = LR.L; route.querySelectorAll('circle, .spur').forEach(c => c.remove());
    // every project is a ring on the route; each part of Work is a branch that leads to its heading
    const node = (tag, a) => { const c = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in a) c.setAttribute(k, a[k]); route.appendChild(c); return c; };
    LR.nodes = stops.map(e => { const cy = y(e) + e.offsetHeight / 2; if (e.tagName === 'H3') { const c = node('path', { class: 'spur', d: `M${rx} ${cy}H${e.getBoundingClientRect().left - M.left - 14}` }); c.at = cy; return c; } const c = node('circle', { cx: rx, cy, r: narrow ? 6.5 : 8.5 }); c.dataset.i = e.dataset.i; if (+e.dataset.i === peekI) c.classList.add('hot'); c.at = cy; return c; });
    // length along the path for a given height, so the head of the line keeps pace with the scroll
    LR.map = []; for (let i = 0; i <= 160; i++) { const l = LR.L * i / 160; LR.map.push([l, rp.getPointAtLength(l).y]); } drawRoute();
  }
  function drawRoute() {
    if (!LR || !LR.map) return; const head = scrollY + innerHeight * .66 - main.offsetTop, rp = route.querySelector('.r'); let l = 0; for (const [a, y] of LR.map) if (y <= head) l = a; if (scrollY + innerHeight > doc.scrollHeight - 60 || window.CALM) l = LR.L;
    rp.style.strokeDashoffset = LR.L - l; const py = rp.getPointAtLength(l).y; LR.nodes.forEach(c => c.classList.toggle('in', c.at <= py + 4 && l > 40)); }
  addEventListener('scroll', drawRoute, { passive: true });

  /* ---------- project list: the preview is brushed in ---------- */
  const peek = $('#peek'); let peekI = -1;
  function showPeek(i) { if (i === peekI) return; peekI = i; route.querySelectorAll('circle').forEach(c => c.classList.toggle('hot', +c.dataset.i === i)); if (i < 0) return; const d = document.createElement('div'); d.className = 'pk'; if (ROWS[i].ratio > 4 / 3) d.style.inset = `${50 - 200 / 3 / ROWS[i].ratio}% 0`; d.innerHTML = `<img src="${ROWS[i].image}" alt=""${ROWS[i].focus ? ` style="object-position:${ROWS[i].focus}"` : ''}>`; peek.appendChild(d); requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('in'))); while (peek.children.length > 3) peek.firstChild.remove(); setTimeout(() => { while (d.previousSibling) d.previousSibling.remove(); }, 900); }
  // It always hangs in the middle of the screen: while the list is there, and whenever the mouse touches a line that can be seen.
  // Tablets do not report when a finger has left, so nothing here waits for that: with a finger, the line in the middle of the screen picks the picture.
  let held = null, finger = touch;
  function seePeek() {
    const list = $('#rows'), q = list.getBoundingClientRect(), H = innerHeight, r = held && held.isConnected ? held.getBoundingClientRect() : null, on = q.height > 0 && ((r && r.height > 0 && r.bottom > 0 && r.top < H) || (q.top < H * .56 && q.bottom > H * .44));
    if (on && finger) { let best = 0, d = 1e9; for (const a of list.querySelectorAll('a')) { const b = a.getBoundingClientRect(), k = Math.abs((b.top + b.bottom) / 2 - H / 2); if (k < d) { d = k; best = +a.dataset.i; } } showPeek(best); } else if (on && peekI < 0) showPeek(0);
    peek.classList.toggle('on', on);
  }
  const letGo = () => { held = null; seePeek(); }, hold = a => { held = a; showPeek(+a.dataset.i); seePeek(); };
  addEventListener('pointerdown', e => { finger = e.pointerType !== 'mouse'; if (finger) letGo(); }, { passive: true });
  $('#rows').addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a && e.pointerType === 'mouse') { finger = false; hold(a); } }); $('#rows').addEventListener('pointerleave', letGo);
  $('#rows').addEventListener('focusin', e => { const a = e.target.closest('a'); if (a && a.matches(':focus-visible')) { finger = false; hold(a); } }); $('#rows').addEventListener('focusout', letGo);
  addEventListener('scroll', seePeek, { passive: true }); addEventListener('resize', seePeek); addEventListener('hashchange', letGo);

  /* ---------- pages ---------- */
  let keep = 0, toTop = false;       // toTop: the logo and Home lead to the very top, not to the place where a project was opened
  function go(first) {
    auto++;                                 // opening a page ends the camera ride
    const h = decodeURIComponent(location.hash.slice(1)), inview = doc.classList.contains('inview');
    if (window.Pages.has(h)) { if (!inview) keep = scrollY; finishIntro(); doc.classList.add('inview'); window.Pages.show(h); scrollTo(0, 0); $('#view').setAttribute('tabindex', '-1'); $('#view').focus({ preventScroll: true }); mark(h); return; }
    if (inview) { doc.classList.remove('inview'); window.Pages.hide(); relay(); if (toTop && (h === 'home' || !h)) { sized = size(); scrollTo(0, 0); tS = 0; doc.classList.remove('away'); } else if (!back()) scrollTo(0, keep); toTop = false; }
    const part = S.groups.find(g => g.hash === h); mark(h); if (h === 'work' || h === 'contact' || h === 'about' || part) { finishIntro(); jump(part ? $('#part-' + part.id) : h === 'work' ? $('#index') : h === 'about' ? $('#me') : $('#end'), part ? 90 : 0); window.Me.refresh(); } else if (h === 'home' && !inview && !first) { scrollTo(0, 0); tS = 0; }
    dirty = 3;
  }
  function jump(el, gap) { const y = el.getBoundingClientRect().top + scrollY - (gap || 0); scrollTo(0, y); tS = (scrollY - stage.offsetTop) / vh(); doc.classList.toggle('away', tS > .12); drawRoute(); }
  function mark(h) { document.querySelectorAll('.nav nav a').forEach(a => { const k = a.getAttribute('href').slice(1); a.toggleAttribute('aria-current', k === h || (k === 'work' && (h.startsWith('work-') || S.groups.some(g => g.hash === h)))); }); }
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); toTop = !!a && a.hasAttribute('data-top'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); go(); } });
  addEventListener('hashchange', () => go());
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { lang = lang === 'zh' ? 'en' : 'zh'; store.set('lang', lang); words(); if (doc.classList.contains('inview')) window.Pages.show(decodeURIComponent(location.hash.slice(1))); else layRoute(); }));
  addEventListener('keydown', e => { if (doc.classList.contains('inview')) { if (e.key === 'Escape') location.hash = 'home'; return; } if (tS > 5 && tS < 6.6 && !e.target.closest('input')) { if (e.key === 'ArrowRight') book.go(1); if (e.key === 'ArrowLeft') book.go(-1); } });

  // browsers without 3D have no frame loop, so the bar on top gets its dark ground from the scroll alone
  addEventListener('scroll', () => { if (doc.classList.contains('nogl')) doc.classList.toggle('away', scrollY > innerHeight * .5); }, { passive: true });

  /* ---------- start ---------- */
  let rw = 0; function relay() { if (!G) return; G.resize(); const w = innerWidth; if (w !== rw || Math.abs(book.root.clientHeight - book.h0) > 90) { rw = w; book.h0 = book.root.clientHeight; book.size(); document.querySelectorAll('#main .brushbox').length && window.brushBoxes(main, scrollY > stage.offsetHeight); } layRoute(); doc.classList.toggle('tall', G.tall); if (G.tall) sizes(); if (!got[G.tall]) load(G.tall).then(() => { dirty = 3; }); if (!G.tall) things.querySelectorAll('.thing').forEach(e => { e.style.transform = ''; }); dirty = 3; }
  // After the window has changed its size, or a tablet has been turned, the visitor stays at the place he was looking at.
  const PARTS = [stage, $('#index'), $('#end'), $('#me'), $('#mods')], size = () => innerWidth + ' ' + pin.clientHeight; let seat = null, sized = size(), frozen = false;
  function note() { if (frozen || doc.classList.contains('inview')) return; for (const e of PARTS) { const r = e.getBoundingClientRect(); if (r.top <= 2) seat = [e, Math.max(0, -r.top) / r.height]; } }
  function back() { if (size() === sized) return false; sized = size(); if (!seat) return false; const r = seat[0].getBoundingClientRect(); scrollTo(0, r.top + scrollY + seat[1] * r.height); tS = (scrollY - stage.offsetTop) / vh(); drawRoute(); return true; }
  // a click on a contact copies it. Browsers without the clipboard get the older way, and if that is refused too, the text stays selected
  $('#links').addEventListener('click', async e => {
    const b = e.target.closest('.cp'); if (!b) return; let ok = true;
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch (x) { const r = document.createRange(), g = getSelection(); r.selectNodeContents(b.querySelector('.v')); g.removeAllRanges(); g.addRange(r); try { ok = document.execCommand('copy'); } catch (y) { ok = false; } if (ok) g.removeAllRanges(); }
    if (!ok) return; $('#links').querySelectorAll('.cp').forEach(o => { o.classList.toggle('done', o === b); o.querySelector('small').textContent = o === b ? T(U.copied) : ''; }); $('.told').textContent = T(U.copied) + ' ' + b.dataset.copy;
    clearTimeout(b.t); b.t = setTimeout(() => { b.classList.remove('done'); b.querySelector('small').textContent = ''; }, 2200);
  });
  addEventListener('scroll', note, { passive: true });
  let rt = 0; addEventListener('resize', () => { frozen = true; clearTimeout(rt); rt = setTimeout(() => { if (doc.classList.contains('inview')) window.Pages.route(); else { relay(); back(); } frozen = false; }, 120); });
  const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  // two pictures: Saint Jerome's desk for screens that lie, David for screens that stand. Only the one in use is loaded; the other follows when a tablet is turned
  const A = 'assets/', V2 = A + 'dav/', FLAT = ['ink', 'route', 'paper', 'disc', 'cart1', 'cart2', 'label', 'dbox', 'dcon', 'drec', 'din-box', 'din-con', 'din-rec', 'dend', 'dtail', 'dhand', 'dlabel', 'drope'], got = {};
  const BOTH = [['paper', A + 'med-paper.webp'], ['ink', A + 'med-ink.webp'], ['inkO', A + 'med-ink-order.png'], ['route', A + 'med-line.webp'], ['routeO', A + 'med-line-order.png'], ['title', A + 'title.webp'], ['titleO', A + 'title-order.png']];
  const SETS = { false: [['painting', A + 'painting.jpg'], ['whitequill', A + 'white-quill.jpg'], ['disc', A + 'cut-rec.webp'], ['cart1', A + 'cut-con.webp'], ['cart2', A + 'cut-box.webp'], ['label', A + 'cut-label.webp'], ...['robe', 'face', 'quill'].flatMap(k => [[k, A + k + '.webp'], [k + 'O', A + k + '-order.png']])],
    true: [['dbase', V2 + 'base.jpg'], ...[['shirt', 'shirt'], ['sword', 'blade'], ['face', 'face']].flatMap(([k, f]) => [['d' + k, V2 + f + '.webp'], ['d' + k + 'O', V2 + f + '-order.png']]), ...['hand', 'box', 'con', 'rec', 'in-box', 'in-con', 'in-rec', 'end', 'label', 'tail', 'rope'].map(k => ['d' + k, V2 + k + '.webp'])] };
  const load = tall => { got[tall] = true; return Promise.all(SETS[tall].map(([n, u]) => img(u).then(i => G.upload(n, i, FLAT.includes(n), n === 'drope')))).catch(e => { got[tall] = false; throw e; }); };
  book = window.Book($('#book')); book.h0 = book.root.clientHeight; rw = innerWidth; words(); if (touch) doc.classList.add('touch'); if (G) doc.classList.toggle('tall', G.tall); if (G && G.tall) sizes();
  if (!G) { doc.classList.add('awake'); window.brushBoxes(main); go(true); return; }
  Promise.all([load(G.tall), ...BOTH.map(([n, u]) => img(u).then(i => G.upload(n, i, FLAT.includes(n))))]).then(() => {
    ready = true; doc.classList.add('ready'); introT = 0; if (window.CALM || scrollY > 60 || (location.hash && location.hash !== '#home')) finishIntro(); window.brushBoxes(main); requestAnimationFrame(loop); go(true); layRoute();
    if (document.fonts) document.fonts.ready.then(layRoute);
  }).catch(() => { doc.classList.add('nogl', 'awake'); window.brushBoxes(main); go(true); });
})();
