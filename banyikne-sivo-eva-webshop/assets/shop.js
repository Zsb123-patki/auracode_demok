/* Mancs & Bajusz – demó webshop (statikus, a kosár a böngészőben tárolódik) */
const SHOP={
  tel:'+36307414990', telTxt:'+36 30 741 4990', mail:'evahajos2222@gmail.com',
  freeShip:15000
};
const CATS={felszereles:'Felszerelés',jatek:'Játék',fekhely:'Fekhely és pihenő',vitamin:'Vitamin',jutalomfalat:'Jutalomfalat',apolas:'Ápolás'};
const PETS={kutya:'Kutyáknak',macska:'Macskáknak'};
const P=[
 {id:'parnazott-ham',n:'Párnázott hám',a:'kutya',c:'felszereles',p:6990,img:'ham',x:['kutya','felszereles'],s:'Puha, dörzsölésmentes hám sétához és túrához.',tag:'Kedvenc',
  o:{l:'Méret',v:[['S · 3–8 kg',6990],['M · 8–20 kg',7490],['L · 20–40 kg',7990]]},
  d:'A mellkasnál és a hátnál párnázott hám egyenletesen osztja el a húzóerőt, így a nyak szabad marad. Két ponton állítható, fényvisszaverő szegéllyel.',
  u:'Mérd meg a kutyád mellkaskörfogatát a mellső lábak mögött. Ha két méret között van, írj, segítek választani.'},
 {id:'poraz-nyakorv',n:'Póráz és nyakörv szett',a:'kutya',c:'felszereles',p:7490,img:'poraz',x:['kutya'],s:'Púderrózsaszín heveder, réz csatokkal.',tag:'Új',
  o:{l:'Méret',v:[['S · 25–35 cm',7490],['M · 35–45 cm',7990],['L · 45–60 cm',8490]]},
  d:'Puha tapintású, mosható heveder, 150 cm-es pórázzal. A csat egy kézzel is könnyen nyitható.',
  u:'A nyakörv akkor jó, ha két ujjad befér alá.'},
 {id:'kutyafekhely',n:'Puha kutyafekhely',a:'kutya',c:'fekhely',p:12990,img:'fekhely-kutya',x:['kutya'],s:'Magas peremű, mosható huzattal.',
  o:{l:'Méret',v:[['M · 60 cm',12990],['L · 80 cm',15990],['XL · 100 cm',19990]]},
  d:'A magas perem jó fejtámasz, a csúszásmentes alj a hideg padlótól is véd. A huzat levehető, 30 fokon mosható.',
  u:'Mérd le, mekkora helyen alszik kinyújtózva a kedvenced, és adj hozzá 10–15 cm-t.'},
 {id:'fem-tal',n:'Csúszásmentes fém tál',a:'kutya',c:'felszereles',p:2990,img:'tal',x:['felszereles'],s:'Rozsdamentes acél, gumírozott talppal.',
  o:{l:'Űrtartalom',v:[['0,5 l',2990],['1 l',3490],['2 l',3990]]},
  d:'Higiénikus, mosogatógépben mosható tál, amely nem csúszik el evés közben.',u:'Etetéshez és itatáshoz is.'},
 {id:'kotelajatek',n:'Fonott kötéljáték',a:'kutya',c:'jatek',p:2490,img:'kotel',x:['kutya'],s:'Pamutból fonva, húzáshoz és rágáshoz.',tag:'Kedvenc',
  d:'A pamutszálak rágás közben a fogakat is tisztítják. Színes, jól látható a fűben is.',u:'Közös játékhoz ajánlott; ha szétrágta, cseréld.'},
 {id:'ragojatek',n:'Jutalomfalat-adagoló rágójáték',a:'kutya',c:'jatek',p:3990,img:'rago',x:['jutalomfalat'],s:'Strapabíró gumi, töltsd meg falatokkal.',
  o:{l:'Méret',v:[['S',3490],['M',3990],['L',4690]]},
  d:'Lefoglalja az egyedül maradó kutyát: a falatokat lassan, játék közben kell kiszednie. Ugrál, kiszámíthatatlanul pattan.',u:'Mosogatógépben mosható.'},
 {id:'natur-falatok',n:'Natúr jutalomfalatok, 200 g',a:'kutya',c:'jutalomfalat',p:1990,img:'falatok',x:['jutalomfalat'],s:'Csont alakú, sütött falatok tanításhoz.',
  o:{l:'Íz',v:[['Csirke',1990],['Lazac',2190],['Bárány',2190]]},
  d:'Kevés összetevő, mesterséges színezék nélkül. Kicsi, könnyen törhető, ezért jutalmazáshoz ideális.',u:'Napi adag: testsúlykilogrammonként 2–3 db.'},
 {id:'izuletvedo',n:'Ízületvédő falatok, 60 db',a:'kutya',c:'vitamin',p:5490,old:6290,img:'izulet',x:['kutya'],s:'Glükózaminnal és kondroitinnel.',tag:'Akció',
  d:'Ízletes, rágható tabletta idősebb és nagytestű kutyáknak, akiknek többet kell mozogniuk. Étrend-kiegészítő, nem gyógyszer.',u:'10 kg-onként napi 1 db. Tartós panasznál kérd ki az állatorvos véleményét.'},
 {id:'ugyessegi-szett',n:'Ügyességi játékszett cicáknak',a:'macska',c:'jatek',p:3490,img:'macska-jatek',x:['macska'],s:'Labdák, egerek, csörgők egy dobozban.',
  d:'Hét különböző textúrájú játék, hogy mindig legyen új a lakásmacskának is.',u:'Rendszeresen cseréld, így nem unja meg.'},
 {id:'tollas-palca',n:'Tollas játékpálca',a:'macska',c:'jatek',p:1990,img:'tollas',x:['macska'],s:'A közös játék kedvence.',tag:'Kedvenc',
  d:'Rugalmas pálca, cserélhető tollas véggel. Napi 10 perc közös vadászat sokat jelent egy lakásmacskának.',u:'Használat után tedd el, hogy ne rágja meg felügyelet nélkül.'},
 {id:'labdapalya',n:'Labdapálya macskáknak',a:'macska',c:'jatek',p:4490,img:'labdapalya',x:['macska'],s:'Három labda, körbe-körbe, órákig.',tag:'Új',
  d:'Csúszásmentes talpú, háromszintes pálya. Egyedül is leköti a cicát.',u:'Kölyköknek és felnőtt macskáknak.'},
 {id:'kaparofa',n:'Kaparófa pihenővel',a:'macska',c:'fekhely',p:14990,img:'kaparofa',x:['macska'],s:'Szizál oszlop, puha pihenőtálca.',
  o:{l:'Magasság',v:[['60 cm',14990],['90 cm',19990]]},
  d:'Stabil, nehéz talp, természetes szizál kötél. A bútorokat is megkíméli.',u:'Az ablak közelébe tedd, onnan szeret kilátni.'},
 {id:'macskafekhely',n:'Gömbölyödős macskafekhely',a:'macska',c:'fekhely',p:8990,img:'fekhely-macska',x:['macska'],s:'Puha, meleg, magas peremű.',
  d:'Kerek, párnás fekhely, amelybe a cica teljesen bele tud bújni.',u:'A huzat 30 fokon mosható.'},
 {id:'szallitobox',n:'Szállítóbox',a:'macska',c:'felszereles',p:11990,img:'box',x:['macska'],s:'Kemény héj, szellőző rácsos ajtó.',
  d:'Állatorvoshoz, utazáshoz. Felülről és elölről is nyitható, a puha betét kivehető.',u:'Kis kutyáknak (max. 8 kg) is jó.'},
 {id:'szorapolo-kefe',n:'Szőrápoló kefe',a:'macska',c:'apolas',p:2990,img:'macska-sarga',x:['macska'],s:'Fényes, csomómentes bundáért.',
  d:'Puha tüskék, amelyek nem karcolnak. A kiszedett szőr egy gombnyomással lecsúszik.',u:'Vedléskor naponta, máskor hetente kétszer.'},
 {id:'szorpaszta',n:'Szőr- és bőrápoló paszta',a:'macska',c:'vitamin',p:3290,img:'szorpaszta',x:['macska'],s:'Biotinnal, cinkkel, omega-zsírsavakkal.',
  d:'Ízletes paszta, amelyet a legtöbb cica magától lenyal. Étrend-kiegészítő.',u:'Napi 2–3 cm a mancsra vagy az eledelre.'},
 {id:'lazacolaj',n:'Lazacolaj omega-3',a:'mindketto',c:'vitamin',p:3990,img:'lazacolaj',x:['vitamin-macska','kutya'],s:'Kutyáknak és macskáknak, pumpás flakonban.',tag:'Kedvenc',
  o:{l:'Kiszerelés',v:[['250 ml',3990],['500 ml',6490]]},
  d:'Hidegen sajtolt lazacolaj a fényes szőrért és az egészséges bőrért. Az eledelre pumpálva adagold.',u:'Macska: napi 1 pumpa. Kutya: 10 kg-onként napi 1 pumpa.'},
 {id:'probiotikum',n:'Probiotikum por',a:'mindketto',c:'vitamin',p:3790,img:'probiotikum',x:['vitamin-macska'],s:'Érzékeny emésztésű kedvenceknek.',
  d:'Élőflórás por, amely kíméletesen támogatja az emésztést, például eledelváltáskor. Étrend-kiegészítő.',u:'Napi 1 mérőkanál az eledelre szórva.'}
];
const byId=id=>P.find(p=>p.id===id);
const ft=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0Ft';
const petLabel=a=>a==='mindketto'?'Kutyáknak és macskáknak':PETS[a];
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* kosár */
const Cart={
  k:'mb-kosar',
  get(){try{return JSON.parse(localStorage.getItem(this.k))||[]}catch(e){return[]}},
  set(v){try{localStorage.setItem(this.k,JSON.stringify(v))}catch(e){};this.badge();document.dispatchEvent(new Event('cart'))},
  add(id,opt,q=1){const c=this.get();const key=id+'|'+(opt||'');const l=c.find(x=>x.key===key);if(l)l.q+=q;else c.push({key,id,opt:opt||'',q});this.set(c)},
  qty(key,q){let c=this.get();c=c.map(x=>x.key===key?{...x,q}:x).filter(x=>x.q>0);this.set(c)},
  clear(){this.set([])},
  unit(l){const p=byId(l.id);if(!p)return 0;if(p.o){const v=p.o.v.find(v=>v[0]===l.opt);if(v)return v[1]}return p.p},
  count(){return this.get().reduce((s,l)=>s+l.q,0)},
  total(){return this.get().reduce((s,l)=>s+this.unit(l)*l.q,0)},
  badge(){const n=this.count();$$('.cart-count').forEach(b=>{b.textContent=n||'';b.dataset.n=n})}
};

