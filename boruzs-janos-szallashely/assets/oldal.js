const $=(s,k=document)=>k.querySelector(s), $$=(s,k=document)=>[...k.querySelectorAll(s)];

/* Mobil menü */
{
  const gomb=$('.menu-gomb'), menu=$('#menu');
  const allit=nyitva=>{
    menu.hidden=!nyitva;
    gomb.setAttribute('aria-expanded',nyitva);
    gomb.setAttribute('aria-label',nyitva?'Menü bezárása':'Menü megnyitása');
    document.documentElement.classList.toggle('menu-nyitva',nyitva);
    $('main').inert=$('.lablec').inert=nyitva;
  };
  gomb.addEventListener('click',()=>allit(menu.hidden));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){allit(false);gomb.focus()}});
  matchMedia('(min-width:941px)').addEventListener('change',e=>{if(e.matches)allit(false)});
}

/* Összevetés telefonon: egyszerre egy ház oszlopa látszik */
$$('[data-valt]').forEach(b=>b.addEventListener('click',()=>{
  $('.osszevet').dataset.haz=b.dataset.valt;
  $$('[data-valt]').forEach(x=>x.setAttribute('aria-pressed',x===b));
}));

/* Húzható képsor számlálója */
{
  const szalag=$('.szalag');
  if(szalag){
    const kepek=$$('figure',szalag), szam=$('.szamlalo span');
    const figyelo=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting)szam.textContent=kepek.indexOf(e.target)+1}),{root:szalag,threshold:.7});
    kepek.forEach(k=>figyelo.observe(k));
  }
}

/* Foglalási kérés */
{
  const urlap=$('#urlap');
  if(urlap){
    const CIM='boruzsjanos63@gmail.com', TEL='+36205571489', FERO={'Kisház':3,'Nagyház':6};
    const erk=$('#erk'), tav=$('#tav'), fo=$('#fo'), tanacs=$('#tanacs'), allapot=$('#allapot');
    let letszam=2;
    const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const masnap=s=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+1);return iso(d)};
    const magyar=s=>new Date(s+'T12:00').toLocaleDateString('hu-HU',{year:'numeric',month:'long',day:'numeric'});
    const haz=()=>urlap.elements.haz.value;
    const valaszt=nev=>{$$('[name=haz]').forEach(r=>r.checked=r.value===nev)};

    const frissit=()=>{
      fo.textContent=letszam;
      $('[data-lep="-1"]').disabled=letszam<=1;
      $('[data-lep="1"]').disabled=letszam>=9;
      tanacs.replaceChildren();
      tanacs.hidden=letszam<=FERO[haz()];
      if(tanacs.hidden)return;
      if(letszam<=FERO['Nagyház']){
        const b=document.createElement('button');
        b.type='button';b.textContent='Váltás a Nagyházra';
        b.addEventListener('click',()=>{valaszt('Nagyház');frissit()});
        tanacs.append(`A Kisházban legfeljebb ${FERO['Kisház']} vendég fér el. `,b);
      }else tanacs.append(`${letszam} vendég a két házban együtt fér el. Küldje el így is a kérést, Boruzs János egyezteti.`);
    };
    const kert=new URLSearchParams(location.search).get('haz');
    if(kert==='nagy'){valaszt('Nagyház');letszam=4}
    $$('[name=haz]').forEach(r=>r.addEventListener('change',frissit));
    $$('[data-lep]').forEach(b=>b.addEventListener('click',()=>{letszam+=+b.dataset.lep;navigator.vibrate?.(8);frissit()}));
    frissit();

    erk.min=iso(new Date());
    tav.min=masnap(erk.min);
    erk.addEventListener('change',()=>{
      if(!erk.value)return;
      tav.min=masnap(erk.value);
      if(tav.value&&tav.value<tav.min)tav.value=tav.min;
    });

    const hiba=(mezo,szoveg)=>{
      $(`#${mezo.id}-h`).textContent=szoveg;
      mezo.setAttribute('aria-invalid',!!szoveg);
      mezo.setAttribute('aria-describedby',mezo.id+'-h');
      return !szoveg;
    };
    const ellenoriz=()=>{
      const nev=$('#nev'), telo=$('#telo');
      const jo=[
        [erk,!erk.value?'Válassza ki az érkezés napját.':erk.value<erk.min?'Ez a nap már elmúlt.':''],
        [tav,!tav.value?'Válassza ki a távozás napját.':erk.value&&tav.value<=erk.value?'A távozás az érkezés utáni nap legyen.':''],
        [nev,nev.value.trim()?'':'Írja be a nevét.'],
        [telo,telo.value.replace(/\D/g,'').length>=8?'':'Írjon be egy telefonszámot, ahol elérjük.']
      ].filter(([m,s])=>!hiba(m,s));
      jo[0]?.[0].focus();
      return !jo.length;
    };
    const level=()=>[
      'Jó napot kívánok!','',`Szeretnék foglalni: ${haz()}`,
      `Érkezés: ${magyar(erk.value)}`,`Távozás: ${magyar(tav.value)}`,`Vendégek: ${letszam} fő`,
      `Név: ${$('#nev').value.trim()}`,`Telefon: ${$('#telo').value.trim()}`,
      ...($('#uz').value.trim()?['',$('#uz').value.trim()]:[])
    ].join('\n');

    urlap.addEventListener('submit',e=>{
      e.preventDefault();
      if(!ellenoriz())return;
      allapot.textContent=`A levél elkészült, a levelezőprogramban küldheti el. Ha nem nyílt meg, írjon ide: ${CIM}`;
      location.href=`mailto:${CIM}?subject=${encodeURIComponent(`Foglalási kérés: ${haz()}, ${magyar(erk.value)}`)}&body=${encodeURIComponent(level())}`;
    });
    $('#sms').addEventListener('click',()=>{
      if(!ellenoriz())return;
      allapot.textContent=`Az SMS elkészült, az üzenetküldőben küldheti el. Számítógépen inkább az e-mailt válassza.`;
      const jel=/iPad|iPhone|Mac/.test(navigator.userAgent)?'&':'?';
      location.href=`sms:${TEL}${jel}body=${encodeURIComponent(level())}`;
    });
    $$('#nev,#telo').forEach((m,i,l)=>m.addEventListener('keydown',e=>{
      if(e.key==='Enter'){e.preventDefault();(l[i+1]||$('#uz')).focus()}
    }));
  }
}
