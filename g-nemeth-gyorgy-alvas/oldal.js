(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// mobil menü
const nyit=$('.nyit');
const allit=v=>{document.documentElement.classList.toggle('nyitva',v);nyit.setAttribute('aria-expanded',v);nyit.textContent=v?'Bezárás':'Menü'};
nyit.addEventListener('click',()=>allit(nyit.getAttribute('aria-expanded')!=='true'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nyit.getAttribute('aria-expanded')==='true'){allit(false);nyit.focus()}});
matchMedia('(min-width:901px)').addEventListener('change',()=>allit(false));
// legördülő menücsoportok
const cs=$$('.csop>button'),zar=k=>cs.forEach(b=>b!==k&&b.setAttribute('aria-expanded',false));
cs.forEach(b=>b.addEventListener('click',()=>{zar(b);b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')}));
addEventListener('click',e=>{if(!e.target.closest('.csop'))zar()});
addEventListener('keydown',e=>{if(e.key==='Escape')zar()});
// húzható sávok lapozópöttyei
$$('.sav').forEach(s=>{const p=s.nextElementSibling;if(!p||!p.classList.contains('pottyok'))return;
 const d=$$('i',p),k=[...s.children];
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const n=k.indexOf(e.target);d.forEach((x,i)=>x.classList.toggle('be',i===n))}}),{root:s,threshold:.75});
 k.forEach(x=>io.observe(x))});
// esti menetrend
const f=$('.beall');
if(f){const ki=(n,m)=>{const e=$(`[data-ido="${n}"]`);const t=x=>{x=((x%1440)+1440)%1440;return String(x/60|0).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};e.textContent=t(m)};
 const sz=()=>{const v=$('#kel').value;if(!v)return;const[a,b]=v.split(':').map(Number),kel=a*60+b,o=+$('[name=ora]:checked').value*60,l=kel-o;
  ki('etel',l-240);ki('cigi',l-60);ki('kepernyo',l-30);ki('villany',l);ki('ebred',kel)};
 f.addEventListener('input',sz);f.addEventListener('submit',e=>e.preventDefault());sz()}
// írások szűrése
$$('.szurok button').forEach(b=>b.addEventListener('click',()=>{$$('.szurok button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 $$('[data-tema]').forEach(l=>l.hidden=b.value!==''&&l.dataset.tema!==b.value)}));
// kapcsolat
const toast=t=>{const e=$('.toast');e.textContent=t;e.classList.add('be');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('be'),2400)};
const m=$('.masol');if(m)m.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('gngy@gngy.eu');toast('E-mail-cím kimásolva');navigator.vibrate&&navigator.vibrate(8)}catch{toast('gngy@gngy.eu')}});
const u=$('.kapcs form');
if(u){const t=new URLSearchParams(location.search).get('tema'),r=t&&$$('[name=tema]').find(x=>x.dataset.k===t);if(r)r.checked=true;
 u.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(u);
  location.href='mailto:gngy@gngy.eu?subject='+encodeURIComponent(d.get('tema')+' – '+d.get('nev'))+'&body='+encodeURIComponent(d.get('uzenet')+'\n\n'+d.get('nev')+'\n'+d.get('email')+(d.get('tel')?'\n'+d.get('tel'):''));
  toast('Megnyitjuk a levelezőjét')})}
})();
