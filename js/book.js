/* The project book: two paper pages, turned by click, drag, swipe or arrow keys.
   The red route walks across every page and leaves on the right, into the next one. */
(function () {
  const t = v => (v == null ? '' : typeof v === 'string' ? v : v[document.documentElement.lang === 'zh-CN' ? 'zh' : 'en']);
  window.tr = t;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  window.esc = esc;

  // right-angle route with rounded corners
  window.routePath = (P, r) => {
    let d = `M${P[0][0]} ${P[0][1]}`;
    for (let i = 1; i < P.length; i++) {
      const a = P[i - 1], b = P[i], c = P[i + 1]; if (!c) { d += `L${b[0]} ${b[1]}`; break; }
      const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, l2 = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, q = Math.min(r, l1 / 2, l2 / 2);
      d += `L${b[0] - (b[0] - a[0]) / l1 * q} ${b[1] - (b[1] - a[1]) / l1 * q}Q${b[0]} ${b[1]} ${b[0] + (c[0] - b[0]) / l2 * q} ${b[1] + (c[1] - b[1]) / l2 * q}`;
    }
    return d;
  };

  const LIST = window.SITE.groups.flatMap(g => g.items.map(id => ({ ...window.SITE.projects.find(p => p.id === id), group: g.id }))).filter(p => p.book !== false), N = LIST.length, titles = {};
  // the parts of the book: one bookmark each, on its left side (above the page on a phone)
  const PARTS = window.SITE.groups.map(g => ({ g, at: LIST.findIndex(p => p.group === g.id) })).filter(q => q.at >= 0);
  const EXIT = .353;              // where the player path leaves the bottom of the last Medicine frame

  function Book(root) {
    const B = { i: 0, busy: false, root };
    root.innerHTML = '<div class="leafs"><div class="marks" role="group"></div><div class="pg L"></div><div class="pg R"></div><div class="sheet" hidden><div class="pg f"></div><div class="pg b"></div></div></div><div class="turns"><button type="button" class="prev"></button><span class="num"></span><button type="button" class="next"></button></div>';
    const $ = s => root.querySelector(s), leafs = $('.leafs'), L = $('.pg.L'), R = $('.pg.R'), sheet = $('.sheet'), F = $('.pg.f'), K = $('.pg.b'), bp = $('.prev'), bn = $('.next'), num = $('.num'), marks = $('.marks');
    marks.innerHTML = PARTS.map(() => '<button type="button"><i></i><span><b></b></span></button>').join(''); const tabs = [...marks.children]; tabs.forEach((b, k) => b.addEventListener('click', () => B.to(PARTS[k].at)));
    const mark = i => tabs.forEach((b, k) => { const on = PARTS[k].g.id === LIST[i].group; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });

    B.size = () => {
      const vw = root.clientWidth, vh = root.clientHeight, single = vw < 820; B.single = single; root.classList.toggle('single', single);
      if (single) { B.pw = Math.min(vw - 32, 560); B.ph = Math.min(vh - (vh < 720 ? 176 : 206), B.pw * 1.84); } else { const w = Math.min(vw * .86, (vh - 164) * 1.70, 1480); B.pw = Math.round(w / 2); B.ph = Math.round(w / 1.70); }
      B.short = single && B.ph < 600 && B.ph < B.pw * 1.62; B.tiny = B.short && B.ph < 440; root.classList.toggle('short', B.short); root.classList.toggle('tiny', B.tiny); leafs.style.width = (single ? B.pw : B.pw * 2) + 'px'; leafs.style.height = B.ph + 'px'; const room = (vw - B.pw * 2) / 2 - 7; root.classList.toggle('slim', !single && room < 128); root.style.setProperty('--room', Math.round(room) + 'px'); root.style.setProperty('--ph', B.ph + 'px'); for (const k in titles) delete titles[k]; B.fill();
    };
    const y1 = () => Math.round(B.ph * (B.short ? .425 : B.single ? .465 : .865)), plateW = () => Math.round(B.pw * (B.single ? .86 : .84)), plateH = () => Math.round(B.short ? Math.min(plateW() * .60, B.ph * .31) : plateW() * (B.single ? .60 : .82)), plateX = () => Math.round(B.pw * (B.single ? .07 : .08)), plateY = () => Math.round(B.ph * (B.short ? .042 : B.single ? .06 : .085)), own = p => p.ratio ? Math.min(plateH(), Math.round(plateW() / p.ratio)) : plateH(), lower = p => plateY() + Math.round((plateH() - own(p)) * .5);
    function svg(P, ring, tri) { return `<svg class="pr" viewBox="0 0 ${B.pw} ${B.ph}" aria-hidden="true"><path d="${window.routePath(P, 20)}"/>${ring ? `<circle cx="${ring[0]}" cy="${ring[1]}" r="8.5"/>` : ''}${tri ? `<path class="tri" d="M${tri[0] - 8} ${tri[1] - 9}l16 9l-16 9z"/>` : ''}</svg>`; }
    function plate(p) { return `<figure class="plate${p.image.includes('sketch-') ? ' sk' : ''}" style="left:${plateX()}px;top:${lower(p)}px;width:${plateW()}px;height:${own(p)}px"><img src="${p.image}" alt="${esc(t(p.name))}" draggable="false"${p.compare || p.focus ? ` style="object-position:${p.focus || '30% 100%'}"` : ''}></figure>`; }
    function left(i) {
      if (i < 0 || i >= N) return ''; const p = LIST[i], x = plateX() + plateW() * EXIT, y = y1(), b = lower(p) + own(p);
      return plate(p) + `<p class="cap" style="left:${plateX() + (i ? 0 : plateW() * EXIT + 18)}px;top:${b + 9}px">${esc(t(p.caption))}</p>` + svg(i ? [[-2, y], [B.pw + 2, y]] : [[x, b - 1], [x, y], [B.pw + 2, y]]) + `<p class="no">${String(i + 1).padStart(2, '0')}</p>`;
    }
    function text(p, i) {
      const rows = [t(p.kind), t(p.tools), t(p.when)].filter(Boolean).map(s => `<li>${esc(s)}</li>`).join('');
      return `<div class="tx"><h3 class="vh">${esc(t(p.name))}</h3><div class="bt" data-i="${i}"></div><p class="ln">${esc(t(p.line))}</p><ul>${rows}</ul><a class="go" href="#work-${p.id}">${esc(t(window.SITE.ui.open))}</a></div>`;
    }
    function right(i) {
      if (i < 0 || i >= N) return ''; const p = LIST[i], y = y1(), m = Math.round(B.pw * .075), ty = Math.round(B.ph * .085), r = B.pw - m, last = i === N - 1;
      return svg([[-2, y], [m, y], [m, ty], [r, ty], [r, y], [B.pw + 2, y]], [m, Math.round(B.ph * .22)], null) + text(p, i);
    }
    function whole(i) {
      if (i < 0 || i >= N) return ''; const p = LIST[i], y = y1(), x = plateX() + plateW() * EXIT, b = lower(p) + own(p);
      return plate(p) + `<p class="cap" style="left:${plateX() + (i ? 0 : plateW() * EXIT + 14)}px;top:${b + 6}px">${esc(t(p.caption))}</p>` + svg(i ? [[-2, y], [B.pw + 2, y]] : [[x, b - 1], [x, y], [B.pw + 2, y]]) + text(p, i);
    }
    function paintTitles(pg) {      // brush lettering is drawn once per size, then reused
      pg.querySelectorAll('.bt').forEach(el => {
        const i = +el.dataset.i, w = Math.round(B.pw * (B.single ? .84 : .76)), size = B.tiny ? 36 : B.short ? 42 : B.single ? 52 : Math.min(112, B.pw * .165);
        if (!titles[i]) titles[i] = window.Brush.title(null, LIST[i].title, { width: w, size: LIST[i].title.length > 9 && LIST[i].title.includes(' ') ? size * (B.short && LIST[i].title.length > 14 ? .68 : .84) : size, seed: 11 + i }).all().canvas;
        const c = document.createElement('canvas'), o = titles[i]; c.width = o.width; c.height = o.height; c.style.cssText = o.style.cssText; c.getContext('2d').drawImage(o, 0, 0); el.replaceChildren(c);
      });
    }
    const set = (el, html) => { el.innerHTML = html; paintTitles(el); };
    // a long introduction on a small page: first the lines get a little smaller, then the facts below step back, one after the other
    function fit() { leafs.querySelectorAll('.tx').forEach(x => { const go = x.querySelector('.go'); let k = 0; x.className = 'tx'; while (k < 4 && x.clientHeight && go.offsetTop + go.offsetHeight > x.clientHeight + 1) x.className = 'tx fit' + ++k; }); }
    B.fill = () => {
      if (B.single) { set(L, ''); set(R, whole(B.i)); } else { set(L, left(B.i)); set(R, right(B.i)); }
      sheet.hidden = true; fit(); mark(B.i); tabs.forEach((b, k) => { b.querySelector('b').textContent = t(PARTS[k].g.name); }); bp.textContent = t(window.SITE.ui.prev); bn.textContent = t(window.SITE.ui.next); num.textContent = `${B.i + 1} / ${N}`; bp.disabled = B.i === 0; bn.disabled = B.i === N - 1;
      for (const k of [B.i + 1, B.i + 2]) if (LIST[k]) new Image().src = LIST[k].image;
    };
    B.plateRect = () => { const e = (B.single ? R : L).querySelector('.plate'); return e && e.getBoundingClientRect(); };
    B.exitPoint = () => { const r = leafs.getBoundingClientRect(), q = root.getBoundingClientRect(); return [r.right - q.left, r.top - q.top + y1()]; };

    // angle: 0 = the leaf lies on the right, 1 = it has landed on the left
    let ang = 0, dir = 0, raf = 0, goal = 0;     // goal: the page that lies open when the leaf has landed
    function pose(a) { ang = a; sheet.style.transform = `rotateY(${-180 * a}deg)`; const s = Math.sin(Math.PI * a); F.style.setProperty('--sh', (.62 * Math.min(1, a * 1.6)).toFixed(3)); K.style.setProperty('--sh', (.55 * Math.min(1, (1 - a) * 1.6)).toFixed(3)); R.style.setProperty('--sh', (.40 * s * (a < .5 ? 1 : .5)).toFixed(3)); L.style.setProperty('--sh', (.40 * s * (a > .5 ? 1 : .3)).toFixed(3)); }
    function begin(d, to) {
      if (B.busy || (d > 0 && B.i >= N - 1) || (d < 0 && B.i <= 0)) return false; B.busy = true; dir = d; const i = B.i; goal = to == null ? i + d : to; mark(goal);
      if (B.single) { set(K, ''); if (d > 0) { set(F, whole(i)); set(R, whole(goal)); } else { set(F, whole(goal)); } }
      else if (d > 0) { set(F, right(i)); set(K, left(goal)); set(R, right(goal)); } else { set(K, left(i)); set(F, right(goal)); set(L, left(goal)); }
      sheet.hidden = false; fit(); pose(d > 0 ? 0 : 1); return true;
    }
    function settle(done) {
      const to = dir > 0 ? (done ? 1 : 0) : (done ? 0 : 1), from = ang, t0 = performance.now(), dur = window.CALM ? 1 : 260 + 620 * Math.abs(to - from);
      const tick = now => { const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; pose(from + (to - from) * e); if (k < 1) raf = requestAnimationFrame(tick); else { if (done) B.i = goal; B.fill(); pose(0); B.busy = false; if (B.onturn) B.onturn(B.i); } }; raf = requestAnimationFrame(tick);
    }
    B.go = d => { if (begin(d)) settle(true); };
    B.to = i => { if (i !== B.i && begin(i > B.i ? 1 : -1, i)) settle(true); };
    bn.onclick = () => B.go(1); bp.onclick = () => B.go(-1);
    let d0 = null;
    leafs.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button')) return; d0 = { x: e.clientX, y: e.clientY, on: false, t: performance.now() }; });
    window.addEventListener('pointermove', e => {
      if (!d0) return; const dx = e.clientX - d0.x, dy = e.clientY - d0.y;
      if (!d0.on) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return; if (!begin(dx < 0 ? 1 : -1)) { d0 = null; return; } d0.on = true; leafs.classList.add('grab'); }
      const w = B.pw * (B.single ? 1.1 : 1.7), k = Math.min(1, Math.max(0, Math.abs(dx) * ((dx < 0) === (dir > 0) ? 1 : 0) / w)); pose(dir > 0 ? k : 1 - k);
    });
    const up = e => { if (!d0) return; const o = d0; d0 = null; leafs.classList.remove('grab'); if (o.on) { const k = dir > 0 ? ang : 1 - ang; settle(k > .32 || (k > .06 && performance.now() - o.t < 320)); } else if (e.type === 'pointerup' && !B.single) { const r = leafs.getBoundingClientRect(); B.go(e.clientX > r.left + r.width / 2 ? 1 : -1); } };
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    B.size(); return B;
  }
  window.Book = Book;
})();
