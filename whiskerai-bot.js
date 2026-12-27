
(() => {
  'use strict';

  const stil = document.createElement('style');

  stil.textContent = `
    #waDugme {
      position: fixed;
      right: 22px;
      bottom: 22px;
      width: 66px;
      height: 66px;
      padding: 0;
      border: 2px solid rgba(255,255,255,.75);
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
      bottom: 102px;
      width: min(650px, calc(100vw - 44px));
      height: min(650px, calc(100vh - 140px));
      z-index: 9997;
      display: flex;
      flex-direction: column;
      background: #fff;
      border: 1px solid rgba(255,255,255,.35);
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 18px 65px rgba(0,0,0,.3);
      opacity: 1;
      transform: translateY(0) scale(1);
      transition: opacity .25s, transform .25s;
    }

    #waPencere[hidden] {
      display: none;
    }

    #waUst {
      height: 46px;
      min-height: 46px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 16px;
      background: #263b4c;
      color: white;
      font: 700 .9rem system-ui, sans-serif;
    }

    #waKapat {
      width: 30px;
      height: 30px;
      border: 0;
      border-radius: 50%;
      background: rgba(255,255,255,.15);
      color: white;
      font-size: 19px;
      cursor: pointer;
    }

    #waKapat:hover {
      background: rgba(255,255,255,.28);
    }

    #waIframe {
      width: 100%;
      height: 100%;
      flex: 1;
      border: 0;
      background: white;
    }

    @media(max-width:600px) {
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
        max-height: none;
        border: 0;
        border-radius: 0;
      }

      #waUst {
        height: 52px;
        min-height: 52px;
        padding: 0 18px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #waDugme, #waPencere {
        transition: none;
      }
    }
  `;

  document.head.appendChild(stil);

  document.body.insertAdjacentHTML('beforeend', `
    <button id="waDugme" type="button"
      aria-label="WhiskerAI sohbetini aç"
      aria-expanded="false">
      <img src="https://whiskerhub.github.io/images/whiskerai-icon.png"
        alt="">
    </button>

    <section id="waPencere"
      role="dialog"
      aria-label="WhiskerAI sohbeti"
      hidden>

      <header id="waUst">
        <span>WhiskerAI</span>
        <button id="waKapat" type="button"
          aria-label="Sohbeti kapat">×</button>
      </header>

      <iframe
        id="waIframe"
        src="https://whiskerhub.github.io/WhiskerAI"
        title="WhiskerAI"
        allow="clipboard-write">
      </iframe>

    </section>
  `);

  const dugme = document.getElementById('waDugme');
  const pencere = document.getElementById('waPencere');
  const kapat = document.getElementById('waKapat');

  function ac() {
    pencere.hidden = false;
    dugme.setAttribute('aria-expanded', 'true');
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
