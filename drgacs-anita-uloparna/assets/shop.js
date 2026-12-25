/* Drgacs Anita – bemutató webshop. A kosár a látogató böngészőjében tárolódik, a rendelés e-mailként megy el. */
const SHOP={mail:'gacsanita1@gmail.com',free:25000,cost:{'Házhozszállítás':1990,'Csomagautomata':1290,'Személyes átvétel':0}};
/* huzatszínek: név, minta, a termékoldal háttere, a termékoldal szövege */
const COL={tegla:['Tégla','#aa362e','#f3cfd3','#3b3d1c'],oliva:['Oliva','#625e2c','#dcdfc0','#3b3d1c'],rozsa:['Rózsa','#e4b0b4','#3b3d1c','#f3cfd3'],kod:['Köd','#b0b4b6','#a5352d','#fbe9ea']};
const ALL=Object.keys(COL);
const HOL={iroda:['irodában','irodába','Íróasztalhoz, forgószékre, egész napos ülőmunkához.'],auto:['autóban','autóba','Alacsony formák, amelyekkel ugyanúgy látod az utat és eléred a pedált.'],otthon:['otthon','otthonra','Konyhaszékre, fotelba, olvasáshoz.'],lelato:['lelátón','lelátóra','Összehajtható vagy vékony darabok kemény padokra.']};
/* sz, m: szélesség és mélység centiben (a székméret-ellenőrzőhöz) */
const P=[
{id:'kontur',n:'Kontúr ülőpárna',p:14900,h:['iroda','otthon'],c:'tegla',sz:45,m:36,mag:'8 cm',d:'Két combmélyedés elöl, U alakú nyílás hátul. A farokcsontod alatt nincs hab, így ott nem ér le a párnához.',a:'Memóriahab és tartóhab, szövött huzat, csúszásgátló alj',x:['metszet','alja','hero.webp']},
{id:'ek',n:'Ék párna',p:9900,h:['iroda','auto','otthon'],c:'oliva',sz:40,m:40,mag:'hátul 9, elöl 2 cm',d:'Hátul vastag, elöl vékony. A lejtős felület enyhén előre dönti a medencédet, ezért könnyebb egyenesen ülni rajta.',a:'Tömör hab, szövött huzat',x:[]},
{id:'gyuru',n:'Gyűrű párna',p:8900,h:['otthon'],c:'rozsa',sz:44,m:36,mag:'8 cm',d:'Ovális párna nyitott középpel. A súlyod a peremére kerül, középen semmi nem ér hozzád.',a:'Rugalmas hab, szövött huzat',x:['otthon.webp']},
{id:'derek',n:'Deréktámasz',p:10900,h:['iroda','auto'],c:'kod',sz:34,m:33,mag:'11 cm vastag',hat:1,d:'A háttámla és a derekad közti üres helyet tölti ki. Gumis pánttal rögzül, magasságban állítható.',a:'Memóriahab, szövött huzat, gumipánt',x:['iroda.webp']},
{id:'gel',n:'Gélrácsos párna',p:12900,h:['iroda','auto'],c:'kod',one:1,sz:42,m:38,mag:'4 cm',d:'A méhsejtes gél a terhelés alatt behajlik, a nyitott cellák között pedig átjár a levegő.',a:'Rugalmas gélrács, szövött alap és huzat',x:[]},
{id:'autos',n:'Autós ülőpárna',p:11900,h:['auto'],c:'oliva',sz:44,m:40,mag:'5 cm',d:'Alacsony, enyhén lejtő párna vezetőülésre. Az oldalán füle van, egy mozdulattal kiveszed.',a:'Memóriahab, szövött huzat, csúszásgátló alj',x:['auto.webp']},
{id:'labtamasz',n:'Lábtámasz',p:8500,h:['iroda','otthon'],c:'rozsa',sz:44,m:22,mag:'11 cm',fol:1,d:'Félhenger az asztal alá, ha a talpad nem ér le kényelmesen. Megfordítva billeg, így közben mozgathatod a lábadat.',a:'Tömör hab, szövött huzat',x:[]},
{id:'utazo',n:'Összehajtható párna',p:6900,h:['lelato','auto'],c:'tegla',sz:36,m:32,mag:'2 cm',d:'Steppelt, füles párna, ami félbehajtva elfér egy táskában. Meccsre, kirándulásra, váróterembe.',a:'Vékony hab, szövött huzat',x:['lelato.webp']},
{id:'egyensuly',n:'Egyensúlypárna',p:7500,h:['iroda','otthon'],c:'oliva',sz:33,m:33,mag:'6 cm',d:'Levegővel töltött korong. Nem áll teljesen mozdulatlanul, ezért ülés közben te is folyton mozogsz egy kicsit.',a:'Rugalmas műanyag, kézi pumpával',gumi:1,x:[]},
{id:'huzat',n:'Cserehuzat',p:4500,h:['iroda','otthon'],c:'tegla',mag:'',d:'Huzat a Kontúr ülőpárnához, ugyanabból a szövetből, mind a négy színben.',a:'Szövött kevertszálas anyag, cipzárral',x:['negy.webp']}
];
const by=id=>P.find(p=>p.id===id);
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const ft=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0Ft';
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pic=(id,c)=>'img/'+id+'-'+c+'.webp';
const cols=p=>p.one?[p.c]:ALL;

