(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, BASE = document.currentScript.src.replace(/js\/site\.js.*$/, '');
  const clamp = x => Math.min(1, Math.max(0, x)), sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, wait = ms => new Promise(f => setTimeout(f, ms));
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches, theme = $('meta[name=theme-color]'), DEEP = '#01295c', MINT = '#dfeed8';
  let page = null, live = [], bars = [], frame = 0, introDone, drawn, setDrawn;
  drawn = new Promise(f => { setDrawn = f; });

  /* the 3D library loads only on pages that draw something, after the text is on screen */
  let libs; const load = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = BASE + 'js/' + f; s.onload = ok; s.onerror = no; document.head.append(s); });
  const lib = () => libs || (libs = load('three.min.js').then(() => load('vessels.js')).then(() => window.Vessels));

  /* Keeps a drawing alive: starts it, and starts it again if the graphics card drops it.
     Until it runs, a still picture of the same vessel stands in its place. */
  function keep(box, make) {
    let api = null, dead = false, tries = 0;
    const still = () => $$('img[data-src]', box).forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); });
    const start = () => { setTimeout(() => { if (!dead && !box.classList.contains('live')) still(); }, 400); return lib().then(V => {
      if (dead || !V) return; api = make(V, $('canvas', box), { live: () => box.classList.add('live'), lost() { box.classList.remove('live'); still(); api = null; const c = $('canvas', box), n = c.cloneNode(false); c.replaceWith(n); if (++tries < 5) setTimeout(start, 350 * tries); } });
      if (!api) still(); else o.ready && o.ready(api);
    }).catch(e => { console.warn(e); still(); }); };
    const o = { get api() { return api; }, start, kill() { dead = true; box.classList.remove('live'); if (api) { api.kill(); const c = $('canvas', box); c.replaceWith(c.cloneNode(false)); } api = null; } };
    return o;
  }

  /* ---- menus ---- */
  const wideMenu = matchMedia('(hover:hover) and (min-width:80.01rem)');
  const closeAll = k => $$('.drop.open').forEach(d => { if (d !== k) { d.classList.remove('open'); $('button', d).setAttribute('aria-expanded', 'false'); } });
  const burger = on => { root.classList.toggle('menu-open', on); $$('.burger').forEach(b => b.setAttribute('aria-expanded', on)); if (!on) closeAll(); paint(); };
  document.addEventListener('click', e => {
    const b = e.target.closest('.burger'), d = e.target.closest('.drop>button'), a = e.target.closest('a[href]');
    if (b) burger(!root.classList.contains('menu-open'));
    else if (d) { const p = d.parentElement, on = !p.classList.contains('open') || (wideMenu.matches && e.detail > 0); closeAll(p); p.classList.toggle('open', on); d.setAttribute('aria-expanded', on); }
    else { if (a && root.classList.contains('menu-open')) burger(false); closeAll(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') burger(false); });
  $$('.drop').forEach(d => {
    const set = on => { if (wideMenu.matches) { on && closeAll(d); d.classList.toggle('open', on); $('button', d).setAttribute('aria-expanded', on); } };
    d.addEventListener('mouseenter', () => set(true)); d.addEventListener('mouseleave', () => set(false));
  });

  /* ---- question tabs ---- */
  $$('.faq').forEach(f => {
    const tabs = $$('[role=tab]', f), pick = t => tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
    tabs.forEach((t, i) => { t.addEventListener('click', () => pick(t)); t.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (k) { e.preventDefault(); const n = tabs[(i + k + tabs.length) % tabs.length]; pick(n); n.focus(); } }); });
  });

  /* ---- header and phone status bar take the colour of the screen. Positions are measured once, not on every scroll ---- */
  let shown = '';
  /* the header follows whatever is visible right below it */
  let under = 80;
  const measure = () => { if (!page) return; const y = scrollY; under = $('.head', page).offsetHeight + 2; bars = $$('[data-bar]', page).map(s => { const r = s.getBoundingClientRect(); return [r.top + y, r.bottom + y, s]; }); live.forEach(l => l.measure && l.measure()); ask(); };
  function paint() {
    if (!page) return; const head = $('.head', page), y = scrollY + under; let col = MINT;
    for (const [a, b, s] of bars) if (a <= y && b > y) col = s.dataset.now || s.dataset.bar;
    if (col === DEEP && root.classList.contains('menu-open')) col = MINT;
    if (col === shown && head.dataset.c === col) return; shown = head.dataset.c = col;
    head.style.setProperty('--bar', col); head.classList.toggle('on', col === DEEP); head.classList.toggle('mint', col === MINT); if (theme) theme.content = col;
  }
  const ask = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; live.forEach(l => l.scroll && l.scroll()); paint(); }); };
  addEventListener('scroll', ask, { passive: true });
  new ResizeObserver(measure).observe(document.body); addEventListener('resize', measure); addEventListener('load', measure);

  /* ---- home: logo, vein, five vessels ---- */
  function story(el) {
    const hero = $('.hero', el), tour = $('.tour', el), txt = $('.hero-txt', el), box = $('.stage', tour), arts = $$('article', tour), stills = $$('img', box), mark = $('.hero-mark', hero), head = $('.head', page), n = arts.length;
    let top = 0, H = 1, cur = -1, goal = 0, idx = -1, raf = 0, last = 0, f = { x: 0, y: 0, w: 1, h: 1 }, free = false;
    /* free space beside or above the name: the logo fits itself there */
    const space = (w, h) => {
      const t = head.offsetHeight, g = parseFloat(getComputedStyle(txt).paddingLeft);
      if (w >= 900) return f = { x: (w * .5 + w - g) / 2, y: (t + h) / 2, w: w * .5 - g, h: h - t - h * .11 };
      const b = $('h1', txt).getBoundingClientRect().top - hero.getBoundingClientRect().top - 14; return f = { x: w / 2, y: (t + 10 + b) / 2, w: w - 2 * g, h: Math.max(90, b - t - 10) };
    };
    const place = () => { const r = place.r(); mark.style.height = r.h + 'px'; mark.style.transform = `translate(${r.x}px,${r.y}px) translate(-50%,-50%)`; };
    place.r = () => { const u = Math.min(f.h / 2.06, f.w / 1.86); return { x: f.x, y: f.y, h: u * 1.991 }; };
    const H3 = keep(hero, (V, c, cb) => V.heart(c, JSON.parse($('#heart-paths').textContent), { frame: space, ...cb }));
    const S3 = keep(box, (V, c, cb) => V.stage(c, arts.map(a => a.dataset.scene), { labels: $$('.tag', box), index: Math.max(0, idx), ...cb }));
    H3.ready = h => { h.free = free; h.set(ease(cur)); h.run(cur < .97); }; S3.ready = s => { s.run(cur > .5); s.start(cur > .8); s.go(Math.max(0, idx)); };
    const ease = k => REDUCE ? 0 : k * k * (3 - 2 * k);
    const show = i => { if (i === idx) return; idx = i; arts.forEach((a, j) => a.classList.toggle('on', j === i)); stills.forEach((a, j) => a.classList.toggle('on', j === i)); S3.api && S3.api.go(i); };
    const apply = k => {
      const h = H3.api, s = S3.api; if (h) { h.set(ease(k)); h.run(k < .97); } if (s) { s.run(k > .5); s.start(k > .8); }
      if (!h || !hero.classList.contains('live')) { const r = place.r(); mark.style.transform = `translate(${r.x}px,${r.y}px) translate(-50%,-50%) scale(${1 + 14 * ease(k) ** 2})`; }
      txt.style.opacity = 1 - sm(.06, .42, k); txt.style.visibility = k > .5 ? 'hidden' : '';
      hero.style.opacity = 1 - sm(.74, .97, k); hero.style.visibility = k >= .97 ? 'hidden' : ''; el.dataset.now = k > .84 ? DEEP : MINT; paint();
    };
    /* the zoom follows the wheel smoothly instead of jumping from notch to notch */
    const run = ts => { raf = 0; const dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts; cur += (goal - cur) * (1 - Math.exp(-dt * 13)); if (Math.abs(goal - cur) < .002) cur = goal; apply(cur); if (cur !== goal) raf = requestAnimationFrame(run); };
    const at = i => scrollTo({ top: top + H * (.55 + .7 * i + .3), behavior: REDUCE ? 'auto' : 'smooth' });
    const [prev, next] = $$('.step button', tour);
    prev.onclick = () => idx > 0 ? at(idx - 1) : scrollTo({ top, behavior: REDUCE ? 'auto' : 'smooth' });
    next.onclick = () => idx < n - 1 ? at(idx + 1) : $('.sec', page).scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
    /* the heavy work waits until the splash has landed, so nothing stutters */
    drawn.then(() => H3.start()); introDone.then(() => { free = true; if (H3.api) H3.api.free = true; return wait(250); }).then(() => S3.start());
    return {
      rect: () => { space(hero.clientWidth, hero.clientHeight); place(); return place.r(); }, mark,
      measure() { const r = el.getBoundingClientRect(); top = r.top + scrollY; H = $('.pin', el).clientHeight; space(hero.clientWidth, hero.clientHeight); place(); H3.api && H3.api.size(); if (cur > 0) apply(cur); },
      scroll() { const y = scrollY - top; if (!H) return; goal = clamp(y / (H * .55)); show(Math.min(n - 1, Math.max(0, Math.floor((y - H * .55) / (H * .7))))); if (cur < 0) { cur = goal; apply(cur); } if (cur !== goal && !raf) { last = performance.now(); raf = requestAnimationFrame(run); } },
      kill() { cancelAnimationFrame(raf); H3.kill(); S3.kill(); }
    };
  }

  /* ---- condition page: slider from healthy to diseased ---- */
  function figure(fig) {
    const box = $('.stage', fig), inp = $('input', fig); let touched = false, io, val = 0;
    const K = keep(box, (V, c, cb) => V.stage(c, [fig.dataset.scene], { single: true, labels: $$('.tag', box), ...cb })); K.ready = s => s.amount(val);
    const set = v => { val = v; K.api && K.api.amount(v); }; inp.oninput = () => { touched = true; set(+inp.value / 100); };
    const near = new IntersectionObserver(e => { if (e[e.length - 1].isIntersecting) { near.disconnect(); K.start(); } }, { rootMargin: '900px' }); near.observe(fig);
    io = new IntersectionObserver(e => { if (!e[e.length - 1].isIntersecting || touched) return; io.disconnect(); if (REDUCE) { inp.value = 100; set(1); return; } const t0 = performance.now(); (function go(t) { if (touched) return; const k = sm(.15, 1, (t - t0) / 2400); inp.value = k * 100; set(k); k < 1 && requestAnimationFrame(go); })(t0); }, { threshold: .4 }); io.observe(fig);
    return { kill() { touched = true; near.disconnect(); io.disconnect(); K.kill(); } };
  }

  function mount(el) {
    live.forEach(l => l.kill && l.kill()); live = []; page = el; const st = $('.story', el), fg = $('.fig', el);
    if (st) live.push(story(st)); if (fg) live.push(figure(fg)); measure();
  }

  /* ---- splash: 1.9 seconds, ends with the logo landing on its place in the page ---- */
  function intro() {
    const sp = $('.splash'); if (!sp || !root.classList.contains('intro')) return Promise.resolve();
    const end = () => { root.classList.remove('intro'); sp.style.transition = 'opacity .18s'; sp.style.opacity = 0; setTimeout(() => sp.remove(), 200); };
    if (REDUCE || !$('.story', page)) { end(); return Promise.resolve(); }
    /* a reload starts from the top, where the logo lands */
    try { history.scrollRestoration = 'manual'; } catch (e) { } const up = () => scrollTo({ top: 0, behavior: 'instant' }); up(); addEventListener('load', up, { once: true });
    const seen = document.hidden ? new Promise(f => document.addEventListener('visibilitychange', f, { once: true })) : Promise.resolve();
    return seen.then(() => new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f)))).then(() => { sp.classList.add('go'); return wait(1560); }).then(() => {
      up(); const m = $('.sp-mark', sp), a = m.getBoundingClientRect(), r = live[0].rect(), k = r.h / a.height; sp.classList.add('fly'); m.style.animation = 'none';
      const go = m.animate([{ transform: 'none' }, { transform: `translate(${r.x - a.left - a.width / 2}px,${r.y - a.top - a.height / 2}px) scale(${k})` }], { duration: 440, easing: 'cubic-bezier(.45,0,.15,1)', fill: 'forwards' });
      return Promise.race([go.finished, wait(700)]);
    }).then(end, end);
  }

  /* ---- preview: all pages live in one file and the address after # picks one ---- */
  const views = $$('[data-view]'); let begin; introDone = new Promise(f => { begin = f; });
  if (views.length > 1) {
    const go = first => {
      const id = decodeURIComponent(location.hash.slice(1)) || 'home'; let v = views.find(x => x.dataset.view === id), target = null;
      if (!v) { target = document.getElementById(id); v = target && target.closest('[data-view]'); } if (!v) v = views[0];
      root.style.scrollBehavior = 'auto';
      if (v !== page) { views.forEach(x => { x.hidden = x !== v; }); root.lang = v.lang; document.title = v.dataset.title; if (!target) scrollTo(0, 0); mount(v); }
      else if (!target) scrollTo(0, 0);
      if (target) target.scrollIntoView(); setTimeout(() => { root.style.scrollBehavior = ''; }, 60);
    };
    addEventListener('hashchange', () => go(false)); go(true);
  } else mount(views[0]);
  intro().then(() => { setDrawn(); begin(); });
})();
