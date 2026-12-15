/* Eszter Wellness – demó webshop logika (kosár = ajánlatkérés, nincs fizetés) */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const PHONE='+36000000000',MAIL='eszter@example.com';
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const smsHref=b=>'sms:'+PHONE+(isIOS?'&':'?')+'body='+encodeURIComponent(b);
const buzz=()=>{try{if(matchMedia('(hover:none)').matches&&navigator.vibrate)navigator.vibrate(8)}catch(e){}};
const IMG=(id,w=900)=>'https://images.pexels.com/photos/'+id+'/pexels-photo-'+id+'.jpeg?auto=compress&cs=tinysrgb&w='+w;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

const P={
 p90plus:{n:'THz Tera-P90+',url:'termek-tera-p90-plus.html',tag:'Csomag',img:'4505458',price:'kb. 1650 USD',sort:1650,cats:['talp','csomag'],tech:['PEMF','Terahertz','Hő'],short:'Talp- és testkezelő fő egység, arckezelő és testápoló kiegészítővel.'},
 p90:{n:'Tera-P90',url:'termek-tera-p90.html',tag:'Talp',img:'4003760',price:'Ár kérésre',sort:1000,cats:['talp'],tech:['PEMF','Terahertz'],short:'Az alap talpkészülék az esti pihenéshez.'},
 shaken:{n:'Shaken Massager',url:'termek-shaken-massager.html',tag:'Test',img:'3921392',price:'Ár kérésre',sort:1100,cats:['test'],tech:['PEMF','Vörös fény','Vibráció','Hő'],short:'Összecsukható, több technológiás lazító eszköz.'},
 wand:{n:'Vitality Wand',url:'termek-vitality-wand.html',tag:'Kézi',img:'6389881',price:'Ár kérésre',sort:900,cats:['test'],tech:['Kézi masszázs'],short:'Kézi eszköz célzott pontokra: váll, nyak, vádli.'},
 demo:{n:'Személyes bemutató',url:'rolam.html#menete',tag:'Ingyenes',img:'6975192',price:'Ingyenes',sort:0,cats:['csomag'],tech:[],short:'Megnézed működés közben, és kérdezhetsz. Minta szolgáltatás.'}
};
window.EW={P,IMG};

/* ---------- toast ---------- */
const toast=t=>{const el=$('#toast');if(!el)return;el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2600)};

/* ---------- cart (localStorage) ---------- */
const KEY='ew-cart-v1';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}};
let cart=load();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}render()};
const count=()=>cart.reduce((a,b)=>a+b.q,0);
const add=(id,q=1,mode='')=>{const f=cart.find(x=>x.id===id&&x.m===mode);if(f)f.q=Math.min(9,f.q+q);else cart.push({id,q,m:mode});save();const b=$('#cartBtn');if(b){b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}};
const lineHTML=(x,i)=>{const p=P[x.id];if(!p)return'';return `<div class="line"><img src="${IMG(p.img,200)}" alt="" width="72" height="72" loading="lazy"><div><b>${p.n}</b><small>${p.price}${x.m?' · '+x.m:''}</small><div class="qty" aria-label="Mennyiség"><button type="button" data-dec="${i}" aria-label="Kevesebb"><svg class="ico s14"><use href="#i-minus"/></svg></button><span>${x.q}</span><button type="button" data-inc="${i}" aria-label="Több"><svg class="ico s14"><use href="#i-plus"/></svg></button></div></div><button class="rm" type="button" data-rm="${i}" aria-label="${p.n} törlése"><svg class="ico"><use href="#i-x"/></svg></button></div>`};
function render(){
 $$('[data-count]').forEach(e=>e.textContent=count());
 const box=$('#drawerItems');
 if(box)box.innerHTML=cart.length?cart.map(lineHTML).join(''):`<div class="cart-empty"><h3 style="font-size:34px">Még üres</h3><p>Tegyél bele egy készüléket, vagy kérj bemutatót.</p><a class="btn btn-lime" href="termekek.html">Termékek</a></div>`;
 const df=$('#drawerFoot');if(df)df.hidden=!cart.length;
 const pc=$('#pageCart');
 if(pc){pc.innerHTML=cart.length?cart.map(lineHTML).join(''):`<div class="cart-empty"><p>A kosarad üres. Így is kérhetsz bemutatót, vagy nézz körül a termékek között.</p><a class="btn btn-line" href="termekek.html">Termékek</a></div>`;}
 if(window.EW.onCart)window.EW.onCart();
}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-inc],[data-dec],[data-rm]');if(!t)return;buzz();
 if(t.dataset.inc!=null){const x=cart[+t.dataset.inc];x.q=Math.min(9,x.q+1)}
 else if(t.dataset.dec!=null){const x=cart[+t.dataset.dec];x.q--;if(x.q<1)cart.splice(+t.dataset.dec,1)}
 else{cart.splice(+t.dataset.rm,1)}
 save();
});
addEventListener('storage',e=>{if(e.key===KEY){cart=load();render()}});

