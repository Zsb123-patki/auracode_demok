(()=>{
const d=document,root=d.documentElement;
const $=(s,c=d)=>c.querySelector(s),$$=(s,c=d)=>[...c.querySelectorAll(s)];
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const params=new URLSearchParams(location.search);

/* ---------- nyelv (HU / RO) ---------- */
let lang=params.get('lang')||localStorage.getItem('rr-lang')||'hu';
if(lang!=='ro')lang='hu';
const T=(hu,ro)=>lang==='ro'?ro:hu;
function applyLang(l){
  lang=l;try{localStorage.setItem('rr-lang',l)}catch(e){}
  root.lang=l;
  $$('[data-ro]').forEach(el=>{
    if(el.dataset.hu===undefined)el.dataset.hu=el.innerHTML;
    el.innerHTML=l==='ro'?el.dataset.ro:el.dataset.hu;
  });
  $$('[data-ro-ph]').forEach(el=>{
    if(el.dataset.huPh===undefined)el.dataset.huPh=el.placeholder;
    el.placeholder=l==='ro'?el.dataset.roPh:el.dataset.huPh;
  });
  const tt=$('meta[name="title-ro"]');
  if(tt){if(!root.dataset.huTitle)root.dataset.huTitle=d.title;d.title=l==='ro'?tt.content:root.dataset.huTitle}
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
  updateSms();updateLive();
}
$$('.lang button').forEach(b=>b.addEventListener('click',()=>{buzz();applyLang(b.dataset.l)}));

/* ---------- menü panel ---------- */
const menu=$('.menu');
const setMenu=o=>{menu.classList.toggle('open',o);root.style.overflow=o?'hidden':'';$('.burger').setAttribute('aria-expanded',o)};
$('.burger')&&$('.burger').addEventListener('click',()=>{buzz();setMenu(true)});
$('.menu .close')&&$('.menu .close').addEventListener('click',()=>setMenu(false));
d.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open'))setMenu(false)});

/* ---------- fejléc a nyitány felett (IntersectionObserver) ---------- */
const hd=$('.hd'),hero=$('.hero');
if(hd&&hero){
  hd.classList.add('over');
  new IntersectionObserver(([e])=>hd.classList.toggle('over',e.isIntersecting),{rootMargin:'-68px 0px 0px 0px'}).observe(hero);
}

/* ---------- élő elérhetőség (Románia, 17–20) ---------- */
function updateLive(){
  let h=17;
  try{h=+new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Bucharest',hour:'2-digit',hour12:false}).format(new Date())}catch(e){}
  const on=h>=17&&h<20;
  $$('[data-live]').forEach(el=>{
    el.classList.toggle('on',on);
    el.textContent=on?T('Most hívható','Disponibil acum'):(h<17?T('Ma 17:00-tól hívható','Disponibil azi de la 17:00'):T('Holnap 17:00-tól hívható','Disponibil mâine de la 17:00'));
  });
}
setInterval(updateLive,60000);

/* ---------- húzható sáv pöttyök ---------- */
$$('.track').forEach(tr=>{
  const dots=tr.parentElement.querySelector('.dots i')?null:tr.nextElementSibling;
  const box=tr.nextElementSibling&&tr.nextElementSibling.classList.contains('dots')?tr.nextElementSibling:null;if(!box)return;
  const items=[...tr.children];
  box.insertAdjacentHTML('afterbegin',items.map(()=>'<i></i>').join(''));
  const ds=$$('i',box);ds[0]&&ds[0].classList.add('on');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=items.indexOf(e.target);ds.forEach((x,j)=>x.classList.toggle('on',j===i))}}),{root:tr,threshold:.6});
  items.forEach(it=>io.observe(it));
});

/* ---------- lebegő témasín (szolgáltatások) ---------- */
const dock=$('.dock[data-rail]');
if(dock){
  const links=$$('a',dock);
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting)links.forEach(a=>{const on=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('on',on);if(on)dock.scrollTo({left:a.offsetLeft-60,behavior:'smooth'})});
  }),{rootMargin:'-40% 0px -55% 0px'});
  $$('.svc').forEach(s=>io.observe(s));
}
/* a lebegő sáv eltűnik a lábléc/kapcsolat panelnél */
const dk=$('.dock'),stop=$('.ctp')||$('.ft');
if(dk&&stop)new IntersectionObserver(([e])=>dk.classList.toggle('hide',e.isIntersecting)).observe(stop);

/* ---------- galéria szűrő ---------- */
const filt=$('.dock[data-filter]');
if(filt){
  filt.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;buzz();
    $$('button',filt).forEach(x=>x.setAttribute('aria-pressed',x===b));
    const f=b.dataset.f;
    $$('.works .work').forEach(w=>w.hidden=!(f==='all'||w.dataset.k===f));
    const cnt=$('[data-count]');if(cnt)cnt.textContent=$$('.works .work:not([hidden])').length;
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
  showToast(T('Kimásolva: ','Copiat: ')+v);
}));

/* ---------- előre kitöltött SMS ---------- */
function updateSms(){
  const ios=/iP(hone|ad|od)/.test(navigator.userAgent);
  const body=encodeURIComponent(T('Jó napot! Tetővel kapcsolatban kérnék ajánlatot. Település: ','Bună ziua! Aș dori o ofertă pentru acoperiș. Localitatea: '));
  $$('[data-sms]').forEach(a=>a.href='sms:'+a.dataset.sms+(ios?'&':'?')+'body='+body);
}

/* ---------- ajánlatkérő: előtöltés + mailto ---------- */
const form=$('form.q');
if(form){
  const t=params.get('t'),sel=form.elements.tipus;
  if(t&&sel&&[...sel.options].some(o=>o.value===t))sel.value=t;
  const fields=$$('input,select,textarea',form);
  fields.forEach((f,i)=>f.addEventListener('keydown',e=>{if(e.key==='Enter'&&f.tagName!=='TEXTAREA'){e.preventDefault();const n=fields[i+1];n?n.focus():form.requestSubmit()}}));
  form.addEventListener('submit',e=>{
    e.preventDefault();buzz();
    const v=n=>(form.elements[n].value||'').trim();
    if(!v('nev')||!v('tel')){showToast(T('Kérjük, adja meg a nevét és a telefonszámát.','Vă rugăm să completați numele și telefonul.'));(v('nev')?form.elements.tel:form.elements.nev).focus();return}
    const typ=sel.options[sel.selectedIndex].text;
    const subj=T('Ajánlatkérés – ','Cerere ofertă – ')+typ+(v('telepules')?' – '+v('telepules'):'');
    const body=[T('Név: ','Nume: ')+v('nev'),'Telefon: '+v('tel'),T('Település: ','Localitate: ')+v('telepules'),T('Munka: ','Lucrare: ')+typ,'',v('uzenet')].join('\n');
    location.href='mailto:royalroof2026@gmail.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
    showToast(T('Megnyitjuk a levelezőjét…','Se deschide aplicația de e-mail…'));
  });
}

applyLang(lang);
})();
