
(() => {
  'use strict';

  const stil = document.createElement('style');

  stil.textContent = `
    #waDugme {
      position: fixed;
      right: 22px;
      bottom: 22px;
      width: 68px;
      height: 68px;
      padding: 0;
      border: 2px solid rgba(255,255,255,.8);
      border-radius: 50%;
      background: rgba(255,255,255,.8);
      box-shadow: 0 5px 24px rgba(0,0,0,.2);
      cursor: pointer;
      z-index: 9998;
      overflow: hidden;
      transition: transform .25s, box-shadow .25s;
    }

    #waDugme:hover {
      transform: scale(1.09);
      box-shadow: 0 8px 28px rgba(0,0,0,.25);
    }

    #waDugme img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    #waPencere {
      position: fixed;
      right: 22px;
      bottom: 104px;
      width: min(700px, calc(100vw - 44px));
      height: min(720px, calc(100vh - 140px));
      z-index: 9997;
      display: flex;
      background: transparent;
      border: 0;
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 18px 65px rgba(0,0,0,.28);
    }

    #waPencere[hidden] {
      display: none;
    }

    #waIframe {
      width: 100%;
      height: 100%;
      flex: 1;
      border: 0;
      background: transparent;
    }

    #waKapat {
      position: absolute;
      top: 12px;
      right: 12px;
      z-index: 5;
      width: 36px;
      height: 36px;
      border: 1px solid rgba(255,255,255,.65);
      border-radius: 50%;
      background: rgba(30,42,55,.75);
      backdrop-filter: blur(10px);
      color: white;
      font: 400 25px system-ui,sans-serif;
      line-height: 1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 3px 12px rgba(0,0,0,.2);
    }

    #waKapat:hover {
      background: rgba(30,42,55,.95);
      transform: scale(1.06);
    }

    @media(max-width:600px) {
      /* Sohbet tam ekran açıkken baloncuk yazı kutusunu örtmesin */
      #waDugme[aria-expanded="true"] {
        display: none;
      }

      #waDugme {
        width: 60px;
        height: 60px;
        right: 16px;
        bottom: 16px;
      }

      #waPencere {
        inset: 0;
        width: 100%;
        height: 100%;
        border: 0;
        border-radius: 0;
        box-shadow: none;
      }

      #waKapat {
        top: 12px;
        right: 12px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #waDugme {
        transition: none;
      }
    }
  `;

  document.head.appendChild(stil);

  document.body.insertAdjacentHTML('beforeend', `
    <button id="waDugme"
      type="button"
      aria-label="WhiskerAI sohbetini aç"
      aria-expanded="false">

      <img
        src="https://whiskerhub.github.io/images/whiskerai-icon.png"
        alt="WhiskerAI">
    </button>

    <section id="waPencere"
      role="dialog"
      aria-label="WhiskerAI sohbeti"
      hidden>

      <iframe
        id="waIframe"
        src="https://whiskerhub.github.io/WhiskerAI"
        title="WhiskerAI"
        allow="clipboard-write">
      </iframe>

      <button id="waKapat"
        type="button"
        aria-label="Sohbeti kapat">×</button>

    </section>
  `);

  const dugme = document.getElementById('waDugme');
  const pencere = document.getElementById('waPencere');
  const kapat = document.getElementById('waKapat');

  function ac() {
    pencere.hidden = false;
    dugme.setAttribute('aria-expanded', 'true');

    // Bilgisayarda kutuya tıklamadan yazılabilsin
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const cerceve = document.getElementById('waIframe');
      cerceve.focus();
      cerceve.contentWindow?.focus();
    }
  }

  function kapatPencere() {
    pencere.hidden = true;
    dugme.setAttribute('aria-expanded', 'false');
  }

  dugme.addEventListener('click', ac);
  kapat.addEventListener('click', kapatPencere);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !pencere.hidden) {
      kapatPencere();
    }
  });

})();
