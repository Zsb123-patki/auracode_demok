/* Jacuzzi Aréna demó – közös szkript */
(function(){
'use strict';
var TEL='+36 20 000 0000', TEL_H='+36200000000', MAIL='info@pelda.hu', MAIL_SZ='szerviz@pelda.hu';
var IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function buzz(){try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}}
function sms(text){return 'sms:'+TEL_H+(IOS?'&':'?')+'body='+encodeURIComponent(text)}
function mailto(to,subj,body){return 'mailto:'+to+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var ICO=function(id,cls){return '<svg class="ico '+(cls||'')+'" aria-hidden="true"><use href="#i-'+id+'"/></svg>'};

/* ---- Termékadatok (a jacuzziarena.hu termékoldalai alapján) ---- */
var P=[
 {id:'j215',name:'J-215™',cat:'j',seats:'2–3 fő',smin:2,smax:3,lounge:1,jets:21,w:175,l:203,h:84,water:833,img:'j215',d:'Kis teraszra is elfér: három ülés, ebből egy fekvőhely.'},
 {id:'j225',name:'J-225™',cat:'j',seats:'4–5 fő',smin:4,smax:5,lounge:0,jets:26,w:203,l:203,h:84,water:1060,kg:1727,img:'j225',d:'Négy-öt ülés, kompakt 203 × 203 cm-es méretben.'},
 {id:'j235',name:'J-235™',cat:'j',seats:'6 fő',smin:5,smax:6,lounge:1,jets:34,w:213,l:213,h:91,water:1155,kg:1919,img:'j235',d:'Öt ülés és egy fekvőhely, az egész családnak.'},
 {id:'j404l',name:'J-404L',cat:'j',seats:'3–4 fő',smin:3,smax:4,lounge:2,jets:38,w:176,l:214,h:84,water:909,kg:1222,img:'j404l',d:'Szögletes forma két fekvőhellyel, párnak vagy kis családnak.'},
 {id:'j408l',name:'J-408L™ (2026)',cat:'j',seats:'5–6 fő',smin:5,smax:6,lounge:1,jets:41,w:227,l:227,h:87,water:1231,kg:1645,img:'j408l',d:'Az új J-400 sorozat: öt-hat ülés, egy fekvőhely, 41 fúvóka.',tag:'Újdonság'},
 {id:'j508l',name:'J-508L™',cat:'j',seats:'6–7 fő',smin:6,smax:7,lounge:1,jets:64,w:239,l:239,h:94,water:1590,kg:2072,img:'j508l',d:'Hét ülőhely, köztük egy teljes testes fekvőhely, 64 fúvóka.'},
 {id:'j585',name:'J-585®',cat:'j',seats:'6–7 fő',smin:6,smax:7,lounge:0,jets:48,w:231,l:231,h:107,water:1666,kg:2451,img:'j585',d:'Hat-hét ülés, 48 fúvóka. A bemutatótermi darab most akciós.',tag:'Bemutatótermi ár',price:'7 990 000 Ft',old:'14 990 000 Ft'},
 {id:'j509',name:'J-509™',cat:'j',seats:'8–9 fő',smin:8,smax:9,lounge:0,jets:80,w:239,l:280,h:94,water:1912,kg:2489,img:'j509',d:'Kilenc fős, 80 fúvókás medence nagy társaságnak.'},
 {id:'city',name:'City™ Spa',cat:'d',seats:'2 fő',smin:2,smax:2,lounge:2,jets:20,w:150,l:160,h:75,water:470,kg:790,img:'city',d:'Olasz design két fekvőhellyel, kis udvarra vagy tetőteraszra.'},
 {id:'delos',name:'Delos',cat:'d',seats:'4 fő',smin:4,smax:4,lounge:1,jets:20,w:190,l:215,h:80,water:470,kg:1390,img:'delos',d:'Négy nagy ülés, köztük egy fekvőhely, lágy formák.'},
 {id:'alimia',name:'Alimia',cat:'d',seats:'5–6 fő',smin:5,smax:6,lounge:0,jets:34,w:212,l:212,h:90,round:true,water:1370,kg:1940,img:'alimia',d:'Kerek, olasz stílusú medence öt-hat főnek.'}
];
var SW=[
 {id:'j13',name:'J-13™',len:381,w:236,h:127,people:'9 felnőtt',jets:36,img:'j13',d:'Családi úszó- és masszázsmedence, egész évben használható.'},
 {id:'j14',name:'J-14™',len:437,w:234,h:134,people:'3 felnőtt',jets:43,img:'j14',d:'Sport és masszázs: úszás áramlatban, utána pihenés.'},
 {id:'j16',name:'J-16™',len:472,w:236,h:135,people:'4 felnőtt',jets:26,water:7638,img:'j16',d:'Kompakt, mégis elég hosszú a kényelmes úszáshoz.'},
 {id:'j19',name:'J-19™',len:564,w:236,h:135,people:'4 felnőtt',jets:26,water:9038,img:'j19',d:'A leghosszabb: komoly úszás PowerPro® fúvókákkal.'}
];
var SZ=[
 {id:'mood-s',name:'Mood S',w:180,l:120,p:3,d:'Kisebb helyre: egy megemelt pad és egy mozgatható szék.'},
 {id:'mood-m',name:'Mood M',w:200,l:150,p:4,d:'Négy főnek, finn szauna.'},
 {id:'mood-l',name:'Mood L',w:200,l:200,p:6,d:'Finn és bio szauna, nagyobb wellness-részbe.'},
 {id:'mood-xl',name:'Mood XL',w:250,l:200,p:8,d:'Nyolc fős, kényelmes ülésekkel.'}
];
var ALL=P.concat(SW.map(function(s){return {id:s.id,name:s.name+' swimspa',img:s.img}}),SZ.map(function(s){return {id:s.id,name:s.name+' szauna',img:s.id}}),[{id:'aura',name:'Aura Plus masszázskád',img:'aura-plus'}]);
function byId(id){for(var i=0;i<ALL.length;i++)if(ALL[i].id===id)return ALL[i];return null}
window.JA={P:P,SW:SW,SZ:SZ,ALL:ALL,byId:byId};

/* ---- Toast ---- */
var toastEl;function toast(t){if(!toastEl){toastEl=document.createElement('div');toastEl.className='toast';toastEl.setAttribute('role','status');document.body.appendChild(toastEl)}toastEl.textContent=t;toastEl.classList.add('show');clearTimeout(toastEl._t);toastEl._t=setTimeout(function(){toastEl.classList.remove('show')},2200)}

/* ---- Koppintásos hover + rezgés ---- */
document.addEventListener('touchstart',function(e){var t=e.target.closest&&e.target.closest('.btn,.btn-pair,.box,.round,.pcard,.chip,.cat,.mbar a,.mbar button');if(!t)return;t.classList.add('tap');setTimeout(function(){t.classList.remove('tap')},350)},{passive:true});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('button,.btn,.btn-pair,.box,.chip,.mbar a'))buzz()});

