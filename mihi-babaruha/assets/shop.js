/* Mihi – bemutató webshop. A kosár a látogató böngészőjében tárolódik, a rendelés e-mailként megy el. */
const SHOP={mail:'tamasnemagony@gmail.com',free:25000};
const SIZES=[[50,'újszülött','3,5'],[56,'0–2 hónapos','4,5'],[62,'2–4 hónapos','6'],[68,'4–6 hónapos','7,5'],[74,'6–9 hónapos','9'],[80,'9–12 hónapos','10,5'],[86,'12–18 hónapos','12'],[92,'18–24 hónapos','13,5']];
const r=(a,b)=>SIZES.map(s=>s[0]).filter(s=>s>=a&&s<=b).map(String);
const TYPES={rugi:'Body, rugdalózó',kotott:'Kötött',felso:'Felső',nadrag:'Nadrág',ruha:'Ruha',kieg:'Kiegészítő'};
const WHO={ujszulott:'Újszülött',lany:'Kislány',fiu:'Kisfiú',ajandek:'Ajándék'};
/* id, név, ár, típusok, kinek, méretek, címke, további képek, leírás, anyag */
const P=[
['rugdalozo','Bordás kötött rugdalózó',12990,['rugi','kotott'],['ujszulott','lany','fiu','ajandek'],r(50,80),'Új',['anyag-borda','look-ujszulott'],'Végig gombos, talpas rugdalózó. Pelenkázáskor elég az alsó gombokat kinyitni, a baba közben melegben marad.','Pamutkötés, fagombokkal'],
['norveg-pulover','Norvégmintás pulóver',14990,['kotott','felso'],['lany','fiu'],r(68,92),'Új',['look-fiu'],'Bordó alapon krém és kék minta. A bordás nyak könnyen átfér a babafejen.','Gyapjúkeverék, 30 fokos gyapjúprogram'],
['kordnadrag','Kord kantáros nadrág',13490,['nadrag'],['lany','fiu'],r(62,92),'',['anyag-kord','look-kord'],'Finom bordás kord, két gombbal állítható pánttal. A szára felhajtható, így tovább hordható.','Pamutkord, 30 fokon mosható'],
['viragos-ruha','Apró virágos ruha',12490,['ruha'],['lany'],r(62,92),'',['look-lany'],'Hosszú ujjú, derékban húzott ruha apró bordó és kék virágokkal. Harisnyával télen is jó.','Pamutvászon, 30 fokon mosható'],
['kardigan','Vastag kötésű kardigán',13990,['kotott','felso'],['ujszulott','lany','fiu'],r(56,86),'',['anyag-kotes','kezek'],'Elöl gombos, ezért fekve is könnyű ráadni. Puha réteg kabát alá vagy hűvös estére.','Gyapjúkeverék, 30 fokos gyapjúprogram'],
['body','Átkötős body',6990,['rugi'],['ujszulott','ajandek'],r(50,68),'',['anyag-pamut'],'Nem kell a baba fején áthúzni: oldalt megkötöd, alul patentolod. Az első hetek legpraktikusabb darabja.','Lyukacsos pamutkötés, 40 fokon mosható'],
['barsony-ruha','Bársonyruha fehér gallérral',16990,['ruha'],['lany'],r(68,92),'Alkalomra',[],'Rövid, buggyos ujjú alkalmi ruha. Keresztelőre, születésnapra, ünnepi fotózásra.','Pamutbársony, kézzel mosható'],
['sapka-szett','Kötött sapka és cipőcske',7990,['kieg','kotott'],['ujszulott','ajandek'],r(50,68),'Szett',['look-ujszulott'],'Megkötős sapka és hozzá illő cipőcske, ami a lábon is marad.','Gyapjúkeverék, 30 fokos gyapjúprogram'],
['galleros-ing','Hímzett galléros ing',8990,['felso'],['lany','fiu'],r(62,92),'',['anyag-pamut','look-kord'],'Széles, csipkézett szélű gallér, ami pulóver alól is szépen kilátszik.','Pamutvászon, 40 fokon mosható'],
['pizsama','Csíkos talpas pizsama',8490,['rugi'],['ujszulott','lany','fiu'],r(50,86),'',[],'Elöl végig patentos, világoskék csíkos pizsama nyugodt éjszakákra.','Pamut, 40 fokon mosható'],
['overal','Kapucnis gyapjú overál',21990,['rugi','kotott'],['ujszulott','lany','fiu'],r(56,80),'',[],'Egyetlen cipzárral felvehető külső réteg babakocsihoz és hordozóhoz.','Főtt gyapjú, 30 fokos gyapjúprogram'],
['fodros-pulover','Fodros nyakú pulóver',11990,['kotott','felso'],['lany'],r(68,92),'',[],'Mohazöld, finom kötésű pulóver fodros nyakkal.','Pamutkötés, 30 fokon mosható'],
['muszlin-nadrag','Bő muszlinnadrág',7990,['nadrag'],['lany','fiu'],r(62,92),'',[],'Könnyű, laza nadrág, ami mászás közben sem szorít.','Dupla géz pamut, 40 fokon mosható'],
['napozo','Kockás napozó',9490,['rugi','ruha'],['lany'],r(56,86),'',[],'Megkötős pántú, buggyos napozó meleg napokra.','Pamutvászon, 40 fokon mosható'],
['leggings','Bordás leggings',5990,['nadrag','kotott'],['ujszulott','lany','fiu'],r(56,92),'',['look-fiu'],'Puha derekú, rugalmas alapdarab. Ruha alá és magában is.','Pamutkötés, 40 fokon mosható'],
['len-szett','Lening és rövidnadrág',14490,['felso','nadrag'],['fiu'],r(68,92),'Szett',[],'Állógalléros ing és kék rövidnadrág, nyári ünnepekre.','Len és pamut, 30 fokon mosható'],
['ajandekdoboz','Ajándékdoboz újszülöttnek',24990,['kieg'],['ajandek','ujszulott'],r(50,62),'',['csomagolas','sapka-szett'],'Kötött rugdalózó, sapka és cipőcske egy dobozban, szalaggal átkötve. Kézzel írt kártyát is kérhetsz mellé.','Pamut és gyapjúkeverék'],
['takaro','Csavart mintás babatakaró',17990,['kieg','kotott'],['ajandek','ujszulott'],['80 × 100 cm'],'',[],'Meleg, súlyos kötés babakocsiba, kiságyba, padlóra.','Gyapjúkeverék, 30 fokos gyapjúprogram'],
['muszlinkendo','Muszlinkendő, 3 darab',6490,['kieg'],['ajandek','ujszulott'],['70 × 70 cm'],'',['anyag-pamut'],'Fehér, kék és bordó kendő. Büfiztetéshez, takaráshoz, napellenzőnek.','Dupla géz pamut, 60 fokon mosható'],
['eloke','Előke, 2 darab',4490,['kieg'],['ajandek','ujszulott'],['egy méret'],'',[],'Csipkézett szélű krém és kék csíkos előke, hátul patenttal.','Pamut, 60 fokon mosható']
].map(a=>({id:a[0],n:a[1],p:a[2],t:a[3],w:a[4],s:a[5],tag:a[6],x:a[7],d:a[8],m:a[9]}));
const by=id=>P.find(p=>p.id===id);
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const ft=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0Ft';
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ico=d=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const PLUS=ico('M12 4v16M4 12h16'),MINUS=ico('M4 12h16');
const ES={50:'es',56:'os',62:'es',68:'as',74:'es',80:'as',86:'os',92:'es'},zs=s=>s+'-'+ES[s];
const isNum=s=>/^\d+$/.test(s);

