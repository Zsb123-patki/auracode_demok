/* Abaúj Work Kft – demó interakciók */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TEL = '+36301234567';
  const MAIL = 'info@abaujwork.hu';
  const buzz = () => { try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} };
  const ft = n => Math.round(n).toLocaleString('hu-HU').replace(/\u00a0/g, ' ') + ' Ft';
  const round1k = n => Math.round(n / 1000) * 1000;

  /* Toast */
  const toastEl = $('#toast');
  let tt;
  const toast = msg => { if (!toastEl) return; toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 2400); };

  /* Rezgés koppintásra */
  document.addEventListener('click', e => { if (e.target.closest('.btn,.chip,.tab,.pick button,.mbar a,.mbar button,.rooms-tabs button')) buzz(); });

  /* Mobil menü */
  const burger = $('.burger'), mnav = $('#mnav');
  if (burger && mnav) {
    burger.addEventListener('click', () => {
      const on = !mnav.classList.contains('on');
      mnav.classList.toggle('on', on);
      burger.setAttribute('aria-expanded', on);
      burger.innerHTML = `<svg class="ico ico-l" aria-hidden="true"><use href="#i-${on ? 'close' : 'menu'}"/></svg>`;
      document.body.style.overflow = on ? 'hidden' : '';
    });
  }

  /* SMS linkek: iOS &body=, máshol ?body= */
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const smsHref = body => `sms:${TEL}${ios ? '&' : '?'}body=${encodeURIComponent(body)}`;
  $$('[data-sms]').forEach(a => { a.href = smsHref(a.dataset.sms); });

  /* E-mail másolása */
  $$('.copy-mail').forEach(b => b.addEventListener('click', async () => {
    const m = b.dataset.mail || MAIL;
    try { await navigator.clipboard.writeText(m); toast('E-mail-cím kimásolva: ' + m); }
    catch (e) { toast(m); }
  }));

  /* Előtte–utána csúszka */
  $$('[data-ba]').forEach(ba => {
    const range = $('input', ba);
    let user = false, drag = false, sx = 0, sy = 0, decided = false, horiz = false;
    const set = p => { p = Math.max(0, Math.min(100, p)); ba.style.setProperty('--pos', p + '%'); range.value = p; };
    const fromX = x => { const r = ba.getBoundingClientRect(); set((x - r.left) / r.width * 100); };
    range.style.pointerEvents = 'none';
    range.addEventListener('input', () => { user = true; set(+range.value); });
    ba.addEventListener('pointerdown', e => { drag = true; user = true; decided = e.pointerType === 'mouse'; horiz = decided; sx = e.clientX; sy = e.clientY; if (horiz) { fromX(e.clientX); ba.setPointerCapture(e.pointerId); } });
    ba.addEventListener('pointermove', e => {
      if (!drag) return;
      if (!decided) {
        const dx = Math.abs(e.clientX - sx), dy = Math.abs(e.clientY - sy);
        if (dx + dy < 6) return;
        decided = true; horiz = dx > dy;
        if (horiz) ba.setPointerCapture(e.pointerId); else { drag = false; return; }
      }
      if (horiz) { e.preventDefault(); fromX(e.clientX); }
    });
    const end = e => { if (drag && !decided && e.type === 'pointerup') fromX(e.clientX); drag = false; };
    ba.addEventListener('pointerup', end); ba.addEventListener('pointercancel', () => { drag = false; });
    ba.addEventListener('click', () => range.focus({ preventScroll: true }));
    ba._set = set;
    // egyszeri bemutató mozgás, amikor láthatóvá válik
    if (!reduce && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(en => {
        if (!en[0].isIntersecting) return; io.disconnect();
        const keys = [[0, 50], [700, 24], [1500, 76], [2200, 50]], t0 = performance.now();
        const step = now => {
          if (user) return;
          const t = now - t0; let i = 0; while (i < keys.length - 1 && t > keys[i + 1][0]) i++;
          if (i >= keys.length - 1) { set(50); return; }
          const [a, pa] = keys[i], [b, pb] = keys[i + 1], k = (t - a) / (b - a), e2 = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          set(pa + (pb - pa) * e2); requestAnimationFrame(step);
        };
        setTimeout(() => requestAnimationFrame(step), 400);
      }, { threshold: .5 });
      io.observe(ba);
    }
  });

  /* Hero fülek */
  const hero = $('#hero');
  if (hero) {
    const subs = {
      felujitas: 'Festés, glettelés, burkolás, gipszkarton és fürdőszoba. Egy csapat, egy ár, és a végén mi takarítunk magunk után.',
      takaritas: 'Rendszeres, nagy- és felújítás utáni takarítás. A szereket mi hozzuk, neked csak a kulcsot kell odaadnod.'
    };
    const ba = $('[data-ba]', hero), sub = $('#heroSub'), cta = $('#heroCta');
    // előtöltés
    ['takaritas-elotte', 'takaritas-utana'].forEach(n => { const i = new Image(); i.src = `img/${n}.webp`; });
    $$('.tab', hero).forEach(t => t.addEventListener('click', () => {
      const m = t.dataset.mode;
      $$('.tab', hero).forEach(x => x.setAttribute('aria-selected', x === t));
      hero.dataset.mode = m;
      $('[data-before]', ba).src = `img/${m}-elotte.webp`;
      $('[data-after]', ba).src = `img/${m}-utana.webp`;
      const lbl = m === 'felujitas' ? 'Nappali' : 'Konyha';
      $('[data-before]', ba).alt = lbl + ' előtte (illusztráció)';
      $('[data-after]', ba).alt = lbl + ' utána (illusztráció)';
      sub.textContent = subs[m];
      cta.href = 'arajanlat.html?szolg=' + m;
    }));
  }

  /* Húzható sávok pöttyei */
  $$('.swipe[data-dots]').forEach(sw => {
    const dots = document.getElementById(sw.dataset.dots); if (!dots) return;
    const items = [...sw.children];
    items.forEach((_, i) => { const d = document.createElement('i'); if (!i) d.className = 'on'; dots.appendChild(d); });
    const io = new IntersectionObserver(en => {
      en.forEach(x => { if (x.isIntersecting) { const i = items.indexOf(x.target); [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i)); } });
    }, { root: sw, threshold: .6 });
    items.forEach(it => io.observe(it));
  });

  /* Duotone kártyák mobilon: középen színesek */
  if (matchMedia('(hover: none)').matches) {
    const io = new IntersectionObserver(en => en.forEach(x => x.target.classList.toggle('on', x.isIntersecting)), { rootMargin: '-35% 0px -35% 0px' });
    $$('.card').forEach(c => io.observe(c));
  }

  /* Szűrő (felújítás) */
  const fchips = $$('[data-filter]');
  fchips.forEach(c => c.addEventListener('click', () => {
    const f = c.dataset.filter;
    fchips.forEach(x => x.setAttribute('aria-pressed', x === c));
    $$('#workCards .card').forEach(card => { card.hidden = !(f === 'all' || card.dataset.cat === f); });
  }));

  /* Helyiség fülek (takarítás) */
  const rtabs = $$('[data-room]');
  rtabs.forEach(t => t.addEventListener('click', () => {
    rtabs.forEach(x => x.setAttribute('aria-selected', x === t));
    $$('[data-room-panel]').forEach(p => { p.hidden = p.dataset.roomPanel !== t.dataset.room; });
    t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* GYIK: egyszerre csak egy nyitva */
  const dets = $$('.faq details');
  dets.forEach(d => d.addEventListener('toggle', () => { if (d.open) dets.forEach(o => { if (o !== d) o.open = false; }); }));

  /* GYIK témasín */
  const rail = $('#rail');
  if (rail) {
    const chips = $$('[data-rail]', rail);
    const mark = id => chips.forEach(c => {
      const on = c.dataset.rail === id; c.classList.toggle('on', on);
      if (on) rail.scrollTo({ left: c.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
    });
    chips.forEach(c => c.addEventListener('click', e => {
      e.preventDefault(); const el = document.getElementById(c.dataset.rail);
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); mark(c.dataset.rail);
      const first = el.nextElementSibling && el.nextElementSibling.querySelector('details'); if (first) first.open = true;
    }));
    const io = new IntersectionObserver(en => en.forEach(x => { if (x.isIntersecting) mark(x.target.id); }), { rootMargin: '-160px 0px -60% 0px' });
    $$('.faq-cat').forEach(h => io.observe(h));
  }

  /* ===== Díjszabás (minta) ===== */
  const RATE = {
    F: { festes: [5100, 'Festés'], glett: [9700, 'Glettelés + festés'], burkolas: [2550, 'Burkolás'], gipszkarton: [1600, 'Gipszkarton'] },
    FIX: { furdo: [650000, 1100000, 'Fürdőszoba'], javitas: [18000, 40000, 'Apró javítások'] },
    T: { rendszeres: [0, 'Rendszeres takarítás'], nagytakaritas: [450, 'Nagytakarítás'], 'felujitas-utani': [650, 'Felújítás utáni takarítás'], koltozes: [500, 'Költözéses takarítás'] },
    X: { ablak: [12000, 'Ablakok'], suto: [6000, 'Sütő'], huto: [4000, 'Hűtő'], erkely: [5000, 'Erkély'] }
  };
  const estimate = ({ szolg, m2, F = [], T = '', X = [] }) => {
    const rows = []; let lo = 0, hi = 0;
    const add = (name, a, b) => { rows.push([name, a, b]); lo += a; hi += b; };
    if (szolg === 'felujitas' || szolg === 'mindketto') {
      F.forEach(k => {
        if (RATE.F[k]) { const v = RATE.F[k][0] * m2; add(RATE.F[k][1], v * .85, v * 1.2); }
        if (RATE.FIX[k]) add(RATE.FIX[k][2], RATE.FIX[k][0], RATE.FIX[k][1]);
      });
    }
    if (szolg === 'takaritas' || szolg === 'mindketto') {
      const t = T || (szolg === 'mindketto' ? 'felujitas-utani' : '');
      if (t === 'rendszeres') { const v = Math.max(3, m2 / 20) * 4000; add('Rendszeres takarítás / alkalom', v * .9, v * 1.15); }
      else if (RATE.T[t]) { const v = Math.max(t === 'nagytakaritas' ? 25000 : 30000, RATE.T[t][0] * m2); add(RATE.T[t][1], v * .9, v * 1.2); }
      X.forEach(k => RATE.X[k] && add(RATE.X[k][1], RATE.X[k][0] * .8, RATE.X[k][0] * 1.2));
    }
    return { rows, lo: round1k(lo), hi: round1k(hi) };
  };

  /* Mini kvíz a főoldalon */
  const mq = $('#miniQuiz');
  if (mq) {
    let s = '';
    const show = n => { ['#mq1', '#mq2', '#mq3'].forEach((id, i) => { $(id).hidden = i !== n - 1; }); $('#mqBar').style.width = (n * 33.4) + '%'; };
    $$('[data-mq]', mq).forEach(b => b.addEventListener('click', () => { s = b.dataset.mq; $$('[data-mq]', mq).forEach(x => x.setAttribute('aria-pressed', x === b)); setTimeout(() => show(2), 180); }));
    $$('[data-m2]', mq).forEach(b => b.addEventListener('click', () => {
      const m2 = +b.dataset.m2;
      const e = s === 'felujitas' ? estimate({ szolg: s, m2, F: ['festes'] }) : estimate({ szolg: s, m2, T: 'nagytakaritas' });
      $('#mqTitle').textContent = s === 'felujitas' ? `Tisztasági festés, ${m2} m²` : `Nagytakarítás, ${m2} m²`;
      $('#mqSum').textContent = `${ft(e.lo)} – ${ft(e.hi)}`;
      $('#mqNote').textContent = s === 'felujitas' ? 'Munkadíj, anyag nélkül. Minta díjszabás.' : 'Szerekkel és eszközökkel együtt. Minta díjszabás.';
      $('#mqGo').href = `arajanlat.html?szolg=${s}&m2=${m2}&munka=${s === 'felujitas' ? 'festes' : 'nagytakaritas'}`;
      show(3);
    }));
    $('#mqReset').addEventListener('click', () => { s = ''; $$('[data-mq]', mq).forEach(x => x.setAttribute('aria-pressed', 'false')); show(1); });
  }

  /* ===== Ajánlatkérő ===== */
  const wiz = $('#wiz');
  if (wiz) {
    const steps = $$('.wstep', wiz), N = steps.length;
    let cur = 1;
    const q = new URLSearchParams(location.search);
    const val = n => { const el = wiz.querySelector(`input[name="${n}"]:checked`); return el ? el.value : ''; };
    const vals = n => $$(`input[name="${n}"]:checked`, wiz).map(x => x.value);
    const extras = () => $$('#extras [aria-pressed="true"]').map(b => b.dataset.extra);
    const m2 = $('#m2'), m2o = $('#m2Out');

    // előtöltés URL-ből („Ezt kérem” gombok)
    const pre = q.get('szolg');
    if (pre) { const r = $(`#szolg-${pre}`); if (r) r.checked = true; }
    if (q.get('m2')) { m2.value = q.get('m2'); }
    const munka = q.get('munka');
    if (munka) { const f = $(`#munkaF-${munka}`) || $(`#munkaT-${munka}`); if (f) f.checked = true; if (munka === 'ablak') { const t = $('#munkaT-nagytakaritas'); t.checked = true; $('[data-extra="ablak"]').setAttribute('aria-pressed', 'true'); } if (munka === 'iroda') { $('#tipus-iroda').checked = true; $('#munkaT-nagytakaritas').checked = true; } }
    if (q.get('telepules')) $('#telepules').value = q.get('telepules');
    if (!val('tipus')) $('#tipus-lakas').checked = true;

    const groups = () => {
      const s = val('szolg');
      $('#grpF').hidden = s === 'takaritas';
      $('#grpT').hidden = s === 'felujitas';
      $('#grpT').style.marginTop = s === 'mindketto' ? '28px' : '0';
      $('#grpTh').textContent = s === 'mindketto' ? 'Utána milyen takarítás legyen?' : 'Milyen takarítás legyen?';
    };

    const data = () => ({ szolg: val('szolg'), m2: +m2.value, F: vals('munkaF'), T: val('munkaT'), X: extras() });
    const render = () => {
      m2o.textContent = m2.value + ' m²';
      const d = data();
      const list = $('#estList');
      const we = $('#wzEst'); we.hidden = true;
      if (!d.szolg) { $('#estSum').textContent = 'Válassz szolgáltatást'; list.innerHTML = ''; return; }
      const e = estimate(d);
      if (!e.rows.length) { $('#estSum').textContent = 'Jelöld be a munkákat'; list.innerHTML = `<li><span>Alapterület</span><span>${d.m2} m²</span></li>`; return; }
      $('#estSum').textContent = `${ft(e.lo)} – ${ft(e.hi)}`;
      we.hidden = false; we.innerHTML = `<span>Minta becslés</span><b>${ft(e.lo)} – ${ft(e.hi)}</b>`;
      list.innerHTML = `<li><span>Alapterület</span><span>${d.m2} m²</span></li>` + e.rows.map(r => `<li><span>${r[0]}</span><span>${ft(round1k(r[1]))}-tól</span></li>`).join('');
    };

    const progress = () => {
      // kitöltöttség: lépések + kötelező mezők
      let p = (cur - 1) / N;
      if (cur === N) { const f = ($('#nev').value.trim() ? 1 : 0) + (phoneOk($('#tel').value) ? 1 : 0); p += f / 2 / N; }
      if ($('#done').classList.contains('on')) p = 1;
      const pct = Math.round(p * 100);
      const arc = $('#mbArc'); if (arc) { arc.style.strokeDashoffset = 100.5 * (1 - p); $('#mbPct').textContent = pct + '%'; }
    };

    const phoneOk = v => /^\+?[0-9 ()\/-]{8,}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 9;
    const mailOk = v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
    const mark = (id, bad) => $(id).classList.toggle('err', bad);
    const check = n => {
      if (n === 1) { const bad = !val('szolg'); $('#e1').hidden = !bad; return !bad; }
      if (n === 3) {
        const s = val('szolg'), d = data();
        const ok = (s === 'felujitas' ? d.F.length : s === 'takaritas' ? !!d.T : (d.F.length || d.T));
        $('#e3').hidden = !!ok; return !!ok;
      }
      if (n === 4) { const bad = !$('#telepules').value.trim(); mark('#fTel', bad); if (bad) $('#telepules').focus(); return !bad; }
      if (n === 5) {
        const b1 = !$('#nev').value.trim(), b2 = !phoneOk($('#tel').value), b3 = !mailOk($('#email').value);
        mark('#fNev', b1); mark('#fPhone', b2); mark('#fMail', b3);
        const first = b1 ? '#nev' : b2 ? '#tel' : b3 ? '#email' : null; if (first) $(first).focus();
        return !(b1 || b2 || b3);
      }
      return true;
    };

    const go = (n, still) => {
      cur = Math.max(1, Math.min(N, n));
      steps.forEach(s => s.classList.toggle('on', +s.dataset.step === cur));
      $('#wzLbl').textContent = `${cur}. lépés / ${N}`;
      $('#wzName').textContent = steps[cur - 1].dataset.name;
      $('#wzBar').style.width = (cur / N * 100) + '%';
      $('#wzBack').disabled = cur === 1;
      $('#wzNext').hidden = cur === N;
      if (cur === 3) groups();
      const mbN = $('#mbNext');
      if (mbN) mbN.innerHTML = cur === N ? 'Küldés <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg>' : 'Tovább <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg>';
      const mbB = $('#mbBack'); if (mbB) mbB.disabled = cur === 1, mbB.style.opacity = cur === 1 ? .4 : 1;
      progress(); render();
      const top = wiz.getBoundingClientRect().top + scrollY - 90;
      if (!still && Math.abs(scrollY - top) > 40) scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    };
    const next = () => { if (check(cur)) go(cur + 1); };
    $('#wzNext').addEventListener('click', next);
    $('#wzBack').addEventListener('click', () => go(cur - 1));

    // választáskor automatikus továbblépés az 1. lépésnél
    $$('input[name="szolg"]', wiz).forEach(r => r.addEventListener('change', () => { $('#e1').hidden = true; render(); setTimeout(() => { if (cur === 1) go(2); }, 260); }));
    wiz.addEventListener('change', () => { render(); progress(); if (cur === 3) $('#e3').hidden = true; });
    m2.addEventListener('input', render);
    $$('#extras .chip').forEach(c => c.addEventListener('click', () => { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); render(); }));
    ['#nev', '#tel', '#email', '#telepules'].forEach(s => $(s).addEventListener('input', () => { $(s).closest('.field').classList.remove('err'); progress(); }));

    // Enter: következő mező
    wiz.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.target.tagName === 'TEXTAREA' && !e.ctrlKey) return;
      e.preventDefault();
      const f = $$('.wstep.on input:not([type=radio]):not([type=checkbox]):not([type=range]), .wstep.on textarea', wiz);
      const i = f.indexOf(e.target);
      if (i > -1 && i < f.length - 1) f[i + 1].focus(); else if (cur < N) next(); else e.target.blur();
    });

    const LBL = { felujitas: 'Felújítás', takaritas: 'Takarítás', mindketto: 'Felújítás és utána takarítás', lakas: 'lakás', haz: 'családi ház', iroda: 'iroda/üzlet', mihamarabb: 'mihamarabb (1–2 hét)', honap: 'egy hónapon belül', raerek: 'ráér, tájékozódik' };
    const message = () => {
      const d = data(), e = estimate(d);
      const fl = d.F.map(k => (RATE.F[k] || RATE.FIX[k]).slice(-1)[0]);
      const tl = d.T ? RATE.T[d.T][1] : '';
      const xl = d.X.map(k => RATE.X[k][1]);
      return [
        'Szia! Ajánlatot kérnék az Abaúj Work-től.',
        `Szolgáltatás: ${LBL[d.szolg] || '-'}`,
        `Ingatlan: ${LBL[val('tipus')] || '-'}, kb. ${d.m2} m²`,
        fl.length ? `Felújítás: ${fl.join(', ')}` : '',
        tl ? `Takarítás: ${tl}${xl.length ? ' + ' + xl.join(', ') : ''}` : '',
        `Település: ${$('#telepules').value.trim()}`,
        `Mikor: ${LBL[val('mikor')] || 'nem adta meg'}`,
        $('#megj').value.trim() ? `Megjegyzés: ${$('#megj').value.trim()}` : '',
        `Név: ${$('#nev').value.trim()}`,
        `Telefon: ${$('#tel').value.trim()}`,
        $('#email').value.trim() ? `E-mail: ${$('#email').value.trim()}` : '',
        e.rows.length ? `Becslés az oldalon: ${ft(e.lo)} – ${ft(e.hi)}` : ''
      ].filter(Boolean).join('\n');
    };
    const finish = () => {
      setTimeout(() => {
        steps.forEach(s => s.classList.remove('on'));
        $('#done').classList.add('on'); $('#wzNav').hidden = true;
        $('#wzLbl').textContent = 'Kész'; $('#wzName').textContent = 'Elküldve'; $('#wzBar').style.width = '100%';
        const mb = $('#mbar'); if (mb) mb.innerHTML = `<a href="tel:${TEL}"><svg class="ico" aria-hidden="true"><use href="#i-phone"/></svg>Hívás</a><a class="go" href="index.html">Főoldal</a>`;
        progress();
      }, 600);
    };
    const send = how => {
      if (!check(5)) { toast('Nézd át a pirossal jelölt mezőket.'); return; }
      const body = message();
      if (how === 'mail') location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Ajánlatkérés – ' + (LBL[val('szolg')] || ''))}&body=${encodeURIComponent(body)}`;
      else location.href = smsHref(body);
      finish();
    };
    $('#sendMail').addEventListener('click', () => send('mail'));
    $('#sendSms').addEventListener('click', () => send('sms'));

    // átalakuló alsó sáv
    const mbN = $('#mbNext'), mbB = $('#mbBack');
    if (mbN) mbN.addEventListener('click', () => { if (cur === N) send('sms'); else next(); });
    if (mbB) mbB.addEventListener('click', () => go(cur - 1));
    $('#mbRing') && $('#mbRing').addEventListener('click', () => toast(`${cur}. lépés az 5-ből`));

    // ha URL-ből jött szolgáltatás, kezdjünk a 2. lépésnél
    groups(); render(); go(pre ? 2 : 1, !pre);
  }
})();
