const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rezeg=()=>navigator.vibrate&&navigator.vibrate(8);

// menü
const nyito=$('.nyito'),menu=$('.menu');
const allit=n=>{nyito.setAttribute('aria-expanded',n);nyito.setAttribute('aria-label',n?'Menü bezárása':'Menü megnyitása');menu.classList.toggle('nyitva',n)};
nyito.addEventListener('click',()=>allit(nyito.getAttribute('aria-expanded')!=='true'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('nyitva')){allit(false);nyito.focus()}});

// telefonon a nyitókép körbehúzható, a főnixmadárnál indul
const pan=$('.panorama');
if(pan)pan.scrollLeft=pan.scrollWidth*.492-pan.clientWidth/2;

// csempesáv lapozópöttyei
const sav=$('.csempek');
if(sav){
  const p=$('.pottyok'),el=$$('.csempe',sav);
  el.forEach(()=>p.append(document.createElement('i')));
  const io=new IntersectionObserver(es=>es.forEach(e=>p.children[el.indexOf(e.target)].classList.toggle('be',e.isIntersecting)),{root:sav,threshold:.7});
  el.forEach(e=>io.observe(e));
}

// biztosítások: aktív téma jelölése a sínen
const sin=$('.sin .keret');
if(sin){
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    $$('a',sin).forEach(a=>{
      const jo=a.hash==='#'+e.target.id;
      if(jo){a.setAttribute('aria-current','true');sin.scrollTo({left:a.offsetLeft-sin.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}
      else a.removeAttribute('aria-current');
    });
  }),{rootMargin:'-40% 0px -55% 0px'});
  $$('.sav').forEach(s=>io.observe(s));
}

// kárrendezés: mi történt?
const fulek=$$('[role=tab]');
const valaszt=(t,fokusz)=>{
  fulek.forEach(x=>{const be=x===t;x.setAttribute('aria-selected',be);x.tabIndex=be?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!be});
  if(fokusz)t.focus();
};
fulek.forEach((t,i)=>{
  t.addEventListener('click',()=>{valaszt(t);rezeg()});
  t.addEventListener('keydown',e=>{
    const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
    if(d){e.preventDefault();valaszt(fulek[(i+d+fulek.length)%fulek.length],true)}
  });
});

// előre megírt SMS
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
$$('[data-sms]').forEach(a=>a.href='sms:+36305389062'+(ios?'&':'?')+'body='+encodeURIComponent(a.dataset.sms));

// e-mail-cím másolása
const toast=$('.toast');let ido;
$$('.masol').forEach(b=>b.addEventListener('click',async()=>{
  let sz='Az e-mail-címet kimásoltuk';
  try{await navigator.clipboard.writeText('janosilona57@gmail.com')}catch{sz='janosilona57@gmail.com'}
  toast.textContent=sz;toast.classList.add('be');rezeg();
  clearTimeout(ido);ido=setTimeout(()=>toast.classList.remove('be'),2400);
}));

// űrlap: kész e-mailt nyit a látogató levelezőjében
const urlap=$('.urlap');
if(urlap){
  const t=new URLSearchParams(location.search).get('tema');
  const r=t&&$$('[name=tema]',urlap).find(x=>x.id==='t-'+t);
  if(r)r.checked=true;
  const mezok=$$('.mezo input',urlap);
  mezok.forEach((m,i)=>m.addEventListener('keydown',e=>{
    if(e.key==='Enter'){e.preventDefault();(mezok[i+1]||$('textarea',urlap)).focus()}
  }));
  urlap.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(urlap),sor=(c,v)=>v?c+': '+v+'\n':'';
    const test=sor('Téma',d.get('tema'))+sor('Név',d.get('nev'))+sor('Telefon',d.get('tel'))+sor('Jelenlegi biztosítás évfordulója',d.get('evfordulo'))+'\n'+(d.get('uzenet')||'');
    location.href='mailto:janosilona57@gmail.com?subject='+encodeURIComponent('Tanácsot kérek: '+(d.get('tema')||'biztosítás'))+'&body='+encodeURIComponent(test);
    $('.uzenet').textContent='Megnyitottuk a levelezőjét a kész üzenettel. Ott már csak a küldésre kell koppintania.';
    rezeg();
  });
}