/* kosár */
let mem=[];
const Cart={k:'mihi-kosar',
 get(){try{const c=JSON.parse(localStorage.getItem(this.k));return Array.isArray(c)?c.filter(l=>by(l.id)):[]}catch(e){return mem}},
 set(c){mem=c;try{localStorage.setItem(this.k,JSON.stringify(c))}catch(e){}this.badge()},
 add(id,s){const c=this.get(),l=c.find(x=>x.id===id&&x.s===s);l?l.q++:c.push({id,s,q:1});this.set(c)},
 total(){return this.get().reduce((a,l)=>a+by(l.id).p*l.q,0)},
 badge(){const n=this.get().reduce((a,l)=>a+l.q,0);$$('.cart').forEach(e=>{$('b',e).textContent=n||'';e.setAttribute('aria-label','Kosár, '+n+' termék')})}};
let tt;
function toast(t,link=true){const e=$('.toast');e.innerHTML='<span>'+esc(t)+'</span>'+(link?'<a href="kosar.html">Kosár</a>':'');e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3000)}
const put=(p,s)=>{buzz();Cart.add(p.id,s);toast(p.n+(isNum(s)?', '+zs(s):'')+' a kosárban')};

/* termékkártya: a plusz jel megnyitja a méreteket */
const card=p=>'<article class="card" data-id="'+p.id+'"><figure><img src="img/'+p.id+'.webp" width="800" height="1000" loading="lazy" alt="'+esc(p.n)+'">'+(p.tag?'<span class="tag">'+p.tag+'</span>':'')+
 '<div class="pick">'+p.s.map(s=>'<button data-s="'+s+'" aria-label="'+esc(p.n)+' kosárba, méret: '+s+'">'+s+'</button>').join('')+'</div>'+
 '<button class="plus" aria-expanded="false" aria-label="Méretválasztás: '+esc(p.n)+'">'+PLUS+'</button></figure><h3><a href="termek.html?id='+p.id+'">'+esc(p.n)+'</a></h3><p class="p">'+ft(p.p)+'</p></article>';
