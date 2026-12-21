(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const buzz=()=>{if(navigator.vibrate)navigator.vibrate(8)};

/* menu */
const b=$('.burger');
if(b)b.addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');b.setAttribute('aria-expanded',o)});

/* toast */
const toast=(t)=>{let el=$('.toast');if(!el){el=document.createElement('div');el.className='toast';el.setAttribute('role','status');document.body.appendChild(el)}el.textContent=t;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2200)};

/* swatch strip dots (mobile) */
const chips=$('.chips'),dots=$$('.dots i');
if(chips&&dots.length&&'IntersectionObserver' in window){
  const items=$$('.chip',chips);
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6){const i=items.indexOf(e.target);dots.forEach((d,k)=>d.classList.toggle('on',k===i))}})},{root:chips,threshold:[.6]});
  items.forEach(i=>io.observe(i));
}

/* before / after */
$$('.ba').forEach(ba=>{
  let drag=false;
  const set=x=>{const r=ba.getBoundingClientRect();const p=Math.max(0,Math.min(100,(x-r.left)/r.width*100));ba.style.setProperty('--pos',p+'%')};
  ba.addEventListener('pointerdown',e=>{drag=true;ba.setPointerCapture(e.pointerId);set(e.clientX)});
  ba.addEventListener('pointermove',e=>{if(drag)set(e.clientX)});
  ['pointerup','pointercancel'].forEach(t=>ba.addEventListener(t,()=>drag=false));
  ba.addEventListener('keydown',e=>{const cur=parseFloat(getComputedStyle(ba).getPropertyValue('--pos'))||50;if(e.key==='ArrowLeft')ba.style.setProperty('--pos',Math.max(0,cur-5)+'%');if(e.key==='ArrowRight')ba.style.setProperty('--pos',Math.min(100,cur+5)+'%')});
  /* one-time demo move */
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();let t0=null;const run=t=>{if(drag)return;t0=t0??t;const k=(t-t0)/1600;if(k>=1){ba.style.setProperty('--pos','50%');return}ba.style.setProperty('--pos',(50+Math.sin(k*Math.PI*2)*22)+'%');requestAnimationFrame(run)};requestAnimationFrame(run)}},{threshold:.6});
    io.observe(ba);
  }
});

/* services rail */
const rail=$('.rail');
if(rail&&'IntersectionObserver' in window){
  const links=$$('a',rail);
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>{const on=l.getAttribute('href')==='#'+e.target.id;l.classList.toggle('on',on);if(on)l.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})})}})},{rootMargin:'-45% 0px -50% 0px'});
  $$('.svc').forEach(s=>io.observe(s));
  links.forEach(l=>l.addEventListener('click',buzz));
}

/* contact: SMS body, copy email */
const ios=/iP(hone|ad|od)/.test(navigator.userAgent);
$$('[data-sms]').forEach(a=>{const body=encodeURIComponent('Jó napot! Ajánlatot kérnék. Munka: ');a.href='sms:+36202363031'+(ios?'&':'?')+'body='+body});
$$('[data-copy]').forEach(btn=>btn.addEventListener('click',()=>{const v=btn.dataset.copy;buzz();(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('E-mail-cím kimásolva')).catch(()=>{location.href='mailto:'+v})}));

/* form: prefill + mailto */
const f=$('#ajanlat');
if(f){
  const q=new URLSearchParams(location.search).get('munka');
  if(q){const c=f.querySelector(`input[name="munka"][value="${q}"]`);if(c)c.checked=true}
  const fields=$$('input:not([type=checkbox]),select',f);
  fields.forEach((el,i)=>el.addEventListener('keydown',e=>{if(e.key==='Enter'&&fields[i+1]){e.preventDefault();fields[i+1].focus()}}));
  f.addEventListener('submit',e=>{
    e.preventDefault();buzz();
    const d=new FormData(f);
    const munka=d.getAll('munka').join(', ')||'nincs megadva';
    const body=`Név: ${d.get('nev')}\nTelefon: ${d.get('tel')}\nE-mail: ${d.get('email')}\nTelepülés: ${d.get('hely')}\nMunka: ${munka}\nMikorra: ${d.get('mikor')}\n\n${d.get('uzenet')}`;
    location.href='mailto:aranyszilard48@gmail.com?subject='+encodeURIComponent('Ajánlatkérés – '+munka)+'&body='+encodeURIComponent(body);
    toast('Megnyitjuk a levelezőjét…');
  });
}
})();