/* ---- Menü ---- */
var drawer=$('#drawer');
$$('[data-menu]').forEach(function(b){b.addEventListener('click',function(){var o=!drawer.classList.contains('open');drawer.classList.toggle('open',o);document.documentElement.style.overflow=o?'hidden':'';$$('[data-menu]').forEach(function(x){x.setAttribute('aria-expanded',String(o))});if(o)$('[data-menu-close]').focus()})});
$$('[data-menu-close], #drawer nav a').forEach(function(b){b.addEventListener('click',function(){drawer.classList.remove('open');document.documentElement.style.overflow=''})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer&&drawer.classList.contains('open')){drawer.classList.remove('open');document.documentElement.style.overflow=''}});

/* ---- Fejléc a hero fölött (IntersectionObserver, nem scroll esemény) ---- */
var head=$('.head'),hero=$('#hero');
if(head&&hero&&'IntersectionObserver' in window){
  var s=document.createElement('div');s.style.cssText='position:absolute;left:0;width:1px;height:1px;bottom:80px';hero.appendChild(s);
  new IntersectionObserver(function(en){head.classList.toggle('over',en[0].isIntersecting)}).observe(s);
}

/* ---- Csatornák: SMS, hívás, e-mail másolás ---- */
$$('[data-sms]').forEach(function(a){a.href=sms(a.getAttribute('data-sms')||'Szia! Érdeklődnék a Jacuzzi medencék iránt.')});
$$('[data-tel]').forEach(function(a){a.href='tel:'+TEL_H});
$$('[data-telt]').forEach(function(a){a.textContent=TEL});
$$('[data-mailt]').forEach(function(a){a.textContent=MAIL});
$$('[data-copy]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();var v=b.getAttribute('data-copy')||MAIL;var ok=function(){toast('Az e-mail-cím ('+v+') a vágólapra került.')};if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(v).then(ok,function(){fallback(v);ok()})}else{fallback(v);ok()}})});
function fallback(v){var t=document.createElement('textarea');t.value=v;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(t)}

/* ---- Húzható sávok pöttyökkel ---- */
function initRail(rail){
  var box=rail.parentElement.querySelector('.rail-dots .dots');if(!box)return;
  var items=Array.prototype.slice.call(rail.children);box.innerHTML='';
  items.forEach(function(){box.appendChild(document.createElement('i'))});
  var dots=box.children;if(dots[0])dots[0].classList.add('on');
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var i=items.indexOf(x.target);for(var k=0;k<dots.length;k++)dots[k].classList.toggle('on',k===i)}})},{root:rail,threshold:.6});
  items.forEach(function(it){io.observe(it)});
}
window.JAinitRail=initRail;
$$('.rail').forEach(initRail);

