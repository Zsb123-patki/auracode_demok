(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const toast=(t)=>{const el=$('#toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('on'),2600)};

/* Fejléc vonala: IntersectionObserver, nincs scroll-esemény */
const hdr=$('#hdr');
if(hdr){const s=document.createElement('div');s.style.cssText='position:absolute;top:0;height:1px;width:1px';document.body.prepend(s);
 new IntersectionObserver(([e])=>hdr.classList.toggle('stuck',!e.isIntersecting)).observe(s)}

/* Mobil menü */
const bg=$('#burger'),mn=$('#mnav');
if(bg&&mn){bg.addEventListener('click',()=>{const o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';buzz()});
 $$('a',mn).forEach(a=>a.addEventListener('click',()=>{mn.classList.remove('open');document.body.style.overflow=''}))}

/* Két irány – lapozópöttyök */
const sp=$('#split'),dots=$('#dots');
if(sp&&dots){const ds=$$('i',dots),cards=$$('.way',sp);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=cards.indexOf(e.target);ds.forEach((d,j)=>d.classList.toggle('on',j===i))}}),{root:sp,threshold:.6});
 cards.forEach(c=>io.observe(c))}

/* Témasín az aloldalakon */
const rail=$('#rail');
if(rail){const links=$$('a',rail),items=links.map(a=>$(a.getAttribute('href')));
 const mark=id=>links.forEach(a=>{const on=a.getAttribute('href')==='#'+id;a.classList.toggle('on',on);if(on&&rail.scrollWidth>rail.clientWidth)rail.scrollTo({left:a.offsetLeft-20,behavior:'smooth'})});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)mark(e.target.id)}),{rootMargin:'-40% 0px -55% 0px'});
 items.forEach(el=>el&&io.observe(el));
 links.forEach(a=>a.addEventListener('click',buzz))}

/* Ajánlatkérő */
const f=$('#qform');
if(!f)return;
const st={step:1,tema:null,ingatlan:null,mikor:null};
const steps=$$('.step',f),N=4;
const SUB=['Válasszon témát','Ingatlan típusa','Időpont','Elérhetőség'];
const ring=$('#ring'),C=100.5;
function render(){
 steps.forEach(s=>s.classList.toggle('on',+s.dataset.step===st.step));
 $('#prog').style.width=(st.step/N*100)+'%';
 $('#stepLbl').textContent=st.step+' / '+N+' lépés';
 if(ring)ring.style.strokeDashoffset=C*(1-st.step/N);
 $('#qbarT').textContent=st.step+'. lépés';
 $('#qbarS').textContent=SUB[st.step-1];
 const last=st.step===N;
 $('#next').innerHTML=last?'Küldés':'Tovább <svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
 $('#next2').textContent=last?'Küldés':'Tovább';
 $('#back').style.visibility=st.step>1?'visible':'hidden';
 $('#back2').style.visibility=st.step>1?'visible':'hidden';
 if(last){$('#summary').innerHTML='';[['Téma',window.TOPICS[st.tema]||'–'],['Ingatlan',st.ingatlan||'–'],['Mikorra',st.mikor||'–']].forEach(([k,v])=>{const p=document.createElement('div');p.textContent=k+': '+v;$('#summary').append(p)})}
}
const keys=['tema','ingatlan','mikor'];
function go(d){
 if(d>0&&st.step<N&&!st[keys[st.step-1]]){toast('Válasszon egy lehetőséget.');return}
 if(d>0&&st.step===N){send();return}
 st.step=Math.min(N,Math.max(1,st.step+d));render();
 const top=f.getBoundingClientRect().top+pageYOffset-110;if(pageYOffset>top)scrollTo({top,behavior:'smooth'});
}
$$('.tile',f).forEach(b=>b.addEventListener('click',()=>{
 const g=b.dataset.g;$$(`.tile[data-g="${g}"]`,f).forEach(x=>x.setAttribute('aria-pressed',x===b));st[g]=b.dataset.v;buzz();
 setTimeout(()=>go(1),220);
}));
['back','back2'].forEach(id=>$('#'+id).addEventListener('click',()=>go(-1)));
['next','next2'].forEach(id=>$('#'+id).addEventListener('click',()=>go(1)));
/* Enterre a következő mezőre */
const order=['nev','tel','telep','uz'];
order.forEach((id,i)=>$('#'+id).addEventListener('keydown',e=>{if(e.key==='Enter'&&id!=='uz'){e.preventDefault();$('#'+order[i+1]).focus()}}));
f.addEventListener('submit',e=>{e.preventDefault();send()});
function send(){
 const nev=$('#nev').value.trim(),tel=$('#tel').value.trim();
 if(!nev||!tel){toast('Kérjük, adja meg a nevét és a telefonszámát.');(nev?$('#tel'):$('#nev')).focus();return}
 const body=`Téma: ${window.TOPICS[st.tema]}\nIngatlan: ${st.ingatlan}\nMikorra: ${st.mikor}\nTelepülés: ${$('#telep').value}\nNév: ${nev}\nTelefon: ${tel}\n\n${$('#uz').value}`;
 location.href='mailto:?subject='+encodeURIComponent('Ajánlatkérés – '+window.TOPICS[st.tema])+'&body='+encodeURIComponent(body);
 toast('Megnyílik a levelező a kitöltött üzenettel.');
}
/* Előtöltés: ajanlat.html?t=kazan */
const t=new URLSearchParams(location.search).get('t');
if(t&&window.TOPICS[t]){st.tema=t;$$(`.tile[data-g="tema"]`,f).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===t));st.step=2}
render();
})();