let toastT;
function toast(html){const el=$('#toast');el.innerHTML=html;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2800)}
function added(p,opt){toast('<span>'+esc(p.n)+(opt?' ('+esc(opt.split(' · ')[0])+')':'')+' a kosárban</span><a href="kosar.html">Kosár</a>')}

/* termékkártya */
function card(p){
  const href='termek.html?id='+p.id;
  const from=p.o&&p.o.v.length>1?'<small class="muted" style="font-weight:400">-tól</small>':'';
  return '<article class="card"><figure><img src="img/'+p.img+'.jpg" width="880" height="1100" alt="'+esc(p.n)+'" loading="lazy">'+(p.tag?'<span class="tag">'+p.tag+'</span>':'')+'</figure>'+
  '<h3><a href="'+href+'">'+esc(p.n)+'</a></h3><p class="meta">'+petLabel(p.a)+' · '+CATS[p.c]+'</p>'+
  '<div class="row"><span class="price">'+ft(p.p)+from+(p.old?'<s>'+ft(p.old)+'</s>':'')+'</span>'+
  '<button class="add" data-add="'+p.id+'" aria-label="'+esc(p.n)+' kosárba"><span class="ico i-plus"></span><span class="t">Kosárba</span></button></div></article>';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-add]');if(!b)return;
  e.preventDefault();buzz();
  const p=byId(b.dataset.add);const opt=p.o?p.o.v[0][0]:'';
  Cart.add(p.id,opt,1);added(p,opt);
  b.classList.add('ok');const t=b.querySelector('.t');const old=t&&t.textContent;if(t)t.textContent='Kosárban';
  setTimeout(()=>{b.classList.remove('ok');if(t)t.textContent=old},1400);
});