/* drawer */
const drawer=$('#drawer'),scrim=$('#scrim');let lastFocus=null;
const openDrawer=()=>{if(!drawer)return;lastFocus=document.activeElement;drawer.classList.add('open');scrim.classList.add('open');drawer.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(()=>$('#drawerClose').focus(),50)};
const closeDrawer=()=>{if(!drawer)return;drawer.classList.remove('open');scrim.classList.remove('open');drawer.setAttribute('aria-hidden','true');document.body.style.overflow='';if(lastFocus)lastFocus.focus()};
window.EW.openDrawer=openDrawer;
$$('[data-open-cart]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();buzz();openDrawer()}));
if(scrim)scrim.addEventListener('click',closeDrawer);
if($('#drawerClose'))$('#drawerClose').addEventListener('click',closeDrawer);
addEventListener('keydown',e=>{if(e.key==='Escape'){if(drawer&&drawer.classList.contains('open'))closeDrawer();closeMenu()}});

/* add-to-cart buttons anywhere */
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;e.preventDefault();buzz();add(b.dataset.add,1,b.dataset.mode||'');toast(P[b.dataset.add].n+' a kosárban');openDrawer()});

/* ---------- menu ---------- */
const menu=$('#menu'),burger=$('#burger');
function closeMenu(){if(menu&&menu.classList.contains('open')){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');document.body.style.overflow=''}}
if(burger)burger.addEventListener('click',()=>{buzz();const o=!menu.classList.contains('open');menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
if(menu)menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});

/* header line */
const top=$('.top');if(top){const s=document.createElement('div');s.style.cssText='position:absolute;top:0;left:0;width:1px;height:1px';document.body.prepend(s);new IntersectionObserver(([e])=>top.classList.toggle('lined',!e.isIntersecting)).observe(s)}

/* quick sms links */
const quick='Szia Eszter! Érdeklődnék az OlyLife készülékek iránt.';
$$('[data-sms]').forEach(a=>a.href=smsHref(a.dataset.sms||quick));
$$('[data-copy-mail]').forEach(b=>b.addEventListener('click',async()=>{buzz();try{await navigator.clipboard.writeText(MAIL);toast('E-mail cím kimásolva: '+MAIL)}catch(e){toast(MAIL)}}));
$$('.btn,.chan,.mbar>*').forEach(b=>b.addEventListener('pointerdown',buzz,{passive:true}));

/* ---------- snap carousels with dots ---------- */
$$('.dots[data-for]').forEach(d=>{const box=document.getElementById(d.dataset.for);if(!box)return;const items=[...box.children];
 d.innerHTML=items.map((_,i)=>`<button type="button" aria-label="${i+1}. elem"></button>`).join('');const bs=[...d.children];if(bs[0])bs[0].classList.add('on');
 bs.forEach((b,i)=>b.addEventListener('click',()=>box.scrollTo({left:items[i].offsetLeft-items[0].offsetLeft,behavior:reduce?'auto':'smooth'})));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=items.indexOf(e.target);bs.forEach((b,j)=>b.classList.toggle('on',j===i))}}),{root:box,threshold:.6});
 items.forEach(it=>io.observe(it));
 d._refresh=()=>{const vis=items.filter(x=>!x.hidden);bs.forEach((b,i)=>b.hidden=items[i].hidden);};
});

/* ---------- mobile bar mode ---------- */
const bar=$('#mbar');
if(bar){
 const hero=$('.hero');const foot=$('.foot');let inHero=false,inFoot=false;
 const upd=()=>bar.classList.toggle('hide',inHero||inFoot);
 if(hero){inHero=true;upd();new IntersectionObserver(([e])=>{inHero=e.isIntersecting;upd()},{threshold:.3}).observe(hero)}
 if(foot)new IntersectionObserver(([e])=>{inFoot=e.isIntersecting;upd()},{threshold:.05}).observe(foot);
 const m2=$(bar.dataset.mode2||'#__none');
 if(m2)new IntersectionObserver(([e])=>bar.classList.toggle('mode2',e.isIntersecting),{rootMargin:'0px 0px -30% 0px'}).observe(m2);
}

