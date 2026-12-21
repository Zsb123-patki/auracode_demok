(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};

/* Mobile menu */
const bt=$('.burger'),mn=$('.mnav');
if(bt&&mn){bt.addEventListener('click',()=>{const o=mn.classList.toggle('open');bt.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''})}

/* Rails & panels: dots + arrows (IntersectionObserver, no scroll handlers) */
$$('[data-track]').forEach(box=>{
  const track=$('.rail,.panels,.coll-track',box),items=track.classList.contains('coll-track')?$$('.feat,.row',track):[...track.children],dots=$('.dots',box);
  const prev=$('[data-prev]',box),next=$('[data-next]',box);
  if(dots){dots.innerHTML=items.map(()=>'<i></i>').join('')}
  const vis=new Set();
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{const i=items.indexOf(e.target);e.isIntersecting?vis.add(i):vis.delete(i)});
    const first=Math.min(...vis);
    if(dots&&isFinite(first))$$('i',dots).forEach((d,i)=>d.classList.toggle('on',i===first));
    if(prev)prev.disabled=vis.has(0);
    if(next)next.disabled=vis.has(items.length-1);
  },{root:track,threshold:.6});
  items.forEach(it=>io.observe(it));
  const step=d=>{const w=items[0].getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||0);track.scrollBy({left:d*w,behavior:'smooth'})};
  prev&&prev.addEventListener('click',()=>step(-1));
  next&&next.addEventListener('click',()=>step(1));
});

/* Product list: one open at a time + chip rail */
const prods=$$('details.prod');
prods.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)prods.forEach(o=>{if(o!==d)o.open=false})}));
const chips=$$('.chip[data-go]');
chips.forEach(c=>c.addEventListener('click',()=>{
  const t=document.getElementById(c.dataset.go);if(!t)return;buzz();
  t.open=true;chips.forEach(x=>x.classList.toggle('on',x===c));
  setTimeout(()=>t.scrollIntoView({behavior:'smooth',block:'start'}),30);
}));
if(chips.length){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){chips.forEach(x=>x.classList.toggle('on',x.dataset.go===e.target.id))}}),{rootMargin:'-40% 0px -55% 0px'});
  prods.forEach(p=>io.observe(p));
}
const h=location.hash.slice(1);if(h&&document.getElementById(h)&&document.getElementById(h).tagName==='DETAILS'){document.getElementById(h).open=true}

/* Contact form: prefill + mailto fallback */
const f=$('form.f');
if(f){
  const q=new URLSearchParams(location.search).get('termek');
  if(q){const s=$('#erd',f);[...s.options].forEach(o=>{if(o.value===q)s.value=q});const m=$('#uzenet',f);if(!m.value)m.value='Érdeklődnék a következő iránt: '+q+'. ';}
  const fields=$$('input,select',f);
  fields.forEach((el,i)=>el.addEventListener('keydown',e=>{if(e.key==='Enter'&&el.tagName==='INPUT'){e.preventDefault();(fields[i+1]||$('#uzenet',f)).focus()}}));
  f.addEventListener('submit',e=>{
    e.preventDefault();if(!f.reportValidity())return;buzz();
    const v=n=>($('[name='+n+']',f)||{}).value||'';
    const body=`Név: ${v('nev')}\nE-mail: ${v('email')}\nTelefon: ${v('tel')}\nÉrdeklődés: ${v('erd')}\n\n${v('uzenet')}`;
    $('.ok',f).style.display='block';
    location.href='mailto:email@pelda.hu?subject='+encodeURIComponent('Érdeklődés: '+v('erd'))+'&body='+encodeURIComponent(body);
  });
}
})();
