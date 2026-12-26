/* WhiskerAI sohbet düğmesi (sağ alt) */
(() => {
  'use strict';
  const ADRES = 'https://whiskerai.whiskerhub.workers.dev';   // Worker adresini tırnakların arasına yapıştır

  if (!ADRES) return;   // adres yazılmadan düğme görünmez

  const stil = document.createElement('style');
  stil.textContent = `
    #waDugme{position:fixed;right:16px;bottom:16px;z-index:25;background:#2f6f8f;color:#fff;border:0;border-radius:8px;padding:12px 16px;font:700 .9rem system-ui,sans-serif;cursor:pointer;box-shadow:4px 4px 0 rgba(0,0,0,.25)}
    #waPencere{position:fixed;right:16px;bottom:72px;z-index:25;width:min(340px,calc(100vw - 32px));height:min(440px,70vh);display:flex;flex-direction:column;background:#fff;color:#1d2a36;border:3px solid #2f6f8f;border-radius:10px;box-shadow:6px 6px 0 rgba(0,0,0,.25);font:.9rem system-ui,sans-serif}
    #waPencere[hidden]{display:none}
    #waBaslik{background:#2f6f8f;color:#fff;padding:10px 12px;font-weight:700}
    #waBaslik small{display:block;font-weight:400;opacity:.85}
    #waAkis{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
    #waAkis p{margin:0;padding:8px 11px;border-radius:10px;max-width:85%;white-space:pre-wrap;overflow-wrap:anywhere;background:#e8f1f9}
    #waAkis p.ben{align-self:flex-end;background:#2f6f8f;color:#fff}
    #waForm{display:flex;gap:8px;padding:10px;border-top:1px solid #cfe0ee}
    #waForm input{flex:1;min-width:0;font-size:16px;padding:8px;border:1px solid #9fbdd8;border-radius:6px}
    #waForm button{background:#2f6f8f;color:#fff;border:0;border-radius:6px;padding:0 14px;cursor:pointer}
  `;
  document.head.appendChild(stil);

  document.body.insertAdjacentHTML('beforeend', `
    <button type="button" id="waDugme" aria-expanded="false">WhiskerAI</button>
    <div id="waPencere" role="dialog" aria-label="WhiskerAI" hidden>
      <div id="waBaslik">WhiskerAI<small>Yapay zeka, yanılabilir. Kişisel bilgi yazma.</small></div>
      <div id="waAkis" aria-live="polite"></div>
      <form id="waForm"><input maxlength="500" placeholder="Bir şey sor..." aria-label="Mesaj"><button>Sor</button></form>
    </div>`);

  const el = id => document.getElementById(id);
  const giris = el('waForm').querySelector('input');
  const mesajlar = [];
  const yaz = (metin, sinif) => {
    const p = document.createElement('p');
    p.textContent = metin;
    if (sinif) p.className = sinif;
    el('waAkis').appendChild(p);
    el('waAkis').scrollTop = el('waAkis').scrollHeight;
    return p;
  };
  yaz('Miyav! Sitede takıldığın bir yer mi var?');

  el('waDugme').addEventListener('click', () => {
    el('waPencere').hidden = !el('waPencere').hidden;
    el('waDugme').setAttribute('aria-expanded', !el('waPencere').hidden);
    if (!el('waPencere').hidden) giris.focus();
  });

  let bekliyor = false;
  el('waForm').addEventListener('submit', async olay => {
    olay.preventDefault();
    const soru = giris.value.trim();
    if (!soru || bekliyor) return;
    bekliyor = true;
    giris.value = '';
    yaz(soru, 'ben');
    mesajlar.push({ role: 'user', content: soru });
    const balon = yaz('Düşünüyorum...');
    try {
      const r = await fetch(ADRES, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mesajlar: mesajlar.slice(-6) }) });
      const veri = await r.json();
      if (!r.ok) throw new Error(veri.hata);
      balon.textContent = veri.cevap;
      mesajlar.push({ role: 'assistant', content: veri.cevap });
    } catch (e) {
      balon.textContent = 'Şu an cevap veremiyorum, biraz sonra yine dene.';
      mesajlar.pop();
    }
    bekliyor = false;
    el('waAkis').scrollTop = el('waAkis').scrollHeight;
  });
})();
