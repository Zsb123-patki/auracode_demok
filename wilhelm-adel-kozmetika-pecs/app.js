(function(){
  const root=document.documentElement;
  const buzz=()=>{if(navigator.vibrate)navigator.vibrate(8)};

  // mobil menü
  const mb=document.querySelector('.menu-btn');
  if(mb){mb.addEventListener('click',()=>{const dr=document.querySelector('.drawer');dr.style.top=document.querySelector('.head').getBoundingClientRect().bottom+'px';const o=root.classList.toggle('menu-open');mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';buzz()});
    document.querySelectorAll('.drawer a').forEach(a=>a.addEventListener('click',()=>{root.classList.remove('menu-open');document.body.style.overflow=''}));}

  // toast
  const toast=document.createElement('div');toast.className='toast';toast.setAttribute('role','status');document.body.appendChild(toast);
  let tt;window.waToast=m=>{toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),4200)};

  // hero: három fix keret áttűnéssel
  const hm=document.querySelector('.hero-main');
  if(hm){const ims=[...hm.querySelectorAll('img')];const n=hm.querySelector('.hm-n'),c=hm.querySelector('.hm-c');let k=0;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{ims[k].classList.remove('on');k=(k+1)%ims.length;ims[k].classList.add('on');n.textContent='0'+(k+1)+' / 0'+ims.length;c.textContent=ims[k].dataset.cap},3200)}

  // húzható kártyasáv pöttyökkel
  document.querySelectorAll('[data-swipe]').forEach(track=>{
    const cards=[...track.children];const dots=document.querySelector(track.dataset.swipe);if(!dots)return;
    dots.querySelectorAll('i').forEach(d=>d.remove());
    const ds=cards.map(()=>{const i=document.createElement('i');dots.insertBefore(i,dots.querySelector('.swipe-hint'));return i});
    ds[0]&&ds[0].classList.add('on');
    const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6){const k=cards.indexOf(e.target);ds.forEach((d,j)=>d.classList.toggle('on',j===k))}})},{root:track,threshold:[.6]});
    cards.forEach(c=>io.observe(c));
  });

  // kezelések: egyszerre egy nyitott + ragadós sín
  document.querySelectorAll('.acc').forEach(g=>{const accs=[...g.querySelectorAll('details')];
    accs.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)accs.forEach(o=>{if(o!==d)o.open=false})}))});
  const rail=document.querySelector('.rail');
  if(rail){
    const links=[...rail.querySelectorAll('a')];
    links.forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();const first=t.querySelector('details');if(first)first.open=true;t.scrollIntoView({behavior:'smooth'});history.replaceState(null,'',a.getAttribute('href'));buzz()}));
    const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>{const on=l.getAttribute('href')==='#'+e.target.id;l.classList.toggle('on',on);if(on)rail.scrollTo({left:l.offsetLeft-14,behavior:'smooth'})})}})},{rootMargin:'-45% 0px -50% 0px'});
    document.querySelectorAll('.cat').forEach(c=>io.observe(c));
    if(location.hash){const t=document.querySelector(location.hash);if(t){const d=t.matches('details')?t:t.querySelector('details');if(d)d.open=true}}
  }

  // időpontkérő: előtöltés + Enter a következő mezőre + demó küldés
  const form=document.querySelector('#foglalas');
  if(form){
    const q=new URLSearchParams(location.search).get('kezeles');
    const sel=form.querySelector('#kezeles');
    if(q&&sel){[...sel.options].forEach(o=>{if(o.value===q||o.text===q)sel.value=o.value})}
    const fields=[...form.querySelectorAll('input:not([type=radio]),select')];
    fields.forEach((f,i)=>f.addEventListener('keydown',e=>{if(e.key==='Enter'&&f.tagName!=='TEXTAREA'){e.preventDefault();const n=fields[i+1];n?n.focus():form.querySelector('textarea').focus()}}));
    form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;buzz();
      const n=form.querySelector('#nev').value.split(' ')[0];
      waToast('Köszönöm, '+n+'! Ez egy demó oldal: a végleges változatban a kérés közvetlenül Adélhoz érkezik, aki visszahív.');form.reset()});
  }
})();