/* ---- Lenyílók: csoportonként egyszerre egy nyitva ---- */
$$('.acc').forEach(function(acc){
  $$('.acc-q',acc).forEach(function(q){q.addEventListener('click',function(){
    var open=q.getAttribute('aria-expanded')!=='true';
    $$('.acc-q',acc).forEach(function(o){o.setAttribute('aria-expanded','false');var a=document.getElementById(o.getAttribute('aria-controls'));if(a)a.classList.remove('open')});
    if(open){q.setAttribute('aria-expanded','true');document.getElementById(q.getAttribute('aria-controls')).classList.add('open')}
  })});
});

/* ---- Témasín: ugrás + aktív jelölés IntersectionObserverrel ---- */
$$('[data-topics]').forEach(function(bar){
  var links=$$('a',bar);
  links.forEach(function(a){a.addEventListener('click',function(e){var t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});
    var acc=t.querySelector('.acc-q');if(acc&&acc.getAttribute('aria-expanded')!=='true'&&bar.hasAttribute('data-open-first'))acc.click()})});
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){links.forEach(function(a){var on=a.getAttribute('href')==='#'+x.target.id;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','true');bar.scrollTo({left:a.offsetLeft-16,behavior:'smooth'})}else a.removeAttribute('aria-current')})}})},{rootMargin:'-30% 0px -60% 0px'});
  links.forEach(function(a){var t=document.querySelector(a.getAttribute('href'));if(t)io.observe(t)});
});

/* ---- Enter = következő mező ---- */
$$('form[data-enter-next]').forEach(function(f){f.addEventListener('keydown',function(e){
  if(e.key!=='Enter'||e.target.tagName==='TEXTAREA'||e.target.type==='submit'||e.target.tagName==='BUTTON')return;
  var els=$$('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea',f).filter(function(x){return x.offsetParent!==null});
  var i=els.indexOf(e.target);if(i>-1){e.preventDefault();if(els[i+1])els[i+1].focus();else e.target.blur()}
})});

/* ---- Segédek a lapoknak ---- */
window.JAu={$:$,$$:$$,buzz:buzz,sms:sms,mailto:mailto,toast:toast,esc:esc,ICO:ICO,TEL:TEL,MAIL:MAIL,MAIL_SZ:MAIL_SZ};
})();
