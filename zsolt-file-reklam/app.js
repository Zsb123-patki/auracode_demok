(()=>{
const EMAIL='zsoltf1919@gmail.com', PHONE='+36204068171';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};

/* menü */
const mb=$('.menu-btn');
if(mb){mb.addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');mb.setAttribute('aria-expanded',o);buzz()});
  $$('.drawer a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));}

/* toast */
const toast=(t)=>{let el=$('.toast');if(!el){el=document.createElement('div');el.className='toast';el.setAttribute('role','status');document.body.appendChild(el)}
  el.textContent=t;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2200)};

/* e-mail másolás */
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{buzz();
  try{await navigator.clipboard.writeText(EMAIL);toast('E-mail-cím kimásolva: '+EMAIL)}
  catch(e){location.href='mailto:'+EMAIL}}));

/* SMS előre kitöltve (iOS: &body=, máshol ?body=) */
const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
$$('[data-sms]').forEach(a=>{const body=encodeURIComponent(a.dataset.sms||'Szia Zsolt! Reklám ügyében keresnélek.');
  a.href='sms:'+PHONE+(ios?'&':'?')+'body='+body});
$$('a[href^="tel:"],[data-sms]').forEach(a=>a.addEventListener('click',buzz));

/* hero: időzített váltás (nem görgetéshez kötött) */
const words=$$('.swap span'), covers=$$('.cover img'), cap=$('.cover figcaption');
if(words.length&&covers.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  let i=0;setInterval(()=>{words[i].classList.remove('on');covers[i].classList.remove('on');
    i=(i+1)%words.length;words[i].classList.add('on');covers[i].classList.add('on');
    if(cap)cap.textContent=covers[i].dataset.cap||''},3600);
}

/* húzható kártyasáv pöttyökkel */
$$('[data-strip]').forEach(strip=>{const items=$$(':scope>*',strip), dots=$$('i',$(strip.dataset.strip));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6){const k=items.indexOf(e.target);dots.forEach((d,j)=>d.classList.toggle('on',j===k))}}),{root:strip,threshold:[.6]});
  items.forEach(it=>io.observe(it));
});
/* koppintásra a hover-effekt is működjön */
$$('.area').forEach(a=>a.addEventListener('touchstart',()=>{$$('.area.tap').forEach(x=>x.classList.remove('tap'));a.classList.add('tap')},{passive:true}));

/* szolgáltatások: egyszerre egy nyitva + témasín */
const svcs=$$('.svc');
const openSvc=(s,scroll)=>{svcs.forEach(x=>{const on=x===s;x.classList.toggle('open',on);$('.svc-btn',x).setAttribute('aria-expanded',on)});
  if(scroll&&s)setTimeout(()=>s.scrollIntoView({behavior:'smooth',block:'start'}),60)};
svcs.forEach(s=>$('.svc-btn',s).addEventListener('click',()=>{buzz();if(s.classList.contains('open')){s.classList.remove('open');$('.svc-btn',s).setAttribute('aria-expanded','false')}else openSvc(s,false)}));
const rail=$('.rail');
if(rail){
  $$('a',rail).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();buzz();const s=$(a.getAttribute('href'));openSvc(s,true)}));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id='#'+e.target.id;
    $$('a',rail).forEach(a=>{const on=a.getAttribute('href')===id;a.classList.toggle('on',on);if(on&&getComputedStyle(rail).flexDirection==='row')rail.scrollTo({left:a.offsetLeft-20,behavior:'smooth'})})}}),{rootMargin:'-30% 0px -60% 0px'});
  svcs.forEach(s=>io.observe(s));
  if(location.hash&&$(location.hash)&&$(location.hash).classList.contains('svc'))openSvc($(location.hash),true);
}

/* űrlap: előtöltés ?t=, Enter -> következő mező, mailto */
const form=$('#ajanlat');
if(form){
  const p=new URLSearchParams(location.search), t=p.get('t');
  if(t){const sel=form.elements.szolgaltatas;[...sel.options].forEach(o=>{if(o.value===t)sel.value=t});
    const msg=form.elements.uzenet;if(!msg.value)msg.value='Érdekelne: '+sel.options[sel.selectedIndex].text+'. ';}
  const fields=$$('input,select',form);
  fields.forEach((f,i)=>f.addEventListener('keydown',e=>{if(e.key==='Enter'&&f.tagName==='INPUT'){e.preventDefault();(fields[i+1]||form.elements.uzenet).focus()}}));
  form.addEventListener('submit',e=>{e.preventDefault();buzz();
    const f=form.elements, v=n=>(f[n].value||'').trim();
    if(!v('nev')||(!v('email')&&!v('telefon'))){toast('Kérem, adja meg a nevét és egy elérhetőséget.');return}
    const subj=`Ajánlatkérés – ${f.szolgaltatas.options[f.szolgaltatas.selectedIndex].text}${v('ceg')?' – '+v('ceg'):''}`;
    const body=[`Név: ${v('nev')}`,`Vállalkozás: ${v('ceg')||'-'}`,`Terület: ${f.terulet.value}`,`Szolgáltatás: ${f.szolgaltatas.options[f.szolgaltatas.selectedIndex].text}`,`Havi keret: ${f.keret.value}`,`Telefon: ${v('telefon')||'-'}`,`E-mail: ${v('email')||'-'}`,'',v('uzenet')].join('\n');
    location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    toast('Megnyílik a levelezője – csak küldje el.');
  });
}
})();
