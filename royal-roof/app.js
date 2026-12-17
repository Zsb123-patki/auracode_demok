(()=>{
const d=document,root=d.documentElement;
const $=(s,c=d)=>c.querySelector(s),$$=(s,c=d)=>[...c.querySelectorAll(s)];
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};

/* ---------- nyelv (HU / RO) ---------- */
const params=new URLSearchParams(location.search);
let lang=params.get('lang')||localStorage.getItem('rr-lang')||'hu';
if(lang!=='ro')lang='hu';
const T=(hu,ro)=>lang==='ro'?ro:hu;
function applyLang(l){
  lang=l;localStorage.setItem('rr-lang',l);root.lang=l;
  $$('[data-ro]').forEach(el=>{
    if(el.dataset.hu===undefined)el.dataset.hu=el.innerHTML;
    el.innerHTML=l==='ro'?el.dataset.ro:el.dataset.hu;
  });
  $$('[data-ro-ph]').forEach(el=>{
    if(el.dataset.huPh===undefined)el.dataset.huPh=el.placeholder;
    el.placeholder=l==='ro'?el.dataset.roPh:el.dataset.huPh;
  });
  $$('[data-ro-al]').forEach(el=>{
    if(el.dataset.huAl===undefined)el.dataset.huAl=el.getAttribute('aria-label');
    el.setAttribute('aria-label',l==='ro'?el.dataset.roAl:el.dataset.huAl);
  });
  const tt=d.querySelector('meta[name="title-ro"]');
  if(tt){if(!root.dataset.huTitle)root.dataset.huTitle=d.title;d.title=l==='ro'?tt.content:root.dataset.huTitle}
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
  updateSms();
}
$$('.lang button').forEach(b=>b.addEventListener('click',()=>{buzz();applyLang(b.dataset.l)}));

/* ---------- mobil menü ---------- */
const mb=$('.menu-btn'),sheet=$('.sheet');
if(mb&&sheet){
  mb.addEventListener('click',()=>{
    const o=sheet.classList.toggle('open');
    mb.setAttribute('aria-expanded',o);
    mb.querySelector('[data-ro]')&&(mb.querySelector('[data-ro]').innerHTML=o?T('Bezár','Închide'):T('Menü','Meniu'));
    root.style.overflow=o?'hidden':'';
  });
}

/* ---------- fejléc vonal (IntersectionObserver, nincs scroll-esemény) ---------- */
const hd=$('.hd'),sent=$('#top-sentinel');
if(hd&&sent)new IntersectionObserver(([e])=>hd.classList.toggle('edge',!e.isIntersecting)).observe(sent);

/* ---------- húzható sáv pöttyök ---------- */
$$('.track').forEach(tr=>{
  const dots=tr.parentElement.querySelector('.dots');if(!dots)return;
  const items=$$('.tile',tr);
  dots.innerHTML=items.map(()=>'<i></i>').join('');
  const ds=$$('i',dots);
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6){const i=items.indexOf(e.target);ds.forEach((x,j)=>x.classList.toggle('on',j===i))}}),{root:tr,threshold:[.6]});
  items.forEach(it=>io.observe(it));ds[0]&&ds[0].classList.add('on');
});

/* ---------- szolgáltatás témasín ---------- */
const rail=$('.rail');
if(rail){
  const links=$$('a',rail);
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){links.forEach(a=>{const on=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('on',on);if(on)rail.scrollTo({left:a.offsetLeft-18,behavior:'smooth'})})}
  }),{rootMargin:'-45% 0px -50% 0px'});
  $$('.svc').forEach(s=>io.observe(s));
}

/* ---------- galéria szűrő ---------- */
const filt=$('.filt');
if(filt){
  filt.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;buzz();
    $$('button',filt).forEach(x=>x.setAttribute('aria-pressed',x===b));
    const f=b.dataset.f;
    $$('.gal figure').forEach(fg=>fg.hidden=!(f==='all'||fg.dataset.k===f));
  });
}

/* ---------- GYIK: egyszerre egy nyitva ---------- */
$$('.faq details').forEach(dt=>dt.addEventListener('toggle',()=>{if(dt.open)$$('.faq details').forEach(o=>{if(o!==dt)o.open=false})}));

/* ---------- toast + e-mail másolás ---------- */
const toast=$('.toast');
const showToast=m=>{if(!toast)return;toast.textContent=m;toast.classList.add('show');clearTimeout(showToast.t);showToast.t=setTimeout(()=>toast.classList.remove('show'),2200)};
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
  buzz();const v=b.dataset.copy;
  try{await navigator.clipboard.writeText(v)}catch(e){const t=d.createElement('textarea');t.value=v;d.body.appendChild(t);t.select();d.execCommand('copy');t.remove()}
  showToast(T('E-mail-cím kimásolva: ','Adresa de e-mail a fost copiată: ')+v);
}));

/* ---------- előre kitöltött SMS ---------- */
function updateSms(){
  const ios=/iP(hone|ad|od)/.test(navigator.userAgent);
  const body=encodeURIComponent(T('Jó napot! Tetővel kapcsolatban szeretnék ajánlatot kérni. Település: ','Bună ziua! Aș dori o ofertă pentru acoperiș. Localitatea: '));
  $$('[data-sms]').forEach(a=>a.href='sms:'+a.dataset.sms+(ios?'&':'?')+'body='+body);
}

/* ---------- ajánlatkérő: előtöltés + mailto ---------- */
const form=$('form.q');
if(form){
  const t=params.get('t'),sel=form.elements.tipus;
  if(t&&sel){sel.value=t}
  const fields=$$('input,select,textarea',form);
  fields.forEach((f,i)=>f.addEventListener('keydown',e=>{if(e.key==='Enter'&&f.tagName!=='TEXTAREA'){e.preventDefault();const n=fields[i+1];n?n.focus():form.requestSubmit()}}));
  form.addEventListener('submit',e=>{
    e.preventDefault();buzz();
    const v=n=>(form.elements[n].value||'').trim();
    const typ=sel.options[sel.selectedIndex].text;
    const subj=T('Ajánlatkérés – ','Cerere ofertă – ')+typ+(v('telepules')?' – '+v('telepules'):'');
    const body=[T('Név: ','Nume: ')+v('nev'),T('Telefon: ','Telefon: ')+v('tel'),T('Település: ','Localitate: ')+v('telepules'),T('Munka: ','Lucrare: ')+typ,'',v('uzenet')].join('\n');
    location.href='mailto:royalroof2026@gmail.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
    showToast(T('Megnyitjuk a levelezőjét…','Se deschide aplicația de e-mail…'));
  });
}

applyLang(lang);
})();