const shut=c=>{c.classList.remove('open');$('.plus',c).setAttribute('aria-expanded',false)};
document.addEventListener('click',e=>{
 const c=e.target.closest('.card');$$('.card.open').forEach(o=>o!==c&&shut(o));if(!c)return;
 const s=e.target.closest('[data-s]');if(s){put(by(c.dataset.id),s.dataset.s);shut(c);return}
 if(e.target.closest('.plus')){const p=by(c.dataset.id);buzz();if(p.s.length===1)return put(p,p.s[0]);const o=c.classList.toggle('open');$('.plus',c).setAttribute('aria-expanded',o)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$$('.card.open').forEach(shut)});

/* húzható sáv lapozópontokkal */
function dots(rail){const d=rail.nextElementSibling;if(!d||!d.classList.contains('dots'))return;const it=[...rail.children];d.innerHTML=it.map(()=>'<i></i>').join('');d.children[0].classList.add('on');
 const io=new IntersectionObserver(es=>es.forEach(e=>d.children[it.indexOf(e.target)].classList.toggle('on',e.isIntersecting)),{root:rail,threshold:.75});it.forEach(i=>io.observe(i))}

/* méretszalag */
function tape(){const T=$('.tape');if(!T)return;
 T.innerHTML=SIZES.map(s=>'<button data-z="'+s[0]+'" aria-label="'+zs(s[0])+' méret, '+s[1]+'">'+s[0]+'</button>').join('');
 const set=(z,user)=>{const s=SIZES.find(x=>x[0]===z);$('.big').textContent=z;$('#age').textContent=s[1];$('#kg').textContent='kb. '+s[2]+' kg, legfeljebb '+z+' cm';
  $('.stage img').style.transform='scale('+(z/92)+')';
  $$('button',T).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.z===z));
  const f=$('.fit');if(f){const l=P.filter(p=>p.s.includes(String(z)));f.innerHTML='<p class="cap">Ebben a méretben</p>'+l.slice(0,3).map(p=>'<a href="termek.html?id='+p.id+'&meret='+z+'"><img src="img/'+p.id+'.webp" width="800" height="1000" alt=""><div><h3>'+esc(p.n)+'</h3><p class="p">'+ft(p.p)+'</p></div></a>').join('')+'<a class="link" style="display:inline-flex;text-decoration:underline;grid-column:1/-1" href="termekek.html?meret='+z+'">Mind a '+l.length+' darab '+zs(z)+' méretben</a>'}
  $$('tr[data-z]').forEach(t=>t.classList.toggle('on',+t.dataset.z===z));
  const box=$('.tapeBox'),b=$('[data-z="'+z+'"]',T);if(box.scrollWidth>box.clientWidth)box.scrollTo({left:b.offsetLeft-box.clientWidth/2+b.offsetWidth/2,behavior:user?'smooth':'auto'})};
 T.addEventListener('click',e=>{const b=e.target.closest('button');if(b){buzz();set(+b.dataset.z,true)}});set(68)}