/* húzható sávok */
function rail(railEl,ctl){
  if(!ctl)return;const items=[...railEl.children];const cnt=$('.count',ctl),prev=$('.prev',ctl),next=$('.next',ctl);
  let cur=0;const ratio=new Map();
  const upd=()=>{cnt.textContent=(cur+1)+'/'+items.length;prev.disabled=cur===0;next.disabled=cur===items.length-1};
  const io=new IntersectionObserver(es=>{es.forEach(e=>ratio.set(e.target,e.intersectionRatio));let best=-1;items.forEach((it,i)=>{const r=ratio.get(it)||0;if(r>best+.01){best=r;cur=i}});upd()},{root:railEl,rootMargin:'0px -35% 0px 0px',threshold:[0,.25,.5,.75,1]});
  items.forEach(i=>io.observe(i));
  const go=i=>{i=Math.max(0,Math.min(items.length-1,i));railEl.scrollTo({left:items[i].offsetLeft-items[0].offsetLeft,behavior:'smooth'})};
  prev.onclick=()=>{buzz();go(cur-1)};next.onclick=()=>{buzz();go(cur+1)};upd();
}

/* közös: menü, kosárjelző */
document.addEventListener('DOMContentLoaded',()=>{
  Cart.badge();
  const mb=$('.menu-btn'),dr=$('#drawer');
  if(mb&&dr){
    const setMenu=o=>{dr.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.firstElementChild.className='ico '+(o?'i-close':'i-menu')};
    mb.addEventListener('click',()=>{buzz();setMenu(!dr.classList.contains('open'))});
    $$('a',dr).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
    const hdr=$('header.site');const place=()=>{dr.style.top=hdr.getBoundingClientRect().bottom+'px'};
    mb.addEventListener('click',place);
  }
  const page=document.body.dataset.page;
  ({fooldal:initHome,termekek:initList,termek:initProduct,kosar:initCart,penztar:initCheckout,rolam:initAbout}[page]||(()=>{}))();
});
addEventListener('storage',()=>Cart.badge());

