const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
// mobilmenü
const menu=$('.menu');
$('.menugomb').onclick=()=>menu.showModal();
$('.menu button').onclick=()=>menu.close();
// üzenet
const jelez=t=>{const j=$('.jelzes');j.textContent=t;j.classList.add('latszik');clearTimeout(jelez.i);jelez.i=setTimeout(()=>j.classList.remove('latszik'),2400)};
$$('[data-masol]').forEach(g=>g.onclick=async()=>{try{await navigator.clipboard.writeText(g.dataset.masol);navigator.vibrate?.(8);jelez('Az e-mail-cím a vágólapon van')}catch{location.href='mailto:'+g.dataset.masol}});
// a fal: léptetés gombbal, húzás egérrel
$$('.fal').forEach(f=>{
  const [bal,jobb]=$$('.lepteto button');
  const lep=i=>f.scrollBy({left:i*f.clientWidth*.7,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  bal.onclick=()=>lep(-1);jobb.onclick=()=>lep(1);
  let x=null,s=0,m=false;
  f.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;x=e.clientX;s=f.scrollLeft;m=false});
  addEventListener('pointermove',e=>{if(x===null)return;if(Math.abs(e.clientX-x)>5){m=true;f.classList.add('huz')}if(m)f.scrollLeft=s-(e.clientX-x)});
  addEventListener('pointerup',()=>{x=null;f.classList.remove('huz')});
  f.addEventListener('dragstart',e=>e.preventDefault());
  f.addEventListener('click',e=>{if(m){e.preventDefault();m=false}},true);
});
// vászonméret a szobában
const vaszon=$('.vaszon');
$$('[name=meret]').forEach(r=>r.onchange=()=>{const [w,h]=r.value.split('×').map(Number);vaszon.style.setProperty('--w',w);vaszon.style.setProperty('--h',h);vaszon.textContent=r.value+' cm'});
// űrlap: e-mail vagy SMS, kitöltött szöveggel
const u=$('form');
if(u){
  const kep=new URLSearchParams(location.search).get('kep');
  if(kep&&u.uzenet)u.uzenet.value='Ez a kép érdekel: '+kep.slice(0,60)+'. ';
  const szoveg=()=>['Tisztelt Urmai László!','',u.uzenet.value.trim(),...(u.meret?.value?['Méret: '+u.meret.value+' cm']:[]),'','Üdvözlettel: '+u.nev.value.trim(),...(u.elerheto.value.trim()?['Elérhetőségem: '+u.elerheto.value.trim()]:[])].join('\n');
  u.onsubmit=e=>{e.preventDefault();
    const sms=e.submitter?.value==='sms',t=encodeURIComponent(szoveg());
    location.href=sms?`sms:+36202174121${/iP(hone|ad|od)/.test(navigator.userAgent)?'&':'?'}body=${t}`:`mailto:urmaigrafika@gmail.com?subject=${encodeURIComponent(u.dataset.targy)}&body=${t}`;
    jelez(sms?'Megnyílik az üzenetküldő':'Megnyílik a levelezőprogram')};
}
