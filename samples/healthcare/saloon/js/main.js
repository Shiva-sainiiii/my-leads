(function(){
  const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const wa = (msg='') => `https://wa.me/${CFG.whatsapp}${msg ? '?text=' + encodeURIComponent(msg) : ''}`;
  const safeImg = (img, src, alt) => { img.alt = alt || ''; img.loading = 'lazy'; img.onerror = () => { img.style.display = 'none'; img.parentElement.classList.add('image-missing'); }; img.src = src; return img; };

  /* basic text */
  document.title = `${CFG.name} | ${CFG.tagline} – ${CFG.city}`;
  $$('[data-bind="name"]').forEach(e => e.textContent = CFG.name);
  $('#heroTag').textContent = `${CFG.tagline} • ${CFG.city}`;
  $('#fcity').textContent = CFG.city;
  $('#yr').textContent = new Date().getFullYear();
  safeImg($('#heroImg'), CFG.img.hero, 'Salon styling and hair care');
  safeImg($('#heroSmall'), CFG.img.heroSmall, 'Makeup and beauty styling');
  const hello = `Hi ${CFG.name}! Mujhe appointment book karni hai.`;
  ['#heroWa','#waBtn','#fabWa'].forEach(s => $(s).href = wa(hello));
  $('#heroCall').href = `tel:${CFG.phoneLink}`;
  $('#phoneA').href = `tel:${CFG.phoneLink}`; $('#phoneA').textContent = CFG.phone;
  $('#addr').textContent = CFG.address;
  $('#hours').innerHTML = CFG.hours.map(h => `${h[0]}: <strong>${h[1]}</strong>`).join('<br>');
  $('#igBtn').href = CFG.instagram;
  $('#map').src = `https://maps.google.com/maps?q=${encodeURIComponent(CFG.mapQuery)}&output=embed`;
  $('#also').textContent = CFG.alsoOffer;

  /* image fallback */
  safeImg($('#aboutImg'), CFG.img.about, 'Salon interior');

  /* services */
  $('#svcGrid').innerHTML = CFG.services.map((s, i) => `
    <article class="card reveal" style="transition-delay:${(i%3)*90}ms">
      <span class="card-index">0${i+1} / SERVICE</span><img alt="${s.t}" loading="lazy" onerror="this.style.display='none'" src="${s.img}">
      <div class="card-b"><h3>${s.t}</h3><p>${s.d}</p></div>
    </article>`).join('');

  /* why */
  $('#why').innerHTML = CFG.why.map(w => `<li><b>${w[0]}</b><span>${w[1]}</span></li>`).join('');

  /* prices */
  const cats = Object.keys(CFG.prices);
  const showCat = c => {
    $('#plist').innerHTML = CFG.prices[c].map(p => `<li><b>${p[0]}</b><span>${p[1]}</span></li>`).join('');
    $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.c === c));
  };
  $('#tabs').innerHTML = cats.map(c => `<button class="tab" data-c="${c}">${c}</button>`).join('');
  $('#tabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) showCat(b.dataset.c); });
  showCat(cats[0]);

  /* booking select */
  $('#fSvc').innerHTML = CFG.services.map(s => `<option>${s.t}</option>`).join('') + '<option>Other</option>';

  /* gallery + lightbox */
  $('#gal').innerHTML = CFG.img.gallery.map((src, i) => `<button class="reveal" data-i="${i}" aria-label="Open photo ${i+1}"><img loading="lazy" alt="Salon photo ${i+1}" onerror="this.style.display='none'" src="${src}"></button>`).join('');
  const lb = $('#lb');
  $('#gal').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $('#lbImg').src = CFG.img.gallery[b.dataset.i].replace(/w=\d+/, 'w=1800'); lb.classList.add('on'); });
  lb.addEventListener('click', () => lb.classList.remove('on'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { lb.classList.remove('on'); burger.classList.remove('on'); links.classList.remove('on'); } });

  /* booking form -> WhatsApp */
  const dt = $('#fDate'); const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dt.min = today.toISOString().slice(0, 10); dt.value = dt.min;
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#fName').value.trim(), err = $('#fErr');
    if (!name) { err.textContent = 'Kripya apna naam likhiye.'; $('#fName').focus(); return; }
    if (!dt.value) { err.textContent = 'Kripya date chuniye.'; return; }
    err.textContent = '';
    const d = new Date(dt.value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const msg = `Hi ${CFG.name}! Mera naam ${name} hai.\nService: ${$('#fSvc').value}\nDate: ${d}\nTime: ${$('#fTime').value}\nKya ye slot available hai?`;
    window.open(wa(msg), '_blank');
  });

  /* nav */
  const nav = $('#nav'), links = $('#links'), burger = $('#burger');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', () => { burger.classList.toggle('on'); links.classList.toggle('on'); });
  links.addEventListener('click', e => { if (e.target.tagName === 'A') { burger.classList.remove('on'); links.classList.remove('on'); } });

  /* reveal on scroll */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 }) : null;
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));
})();