/* ===== FŐOLDAL ===== */
function initHome(){
  const lists={nepszeru:P.filter(p=>p.tag==='Kedvenc'||p.tag==='Akció').slice(0,4),uj:[byId('labdapalya'),byId('poraz-nyakorv'),byId('kaparofa'),byId('szallitobox')],vitamin:P.filter(p=>p.c==='vitamin')};
  const g=$('#best'),ctl=$('#best-ctl');
  const show=k=>{g.innerHTML=lists[k].map(card).join('');g.scrollLeft=0;rail(g,ctl);$$('#best-tabs .tab').forEach(t=>t.setAttribute('aria-selected',t.dataset.k===k))};
  $$('#best-tabs .tab').forEach(t=>t.addEventListener('click',()=>{buzz();show(t.dataset.k)}));
  show('nepszeru');
  /* vitamin-tanácsadó */
  const rec={kutya:{izulet:'izuletvedo',szor:'lazacolaj',emesztes:'probiotikum'},macska:{izulet:'lazacolaj',szor:'szorpaszta',emesztes:'probiotikum'}};
  const why={izulet:'Mozgékonyabb napokért.',szor:'Fényesebb bundáért.',emesztes:'Nyugodtabb pocakért.'};
  const out=$('#rec');
  const upd=()=>{const a=$('input[name=allat]:checked').value,c=$('input[name=gond]:checked').value;const p=byId(rec[a][c]);
    out.innerHTML='<img src="img/'+p.img+'.jpg" alt="" width="88" height="88"><div><small>'+why[c]+' Ezt ajánlom:</small><b><a href="termek.html?id='+p.id+'" style="text-decoration:none">'+esc(p.n)+'</a></b><small>'+ft(p.p)+'</small></div><button class="add" data-add="'+p.id+'"><span class="ico i-plus"></span><span class="t">Kosárba</span></button>'};
  $$('#advisor input').forEach(i=>i.addEventListener('change',()=>{buzz();upd()}));upd();
}

