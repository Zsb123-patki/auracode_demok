(()=>{
const MAIL='janos.b1550@gmail.com';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
$$('.btn').forEach(b=>b.addEventListener('pointerdown',buzz,{passive:true}));

// toast
let t;const toast=m=>{let el=$('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el)}el.textContent=m;el.classList.add('on');clearTimeout(t);t=setTimeout(()=>el.classList.remove('on'),2200)};

// invite (email-only) forms -> mailto
$$('form.invite').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const v=f.email.value.trim();if(!v){f.email.focus();return}
 location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Ingyenes meghívó – Goldlife')}&body=${encodeURIComponent('Szia! Szeretném az ingyenes hozzáférést a Goldlife közösséghez.\nE-mail címem: '+v)}`;toast('Megnyílt a leveleződ, csak küldd el.')}));

// copy email
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);toast('E-mail cím másolva')}catch(e){toast(b.dataset.copy)}}));

// SMS link platform body separator
$$('a[data-sms]').forEach(a=>{const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);a.href=`sms:${a.dataset.sms}${ios?'&':'?'}body=${encodeURIComponent(a.dataset.body)}`});

// rail dots
$$('.rail').forEach(r=>{const dots=$(r.dataset.dots);if(!dots)return;const cards=$$('.pcard',r);dots.innerHTML=cards.map(()=>'<i></i>').join('');const ds=$$('i',dots);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6){const i=cards.indexOf(e.target);ds.forEach((d,j)=>d.classList.toggle('on',i===j))}}),{root:r,threshold:[.6]});cards.forEach(c=>io.observe(c));ds[0]&&ds[0].classList.add('on')});

// faq: one open
$$('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.faq details').forEach(o=>o!==d&&(o.open=false))}));

// product -> contact prefill
const sel=$('#erdekel');const q=new URLSearchParams(location.search).get('termek');
if(sel&&q){[...sel.options].forEach(o=>{if(o.value===q)o.selected=true})}

// contact form -> mailto ; Enter jumps to next field
const cf=$('#kapcsolat-form');
if(cf){const fields=$$('input,select',cf);fields.forEach((el,i)=>el.addEventListener('keydown',e=>{if(e.key==='Enter'&&fields[i+1]){e.preventDefault();fields[i+1].focus()}}));
 cf.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(cf);
 const body=`Név: ${d.get('nev')}\nE-mail: ${d.get('email')}\nTelefon: ${d.get('tel')||'-'}\nMi érdekel: ${d.get('erdekel')}\n\n${d.get('uzenet')||''}`;
 location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Goldlife – '+d.get('erdekel'))}&body=${encodeURIComponent(body)}`;toast('Megnyílt a leveleződ, csak küldd el.')})}

// strand field (memorable idea): gold strokes turn toward the pointer; on touch they sway slowly
$$('.field canvas').forEach(cv=>{const ctx=cv.getContext('2d');let W,H,dpr,pts=[],mx=-1e4,my=-1e4,run=false,raf;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  pts=[];const gap=W<720?26:30;for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap)pts.push({x:x+(Math.random()-.5)*6,y:y+(Math.random()-.5)*6,a:-.9,s:.6+Math.random()*.4});draw(0)};
 const draw=time=>{ctx.clearRect(0,0,W,H);const cx=W/2,cy=H/2;
  for(const p of pts){const dx=p.x-cx,dy=(p.y-cy)*1.6;const dc=Math.hypot(dx,dy)/Math.hypot(W/2,H*.8);if(dc<.42)continue;
   let target=-.95+Math.sin(time/2600+p.x/260+p.y/340)*.35;const ex=mx-p.x,ey=my-p.y,dm=Math.hypot(ex,ey);
   if(dm<240)target=Math.atan2(ey,ex)+Math.PI/2;p.a+=(target-p.a)*.08;
   const len=10*p.s+(dm<240?8*(1-dm/240):0);const al=Math.min(1,(dc-.42)*2.2)*(dm<240?.95:.5);
   ctx.strokeStyle=`rgba(${200+Math.round(40*p.s)},${165+Math.round(30*p.s)},${100},${al})`;ctx.lineWidth=1.3;
   ctx.beginPath();ctx.moveTo(p.x-Math.cos(p.a)*len,p.y-Math.sin(p.a)*len);ctx.lineTo(p.x+Math.cos(p.a)*len,p.y+Math.sin(p.a)*len);ctx.stroke()}};
 const loop=t=>{draw(t);if(run)raf=requestAnimationFrame(loop)};
 cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top},{passive:true});
 cv.parentElement.addEventListener('pointerleave',()=>{mx=my=-1e4},{passive:true});
 let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w0){w0=innerWidth;size()}});
 new IntersectionObserver(es=>{const v=es[0].isIntersecting&&!reduce;if(v&&!run){run=true;raf=requestAnimationFrame(loop)}else if(!v){run=false;cancelAnimationFrame(raf)}}).observe(cv);
 size()});
})();
