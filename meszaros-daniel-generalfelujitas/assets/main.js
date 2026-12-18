(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const vib=()=>navigator.vibrate&&navigator.vibrate(8);
const toast=msg=>{const t=$('#toast');if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200)};

/* mobil menü */
const mnav=$('#mnav');
if(mnav){const open=o=>{mnav.classList.toggle('open',o);document.body.style.overflow=o?'hidden':'';$('#menu-btn').setAttribute('aria-expanded',o)};
  $('#menu-btn').addEventListener('click',()=>{vib();open(true)});$('#menu-close').addEventListener('click',()=>open(false));
  addEventListener('keydown',e=>{if(e.key==='Escape')open(false)})}

/* hero: ÚJRA – gyors, lézervonalas képváltás */
const words=$$('.word'),pics=$$('.pics img'),cnt=$('#cnt'),segs=$$('#segs span'),laser=$('#laser'),tag=$('#tag');
if(words.length){let cur=-1,timer;const DUR=2800,TAGS=['Előtte','Bontás, gépészet','Felületek','Utána'];
  document.documentElement.style.setProperty('--dur',DUR+'ms');
  const show=i=>{if(i===cur)return;pics.forEach(p=>p.classList.remove('prev'));if(cur>=0)pics[cur].classList.add('prev');cur=i;
    words.forEach((w,k)=>{w.classList.toggle('on',k===i);w.setAttribute('aria-selected',k===i)});
    pics.forEach((p,k)=>p.classList.toggle('on',k===i));
    segs.forEach((s,k)=>{s.classList.toggle('done',k<i);s.classList.remove('cur')});void segs[i].offsetWidth;segs[i].classList.add('cur');
    cnt.textContent='0'+(i+1);tag.textContent=TAGS[i];
    laser.classList.remove('go');void laser.offsetWidth;laser.classList.add('go')};
  const loop=()=>{clearInterval(timer);timer=setInterval(()=>show((cur+1)%words.length),DUR)};
  words.forEach((w,i)=>w.addEventListener('click',()=>{vib();show(i);loop()}));
  segs.forEach((s,i)=>s.addEventListener('click',()=>{vib();show(i);loop()}));
  show(0);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)loop();}

/* főoldali sáv */
const track=$('#track');
if(track){const slides=[...track.children],dots=$$('#dots i');
  const step=()=>slides[1].offsetLeft-slides[0].offsetLeft;
  $('#prev').onclick=()=>track.scrollBy({left:-step(),behavior:'smooth'});
  $('#next').onclick=()=>track.scrollBy({left:step(),behavior:'smooth'});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=slides.indexOf(e.target);dots.forEach((d,k)=>d.classList.toggle('on',k===i))}}),{root:track,threshold:.6});
  slides.forEach(s=>io.observe(s));
  $$('.focus a[data-slide]').forEach(a=>a.addEventListener('click',e=>{const t=document.getElementById(a.dataset.slide);if(!t)return;e.preventDefault();$('#teruletek').scrollIntoView({behavior:'smooth'});track.scrollTo({left:t.offsetLeft-slides[0].offsetLeft,behavior:'smooth'})}));}

/* felújítások: ragadós sín */
const rail=$('#rail');
if(rail){const links=[...rail.querySelectorAll('a')],secs=links.map(a=>document.querySelector(a.getAttribute('href')));
  const mark=i=>{links.forEach((a,k)=>a.classList.toggle('on',k===i));const a=links[i];rail.scrollTo({left:a.offsetLeft-rail.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)mark(secs.indexOf(e.target))}),{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(s=>s&&io.observe(s));
  links.forEach(a=>a.addEventListener('click',vib));}

/* kapcsolat */
const form=$('#form');
if(form){const chips=$$('#chips button');
  const want=new URLSearchParams(location.search).get('t');
  chips.forEach(c=>{if(want&&c.dataset.t===want)c.setAttribute('aria-pressed','true');c.addEventListener('click',()=>{vib();c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')==='true'?'false':'true')})});
  const fields=[...form.querySelectorAll('input')];
  fields.forEach((f,i)=>f.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();(fields[i+1]||$('#uzenet')).focus()}}));
  form.addEventListener('submit',e=>{e.preventDefault();
    const v=id=>document.getElementById(id).value.trim();
    if(!v('nev')||!v('tel')){toast('Kérjük, adja meg a nevét és a telefonszámát.');(v('nev')?$('#tel'):$('#nev')).focus();return}
    const what=chips.filter(c=>c.getAttribute('aria-pressed')==='true').map(c=>c.textContent).join(', ')||'nincs megadva';
    const body=`Név: ${v('nev')}\nTelefon: ${v('tel')}\nTelepülés: ${v('hely')}\nAlapterület: ${v('meret')} m²\nFelújítás: ${what}\n\n${v('uzenet')}`;
    location.href='mailto:baloghpatti2001@gmail.com?subject='+encodeURIComponent('Felmérést kérek – '+what)+'&body='+encodeURIComponent(body)});}
const sms=$('#sms');
if(sms){const ios=/iP(hone|ad|od)/.test(navigator.userAgent);sms.href='sms:+36701729355'+(ios?'&':'?')+'body='+encodeURIComponent('Jó napot! Generálfelújítás ügyében érdeklődöm, kérnék egy felmérést.')}
const copy=$('#copy');
if(copy)copy.addEventListener('click',async()=>{vib();try{await navigator.clipboard.writeText('baloghpatti2001@gmail.com');toast('E-mail-cím a vágólapon')}catch(_){toast('baloghpatti2001@gmail.com')}});

/* előtűnés: egyszer, IntersectionObserverrel; a hero kimarad */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const R=document.documentElement;R.classList.add('rv-on');
  const add=(sel,cls,stagger)=>document.querySelectorAll(sel).forEach(el=>{if(el.closest('.hero'))return;el.classList.add(cls);if(stagger){const sib=[...el.parentElement.children].filter(c=>c.matches(sel));el.style.setProperty('--d',Math.min(sib.indexOf(el),5)*90+'ms')}});
  add('.ph-body h1,.ph-body p,.statement h1,.statement .under>div:first-child,.areas-head h2,.trades-head h2,.process .trades-head h2,.cta-band h2,.cta-band .btn,.area-txt h2,.area-txt p,.area-txt .facts,.about .txt','rv',false);
  add('.row,.step','rv',true);
  add('.statement .detail,.area-img img,.about img','rv-img',false);
  const map=new Map();
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){(map.get(e.target)||[]).forEach(x=>x.classList.add('in'));io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.05});
  document.querySelectorAll('.rv,.rv-img').forEach(el=>{const t=el.classList.contains('rv-img')?el.parentElement:el;if(!map.has(t))map.set(t,[]);map.get(t).push(el);io.observe(t)});
  document.querySelectorAll('.rv-img[loading=lazy]').forEach(i=>i.loading='eager');
}
})();
