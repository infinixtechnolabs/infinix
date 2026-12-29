/* Site runtime: navigation, page behaviour, enquiries. Pages themselves come from views.js. */
(function () {
  'use strict';
  const V = self.INFINIX_VIEWS, A = self.INFINIX_ART; let C = self.INFINIX; if (!V || !C) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], body = document.body, app = $('#app');
  const FILE = location.protocol === 'file:', reduced = matchMedia('(prefers-reduced-motion:reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches, saver = !!(navigator.connection && navigator.connection.saveData);
  const ROOT = new URL(body.dataset.root || './', document.baseURI), base = FILE ? ROOT.href : ROOT.pathname; const ctx = { root: base, file: FILE };
  const rel = u => decodeURI(u.pathname).slice(decodeURI(ROOT.pathname).length); const at = u => { const r = V.resolve(rel(u)); if (r.view === 'contact' && new URLSearchParams(u.search).get('type') === 'game') r.div = 'games'; return r; };
  let route = at(location), clean = [], cur = null;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } } };

  $$('link[href]').forEach(l => { l.href = l.href; }); /* pin to full addresses before the URL changes */

  /* ---------- render + navigate */
  function setMeta(m) { document.title = m.title; const s = (q, v) => { const e = $(q); if (e) e.setAttribute('content', v || ''); }; s('meta[name=description]', m.description); s('meta[property="og:title"]', m.title); s('meta[property="og:description"]', m.description); s('meta[name=theme-color]', route.div === 'games' ? '#06080f' : '#f3f6fb'); const c = $('link[rel=canonical]'); if (c && m.canonical) c.href = m.canonical; }
  function render() { const p = V.page(C, ctx, route); route = p.route; clean.forEach(f => f()); clean = []; app.innerHTML = p.html; body.className = p.cls; setMeta(p.meta); start(); }
  const on = (t, e, f, o) => { t.addEventListener(e, f, o); clean.push(() => t.removeEventListener(e, f, o)); };
  function go(url, push = true, y = 0) {
    const u = new URL(url, location.href), r = at(u), from = route.path; if (push) { history.replaceState({ y: scrollY }, ''); history.pushState({ y: 0 }, '', u); }
    const same = from === r.path && !u.search; route = r; if (same && push) { scrollTo({ top: 0 }); return; }
    const swap = () => { document.documentElement.style.scrollBehavior = 'auto'; render(); scrollTo(0, y); document.documentElement.style.scrollBehavior = ''; const m = $('#main'); if (m && push) { m.tabIndex = -1; m.focus({ preventScroll: true }); } if (u.hash) hash(u.hash); };
    if (document.startViewTransition && !reduced) document.startViewTransition(swap); else swap(); track();
  }
  const hash = h => { const e = document.getElementById(h.slice(1)); if (e) { e.scrollIntoView(); if (h === '#main') { e.tabIndex = -1; e.focus({ preventScroll: true }); } } };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const raw = a.getAttribute('href'); if (raw[0] === '#') { e.preventDefault(); menu(false); return hash(raw); }
    const u = new URL(a.href); if (FILE || 'native' in a.dataset || u.origin !== location.origin || !u.pathname.startsWith(ROOT.pathname) || /\.\w+$/.test(u.pathname) && !u.pathname.endsWith('index.html') || rel(u).startsWith('admin')) return;
    e.preventDefault(); menu(false); const gw = a.closest('.gw'); if (gw && a.dataset.side && !reduced && innerWidth > 860) { gw.classList.add('go-' + a.dataset.side); setTimeout(() => go(a.href), 520); } else go(a.href);
  });
  if (!FILE) { history.scrollRestoration = 'manual'; addEventListener('popstate', e => { if (at(location).path === route.path && e.state == null) return; go(location.href, false, (e.state || {}).y || 0); }); addEventListener('pagehide', () => history.replaceState({ y: scrollY }, '')); }

  /* ---------- menu */
  function menu(o) { const d = $('#drawer'), b = $('.burger'); if (!d) return; body.classList.toggle('menu-open', o); d.hidden = !o; b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Close menu' : 'Menu'); document.documentElement.style.overflow = o ? 'hidden' : ''; const m = $('#main'), f = $('.foot'); if (m) m.inert = o; if (f) f.inert = o; if (o) $('a', d).focus(); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && body.classList.contains('menu-open')) { menu(false); $('.burger').focus(); } });

  /* ---------- 3D, loaded only when a scene comes near the screen */
  let lib; const loadScenes = () => lib || (lib = new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + 'assets/vendor/scenes.js'; s.onload = () => ok(self.INFINIX_SCENES); s.onerror = no; document.head.appendChild(s); }));
  const canGL = (() => { let r; return () => r == null ? r = (() => { try { const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (g) { const l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); } return !!g; } catch (e) { return false; } })() : r; })();
  function scene(cv) {
    const fb = () => { cv.style.setProperty('--fb', `url("${cv.dataset.fallback}")`); cv.classList.add('fb'); if (cv.dataset.scene === 'car') { const p = $('.paint'); if (p) p.hidden = true; } };
    if (saver || !canGL() || (navigator.deviceMemory && navigator.deviceMemory < 3)) return fb(); let api, dead = false;
    const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); const run = () => loadScenes().then(L => { if (dead) return; const p = $('.paint [aria-pressed=true]'); api = L.mount(cv, cv.dataset.scene, { root: base, reduced, fail: fb, paint: p && p.dataset.paint }); cv._api = api; }).catch(fb); (self.requestIdleCallback || (f => setTimeout(f, 200)))(run, { timeout: 900 }); }, { rootMargin: '300px' });
    io.observe(cv); clean.push(() => { dead = true; io.disconnect(); if (api) api.destroy(); });
    if (cv.dataset.scene === 'car') { cv.tabIndex = 0; on(cv, 'keydown', e => { const d = { ArrowLeft: -.25, ArrowRight: .25 }[e.key]; if (d && cv._api) { e.preventDefault(); cv._api.turn(d); } }); $$('.paint button').forEach(b => on(b, 'click', () => { $$('.paint button').forEach(x => x.setAttribute('aria-pressed', x === b)); if (cv._api && cv._api.set) cv._api.set(b.dataset.paint); })); }
  }
  /* ---------- light 2D particles: rain or embers */
  function fx(cv) {
    if (reduced || saver) return; const x = cv.getContext('2d'), rain = cv.dataset.fx === 'rain'; let w, h, P = [], raf = 0, vis = false; const size = () => { w = cv.width = cv.clientWidth; h = cv.height = cv.clientHeight; const n = Math.min(rain ? 150 : 70, w * h / (rain ? 7000 : 16000)); P = Array.from({ length: n }, () => ({ x: Math.random() * w * 1.2, y: Math.random() * h, z: .3 + Math.random() * .7, p: Math.random() * 6 })); };
    const f = t => { raf = 0; if (!vis || document.hidden) return; x.clearRect(0, 0, w, h); if (rain) { x.strokeStyle = '#bcd6ff'; for (const p of P) { x.globalAlpha = .1 + p.z * .25; x.lineWidth = p.z * 1.3; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - 5 * p.z, p.y + 22 * p.z); x.stroke(); p.y += 15 * p.z; p.x -= 3.4 * p.z; if (p.y > h) { p.y = -24; p.x = Math.random() * w * 1.2; } } } else { x.fillStyle = '#cfe4ff'; for (const p of P) { x.globalAlpha = (.25 + .5 * Math.abs(Math.sin(t / 900 + p.p))) * p.z; const s = 1 + p.z * 1.8; x.fillRect(p.x, p.y, s, s); p.y -= .35 * p.z; p.x += Math.sin(t / 1700 + p.p) * .3; if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; } } } raf = requestAnimationFrame(f); };
    const kick = () => { if (!raf) raf = requestAnimationFrame(f); }; const ro = new ResizeObserver(size), io = new IntersectionObserver(e => { vis = e[0].isIntersecting; kick(); }); ro.observe(cv); io.observe(cv); on(document, 'visibilitychange', kick); clean.push(() => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); vis = false; });
  }

  /* ---------- page parts */
  function gateway() { const g = $('.gw'); if (!g) return; ['tech', 'games'].forEach(k => { const a = $(`[data-side=${k}]`, g); on(a, 'focus', () => { if (a.matches(':focus-visible')) set(k); }); on(a, 'blur', () => set()); }); const set = k => { g.classList.toggle('to-tech', k === 'tech'); g.classList.toggle('to-games', k === 'games'); };
    if (fine) { on(g, 'pointermove', e => { const x = e.clientX / innerWidth, now = g.classList.contains('to-tech') ? .62 : g.classList.contains('to-games') ? .38 : .5, edge = now + .09 - .18 * e.clientY / innerHeight; set(x < edge ? 'tech' : 'games'); }); on(g, 'pointerleave', () => set()); }
    /* whole panel is clickable */ $$('.gw-p', g).forEach(p => { p.style.cursor = 'pointer'; on(p, 'click', e => { if (!e.target.closest('a')) $('.gw-link', p).click(); }); }); }
  function serviceIndex() { const r = $('[data-sindex]'); if (!r) return; const L = $$('li', r), F = $$('.sprev figure', r); const set = i => { L.forEach((l, k) => l.classList.toggle('on', k === i)); F.forEach((f, k) => f.classList.toggle('on', k === i)); }; L.forEach((l, i) => { on(l, 'pointerenter', () => set(i)); on(l, 'focusin', () => set(i)); }); }
  function journey() {
    const j = $('[data-journey]'); if (!j) return; const view = $('.jview', j), tr = $('.jtrack', j), line = $('.jl1', j), dots = $$('circle', j), li = $$('li', j); line.style.strokeDasharray = 1; const mq = matchMedia('(min-width:1000px) and (min-height:640px)'); let pin = false;
    const paint = p => { line.style.strokeDashoffset = 1 - p; const n = p * li.length; dots.forEach((d, i) => d.classList.toggle('on', n > i + .4)); li.forEach((d, i) => d.classList.toggle('on', n > i + .3)); };
    const upd = () => { if (pin) { const r = j.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); tr.style.transform = `translateX(${-(tr.offsetWidth - view.clientWidth) * p}px)`; paint(Math.min(1, .1 + p * .9)); } else paint(Math.min(1, (view.scrollLeft + view.clientWidth * .8) / tr.offsetWidth)); };
    const mode = () => { pin = mq.matches && !reduced; j.classList.toggle('pin', pin); view.tabIndex = pin ? -1 : 0; if (!pin) tr.style.transform = ''; else view.scrollLeft = 0; upd(); }; on(mq, 'change', mode); on(window, 'scroll', upd, { passive: true }); on(window, 'resize', mode); on(view, 'scroll', upd, { passive: true }); mode();
  }
  function reel() {
    const h = $('[data-reel]'); if (!h) return; const S = $$('.hg-s', h), R = $$('.hg-rail a', h), pp = $('.hg-pp', h); let i = 0, t = 0, paused = reduced; if (S.length < 2) return void ($('.hg-rail', h).hidden = true);
    const show = n => { i = (n + S.length) % S.length; S.forEach((s, k) => { s.classList.toggle('on', k === i); const v = $('video', s); if (v && k !== i) v.pause(); }); R.forEach((a, k) => a.classList.toggle('on', k === i)); const s = S[i]; if (s.dataset.loopsrc && !saver && !reduced && innerWidth > 860) { let v = $('video', s); if (!v) { v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.src = s.dataset.loopsrc; s.appendChild(v); } if (!paused) v.play().catch(() => {}); } clearTimeout(t); if (!paused) t = setTimeout(() => show(i + 1), 7000); };
    const set = p => { paused = p; h.classList.toggle('paused', p); pp.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow'); show(i); if (p) $$('video', h).forEach(v => v.pause()); }; on(pp, 'click', () => set(!paused)); R.forEach((a, k) => { on(a, 'pointerenter', () => { if (fine && k !== i) show(k); }); on(a, 'focus', () => { if (a.matches(':focus-visible')) show(k); }); }); on(document, 'visibilitychange', () => { clearTimeout(t); if (!document.hidden && !paused) t = setTimeout(() => show(i + 1), 7000); }); clean.push(() => clearTimeout(t)); set(paused);
  }
  function filters() {
    $$('[data-filter]').forEach(box => { const cards = $$('[data-cat]', box), groups = $$('.chips', box), cnt = $('.count', box), noun = box.dataset.filter; const st = {}; const q = new URLSearchParams(location.search); const run = () => { let n = 0; const vis = []; cards.forEach(c => { const ok = Object.entries(st).every(([k, v]) => !v || (c.dataset[k] || '').split('|').includes(v)); c.hidden = !ok; c.classList.toggle('in', true); if (ok) { vis.push(c); n++; } }); vis.forEach((c, i) => { if (noun === 'game') c.classList.toggle('wide', i % 5 === 0 || (i === n - 1 && i % 5 % 2 === 1)); else { const b = V.bigs(i, n); c.classList.toggle('big', !!b); c.classList.toggle('end', b === 'big end'); } }); if (cnt) cnt.textContent = `${n} ${noun}${n === 1 ? '' : 's'}`; $('.empty', box).hidden = n > 0; };
      groups.forEach(g => { const k = g.dataset.k || 'cat'; const pick = b => { $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b)); st[k] = b.dataset.f; run(); }; $$('button', g).forEach(b => on(b, 'click', () => pick(b))); const w = q.get(k); if (w) { const b = $$('button', g).find(x => x.dataset.f === w); if (b) pick(b); } }); });
  }
  function catalogue() {
    const box = $('[data-catalogue]'); if (box) { const cards = $$('.comp', box), inp = $('#cq'), bs = $$('.chips button', box); let cat = ''; const run = () => { const w = inp.value.toLowerCase().trim().split(/\s+/).filter(Boolean); let n = 0; cards.forEach(c => { const ok = (!cat || c.dataset.cat === cat) && w.every(x => c.dataset.q.includes(x)); c.hidden = !ok; c.classList.add('in'); if (ok) n++; }); $('.count', box).textContent = `${n} component${n === 1 ? '' : 's'}`; $('.empty', box).hidden = n > 0; }; bs.forEach(b => on(b, 'click', () => { cat = b.dataset.f; bs.forEach(x => x.setAttribute('aria-pressed', x === b)); run(); })); on(inp, 'input', run); const q = new URLSearchParams(location.search).get('q'); if (q) { inp.value = q; run(); } }
    $$('[data-comp]').forEach(b => on(b, 'click', () => dlg('cdlg', `<div data-in>${V.compDialog(C, ctx, b.dataset.comp)}</div>`, 'Component details')));
    const f = $('form.csearch'); if (f && !FILE) on(f, 'submit', e => { e.preventDefault(); go(f.action.split('?')[0] + '?q=' + encodeURIComponent(f.q.value)); });
  }
  function dlg(cls, html, label) { const d = document.createElement('dialog'), back = document.activeElement; d.className = cls; d.setAttribute('aria-label', label); d.innerHTML = `<button type="button" class="dclose" aria-label="Close">${A.icon('close')}</button>` + html; body.appendChild(d); const shut = () => d.close(); d.addEventListener('close', () => { d.remove(); if (back && back.isConnected) back.focus(); }); d.addEventListener('click', e => { if (e.target === d || e.target.closest('.dclose') || e.target.closest('a')) shut(); }); clean.push(() => d.isConnected && d.close()); d.showModal(); return d; }
  function galleries() {
    $$('[data-gallery]').forEach(g => { const L = $$('[data-full]', g); L.forEach((b, i) => on(b, 'click', () => { let k = i, sx = 0; const d = dlg('lbox', `<figure><div><img alt=""></div><figcaption aria-live="polite"></figcaption></figure>${L.length > 1 ? `<button type="button" class="lnav p" aria-label="Previous image">${A.icon('left')}</button><button type="button" class="lnav n" aria-label="Next image">${A.icon('arrow')}</button>` : ''}`, 'Image viewer'); const im = $('img', d), set = n => { k = (n + L.length) % L.length; im.src = L[k].dataset.full; im.alt = L[k].dataset.cap; $('figcaption', d).textContent = `${L[k].dataset.cap}${L[k].dataset.cap ? '  ' : ''}(${k + 1} of ${L.length})`; }; set(k); if (L.length > 1) { $('.p', d).onclick = () => set(k - 1); $('.n', d).onclick = () => set(k + 1); d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') set(k - 1); if (e.key === 'ArrowRight') set(k + 1); }); im.addEventListener('pointerdown', e => { sx = e.clientX; }); d.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (sx && Math.abs(dx) > 50) set(k + (dx < 0 ? 1 : -1)); sx = 0; }); } })); });
  }
  function videos() {
    $$('video[data-loop]').forEach(v => { if (reduced || saver) return; const io = new IntersectionObserver(e => { if (e[0].isIntersecting) v.play().then(() => v.classList.add('on')).catch(() => {}); else v.pause(); }); io.observe(v); clean.push(() => io.disconnect()); });
    $$('[data-yt]').forEach(b => on(b, 'click', () => { const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1`; f.allow = 'autoplay; fullscreen; encrypted-media'; f.allowFullscreen = true; f.title = 'Trailer'; b.replaceWith(f); }));
  }
  function reveal() { const E = $$('.sec-head,.gcard,.pcard,.srow,.comp,.pr,.caps article,.plat,.two>*,.trailer,.closing'); if (reduced || !E.length) return; const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); E.forEach(e => { if (e.matches('.closing')) return io.observe(e); if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('rv'); io.observe(e); } }); clean.push(() => io.disconnect()); }

  /* ---------- enquiries */
  const validators = { email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) };
  function contact() {
    const tabs = $$('[role=tab]'); if (!tabs.length) return; const q = new URLSearchParams(location.search); const pick = k => { tabs.forEach(t => { const s = t.id === 'tab-' + k; t.setAttribute('aria-selected', s); t.tabIndex = s ? 0 : -1; }); $$('.enq').forEach(f => { f.hidden = f.dataset.enq !== k; }); };
    tabs.forEach((t, i) => { on(t, 'click', () => pick(t.id.slice(4))); on(t, 'keydown', e => { if (/Arrow(Left|Right)/.test(e.key)) { const n = tabs[1 - i]; pick(n.id.slice(4)); n.focus(); } }); });
    if (q.get('type') === 'game') pick('game'); const setSel = (el, v) => { if (el && v && [...el.options].some(o => o.text === v)) el.value = v; }; setSel($('#t5'), q.get('service')); setSel($('#g6'), q.get('platform')); const item = q.get('item'), sv = q.get('service') || ''; if (item) $(q.get('type') === 'game' ? '#g8' : '#t7').value = `Regarding ${item}: `; else if (/^Project: /.test(sv)) $('#t7').value = `Regarding ${sv.slice(9)}: `;
    $$('.enq').forEach(f => { const S = $('.fstate', f), check = el => { const w = el.closest('.f'); if (!w) return true; let m = ''; const v = el.value.trim(); if (el.required && !v) m = 'This field is required.'; else if (v && el.type === 'email' && !validators.email(v)) m = 'Enter an email address like name@example.com.'; else if (v && el.type === 'tel' && !/^[+\d][\d\s()\-]{6,19}$/.test(v)) m = 'Enter a phone number with at least 7 digits.'; else if (el.minLength > 0 && v.length < el.minLength) m = `Add a little more detail, at least ${el.minLength} characters.`; w.classList.toggle('bad', !!m); $('.err', w).textContent = m; el.setAttribute('aria-invalid', !!m); if (m) el.setAttribute('aria-describedby', el.id + '-e'); else el.removeAttribute('aria-describedby'); return !m; };
      const fields = $$('.f input,.f select,.f textarea', f); fields.forEach(el => { on(el, 'blur', () => { if (el.value) check(el); }); on(el, 'input', () => { if (el.closest('.f').classList.contains('bad')) check(el); }); });
      const valid = () => { const bad = fields.filter(e => !check(e)); if (bad[0]) bad[0].focus(); return !bad.length; }; const data = () => Object.fromEntries(fields.map(e => [e.name, e.value.trim()])); const text = () => `${f.dataset.enq === 'game' ? 'Game development' : 'Technology'} enquiry\n` + Object.entries(data()).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
      on($('[data-wa]', f), 'click', () => { if (valid()) window.open(V.waLink(C, text()), '_blank', 'noopener'); });
      on(f, 'submit', async e => { e.preventDefault(); if (f.website.value || !valid()) return; const b = $('[type=submit]', f), l = $('span', b); b.disabled = true; l.textContent = 'Sending…'; S.className = 'fstate'; S.textContent = '';
        let ok = false; try { ok = await send(f.dataset.enq, data()); } catch (x) { ok = false; } b.disabled = false; l.textContent = 'Send enquiry';
        if (ok) { S.classList.add('ok'); S.textContent = `Thank you, ${data().Name}. Your enquiry is on its way and we will reply by email or phone.`; f.reset(); }
        else { S.classList.add('no'); S.innerHTML = `We could not send this just now. Your text is still here: <a href="${V.esc(V.waLink(C, text()))}" target="_blank" rel="noopener">send it on WhatsApp</a> or <a href="mailto:${V.esc(C.site.contact.email)}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(text())}">by email</a>.`; } }); });
  }
  async function post(url, data, headers) { const c = new AbortController(), t = setTimeout(() => c.abort(), 15000); try { return await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers }, body: JSON.stringify(data), signal: c.signal }); } finally { clearTimeout(t); } }
  async function send(kind, d) {
    const jobs = [], db = C.site.database || {}, F = C.site.forms;
    if (db.supabaseUrl && db.supabaseKey) { const h = { apikey: db.supabaseKey, Prefer: 'return=minimal' }; if (/^eyJ/.test(db.supabaseKey)) h.Authorization = 'Bearer ' + db.supabaseKey; jobs.push(post(db.supabaseUrl.replace(/\/$/, '') + '/rest/v1/enquiries', { kind, name: d.Name, company: d.Company || d.Studio || '', email: d.Email, phone: d.Phone, topic: d.Service || [d['Game type'], d.Platform].filter(Boolean).join(', '), budget: d.Budget || '', message: d.Description }, h).then(r => r.ok)); }
    if (F.emailDelivery && F.deliverTo && !FILE) jobs.push(post('https://formsubmit.co/ajax/' + encodeURIComponent(F.deliverTo), { ...d, _subject: `${kind === 'game' ? 'Game development' : 'Technology'} enquiry from ${d.Name}`, _template: 'table', _replyto: d.Email, _honey: '' }).then(async r => { const j = await r.json().catch(() => ({})); return r.ok && String(j.success) === 'true'; }));
    return (await Promise.allSettled(jobs)).some(r => r.value === true);
  }

  /* ---------- analytics (only with an ID, and never against Do Not Track) */
  const ga = (C.site.analytics || {}).ga4; let gaOn = false; if (/^G-[A-Z0-9]+$/.test(ga || '') && navigator.doNotTrack !== '1' && !FILE) { gaOn = true; const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ga; document.head.appendChild(s); self.dataLayer = self.dataLayer || []; self.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', ga); }
  const track = () => { if (gaOn) gtag('event', 'page_view', { page_location: location.href, page_title: document.title }); };

  /* ---------- cursor ring, desktop only; the normal pointer stays */
  if (fine && !reduced) { const c = document.createElement('div'); c.className = 'cur'; c.setAttribute('aria-hidden', 'true'); body.appendChild(c); let x = 0, y = 0, a = 0, b = 0, r = 0; const f = () => { a += (x - a) * .22; b += (y - b) * .22; c.style.transform = `translate(${a}px,${b}px)`; r = Math.abs(x - a) + Math.abs(y - b) > .2 ? requestAnimationFrame(f) : 0; }; addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; if (!c.classList.contains('on')) { a = x; b = y; c.classList.add('on'); } c.classList.toggle('hot', !!e.target.closest('a,button,[data-scene=car]')); if (!r) r = requestAnimationFrame(f); }, { passive: true }); document.documentElement.addEventListener('pointerleave', () => c.classList.remove('on')); }

  function start() {
    const top = $('.top'); if (top) { const f = () => top.classList.toggle('stuck', scrollY > 30); on(window, 'scroll', f, { passive: true }); f(); on($('.burger'), 'click', () => menu(!body.classList.contains('menu-open'))); on(window, 'resize', () => { if (innerWidth > 940 && body.classList.contains('menu-open')) menu(false); }); }
    document.documentElement.style.overflow = ''; $$('[data-year]').forEach(e => { e.textContent = new Date().getFullYear(); });
    $$('canvas[data-scene]').forEach(scene); $$('canvas[data-fx]').forEach(fx); [gateway, serviceIndex, journey, reel, filters, catalogue, galleries, videos, contact, reveal].forEach(f => { try { f(); } catch (e) { console.error(e); } });
  }

  /* ---------- draft preview from the admin (same browser only) */
  async function draft() {
    const u = new URLSearchParams(location.search); try { if (u.has('draft')) sessionStorage.infinixDraft = '1'; if (!sessionStorage.infinixDraft) return false; } catch (e) { return false; }
    const d = store.get('infinix-draft'); if (!d) { delete sessionStorage.infinixDraft; return false; } try { C = { ...C, ...JSON.parse(d) }; } catch (e) { return false; }
    ctx.media = await new Promise(ok => { const r = indexedDB.open('infinix-admin', 1); r.onupgradeneeded = () => r.result.createObjectStore('media'); r.onerror = () => ok({}); r.onsuccess = () => { const o = {}, c = r.result.transaction('media').objectStore('media').openCursor(); c.onsuccess = () => { const k = c.result; if (k) { o[k.key] = URL.createObjectURL(k.value); k.continue(); } else ok(o); }; c.onerror = () => ok(o); }; });
    const b = document.createElement('div'); b.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:270;background:#f5b323;color:#1b1400;padding:12px 16px;border-radius:10px;font-weight:600'; b.innerHTML = 'Draft preview, not published. <button type="button" style="text-decoration:underline;font-weight:700">Exit</button>'; $('button', b).onclick = () => { delete sessionStorage.infinixDraft; location.href = location.pathname; }; body.appendChild(b); return true;
  }
  (async () => { const d = await draft(); if (d || FILE || self.INFINIX_404 || (route.view === 'contact' && route.div === 'games') || body.dataset.build !== V.hash(C)) render(); else start(); if (location.hash) hash(location.hash); document.documentElement.dataset.ready = '1'; })();
})();
