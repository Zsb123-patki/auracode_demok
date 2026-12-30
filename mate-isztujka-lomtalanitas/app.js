(()=>{
const TEL='+36204963998',MAIL='www.imate.80@gmail.com',KEY='isztujka-lista';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let list=[];try{list=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
if(!Array.isArray(list))list=[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(list))}catch(e){}};
const say=$('[data-say]'),say0=say&&say.textContent;
function draw(){
  const n=list.length;
  document.body.classList.toggle('has',n>0&&!$('form'));
  $$('[data-add]').forEach(b=>{const on=list.includes(b.dataset.add);b.setAttribute('aria-pressed',on);
    b.setAttribute('aria-label',b.dataset.add+(on?': levétel a listáról':': felírás a listára'));
    const it=b.closest('.it');if(it)it.classList.toggle('gone',on)});
  $$('[data-n]').forEach(e=>e.textContent=n?`Listám (${n})`:'Ajánlatot kérek');
  $$('[data-dock]').forEach(e=>e.textContent=n+' tétel a listán');
  if(say)say.textContent=n?`${n} tétel a listán. Ami még megy, arra is koppints.`:say0;
  const p=$('.pick');
  if(p){p.replaceChildren(...list.map(x=>{const li=document.createElement('li'),b=document.createElement('button');li.append(x,b);b.type='button';b.setAttribute('aria-label',x+' törlése');b.onclick=()=>toggle(x);return li}));
    p.hidden=!n;$('#ures').hidden=n>0}
}
function toggle(x){list=list.includes(x)?list.filter(y=>y!==x):[...list,x];save();draw();if(navigator.vibrate)navigator.vibrate(8)}
$$('[data-add]').forEach(b=>b.addEventListener('click',()=>toggle(b.dataset.add)));
draw();addEventListener('pageshow',e=>{if(e.persisted){try{list=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}draw()}});

const bg=$('.burger');
bg.onclick=()=>{const o=document.body.classList.toggle('open');bg.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''};

$$('[data-strip]').forEach(s=>{const k=[...s.children],bar=$('#'+s.dataset.strip+' i'),v=new Set;
  const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?v.add(e.target):v.delete(e.target));
    const last=Math.max(0,...[...v].map(x=>k.indexOf(x)));bar.style.transform=`scaleX(${(last+1)/k.length})`},{root:s,threshold:.6});
  k.forEach(x=>io.observe(x))});

$$('.ba input').forEach(i=>i.addEventListener('input',()=>i.parentNode.style.setProperty('--p',i.value+'%')));

const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const sms=t=>`sms:${TEL}${ios?'&':'?'}body=${encodeURIComponent(t)}`;
$$('[data-sms]').forEach(a=>a.href=sms(a.dataset.sms));

const f=$('form');
if(f){
  if(new URLSearchParams(location.search).get('mit')==='pince'){f.elements.megj.value='Pinceürítés';f.elements.hol.value='Pince'}
  const text=()=>{const d=new FormData(f),g=k=>(d.get(k)||'').trim(),o=['Szia Máté! Elszállítást szeretnék kérni.'];
    if(list.length)o.push('Mit: '+list.join(', '));
    [['megj','Megjegyzés'],['hely','Település'],['hol','Honnan'],['auto','Megállás'],['nev','Név'],['tel','Telefon']].forEach(([k,l])=>g(k)&&o.push(l+': '+g(k)));
    return o.join('\n')};
  const ok=()=>{const t=f.elements.megj;t.setCustomValidity(list.length||t.value.trim()?'':'Írd le pár szóban, mit kell elvinni.');return f.reportValidity()};
  f.elements.megj.addEventListener('input',e=>e.target.setCustomValidity(''));
  f.addEventListener('submit',e=>{e.preventDefault();if(ok())location.href=sms(text())});
  $('#mail').onclick=()=>{if(ok())location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Elszállítás: ajánlatkérés')}&body=${encodeURIComponent(text())}`};
  const fs=$$('input',f);fs.forEach((x,i)=>x.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const a=$$('input,select,textarea',f);const nx=a[a.indexOf(x)+1];nx&&nx.focus()}}));
}
})();
