/* WhiskerHub kış modu
   KIS_MODU: 'otomatik' (1 Aralık - 28/29 Şubat), 'acik' veya 'kapali' */
(() => {
  'use strict';
  const KIS_MODU = 'otomatik';
  const ay = new Date().getMonth();
  if (KIS_MODU === 'kapali' || (KIS_MODU === 'otomatik' && ![11, 0, 1].includes(ay))) return;

  document.body.classList.add('kis');

  const stil = document.createElement('style');
  stil.textContent = `
    body.kis.light-mode{--ink:#1d2a36;--muted:#4b5c6b;--card:rgba(255,255,255,.82);--surface:rgba(255,255,255,.72);--shadow:rgba(40,78,112,.16);
      background:radial-gradient(ellipse at 20% 15%,#f4f9fd 0%,transparent 55%),linear-gradient(180deg,#c9deef 0%,#e6f0f8 100%)}
    body.kis.light-mode .project-card{border-color:#cfe0ee}
    #karKatmani{position:fixed;left:0;top:0;pointer-events:none;z-index:6}
    #karBirikinti{position:absolute;left:0;top:0;pointer-events:none;z-index:3}
    #kardanKucuk{position:absolute;left:24px;bottom:8px;border:0;background:none;padding:0;cursor:pointer;z-index:4;line-height:0}
    #kardanKucuk canvas{width:64px;height:72px;image-rendering:pixelated}
    #kardanPencere{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;gap:28px;padding:20px;overflow:auto;
      background:rgba(160,188,212,.35);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
    body.dark-mode #kardanPencere{background:rgba(10,20,32,.55)}
    #kardanPencere[hidden]{display:none}
    #kardanBuyuk{width:min(352px,70vw,48vh);height:auto;aspect-ratio:32/36;image-rendering:pixelated;flex:none}
    .kardan-panel{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:300px;max-width:100%;padding:16px;border-radius:24px;background:var(--control);border:1px solid var(--line)}
    body.light-mode .kardan-panel{background:rgba(255,255,255,.88)}
    body.dark-mode .kardan-panel{background:rgba(30,46,62,.92)}
    .kardan-panel button{border:1px solid var(--line);background:transparent;color:var(--ink);border-radius:12px;padding:9px 8px;font:600 .8rem system-ui,sans-serif;cursor:pointer}
    body.light-mode .kardan-panel button{border-color:#c3d8ea;background:#fff}
    body.kis .kardan-panel button[aria-pressed="true"]{background:#2f6f8f;border-color:#2f6f8f;color:#fff}
    .kardan-panel .genis{grid-column:1/-1}
    @media(max-width:700px){
      #kardanKucuk{left:12px;bottom:4px}
      #kardanKucuk canvas{width:44px;height:50px}
      #kardanPencere{flex-direction:column;justify-content:flex-start;gap:14px}
      #kardanBuyuk{width:min(256px,70vw,34vh);margin-top:auto}
      .kardan-panel{margin-bottom:auto;padding:12px}
    }
    .kar-sag{display:flex;gap:8px;flex-wrap:wrap}
  `;
  document.head.appendChild(stil);

  /* ---------- süslenebilen piksel kardan adam (32 x 36) ---------- */
  const kutu = document.querySelector('.hub-container');
  const KOYU = '#24303a';

  function cizici(c) {
    const kare = (x, y, w, h, r) => { c.fillStyle = r; c.fillRect(x, y, w, h); };
    const nokta_ = (liste, r) => liste.forEach(([x, y]) => kare(x, y, 1, 1, r));
    const top_ = (cx, cy, r) => {
      for (let y = 0; y < 36; y++) for (let x = 0; x < 32; x++) {
        const dx = x + .5 - cx, dy = y + .5 - cy, d = Math.hypot(dx, dy);
        if (d <= r) kare(x, y, 1, 1, d > r - 1.1 ? '#5f7f9c' : (dx + dy > r * .6 ? '#d3e6f5' : '#ffffff'));
      }
    };
    return { kare, nokta: nokta_, top: top_ };
  }

  // [anahtar, düğme yazısı, grup, çizim]  (aynı gruptan yalnızca biri takılır; sıra çizim sırasıdır)
  const ESYALAR = [
    ['dal', 'Dal kollar', null, p => p.nokta([[8,21],[7,21],[6,20],[5,20],[4,19],[3,18],[2,17],[4,18],[4,17],[5,21],[3,21],
      [23,21],[24,21],[25,20],[26,20],[27,19],[28,18],[29,17],[27,18],[27,17],[26,21],[28,21]], '#6b4a2f')],
    ['zeytin', 'Zeytin göz', 'goz', p => { p.kare(12,10,2,3,'#4a5a22'); p.kare(18,10,2,3,'#4a5a22'); p.nokta([[12,10],[18,10]], '#c9d6a8'); }],
    ['tasgoz', 'Taş göz', 'goz', p => { p.kare(12,10,2,2,KOYU); p.kare(18,10,2,2,KOYU); }],
    ['havuc', 'Havuç burun', null, p => { p.kare(15,12,5,2,'#e8771f'); p.kare(20,13,3,1,'#c95f12'); }],
    ['agiz', 'Taş ağız', null, p => p.nokta([[12,15],[13,16],[15,17],[17,17],[19,16],[20,15]], KOYU)],
    ['dugme', 'Düğmeler', null, p => [22,26,30].forEach(y => p.kare(15,y,2,2,KOYU))],
    ['atki', 'Atkı', 'boyun', p => { p.kare(10,18,12,3,'#b93729'); p.kare(18,21,3,6,'#b93729'); p.kare(18,26,3,1,'#8f2a20'); }],
    ['kurdele', 'Kurdele', 'boyun', p => { p.kare(11,18,3,5,'#e05a86'); p.kare(14,19,1,3,'#e05a86'); p.kare(18,18,3,5,'#e05a86'); p.kare(17,19,1,3,'#e05a86'); p.kare(15,19,2,3,'#a93660'); }],
    ['bere', 'Bere', 'bas', p => { p.kare(11,3,10,4,'#2f6f8f'); p.kare(10,6,12,2,'#24566f'); p.kare(14,1,4,2,'#ffffff'); }],
    ['kova', 'Kova', 'bas', p => { p.kare(11,1,10,6,'#8d9ba8'); p.kare(12,0,8,1,'#8d9ba8'); p.kare(13,2,2,4,'#b9c5cf'); p.kare(9,6,14,2,'#596773'); }],
    ['sapka', 'Şapka', 'bas', p => { p.kare(11,0,10,7,'#2b3440'); p.kare(11,4,10,2,'#b93729'); p.kare(8,7,16,1,'#2b3440'); }],
    ['tac', 'Kedi kulaklı taç', 'bas', p => { p.kare(10,4,12,3,'#f5c542'); p.kare(10,1,3,3,'#f5c542'); p.kare(19,1,3,3,'#f5c542'); p.nokta([[10,0],[21,0],[15,3],[16,3],[13,3],[18,3]], '#f5c542'); p.nokta([[11,2],[20,2]], '#f08cab'); p.kare(10,7,12,1,'#b98a13'); }],
    ['supurge', 'Süpürge', null, p => { for (let y = 16; y < 29; y++) p.kare(29 - (y > 22 ? 1 : 0), y, 1, 1, '#8a5f38'); p.kare(27,28,3,2,'#a9812f'); p.kare(26,30,5,2,'#e3b657'); p.kare(25,32,7,3,'#e3b657'); p.nokta([[26,34],[28,34],[30,34],[28,33]], '#a9812f'); }]
  ];

  let secili = ['dal', 'tasgoz', 'havuc', 'agiz', 'dugme', 'atki', 'bere'];
  try {
    const v = JSON.parse(localStorage.getItem('whiskerKardanAdam'));
    if (Array.isArray(v)) secili = v;
  } catch (e) {}

  const kucuk = document.createElement('button');
  kucuk.type = 'button';
  kucuk.id = 'kardanKucuk';
  kucuk.setAttribute('aria-label', 'Kardan adamı süsle');
  kucuk.title = 'Kardan adamı süsle';
  kucuk.innerHTML = '<canvas width="32" height="36"></canvas>';
  kutu.appendChild(kucuk);

  const pencere = document.createElement('div');
  pencere.id = 'kardanPencere';
  pencere.hidden = true;
  pencere.setAttribute('role', 'dialog');
  pencere.setAttribute('aria-modal', 'true');
  pencere.setAttribute('aria-label', 'Kardan adamı süsle');
  pencere.innerHTML = `
    <canvas id="kardanBuyuk" width="32" height="36"></canvas>
    <div class="kardan-panel">
      ${ESYALAR.map(e => `<button type="button" data-sec="${e[0]}">${e[1]}</button>`).join('')}
      <button type="button" data-sec="">Hepsini çıkar</button>
      <button type="button" class="genis" data-kapat>Tamam</button>
    </div>`;
  document.body.appendChild(pencere);

  const tuvaller = [kucuk.firstChild, pencere.querySelector('#kardanBuyuk')];
  function giydir() {
    for (const t of tuvaller) {
      const c = t.getContext('2d'), p = cizici(c);
      c.clearRect(0, 0, 32, 36);
      p.top(16, 27, 9);
      p.top(16, 13, 7);
      ESYALAR.forEach(e => { if (secili.includes(e[0])) e[3](p); });
    }
    pencere.querySelectorAll('[data-sec]').forEach(el => {
      if (el.dataset.sec) el.setAttribute('aria-pressed', secili.includes(el.dataset.sec));
    });
  }
  function kapat() { pencere.hidden = true; kucuk.focus(); }
  kucuk.addEventListener('click', () => { pencere.hidden = false; pencere.querySelector('[data-kapat]').focus(); });
  document.addEventListener('keydown', olay => { if (olay.key === 'Escape' && !pencere.hidden) kapat(); });
  pencere.addEventListener('click', olay => {
    if (olay.target === pencere || olay.target.closest('[data-kapat]')) { kapat(); return; }
    const d = olay.target.closest('[data-sec]');
    if (!d) return;
    const ad = d.dataset.sec;
    if (!ad) secili = [];
    else if (secili.includes(ad)) secili = secili.filter(x => x !== ad);
    else {
      const grup = ESYALAR.find(e => e[0] === ad)[2];
      if (grup) secili = secili.filter(x => (ESYALAR.find(e => e[0] === x) || [])[2] !== grup);
      secili.push(ad);
    }
    try { localStorage.setItem('whiskerKardanAdam', JSON.stringify(secili)); } catch (e) {}
    giydir();
  });
  giydir();

  /* ---------- kar ---------- */
  const EN_FAZLA = 13;               // kartta birikebilecek en yüksek kar (px)
  const ADIM = 4;                    // birikinti ölçüm aralığı (px)
  const tuval = document.createElement('canvas');
  tuval.id = 'karKatmani';
  tuval.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tuval);
  const g = tuval.getContext('2d');

  // Birikinti sayfanın içinde durur: kaydırınca kartlarla birlikte gider
  const yigin = document.createElement('canvas');
  yigin.id = 'karBirikinti';
  yigin.setAttribute('aria-hidden', 'true');
  kutu.appendChild(yigin);
  const y2 = yigin.getContext('2d');

  const kartlar = [...document.querySelectorAll('.project-card')];
  const birikinti = new Map(kartlar.map(k => [k, []]));
  let taneler = [], W = 0, H = 0, oran = 1;

  const yeni = bastan => ({
    x: Math.random() * W,
    y: bastan ? Math.random() * H : -6,
    v: 24 + Math.random() * 28,
    f: Math.random() * 6.28,
    r: 1.6 + Math.random() * 1.8
  });

  function boyutla() {
    W = document.documentElement.clientWidth;
    H = window.innerHeight;
    oran = Math.min(window.devicePixelRatio || 1, 2);
    tuval.width = W * oran;
    tuval.height = H * oran;
    tuval.style.width = W + 'px';
    tuval.style.height = H + 'px';
    g.setTransform(oran, 0, 0, oran, 0, 0);
    taneler = Array.from({ length: Math.min(60, Math.round(W / 22)) }, () => yeni(true));
  }

  // Kartın yuvarlak köşesine uyan üst kenar
  function egri(x, gen, r) {
    const d = Math.max(0, Math.min(x, gen - x));
    return d >= r ? 0 : r - Math.sqrt(Math.max(0, r * r - (r - d) * (r - d)));
  }

  function yiginCiz(alanlar) {
    const en = kutu.clientWidth, boy = kutu.clientHeight;
    if (yigin.width !== Math.round(en * oran) || yigin.height !== Math.round(boy * oran)) {
      yigin.width = Math.round(en * oran);
      yigin.height = Math.round(boy * oran);
      yigin.style.width = en + 'px';
      yigin.style.height = boy + 'px';
    }
    y2.setTransform(oran, 0, 0, oran, 0, 0);
    y2.clearRect(0, 0, en, boy);
    const c = kutu.getBoundingClientRect();
    for (const { k, r, kose } of alanlar) {
      const h = birikinti.get(k);
      if (!h.some(v => v > .5)) continue;
      const sol = r.left - c.left - kutu.clientLeft, ust = r.top - c.top - kutu.clientTop;
      const x0 = Math.round(sol / ADIM) * ADIM;
      for (let i = 0; i * ADIM < r.width; i++) {
        const yum = ((h[i - 1] || 0) + (h[i] || 0) + (h[i + 1] || 0)) / 3;
        const kat = Math.round(yum / ADIM);
        if (!kat) continue;
        const x = x0 + i * ADIM;
        const taban = Math.round((ust + egri(i * ADIM + ADIM / 2, r.width, kose)) / ADIM) * ADIM;
        y2.fillStyle = '#ffffff';
        y2.fillRect(x, taban - kat * ADIM, ADIM, kat * ADIM);
        y2.fillStyle = '#8fb6da';
        y2.fillRect(x, taban - (kat + 1) * ADIM, ADIM, ADIM);
        y2.fillStyle = '#d5e8f8';
        y2.fillRect(x, taban, ADIM, ADIM);
      }
    }
  }

  let son = 0, acik = true, kare_ = 0;
  function ciz(t) {
    kare_ = 0;
    if (!acik) return;
    const dt = Math.min((t - (son || t)) / 1000, .05);
    son = t;
    g.clearRect(0, 0, W, H);

    const alanlar = kartlar.map(k => ({ k, r: k.getBoundingClientRect(), kose: parseFloat(getComputedStyle(k).borderTopLeftRadius) || 0 }));

    for (let i = 0; i < taneler.length; i++) {
      const s = taneler[i];
      const eski = s.y;
      s.y += s.v * dt;
      s.f += dt;
      s.x += Math.sin(s.f) * 10 * dt;

      let kondu = false;
      for (const { k, r, kose } of alanlar) {
        const x = s.x - r.left;
        if (x < 3 || x > r.width - 3) continue;
        const ust = r.top + egri(x, r.width, kose);
        if (eski < ust && s.y >= ust && Math.random() < .7) {
          const h = birikinti.get(k), c = Math.round(x / ADIM);
          for (let o = -7; o <= 7; o++) {
            const n = c + o;
            if (n >= 0 && n * ADIM <= r.width) h[n] = Math.min(EN_FAZLA, (h[n] || 0) + 2.4 * (1 - Math.abs(o) / 8));
          }
          kondu = true;
          break;
        }
      }
      if (kondu || s.y > H) { taneler[i] = yeni(false); continue; }

      const x = Math.round(s.x / ADIM) * ADIM, y = Math.round(s.y / ADIM) * ADIM;
      const b = s.r > 2.9 ? ADIM * 2 : ADIM;
      g.fillStyle = '#8fb2d1';
      g.fillRect(x, y + ADIM, b, b);
      g.fillStyle = '#ffffff';
      g.fillRect(x, y, b, b);
    }

    yiginCiz(alanlar);
    kare_ = requestAnimationFrame(ciz);
  }

  /* ---------- aç / kapat düğmesi ---------- */
  const tema = document.getElementById('themeToggle');
  const sag = document.createElement('div');
  sag.className = 'kar-sag';
  tema.before(sag);
  const dugme = document.createElement('button');
  dugme.type = 'button';
  dugme.className = 'theme-toggle';
  sag.append(dugme, tema);

  let kayit = null;
  try { kayit = localStorage.getItem('whiskerKar'); } catch (e) {}
  acik = kayit ? kayit === 'acik' : !matchMedia('(prefers-reduced-motion: reduce)').matches;

  function uygula() {
    dugme.textContent = acik ? 'Karı durdur' : 'Karı başlat';
    tuval.hidden = yigin.hidden = !acik;
    son = 0;
    if (acik && !kare_) kare_ = requestAnimationFrame(ciz);
    if (!acik) birikinti.forEach(y => { y.length = 0; });
  }
  dugme.addEventListener('click', () => {
    acik = !acik;
    try { localStorage.setItem('whiskerKar', acik ? 'acik' : 'kapali'); } catch (e) {}
    uygula();
  });

  window.addEventListener('resize', () => {
    const genislikDegisti = document.documentElement.clientWidth !== W;   // telefonda adres çubuğu karı silmesin
    boyutla();
    if (genislikDegisti) birikinti.forEach(y => { y.length = 0; });
  });
  boyutla();
  uygula();
})();
