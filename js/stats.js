/* Who visits: Statcounter (statcounter.com, project "Portfolio"). It notes IP address, rough place, device and pages, and runs only on the real site.
   Its recordings of what visitors do on the screen are kept out: index.html there allows no script of theirs but the counter.
   The site never reloads between its pages, so each page is reported here, once per visit.
   Open the site once with ?me on a device of your own and that device is no longer counted; ?me=0 counts it again. */
(function () {
  const KEY = 'tc-me', q = new URLSearchParams(location.search); let mine = false;
  try { if (q.has('me')) { if (q.get('me') === '0') localStorage.removeItem(KEY); else localStorage.setItem(KEY, '1'); } mine = localStorage.getItem(KEY) === '1'; } catch (e) { mine = q.has('me') && q.get('me') !== '0'; }
  // a word on screen for a few seconds, only for whoever opened the site with ?me
  if (q.has('me')) { const n = document.createElement('p'); n.className = 'own'; n.setAttribute('role', 'status'); addEventListener('load', () => { n.textContent = window.tr(window.SITE.ui[mine ? 'statsOff' : 'statsOn']); document.body.appendChild(n); setTimeout(() => n.remove(), 7000); }); }
  if (mine || location.hostname !== 'asuka-42.github.io' || !window.sc_project) return;

  const S = window.SITE, seen = new Set([location.hash || '#home']), late = []; let ready = false;
  const names = { '#home': 'Home', '#work': 'Work list', '#contact': 'Contact', '#about': 'About me', '#resume': 'Résumé', '#pdf': 'Résumé PDF downloaded' }; S.projects.forEach(p => { names['#work-' + p.id] = 'Project: ' + p.title; });
  // Statcounter reads the title a moment after it is called, so the page's name has to stay up that long, and one report waits for the other
  const HOLD = 400, line = []; let busy = false;
  const send = name => { line.push(name); next(); };
  const next = () => { if (busy || !line.length) return; busy = true; const t = document.title, own = line.shift() + ' | ' + t; document.title = own; try { window._statcounter.record_pageview(); } catch (e) { /* blocked: nothing to do */ } setTimeout(() => { if (document.title === own) document.title = t; busy = false; next(); }, HOLD); };
  const note = id => { if (!names[id] || seen.has(id)) return; seen.add(id); if (ready) send(names[id]); else late.push(names[id]); };

  // The counter comes in after the page, and a page that cannot reach it is none the slower
  let asked = false; const ask = () => { if (asked) return; asked = true; const s = document.createElement('script'); s.async = true; s.src = 'https://www.statcounter.com/counter/counter.js'; s.onload = () => setTimeout(() => { ready = true; late.splice(0).forEach(send); }, HOLD); document.body.appendChild(s); };
  if (document.readyState === 'complete') ask(); else { addEventListener('load', ask); setTimeout(ask, 2000); }

  addEventListener('hashchange', () => note(location.hash || '#home'));
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-dl]')) note('#pdf'); });
  // the parts of the long first page count once somebody stays on them for a moment, not when a click on the menu runs past them
  if (window.IntersectionObserver) { const wait = {}, io = new IntersectionObserver(es => es.forEach(e => { const id = e.target.dataset.seen; clearTimeout(wait[id]); if (e.isIntersecting) wait[id] = setTimeout(() => note(id), 1500); }), { rootMargin: '-40% 0px -40% 0px' }); [['#index', '#work'], ['#end', '#contact'], ['#me', '#about']].forEach(([el, id]) => { const n = document.querySelector(el); if (n) { n.dataset.seen = id; io.observe(n); } }); }
})();