/* ===== TERMÉKLISTA ===== */
function initList(){
  const q=new URLSearchParams(location.search);
  const st={a:q.get('allat')||'',c:q.get('kat')||'',s:'ajanlott'};
  const g=$('#list'),cnt=$('#count'),h=$('#ph-title'),hp=$('#ph-lead'),crumb=$('#ph-crumb');
  const leads={'':'Felszerelés, játék, fekhely és vitamin – kevesebb, de jól átgondolt termék.',kutya:'Hám, póráz, fekhely, játékok és jutalomfalatok minden méretű kutyának.',macska:'Kaparófa, fekhely, játékok és ápolás – lakásmacskáknak is.'};
  const match=(p,a,c)=>(!a||p.a===a||p.a==='mindketto')&&(!c||p.c===c);
  const render=()=>{
    let r=P.filter(p=>match(p,st.a,st.c));
    if(st.s==='olcso')r=[...r].sort((x,y)=>x.p-y.p);if(st.s==='draga')r=[...r].sort((x,y)=>y.p-x.p);
    g.innerHTML=r.length?r.map(card).join(''):'<p class="empty">Ebben a kategóriában most nincs termék. Írj, és beszerzem!</p>';
    cnt.textContent=r.length+' termék';
    const title=st.c?CATS[st.c]:(st.a?PETS[st.a]:'Minden termék');
    h.textContent=title;hp.textContent=st.c&&st.a?PETS[st.a]+' · '+CATS[st.c]:(leads[st.a]||'Válogatás '+CATS[st.c].toLowerCase()+' témában.');
    crumb.textContent=st.a&&st.c?PETS[st.a]:'Termékek';
    document.title=title+' – Mancs & Bajusz';
    $$('[data-fa]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fa===st.a));
    $$('[data-fc]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fc===st.c));
    $$('[data-fa] small').forEach(s=>s.textContent=P.filter(p=>match(p,s.parentNode.dataset.fa,st.c)).length);
    $$('[data-fc] small').forEach(s=>s.textContent=P.filter(p=>match(p,st.a,s.parentNode.dataset.fc)).length);
    const u=new URLSearchParams();if(st.a)u.set('allat',st.a);if(st.c)u.set('kat',st.c);
    history.replaceState(null,'','termekek.html'+(u.toString()?'?'+u:''));
    const cur=st.c==='vitamin'&&!st.a?'kat=vitamin':(st.a&&!st.c?'allat='+st.a:'');$$('.nav a').forEach(a=>{if(cur&&a.getAttribute('href').endsWith(cur))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  };
  $$('[data-fa]').forEach(b=>b.addEventListener('click',()=>{buzz();st.a=st.a===b.dataset.fa?'':b.dataset.fa;render()}));
  $$('[data-fc]').forEach(b=>b.addEventListener('click',()=>{buzz();st.c=st.c===b.dataset.fc?'':b.dataset.fc;render()}));
  $('#sort').addEventListener('change',e=>{st.s=e.target.value;render()});
  render();
}

/* ===== TERMÉKOLDAL ===== */
function initProduct(){
  const p=byId(new URLSearchParams(location.search).get('id'))||P[0];
  document.title=p.n+' – Mancs & Bajusz';
  $('#crumb-pet').textContent=p.a==='mindketto'?'Vitaminok':PETS[p.a];
  $('#crumb-pet').href=p.a==='mindketto'?'termekek.html?kat=vitamin':'termekek.html?allat='+p.a;
  $('#crumb-name').textContent=p.n;
  const imgs=[p.img,...p.x];
  $('#gallery').innerHTML=imgs.map((s,i)=>'<figure><img src="img/'+s+'.jpg" alt="'+(i?'':esc(p.n))+'" '+(i?'loading="lazy"':'fetchpriority="high"')+'></figure>').join('');
  $('#dots').innerHTML=imgs.map((_,i)=>'<i'+(i?'':' class="on"')+'></i>').join('');
  const gal=$('#gallery'),figs=[...gal.children],dots=[...$('#dots').children];
  const gio=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>.6){const i=figs.indexOf(e.target);dots.forEach((d,j)=>d.classList.toggle('on',i===j))}}),{root:gal,threshold:[.6]});figs.forEach(f=>gio.observe(f));
  $('#p-pet').textContent=petLabel(p.a)+' · '+CATS[p.c];
  $('#p-name').textContent=p.n;$('#p-lead').textContent=p.s;
  $('#p-desc').textContent=p.d;$('#p-use').textContent=p.u;
  let opt=p.o?p.o.v[0][0]:'',q=1;
  const price=()=>{const u=p.o?p.o.v.find(v=>v[0]===opt)[1]:p.p;$('#p-price').innerHTML=ft(u*q)+(p.old&&q===1?'<s>'+ft(p.old)+'</s>':'');$('#sb-price').textContent=ft(u)+(opt?' · '+opt.split(' · ')[0]:'')};
  if(p.o){$('#p-opt').innerHTML='<legend>'+p.o.l+'</legend><div class="seg">'+p.o.v.map((v,i)=>'<input type="radio" name="opt" id="o'+i+'" value="'+esc(v[0])+'"'+(i?'':' checked')+'><label for="o'+i+'">'+esc(v[0])+'</label>').join('')+'</div>';
    $$('#p-opt input').forEach(i=>i.addEventListener('change',()=>{buzz();opt=i.value;price()}))}else $('#p-opt').remove();
  const qo=$('#q');
  $('#qm').onclick=()=>{buzz();q=Math.max(1,q-1);qo.textContent=q;price()};
  $('#qp').onclick=()=>{buzz();q=Math.min(20,q+1);qo.textContent=q;price()};
  $('#sb-name').textContent=p.n;
  const addNow=()=>{buzz();Cart.add(p.id,opt,q);added(p,opt)};
  $('#p-add').onclick=addNow;$('#sb-add').onclick=addNow;
  $('#p-ask').href='mailto:'+SHOP.mail+'?subject='+encodeURIComponent('Kérdés: '+p.n)+'&body='+encodeURIComponent('Szia Éva!\n\nA(z) '+p.n+' termékkel kapcsolatban kérdeznék:\n\n');
  price();
  const sb=$('#stickybuy');
  new IntersectionObserver(es=>es.forEach(e=>sb.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)),{threshold:0}).observe($('#p-add'));
  const rel=P.filter(x=>x.id!==p.id&&(x.a===p.a||x.c===p.c)).slice(0,4);
  $('#rel').innerHTML=rel.map(card).join('');rail($('#rel'),$('#rel-ctl'));
}

