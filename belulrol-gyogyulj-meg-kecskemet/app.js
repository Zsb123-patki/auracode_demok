(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PHONE='+36300000000',MAIL='info@pelda.hu';
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const smsHref=b=>'sms:'+PHONE+(isIOS?'&':'?')+'body='+encodeURIComponent(b);
const toast=t=>{const e=$('#toast');if(!e)return;e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2400)};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header line + menu */
const hdr=$('#hdr'),top=$('.hero')||$('.phead');
if(top)new IntersectionObserver(([e])=>hdr.classList.toggle('lined',!e.isIntersecting)).observe(top);else hdr.classList.add('lined');
const bur=$('#burger'),mn=$('#mnav');
bur.addEventListener('click',()=>{const o=mn.classList.toggle('open');bur.setAttribute('aria-expanded',o);buzz()});
document.addEventListener('click',e=>{if(mn.classList.contains('open')&&!e.target.closest('#mnav,#burger')){mn.classList.remove('open');bur.setAttribute('aria-expanded','false')}});

/* hero stage: 3 fix keret, áttűnéssel (középső kiemelt) */
const stage=$('#stage');
if(stage){
  const data=$$('#stage .slide').map(s=>{const im=s.querySelector('img');return{src:im.getAttribute('src'),alt:im.alt,cap:s.getAttribute('aria-label'),rp:im.getAttribute('referrerpolicy')}});
  const N=data.length,sd=$('#sdots');let cur=0,timer=null;
  stage.textContent='';
  const frames=['side','main','side'].map((k,fi)=>{
    const b=document.createElement('button');b.type='button';b.className='frame '+k;
    data.forEach((d,i)=>{const im=document.createElement('img');im.src=d.src;im.alt=fi===1?d.alt:'';im.width=900;im.height=1200;if(d.rp)im.referrerPolicy=d.rp;b.appendChild(im)});
    if(fi===1){const c=document.createElement('span');c.className='cap';c.innerHTML='<i></i><em></em>';b.appendChild(c)}
    b.addEventListener('click',()=>{if(fi!==1){go(cur+(fi===0?-1:1),true);buzz()}});
    stage.appendChild(b);return b});
  data.forEach((d,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-label',d.cap);b.addEventListener('click',()=>{go(i,true);buzz()});sd.appendChild(b)});
  const show=()=>{
    [cur-1,cur,cur+1].forEach((k,fi)=>{const idx=(k+N)%N;[...frames[fi].querySelectorAll('img')].forEach((im,i)=>im.classList.toggle('on',i===idx));frames[fi].setAttribute('aria-label',fi===1?data[idx].cap:(fi===0?'Előző kép: ':'Következő kép: ')+data[idx].cap)});
    const cp=frames[1].querySelector('.cap'),ce=cp.querySelector('em'),c=cur;if(!ce.textContent){ce.textContent=data[c].cap}else{cp.style.opacity=0;clearTimeout(cp._t);cp._t=setTimeout(()=>{ce.textContent=data[c].cap;cp.style.opacity=1},420)}
    [...sd.children].forEach((b,i)=>b.setAttribute('aria-selected',i===cur));
  };
  const restart=()=>{clearInterval(timer);if(!reduce)timer=setInterval(()=>go(cur+1),2000)};
  const go=(i,manual)=>{cur=(i+N)%N;show();if(manual)restart()};
  show();restart();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(timer);else restart()});
}

/* mask cards */
$$('.mask').forEach(m=>m.addEventListener('click',()=>{m.setAttribute('aria-pressed',m.getAttribute('aria-pressed')!=='true');buzz()}));

/* swipe dots */
$$('.swipe-ui').forEach(ui=>{
  const rail=document.getElementById(ui.dataset.for);if(!rail)return;
  const items=[...rail.children],pd=ui.querySelector('.pdots');
  items.forEach(()=>pd.appendChild(document.createElement('i')));
  const dots=[...pd.children];dots[0].classList.add('on');
  const o=new IntersectionObserver(es=>{es.forEach(e=>{if(e.intersectionRatio>.6){const k=items.indexOf(e.target);dots.forEach((d,j)=>d.classList.toggle('on',j===k))}})},{root:rail,threshold:[.6]});
  items.forEach(it=>o.observe(it));
});

