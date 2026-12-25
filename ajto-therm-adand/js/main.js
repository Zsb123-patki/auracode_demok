const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const buzz=()=>navigator.vibrate&&navigator.vibrate(8);

// menü
const burger=$('.burger'),nav=$('.nav');
burger.addEventListener('click',()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open')));

// egy ablak, négy állapot
$$('.view__opts button').forEach((b,i)=>b.addEventListener('click',()=>{
  $$('.view__opts button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.view__pic img').forEach((im,k)=>im.classList.toggle('on',k===i));buzz();
}));

// húzható sávok lapozójele
$$('.duow').forEach(w=>{
  const rail=$('.duo',w),items=$$('.tile',rail),dots=$('.dots',w);
  items.forEach(()=>dots.append(document.createElement('i')));
  dots.firstChild.className='on';
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===items.indexOf(e.target)))}),{root:rail,threshold:.75});
  items.forEach(t=>io.observe(t));
});

// témasín: aktív szakasz
const chips=$$('.chips a');
if(chips.length){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;chips.forEach(c=>{const on=c.hash==='#'+e.target.id;c.classList.toggle('on',on);
    if(on){const u=c.closest('ul');u.scrollTo({left:c.offsetLeft-u.offsetLeft-24,behavior:'smooth'})}})}),{rootMargin:'-80px 0px -70% 0px'});
  chips.forEach(c=>{const t=$(c.hash);t&&io.observe(t)});
}

// profil-összehasonlító mobilon
$$('.seg button').forEach((b,i)=>b.addEventListener('click',()=>{$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('.cmp').dataset.c=i+1;buzz()}));

// képnéző
const box=$('.box');
if(box){
  const pics=$$('[data-full]'),im=$('img',box);let at=0;
  const show=i=>{at=(i+pics.length)%pics.length;im.src=pics[at].dataset.full;im.alt=$('img',pics[at]).alt};
  pics.forEach((p,i)=>p.addEventListener('click',()=>{show(i);box.showModal()}));
  $('.x',box).onclick=()=>box.close();$('.p',box).onclick=()=>show(at-1);$('.n',box).onclick=()=>show(at+1);
  box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)});
  let x0=0;box.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
  box.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(at+(d<0?1:-1))});
}

// ajánlatkérés
const form=$('form');
if(form){
  const toast=t=>{const o=$('.toast');o.textContent=t;o.classList.add('on');setTimeout(()=>o.classList.remove('on'),2600)};
  const want=new URLSearchParams(location.search).get('termek');
  if(want){const c=$(`input[value="${CSS.escape(want)}"]`,form);if(c)c.checked=true}
  const body=()=>{const d=new FormData(form),p=d.getAll('termek');
    return `Tisztelt Kádár Dénes!\n\nIngyenes felmérést és árajánlatot kérek${p.length?' a következőkre: '+p.join(', '):''}.\n\nNév: ${d.get('nev')}\nTelefon: ${d.get('tel')}\nTelepülés: ${d.get('varos')}${d.get('uzenet')?'\n\n'+d.get('uzenet'):''}`};
  form.addEventListener('submit',e=>{e.preventDefault();location.href='mailto:ajtotherm@ajtotherm.hu?subject='+encodeURIComponent('Ajánlatkérés – '+form.nev.value)+'&body='+encodeURIComponent(body());toast('Megnyitjuk a levelezőjét a kitöltött levéllel.')});
  $('#sms').addEventListener('click',()=>{if(!form.reportValidity())return;location.href='sms:+36703843681'+(/iP(hone|ad|od)/.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(body())});
  $('#copy').addEventListener('click',()=>navigator.clipboard.writeText('ajtotherm@ajtotherm.hu').then(()=>{toast('E-mail-cím a vágólapon.');buzz()},()=>toast('ajtotherm@ajtotherm.hu')));
  const f=$$('input:not([type=checkbox])',form);
  f.forEach((el,i)=>el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();(f[i+1]||form.uzenet).focus()}}));
}
