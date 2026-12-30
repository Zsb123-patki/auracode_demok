const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)],gy=document.documentElement;
const rezeg=()=>navigator.vibrate&&navigator.vibrate(8);
const or=$('.or');
if(or)new IntersectionObserver(([e])=>document.body.classList.toggle('kompakt',!e.isIntersecting)).observe(or);
const mg=$('.menugomb');
mg.onclick=()=>{const ny=gy.classList.toggle('nyitva');mg.setAttribute('aria-expanded',ny);mg.setAttribute('aria-label',ny?'Menü bezárása':'Menü megnyitása')};
addEventListener('keydown',e=>{if(e.key==='Escape'&&gy.classList.contains('nyitva')){mg.click();mg.focus()}});
$$('.fej nav a').forEach(a=>a.addEventListener('click',()=>gy.classList.remove('nyitva')));

// lapozójelzők a húzható kezelésekhez
const sav=$('.negyzetek');
if(sav){const p=$('.pottyok'),k=$$('.negyzet',sav);k.forEach(()=>p.append(document.createElement('i')));
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)[...p.children].forEach((d,i)=>d.classList.toggle('itt',k[i]===e.target))}),{root:sav,threshold:.6});k.forEach(x=>o.observe(x))}

let t;const toast=s=>{const d=$('.toast');d.textContent=s;d.classList.add('be');clearTimeout(t);t=setTimeout(()=>d.classList.remove('be'),2200)};
$$('[data-masol]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.masol);toast('E-mail-cím kimásolva')}catch{toast(b.dataset.masol)}rezeg()});

// időpontkérő
const u=$('#urlap');
if(u){
  const nev=['vas.','hétfő','kedd','szerda','csüt.','péntek','szomb.'],ho=['jan.','febr.','márc.','ápr.','máj.','jún.','júl.','aug.','szept.','okt.','nov.','dec.'],n=$('.napok');
  for(let i=1;i<=14;i++){const d=new Date();d.setDate(d.getDate()+i);const s=`${ho[d.getMonth()]} ${d.getDate()}.`;
    n.insertAdjacentHTML('beforeend',`<label><input type="checkbox" name="nap" value="${s} (${nev[d.getDay()]})"><span>${nev[d.getDay()]}<br>${s}</span></label>`)}
  const kert=new URLSearchParams(location.search).get('k');
  if(kert){const c=$$('[name=kez]').find(x=>x.id===kert);if(c)c.checked=true}
  const v=x=>$$(`[name=${x}]:checked`,u).map(e=>e.value);
  const szoveg=()=>{const k=v('kez'),d=v('nap'),s=v('szak'),nv=u.nev.value.trim(),tel=u.tel.value.trim(),m=u.megj.value.trim();
    return `Szia Anita! ${k.length?`Időpontot kérek erre: ${k.join(', ')}.`:'Időpontot szeretnék kérni.'}${d.length?` Jó nekem: ${d.join(', ')}.`:''}${s.length?` Napszak: ${s.join(', ')}.`:''}${m?` ${m}`:''}${nv?` ${nv}`:''}${tel?`, ${tel}`:''}`};
  const fr=()=>$('.uzenet').textContent=szoveg();
  u.addEventListener('input',()=>{fr();$('.hiba').textContent=''});u.addEventListener('change',rezeg);fr();
  const jo=()=>{const h=!v('kez').length?['Válassz legalább egy kezelést.',$('[name=kez]')]:!u.nev.value.trim()?['Írd be a neved.',u.nev]:u.tel.value.replace(/\D/g,'').length<9?['Írd be a telefonszámod, hogy Anita vissza tudjon hívni.',u.tel]:0;
    if(h){$('.hiba').textContent=h[0];h[1].focus()}return !h};
  $('#sms').onclick=()=>{if(jo())location.href=`sms:+36303060589${/iPhone|iPad|Macintosh/.test(navigator.userAgent)?'&':'?'}body=${encodeURIComponent(szoveg())}`};
  u.onsubmit=e=>{e.preventDefault();if(jo())location.href=`mailto:anitaesgabi@gmail.com?subject=${encodeURIComponent('Időpontkérés: '+v('kez').join(', '))}&body=${encodeURIComponent(szoveg())}`};
  u.nev.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();u.tel.focus()}};
}
