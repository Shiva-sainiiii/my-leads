(function(){
  const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const wa = (msg='') => `https://wa.me/${CFG.whatsapp}${msg ? '?text=' + encodeURIComponent(msg) : ''}`;
  const safeImg = (img, src, alt) => { img.alt = alt || ''; img.onerror = () => { img.style.display = 'none'; }; img.src = src; return img; };

  /* ---------- fill content from config ---------- */
  document.title = `${CFG.name} | ${CFG.tagline} – ${CFG.city}`;
  $$('[data-bind="name"]').forEach(e => e.textContent = CFG.name);
  $('#heroTag').textContent = `${CFG.tagline} · ${CFG.city}`;
  $('#fcity').textContent = CFG.city;
  $('#yr').textContent = new Date().getFullYear();
  safeImg($('#heroImg'), CFG.img.hero, 'Stylist at work in the salon');
  safeImg($('#heroSmall'), CFG.img.heroSmall, 'Makeup being applied');
  safeImg($('#aboutImg'), CFG.img.about, 'Inside the salon');
  const hello = `Hi ${CFG.name}! Mujhe appointment book karni hai.`;
  ['#heroWa','#waBtn','#fabWa'].forEach(s => $(s).href = wa(hello));
  $('#heroCall').href = `tel:${CFG.phoneLink}`;
  $('#phoneA').href = `tel:${CFG.phoneLink}`; $('#phoneA').textContent = CFG.phone;
  $('#addr').textContent = CFG.address;
  $('#hours').innerHTML = CFG.hours.map(h => `${h[0]}: <strong>${h[1]}</strong>`).join('<br>');
  $('#igBtn').href = CFG.instagram;
  $('#map').src = `https://maps.google.com/maps?q=${encodeURIComponent(CFG.mapQuery)}&output=embed`;

  /* marquees */
  const fillMq = (el, words) => { const row = words.map(w => `<span>${w}</span>`).join(''); el.innerHTML = row + row + row + row; };
  fillMq($('#mq'), CFG.marquee);
  fillMq($('#alsoMq'), CFG.alsoOffer);

  /* services */
  $('#svcGrid').innerHTML = CFG.services.map((s, i) => `
    <article class="card reveal" style="--d:${(i%3)*.1}s">
      <div class="card-in" data-tilt data-cursor="Book" tabindex="0">
        <span class="card-index">0${i+1}</span><img alt="${s.t}" loading="lazy" onerror="this.style.display='none'" src="${s.img}">
        <div class="card-b"><h3>${s.t}</h3><p>${s.d}</p></div><span class="card-glare"></span>
      </div>
    </article>`).join('');
  $('#svcGrid').addEventListener('click', e => { if (e.target.closest('.card')) location.hash = 'book'; });

  /* why */
  $('#why').innerHTML = CFG.why.map((w, i) => `<li class="reveal" style="--d:${i*.12}s"><b>${w[0]}</b><span>${w[1]}</span></li>`).join('');

  /* prices with tab pill + rolling numbers */
  const cats = Object.keys(CFG.prices), tabsEl = $('#tabs'), pill = $('#pill');
  const roll = (el, text) => {
    const m = text.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!m || reduce) { el.textContent = text; return; }
    const target = parseInt(m[2].replace(/,/g, ''), 10), t0 = performance.now(), dur = 800;
    const step = now => { const k = clamp((now - t0) / dur, 0, 1), v = Math.round(target * (1 - Math.pow(1 - k, 4)));
      el.textContent = m[1] + v.toLocaleString('en-IN') + m[3]; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const movePill = () => { const on = $('.tab.on'); if (on) { pill.style.width = on.offsetWidth + 'px'; pill.style.transform = `translate(${on.offsetLeft}px,${on.offsetTop}px)`; pill.style.height = on.offsetHeight + 'px'; } };
  const showCat = c => {
    $('#plist').innerHTML = CFG.prices[c].map((p, i) => `<li style="--i:${i}"><b>${p[0]}</b><span data-v="${p[1]}">${p[1]}</span></li>`).join('');
    $$('#plist span').forEach(s => roll(s, s.dataset.v));
    $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.c === c));
    movePill();
  };
  cats.forEach(c => { const b = document.createElement('button'); b.className = 'tab'; b.dataset.c = c; b.textContent = c; tabsEl.append(b); });
  tabsEl.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) showCat(b.dataset.c); });
  showCat(cats[0]); addEventListener('resize', movePill); document.fonts && document.fonts.ready.then(movePill);

  /* booking select */
  $('#fSvc').innerHTML = CFG.services.map(s => `<option>${s.t}</option>`).join('') + '<option>Other</option>';

  /* gallery + lightbox */
  $('#gal').innerHTML = CFG.img.gallery.map((src, i) => `<button data-i="${i}" data-cursor="View" aria-label="Open photo ${i+1}"><img class="clip" style="--d:${i*.09}s" loading="lazy" alt="Salon photo ${i+1}" onerror="this.style.display='none'" src="${src}"></button>`).join('');
  const lb = $('#lb'), lbImg = $('#lbImg'), G = CFG.img.gallery; let cur = 0;
  const show = i => {
    cur = (i + G.length) % G.length; lb.classList.add('swap');
    setTimeout(() => { lbImg.src = G[cur].replace(/w=\d+/, 'w=1800'); $('#lbCount').textContent = `${cur+1} / ${G.length}`; lb.classList.remove('swap'); }, lb.classList.contains('on') ? 180 : 0);
  };
  const close = () => lb.classList.remove('on');
  $('#gal').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; show(+b.dataset.i); lb.classList.add('on'); });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.id === 'lbX') close(); });
  $('#lbPrev').addEventListener('click', e => { e.stopPropagation(); show(cur - 1); });
  $('#lbNext').addEventListener('click', e => { e.stopPropagation(); show(cur + 1); });
  const nav = $('#nav'), links = $('#links'), burger = $('#burger');
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); burger.classList.remove('on'); links.classList.remove('on'); }
    if (lb.classList.contains('on')) { if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); }
  });

  /* booking form -> WhatsApp */
  const dt = $('#fDate'), today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dt.min = today.toISOString().slice(0, 10); dt.value = dt.min;
  const fail = (msg, focus) => { const err = $('#fErr'); err.textContent = msg; err.classList.remove('shake'); void err.offsetWidth; err.classList.add('shake'); focus && focus.focus(); };
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#fName').value.trim();
    if (!name) return fail('Kripya apna naam likhiye.', $('#fName'));
    if (!dt.value) return fail('Kripya date chuniye.', dt);
    $('#fErr').textContent = '';
    const d = new Date(dt.value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const msg = `Hi ${CFG.name}! Mera naam ${name} hai.\nService: ${$('#fSvc').value}\nDate: ${d}\nTime: ${$('#fTime').value}\nKya ye slot available hai?`;
    const btn = $('#fBtn'); btn.classList.add('sent'); btn.firstElementChild.textContent = 'Opening WhatsApp ✓';
    setTimeout(() => { btn.classList.remove('sent'); btn.firstElementChild.textContent = 'Send on WhatsApp'; }, 3200);
    window.open(wa(msg), '_blank');
  });

  /* nav */
  burger.addEventListener('click', () => { burger.classList.toggle('on'); links.classList.toggle('on'); });
  links.addEventListener('click', e => { if (e.target.tagName === 'A') { burger.classList.remove('on'); links.classList.remove('on'); } });

  /* ---------- text splitting ---------- */
  let idx;
  const splitNode = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(w => {
        if (!w) return;
        if (/^\s+$/.test(w)) { frag.append(' '); return; }
        const o = document.createElement('span'), i = document.createElement('span');
        o.className = 'w'; i.className = 'wi'; i.textContent = w; i.style.setProperty('--i', idx++); o.append(i); frag.append(o);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && n.tagName !== 'BR') splitNode(n);
  });
  $$('[data-split]').forEach(el => { idx = 0; splitNode(el); el.classList.add('split'); });

  /* ---------- reveal on scroll (starts after intro) ---------- */
  // a fully clip-path'd element never reports as intersecting, so clip elements are watched through their parent
  const hostOf = new Map();
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { (hostOf.get(en.target) || [en.target]).forEach(t => t.classList.add('in')); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -4% 0px' }) : null;
  let started = false;
  const start = () => {
    if (started) return; started = true;
    document.body.classList.add('ready');
    $$('.reveal,.split').forEach(el => io ? io.observe(el) : el.classList.add('in'));
    $$('.clip').forEach(el => { if (!io) return el.classList.add('in'); const h = el.parentElement; if (!hostOf.has(h)) hostOf.set(h, []); hostOf.get(h).push(el); io.observe(h); });
  };
  const loader = $('#loader');
  if (reduce) { loader.remove(); start(); }
  else {
    setTimeout(() => { loader.classList.add('open'); start(); }, 1650);
    setTimeout(() => loader.remove(), 2800);
  }
  setTimeout(() => { start(); $$('.reveal,.split,.clip').forEach(el => el.classList.add('in')); }, 7000); // safety net

  if (reduce) return;

  /* ---------- custom cursor ---------- */
  const cur$ = $('#cursor'), curTxt = $('#cursorTxt');
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  if (fine) {
    document.body.classList.add('has-cursor');
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cur$.classList.add('show'); });
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('[data-cursor],a,button,.tab,input,select');
      cur$.classList.toggle('view', !!(t && t.dataset.cursor));
      cur$.classList.toggle('link', !!(t && !t.dataset.cursor));
      curTxt.textContent = t && t.dataset.cursor || '';
    });
    document.addEventListener('mouseleave', () => cur$.classList.remove('show'));
  }

  /* ---------- magnetic buttons ---------- */
  if (fine) $$('[data-magnetic]').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * .22) + 'px'); b.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * .32) + 'px'); });
    b.addEventListener('pointerleave', () => { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); });
  });

  /* ---------- 3D tilt on service cards ---------- */
  if (fine) $$('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.classList.add('tilting');
      c.style.setProperty('--ry', ((x - .5) * 12) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 12) + 'deg');
      c.style.setProperty('--gx', x - .5); c.style.setProperty('--gy', y - .5);
      c.style.setProperty('--gx2', x * 100 + '%'); c.style.setProperty('--gy2', y * 100 + '%');
    });
    c.addEventListener('pointerleave', () => { c.classList.remove('tilting'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });

  /* ---------- hero mouse depth ---------- */
  const hv = $('#heroVis'); let mx = 0, my = 0, smx = 0, smy = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

  /* ---------- scroll + frame loop ---------- */
  const bar = $('#progress'), cut = $('#cutline'), par = $$('[data-parallax]'), mqs = $$('.mq');
  const mqState = mqs.map(el => ({ el, x: 0, dir: +el.dataset.dir || -1, w: 0 }));
  let lastY = scrollY, vel = 0, navHidden = false;
  const measure = () => mqState.forEach(s => s.w = s.el.scrollWidth / 4);
  measure(); addEventListener('resize', measure); document.fonts && document.fonts.ready.then(measure);

  const frame = () => {
    const y = scrollY, dy = y - lastY; lastY = y;
    vel += (dy - vel) * .12;

    // progress bar + nav
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle('solid', y > 40);
    const shouldHide = dy > 2 && y > 400, shouldShow = dy < -2 || y < 400;
    if (shouldHide && !navHidden && !links.classList.contains('on')) { navHidden = true; nav.classList.add('hide'); }
    else if (shouldShow && navHidden) { navHidden = false; nav.classList.remove('hide'); }

    // scissors cut line
    const cr = cut.getBoundingClientRect();
    cut.style.setProperty('--p', clamp((innerHeight * .95 - cr.top) / (innerHeight * .75), 0, 1).toFixed(4));

    // parallax
    par.forEach(el => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const d = r.top + r.height / 2 - innerHeight / 2; el.firstElementChild.style.transform = `translateY(${(-d * parseFloat(el.dataset.parallax)).toFixed(1)}px)`; });
    if (y < innerHeight * 1.2) {
      hv.style.setProperty('--py', (-y * .08).toFixed(1) + 'px');
      smx += (mx - smx) * .06; smy += (my - smy) * .06;
      hv.style.setProperty('--mx', smx.toFixed(3)); hv.style.setProperty('--my', smy.toFixed(3));
    }

    // marquees: speed + skew react to scroll velocity
    mqState.forEach(s => {
      if (!s.w) return;
      s.x += s.dir * (.7 + Math.abs(vel) * .35) * (vel < -1 ? -1 : 1);
      if (s.x <= -s.w) s.x += s.w; if (s.x > 0) s.x -= s.w;
      s.el.style.transform = `translate3d(${s.x.toFixed(2)}px,0,0)`;
    });

    // cursor follow
    if (fine) { cx += (tx - cx) * .22; cy += (ty - cy) * .22; cur$.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`; }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();
