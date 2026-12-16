/* 4Fight Professional – demó webshop logika (kosár = ajánlatkérés, e-mail/SMS küldés) */
(function(){
'use strict';
const P = window.PRODUCTS || [];
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const ft = n => n.toLocaleString('hu-HU').replace(/ /g,' ') + ' Ft';
const img = f => 'img/' + f;
const buzz = () => { try{ navigator.vibrate && navigator.vibrate(8) }catch(e){} };
const PHONE = '+36700000000', PHONE_TXT = '+36 70 000 0000', MAIL = 'info@pelda.hu'; // helykitöltő
const page = document.body.dataset.page;

const CATS = {
  kesztyu:{n:'Boxkesztyűk', s:'Boksz, kick-box, thai-box', img:'raptor2-black-gold-1.webp'},
  sipcsont:{n:'Sípcsontvédők', s:'Thai és kick-box', img:'raptor2-sg-white-1.webp'},
  labfej:{n:'Lábfejvédők', s:'Kick-box', img:'extractor-lfv-1.webp'},
  ruha:{n:'Ruházat', s:'Nadrág, short, rashguard', img:'fighter-gold-1.webp'},
  edzes:{n:'Edzéseszközök', s:'Mancs, pajzs, zsák, tatami', img:'gel-shock-mancs-1.webp'},
  kieg:{n:'Kiegészítők', s:'Fogvédő, táska', img:'sporttaska-1.webp'}
};
const SPORTS = {boksz:'Boksz', kickbox:'Kick-box', thaibox:'Thai-box', mma:'MMA'};
const LINES = {Professional:'Professional', Special:'Special', Sports:'Sports'};

/* ---------- icons ---------- */
const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="i-left" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></symbol>
<symbol id="i-right" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></symbol>
<symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></symbol>
<symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></symbol>
<symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4"/></symbol>
<symbol id="i-swipe" viewBox="0 0 24 24"><path d="M4 12h16M15 7l5 5-5 5"/></symbol>
<symbol id="i-ruler" viewBox="0 0 24 24"><rect x="2" y="8" width="20" height="8" rx="2"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/></symbol>
<symbol id="i-glove" viewBox="0 0 24 24"><path d="M7 21v-4c-2-1-3-3-3-6V8a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v4h1a2 2 0 0 1 0 4h-2l-1 1v4z"/><path d="M8 17h8"/></symbol>
<symbol id="i-shin" viewBox="0 0 24 24"><path d="M8 2h7l-1 13 5 3v4H7v-4l2-3z"/></symbol>
<symbol id="i-foot" viewBox="0 0 24 24"><path d="M5 9c0-3 2-5 5-5h2v6l8 4v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/></symbol>
<symbol id="i-truck" viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5"/><path d="M16 4.5a3 3 0 0 1 0 6M18 14.6c1.6.7 2.7 2.4 3 5.4"/></symbol>
<symbol id="i-home" viewBox="0 0 24 24"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></symbol>
<symbol id="i-grid" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></symbol>
</svg>`;
document.body.insertAdjacentHTML('afterbegin', SPRITE);
const ic = (n, c='i') => `<svg class="${c}"><use href="#i-${n}"/></svg>`;

/* ---------- cart (localStorage) ---------- */
const KEY = '4fight-demo-cart';
const cart = {
  get(){ try{ return JSON.parse(localStorage.getItem(KEY)) || [] }catch(e){ return [] } },
  set(a){ localStorage.setItem(KEY, JSON.stringify(a)); updateBadges(); },
  add(id, size, qty=1){ const a = cart.get(); const ex = a.find(x => x.id===id && x.size===size); if(ex) ex.qty = Math.min(99, ex.qty+qty); else a.push({id, size, qty}); cart.set(a); },
  count(){ return cart.get().reduce((s,x) => s+x.qty, 0) },
  total(){ return cart.get().reduce((s,x) => s + (byId[x.id] ? byId[x.id].price*x.qty : 0), 0) }
};
function updateBadges(){ const n = cart.count(); $$('[data-cart-n]').forEach(e => { e.textContent = n; e.dataset.n = n; }); }

/* ---------- toast ---------- */
let tt;
function toast(msg){ let t = $('.toast'); if(!t){ t = document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.innerHTML = ic('check') + '<span>' + msg + '</span>'; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

/* ---------- shell: header, mobile nav, footer, bottom bar ---------- */
const NAV = [['index.html','Főoldal','home'],['termekek.html','Termékek','shop'],['meretvalaszto.html','Méretválasztó','size'],['marka.html','A márka','brand'],['kosar.html','Ajánlatkérés','cart']];
function shell(){
  const cur = a => a[2]===page ? ' aria-current="page"' : '';
  const hdr = $('#hdr');
  if(hdr){
    hdr.innerHTML = `<div class="wrap hdr-in">
      <button class="icon-btn burger" aria-label="Menü" data-open-nav>${ic('menu')}</button>
      <nav class="nav" aria-label="Fő menü">${NAV.slice(0,4).map(a => `<a href="${a[0]}"${cur(a)}>${a[1]}</a>`).join('')}</nav>
      <a href="index.html" class="logo" aria-label="4Fight Professional főoldal"><b>4<i>F</i>IGHT</b><small>PROFESSIONAL</small></a>
      <div class="hdr-act">
        <a class="icon-btn hide-m" href="tel:${PHONE}" aria-label="Hívás">${ic('phone')}</a>
        <a class="icon-btn" href="kosar.html" aria-label="Ajánlatkérő kosár">${ic('bag')}<span class="cart-n" data-cart-n data-n="0">0</span></a>
      </div></div>`;
    const m = document.createElement('div'); m.className='mnav'; m.id='mnav';
    m.innerHTML = `<div class="mnav-top"><a href="index.html" class="logo"><b>4<i>F</i>IGHT</b><small>PROFESSIONAL</small></a><button class="icon-btn" aria-label="Bezárás" data-close-nav>${ic('x')}</button></div>
      ${NAV.map(a => `<a class="big" href="${a[0]}"${cur(a)}>${a[1]} ${ic('arrow')}</a>`).join('')}
      <div class="cats">${Object.entries(CATS).map(([k,c]) => `<a class="chip" href="termekek.html?kat=${k}">${c.n}</a>`).join('')}</div>`;
    document.body.appendChild(m);
    $('[data-open-nav]').addEventListener('click', () => { m.classList.add('open'); document.body.style.overflow='hidden'; buzz(); });
    $('[data-close-nav]', m).addEventListener('click', () => { m.classList.remove('open'); document.body.style.overflow=''; });
  }
  const f = $('#ftr');
  if(f){
    f.innerHTML = `<div class="wrap"><div class="ftr-g">
      <div><a href="index.html" class="logo"><b>4<i>F</i>IGHT</b><small>PROFESSIONAL</small></a>
        <p style="margin:18px 0 0;max-width:36ch">Küzdősport felszerelés kis- és nagykereskedelem. Saját 4Fight márka és válogatott nemzetközi márkák boksztól az MMA-ig.</p></div>
      <div><h4>Termékek</h4><ul>${Object.entries(CATS).map(([k,c]) => `<li><a href="termekek.html?kat=${k}">${c.n}</a></li>`).join('')}</ul></div>
      <div><h4>Segítség</h4><ul><li><a href="meretvalaszto.html">Méretválasztó</a></li><li><a href="kosar.html">Ajánlatkérés</a></li><li><a href="marka.html#egyesuletek">Egyesületeknek</a></li><li><a href="marka.html">A márka</a></li></ul></div>
      <div><h4>Kapcsolat</h4><ul><li><a href="tel:${PHONE}">${PHONE_TXT}</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li><li>H–P 9:00–17:00</li></ul></div>
      </div>
      <div class="note"><span>Demó oldal az AuraCode-tól. A termékek, árak és leírások a jelenlegi webshopról származnak (2026. dec.). Minta adat: méretkínálat, nyitvatartás, telefonszám és e-mail (helykitöltő).</span><span>Termékfotók: 4Fight. Kampányképek: AI-val készült illusztráció a valódi termékekről.</span></div></div>`;
  }
  if(page !== 'cart' && page !== 'product'){
    const b = document.createElement('nav'); b.className='bbar'; b.setAttribute('aria-label','Gyors menü');
    b.innerHTML = `<a href="termekek.html">${ic('grid')}<span>Termékek</span></a>
      <a href="meretvalaszto.html">${ic('ruler')}<span class="hide-xs">Méret</span></a>
      <a href="tel:${PHONE}">${ic('phone')}<span class="hide-xs">Hívás</span></a>
      <a href="kosar.html" class="cta">${ic('bag')}<span>Kosár</span><span class="cnt" data-cart-n data-n="0">0</span></a>`;
    document.body.appendChild(b);
  }
  updateBadges();
}

/* ---------- product card ---------- */
function card(p, opts={}){
  const tag = p.old ? '<span class="tag red">Akció</span>' : p.line==='Professional' ? '<span class="tag gold">Professional</span>' : '';
  const alt = p.imgs[1] ? `<img class="alt" src="${img(p.imgs[1])}" alt="" loading="lazy" width="600" height="600">` : '';
  return `<article class="pc">
    <div class="media"><a href="termek.html?id=${p.id}" class="ph" aria-label="${p.name}">${tag}
      <img class="main" src="${img(p.imgs[0])}" alt="${p.name}" loading="lazy" width="600" height="600">${alt}</a>
    <button class="qa" data-qa="${p.id}" aria-label="Kosárba: ${p.name}">${ic('plus')}</button></div>
    <a href="termek.html?id=${p.id}"><h3 class="nm">${p.name}</h3></a>
    <div class="meta"><span class="p">${ft(p.price)}</span>${p.old ? `<s>${ft(p.old)}</s>` : ''}</div>
    <div class="sw">${p.colors.map(c => `<i style="background:${c}"></i>`).join('')}</div>
  </article>`;
}
document.addEventListener('click', e => {
  const q = e.target.closest('[data-qa]'); if(!q) return;
  const p = byId[q.dataset.qa]; cart.add(p.id, p.sizes[0] || '', 1); buzz();
  toast(`${p.name} a kosárban${p.sizes.length ? ' (' + p.sizes[0] + ', a kosárban módosítható)' : ''}`);
});

/* ---------- swipe dots for snap rows ---------- */
function snapDots(row, dotsEl, root){
  if(!row || !dotsEl) return;
  const items = [...row.children];
  dotsEl.innerHTML = items.map(() => '<i></i>').join('');
  const dots = [...dotsEl.children];
  const io = new IntersectionObserver(es => { es.forEach(en => { if(en.isIntersecting && en.intersectionRatio > .6){ const i = items.indexOf(en.target); dots.forEach((d,k) => d.classList.toggle('on', k===i)); } }); }, {root: root || row, threshold: [.6]});
  items.forEach(it => io.observe(it)); dots[0] && dots[0].classList.add('on');
}

/* ---------- glove size logic ---------- */
function gloveOz(kg, use){
  let oz = kg < 35 ? 6 : kg < 55 ? 10 : kg < 70 ? 12 : kg < 85 ? 14 : 16;
  let note = 'Zsákhoz, mancshoz és kesztyűs edzéshez.';
  if(use==='sparring'){ oz = Math.max(oz + 2, kg < 35 ? 8 : 14); oz = Math.min(oz, 18); note = 'Sparringhoz vastagabb kesztyű kell, ez a partnert is védi.'; }
  if(use==='verseny'){ oz = kg < 35 ? 8 : 10; note = 'Versenyen a szövetség előírása dönt; kick-boxban jellemzően 10 oz.'; }
  return {oz, note};
}

/* ================= HOME ================= */
function home(){
  // hero stage
  const ids = ['diamond-10oz','raptor2-white-gold','extractor2-neon','raptor-black-red','special-hungary','raptor2-sg-black'];
  const items = ids.map(i => byId[i]);
  const st = $('#stage'); if(st){
    st.insertAdjacentHTML('afterbegin', items.map((p,i) => `<figure class="slide" data-i="${i}"><img src="${img(p.imgs[0])}" alt="${p.name}" width="600" height="600" ${i>2?'loading="lazy"':''}></figure>`).join(''));
    const slides = $$('.slide', st), nm = $('#st-name'), pr = $('#st-price'), go = $('#st-go'), dots = $('#st-dots');
    dots.innerHTML = items.map(() => '<i></i>').join('');
    let cur = 0, timer;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(n){
      cur = (n + items.length) % items.length;
      const L = (cur - 1 + items.length) % items.length, R = (cur + 1) % items.length;
      slides.forEach((s,i) => { s.className = 'slide' + (i===cur ? ' c' : i===L ? ' l' : i===R ? ' r' : ''); });
      const p = items[cur]; nm.textContent = p.name; pr.textContent = ft(p.price) + ' · ' + p.line; go.href = 'termek.html?id=' + p.id;
      [...dots.children].forEach((d,i) => d.classList.toggle('on', i===cur));
    }
    function auto(){ clearInterval(timer); if(!reduce) timer = setInterval(() => show(cur+1), 2000); }
    st.addEventListener('click', e => { const s = e.target.closest('.slide'); if(s && !s.classList.contains('c')){ show(+s.dataset.i); auto(); buzz(); } else if(s){ location.href = go.href; } });
    $('#st-prev').addEventListener('click', () => { show(cur-1); auto(); buzz(); });
    $('#st-next').addEventListener('click', () => { show(cur+1); auto(); buzz(); });
    let x0 = null; st.addEventListener('touchstart', e => { x0 = e.touches[0].clientX }, {passive:true});
    st.addEventListener('touchend', e => { if(x0===null) return; const dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx) > 40){ show(cur + (dx < 0 ? 1 : -1)); auto(); } x0 = null; }, {passive:true});
    document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : auto());
    show(0); auto();
  }
  // campaign hero (crossfade + story bars)
  const camp = $('#camp');
  if(camp){
    const cs = $$('.cs', camp), bars = $('#camp-bars'), tag = $('#camp-tag');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    bars.innerHTML = cs.map((c,i) => `<button role="tab" aria-label="${i+1}. kép: ${c.dataset.n}"><i></i></button>`).join('');
    const bs = [...bars.children]; let k = 0, t;
    function go(n){
      k = (n + cs.length) % cs.length;
      cs.forEach((c,i) => c.classList.toggle('on', i===k));
      bs.forEach((b,i) => { b.className = i<k ? 'done' : i===k ? 'run' : ''; b.setAttribute('aria-selected', i===k); });
      const c = cs[k]; $('#camp-n').textContent = c.dataset.n; $('#camp-p').textContent = c.dataset.p; tag.href = 'termek.html?id=' + c.dataset.id;
      const im = $('img', c); im.loading = 'eager';
      clearTimeout(t); if(!reduce) t = setTimeout(() => go(k+1), 5000);
    }
    if(reduce) camp.classList.add('still');
    bs.forEach((b,i) => b.addEventListener('click', () => { go(i); buzz(); }));
    let x0 = null;
    camp.addEventListener('touchstart', e => { x0 = e.touches[0].clientX }, {passive:true});
    camp.addEventListener('touchend', e => { if(x0===null) return; const dx = e.changedTouches[0].clientX - x0; if(Math.abs(dx) > 50) go(k + (dx < 0 ? 1 : -1)); x0 = null; }, {passive:true});
    document.addEventListener('visibilitychange', () => { if(document.hidden) clearTimeout(t); else go(k); });
    go(0);
  }
  // inner links inside campaign tiles
  $$('[data-href]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); buzz(); location.href = b.dataset.href; }));
  // tabbed product row
  const tr = $('#trow');
  if(tr){
    const T = {kesztyu:{f:p => p.cat==='kesztyu', l:'Összes kesztyű', u:'kat=kesztyu'}, vedo:{f:p => p.cat==='sipcsont' || p.cat==='labfej', l:'Összes védő', u:'kat=sipcsont,labfej'}, ruha:{f:p => p.cat==='ruha', l:'Összes ruha', u:'kat=ruha'}, edzes:{f:p => p.cat==='edzes' || p.cat==='kieg', l:'Edzéseszközök', u:'kat=edzes,kieg'}};
    const setT = key => { tr.innerHTML = P.filter(T[key].f).slice(0,10).map(p => card(p)).join(''); tr.scrollLeft = 0; const a = $('#tab-all'); a.firstChild.textContent = T[key].l + ' '; a.href = 'termekek.html?' + T[key].u;
      $$('#tabs .tab').forEach(b => { const on = b.dataset.t===key; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }); };
    $$('#tabs .tab').forEach(b => b.addEventListener('click', () => { setT(b.dataset.t); buzz(); }));
    $$('[data-scroll]').forEach(b => b.addEventListener('click', () => { const c = tr.firstElementChild; tr.scrollBy({left: (+b.dataset.scroll) * (c ? c.offsetWidth + 20 : 300) * 2, behavior:'smooth'}); }));
    setT('kesztyu');
  }
  // sport lookbook dots
  snapDots($('#look4'), $('#look-dots'));
  // shop the look
  const sl = $('#shop-look');
  if(sl) sl.innerHTML = ['dark-power','extractor2-neon','dark-power-sg','extractor-lfv'].map(i => byId[i]).filter(Boolean).map(p => `<a class="sl" href="termek.html?id=${p.id}"><span class="ph"><img src="${img(p.imgs[0])}" alt="" width="600" height="600" loading="lazy"></span><span class="t"><b>${p.name}</b><small>${CATS[p.cat].n}</small></span><span class="pr">${ft(p.price)}</span></a>`).join('');
  // categories
  const cr = $('#cats');
  if(cr){ cr.innerHTML = Object.entries(CATS).map(([k,c]) => { const n = P.filter(p => p.cat===k).length;
      return `<a class="cat" href="termekek.html?kat=${k}"><div class="ph"><img src="${img(c.img)}" alt="" loading="lazy" width="600" height="600"></div><b>${c.n}</b><span>${n} termék</span></a>`; }).join('');
    snapDots(cr, $('#cat-dots')); }
  // bestsellers
  const bs = $('#best');
  if(bs) bs.innerHTML = ['raptor2-black-gold','special-hungary','dark-power','raptor2-sg-white','extractor-lfv','fighter-gold','gel-shock-mancs','rashguard-hun'].map(i => card(byId[i])).join('');
  // sport counts
  $$('[data-sport-n]').forEach(e => { e.textContent = P.filter(p => p.sports.includes(e.dataset.sportN)).length + ' termék'; });
  // mini glove finder
  const kg = $('#kg'), out = $('#kg-o');
  if(kg){ let use = 'edzes';
    const upd = () => { out.textContent = kg.value + ' kg'; const r = gloveOz(+kg.value, use); $('#oz').innerHTML = r.oz + '<small>oz</small>'; $('#oz-note').textContent = r.note; $('#oz-go').href = 'termekek.html?kat=kesztyu'; };
    kg.addEventListener('input', upd);
    $$('#use button').forEach(b => b.addEventListener('click', () => { $$('#use button').forEach(x => x.classList.toggle('on', x===b)); use = b.dataset.v; upd(); buzz(); }));
    upd(); }
}

/* ================= SHOP ================= */
function shop(){
  const qs = new URLSearchParams(location.search);
  const st = { kat: new Set((qs.get('kat')||'').split(',').filter(Boolean)), sport: new Set((qs.get('sport')||'').split(',').filter(Boolean)), line: new Set((qs.get('vonal')||'').split(',').filter(Boolean)), max: 30000, sort: qs.get('rend') || 'ajanlott' };
  const groups = [['kat','Kategória',Object.fromEntries(Object.entries(CATS).map(([k,c]) => [k,c.n])), p => p.cat],['sport','Sportág',SPORTS, p => p.sports],['line','Termékvonal',LINES, p => p.line]];
  const F = $('#filters');
  F.insertAdjacentHTML('beforeend', groups.map(([key,title,map,get]) => `<div class="fg"><h4>${title}</h4><div class="opts">${Object.entries(map).map(([v,l]) => { const n = P.filter(p => [].concat(get(p)).includes(v)).length; return `<button class="opt" data-g="${key}" data-v="${v}" aria-pressed="false"><span class="bx">${ic('check')}</span>${l}<span class="n">${n}</span></button>`; }).join('')}</div></div>`).join('') +
    `<div class="fg"><h4>Ár legfeljebb</h4><input type="range" id="max" min="4000" max="30000" step="500" value="30000" aria-label="Maximális ár"><div class="pricev"><span>4 000 Ft</span><b id="maxv">30 000 Ft</b></div></div>
     <button class="btn btn-ink apply" data-close-f>Mutasd a találatokat</button>`);
  const rail = $('#rail');
  rail.innerHTML = `<button class="chip fbtn" data-open-f>${ic('filter','i s')}Szűrők</button><button class="chip" data-all>Összes</button>` + Object.entries(CATS).map(([k,c]) => `<button class="chip" data-rk="${k}">${c.n}</button>`).join('');
  const grid = $('#grid'), cnt = $('#cnt'), act = $('#active');
  const BAN = {kesztyu:'diamond-gym', sipcsont:'thai', labfej:'kick', ruha:'mma', edzes:'tatami', kieg:'hungary-bench'}, pban = $('#pban');
  const setBan = () => { if(!pban) return; const k = st.kat.size===1 ? [...st.kat][0] : ''; const f = 'img/camp/' + (BAN[k] || 'raptor-ring') + '.webp'; if(!pban.src.endsWith(f)) pban.src = f; };
  function match(p){
    if(st.kat.size && !st.kat.has(p.cat)) return false;
    if(st.sport.size && !p.sports.some(s => st.sport.has(s))) return false;
    if(st.line.size && !st.line.has(p.line)) return false;
    return p.price <= st.max;
  }
  function render(){
    let list = P.filter(match);
    if(st.sort==='ar-n') list.sort((a,b) => a.price-b.price);
    if(st.sort==='ar-c') list.sort((a,b) => b.price-a.price);
    if(st.sort==='nev') list.sort((a,b) => a.name.localeCompare(b.name,'hu'));
    grid.innerHTML = list.length ? list.map(p => card(p)).join('') : `<div class="empty"><p class="h3">Nincs ilyen termék</p><p class="lead" style="margin:10px auto 18px">Próbálj kevesebb szűrőt, vagy kérdezz minket telefonon.</p><button class="btn btn-ink" data-reset>Szűrők törlése</button></div>`;
    cnt.textContent = list.length + ' termék';
    $$('.opt', F).forEach(o => { const on = st[o.dataset.g].has(o.dataset.v); o.classList.toggle('on', on); o.setAttribute('aria-pressed', on); });
    $$('[data-rk]', rail).forEach(c => c.classList.toggle('on', st.kat.has(c.dataset.rk)));
    $('[data-all]', rail).classList.toggle('on', !st.kat.size);
    const chips = [];
    groups.forEach(([key,,map]) => st[key].forEach(v => chips.push(`<button data-x="${key}:${v}">${map[v]} ${ic('x','i s')}</button>`)));
    if(st.max < 30000) chips.push(`<button data-x="max">max. ${ft(st.max)} ${ic('x','i s')}</button>`);
    act.innerHTML = chips.join('');
    const t = st.kat.size===1 ? CATS[[...st.kat][0]].n : 'Minden termék';
    $('#ptitle').textContent = t; setBan();
    const u = new URLSearchParams(); if(st.kat.size) u.set('kat',[...st.kat]); if(st.sport.size) u.set('sport',[...st.sport]); if(st.line.size) u.set('vonal',[...st.line]); if(st.sort!=='ajanlott') u.set('rend',st.sort);
    history.replaceState(null,'', location.pathname + (u.toString() ? '?' + u : ''));
  }
  F.addEventListener('click', e => { const o = e.target.closest('.opt'); if(!o) return; const s = st[o.dataset.g]; s.has(o.dataset.v) ? s.delete(o.dataset.v) : s.add(o.dataset.v); buzz(); render(); });
  $('#max').addEventListener('input', e => { st.max = +e.target.value; $('#maxv').textContent = ft(st.max); render(); });
  $('#sort').value = st.sort; $('#sort').addEventListener('change', e => { st.sort = e.target.value; render(); });
  rail.addEventListener('click', e => { const c = e.target.closest('[data-rk],[data-all]'); if(!c) return; st.kat.clear(); if(c.dataset.rk) st.kat.add(c.dataset.rk); buzz(); render(); });
  act.addEventListener('click', e => { const b = e.target.closest('[data-x]'); if(!b) return; const [g,v] = b.dataset.x.split(':'); if(g==='max'){ st.max = 30000; $('#max').value = 30000; $('#maxv').textContent = ft(30000); } else st[g].delete(v); render(); });
  document.addEventListener('click', e => { if(e.target.closest('[data-reset]')){ st.kat.clear(); st.sport.clear(); st.line.clear(); st.max = 30000; $('#max').value = 30000; $('#maxv').textContent = ft(30000); render(); } });
  const scrim = $('#scrim');
  const openF = () => { F.classList.add('open'); scrim.classList.add('on'); buzz(); };
  const closeF = () => { F.classList.remove('open'); scrim.classList.remove('on'); };
  document.addEventListener('click', e => { if(e.target.closest('[data-open-f]')) openF(); if(e.target.closest('[data-close-f]')){ closeF(); grid.scrollIntoView({block:'start'}); } });
  scrim.addEventListener('click', closeF);
  render();
}

/* ================= PRODUCT ================= */
function product(){
  const id = new URLSearchParams(location.search).get('id');
  const p = byId[id] || P[0];
  document.title = p.name + ' – 4Fight Professional';
  $('#crumb-cat').textContent = CATS[p.cat].n; $('#crumb-cat').href = 'termekek.html?kat=' + p.cat; $('#crumb-nm').textContent = p.name;
  const track = $('#track');
  track.innerHTML = p.imgs.map((f,i) => `<img src="${img(f)}" alt="${p.name} – ${i+1}. kép" width="600" height="600" ${i?'loading="lazy"':''}>`).join('');
  $('#thumbs').innerHTML = p.imgs.map((f,i) => `<button aria-label="${i+1}. kép" class="${i?'':'on'}"><img src="${img(f)}" alt="" width="600" height="600" loading="lazy"></button>`).join('');
  $$('#thumbs button').forEach((b,i) => b.addEventListener('click', () => { track.style.transform = `translateX(-${i*100}%)`; $$('#thumbs button').forEach((x,k) => x.classList.toggle('on', k===i)); }));
  snapDots(track, $('#gdots'), $('#mainph'));
  $('#line').innerHTML = `<span class="badge ${p.line==='Professional'?'gold':''}">${p.line}</span><span class="label" style="color:var(--muted)">${CATS[p.cat].n} · ${p.mat}</span>`;
  $('#pname').textContent = p.name;
  $('#price').innerHTML = ft(p.price) + (p.old ? ` <s>${ft(p.old)}</s>` : '') + (['sipcsont','labfej','edzes'].includes(p.cat) && /pár/i.test(p.specs.join(' ')) ? ' <small>/ pár</small>' : p.id==='tatami-optimum' ? ' <small>/ db, 5 db-os csomag</small>' : '');
  $('#desc').textContent = p.short;
  $('#specs').innerHTML = p.specs.map(s => `<li>${ic('check')}<span>${s}</span></li>`).join('') + `<li>${ic('check')}<span>Sportág: ${p.sports.map(s => SPORTS[s]).join(', ')}</span></li>`;
  let size = '';
  const sz = $('#sizes'), szb = $('#sizebox');
  if(p.sizes.length){ $('#slabel').textContent = p.slabel; sz.innerHTML = p.sizes.map(s => `<button data-s="${s}">${s}</button>`).join('');
    sz.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; size = b.dataset.s; $$('button', sz).forEach(x => x.classList.toggle('on', x===b)); $('#szsel').textContent = size; buzz(); });
  } else szb.remove();
  const q = $('#q');
  $('#qm').addEventListener('click', () => { q.value = Math.max(1, (+q.value||1) - 1); buzz(); });
  $('#qp').addEventListener('click', () => { q.value = Math.min(99, (+q.value||1) + 1); buzz(); });
  function need(){ if(p.sizes.length && !size){ $$('button', sz).forEach(b => { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }); toast('Válassz ' + p.slabel.toLowerCase() + 'ot'); sz.scrollIntoView({block:'center'}); return false; } return true; }
  const add = () => { if(!need()) return false; cart.add(p.id, size, Math.max(1, +q.value||1)); buzz(); toast(p.name + ' a kosárban'); return true; };
  $$('[data-add]').forEach(b => b.addEventListener('click', add));
  $$('[data-want]').forEach(b => b.addEventListener('click', () => { if(add()) setTimeout(() => location.href = 'kosar.html#urlap', 350); }));
  $('#ask').href = smsLink(`Szia! Érdeklődnék: ${p.name} (${ft(p.price)}). Van raktáron${p.sizes.length ? ' és milyen méretben' : ''}?`);
  const rel = (p.pair.length ? p.pair : []).concat(P.filter(x => x.cat===p.cat && x.id!==p.id).map(x => x.id)).filter((v,i,a) => a.indexOf(v)===i && v!==p.id).slice(0,4);
  $('#rel').innerHTML = rel.map(i => card(byId[i])).join('');
  const b = document.createElement('nav'); b.className='bbar'; b.setAttribute('aria-label','Vásárlás');
  b.innerHTML = `<a href="${$('#ask').href}">${ic('chat')}<span>Kérdés</span></a><button type="button" class="cta" data-add>${ic('bag')}<span>Kosárba · ${ft(p.price)}</span></button>`;
  document.body.appendChild(b);
  $('[data-add]', b).addEventListener('click', add);
}

/* ================= SIZE FINDER ================= */
function sizes(){
  // glove
  let use = 'edzes'; const kg = $('#g-kg');
  const gup = () => { $('#g-kg-o').textContent = kg.value + ' kg'; const r = gloveOz(+kg.value, use); $('#g-oz').innerHTML = r.oz + '<small>oz</small>'; $('#g-note').textContent = r.note;
    $$('#g-chart tr[data-oz]').forEach(tr => tr.classList.toggle('hl', +tr.dataset.oz === r.oz)); };
  kg.addEventListener('input', gup);
  $$('#g-use button').forEach(b => b.addEventListener('click', () => { $$('#g-use button').forEach(x => x.classList.toggle('on', x===b)); use = b.dataset.v; gup(); buzz(); }));
  gup();
  // foot
  const FT = [[20,'XXS'],[22,'XS'],[24,'S'],[26,'M'],[27.5,'L'],[99,'XL']];
  const ff = $('#f-cm');
  const fup = () => { const v = parseFloat((ff.value||'').replace(',','.')); const ok = v >= 15 && v <= 34;
    $('#f-res').innerHTML = ok ? FT.find(r => v <= r[0])[1] : '–';
    $('#f-note').textContent = ok ? `A védő hossza ideálisan ${(v+1).toLocaleString('hu-HU')}–${(v+2).toLocaleString('hu-HU')} cm. Ennél hosszabbat ne válassz, mert elakadhat a talajon.` : 'Írd be a talpad hosszát a saroktól a nagylábujj végéig (15–34 cm).'; };
  ff.addEventListener('input', fup); fup();
  // shin
  const SH = [[150,'XS'],[165,'S'],[178,'M'],[188,'L'],[999,'XL']];
  const sh = $('#s-cm');
  const sup = () => { $('#s-cm-o').textContent = sh.value + ' cm'; const s = SH.find(r => +sh.value < r[0])[1]; $('#s-res').textContent = s; };
  sh.addEventListener('input', sup); sup();
  // enter → next
  $$('input[enterkeyhint=next]').forEach(i => i.addEventListener('keydown', e => { if(e.key==='Enter'){ e.preventDefault(); i.blur(); } }));
  $$('[data-ask]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = a.dataset.ask === 'g' ? `Szia! ${kg.value} kg vagyok, ${$('#g-oz').textContent.replace('oz',' oz')} kesztyűt keresek. Mit ajánlotok?` : a.dataset.ask === 'f' ? `Szia! A talpam ${ff.value || '?'} cm. Melyik lábfejvédő méret jó?` : `Szia! ${sh.value} cm magas vagyok, sípcsontvédőt keresek (${$('#s-res').textContent}). Mit ajánlotok?`; location.href = smsLink(t); }));
}

/* ================= CART ================= */
function smsLink(t){ const ios = /iPad|iPhone|iPod/.test(navigator.userAgent); return `sms:${PHONE}${ios ? '&' : '?'}body=${encodeURIComponent(t)}`; }
function cartPage(){
  const list = $('#items'), sum = $('#sum');
  function render(){
    const a = cart.get().filter(x => byId[x.id]);
    if(!a.length){ list.innerHTML = `<div class="cempty"><p class="h3">Még üres a kosár</p><p class="lead" style="margin:10px auto 20px">Tegyél bele termékeket, és egy üzenetben elküldjük nekünk a listát. Nem kell fizetni, visszaírunk a készletről és a szállításról.</p><a class="btn btn-ink" href="termekek.html">Termékek ${ic('arrow')}</a></div>`; sum.innerHTML=''; progress(); return; }
    list.innerHTML = a.map((x,i) => { const p = byId[x.id]; return `<div class="it" data-i="${i}">
      <a class="ph" href="termek.html?id=${p.id}"><img src="${img(p.imgs[0])}" alt="${p.name}" width="600" height="600"></a>
      <div><h3>${p.name}</h3><div class="sub">${p.sizes.length ? `<label class="sr" for="sz${i}">${p.slabel}</label><select id="sz${i}" data-size>${p.sizes.map(s => `<option ${s===x.size?'selected':''}>${s}</option>`).join('')}</select>` : ''}<span>${ft(p.price)} / db</span></div></div>
      <div class="rt"><b>${ft(p.price*x.qty)}</b><div class="qty"><button data-d="-1" aria-label="Kevesebb">${ic('minus')}</button><input value="${x.qty}" inputmode="numeric" aria-label="Mennyiség" data-q><button data-d="1" aria-label="Több">${ic('plus')}</button></div><button class="rm" data-rm>Törlés</button></div></div>`; }).join('');
    sum.innerHTML = `<span>Tájékoztató összeg<small>A végleges árat és a szállítási díjat visszaigazoljuk.</small></span><span>${ft(cart.total())}</span>`;
    progress();
  }
  list.addEventListener('click', e => { const it = e.target.closest('.it'); if(!it) return; const a = cart.get(); const x = a[+it.dataset.i];
    const d = e.target.closest('[data-d]'); if(d){ x.qty = Math.max(1, Math.min(99, x.qty + +d.dataset.d)); cart.set(a); buzz(); render(); }
    if(e.target.closest('[data-rm]')){ a.splice(+it.dataset.i,1); cart.set(a); buzz(); render(); toast('Törölve a kosárból'); } });
  list.addEventListener('change', e => { const it = e.target.closest('.it'); if(!it) return; const a = cart.get(); const x = a[+it.dataset.i];
    if(e.target.matches('[data-size]')) x.size = e.target.value; if(e.target.matches('[data-q]')) x.qty = Math.max(1, Math.min(99, parseInt(e.target.value)||1)); cart.set(a); render(); });

  const form = $('#urlap');
  const req = $$('[data-req]', form);
  function valid(el){ const v = el.value.trim(); if(el.type==='email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); if(el.type==='tel') return v.replace(/\D/g,'').length >= 9; return v.length >= 2; }
  function check(el, show){ const ok = valid(el); if(show) el.closest('.fr').classList.toggle('err', !ok); return ok; }
  req.forEach(el => { el.addEventListener('blur', () => { if(el.value) check(el, true); }); el.addEventListener('input', () => { if(el.closest('.fr').classList.contains('err')) check(el, true); progress(); }); });
  $$('input,select', form).forEach((el, i, arr) => { if(el.getAttribute('enterkeyhint')==='next') el.addEventListener('keydown', e => { if(e.key==='Enter'){ e.preventDefault(); const nx = arr[i+1]; nx ? nx.focus() : null; } }); });
  function progress(){ const done = req.filter(el => valid(el)).length + (cart.count() ? 1 : 0); const total = req.length + 1; const r = $('#ring-fg'); if(r){ const C = 2*Math.PI*12; r.style.strokeDasharray = C; r.style.strokeDashoffset = C * (1 - done/total); $('#ring-t').textContent = done===total ? 'Kész, küldheted' : `${done}/${total} kész`; } }
  function body(){
    const a = cart.get().filter(x => byId[x.id]); const f = Object.fromEntries(new FormData(form));
    const lines = a.map(x => { const p = byId[x.id]; return `- ${p.name}${x.size ? ' (' + x.size + ')' : ''} × ${x.qty} = ${ft(p.price*x.qty)}`; });
    return `Ajánlatkérés – 4Fight\n\n${lines.join('\n')}\nTájékoztató összesen: ${ft(cart.total())}\n\nNév: ${f.nev}\nTelefon: ${f.tel}\nE-mail: ${f.email}\nÁtvétel: ${f.atvetel}${f.irsz ? '\nIrányítószám, település: ' + f.irsz : ''}${f.egyesulet ? '\nEgyesületi / nagyobb tételes igény' : ''}${f.uzenet ? '\nMegjegyzés: ' + f.uzenet : ''}`;
  }
  function go(kind){
    const bad = req.filter(el => !check(el, true));
    if(!cart.count()){ toast('Előbb tegyél terméket a kosárba'); list.scrollIntoView({block:'start'}); return; }
    if(bad.length){ bad[0].focus(); toast('Nézd át a pirossal jelölt mezőt'); buzz(); return; }
    buzz();
    if(kind==='sms') location.href = smsLink(body());
    else location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Ajánlatkérés – ' + (form.nev.value.trim()))}&body=${encodeURIComponent(body())}`;
  }
  $('#send-mail').addEventListener('click', () => go('mail'));
  $('#send-sms').addEventListener('click', () => go('sms'));
  form.addEventListener('submit', e => { e.preventDefault(); go('mail'); });
  $('#copy').addEventListener('click', () => { (navigator.clipboard ? navigator.clipboard.writeText(MAIL) : Promise.reject()).then(() => toast('E-mail-cím kimásolva')).catch(() => toast(MAIL)); });
  // mobile bottom bar: list → form ring
  const b = document.createElement('nav'); b.className='bbar'; b.setAttribute('aria-label','Küldés');
  b.innerHTML = `<a href="termekek.html">${ic('left')}<span class="hide-xs">Vásárlás</span></a>
    <button type="button" data-goform><svg class="ring" viewBox="0 0 30 30"><circle class="bg" cx="15" cy="15" r="12"/><circle class="fg" id="ring-fg" cx="15" cy="15" r="12" transform="rotate(-90 15 15)"/></svg><span class="rtxt">Adatok<small id="ring-t">0/4 kész</small></span></button>
    <button type="button" class="cta" data-send>${ic('mail')}<span>Küldés</span></button>`;
  document.body.appendChild(b);
  $('[data-goform]').addEventListener('click', () => { form.scrollIntoView({block:'start'}); setTimeout(() => (req.find(el => !valid(el)) || req[0]).focus({preventScroll:true}), 400); });
  $('[data-send]').addEventListener('click', () => go('mail'));
  render();
}

function brand(){
  $('#sms-q').href = smsLink('Szia! Érdeklődnék a 4Fight termékekről.');
  $('#copy-m').addEventListener('click', () => { (navigator.clipboard ? navigator.clipboard.writeText(MAIL) : Promise.reject()).then(() => toast('E-mail-cím kimásolva')).catch(() => toast(MAIL)); buzz(); });
}
shell();
({home, shop, product, size: sizes, cart: cartPage, brand})[page]?.();
})();
