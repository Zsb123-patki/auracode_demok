// Menü
const nyit=document.querySelector('.nyit'),menu=document.querySelector('.menu');
nyit.onclick=()=>{const n=menu.classList.toggle('nyitva');nyit.setAttribute('aria-expanded',n);nyit.textContent=n?'Bezár':'Menü'};

// Testtérkép: a kijelölt területek "felmelegszenek", és átkerülnek az időpontkérőbe
const ZONA={
  nyak:{n:'Nyak',p:[[240,172,62]]},
  vall:{n:'Váll',p:[[118,250,72],[362,250,72]]},
  lapocka:{n:'Lapocka',p:[[186,322,72],[294,322,72]],g:[[240,322]]},
  derek:{n:'Derék',p:[[240,478,104]]},
  kar:{n:'Kar',p:[[55,480,84],[425,480,84]]},
  comb:{n:'Comb',p:[[166,730,112],[314,730,112]]},
  vadli:{n:'Vádli',p:[[134,975,88],[346,975,88]]},
  talp:{n:'Talp',p:[[118,1200,66],[362,1200,66]]}
};
const KULCS='profifitness-hol';
let hol;
try{hol=new Set(JSON.parse(sessionStorage.getItem(KULCS)||'[]').filter(z=>ZONA[z]))}catch{hol=new Set()}
const lista=()=>Object.keys(ZONA).filter(z=>hol.has(z));
const felsorol=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' és '+a.at(-1);
const nevek=()=>{const s=felsorol(lista().map(z=>ZONA[z].n.toLowerCase()));return s&&s[0].toUpperCase()+s.slice(1)};
const javaslat=()=>{
  const l=lista(),lab=l.filter(z=>['comb','vadli','talp'].includes(z)).length;
  if(l.length>3)return 'svedmasszazs';
  if(lab===l.length||lab>1)return 'sportmasszazs';
  return l.every(z=>['nyak','vall','lapocka'].includes(z))?'nyak-vall-hat':'svedmasszazs';
};
const MNEV={svedmasszazs:'svédmasszázs',sportmasszazs:'sportmasszázs','nyak-vall-hat':'nyak-, váll- és hátmasszázs'};

const test=document.querySelector('.test'),szavak=document.querySelector('.szavak');
if(test){
  for(const[z,{n,p,g}]of Object.entries(ZONA)){
    const h=document.createElement('div');h.className='ho';h.dataset.z=z;
    h.style.setProperty('--m',p.map(([x,y,r])=>`radial-gradient(circle ${r/4.8}cqw at ${x/4.8}% ${y/12.52}%,#000 25%,transparent)`).join(','));
    test.append(h);
    for(const[x,y]of g||p){
      const b=document.createElement('button');b.type='button';b.className='pont';b.dataset.z=z;b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.title=n;
      b.style.left=x/4.8+'%';b.style.top=y/12.52+'%';test.append(b);
    }
    const li=document.createElement('li');li.innerHTML=`<button type="button" data-z="${z}">${n}</button>`;szavak.append(li);
  }
  const rajzol=()=>{
    test.querySelectorAll('[data-z]').forEach(e=>e.classList.toggle('be',hol.has(e.dataset.z)));
    szavak.querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',hol.has(e.dataset.z)));
    const j=document.querySelector('#javaslat');
    if(j)j.textContent=hol.size?`${nevek()}. Kiindulásnak a ${MNEV[javaslat()]} illik hozzá, a pontos fogásokat a helyszínen beszéljük meg.`:'Koppints a testen vagy a szavakon. Többet is választhatsz.';
    const k=document.querySelector('#hol');
    if(k)k.textContent=nevek()||'Még nem jelöltél ki semmit. Nem kötelező.';
    const s=document.querySelector('.alsav .gomb.lang');
    if(s&&!document.querySelector('.urlap'))s.textContent=hol.size?`Időpont, ${hol.size} terület`:'Időpontot kérek';
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest('button[data-z]');if(!b)return;
    const z=b.dataset.z;hol.has(z)?hol.delete(z):hol.add(z);
    try{sessionStorage.setItem(KULCS,JSON.stringify([...hol]))}catch{}
    navigator.vibrate?.(8);rajzol();
  });
  rajzol();
}

// Húzható jegyek lapozópöttyei
const jegyek=document.querySelector('.jegyek'),pottyok=document.querySelectorAll('.pottyok i');
if(jegyek&&pottyok.length){
  const io=new IntersectionObserver(l=>l.forEach(e=>pottyok[[...jegyek.children].indexOf(e.target)].classList.toggle('itt',e.isIntersecting)),{root:jegyek,threshold:.7});
  [...jegyek.children].forEach(c=>io.observe(c));
}
// Témasín aktív eleme
const sin=document.querySelectorAll('.temasin a');
if(sin.length){
  const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting)sin.forEach(a=>a.classList.toggle('itt',a.hash==='#'+e.target.id))}),{rootMargin:'-35% 0px -60% 0px'});
  sin.forEach(a=>io.observe(document.querySelector(a.hash)));
}

// Időpontkérő: nincs szerver, kitöltött e-mailt vagy SMS-t nyit
const urlap=document.querySelector('.urlap');
if(urlap){
  const m=new URLSearchParams(location.search).get('m')||(hol.size?javaslat():'');
  const r=[...urlap.elements.masszazs].find(i=>i.dataset.id===m);if(r)r.checked=true;
  const szoveg=()=>{
    const f=new FormData(urlap),t=['Szia! Időpontot szeretnék kérni.',''];
    t.push('Masszázs: '+(f.get('masszazs')||'még nem tudom'));
    if(hol.size)t.push('Hol feszül: '+nevek().toLowerCase());
    if(f.getAll('nap').length)t.push('Napok: '+f.getAll('nap').join(', '));
    if(f.getAll('szak').length)t.push('Napszak: '+f.getAll('szak').join(', '));
    if(f.get('uzenet').trim())t.push('Megjegyzés: '+f.get('uzenet').trim());
    t.push('',f.get('nev').trim(),f.get('tel').trim());return t.join('\n');
  };
  const jo=()=>{
    const h=document.querySelector('.hiba'),{nev,tel}=urlap.elements;
    const rossz=!nev.value.trim()?[nev,'Írd be a neved.']:tel.value.replace(/\D/g,'').length<8?[tel,'Írj be egy telefonszámot, amin visszahívhatunk.']:0;
    [nev,tel].forEach(i=>i.removeAttribute('aria-invalid'));
    h.textContent=rossz?rossz[1]:'';
    if(rossz){rossz[0].setAttribute('aria-invalid','true');rossz[0].focus()}
    return !rossz;
  };
  urlap.onsubmit=e=>{e.preventDefault();if(jo())location.href='mailto:szino@f1gpl.hu?subject='+encodeURIComponent('Időpontkérés: '+urlap.elements.nev.value.trim())+'&body='+encodeURIComponent(szoveg())};
  document.querySelector('#sms').onclick=()=>{if(jo())location.href='sms:+36304576225'+(/iPhone|iPad|Mac/.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(szoveg())};
  const s=document.querySelector('.alsav .gomb.lang');
  s.textContent='Kérés küldése';s.onclick=e=>{e.preventDefault();urlap.requestSubmit()};
  urlap.elements.nev.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();urlap.elements.tel.focus()}};
}