/* ===== KOSÁR ===== */
function initCart(){
  const wrap=$('#cart');
  const render=()=>{
    const c=Cart.get();
    if(!c.length){wrap.className='empty-cart';wrap.innerHTML='<p>Még üres a kosarad. Nézz körül, biztosan találsz valamit a kedvencednek.</p><a class="btn btn-ink" href="termekek.html">Vásárlás folytatása</a>';return}
    wrap.className='cart';
    const t=Cart.total(),left=Math.max(0,SHOP.freeShip-t);
    wrap.innerHTML='<div class="lines">'+c.map(l=>{const p=byId(l.id);if(!p)return'';const u=Cart.unit(l);
      return '<div class="line"><a href="termek.html?id='+p.id+'"><img src="img/'+p.img+'.jpg" alt="" width="110" height="130"></a><div><h3><a href="termek.html?id='+p.id+'">'+esc(p.n)+'</a></h3><p class="meta">'+(l.opt?esc(l.opt)+' · ':'')+ft(u)+'</p><div class="ctl"><div class="qty"><button data-k="'+esc(l.key)+'" data-d="-1" aria-label="Kevesebb"><span class="ico i-minus"></span></button><output>'+l.q+'</output><button data-k="'+esc(l.key)+'" data-d="1" aria-label="Több"><span class="ico i-plus"></span></button></div><button class="rm" data-rm="'+esc(l.key)+'">Törlés</button></div></div><span class="price lt">'+ft(u*l.q)+'</span></div>'}).join('')+
      '<p style="margin-top:22px"><a class="link" href="termekek.html"><span class="ico i-left"></span> Vásárlás folytatása</a></p></div>'+
      '<aside class="sum"><h2>Összesítés</h2><div class="meter">'+(left?'Még <b>'+ft(left)+'</b> és ingyenes a szállítás.':'<b>Ingyenes szállítás</b> – megérdemli a kedvenced.')+'<div class="track"><div class="fill" style="width:'+Math.min(100,t/SHOP.freeShip*100)+'%"></div></div></div>'+
      '<dl><dt>Részösszeg</dt><dd>'+ft(t)+'</dd><dt>Szállítás</dt><dd>'+(left?'1 490 Ft-tól':'0 Ft')+'</dd><dt class="total">Összesen</dt><dd class="total">'+ft(t)+'</dd></dl><a class="btn btn-ink btn-wide" href="penztar.html">Tovább a pénztárhoz <span class="ico i-arrow"></span></a><p class="muted" style="font-size:14px;margin:14px 0 0">A szállítási díjat a pénztárban választod ki.</p></aside>';
  };
  wrap.addEventListener('click',e=>{
    const b=e.target.closest('[data-k]');if(b){buzz();const l=Cart.get().find(x=>x.key===b.dataset.k);Cart.qty(l.key,l.q+ +b.dataset.d);render();return}
    const r=e.target.closest('[data-rm]');if(r){buzz();Cart.qty(r.dataset.rm,0);render()}
  });
  render();
}

