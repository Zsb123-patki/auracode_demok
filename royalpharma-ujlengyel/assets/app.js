/* Royalpharma demó – közös logika */
const ORDER_EMAIL='kapcsolat@royalpharma.hu';
const PHONE='+36 70 279 9446', PHONE_RAW='+36702799446';
const FREE_SHIP=30000;
const I={
 arr:'<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 8h12M9.5 3.5 14 8l-4.5 4.5"/></svg>',
 arl:'<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M14 8H2M6.5 3.5 2 8l4.5 4.5"/></svg>',
 bag:'<svg class="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3.5 6.5h13l-1 11h-11z"/><path d="M7 8.5V5a3 3 0 0 1 6 0v3.5"/></svg>',
 plus:'<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M8 2v12M2 8h12"/></svg>',
 minus:'<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 8h12"/></svg>',
 menu:'<svg class="ico" style="width:22px;height:22px" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 7h18M2 15h18"/></svg>',
 close:'<svg class="ico" style="width:22px;height:22px" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.3"><path d="m4 4 14 14M18 4 4 18"/></svg>',
 check:'<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="m2.5 8.5 3.5 3.5 7.5-8"/></svg>',
 search:'<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="7" cy="7" r="4.8"/><path d="m10.5 10.5 4 4"/></svg>',
 user:'<svg class="ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="10" cy="7" r="3.5"/><path d="M3 17.5c1.2-3.3 3.8-5 7-5s5.8 1.7 7 5"/></svg>',
 swipe:'<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M1 8h14M4 5 1 8l3 3M12 5l3 3-3 3"/></svg>'
};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=document.body.dataset.page;
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};

/* ---- kosár ---- */
const Cart={
 get(){try{return JSON.parse(localStorage.getItem('rp_cart')||'[]')}catch(e){return[]}},
 set(c){localStorage.setItem('rp_cart',JSON.stringify(c));Cart.badge()},
 add(slug,vi,q=1){const c=Cart.get();const it=c.find(x=>x.slug===slug&&x.vi===vi);it?it.q+=q:c.push({slug,vi,q});Cart.set(c)},
 count(){return Cart.get().reduce((a,b)=>a+b.q,0)},
 items(){return Cart.get().map(x=>{const p=PRODUCTS.find(p=>p.slug===x.slug);if(!p)return null;const v=p.variants[x.vi]||p.variants[0];return{...x,p,v,sum:v.price*x.q}}).filter(Boolean)},
 total(){return Cart.items().reduce((a,b)=>a+b.sum,0)},
 badge(){$$('.cart-n').forEach(e=>{const n=Cart.count();e.textContent=n;e.dataset.n=n})}
};

