// Demó foglalási rendszer. Minden adat a böngésző localStorage-ában marad, szerver nincs mögötte.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const SRV=[
  {k:'epites',n:'Műkörömépítés',p:120,kep:'sz-epites',alt:'Összetett kezek pasztellszínű körmökkel'},
  {k:'toltes',n:'Töltés',p:90,kep:'sz-toltes',alt:'Lila körmű kéz sárga boglárkával'},
  {k:'lab',n:'Speciális lábápolás',p:60,kep:'sz-lab',alt:'Két ápolt láb a levegőben'},
  {k:'kezlab',n:'Kéz és láb együtt',p:150,kep:'sz-kezlab',alt:'Rózsaszín, csillámos körmök egy virág mellett'}];
const MINTA=[['Francia','francia'],['Babyboomer','babyboomer'],['Macskaszem','macskaszem'],['Króm','krom'],['Márvány','marvany'],['Leopárd','leopard'],['Teknőspáncél','teknos'],['Virágos','viragos'],['Csillám','csillam'],['Aura','aura'],['Kockás','kockas'],['Hullám','hullam']];
const HO=['január','február','március','április','május','június','július','augusztus','szeptember','október','november','december'];
const NAP=['vasárnap','hétfő','kedd','szerda','csütörtök','péntek','szombat'],NAPON=['vasárnap','hétfőn','kedden','szerdán','csütörtökön','pénteken','szombaton'];
const UNNEP=['01-01','03-15','05-01','08-20','10-23','11-01','12-24','12-25','12-26'],ELORE=60,NYIT=540,ZAR=1080;
const KULCS='judit-demo-foglalasok';
let mem=[];
const olvas=()=>{try{return JSON.parse(localStorage.getItem(KULCS))||[]}catch{return mem}};
const ment=a=>{mem=a;try{localStorage.setItem(KULCS,JSON.stringify(a))}catch{}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ketto=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${ketto(d.getMonth()+1)}-${ketto(d.getDate())}`,ido=t=>`${Math.floor(t/60)}:${ketto(t%60)}`;
const datum=s=>{const[a,b,c]=s.split('-');return new Date(+a,b-1,+c)},plusz=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const ma=()=>{const d=new Date;return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const nyitva=d=>{const w=d.getDay();if(w===0||UNNEP.includes(iso(d).slice(5)))return null;return[NYIT,w===6?780:ZAR]};
// kitalált, de naponta állandó foglaltság, hogy a naptár élőnek hasson
function mintak(d){
  const ny=nyitva(d);if(!ny)return[];
  let h=0;for(const c of iso(d))h=(h*31+c.charCodeAt(0))>>>0;
  const v=()=>{h=(h*1103515245+12345)>>>0;return(h>>>16)/65536};v();
  const ki=[];let t=ny[0]+30*Math.floor(v()*5);
  while(t<ny[1]-60){const s=SRV[Math.floor(v()*4)];if(t+s.p>ny[1])break;ki.push({d:iso(d),t,p:s.p,n:s.n,minta:1});t+=s.p+30*Math.floor(1+v()*7)}
  return ki}
const foglalt=d=>[...mintak(d),...olvas().filter(f=>f.d===iso(d))];
function szabad(d,p){
  const ny=nyitva(d);if(!ny||d<ma()||d>plusz(ma(),ELORE))return[];
  const f=foglalt(d),most=new Date,ki=[],min=+d===+ma()?most.getHours()*60+most.getMinutes()+60:0;
  for(let t=ny[0];t+p<=ny[1];t+=30)if(t>=min&&!f.some(x=>t<x.t+x.p&&x.t<t+p))ki.push(t);
  return ki}

const A={srv:null,nap:null,t:null,minta:null,ho:new Date(ma().getFullYear(),ma().getMonth(),1),het:null};
const form=$('form.panel'),mobil=matchMedia('(max-width:820px)');
const srv=()=>SRV.find(s=>s.k===A.srv);
const rezg=()=>navigator.vibrate&&navigator.vibrate(8);
const napSzoveg=d=>`${HO[d.getMonth()]} ${d.getDate()}., ${NAP[d.getDay()]}`;

$('.szolg').innerHTML=SRV.map(s=>`<button type="button" data-foglal="${s.k}"><span class="k"><img src="img/${s.kep}.webp" width="900" height="1125" loading="lazy" alt="${s.alt}"></span><b>${s.n}</b><small>kb. ${s.p} perc <u>Időpontok</u></small></button>`).join('');
$('.srv').innerHTML=SRV.map(s=>`<label><input type="radio" name="srv" value="${s.k}"><span>${s.n}<small>${s.p} perc</small></span></label>`).join('');
$('.mintak').innerHTML=MINTA.map(([n,k])=>`<button type="button" aria-pressed="false" data-minta="${n}"><span class="korom"><i style="--m:url(img/minta-${k}.webp)"></i><img src="img/fazon-mandula-feny.webp" width="420" height="640" alt=""></span><span>${n}</span></button>`).join('');

function lepes(n){form.dataset.lepes=n;if(mobil.matches)$('#vendeg').scrollIntoView({block:'start'})}
function valaszt(k){A.srv=k;A.t=null;$$('.srv input').forEach(i=>i.checked=i.value===k);if(A.nap&&!szabad(A.nap,srv().p).length)A.nap=null;if(!A.nap)elsoNap();rajz()}
function elsoNap(){for(let i=0;i<=ELORE;i++){const d=plusz(ma(),i);if(szabad(d,srv().p).length){A.nap=d;A.ho=new Date(d.getFullYear(),d.getMonth(),1);return}}}
function rajz(){
  const p=srv()?srv().p:60,ho=A.ho,elso=(ho.getDay()+6)%7,db=new Date(ho.getFullYear(),ho.getMonth()+1,0).getDate();
  $('.l2 .honap span').textContent=`${ho.getFullYear()}. ${HO[ho.getMonth()]}`;
  $('[data-ho="-1"]').disabled=ho<=ma();$('[data-ho="1"]').disabled=new Date(ho.getFullYear(),ho.getMonth()+1,1)>plusz(ma(),ELORE);
  let h='<span></span>'.repeat(elso);
  for(let i=1;i<=db;i++){const d=new Date(ho.getFullYear(),ho.getMonth(),i),n=szabad(d,p).length,sel=A.nap&&+A.nap===+d;
    h+=`<button type="button" data-nap="${iso(d)}" ${n?'':'disabled'} aria-pressed="${!!sel}" class="${+d===+ma()?'ma':''}" aria-label="${napSzoveg(d)}, ${n?n+' szabad kezdés':'nincs szabad időpont'}">${i}</button>`}
  $('.napok').innerHTML=h;
  $('.napcim').textContent=A.nap?napSzoveg(A.nap).replace(/^./,c=>c.toUpperCase()):'Válassz egy napot.';
  $('.orak').innerHTML=A.nap?szabad(A.nap,p).map(t=>`<button type="button" data-t="${t}" aria-pressed="${t===A.t}">${ido(t)}</button>`).join(''):'';
  const s=srv();
  $('.ossz').innerHTML=(s?`<b>${s.n}</b><br>`:'Válassz szolgáltatást és időpontot.')+(s&&A.nap&&A.t!=null?`${napSzoveg(A.nap)}, ${ido(A.t)}–${ido(A.t+s.p)}`:s?'Még nincs időpont kiválasztva.':'')+(A.minta?`<br>Minta: ${A.minta.toLowerCase()} <button type="button" data-mintatorol>törlöm</button>`:'');
  $$('[data-minta]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.minta===A.minta));
  enyem()}
function kovetkezo(){for(let i=0;i<=ELORE;i++){const d=plusz(ma(),i),s=szabad(d,60);if(s.length){$('.kovetkezo').textContent=`Legközelebbi szabad időpont: ${i===0?'ma':i===1?'holnap':napSzoveg(d)}, ${ido(s[0])}`;return}}}
function enyem(){
  const l=olvas().filter(f=>!f.blokk&&datum(f.d)>=ma()).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.t-b.t);
  $('.enyem').innerHTML=l.length?'<h3>Foglalásaid</h3>'+l.map(f=>`<div><span>${napSzoveg(datum(f.d))}, ${ido(f.t)} · ${esc(f.n)}</span><button type="button" data-lemond="${f.id}">Lemondom</button></div>`).join(''):''}
function kesz(f){
  const d=datum(f.d);form.hidden=true;const k=$('.kesz');k.hidden=false;
  const sms=`Szia Judit! ${napSzoveg(d)}, ${ido(f.t)}: ${f.n}${f.m?', minta: '+f.m.toLowerCase():''}. ${f.nev}, ${f.tel}${f.megj?'. '+f.megj:''}`;
  k.innerHTML=`<div><h3>Várunk ${NAPON[d.getDay()]} <i>${ido(f.t)}-kor</i></h3><p>${esc(f.n)}, ${napSzoveg(d)}, kb. ${f.p} perc.${f.m?' Minta: '+esc(f.m.toLowerCase())+'.':''}</p></div>
  <div class="g"><button type="button" class="gomb" data-ics="${f.id}">Naptáramba teszem</button><button type="button" class="gomb vil" data-nezet2="judit">Megnézem Judit naptárában</button><a class="gomb vil" href="sms:+36301901701${/iPhone|iPad|Mac/.test(navigator.userAgent)?'&':'?'}body=${encodeURIComponent(sms)}">SMS-ben is megírom</a><button type="button" class="gomb vil" data-uj>Új foglalás</button></div>`;
  k.focus({preventScroll:true});$('#foglalas').scrollIntoView()}
function ics(f){
  const z=(d,t)=>f.d.replace(/-/g,'')+'T'+ketto(Math.floor(t/60))+ketto(t%60)+'00';
  const s=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Judit Csernati demo//HU','BEGIN:VEVENT',`UID:${f.id}@demo`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,'')}`,`DTSTART:${z(f.d,f.t)}`,`DTEND:${z(f.d,f.t+f.p)}`,`SUMMARY:${f.n} (Judit Csernati)`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/calendar'}));a.download='idopont.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}