/* ===== PÉNZTÁR ===== */
function initCheckout(){
  const c=Cart.get();
  if(!c.length){$('#checkout').innerHTML='<div class="empty-cart"><p>A kosarad üres, ezért nincs mit kifizetni.</p><a class="btn btn-ink" href="termekek.html">Irány a bolt</a></div>';return}
  const sum=()=>{
    const t=Cart.total();const sh=$('input[name=szall]:checked');let ship=+sh.dataset.p;if(t>=SHOP.freeShip&&sh.value!=='Személyes átvétel')ship=0;
    const cod=$('input[name=fiz]:checked').value==='Utánvét'?390:0;
    $('#mini').innerHTML=Cart.get().map(l=>{const p=byId(l.id);return '<div><img src="img/'+p.img+'.jpg" alt=""><span>'+esc(p.n)+(l.opt?'<br><span class="muted">'+esc(l.opt)+'</span>':'')+' × '+l.q+'</span><span class="price">'+ft(Cart.unit(l)*l.q)+'</span></div>'}).join('');
    $('#totals').innerHTML='<dt>Részösszeg</dt><dd>'+ft(t)+'</dd><dt>Szállítás</dt><dd>'+ft(ship)+'</dd>'+(cod?'<dt>Utánvét díja</dt><dd>'+ft(cod)+'</dd>':'')+'<dt class="total">Fizetendő</dt><dd class="total">'+ft(t+ship+cod)+'</dd>';
    return {t,ship,cod,all:t+ship+cod};
  };
  $$('#form input[type=radio]').forEach(i=>i.addEventListener('change',()=>{buzz();sum()}));
  const addr=$('#addr');const toggleAddr=()=>{const pick=$('input[name=szall]:checked').value==='Személyes átvétel';addr.style.display=pick?'none':'grid';$$('input',addr).forEach(i=>i.required=!pick)};
  $$('input[name=szall]').forEach(i=>i.addEventListener('change',toggleAddr));toggleAddr();
  sum();
  /* Enterre a következő mezőre */
  const fields=$$('#form input:not([type=radio]):not([type=checkbox]),#form textarea');
  fields.forEach((f,i)=>f.addEventListener('keydown',e=>{if(e.key==='Enter'&&f.tagName!=='TEXTAREA'){e.preventDefault();const n=fields.slice(i+1).find(x=>x.offsetParent);n?n.focus():$('#form button[type=submit]').focus()}}));
  $('#form').addEventListener('submit',e=>{
    e.preventDefault();let bad=null;
    fields.forEach(f=>{const ok=!f.required||f.value.trim()&&(f.type!=='email'||/.+@.+\..+/.test(f.value));f.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=f});
    if(!$('#aszf').checked){bad=bad||$('#aszf');toast('Kérlek, fogadd el a feltételeket.')}
    if(bad){bad.focus();return}
    const s=sum(),fd=new FormData(e.target),v=k=>fd.get(k)||'';
    const items=Cart.get().map(l=>'- '+byId(l.id).n+(l.opt?' ('+l.opt+')':'')+' × '+l.q+' = '+ft(Cart.unit(l)*l.q)).join('\n');
    const body='Új rendelés a webshopból\n\n'+items+'\n\nSzállítás: '+v('szall')+' ('+ft(s.ship)+')\nFizetés: '+v('fiz')+(s.cod?' (+'+ft(s.cod)+')':'')+'\nFizetendő: '+ft(s.all)+'\n\nNév: '+v('nev')+'\nTelefon: '+v('tel')+'\nE-mail: '+v('email')+(v('szall')!=='Személyes átvétel'?'\nCím: '+v('irsz')+' '+v('varos')+', '+v('utca'):'')+'\nMegjegyzés: '+v('megj');
    const no='MB-'+String(Date.now()).slice(-6);
    location.href='mailto:'+SHOP.mail+'?subject='+encodeURIComponent('Rendelés '+no+' – '+v('nev'))+'&body='+encodeURIComponent(body);
    Cart.clear();
    $('#checkout').innerHTML='<div class="done"><span class="eyebrow">Rendelésszám: '+no+'</span><h1>Köszönöm a rendelést!</h1><p>Megnyílt a leveleződ a kitöltött rendeléssel – küldd el, és hamarosan visszaigazolom telefonon vagy e-mailben.</p><p>Ha nem nyílt meg, hívj bátran: <a href="tel:'+SHOP.tel+'">'+SHOP.telTxt+'</a>.</p><p style="margin-top:30px"><a class="btn btn-ink" href="index.html">Vissza a főoldalra</a></p></div>';
    scrollTo(0,0);
  });
}