/* ---------- index: hero uses ---------- */
const uses=$$('.use');
if(uses.length){
 const imgs=$$('.hero .slides img');
 const loadI=i=>{const im=imgs[i];if(im.dataset.src){im.src=im.dataset.src;im.removeAttribute('data-src')}};
 let cur=0;const set=i=>{cur=i;loadI(i);uses.forEach((u,j)=>u.setAttribute('aria-selected',j===i));imgs.forEach((im,j)=>im.classList.toggle('on',j===i));
  const p=P[uses[i].dataset.p];$('#useName').textContent=p.n;$('#useLink').href=p.url;$('#useSub').textContent=uses[i].dataset.sub};
 uses.forEach((u,i)=>{u.addEventListener('click',()=>{buzz();stopAuto();set(i)});u.addEventListener('keydown',e=>{if(/Arrow(Right|Left|Down|Up)/.test(e.key)){e.preventDefault();const n=(i+(/Right|Down/.test(e.key)?1:uses.length-1))%uses.length;uses[n].focus();set(n)}})});

 /* automatikus váltás 3 mp-enként; kattintásra/koppintásra végleg megáll, rejtett hero vagy lap esetén szünetel */
 let timer=null,stopped=reduce,heroVis=true,hover=false;const hb=$('.usebox');
 const tick=()=>{if(!stopped&&heroVis&&!hover&&!document.hidden)set((cur+1)%uses.length)};
 const startAuto=()=>{if(!stopped&&!timer)timer=setInterval(tick,3000)};
 function stopAuto(){stopped=true;clearInterval(timer);timer=null}
 if(hb){hb.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});hb.addEventListener('pointerleave',()=>{hover=false});hb.addEventListener('focusin',()=>{hover=true});hb.addEventListener('focusout',()=>{hover=false})}
 $$('.hero a,.hero button').forEach(x=>x.addEventListener('pointerdown',stopAuto,{passive:true}));
 new IntersectionObserver(([e])=>{heroVis=e.isIntersecting},{threshold:.2}).observe($('.hero'));
 imgs.forEach((_,i)=>loadI(i));startAuto();
}

/* ---------- index: feature slider ---------- */
const fs=$('#feature');
if(fs){const ids=['p90plus','p90','shaken','wand'];const txt={p90plus:'Háromelemű csomag: a talp- és testkezelő fő egység mellé arckezelő és testápoló kiegészítő is jár. Ha többen használnátok, ezt érdemes megnézni.',p90:'Az alap talpkészülék. Leülsz a kanapéra, ráteszed a lábad, beállítod az intenzitást. Ennyi.',shaken:'Összecsukható lazító eszköz, ami több technológiát egyesít. Fekve és ülve is használhatod.',wand:'Kézi eszköz, amit oda viszel, ahol épp kell. Kicsi, egyszerű, bárhová elfér.'};
 let i=0;const show=n=>{i=(n+ids.length)%ids.length;const p=P[ids[i]];$('#fImg').src=IMG(p.img,1000);$('#fImg').alt=p.n+' – illusztráció';$('#fName').textContent=p.n;$('#fKick').textContent=p.tag+' · '+(p.tech.join(', ')||'');$('#fText').textContent=txt[ids[i]];$('#fPrice').textContent=p.price;$('#fLink').href=p.url;$('#fAdd').dataset.add=ids[i];$('#fCount').textContent=(i+1)+' / '+ids.length};
 $('#fPrev').addEventListener('click',()=>{buzz();show(i-1)});$('#fNext').addEventListener('click',()=>{buzz();show(i+1)});
 let sx=null;fs.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});fs.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(i+(dx<0?1:-1));sx=null},{passive:true});
}