/* stress map */
const svg=$('#map');
if(svg){
  const chips=$$('#areas .chip'),lvl=$('#lvl'),lvlOut=$('#lvlOut'),sum=$('#mapSum');
  const NS='http://www.w3.org/2000/svg';
  const el=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
  const sel=()=>chips.filter(c=>c.getAttribute('aria-pressed')==='true');
  const paint=()=>{const v=lvl.value;lvl.style.setProperty('--p',((v-1)/9*100)+'%')};
  const draw=()=>{
    const s=sel(),v=+lvl.value;lvlOut.textContent=v;paint();
    svg.textContent='';
    const cx=200,cy=200,R=146;
    svg.appendChild(el('circle',{cx,cy,r:R,fill:'none',stroke:'#C9D9CF','stroke-width':1}));
    const pts=s.map((c,i)=>{const a=-Math.PI/2+i*2*Math.PI/s.length;return{x:cx+R*Math.cos(a),y:cy+R*Math.sin(a),c,i}});
    pts.forEach(p=>svg.appendChild(el('line',{x1:cx,y1:cy,x2:p.x,y2:p.y,stroke:'#123F40','stroke-opacity':.18+v*.04,'stroke-width':.8+v*.12})));
    const core=44+v*1.4;
    svg.appendChild(el('circle',{cx,cy,r:core,fill:'#123F40'}));
    const t1=el('text',{x:cx,y:cy-3,'text-anchor':'middle','font-size':14,'font-weight':500,fill:'#FBF7F1'});t1.textContent='Belső';
    const t2=el('text',{x:cx,y:cy+14,'text-anchor':'middle','font-size':14,'font-weight':500,fill:'#FBF7F1'});t2.textContent='Rend';
    svg.append(t1,t2);
    pts.forEach(p=>{
      svg.appendChild(el('circle',{cx:p.x,cy:p.y,r:36,fill:'#FFFFFF',stroke:'#123F40','stroke-width':1}));
      const lab=p.c.dataset.s,fs=lab.length>11?9.5:lab.length>8?10.5:12;
      const t=el('text',{x:p.x,y:p.y+4,'text-anchor':'middle','font-size':fs,'font-weight':500,fill:'#123F40'});t.textContent=lab;svg.appendChild(t);
    });
    if(pts.length)svg.appendChild(el('circle',{cx:pts[0].x+26,cy:pts[0].y-26,r:5,fill:'#E8836B'}));
    if(!s.length){
      const t=el('text',{x:cx,y:cy+core+40,'text-anchor':'middle','font-size':13,fill:'#A39B8C'});t.textContent='Jelölj ki egy területet';svg.appendChild(t);
      sum.innerHTML='Még nem jelöltél ki semmit. Koppints azokra a területekre, ahol most nehezebb.';
    }else if(s.length===1){
      sum.innerHTML='<b>1 területet jelöltél.</b> Gyakran egy terület mögött is több, egymásra épülő stresszminta áll. A konzultáción ezt nézzük meg.';
    }else{
      sum.innerHTML='<b>'+s.length+' területet jelöltél.</b> A Program modellje szerint ezek nem külön harcok, hanem ugyanannak a felborult belső működésnek különböző jelei lehetnek.';
    }
  };
  chips.forEach(c=>c.addEventListener('click',()=>{c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true');buzz();draw()}));
  lvl.addEventListener('input',draw);
  chips.forEach(c=>{if(c.hasAttribute('data-pre'))c.setAttribute('aria-pressed','true')});
  draw();
  $('#mapGo').addEventListener('click',()=>{
    const s=sel().map(c=>c.dataset.a);
    const txt=(s.length?'A stressztérképen bejelöltem: '+s.join(', ')+'.':'Még nem tudom pontosan, mi nyom.')+' Most ennyire nehéz: '+lvl.value+'/10.';
    try{sessionStorage.setItem('bgm-terkep',txt)}catch(e){}
    buzz();location.href='konzultacio.html#urlap';
  });
}

/* process tabs */
const tabs=$$('#ptabs button');
if(tabs.length){
  const pimgs=$$('#procImg img'),badge=$('#procBadge');
  const badges=['60 perc · díjmentes','Feltárás · személyre szabva','Oldás · egymásra épülő alkalmak','24 alkalom · fél vagy egy év'];
  const ptab=i=>{tabs.forEach((t,j)=>{t.setAttribute('aria-selected',i===j);document.getElementById('pp'+j).hidden=i!==j});pimgs.forEach((im,j)=>im.classList.toggle('on',i===j));badge.textContent=badges[i]};
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>{ptab(i);buzz()});t.addEventListener('keydown',e=>{let n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%tabs.length;if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+tabs.length-1)%tabs.length;if(n!==null){e.preventDefault();ptab(n);tabs[n].focus()}})});
}

