/* The other pages: project template and Résumé. All of them read from content.js. */
(function () {
  const S = window.SITE, U = S.ui, t = v => window.tr(v), esc = s => window.esc(s), root = document.getElementById('view');
  const para = v => `<p>${esc(t(v))}</p>`, tba = () => `<p class="tba">${esc(t(U.tba))}</p>`;
  const img = (src, alt) => `<img src="${src}" alt="${esc(alt)}" loading="lazy">`;

  function compare(c, name) {
    return `<div class="cmp" style="--x:50%"><img src="${c.b}" alt="${esc(name)}, ${esc(t(U.light))}" draggable="false"><img class="a" src="${c.a}" alt="${esc(name)}, ${esc(t(U.blockout))}" draggable="false"><i class="bar" aria-hidden="true"></i><span class="l">${esc(t(U.blockout))}</span><span class="r">${esc(t(U.light))}</span><input type="range" min="0" max="100" value="50" step="1" aria-label="${esc(t(U.drag))}"></div><p class="cap2">${esc(t(U.drag))}. ${esc(t(U.lightNote))}.</p>`;
  }
  // Player route drawn as a pacing graph: one lane per kind of beat, one node per room
  function beats(str) {
    const B = str.split(' '), key = t(U.beatKey), lane = { c: 44, p: 116, e: 188, s: 188 }, x0 = 118, dx = 45, W = x0 + dx * B.length + 16, P = [[x0 - 22, lane[B[0]]]];
    B.forEach((k, i) => { const x = x0 + dx * i, y = lane[k], n = B[i + 1]; P.push([x + (n ? dx / 2 : 18), y]); if (n && lane[n] !== y) P.push([x + dx / 2, lane[n]]); });
    const Q = P.filter((q, i) => i === 0 || q[0] !== P[i - 1][0] || q[1] !== P[i - 1][1]), lab = [['c', key[1]], ['p', key[2]], ['e', key[3]]];
    return `<div class="beats" tabindex="0" role="img" aria-label="${esc(B.map((k, i) => (i + 1) + ' ' + ({ s: key[0], c: key[1], p: key[2], e: key[3] })[k]).join(', '))}"><svg viewBox="0 0 ${W} 232">${lab.map(([k, v]) => `<path class="lane" d="M${x0 - 22} ${lane[k]}H${W}"/><text x="0" y="${lane[k] + 5}">${esc(v)}</text>`).join('')}<path class="r" d="${window.routePath(Q, 9)}"/><path class="tri" d="M${W - 18} ${lane[B[B.length - 1]] - 8}l15 8l-15 8z"/>${B.map((k, i) => `<circle class="${k}" cx="${x0 + dx * i}" cy="${lane[k]}" r="6.5"/><text class="n" x="${x0 + dx * i}" y="${lane[k] - 15}">${i + 1}</text>`).join('')}</svg></div>`;
  }
  const isText = v => typeof v === 'string' || (v && v.en && !Array.isArray(v.en));
  function content(v, p, label) {
    if (!v) return ''; if (isText(v)) return para(v); let h = v.text ? para(v.text) : ''; if (v.paras) h += v.paras.map(para).join(''); if (v.terms) h += `<dl class="terms">${v.terms.map(([b, x]) => `<dt>${esc(t(b))}</dt><dd>${esc(t(x))}</dd>`).join('')}</dl>`; const alt = t(p.name) + ', ' + t(label), sk = v.image && v.image === p.image && p.image.includes('sketch-');
    if (v.list) h += `<ul class="pts">${v.list.map(x => `<li>${esc(t(x))}</li>`).join('')}</ul>`;
    if (v.steps) h += `<ol class="walk">${v.steps.map(x => `<li>${esc(t(x))}</li>`).join('')}</ol>`;
    if (v.beats) h += beats(v.beats);
    if (v.table) h += `<div class="tb"><table>${v.table.map((r, i) => `<tr>${r.map((c, j) => (i && j ? `<td>${esc(t(c))}</td>` : `<th scope="${i ? 'row' : 'col'}">${esc(t(c))}</th>`)).join('')}</tr>`).join('')}</table></div>`;
    if (v.image) h += `<figure>${img(v.image, alt)}${sk ? `<figcaption>${esc(t(p.caption))}</figcaption>` : ''}</figure>`;
    if (v.images) h += `<div class="pics c${v.images.length === 1 ? 1 : v.cols || 2}${v.big ? ' big' : ''}">${v.images.map(m => `<figure class="${m.wide ? 'wide' : ''}">${img(m.src, m.cap ? t(m.cap) : alt)}${m.cap ? `<figcaption>${esc(t(m.cap))}</figcaption>` : ''}</figure>`).join('')}</div>`;
    if (v.note) h += `<p class="cap2">${esc(t(v.note))}</p>`;
    if (v.link) h += `<p><a class="ext" href="${v.link.url}">${esc(t(v.link.label))} <i class="ar" aria-hidden="true"></i></a></p>`;
    return h;
  }
  function video(v, p) {
    if (!v) return ''; const o = typeof v === 'string' ? { url: v } : v, tail = [o.where, o.length].filter(Boolean).join(', ');
    return `<a class="play" href="${o.url}">${o.poster ? `<span class="pp"><img src="${o.poster}" alt="" loading="lazy"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 4l48 26l-48 26z"/></svg></span>` : ''}<span class="ext">${esc(t(U.video))} <i class="ar" aria-hidden="true"></i></span>${tail ? `<small>${esc(tail)}</small>` : ''}</a>`;
  }
  function project(p) {
    const i = S.projects.indexOf(p), nx = S.projects[(i + 1) % S.projects.length], q = p.sections || {}, hide = p.hide || [], later = [];
    const used = Object.values(q).some(v => v && v.image === p.image), sk = p.image.includes('sketch-');
    const body = S.sections.map(([k, label0]) => {
      if (hide.includes(k)) return ''; const label = (p.rename && p.rename[k]) || label0;
      let h = k === 'video' ? video(p.video, p) : content(q[k], p, label); if (k === 'final' && p.compare) h += compare(p.compare, t(p.name));
      if (!h) { later.push(t(label)); return ''; }
      return `<section class="sec" id="s-${k}"><h3>${esc(t(label))}</h3><div>${h}</div></section>`;
    }).join('');
    const sep = document.documentElement.lang === 'zh-CN' ? '、' : ', ';
    return `<div class="hd"><h1 class="vh">${esc(t(p.name))}</h1><div class="brushbox" data-brush="${esc(p.title)}" data-size="150"></div><p class="kind">${esc(t(p.kind))}</p><p class="lead">${esc(t(p.line))}</p></div>
      ${used && sk ? '' : `<figure class="top${sk ? ' sk' : ''}">${img(p.image, t(p.name))}<figcaption>${esc(t(p.caption))}</figcaption></figure>`}<div class="secs">${body}${later.length ? `<section class="sec empty"><h3>${esc(t(U.later))}</h3><div><p class="tba">${esc(later.join(sep))}</p></div></section>` : ''}</div>
      <p class="nextp"><a href="#work-${nx.id}"><span>${esc(t(U.nextProject))}</span><b>${esc(t(nx.name))}</b></a></p>`;
  }
  const heads = (title, line) => `<div class="hd"><h1 class="vh">${esc(title)}</h1><div class="brushbox" data-brush="${esc(title)}" data-size="150"></div>${line ? `<p class="lead">${esc(t(line))}</p>` : ''}</div>`;
  const VIEWS = {
    resume: () => heads(S.resume.title) + (S.resumeFile ? `<p class="dlp"><a class="dl" data-dl href="${S.resumeFile}" download="${esc(S.resumeFileName)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M6.5 10L12 15.5 17.5 10M4 20.5h16"/></svg>${esc(t(U.download))}</a></p>` : '') + `<div class="secs">${S.resume.rows.map(r => `<section class="sec"><h3>${esc(t(r[0]))}</h3><div><p class="org">${esc(t(r[1]))}</p>${para(r[2])}</div></section>`).join('')}<section class="sec"><h3>${esc(t(U.skillsT))}</h3><div><p>${S.resume.skills.map(s => esc(t(s))).join(', ')}</p></div></section><section class="sec"><h3>${esc(t(U.playedT))}</h3><div>${S.resume.played.map(para).join('')}</div></section><section class="sec${S.resumePdf ? '' : ' empty'}"><h3>${esc(t(U.resume))}</h3><div>${S.resumePdf ? `<p><a class="ext" data-pdf href="${S.resumePdf}">${esc(t(U.pdf))}</a></p>` : tba()}</div></section></div>`
  };

  // The route runs down the left margin of every page, with one ring per section
  function route() {
    const wrap = root.querySelector('.vw'), svg = root.querySelector('svg.route'); if (!wrap || !svg) return;
    const R = wrap.getBoundingClientRect(), W = R.width, H = wrap.scrollHeight, narrow = matchMedia('(max-width: 820px)').matches, x = narrow ? 18 : Math.max(26, Math.round(W * .052)), nav = 92;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px';
    const secs = [...root.querySelectorAll('.sec')], top = root.querySelector('.secs').getBoundingClientRect().top - R.top, hd = root.querySelector('.hd').getBoundingClientRect(), bx = W - (narrow ? 12 : Math.max(16, W * .013)), ye = H - (narrow ? 70 : 96);
    const P = [[bx, -4], [bx, nav + 26], [x, nav + 26], [x, ye], [narrow ? x + 30 : W * .27, ye]];
    let s = `<path class="r" d="${window.routePath(P, 24)}"/><path class="tri" d="M${P[4][0]} ${ye - 11}l19 11l-19 11z"/>`;
    for (const e of secs) { const r = e.getBoundingClientRect(); s += `<circle class="${e.classList.contains('empty') ? 'e' : ''}" cx="${x}" cy="${r.top - R.top + (narrow ? 34 : 40)}" r="${narrow ? 6.5 : 8.5}"/>`; }
    svg.innerHTML = s;
  }
  let boxes = [];
  window.brushBoxes = (scope, now) => {        // headings write themselves when they come into view
    const list = [...scope.querySelectorAll('.brushbox')].map(el => {
      const size = Math.min(+el.dataset.size, scope.clientWidth * .145), o = { size, width: el.clientWidth, seed: 5 }; if (el.dataset.nowrap != null) { o.wrap = false; o.size = Math.min(size, innerHeight * .118); } if (el.dataset.tone === 'cream') o.colors = ['#d7b484', '#e7c79a', '#c9a470', '#dcbb8c', '#e2c194'];
      return { el, b: window.Brush.title(el, el.dataset.brush, o) };
    });
    if (now || window.CALM || !window.IntersectionObserver) { list.forEach(q => q.b.all()); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); const q = list.find(k => k.el === e.target); if (q) q.b.write(700 + q.el.dataset.brush.length * 55); } }), { threshold: .35 }); list.forEach(q => io.observe(q.el));
  };
  window.Pages = {
    has: h => h === 'resume' || S.projects.some(p => 'work-' + p.id === h),
    show(h) {
      const p = S.projects.find(q => 'work-' + q.id === h), html = p ? project(p) : VIEWS[h]();
      root.innerHTML = `<svg class="route" aria-hidden="true"></svg><div class="vw">${html}<p class="backp"><a href="#home" data-top>${esc(t(U.back))}</a></p></div>`; root.hidden = false; root.dataset.view = p ? 'project' : h;
      window.brushBoxes(root, h !== this.last && false); this.last = h; route(); root.querySelectorAll('img').forEach(i => i.addEventListener('load', route)); if (document.fonts) document.fonts.ready.then(route);
      const pdf = root.querySelector('[data-pdf]');
      if (pdf && S.resumePages) pdf.addEventListener('click', e => {   // the page is laid out here, as a picture of the PDF
        e.preventDefault(); const box = pdf.closest('div'); if (box.querySelector('.cvpage')) return;
        box.insertAdjacentHTML('beforeend', '<div class="cvrow"><div>' + S.resumePages.map((u, i) => `<figure class="cvpage">${img(u, t(U.resume) + ' ' + (i + 1)).replace(' loading="lazy"', '')}</figure>`).join('') + '</div>' + (S.resumeFile ? `<div class="cvdl"><a data-dl href="${S.resumeFile}" download="${esc(S.resumeFileName)}"><i class="drop" aria-hidden="true"></i><span>${esc(t(U.downloadShort))}</span></a></div>` : '') + '</div>'); box.querySelectorAll('img').forEach(i => i.addEventListener('load', route)); route();
      });
      const c = root.querySelector('.cmp'); if (c) { const r = c.querySelector('input'); r.addEventListener('input', () => c.style.setProperty('--x', r.value + '%')); }
    },
    hide() { root.hidden = true; root.innerHTML = ''; }, route
  };
})();
