(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};

/* header border via sentinel (no scroll handler) */
const hd=$('.hd'),sen=$('#top-sentinel');
if(hd&&sen)new IntersectionObserver(([e])=>hd.classList.toggle('sc',!e.isIntersecting)).observe(sen);

/* mobile menu */
const mb=$('.menu-b');
if(mb)mb.addEventListener('click',()=>{const o=document.body.classList.toggle('open');mb.setAttribute('aria-expanded',o);buzz()});
$$('.mnav a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('open')));

/* strip progress via IntersectionObserver (root = strip) */
$$('[data-strip]').forEach(st=>{
  const bar=$('.prog i',st.parentElement),items=[...st.children],vis=new Set();
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>e.isIntersecting?vis.add(items.indexOf(e.target)):vis.delete(items.indexOf(e.target)));
    if(!vis.size||!bar)return;
    const a=Math.min(...vis),b=Math.max(...vis),n=items.length;
    bar.style.width=((b-a+1)/n*100)+'%';bar.style.transform='translateX('+(a/(b-a+1)*100)+'%)';
  },{root:st,threshold:.6});
  items.forEach(i=>io.observe(i));
});

/* services rail active item */
const rail=$('.rail');
if(rail){
  const links=$$('a',rail),map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.remove('on'));const l=map.get(e.target.id);if(l){l.classList.add('on');l.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}}}),{rootMargin:'-45% 0px -50% 0px'});
  map.forEach((_,id)=>{const s=document.getElementById(id);s&&io.observe(s)});
}

/* toast */
const toast=m=>{let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)};
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const v=b.dataset.copy;try{await navigator.clipboard.writeText(v);toast('E-mail-cím másolva: '+v)}catch(e){toast(v)}buzz()}));

/* sms link per platform */
$$('[data-sms]').forEach(a=>{const ios=/iP(hone|ad|od)/.test(navigator.userAgent);a.href='sms:+36705834922'+(ios?'&':'?')+'body='+encodeURIComponent(a.dataset.sms)});

/* contact form */
const f=$('#ajanlat');
if(f){
  const q=new URLSearchParams(location.search),tema=q.get('tema');
  if(tema){const s=$('#tema',f);[...s.options].forEach(o=>{if(o.value===tema)s.value=tema})}
  const out=$('.ral-out'),prev=$('.ral-prev'),hid=$('#szin');
  $$('.ral button').forEach(b=>b.addEventListener('click',()=>{
    $$('.ral button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');
    hid.value=b.dataset.n;out.textContent=b.dataset.n;prev.style.setProperty('--rc',b.style.getPropertyValue('--c'));buzz();
  }));
  /* Enter = next field */
  const fields=$$('input:not([type=hidden]),select',f);
  fields.forEach((el,i)=>el.addEventListener('keydown',e=>{if(e.key==='Enter'&&fields[i+1]){e.preventDefault();fields[i+1].focus()}}));
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const d=Object.fromEntries(new FormData(f));
    const body=`Név: ${d.nev}\nTelefon: ${d.tel}\nE-mail: ${d.email}\nTéma: ${d.tema}\nSzín: ${d.szin||'még nem tudom'}\nHelyszín: ${d.hely}\n\n${d.uzenet}`;
    location.href='mailto:tollbolvasba@gmail.com?subject='+encodeURIComponent('Ajánlatkérés – '+d.tema)+'&body='+encodeURIComponent(body);
    toast('Megnyílik a levelezője, a kitöltött ajánlatkéréssel.');
  });
}
})();