/* ---- toast ---- */
let tt;function toast(html){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.innerHTML=html;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
function added(p){buzz();toast(`${I.check}<span>${p.name} a kosárban</span><a href="kosar.html">Kosár</a>`)}

/* ---- fejléc / lábléc ---- */
function chrome(){
 const cur=n=>page===n?' aria-current="page"':'';
 const hdr=`<div class="ann label">Ingyenes házhozszállítás 30 000 Ft felett · A HealthAid kizárólagos magyarországi forgalmazója</div>
 <header class="hdr"><div class="wrap">
  <div style="display:flex;align-items:center"><button class="burger" aria-label="Menü" aria-expanded="false">${I.menu}</button>
   <nav class="nav l"><a href="termekek.html"${cur('shop')}>Termékek</a><a href="termekek.html?kat=nok">Nőknek</a><a href="termekek.html?kat=ferfi">Férfiaknak</a><a href="termekek.html?kat=gyermek">Gyermekeknek</a></nav></div>
  <a class="brand" href="index.html" aria-label="Royalpharma főoldal"><img class="logo" src="assets/logo.png" alt="" width="135" height="135"><span><b>Royalpharma</b><small>Étrend-kiegészítők · 1996</small></span></a>
  <div class="hdr-r"><nav class="nav"><a href="index.html"${cur('home')}>Főoldal</a><a href="rolunk.html"${cur('about')}>Rólunk</a><a href="kapcsolat.html"${cur('contact')}>Kapcsolat</a></nav>
   <a class="acct-btn" href="fiok.html" aria-label="Fiókom"${cur('account')}>${I.user}<span class="label">Fiók</span></a><a class="cart-btn" href="kosar.html" aria-label="Kosár">${I.bag}<span class="label">Kosár</span><span class="cart-n" data-n="0">0</span></a></div>
 </div></header>
 <nav class="mnav" aria-label="Mobil menü"><a href="index.html">Főoldal ${I.arr}</a><a href="termekek.html">Összes termék ${I.arr}</a><a href="termekek.html?kat=nok">Nőknek ${I.arr}</a><a href="termekek.html?kat=ferfi">Férfiaknak ${I.arr}</a><a href="termekek.html?kat=gyermek">Gyermekeknek ${I.arr}</a><a href="rolunk.html">Rólunk ${I.arr}</a><a href="kapcsolat.html">Kapcsolat ${I.arr}</a><a href="fiok.html">Fiókom ${I.arr}</a></nav>`;
 document.body.insertAdjacentHTML('afterbegin',hdr);
 const ftr=`<footer class="ftr"><div class="wrap"><div class="ftr-g">
  <div><a class="brand" href="index.html"><img class="logo" src="assets/logo.png" alt="" width="135" height="135"><span><b>Royalpharma</b><small>Étrend-kiegészítők · 1996</small></span></a><p style="margin-top:20px;max-width:26em">Uniós gyártású, OGYÉI-bejelentett étrend-kiegészítők. Termékeink patikákban, gyógynövényboltokban és biboltokban is kaphatók.</p></div>
  <div><div class="label">Termékek</div><ul>${CATS.slice(0,6).map(c=>`<li><a href="termekek.html?kat=${c.id}">${c.name}</a></li>`).join('')}</ul></div>
  <div><div class="label">Információ</div><ul><li><a href="rolunk.html">Rólunk</a></li><li><a href="kapcsolat.html">Kapcsolat</a></li><li><a href="kapcsolat.html#szallitas">Szállítás és rendelés</a></li><li><a href="fiok.html">Fiókom</a></li><li><a href="kosar.html">Kosár</a></li></ul></div>
  <div><div class="label">Elérhetőség</div><ul><li><a href="mailto:${ORDER_EMAIL}">${ORDER_EMAIL}</a></li><li><a href="tel:${PHONE_RAW}">${PHONE}</a></li><li>2724 Újlengyel, Petőfi Sándor u. 48.</li></ul></div>
 </div><div class="ftr-b label"><span>© Royal Pharma Kft. · Adószám 11421843-2-13</span><span>Az étrend-kiegészítő nem helyettesíti a kiegyensúlyozott, vegyes étrendet és az egészséges életmódot.</span></div></div></footer>`;
 document.body.insertAdjacentHTML('beforeend',ftr);
 const b=$('.burger'),m=$('.mnav');
 const setTop=()=>{const h=$('.hdr').getBoundingClientRect();m.style.setProperty('--hdr-b',h.bottom+'px')};
 b.addEventListener('click',()=>{setTop();const on=m.classList.toggle('on');b.setAttribute('aria-expanded',on);b.innerHTML=on?I.close:I.menu});
 Cart.badge();
}

/* ---- termékkártya ---- */
function card(p){const v=p.variants[0];const many=p.variants.length>1;
 return `<article class="card"><a class="ph" href="termek.html?p=${p.slug}"><span class="tag label">${p.tags[0]||catName(p.cat)}</span><img src="${imgUrl(v.img)}" alt="${p.name}" loading="lazy" referrerpolicy="no-referrer" width="600" height="600"></a>
 <div><div class="label mute">${catName(p.cat)}</div><h3><a href="termek.html?p=${p.slug}">${p.name}</a></h3></div>
 <div class="meta"><span>${fmt(minPrice(p))}${many?'-tól':''}</span><span class="mute" style="font-size:13px">${many?p.variants.length+' kiszerelés':v.label}</span></div>
 <button class="add" data-add="${p.slug}">Kosárba</button></article>`}
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(!a)return;const p=PRODUCTS.find(x=>x.slug===a.dataset.add);Cart.add(p.slug,0,1);added(p)});

/* ---- húzható sáv: pötty/csík + nyilak ---- */
function railCtl(rail,ctl){
 const bar=$('.rail-bar i',ctl);
 const upd=()=>{const max=rail.scrollWidth-rail.clientWidth;const w=Math.min(1,rail.clientWidth/rail.scrollWidth);bar.style.width=(w*100)+'%';bar.style.left=(max>0?(rail.scrollLeft/max)*(1-w)*100:0)+'%'};
 /* IntersectionObserver: a sáv helyzetét a látható kártyák alapján frissítjük (nincs scroll-esemény) */
 const io=new IntersectionObserver(()=>upd(),{root:rail,threshold:[0,.5,1]});
 const watch=()=>{io.disconnect();[...rail.children].forEach(c=>io.observe(c));upd()};
 const step=d=>{const c=rail.children[0];rail.scrollBy({left:d*(c?c.getBoundingClientRect().width+16:300),behavior:'smooth'})};
 $$('[data-dir]',ctl).forEach(b=>b.addEventListener('click',()=>step(+b.dataset.dir)));
 watch();return watch;
}
chrome();
