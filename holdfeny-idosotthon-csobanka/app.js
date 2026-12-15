/* Holdfény Idősotthon – demó szkriptek. Nincs görgetéshez kötött animáció. */
(function(){
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const TEL='+36000000000';               // minta telefonszám
const EMAIL='info@pelda-holdfeny.hu';   // minta e-mail
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const smsHref=b=>'sms:'+TEL+(isIOS?'&':'?')+'body='+encodeURIComponent(b);
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const ft=n=>Math.round(n).toLocaleString('hu-HU').replace(/ /g,' ')+' Ft';
let tt;
function toast(m){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2200)}
window.HF={toast,smsHref,EMAIL,TEL,buzz,ft};

/* nagyobb betű (A+) */
const root=document.documentElement;
function syncA(){const on=root.classList.contains('nagybetu');$$('[data-abtn]').forEach(b=>{b.setAttribute('aria-pressed',on);b.title=on?'Normál betűméret':'Nagyobb betűméret'})}
$$('[data-abtn]').forEach(b=>b.addEventListener('click',()=>{root.classList.toggle('nagybetu');try{localStorage.setItem('hf-nagybetu',root.classList.contains('nagybetu')?'1':'0')}catch(e){}syncA();buzz();toast(root.classList.contains('nagybetu')?'Nagyobb betűk bekapcsolva':'Normál betűméret')}));
syncA();

/* mobil menü */
const sheet=$('#menu');
function menu(open){if(!sheet)return;sheet.classList.toggle('open',open);document.body.style.overflow=open?'hidden':'';$$('[data-menu-open]').forEach(b=>b.setAttribute('aria-expanded',open));if(open){const f=$('a,button',sheet);f&&f.focus()}}
$$('[data-menu-open]').forEach(b=>b.addEventListener('click',()=>{buzz();menu(true)}));
$$('[data-menu-close]').forEach(b=>b.addEventListener('click',()=>menu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* rezgés koppintásra */
document.addEventListener('click',e=>{if(e.target.closest('.btn,.chip,.bbar a,.bbar button,.filters button,.seg label'))buzz()});

/* SMS linkek, e-mail másolás */
$$('[data-sms]').forEach(a=>a.href=smsHref(a.dataset.sms||'Jó napot! Érdeklődnék a Holdfény Idősotthonról.'));
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const v=b.dataset.copy||EMAIL;try{await navigator.clipboard.writeText(v);toast('E-mail-cím másolva: '+v)}catch(e){toast(v)}}));

/* hover-effektek koppintásra is */
$$('.unit,.svc-side').forEach(el=>el.addEventListener('click',e=>{if(e.target.closest('a,button'))return;el.classList.toggle('tapped')}));

/* húzható sávok + pöttyök (IntersectionObserver) */
$$('[data-dots]').forEach(rail=>{
  const dots=document.getElementById(rail.dataset.dots);if(!dots)return;
  const items=[...rail.children];items.forEach((_,i)=>{const d=document.createElement('i');if(!i)d.className='on';dots.appendChild(d)});
  const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting&&en.intersectionRatio>.6){const i=items.indexOf(en.target);[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i))}})},{root:rail,threshold:[.6]});
  items.forEach(it=>io.observe(it));
});

/* lenyílók – egyszerre egy nyitva */
$$('.acc-list').forEach(list=>{
  $$('.acc-item>button',list).forEach(btn=>btn.addEventListener('click',()=>{
    const open=btn.getAttribute('aria-expanded')==='true';
    $$('.acc-item>button').forEach(b=>{b.setAttribute('aria-expanded','false');$('#'+b.getAttribute('aria-controls')).hidden=true});
    if(!open){btn.setAttribute('aria-expanded','true');$('#'+btn.getAttribute('aria-controls')).hidden=false}
  }));
});

/* ragadós témasín: aktív jelölés IntersectionObserverrel */
const tp=$('.topics');
if(tp){
  const links=$$('a[href^="#"]',tp);const map=new Map();
  links.forEach(a=>{const s=$(a.getAttribute('href'));if(s)map.set(s,a)});
  const setOn=a=>{links.forEach(l=>l.classList.toggle('on',l===a));const w=$('.wrap',tp);if(a&&w){const x=a.offsetLeft-w.clientWidth/2+a.clientWidth/2;w.scrollTo({left:x,behavior:'smooth'})}};
  const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting)setOn(map.get(en.target))})},{rootMargin:'-35% 0px -60% 0px'});
  map.forEach((_,s)=>io.observe(s));
}

/* Enter → következő mező */
$$('form [data-next]').forEach(inp=>inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const f=$('#'+inp.dataset.next);f&&f.focus()}}));
})();
