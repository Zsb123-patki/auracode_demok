// Lapformák: hány elforgatott nézet készült (a fény mindig balról fentről jön)
const FORMAK=[['iv','Ív',4],['level','Levél',2],['ek','Ék',4],['borda','Borda',2],['gula','Gúla',1],['sima','Sima',1]];
const SZINEK=[['#cf6a49','Vörösoxid'],['#e6cda3','Homok'],['#e6a83f','Okker'],['#d3d2ce','Szürke'],['#8fb08e','Zöldoxid'],['#fbf8f2','Fehér']];
const lapStilus=(el,f,r,c)=>{const F=FORMAK[f];el.classList.add('lap');el.style.backgroundColor=SZINEK[c][0];el.style.backgroundImage=`url(img/${F[0]}-${r%F[2]}.webp)`};
// 2x2-es ismétlődés: az ívekből kör, a levelekből virág lesz
const korForgatas=(f,x,y)=>f===1?((x+y)%2?0:1):[[2,1],[3,0]][y%2][x%2];
const NEGYZET=6;
const kodol=t=>t.map(l=>String.fromCharCode(97+l.f*4+l.r%4)+l.c).join('');
const dekodol=s=>{if(!s||!/^([a-x][0-5]){36}$/.test(s))return null;return s.match(/../g).map(p=>{const n=p.charCodeAt(0)-97;return{f:n>>2,r:n&3,c:+p[1]}})};
const osszegzes=t=>{const m={};t.forEach(l=>{const k=FORMAK[l.f][1]+', '+SZINEK[l.c][1].toLowerCase();m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${k}: ${n} lap`).join('\n')};
const rezeg=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
const toast=s=>{let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=s;requestAnimationFrame(()=>t.classList.add('be'));clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('be'),2200)};

// fejléc: hero fölött átlátszó, utána fehér
const top_=document.querySelector('.top'),hero=document.querySelector('.hero');
if(hero)new IntersectionObserver(([e])=>top_.classList.toggle('over',e.isIntersecting),{rootMargin:'-72px 0px 0px'}).observe(hero);
const burger=document.querySelector('.burger');
const menu=on=>{document.documentElement.classList.toggle('menu',on);burger.setAttribute('aria-expanded',on)};
burger.onclick=()=>menu(!document.documentElement.classList.contains('menu'));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));

// statikus lapok a HTML-ben: data-lap="forma,forgatás,szín"
document.querySelectorAll('[data-lap]').forEach(e=>lapStilus(e,...e.dataset.lap.split(',').map(Number)));

// húzható sávok pöttyei
document.querySelectorAll('[data-sav]').forEach(s=>{const p=document.createElement('div');p.className='pont';p.setAttribute('aria-hidden','true');const k=[...s.children];p.innerHTML=k.map(()=>'<i></i>').join('');s.after(p);
 const io=new IntersectionObserver(es=>es.forEach(e=>p.children[k.indexOf(e.target)].classList.toggle('be',e.isIntersecting)),{root:s,threshold:.7});k.forEach(x=>io.observe(x))});

// színválasztó sor
const szinSor=(el,akt,cb)=>{el.innerHTML=SZINEK.map((s,i)=>`<button type="button" class="szin" aria-pressed="${i===akt}"><i style="background:${s[0]}"></i>${s[1]}</button>`).join('');
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;[...el.children].forEach(x=>x.setAttribute('aria-pressed',x===b));rezeg();cb([...el.children].indexOf(b))}};