// Judit naptára
const hetfo=d=>plusz(d,-((d.getDay()+6)%7));
function naptar(){
  const e=A.het,PX=528/540,v=plusz(e,5);
  $('.het span').textContent=`${HO[e.getMonth()]} ${e.getDate()}. – ${v.getMonth()===e.getMonth()?'':HO[v.getMonth()]+' '}${v.getDate()}.`;
  $('[data-het="-1"]').disabled=e<=hetfo(ma());$('[data-het="1"]').disabled=plusz(e,7)>plusz(ma(),ELORE);
  let h='<span></span>',o='';
  for(let i=0;i<6;i++){const d=plusz(e,i);h+=`<span class="nf ${+d===+ma()?'ma':''}">${['H','K','Sze','Cs','P','Szo'][i]} ${d.getDate()}.</span>`}
  for(let t=NYIT+60;t<ZAR;t+=60)o+=`<span style="top:${(t-NYIT)*PX}px">${t/60}:00</span>`;
  h+=`<div class="ora">${o}</div>`;
  for(let i=0;i<6;i++){const d=plusz(e,i),ny=nyitva(d),f=foglalt(d);h+='<div class="nap">';
    const vege=ny?ny[1]:NYIT;if(vege<ZAR)h+=`<div class="zar" style="height:${(ZAR-vege)*PX}px"></div>`;
    if(ny)for(let t=ny[0];t<ny[1];t+=30)if(!f.some(x=>t<x.t+x.p&&x.t<t+30))h+=`<button type="button" class="ures" data-zar="${iso(d)}|${t}" style="top:${(t-NYIT)*PX}px;height:${30*PX}px" aria-label="${napSzoveg(d)} ${ido(t)} lezárása"></button>`;
    for(const x of f){const st=`top:${(x.t-NYIT)*PX+1}px;height:${x.p*PX-3}px`;
      h+=x.blokk?`<button type="button" class="blokk" data-nyit="${x.id}" style="${st}" aria-label="${napSzoveg(d)} ${ido(x.t)} megnyitása"></button>`:`<div class="f ${x.minta?'':'uj'}" style="${st}"><b>${ido(x.t)} ${x.minta?'Foglalt':esc(x.nev)}</b>${esc(x.n)}${x.m?', '+esc(x.m.toLowerCase()):''}${x.tel?'<br>'+esc(x.tel):''}</div>`}
    h+='</div>'}
  $('.racs').innerHTML=h}