let mem=[];
const Cart={k:'drgacs-kosar',
 get(){try{const c=JSON.parse(localStorage.getItem(this.k));return Array.isArray(c)?c.filter(l=>by(l.id)&&COL[l.c]&&l.q>0):[]}catch(e){return mem}},
 set(c){mem=c;try{localStorage.setItem(this.k,JSON.stringify(c))}catch(e){}this.badge()},
 add(id,c){const l=this.get(),f=l.find(x=>x.id===id&&x.c===c);f?f.q++:l.push({id,c,q:1});this.set(l)},
 total(){return this.get().reduce((a,l)=>a+by(l.id).p*l.q,0)},
 badge(){const n=this.get().reduce((a,l)=>a+l.q,0);$('.cart b').textContent=n;$('.cart').setAttribute('aria-label','Kosár, '+n+' termék')}};
let tt;
function toast(t,link){const e=$('.toast');e.innerHTML='<span>'+esc(t)+'</span>'+(link?'<a href="kosar.html">Kosár</a>':'');e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3000)}
const put=(p,c)=>{buzz();Cart.add(p.id,c);toast(p.n+(p.one?'':', '+COL[c][0].toLowerCase())+' a kosárban',true)};

const card=p=>'<article class="card"><img src="'+pic(p.id,p.c)+'" width="900" height="760" loading="lazy" alt=""><h3><a href="termek.html?id='+p.id+'">'+esc(p.n)+'</a></h3><p>'+ft(p.p)+'</p><button class="add" data-add="'+p.id+'" aria-label="'+esc(p.n)+' kosárba">Kosárba</button></article>';
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b){const p=by(b.dataset.add);put(p,p.c)}});

/* a sáv nyilai: a két szélső kártya láthatósága kapcsolja őket */
function arrows(rail,box){const bs=$$('button',box),k=rail.children;
 bs.forEach(b=>b.onclick=()=>rail.scrollBy({left:b.dataset.dir*rail.clientWidth*.95,behavior:'smooth'}));
 const io=new IntersectionObserver(es=>es.forEach(e=>{bs[e.target===k[0]?0:1].disabled=e.isIntersecting}),{root:rail,threshold:.9});io.observe(k[0]);io.observe(k[k.length-1])}