/* ---------- index: quiz ---------- */
const qz=$('#quizBox');
if(qz){const steps=[{q:'Mire használnád leginkább?',o:[['lab','Esti lábpihentetés'],['test','Egész test lazítása'],['pont','Célzott pontok'],['arc','Arc- és bőrápolás is']]},{q:'Hányan használnátok?',o:[['egy','Csak én'],['tobb','Ketten vagy többen']]}];
 let a=[];const draw=()=>{if(a.length<steps.length){const s=steps[a.length];qz.innerHTML=`<span class="qstep">${a.length+1} / ${steps.length}. kérdés</span><h2>Melyik illik hozzád?</h2><p class="q">${s.q}</p><div class="qopts">${s.o.map(o=>`<button type="button" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>${a.length?'<button class="linkbtn" type="button" data-back>Vissza</button>':''}`;return}
  const [c,h]=a;let m='p90';if(c==='lab')m=h==='tobb'?'p90plus':'p90';if(c==='test')m='shaken';if(c==='pont')m='wand';if(c==='arc')m='p90plus';
  const why={p90:'Ha főleg a lábaidnak keresel esti pihenést, ezzel a legegyszerűbb kezdeni.',p90plus:'Több ember, többféle igény: talp, test, arc. A csomagban mindhez van egység.',shaken:'Ha egy teljes, lazító rutint szeretnél, ez a legsokoldalúbb.',wand:'Kicsi, kézi eszköz oda, ahol épp kell. Mozgás után is kéznél van.'}[m];
  const p=P[m];qz.innerHTML=`<div class="qres"><div class="ph"><img src="${IMG(p.img,700)}" alt="${p.n} – illusztráció" width="700" height="700"><span class="illu">Illusztráció</span></div><div><span class="qstep">Ezzel kezdeném</span><h3>${p.n}</h3><p>${why}</p><div class="acts"><a class="btn btn-lime" href="${p.url}">Megnézem</a><button class="btn btn-line" type="button" data-add="${m}" data-mode="bemutatóval">Kosárba</button></div><button class="linkbtn" type="button" data-reset>Újrakezdem</button></div></div>`};
 qz.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){buzz();a.push(b.dataset.v);draw();const f=qz.querySelector('button');if(f&&a.length<steps.length)f.focus();return}
  if(e.target.closest('[data-back]')){a.pop();draw()}if(e.target.closest('[data-reset]')){a=[];draw()}});
 draw();
}

/* ---------- collection ---------- */
const coll=$('#coll');
if(coll){const cards=$$('#coll .card');const tabs=$$('.tabs button');let cat=new URLSearchParams(location.search).get('kat')||'mind';let tech='mind';
 const apply=()=>{let n=0;cards.forEach(c=>{const cs=c.dataset.cats.split(' '),ts=c.dataset.tech.split('|');const ok=(cat==='mind'||cs.includes(cat))&&(tech==='mind'||ts.includes(tech));c.hidden=!ok;if(ok)n++});
  $('#cnt').textContent=n+' termék';$('#noRes').classList.toggle('show',n===0);tabs.forEach(t=>t.setAttribute('aria-selected',t.dataset.cat===cat))};
 tabs.forEach(t=>t.addEventListener('click',()=>{buzz();cat=t.dataset.cat;const u=new URL(location);u.searchParams.set('kat',cat);history.replaceState(null,'',u);apply();if(t.scrollIntoView&&matchMedia('(max-width:640px)').matches)t.scrollIntoView({inline:'center',block:'nearest',behavior:reduce?'auto':'smooth'})}));
 $$('[name=tech]').forEach(r=>r.addEventListener('change',()=>{buzz();tech=r.value;apply()}));
 $('#sort').addEventListener('change',e=>{const v=e.target.value;const arr=[...cards];arr.sort((x,y)=>v==='nev'?x.dataset.name.localeCompare(y.dataset.name,'hu'):v==='ar'?(+y.dataset.sort)-(+x.dataset.sort):(+x.dataset.order)-(+y.dataset.order));arr.forEach(c=>coll.appendChild(c))});
 $('#resetF')&&$('#resetF').addEventListener('click',()=>{cat='mind';tech='mind';$('#t-mind').checked=true;apply()});
 apply();
}

/* ---------- product page ---------- */
const pdp=$('#pdp');
if(pdp){const id=pdp.dataset.id;const track=$('#track');const th=$$('.thumbs button');const pd=$$('.pdots button');const slides=[...track.children];
 const go=i=>track.scrollTo({left:slides[i].offsetLeft,behavior:reduce?'auto':'smooth'});
 th.forEach((b,i)=>b.addEventListener('click',()=>{buzz();go(i)}));pd.forEach((b,i)=>b.addEventListener('click',()=>go(i)));
 const gio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=slides.indexOf(e.target);th.forEach((b,j)=>b.setAttribute('aria-current',j===i));pd.forEach((b,j)=>b.classList.toggle('on',j===i))}}),{root:track,threshold:.6});slides.forEach(x=>gio.observe(x));
 const addNow=()=>{const m=($('[name=mode]:checked')||{}).value||'';const q=+(($('[name=qty]:checked')||{}).value||1);buzz();add(id,q,m);toast(P[id].n+' ('+q+' db) a kosárban');openDrawer()};
 $$('[data-buy]').forEach(b=>b.addEventListener('click',addNow));
 $$('[name=mode],[name=qty]').forEach(r=>r.addEventListener('change',buzz));
 const bb=$('#buybar');const box=$('#buyBox');if(bb&&box)new IntersectionObserver(([e])=>bb.classList.toggle('show',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(box);
 const ask=$('#askSms');if(ask)ask.href=smsHref('Szia Eszter! A(z) '+P[id].n+' készülékről kérdeznék.');
}

/* ---------- faq rail ---------- */
const rail=$('#rail');
if(rail){const rb=$$('#rail button');const qas=$$('.acc details');
 qas.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)qas.forEach(o=>{if(o!==d)o.open=false})}));
 rb.forEach(b=>b.addEventListener('click',()=>{buzz();const g=document.getElementById(b.dataset.go);const f=g.querySelector('details');if(f)f.open=true;const off=(matchMedia('(max-width:900px)').matches?rail.offsetHeight:0)+parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head'))+10;scrollTo({top:g.getBoundingClientRect().top+scrollY-off,behavior:reduce?'auto':'smooth'})}));
 const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)rb.forEach(b=>{const on=b.dataset.go===e.target.id;b.classList.toggle('on',on);if(on&&rail.scrollWidth>rail.clientWidth)rail.scrollTo({left:b.offsetLeft-20,behavior:reduce?'auto':'smooth'})})}),{rootMargin:'-35% 0px -55% 0px'});$$('.fgroup').forEach(g=>rio.observe(g));
}

/* ---------- cart page form ---------- */
const form=$('#form');
if(form){const req=[['nev',v=>v.trim().length>1],['tel',v=>v.replace(/\D/g,'').length>=9],['varos',v=>v.trim().length>1]];
 const fld=id=>$('#'+id).closest('.fld');
 const check=(id,fn)=>{const ok=fn($('#'+id).value);fld(id).classList.toggle('err',!ok);return ok};
 const valid=()=>{let first=null;req.forEach(([id,fn])=>{if(!check(id,fn)&&!first)first=$('#'+id)});if(first){first.focus({preventScroll:true});first.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'});toast('Pár mező még hiányzik.')}return!first};
 const body=()=>{const mod=($('[name=bmod]:checked')||{}).value||'';const u=$('#uzenet').value.trim();const items=cart.length?cart.map(x=>'- '+P[x.id].n+' × '+x.q+(x.m?' ('+x.m+')':'')).join('\n'):'- még nem választottam, általános érdeklődés';
  return 'Szia Eszter!\n\nAjánlatot / bemutatót kérek.\n\nKosár:\n'+items+'\n\nNév: '+$('#nev').value.trim()+'\nTelefon: '+$('#tel').value.trim()+'\nTelepülés: '+$('#varos').value.trim()+'\nBemutató: '+mod+(u?'\n\nÜzenet: '+u:'')+'\n\nKöszönöm!'};
 const done=v=>{const ok=$('#ok');ok.textContent=v==='sms'?'Megnyílt az üzenetküldő a kész SMS-sel. Már csak a Küldés gombot kell megnyomnod.':'Megnyílt a levelező a kész levéllel. Már csak a Küldés gombot kell megnyomnod.';ok.classList.add('show')};
 const mail=()=>{if(!valid())return;buzz();location.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Ajánlatkérés – '+$('#nev').value.trim())+'&body='+encodeURIComponent(body());done('mail')};
 const sms=()=>{if(!valid())return;buzz();location.href=smsHref(body());done('sms')};
 form.addEventListener('submit',e=>{e.preventDefault();mail()});$('#viaSms').addEventListener('click',sms);const bs=$('#barSend');if(bs)bs.addEventListener('click',mail);
 const ring=()=>{const n=req.filter(([id,fn])=>fn($('#'+id).value)).length;const t=$('#ringTxt');if(t){t.textContent=n+'/3';$('#ringFg').style.strokeDashoffset=87.96*(1-n/3);$('#ringLbl').textContent=n===3?'kész, küldheted':'kitöltve'}};
 req.forEach(([id,fn])=>{const el=$('#'+id);el.addEventListener('blur',()=>{if(el.value)check(id,fn)});el.addEventListener('input',()=>{if(fld(id).classList.contains('err'))check(id,fn);ring()})});
 const order=['nev','tel','varos'];order.forEach((id,i)=>$('#'+id).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();(order[i+1]?$('#'+order[i+1]):$('#m1')).focus()}}));
 ring();
}

render();
})();
