const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const nyito=$('.nyito'),menu=$('.menu');
const valt=n=>{menu.classList.toggle('nyitva',n);nyito.setAttribute('aria-expanded',n);nyito.textContent=n?'Bezárás':'Menü'};
nyito.addEventListener('click',()=>valt(!menu.classList.contains('nyitva')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('nyitva')){valt(false);nyito.focus()}});

// húzható sávok lapozópöttyei
$$('[data-sav]').forEach(sav=>{
  const hely=sav.nextElementSibling,elemek=[...sav.children];
  const p=$('.potty',hely);p.innerHTML=elemek.map(()=>'<i></i>').join('');
  const io=new IntersectionObserver(l=>l.forEach(x=>p.children[elemek.indexOf(x.target)].classList.toggle('itt',x.isIntersecting)),{root:sav,threshold:.7});
  elemek.forEach(e=>io.observe(e));
});

const f=$('#kero');
if(f){
  const ho=['jan.','febr.','márc.','ápr.','máj.','jún.','júl.','aug.','szept.','okt.','nov.','dec.'],
        nap=['vasárnap','hétfő','kedd','szerda','csütörtök','péntek','szombat'],rov=['vas.','hétfő','kedd','szer.','csüt.','pént.','szo.'];
  const ma=new Date();
  $('.napok').innerHTML=Array.from({length:14},(_,i)=>{const d=new Date(ma.getFullYear(),ma.getMonth(),ma.getDate()+i+1);
    return `<label><input type="radio" name="nap" value="${ho[d.getMonth()]} ${d.getDate()}., ${nap[d.getDay()]}"><span>${rov[d.getDay()]}<small>${ho[d.getMonth()]} ${d.getDate()}.</small></span></label>`}).join('');
  const kert=new URLSearchParams(location.search).get('perc');
  if(['30','60','90'].includes(kert))$(`[name=perc][value="${kert}"]`).checked=true;
  const ert=n=>(new FormData(f).get(n)||'').trim();
  const szoveg=()=>`Jó napot! ${ert('perc')} perces svédmasszázst szeretnék${ert('nap')?`, ${ert('nap')}`:''}${ert('szak')?` (${ert('szak')})`:''}.`;
  const teljes=()=>[szoveg(),ert('megj'),[ert('nev'),ert('tel')].filter(Boolean).join(', ')].filter(Boolean).join('\n');
  const rajz=()=>{$('.level').textContent=szoveg();$$('.torol img').forEach(k=>k.hidden=k.dataset.perc!==ert('perc'))};
  f.addEventListener('input',()=>{rajz();$('.hiba').textContent=''});
  f.addEventListener('change',()=>navigator.vibrate?.(8));
  const jo=()=>{
    const h=!ert('nap')?['Válasszon egy napot.','[name=nap]']:!ert('nev')?['Írja be a nevét.','[name=nev]']:ert('tel').replace(/\D/g,'').length<8?['Írjon be egy telefonszámot, amin elérhető.','[name=tel]']:null;
    if(h){$('.hiba').textContent=h[0];$(h[1]).focus()}
    return !h};
  f.addEventListener('submit',e=>{e.preventDefault();if(!jo())return;
    location.href=`mailto:adeakferencne@gmail.com?subject=${encodeURIComponent('Időpontkérés: '+ert('perc')+' perc svédmasszázs')}&body=${encodeURIComponent(teljes())}`;
    $('.kesz').textContent='Megnyitottam a levelezőjét, ott még a Küldés gombra kell nyomnia.'});
  $('#sms').addEventListener('click',()=>{if(!jo())return;
    const ios=/iPad|iPhone|Macintosh/.test(navigator.userAgent);
    location.href=`sms:+36304416010${ios?'&':'?'}body=${encodeURIComponent(teljes())}`;
    $('.kesz').textContent='Megnyitottam az SMS-t, ott még el kell küldenie.'});
  $$('.mezok input').forEach((m,i,l)=>m.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();(l[i+1]||$('[name=megj]')).focus()}}));
  rajz();
}