/* ===== RÓLAM / KAPCSOLAT ===== */
function initAbout(){
  const sms=$('#sms');
  const upd=()=>{const t='Szia Éva! '+($('#msg').value||'Érdeklődnék a boltban.');sms.href='sms:'+SHOP.tel+(/iP(hone|ad|od)/.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(t)};
  $('#msg').addEventListener('input',upd);upd();
  $('#copy').addEventListener('click',async()=>{buzz();try{await navigator.clipboard.writeText(SHOP.mail);toast('E-mail-cím kimásolva')}catch(e){toast(SHOP.mail)}});
  const fields=$$('#ask input:not([type=radio]),#ask textarea');
  fields.forEach((f,i)=>f.addEventListener('keydown',e=>{if(e.key==='Enter'&&f.tagName!=='TEXTAREA'){e.preventDefault();(fields[i+1]||f).focus()}}));
  $('#ask').addEventListener('submit',e=>{e.preventDefault();const n=$('#nev');if(!n.value.trim()){n.setAttribute('aria-invalid',true);n.focus();return}
    const fd=new FormData(e.target);const body='Név: '+fd.get('nev')+'\nTelefon: '+(fd.get('tel')||'-')+'\nKedvenc: '+fd.get('kedvenc')+'\n\n'+(fd.get('msg')||'');
    location.href='mailto:'+SHOP.mail+'?subject='+encodeURIComponent('Kérdés a webshopból – '+fd.get('nev'))+'&body='+encodeURIComponent(body);toast('Megnyílt a levelező a kitöltött üzenettel')});
}
