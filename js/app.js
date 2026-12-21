{
  const sheets = window.SHEETS;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* topic row */
  document.getElementById('topics').innerHTML = sheets.map(s => `<a href="#${s.id}">${esc(s.name)}</a>`).join('');

  /* sheets */
  const pane = (kind, label, k) => `<div class="pane ${kind}"><em>${label}</em><div class="st" tabindex="0" role="img" data-k="${k}"></div></div>`;
  document.getElementById('sheets').innerHTML = sheets.map((s, si) => `
    <section class="sheet band" id="${s.id}" aria-labelledby="h-${s.id}">
      <div class="wrap">
        <div class="sh-head">
          <div><h2 id="h-${s.id}">${esc(s.name)}</h2><p>${esc(s.intro)}</p></div>
          <span class="k">${s.rules.length} rules</span>
        </div>
        <div class="grid">${s.rules.map((r, ri) => `
          <article class="card">
            <h3>${esc(r.t)}</h3>
            <div class="pair">${pane('n', "Don't", `${si}.${ri}.x`)}${pane('y', 'Do', `${si}.${ri}.o`)}</div>
            <p class="r">${esc(r.r)}</p>
          </article>`).join('')}
        </div>
      </div>
    </section>`).join('');

  /* the live example runner */
  const demo = k => { const [a, b, c] = k.split('.'); return sheets[a].rules[b][c]; };
  const apply = (st, [_, sel, act], instant) => {
    const els = sel ? st.querySelectorAll(sel) : [st];
    els.forEach(el => {
      if (typeof act === 'object') Object.assign(el.style, act);
      else if (act[0] === '=') el.textContent = act.slice(1);
      else if (act[0] === '~') {
        const txt = act.slice(1);
        if (instant) { el.textContent = txt; return; }
        el.textContent = '';
        [...txt].forEach((ch, i) => st._t.push(setTimeout(() => { el.textContent += ch; }, i * 55)));
      }
      else if (act[0] === '-') el.classList.remove(act.slice(1));
      else el.classList.add(act);
    });
  };
  const play = st => {
    const d = demo(st.dataset.k);
    st._t.forEach(clearTimeout); st._t = [];
    st.innerHTML = d.h;
    if (reduce) { (d.s || []).forEach(s => apply(st, s, true)); return; }
    (d.s || []).forEach(s => st._t.push(setTimeout(() => apply(st, s), s[0])));
    st._t.push(setTimeout(() => st._on && play(st), (d.L || 3600) + 900));
  };
  const stages = [...document.querySelectorAll('.st')];
  stages.forEach(st => {
    st._t = [];
    const r = demo(st.dataset.k);
    const card = st.closest('.card');
    st.setAttribute('aria-label', `${st.closest('.pane').classList.contains('n') ? "Don't" : 'Do'}: ${card.querySelector('h3').textContent}. Live example.`);
    st.innerHTML = r.h;
    st.addEventListener('click', () => play(st));
    st.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(st); } });
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    const st = e.target;
    if (e.isIntersecting && !st._on) { st._on = true; play(st); }
    else if (!e.isIntersecting && st._on) { st._on = false; st._t.forEach(clearTimeout); st._t = []; }
  }), { rootMargin: '80px' });
  stages.forEach(st => io.observe(st));

  /* current topic in the sticky row */
  const links = [...document.querySelectorAll('#topics a')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => {
      const on = a.getAttribute('href') === '#' + e.target.id;
      a.classList.toggle('cur', on);
      if (on) a.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.sheet').forEach(s => spy.observe(s));

  /* hero compare slider: sweeps by itself until someone grabs it */
  const cmp = document.getElementById('cmp');
  const rng = document.getElementById('cmp-r');
  const set = v => { cmp.style.setProperty('--x', v + '%'); rng.value = v; };
  let auto = !reduce, t0 = performance.now();
  const sweep = now => {
    if (!auto) return;
    set(Math.round(50 + 38 * Math.sin((now - t0) / 1400)));
    requestAnimationFrame(sweep);
  };
  requestAnimationFrame(sweep);
  rng.addEventListener('input', () => { auto = false; set(rng.value); });
  rng.addEventListener('pointerdown', () => { auto = false; });
}
