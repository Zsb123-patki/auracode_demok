/* Szempilla-rajzoló: a fotózott szemre rajzolja a választott szettet. Koordináták: 1400x933. */
(function(){
const W=1400,H=933;
const LINE=[[372,446],[412,402],[462,362],[530,322],[620,296],[720,292],[820,316],[920,368],[1020,436],[1110,506],[1168,552]];
const COL={fekete:'14,12,15',barna:'64,36,24',kek:'22,40,190',lila:'92,30,150',bordo:'132,14,52'};
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mix=(a,b,t)=>a+(b-a)*t;
function root(u){const f=u*(LINE.length-1),i=Math.min(LINE.length-2,f|0),t=f-i,p=LINE[Math.max(0,i-1)],a=LINE[i],b=LINE[i+1],q=LINE[Math.min(LINE.length-1,i+2)];
  const c=k=>.5*((2*a[k])+(-p[k]+b[k])*t+(2*p[k]-5*a[k]+4*b[k]-q[k])*t*t+(-p[k]+3*a[k]-3*b[k]+q[k])*t*t*t);return[c(0),c(1)]}
function key(stops,u){for(let i=1;i<stops.length;i++)if(u<=stops[i][0]){const a=stops[i-1],b=stops[i],t=(u-a[0])/(b[0]-a[0]);return mix(a[1],b[1],t*t*(3-2*t))}return stops[stops.length-1][1]}
const START=[[0,206],[.2,176],[.45,122],[.7,62],[1,14]],END=[[0,128],[.2,112],[.45,92],[.7,72],[1,52]];
const FORM={termeszetes:[[0,.72],[.35,1],[.65,.86],[1,.5]],cicaszem:[[0,1.12],[.25,1.04],[.6,.72],[1,.42]],babaszem:[[0,.68],[.45,1.1],[.6,1.08],[1,.52]]};
const SETS={
  klasszikus:{n:72,fan:1,spread:0,w:5.2},
  volumen:{n:64,fan:3,spread:15,w:3.9},
  mega:{n:78,fan:7,spread:26,w:2.9},
  wispy:{n:60,fan:3,spread:16,w:3.5,base:.72,spike:6}};
function fibre(c,x,y,a0,a1,len,w,rgb,al){const N=13,L=[],R=[];let px=x,py=y;
  for(let i=0;i<=N;i++){const t=i/N,a=mix(a0,a1,Math.pow(t,.8))*Math.PI/180,dx=Math.cos(a),dy=-Math.sin(a),hw=w/2*Math.pow(1-t,.75)+.25;
    L.push([px-dy*hw,py+dx*hw]);R.push([px+dy*hw,py-dx*hw]);px+=dx*len/N;py+=dy*len/N}
  c.fillStyle=`rgba(${rgb},${al})`;c.beginPath();c.moveTo(...L[0]);L.forEach(p=>c.lineTo(...p));R.reverse().forEach(p=>c.lineTo(...p));c.closePath();c.fill()}
function eye(el){
  const B=[0,1.1,2.4,4.6,6.5],cs=B.map((_,i)=>i).map(i=>{const c=document.createElement('canvas');c.className='pl pl'+i;c.setAttribute('aria-hidden','true');el.appendChild(c);return c});
  let raf=0;
  function paint(s,g){const k=Math.min(1600,Math.max(700,el.clientWidth*Math.min(2,devicePixelRatio||1)))/W;
    const ctx=cs.map((c,i)=>{c.style.filter=i?`blur(${(B[i]*el.clientWidth/W).toFixed(2)}px)`:'none';const w=Math.round(W*k),h=Math.round(H*k);if(c.width!==w){c.width=w;c.height=h}const x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,W,H);return x});
    if(!s||g<=0)return;const S=SETS[s.szett],r=rnd(7),rgb=COL[s.szin];
    for(let i=0;i<S.n;i++){const u=Math.min(1,Math.max(0,(i+.5+(r()-.5)*.7)/S.n)),[x,y]=root(u);
      const spike=S.spike&&i%S.spike===2,grow=Math.min(1,Math.max(0,g*1.6-u*.6));
      const len=s.hossz*17.2*key(FORM[s.forma],u)*(spike?1.12:(S.base||1))*mix(.9,1.06,r())*grow;
      const a0=key(START,u),a1=key(END,u),j=(r()-.5)*9,v=u+(r()-.5)*.08,cx=ctx[v<.46?0:v<.55?1:v<.65?2:v<.78?3:4];
      const f=spike?5:S.fan,sp=spike?5:S.spread;
      for(let q=0;q<f;q++){const o=f>1?(q/(f-1)-.5)*sp:0;const jx=(r()-.5)*4,jy=(r()-.5)*7;
        if(len>2)fibre(cx,x+jx,y+jy+3,a0+j*.4+o*.35,a1+j+o,len*mix(.93,1.03,r()),S.w*(spike?1.15:1),rgb,.93)}}
  }
  return{set(s,anim){cancelAnimationFrame(raf);if(!anim||matchMedia('(prefers-reduced-motion:reduce)').matches){paint(s,1);return}
    const t0=performance.now(),D=620;(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/D));paint(s,1-Math.pow(1-p,3));if(p<1)raf=requestAnimationFrame(f)})(t0)}}
}
/* Technika-makró a kártyákra: egy-egy legyező közelről */
function macro(c,type){const w=600,h=750;c.width=w;c.height=h;const x=c.getContext('2d');const r=rnd(3);
  const one=(bx,by,a0,a1,len,wd)=>{x.save();x.filter='none';x.translate(10,12);fibre(x,bx,by,a0,a1,len,wd*1.1,'60,78,92',.13);x.restore();fibre(x,bx,by,a0,a1,len,wd,'13,13,17',1);fibre(x,bx-wd*.16,by,a0,a1,len*.86,wd*.2,'150,176,196',.55)};
  const fan=(bx,by,n,sp,len,wd,lean=0)=>{for(let q=0;q<n;q++){const o=n>1?q/(n-1)-.5:0;one(bx+o*wd*.6,by,96+o*sp*.25+lean,66+o*sp+lean,len*(1-Math.abs(o)*.12),wd)}};
  if(type==='klasszikus')[150,300,450].forEach((b,i)=>fan(b-30,650,1,0,[430,500,450][i],25));
  if(type==='volumen')[165,400].forEach((b,i)=>fan(b,650,3,40,[450,490][i],17));
  if(type==='mega')fan(270,670,13,86,540,11);
  if(type==='wispy'){for(let i=0;i<11;i++)fan(70+i*42,655,2,20,230+r()*50,10);[112,238,364,480].forEach((b,i)=>fan(b,655,4,9,[430,510,490,400][i],12))}
}
window.Pilla={eye,macro};
})();
