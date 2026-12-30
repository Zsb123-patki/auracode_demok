const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rezeg=()=>navigator.vibrate&&navigator.vibrate(8);

// menü
const mg=$('.menugomb'),nav=$('.fej nav');
mg.onclick=()=>mg.setAttribute('aria-expanded',nav.classList.toggle('nyit'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('nyit')){mg.click();mg.focus()}});

// félbevágott ház
const haz=$('.haz'),szobak=$$('.szoba');
const nyugi=matchMedia('(prefers-reduced-motion:reduce)').matches;
const allit=(sz,uj)=>{sz.classList.toggle('uj',uj);sz.setAttribute('aria-pressed',uj)};
if(haz&&haz.dataset.mod==='nyito'){
  const felirat=$('#felirat'),alap=felirat.innerHTML;
  const kesz=()=>{haz.classList.add('kesz');szobak.forEach(s=>allit(s,true))};
  let ido=[];
  if(nyugi)kesz();
  else{
    const indul=()=>{szobak.forEach((s,i)=>ido.push(setTimeout(()=>allit(s,true),900+i*520)));ido.push(setTimeout(()=>haz.classList.add('kesz'),900+szobak.length*520+200))};
    Promise.all($$('img',haz).map(i=>i.decode().catch(()=>{}))).then(indul);
  }
  szobak.forEach(s=>s.onclick=()=>{
    if(!haz.classList.contains('kesz')){ido.forEach(clearTimeout);kesz();return}
    rezeg();const uj=!s.classList.contains('uj');allit(s,uj);
    felirat.innerHTML=szobak.every(x=>x.classList.contains('uj'))?alap:`<b>${s.dataset.nev}, ${uj?'felújítva':'felújítás előtt'}</b>${uj?s.dataset.uj:'Koppints rá újra, és elkészül.'}`;
  });
}

// képsáv és lépések lapozópöttyei
$$('[data-potty]').forEach(sav=>{
  const elemek=[...sav.children],p=$('#'+sav.dataset.potty),cim=$('#savcim');
  p.innerHTML=elemek.map(()=>'<i></i>').join('');let akt=0;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){akt=elemek.indexOf(e.target);[...p.children].forEach((d,i)=>d.classList.toggle('a',i===akt));if(cim&&sav.classList.contains('sav')){cim.textContent=e.target.dataset.nev;cim.href=e.target.href}}}),{root:sav,threshold:.6});
  elemek.forEach(e=>io.observe(e));
  if(sav.classList.contains('sav'))$$('.savlab button').forEach(b=>b.onclick=()=>{const c=elemek[(akt+ +b.dataset.l+elemek.length)%elemek.length];sav.scrollTo({left:c.offsetLeft-(sav.clientWidth-c.clientWidth)/2,behavior:nyugi?'auto':'smooth'})});
});

// előtte–utána csúszka
$$('.csuszka input').forEach(i=>i.oninput=()=>i.parentElement.style.setProperty('--x',i.value+'%'));

// témasín
const temak=$('.temak');
if(temak){
  const l=$$('a',temak),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)l.forEach(a=>{const be=a.hash==='#'+e.target.id;a.classList.toggle('a',be);if(be)temak.scrollTo({left:a.offsetLeft-(temak.clientWidth-a.clientWidth)/2,behavior:'smooth'})})}),{rootMargin:'-35% 0px -60% 0px'});
  l.forEach(a=>io.observe($(a.hash)));
}

// ajánlatkérő
const urlap=$('#urlap');
if(urlap){
  const pipak=$$('.valaszt input'),lista=$('#lista');
  const frissit=()=>{
    pipak.forEach(p=>{const s=$(`.szoba[data-id="${p.value}"]`);if(s)allit(s,p.checked)});
    const v=pipak.filter(p=>p.checked);
    haz.classList.toggle('kesz',v.length===pipak.length);
    lista.textContent=v.length===pipak.length?'Az egész ház.':v.length?v.map(p=>p.dataset.nev).join(', ')+'.':'Még nincs kiválasztva semmi.';
  };
  const kert=new URLSearchParams(location.search).get('h');
  if(kert)pipak.forEach(p=>p.checked=kert==='mind'||p.value===kert);
  szobak.forEach(s=>s.onclick=()=>{const p=pipak.find(x=>x.value===s.dataset.id);p.checked=!p.checked;rezeg();frissit()});
  pipak.forEach(p=>p.onchange=frissit);
  setTimeout(frissit,kert&&!nyugi?500:0);
  const szoveg=()=>{const f=new FormData(urlap),sor=(c,k)=>f.get(k)?`${c}: ${f.get(k)}\n`:'';
    return `Jó napot kívánok! Felújításhoz kérek ajánlatot.\n\nHelyiségek: ${lista.textContent}\n${sor('Hol','hol')}${sor('Leírás','uzenet')}${sor('Név','nev')}${sor('Telefon','tel')}`};
  urlap.onsubmit=e=>{e.preventDefault();location.href='mailto:szigetizsolt0303@gmail.com?subject='+encodeURIComponent('Ajánlatkérés felújításra')+'&body='+encodeURIComponent(szoveg())};
  $('#sms').onclick=()=>{if(!urlap.reportValidity())return;const ios=/iPhone|iPad|Mac/.test(navigator.userAgent);location.href='sms:+36203618708'+(ios?'&':'?')+'body='+encodeURIComponent(szoveg())};
  const mezok=$$('input:not([type=checkbox])',urlap);
  mezok.forEach((m,i)=>m.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();(mezok[i+1]||$('textarea',urlap)).focus()}}));
  $('.masol').onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText('szigetizsolt0303@gmail.com')}catch{ok=false}
    const t=$('.toast');t.textContent=ok?'E-mail-cím kimásolva':'Nem sikerült a másolás';t.classList.add('be');setTimeout(()=>t.classList.remove('be'),2000)};
}
