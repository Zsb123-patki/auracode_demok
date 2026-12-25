// Heti órarend: 1 = hétfő … 4 = csütörtök
const ORAREND=[[1,'17:45','19:15','box'],[1,'19:30','21:00','kravmaga'],[2,'16:30','17:30','gyermek'],[2,'17:45','19:15','thaibox'],[3,'17:45','19:15','box'],[3,'19:30','21:00','kravmaga'],[4,'16:30','17:30','gyermek'],[4,'17:45','19:15','thaibox']];
const NEV={box:'Box iskola',thaibox:'Thai box',kravmaga:'Krav Maga',gyermek:'Gyermek Muay Thai',szemelyi:'Személyi edzés'};
const NAP=['','hétfő','kedd','szerda','csütörtök'];
const perc=t=>t.slice(0,2)*60+ +t.slice(3);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

// Fejléc: a következő edzés, budapesti idő szerint
{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Budapest',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const ma=['','Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(p.weekday),most=ma*1440+perc(p.hour+':'+p.minute);
const [n,k,,s]=ORAREND.map(o=>[...o,(o[0]*1440+perc(o[1])-most+10080)%10080]).sort((a,b)=>a[4]-b[4])[0];
const mikor=n===ma&&perc(k)>most-ma*1440?'ma':n===ma%7+1?'holnap':NAP[n];
$('.next').innerHTML=`Következő edzés: <b>${NEV[s]}, ${mikor} ${k}</b>`}

// Mobilmenü
const hd=$('header'),bg=$('.burger');
const menu=o=>{hd.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>menu(!hd.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&hd.classList.contains('open')){menu(false);bg.focus()}});

// Edzések oldal: az aktív gomb jelölése
const jump=$$('.chips a');
if(jump.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;jump.forEach(a=>{const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);if(on){const c=a.parentNode;c.scrollTo({left:a.offsetLeft-c.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}})}),{rootMargin:'-45% 0px -50% 0px'});$$('.class').forEach(s=>io.observe(s))}

// Órarend szűrése
const fl=$$('.chips button');
fl.forEach(b=>b.onclick=()=>{fl.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$$('.slot').forEach(s=>s.classList.toggle('off',b.value!=='mind'&&s.dataset.k!==b.value));$$('.day').forEach(d=>d.classList.toggle('ures',!$('.slot:not(.off)',d)))});

// Jelentkezés: SMS vagy e-mail, kitöltött szöveggel
const f=$('.form');
if(f){const q=new URLSearchParams(location.search).get('edzes'),r=q&&$(`input[name=edzes][value="${CSS.escape(q)}"]`,f);if(r)r.checked=true;
const szoveg=()=>{const d=new FormData(f);return `Szia László! ${d.get('nev')} vagyok, szeretnék eljönni edzésre.\nEdzés: ${NEV[d.get('edzes')]||'még nem tudom'}\nTapasztalat: ${d.get('szint')}\nTelefon: ${d.get('tel')}`+(d.get('uzenet')?`\n${d.get('uzenet')}`:'')};
const jo=()=>{const rossz=['nev','tel'].find(n=>!f.elements[n].value.trim());$('.err').textContent=rossz?(rossz==='nev'?'Írd be a neved.':'Írd be a telefonszámod, hogy vissza tudjunk hívni.'):'';if(rossz)f.elements[rossz].focus();return !rossz};
f.onsubmit=e=>{e.preventDefault();if(jo())location.href='mailto:varju71@gmail.com?subject='+encodeURIComponent('Jelentkezés edzésre')+'&body='+encodeURIComponent(szoveg())};
$('#sms').onclick=()=>{if(!jo())return;navigator.vibrate?.(8);location.href='sms:+36209888629'+(/iPad|iPhone|Mac/.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(szoveg())};
$('#masol').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('varju71@gmail.com');b.textContent='Kimásolva'}catch{b.textContent='Nem sikerült, jelöld ki kézzel'}setTimeout(()=>b.textContent='E-mail-cím másolása',2500)}}