/* faq: one open */
const dets=$$('#faq details');
dets.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)dets.forEach(o=>{if(o!==d)o.open=false})}));

/* channels */
const cm=$('#copyMail');
if(cm)cm.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(MAIL);toast('Kimásoltam: '+MAIL)}catch(e){toast('E-mail: '+MAIL)}buzz()});
const ms=$('#mSms');
if(ms)ms.addEventListener('click',e=>{e.preventDefault();buzz();location.href=smsHref('Szia Andrea! Érdekel a díjmentes konzultáció a Belülről Gyógyulj Meg Programról. Mikor tudnánk beszélni?')});

/* form */
const f=$('#form'),mbar=$('#mbar'),mMain=$('#mMain');
if(f){
  const nm=$('#fName'),ml=$('#fMail'),tl=$('#fTel'),msg=$('#fMsg'),ok=$('#fOk'),okW=$('#okWrap');
  const arc=$('#ringArc'),rt=$('#ringTxt');
  const slotBtns=$$('#slots .chip');
  slotBtns.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');buzz()}));
  const mailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const telOk=v=>!v.trim()||/^[+\d][\d\s\-/()]{7,}$/.test(v.trim());
  const updRing=()=>{const n=[nm.value.trim().length>=2,mailOk(ml.value),ok.checked].filter(Boolean).length;arc.style.strokeDashoffset=100.5*(1-n/3);rt.textContent=n+'/3'};
  [nm,ml,tl].forEach((inp,i,arr)=>inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();(arr[i+1]||msg).focus()}}));
  const mark=(inp,bad)=>{inp.closest('.fld').classList.toggle('bad',bad);inp.setAttribute('aria-invalid',bad)};
  const validate=focus=>{
    const res=[[nm,nm.value.trim().length<2],[ml,!mailOk(ml.value)],[tl,!telOk(tl.value)]];
    res.forEach(([i,b])=>mark(i,b));
    okW.classList.toggle('bad',!ok.checked);
    const firstBad=res.find(r=>r[1]);
    if(focus){if(firstBad)firstBad[0].focus();else if(!ok.checked)ok.focus()}
    return !firstBad&&ok.checked;
  };
  [nm,ml,tl].forEach(inp=>inp.addEventListener('input',()=>{if(inp.closest('.fld').classList.contains('bad'))validate(false);updRing()}));
  ok.addEventListener('change',()=>{okW.classList.remove('bad');updRing()});
  const body=()=>{
    const slots=slotBtns.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.textContent);
    return 'Szia Andrea!\n\nSzeretnék jelentkezni a díjmentes 60 perces konzultációra.\n\nNév: '+nm.value.trim()+'\nE-mail: '+ml.value.trim()+(tl.value.trim()?'\nTelefon: '+tl.value.trim():'')+'\nMikor jó: '+(slots.length?slots.join(', '):'bármikor, egyeztessünk')+(msg.value.trim()?'\n\nAmi most foglalkoztat:\n'+msg.value.trim():'')+'\n\nKöszönöm!';
  };
  f.addEventListener('submit',e=>{
    e.preventDefault();
    if(!validate(true)){toast('Nézd át a pirossal jelölt mezőket.');try{navigator.vibrate&&navigator.vibrate([10,40,10])}catch(_){}return}
    const b=body();
    $('#mailGo').href='mailto:'+MAIL+'?subject='+encodeURIComponent('Jelentkezés díjmentes konzultációra – '+nm.value.trim())+'&body='+encodeURIComponent(b);
    $('#smsGo').href=smsHref(b);
    $('#done').classList.add('show');buzz();
    $('#done').scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});
  });
  /* prefill from map */
  let pre=null;try{pre=sessionStorage.getItem('bgm-terkep');sessionStorage.removeItem('bgm-terkep')}catch(e){}
  if(pre){msg.value=pre;setTimeout(()=>toast('Beírtam az üzenetbe, amit a térképen jelöltél.'),400)}
  new IntersectionObserver(([e])=>{const on=e.isIntersecting;mbar.classList.toggle('form-mode',on);mMain.textContent=on?'Küldés':'Díjmentes konzultáció'},{threshold:.2}).observe(f);
  mMain.addEventListener('click',e=>{if(mbar.classList.contains('form-mode')){e.preventDefault();buzz();f.requestSubmit?f.requestSubmit():$('#send').click()}});
  updRing();
}
})();
