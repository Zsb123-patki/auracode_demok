/* Balázs Tetőfedés – demó szkriptek */
(() => {
  const PHONE = '+36300000000';            // helykitöltő
  const PHONE_TXT = '+36 30 000 0000';
  const EMAIL = 'info@balazs-tetofedes.hu'; // helykitöltő
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const buzz = () => { try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const smsHref = (body) => 'sms:' + PHONE + (isIOS ? '&' : '?') + 'body=' + encodeURIComponent(body);
  const ft = (n) => Math.round(n).toLocaleString('hu-HU').replace(/\u00a0/g, ' ') + ' Ft';
  const round10k = (n) => Math.round(n / 10000) * 10000;

  /* toast */
  const toast = (txt) => {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = '<i class="ico i-check"></i>' + txt;
    t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2400);
  };

  /* telefon / sms / e-mail linkek kitöltése */
  $$('[data-tel]').forEach(a => { a.href = 'tel:' + PHONE; });
  $$('[data-tel-txt]').forEach(el => { el.textContent = PHONE_TXT; });
  $$('[data-mail-txt]').forEach(el => { el.textContent = EMAIL; });
  $$('[data-sms]').forEach(a => { a.href = smsHref(a.dataset.sms || 'Szia! Tetővel kapcsolatban keresnélek.'); });
  $$('[data-copy-mail]').forEach(b => b.addEventListener('click', async () => {
    buzz();
    try { await navigator.clipboard.writeText(EMAIL); toast('E-mail cím kimásolva'); }
    catch (e) { toast(EMAIL); }
  }));
  $$('.btn, .chip, .seg, .icon-btn, .dock a, .dock button').forEach(el => el.addEventListener('pointerdown', buzz, { passive: true }));

  /* fejléc: tömör háttér a hero után (IntersectionObserver, nincs scroll esemény) */
  const top = $('.top');
  const sentinel = $('[data-hero-end]');
  if (top && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => top.classList.toggle('solid', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(sentinel);
  } else if (top && !sentinel) top.classList.add('solid');

  /* menü */
  const drawer = $('.drawer');
  $$('[data-menu]').forEach(b => b.addEventListener('click', () => {
    const open = !drawer.classList.contains('open');
    drawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    $$('[data-menu]').forEach(x => x.setAttribute('aria-expanded', open));
  }));

  /* HERO tetőváltó */
  const hero = $('.hero[data-switch]');
  if (hero) {
    const figs = $$('.hero-media figure', hero);
    const chips = $$('.chip', hero);
    const info = $('.picker-info', hero);
    const DUR = 2600;
    hero.style.setProperty('--dur', DUR + 'ms');
    let i = 0, timer = null;
    const show = (n) => {
      i = (n + figs.length) % figs.length;
      figs.forEach((f, k) => f.classList.toggle('on', k === i));
      chips.forEach((c, k) => { c.classList.toggle('on', k === i); c.setAttribute('aria-pressed', k === i); const b = c.querySelector('.bar'); if (b) { b.style.animation = 'none'; b.offsetWidth; b.style.animation = ''; } });
      const c = chips[i];
      info.innerHTML = '<div><strong>' + c.dataset.title + '</strong><br><span>' + c.dataset.text + '</span></div><em>' + c.dataset.life + '</em>';
      const strip = c.parentElement;
      if (strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: c.offsetLeft - 14, behavior: reduce ? 'auto' : 'smooth' });
    };
    const play = () => { if (reduce) { hero.classList.add('paused'); return; } stop(); hero.classList.remove('paused'); timer = setInterval(() => show(i + 1), DUR); };
    const stop = () => { clearInterval(timer); timer = null; };
    chips.forEach((c, k) => c.addEventListener('click', () => { show(k); stop(); hero.classList.add('paused'); clearTimeout(hero._r); hero._r = setTimeout(() => { hero._r = null; play(); }, 6000); }));
    // ne fusson, ha nem látszik
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!timer && !hero._r) play(); } else stop(); }, { threshold: .2 }).observe(hero);
    show(0); play();
  }

  /* húzható sávok lapozópöttyei */
  $$('.swipe').forEach(sw => {
    const dots = sw.nextElementSibling && sw.nextElementSibling.classList.contains('dots') ? sw.nextElementSibling : null;
    if (!dots) return;
    const items = [...sw.children];
    dots.insertAdjacentHTML('afterbegin', items.map(() => '<i></i>').join(''));
    const ds = $$('i', dots);
    ds[0] && ds[0].classList.add('on');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const k = items.indexOf(e.target); ds.forEach((d, j) => d.classList.toggle('on', j === k)); } }), { root: sw, threshold: .6 });
    items.forEach(it => io.observe(it));
  });

  /* kártya érintésre színes */
  $$('.card').forEach(c => c.addEventListener('touchstart', () => { $$('.card.tapped').forEach(x => x !== c && x.classList.remove('tapped')); c.classList.add('tapped'); }, { passive: true }));

  /* folyamat fülek */
  const steps = $('.steps');
  if (steps) {
    const tabs = $$('.step-tab', steps), panels = $$('.step-panel', steps), big = $('.step-big', steps);
    tabs.forEach((t, k) => t.addEventListener('click', () => {
      tabs.forEach((x, j) => { x.classList.toggle('on', j === k); x.setAttribute('aria-selected', j === k); });
      panels.forEach((p, j) => p.hidden = j !== k);
      big.textContent = String(k + 1).padStart(2, '0');
    }));
  }

  /* árazás (MINTA ADAT) */
  const MAT = {
    cserep: { name: 'Égetett agyagcserép', m2: [18000, 27000] },
    beton: { name: 'Betoncserép', m2: [15000, 22000] },
    lemez: { name: 'Fémlemez (korcolt / cserepes)', m2: [17000, 29000] },
    zsindely: { name: 'Bitumenes zsindely', m2: [16000, 24000] }
  };
  const WORK = { uj: 'Új tető fedése', felujitas: 'Tetőcsere / átfedés', javitas: 'Javítás, beázás' };
  const SHAPE = { nyereg: ['Nyeregtető', 1], sator: ['Sátortető', 1.04], osszetett: ['Összetett tető', 1.14] };
  const roofArea = (base, shape, slope) => base * 1.12 * SHAPE[shape][1] / Math.cos(slope * Math.PI / 180);
  const estimate = (o) => {
    const area = roofArea(o.base, o.shape, o.slope);
    const m = MAT[o.mat].m2;
    let lo, hi; const parts = [];
    if (o.work === 'javitas') {
      const aff = area * .15;
      lo = 25000 + aff * 8000; hi = 25000 + aff * 14000;
      parts.push(['Érintett felület (becslés)', Math.round(aff) + ' m²']);
    } else {
      lo = area * m[0]; hi = area * m[1];
      if (o.work === 'felujitas') { lo += area * 2500; hi += area * 4000; parts.push(['Régi fedés bontása', 'benne']); }
    }
    const per = 4.2 * Math.sqrt(o.base);
    if (o.gutter) { lo += per * 9000; hi += per * 14000; parts.push(['Ereszcsatorna', Math.round(per) + ' fm']); }
    if (o.windows) { lo += o.windows * 190000; hi += o.windows * 320000; parts.push(['Tetőablak', o.windows + ' db']); }
    if (o.chimney) { lo += 60000; hi += 110000; parts.push(['Kéményszegély', 'igen']); }
    return { area, lo: round10k(lo), hi: round10k(hi), parts };
  };

  /* főoldali mini kalkulátor */
  const mini = $('.mini');
  if (mini) {
    const r = $('input[type=range]', mini), out = $('output', mini), res = $('[data-res]', mini), link = $('[data-link]', mini);
    let mat = 'cserep';
    const upd = () => {
      out.textContent = r.value + ' m²';
      const e = estimate({ base: +r.value, shape: 'nyereg', slope: 38, mat, work: 'uj' });
      res.textContent = (e.lo / 1e6).toFixed(1).replace('.', ',') + '–' + (e.hi / 1e6).toFixed(1).replace('.', ',') + ' M Ft';
      link.href = 'kalkulator.html?alap=' + r.value + '&anyag=' + mat;
    };
    $$('.seg', mini).forEach(s => s.addEventListener('click', () => { $$('.seg', mini).forEach(x => x.classList.toggle('on', x === s)); mat = s.dataset.mat; upd(); }));
    r.addEventListener('input', upd); upd();
  }

  /* témasín (szolgáltatások) – aktív elem IntersectionObserverrel */
  const rail = $('.rail');
  if (rail && 'IntersectionObserver' in window) {
    const links = $$('a', rail);
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { const a = map.get(e.target.id); if (!a) return; links.forEach(x => x.classList.toggle('on', x === a)); const s = a.parentElement; s.scrollTo({ left: a.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' }); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((a, id) => { const el = document.getElementById(id); el && io.observe(el); });
  }

  /* GYIK – egyszerre egy nyitva */
  $$('.faq').forEach(f => $$('details', f).forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('details', f).forEach(x => x !== d && (x.open = false)); })));

  /* anyag szűrő */
  const filters = $('.filters');
  if (filters) {
    $$('button', filters).forEach(b => b.addEventListener('click', () => {
      $$('button', filters).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      const f = b.dataset.f;
      $$('.mat').forEach(m => m.hidden = f !== 'mind' && !m.dataset.tags.split(' ').includes(f));
    }));
  }

  /* KALKULÁTOR oldal */
  const form = $('#calc');
  if (form) {
    const q = new URLSearchParams(location.search);
    const setRadio = (name, val) => { const el = form.querySelector('input[name="' + name + '"][value="' + val + '"]'); if (el) el.checked = true; };
    if (q.get('anyag')) setRadio('anyag', q.get('anyag'));
    if (q.get('munka')) setRadio('munka', q.get('munka'));
    if (q.get('alap')) form.alap.value = Math.min(400, Math.max(20, +q.get('alap') || 120));
    if (q.get('szolg')) form.megjegyzes.value = 'Érdeklődöm: ' + q.get('szolg') + '. ';
    const win = $('[data-win] output', form);
    let windows = 0;
    $$('[data-win] button', form).forEach(b => b.addEventListener('click', () => { windows = Math.max(0, Math.min(8, windows + (+b.dataset.d))); win.textContent = windows; calc(); }));
    const val = (n) => (form.querySelector('input[name="' + n + '"]:checked') || {}).value;
    const sum = $('.summary');
    const calc = () => {
      const base = Math.min(400, Math.max(20, +form.alap.value || 0));
      $('[data-alap-out]').textContent = (+form.alap.value || 0) + ' m²';
      form.alapr.value = base;
      const o = { base, shape: val('forma'), slope: +val('hajlas'), mat: val('anyag'), work: val('munka'), gutter: form.eresz.checked, chimney: form.kemeny.checked, windows };
      const e = estimate(o);
      $('[data-price]', sum).innerHTML = '<span>' + ft(e.lo).replace(' Ft', '') + ' –</span> <span>' + ft(e.hi) + '</span>';
      $('[data-list]', sum).innerHTML = [['Munka', WORK[o.work]], ['Anyag', MAT[o.mat].name], ['Tetőforma', SHAPE[o.shape][0] + ', ' + o.slope + '°'], ['Becsült tetőfelület', Math.round(e.area) + ' m²'], ...e.parts].map(p => '<li><span>' + p[0] + '</span><span>' + p[1] + '</span></li>').join('');
      const dp = $('[data-dock-price]'); if (dp) dp.textContent = '≈ ' + (e.lo / 1e6).toFixed(1).replace('.', ',') + '–' + (e.hi / 1e6).toFixed(1).replace('.', ',') + ' M Ft';
      form._est = { o, e };
      return form._est;
    };
    form.alapr.addEventListener('input', () => { form.alap.value = form.alapr.value; calc(); });
    form.addEventListener('input', (ev) => { if (ev.target.name !== 'alapr') calc(); ringUpd(); });
    form.addEventListener('change', () => { calc(); ringUpd(); });
    calc();

    // Enter: következő mező
    const order = ['nev', 'tel', 'email', 'telepules', 'megjegyzes'];
    order.forEach((n, k) => form[n] && form[n].addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && n !== 'megjegyzes') { e.preventDefault(); const nx = form[order[k + 1]]; nx ? nx.focus() : null; }
    }));

    const rules = {
      nev: v => v.trim().length >= 3,
      tel: v => v.replace(/\D/g, '').length >= 9,
      email: v => v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
      telepules: v => v.trim().length >= 2,
      alap: v => +v >= 20 && +v <= 400
    };
    const check = (n) => { const ok = rules[n](form[n].value); form[n].closest('.field').classList.toggle('err', !ok); form[n].setAttribute('aria-invalid', !ok); return ok; };
    Object.keys(rules).forEach(n => form[n].addEventListener('blur', () => { if (form[n].value) check(n); }));
    const req = ['nev', 'tel', 'telepules'];
    const ring = $('.dock .ring');
    const ringUpd = () => {
      if (!ring) return;
      const done = req.filter(n => rules[n](form[n].value)).length;
      const pct = done / req.length;
      $('circle.p', ring).style.strokeDashoffset = 113 * (1 - pct);
      $('b', ring).textContent = done + '/' + req.length;
    };
    ringUpd();
    const body = () => {
      const { o, e } = calc();
      return [
        'Ajánlatkérés – Balázs Tetőfedés', '',
        'Név: ' + form.nev.value.trim(), 'Telefon: ' + form.tel.value.trim(), form.email.value.trim() ? 'E-mail: ' + form.email.value.trim() : null,
        'Település: ' + form.telepules.value.trim(), 'Mikorra: ' + form.mikor.value, '',
        'Munka: ' + WORK[o.work], 'Anyag: ' + MAT[o.mat].name, 'Tető: ' + SHAPE[o.shape][0] + ', ' + o.slope + '°, alapterület ' + o.base + ' m² (kb. ' + Math.round(e.area) + ' m² tetőfelület)',
        'Ereszcsatorna: ' + (o.gutter ? 'igen' : 'nem') + ', tetőablak: ' + o.windows + ' db, kéményszegély: ' + (o.chimney ? 'igen' : 'nem'),
        'Becsült ár (kalkulátor): ' + ft(e.lo) + ' – ' + ft(e.hi), '',
        form.megjegyzes.value.trim() ? 'Megjegyzés: ' + form.megjegyzes.value.trim() : null
      ].filter(x => x !== null).join('\n');
    };
    const err = $('.form-err');
    const validate = () => {
      const bad = Object.keys(rules).filter(n => !check(n));
      if (bad.length) {
        err.textContent = 'Nézd át a pirossal jelölt mezőket: ' + bad.map(n => form[n].closest('.field').querySelector('label').textContent.replace(' *', '')).join(', ') + '.';
        err.classList.add('show');
        form[bad[0]].focus({ preventScroll: true });
        form[bad[0]].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
        return false;
      }
      err.classList.remove('show'); return true;
    };
    const sendMail = () => { if (!validate()) return; location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Ajánlatkérés tetőre – ' + form.telepules.value.trim()) + '&body=' + encodeURIComponent(body()); toast('Megnyílt a leveleződ, csak küldd el'); };
    const sendSms = () => { if (!validate()) return; location.href = smsHref(body()); };
    form.addEventListener('submit', (e) => { e.preventDefault(); sendMail(); });
    $$('[data-send-sms]').forEach(b => b.addEventListener('click', sendSms));
    $$('[data-send-mail]').forEach(b => b.addEventListener('click', sendMail));
    // alsó sáv átalakul az adatoknál
    const dock = $('.dock'), contactFs = $('#adatok');
    if (dock && contactFs && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => dock.classList.toggle('form', e.isIntersecting), { rootMargin: '0px 0px -20% 0px' }).observe(contactFs);
  }

  /* visszahívás űrlap (kapcsolat) */
  const cb = $('#visszahivas');
  if (cb) {
    const ok = { nev: v => v.trim().length >= 3, tel: v => v.replace(/\D/g, '').length >= 9 };
    const chk = n => { const g = ok[n](cb[n].value); cb[n].closest('.field').classList.toggle('err', !g); cb[n].setAttribute('aria-invalid', !g); return g; };
    cb.nev.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); cb.tel.focus(); } });
    const txt = () => 'Visszahívást kérek.\nNév: ' + cb.nev.value.trim() + '\nTelefon: ' + cb.tel.value.trim() + '\nTéma: ' + cb.tema.value + '\nMikor hívjatok: ' + cb.ido.value;
    const go = (how) => {
      const bad = Object.keys(ok).filter(n => !chk(n));
      if (bad.length) { cb[bad[0]].focus(); return; }
      if (how === 'sms') location.href = smsHref(txt());
      else { location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Visszahívás kérés') + '&body=' + encodeURIComponent(txt()); toast('Megnyílt a leveleződ, csak küldd el'); }
    };
    cb.addEventListener('submit', e => { e.preventDefault(); go('mail'); });
    $('[data-cb-sms]').addEventListener('click', () => go('sms'));
  }
})();