const pages={
fooldal(){
 const rope=$('.rope');if(rope.scrollWidth>rope.clientWidth)rope.scrollLeft=rope.scrollWidth*.41;
 $$('.pin').forEach(a=>{const p=by(a.dataset.p);a.href='termek.html?id='+p.id;a.innerHTML='<i>'+PLUS+'</i><span>'+esc(p.n)+', '+ft(p.p)+'</span>'});
 const g=$('#uj');g.innerHTML=['norveg-pulover','rugdalozo','viragos-ruha','kardigan'].map(i=>card(by(i))).join('');$$('.cats,.rail').forEach(dots);
 const L=['galleros-ing','kordnadrag'].map(by);let z='80';const S=$('#lsz');
 $('#lli').innerHTML=L.map(p=>'<li><a href="termek.html?id='+p.id+'">'+esc(p.n)+'</a><span>'+ft(p.p)+'</span></li>').join('');
 S.innerHTML=L[0].s.map(s=>'<button aria-pressed="'+(s===z)+'">'+s+'</button>').join('');
 S.onclick=e=>{const b=e.target.closest('button');if(!b)return;buzz();z=b.textContent;$$('button',S).forEach(x=>x.setAttribute('aria-pressed',x===b))};
 $('#lbtn').textContent='Mindkettő kosárba, '+ft(L[0].p+L[1].p);
 $('#lbtn').onclick=()=>{buzz();L.forEach(p=>Cart.add(p.id,z));toast('Az öltözet '+zs(z)+' méretben a kosárban')};
},
termekek(){
 const q=new URLSearchParams(location.search),st={k:WHO[q.get('kinek')]?q.get('kinek'):'',t:TYPES[q.get('tipus')]?q.get('tipus'):'',m:SIZES.some(s=>s[0]==q.get('meret'))?q.get('meret'):''};
 const mk=(o,all,key)=>'<button data-k="'+key+'" data-v="">'+all+'</button>'+Object.entries(o).map(([v,n])=>'<button data-k="'+key+'" data-v="'+v+'">'+n+'</button>').join('');
 $('#fk').innerHTML=mk(WHO,'Mindenki','k');
 $('#ft').innerHTML='<option value="">Minden típus</option>'+Object.entries(TYPES).map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('');
 $('#fm').innerHTML='<option value="">Minden méret</option>'+SIZES.map(s=>'<option value="'+s[0]+'">'+s[0]+', '+s[1]+'</option>').join('');
 const leads={'':'Rugdalózótól az ünnepi ruháig, 50-es mérettől 92-esig.',ujszulott:'Az első hetekre: könnyen ráadható, puha darabok.',lany:'Ruhák, kötöttek és hétköznapi alapdarabok.',fiu:'Kord, kötött és len, játékhoz és ünnepre.',ajandek:'Babalátogatóba, keresztelőre, születésnapra.'};
 const ren=()=>{const l=P.filter(p=>(!st.k||p.w.includes(st.k))&&(!st.t||p.t.includes(st.t))&&(!st.m||p.s.includes(st.m)));
  const c=l.map(card);if(!st.k&&!st.t&&!st.m){const ed=n=>'<div class="ed"><img src="img/'+n+'.webp" width="758" height="1014" loading="lazy" alt=""></div>';c.splice(4,0,ed('look-lany'));c.splice(13,0,ed('look-fiu'))}
  $('#list').innerHTML=c.length?c.join(''):'<div class="empty" style="grid-column:1/-1"><p>Ilyen darab most nincs. Próbáld más mérettel vagy típussal.</p><button class="btn" id="clr">Szűrők törlése</button></div>';
  const clr=$('#clr');if(clr)clr.onclick=()=>{st.k=st.t=st.m='';ren()};
  $('#cnt').textContent=l.length+' termék';$('#h').textContent=st.k?WHO[st.k]:st.t?TYPES[st.t]:'Minden ruha';$('#lead').textContent=leads[st.k];
  document.title=$('#h').textContent+' | Mihi babaruha';
  $$('#fk button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.k));$('#ft').value=st.t;$('#fm').value=st.m;
  const u=new URLSearchParams();if(st.k)u.set('kinek',st.k);if(st.t)u.set('tipus',st.t);if(st.m)u.set('meret',st.m);try{history.replaceState(null,'','termekek.html'+(u+''?'?'+u:''))}catch(e){}
  $$('.nav a,.drawer a').forEach(a=>{const h=a.getAttribute('href');if(h.startsWith('termekek'))h==='termekek.html'+(st.k?'?kinek='+st.k:'')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')})};
 $('#fk').onclick=e=>{const b=e.target.closest('button');if(b){buzz();st.k=b.dataset.v;ren()}};
 $('#ft').onchange=e=>{st.t=e.target.value;ren()};$('#fm').onchange=e=>{st.m=e.target.value;ren()};ren();
},
termek(){
 const q=new URLSearchParams(location.search),p=by(q.get('id'))||P[0];document.title=p.n+' | Mihi babaruha';
 let z=p.s.length===1?p.s[0]:p.s.includes(q.get('meret'))?q.get('meret'):'';
 $('.gal').innerHTML=[p.id,...p.x].map((s,i)=>'<img src="img/'+s+'.webp" alt="'+(i?'':esc(p.n))+'" width="800" height="1000">').join('');if(p.x.length)dots($('.gal'));
 $('#n').textContent=p.n;$('#p').textContent=ft(p.p);$('#d').textContent=p.d;$('#m').textContent=p.m;
 const S=$('#sz');S.innerHTML=p.s.map(s=>'<button data-v="'+s+'">'+s+'</button>').join('');
 const age=$('#ag'),bt=$('#bt');
 const upd=()=>{$$('button',S).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===z));const a=SIZES.find(s=>s[0]==z);age.textContent=a?a[1]+', legfeljebb '+a[0]+' cm':isNum(p.s[0])?'A szám a baba hossza centiben.':'';$('#bn').textContent=p.n+(z?', '+z:'');$('#bp').textContent=ft(p.p)};
 S.onclick=e=>{const b=e.target.closest('button');if(b){buzz();z=b.dataset.v;upd()}};
 const buy=()=>{if(!z){age.textContent='Előbb válassz méretet.';age.classList.add('err');S.scrollIntoView({block:'center',behavior:'smooth'});return}age.classList.remove('err');put(p,z)};
 bt.onclick=buy;$('#bb').onclick=buy;upd();if(!isNum(p.s[0]))$('#gl').hidden=true;
 let seenB=false,seenF=false;const bar=$('.bar'),sync=()=>bar.classList.toggle('on',!seenB&&!seenF);
 new IntersectionObserver(e=>{seenB=e[0].isIntersecting;sync()}).observe(bt);new IntersectionObserver(e=>{seenF=e[0].isIntersecting;sync()}).observe($('footer'));
 $('#rel').innerHTML=P.filter(o=>o!==p&&o.w.some(w=>p.w.includes(w))&&!o.t.every(t=>p.t.includes(t))).slice(0,4).map(card).join('');dots($('#rel'));
},
kosar(){const L=$('#ls'),ren=()=>{const c=Cart.get();$('#sm').hidden=!c.length;
  L.innerHTML=c.length?c.map((l,i)=>{const p=by(l.id);return '<div class="li" data-i="'+i+'"><a href="termek.html?id='+p.id+'"><img src="img/'+p.id+'.webp" width="800" height="1000" alt=""></a><div><h3><a href="termek.html?id='+p.id+'">'+esc(p.n)+'</a></h3><p class="mute">Méret: '+esc(l.s)+'</p><div class="q"><button data-d="-1" aria-label="Kevesebb">'+MINUS+'</button><span>'+l.q+'</span><button data-d="1" aria-label="Több">'+PLUS+'</button></div></div><p class="s">'+ft(p.p*l.q)+'</p></div>'}).join(''):'<div class="empty"><p>A kosarad még üres.</p><a class="btn" href="termekek.html">Ruhák megtekintése</a></div>';
  const t=Cart.total();$('#st').textContent=ft(t);$('#fr').textContent=t>=SHOP.free?'A szállítás ingyenes.':'Még '+ft(SHOP.free-t)+', és ingyenes a szállítás.'};
 L.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;buzz();const c=Cart.get(),i=+b.closest('.li').dataset.i;c[i].q+=+b.dataset.d;if(c[i].q<1)c.splice(i,1);Cart.set(c);ren()};ren()},
penztar(){const f=$('form'),c=Cart.get();if(!c.length){$('.co').innerHTML='<div class="empty"><p>A kosarad üres, nincs mit megrendelni.</p><a class="btn" href="termekek.html">Ruhák megtekintése</a></div>';return}
 $('#ol').innerHTML=c.map(l=>'<div><span>'+l.q+' × '+esc(by(l.id).n)+', '+esc(l.s)+'</span><span>'+ft(by(l.id).p*l.q)+'</span></div>').join('');
 const cost={'Házhozszállítás':1990,'Csomagautomata':1290,'Személyes átvétel':0},t=Cart.total(),ship=()=>t>=SHOP.free?0:cost[f.szallitas.value];
 const upd=()=>{$('#sc').textContent=ship()?ft(ship()):'ingyenes';$('#tt').textContent=ft(t+ship());const no=f.szallitas.value==='Személyes átvétel';$('#adr').hidden=no;$$('#adr input').forEach(i=>i.required=!no)};
 $$('[data-c]').forEach(e=>{const k=t>=SHOP.free?0:cost[e.dataset.c];e.textContent=k?ft(k):'ingyenes'});
 f.addEventListener('change',upd);upd();nextOnEnter(f);
 f.onsubmit=e=>{e.preventDefault();const v=n=>f[n].value.trim();
  const b=['Rendelés a Mihi webshopból','',...c.map(l=>l.q+' × '+by(l.id).n+', méret: '+l.s+' = '+ft(by(l.id).p*l.q)),'','Szállítás: '+v('szallitas')+' ('+(ship()?ft(ship()):'ingyenes')+')','Fizetés: '+v('fizetes'),'Végösszeg: '+ft(t+ship()),'','Név: '+v('nev'),'Telefon: '+v('tel'),'E-mail: '+v('email')];
  if(v('szallitas')!=='Személyes átvétel')b.push('Cím: '+v('irsz')+' '+v('varos')+', '+v('cim'));if(v('uzenet'))b.push('Megjegyzés: '+v('uzenet'));
  const href='mailto:'+SHOP.mail+'?subject='+encodeURIComponent('Rendelés: '+v('nev'))+'&body='+encodeURIComponent(b.join('\r\n').replace(/\u00a0/g,' '));
  $('.co').hidden=true;$('#ok').hidden=false;$('#again').href=href;scrollTo(0,0);location.href=href;
  $('#clr').onclick=()=>{Cart.set([]);location.href='index.html'}}},
rolunk(){const f=$('form');nextOnEnter(f);f.onsubmit=e=>{e.preventDefault();location.href='mailto:'+SHOP.mail+'?subject='+encodeURIComponent('Kérdés: '+f.nev.value)+'&body='+encodeURIComponent(f.uzenet.value+'\r\n\r\n'+f.nev.value+'\r\n'+f.tel.value);$('#msg').hidden=false};
 $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(SHOP.mail);toast('Az e-mail-cím a vágólapon',false)}catch(e){toast(SHOP.mail,false)}}}
};
function nextOnEnter(f){f.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.target.tagName!=='INPUT')return;const l=$$('input:not([type=radio]),textarea',f).filter(x=>x.offsetParent),n=l[l.indexOf(e.target)+1];if(n){e.preventDefault();n.focus()}})}
const b=$('.burger'),dr=$('.drawer');
const menu=o=>{dr.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.innerHTML=ico(o?'M5 5l14 14M19 5L5 19':'M3 7h18M3 13h18M3 19h12');document.body.style.overflow=o?'hidden':''};
b.onclick=()=>{buzz();menu(!dr.classList.contains('open'))};
matchMedia('(min-width:901px)').addEventListener('change',e=>e.matches&&menu(false));
document.addEventListener('keydown',e=>e.key==='Escape'&&dr.classList.contains('open')&&(menu(false),b.focus()));
Cart.badge();tape();(pages[document.body.dataset.page]||(()=>{}))();
addEventListener('pageshow',e=>{if(e.persisted){Cart.badge();if(document.body.dataset.page==='kosar')pages.kosar()}});