const pages={
fooldal(){$('#uj').innerHTML=P.slice(0,8).map(card).join('');arrows($('#uj'),$('.arrows'));
 const li=$$('.places li');li.forEach(l=>['pointerenter','focusin'].forEach(v=>l.addEventListener(v,()=>li.forEach(o=>o.classList.toggle('on',o===l)))))},
termekek(){let h=new URLSearchParams(location.search).get('hol');if(!HOL[h])h='';
 $('#f').innerHTML='<button data-h="">mind</button>'+Object.entries(HOL).map(([k,v])=>'<button data-h="'+k+'">'+v[1]+'</button>').join('');
 const ren=()=>{const l=P.filter(p=>!h||p.h.includes(h));$('#list').innerHTML=l.map(card).join('');$('#h').textContent=h?HOL[h][0]:'minden forma';$('#lead').textContent=h?HOL[h][2]:'Ülőpárnák, támaszok és cserehuzat. A legtöbb négy színben kapható.';$('#cnt').textContent=l.length+' termék';
  $$('#f button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===h));document.title=(h?'Ülőpárnák '+HOL[h][1]:'Ülőpárnák')+' | Drgacs Anita';
  try{history.replaceState(null,'','termekek.html'+(h?'?hol='+h:''))}catch(e){}};
 $('#f').onclick=e=>{const b=e.target.closest('button');if(b){buzz();h=b.dataset.h;ren()}};ren()},
termek(){const q=new URLSearchParams(location.search),p=by(q.get('id'))||P[0],cs=cols(p);let c=cs.includes(q.get('szin'))?q.get('szin'):p.c;
 document.title=p.n+' | Drgacs Anita';$('#n').textContent=p.n.toLowerCase();$('#p').textContent=$('#bp').textContent=ft(p.p);$('#d').textContent=p.d;$('#bn').textContent=p.n;
 if(p.gumi)$('#cs legend').firstChild.textContent='Szín: ';
 $('#cs').hidden=p.one;$('#sw').innerHTML=cs.map(k=>'<button style="--c:'+COL[k][1]+'" data-c="'+k+'" aria-label="'+COL[k][0]+'"></button>').join('');
 const r=document.documentElement.style,set=()=>{const v=COL[c];r.setProperty('--ground',v[2]);r.setProperty('--on',v[3]);$('meta[name=theme-color]').content=v[2];
  $('#pi').src=pic(p.id,c);$('#pi').alt=p.n+(p.one?'':', '+v[0].toLowerCase());$('#cn').textContent=v[0].toLowerCase();$$('#sw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));
  $$('#sh .cut').forEach(i=>i.src=pic(i.dataset.i,c))};
 $('#sp').innerHTML=[['méret',p.sz?(p.id==='egyensuly'?'33 cm átmérő, '+p.mag:p.sz+' × '+p.m+' cm, '+p.mag):'45 × 36 cm-es Kontúr párnára'],['anyag',p.a],['tisztítás',p.gumi?'Nedves ruhával letörölhető.':'A huzat 30 fokon mosható, a hab nem.'],['szállítás','Házhoz 1 990 Ft, csomagautomatába 1 290 Ft. 25 000 Ft felett ingyenes.'],['visszaküldés','14 napon belül, indoklás nélkül.']].map(x=>'<div><dt>'+x[0]+'</dt><dd>'+esc(x[1])+'</dd></div>').join('')+(p.sz&&!p.fol&&!p.hat?'<a class="lnk" href="utmutato.html?id='+p.id+'">Ráfér a székemre?</a>':'');
 $('#sh').innerHTML=p.x.map(i=>i.includes('.')?'<img src="img/'+i+'" width="1080" height="1440" loading="lazy" alt="">':'<img class="cut" data-i="'+i+'" width="900" height="760" alt="'+(i==='metszet'?'A párna rétegei félbevágva':'A párna csúszásgátló alja')+'">').join('');if(!p.x.length){$('#sh').remove();$('.spec').style.gridTemplateColumns='minmax(0,1fr)'}
 set();$('#sw').onclick=e=>{const b=e.target.closest('button');if(b){buzz();c=b.dataset.c;set();try{history.replaceState(null,'','termek.html?id='+p.id+'&szin='+c)}catch(e){}}};
 const bt=$('#bt');bt.onclick=$('#bb').onclick=()=>put(p,c);
 let a=true,f=false;const bar=$('.bar'),sync=()=>{const o=!a&&!f;bar.classList.toggle('on',o);bar.inert=!o};
 new IntersectionObserver(e=>{a=e[0].isIntersecting;sync()}).observe(bt);new IntersectionObserver(e=>{f=e[0].isIntersecting;sync()}).observe($('footer'));
 $('#rel').innerHTML=P.filter(o=>o!==p&&o.h.some(h=>p.h.includes(h))).sort((x,y)=>(y.hat||y.fol||y.id==='huzat'?1:0)-(x.hat||x.fol||x.id==='huzat'?1:0)).slice(0,4).map(card).join('')},
kosar(){const L=$('#ls'),ren=()=>{const c=Cart.get();$('#sm').hidden=!c.length;
  L.innerHTML=c.length?c.map((l,i)=>{const p=by(l.id);return '<div class="li" data-i="'+i+'"><img src="'+pic(p.id,l.c)+'" width="900" height="760" alt=""><div><h3><a href="termek.html?id='+p.id+'&szin='+l.c+'">'+esc(p.n)+'</a></h3>'+(p.one?'':'<p>'+COL[l.c][0]+'</p>')+'<div class="q"><button data-d="-1" aria-label="Kevesebb">−</button><span>'+l.q+'</span><button data-d="1" aria-label="Több">+</button></div></div><p>'+ft(p.p*l.q)+'</p></div>'}).join(''):'<div class="empty"><p>A kosarad még üres.</p><a class="btn" href="termekek.html">Ülőpárnák</a></div>';
  const t=Cart.total();$('#st').textContent=ft(t);$('#fr').textContent=t>=SHOP.free?'A szállítás ingyenes.':'Még '+ft(SHOP.free-t)+', és ingyenes a szállítás.'};
 L.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;buzz();const c=Cart.get(),i=+b.closest('.li').dataset.i;c[i].q+=+b.dataset.d;if(c[i].q<1)c.splice(i,1);Cart.set(c);ren()};ren()},
penztar(){const f=$('#rend'),c=Cart.get();if(!c.length){$('.co').innerHTML='<div class="empty" style="padding-left:0"><p>A kosarad üres, nincs mit megrendelni.</p><a class="btn" href="termekek.html">Ülőpárnák</a></div>';return}
 const nm=l=>by(l.id).n+(by(l.id).one?'':', '+COL[l.c][0].toLowerCase());
 $('#ol').innerHTML=c.map(l=>'<div><span>'+l.q+' × '+esc(nm(l))+'</span><span>'+ft(by(l.id).p*l.q)+'</span></div>').join('');
 const t=Cart.total(),fee=k=>t>=SHOP.free?0:SHOP.cost[k],ship=()=>fee(f.szallitas.value),txt=n=>n?ft(n):'ingyenes';
 const upd=()=>{$('#sc').textContent=txt(ship());$('#tt').textContent=ft(t+ship());const no=f.szallitas.value==='Személyes átvétel';$('#adr').hidden=no;$$('#adr input').forEach(i=>i.required=!no)};
 $$('[data-c]').forEach(e=>e.textContent=txt(fee(e.dataset.c)));f.addEventListener('change',upd);upd();enter(f);
 f.onsubmit=e=>{e.preventDefault();const v=n=>f[n].value.trim();
  const b=['Rendelés a webshopból','',...c.map(l=>l.q+' × '+nm(l)+' = '+ft(by(l.id).p*l.q)),'','Szállítás: '+v('szallitas')+' ('+txt(ship())+')','Fizetés: '+v('fizetes'),'Végösszeg: '+ft(t+ship()),'','Név: '+v('nev'),'Telefon: '+v('tel'),'E-mail: '+v('email')];
  if(v('szallitas')!=='Személyes átvétel')b.push('Cím: '+v('irsz')+' '+v('varos')+', '+v('cim'));if(v('uzenet'))b.push('Megjegyzés: '+v('uzenet'));
  const href=mail('Rendelés: '+v('nev'),b);$('.co').hidden=true;$('#ok').hidden=false;$('#again').href=href;scrollTo(0,0);location.href=href};
 $('#clr').onclick=()=>{Cart.set([]);location.href='index.html'}},
utmutato(){const w=$('#w'),d=$('#de'),S=P.filter(p=>p.sz&&!p.hat&&!p.fol),q=new URLSearchParams(location.search).get('id');let s=S.find(p=>p.id===q)||S[0];
 const box=$('.sbox'),cu=$('.cu'),k=()=>$('.seat').clientHeight*.78/55;
 const ren=()=>{const W=+w.value,D=+d.value,u=Math.min(k(),($('.seat').clientWidth-130)/60);$('#wo').textContent=$('.sbox .w').textContent=W+' cm';$('#do').textContent=$('.sbox .d').textContent=D+' cm';
  box.style.width=W*u+'px';box.style.height=D*u+'px';cu.style.width=s.sz*u+'px';cu.style.height=s.m*u+'px';cu.style.borderRadius=s.id==='egyensuly'?'50%':'';cu.textContent=s.sz+' × '+s.m;
  $('#fl').innerHTML=S.map(p=>{const over=Math.max(p.sz-W,p.m-D);return '<div class="r"><button data-p="'+p.id+'" aria-pressed="'+(p===s)+'">'+esc(p.n)+'</button><span>'+(over<=0?'ráfér':over+' cm-rel nagyobb')+'</span><a href="termek.html?id='+p.id+'" aria-label="'+esc(p.n)+' megnézése">Megnézem</a></div>'}).join('')};
 w.oninput=d.oninput=ren;addEventListener('resize',ren);$('#fl').onclick=e=>{const b=e.target.closest('button');if(b){buzz();s=by(b.dataset.p);ren();$('[data-p="'+s.id+'"]').focus({preventScroll:true})}};ren()},
rolam(){const f=$('#kf');enter(f);f.onsubmit=e=>{e.preventDefault();$('#msg').hidden=false;location.href=mail('Kérdés: '+f.nev.value,[f.uzenet.value,'',f.nev.value,f.tel.value])};
 $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(SHOP.mail);toast('Az e-mail-cím a vágólapon')}catch(e){toast(SHOP.mail)}}}
};
function mail(s,b){return 'mailto:'+SHOP.mail+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b.join('\r\n').replace(/\u00a0/g,' '))}
function enter(f){f.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.target.tagName!=='INPUT')return;const l=$$('input:not([type=radio]),textarea',f).filter(x=>x.offsetParent),n=l[l.indexOf(e.target)+1];if(n){e.preventDefault();n.focus()}})}
const bu=$('.burger'),dr=$('.drawer'),menu=o=>{dr.classList.toggle('open',o);bu.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
bu.onclick=()=>{buzz();menu(!dr.classList.contains('open'))};
matchMedia('(min-width:821px)').addEventListener('change',e=>e.matches&&menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dr.classList.contains('open')){menu(false);bu.focus()}});
Cart.badge();pages[document.body.dataset.page]();
addEventListener('pageshow',e=>{if(e.persisted){Cart.badge();if(document.body.dataset.page==='kosar')pages.kosar()}});