function nezet(n){$('#vendeg').hidden=n!=='vendeg';$('#judit').hidden=n!=='judit';$$('[data-nezet]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.nezet===n));
  if(n==='judit'){const u=olvas().filter(f=>!f.blokk).at(-1);A.het=A.het||hetfo(ma());if(u&&datum(u.d)>=ma())A.het=hetfo(datum(u.d));naptar();const el=$('.f.uj');if(el&&mobil.matches)$('.racs-kulso').scrollLeft=el.parentNode.offsetLeft-60}
  else rajz()}
const uj=()=>{form.hidden=false;$('.kesz').hidden=true;A.t=null;form.dataset.lepes=1;rajz()};

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const x=b.dataset;
  if(x.foglal){uj();nezet('vendeg');valaszt(x.foglal);form.dataset.lepes=2;$('#foglalas').scrollIntoView()}
  else if(x.minta){A.minta=A.minta===x.minta?null:x.minta;rezg();rajz()}
  else if('mintatorol'in x){A.minta=null;rajz()}
  else if(x.ho){A.ho=new Date(A.ho.getFullYear(),A.ho.getMonth()+ +x.ho,1);rajz()}
  else if(x.nap){A.nap=datum(x.nap);A.t=null;rezg();rajz();$(`[data-nap="${x.nap}"]`).focus({preventScroll:true})}
  else if(x.t){if(!A.srv){A.srv=SRV[2].k;$$('.srv input')[2].checked=true}A.t=+x.t;rezg();rajz();mobil.matches?lepes(3):form.nev.focus({preventScroll:true})}
  else if(b.matches('.vissza'))lepes(Math.max(1,form.dataset.lepes-1));
  else if(x.lemond){ment(olvas().filter(f=>f.id!==x.lemond));if(form.hidden)uj();rajz();kovetkezo()}
  else if(x.ics){const f=olvas().find(f=>f.id===x.ics);f&&ics(f)}
  else if('uj'in x)uj();
  else if(x.nezet||x.nezet2)nezet(x.nezet||x.nezet2);
  else if(x.het){A.het=plusz(A.het,7*x.het);naptar()}
  else if(x.zar){const[d,t]=x.zar.split('|');ment([...olvas(),{id:'b'+Date.now(),d,t:+t,p:30,blokk:1}]);naptar();kovetkezo()}
  else if(x.nyit){ment(olvas().filter(f=>f.id!==x.nyit));naptar();kovetkezo()}
});
$$('.srv input').forEach(i=>i.onchange=()=>{valaszt(i.value)});
$$('.srv label').forEach(l=>l.onclick=e=>{if(e.target.matches('input')&&mobil.matches)setTimeout(()=>lepes(2),160)});
form.onsubmit=e=>{e.preventDefault();
  const s=srv(),nev=form.nev.value.trim(),tel=form.tel.value.trim();
  const h=!s||!A.nap||A.t==null?'Előbb válassz szolgáltatást és időpontot.':!nev?'Írd be a neved.':tel.replace(/\D/g,'').length<8?'Írj be egy telefonszámot, ahol elérünk.':!szabad(A.nap,s.p).includes(A.t)?'Ez az időpont közben elkelt, válassz másikat.':'';
  $('.hiba').textContent=h;if(h){if(s&&A.t!=null)(!nev?form.nev:form.tel).focus();return}
  const f={id:'f'+Date.now(),d:iso(A.nap),t:A.t,p:s.p,n:s.n,m:A.minta,nev,tel,megj:form.megj.value.trim()};
  ment([...olvas(),f]);form.megj.value='';A.minta=null;A.t=null;rajz();kovetkezo();kesz(f)};
form.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.target.type==='radio'||!e.target.matches('.l3 input'))return;const l=$$('.l3 input'),i=l.indexOf(e.target);if(i<2){e.preventDefault();l[i+1].focus()}});
form.addEventListener('input',()=>{$('.hiba').textContent=''});
valaszt('epites');kovetkezo();
