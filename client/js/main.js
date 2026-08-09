// ============================================================
//  ELDORIA — Point d'entrée principal
// ============================================================

const socket = io();

console.log('[Eldoria] Connecté au serveur.');

// ── Rend setLang accessible globalement pour i18n ────────────
window.setLang = function(lang) {
  if (typeof I18N === 'undefined') return;
  if (!I18N[lang]) return;
  localStorage.setItem('eldoria_lang', lang);
  // Recharge currentLang dans i18n
  if (typeof applyI18n === 'function') {
    // Force la mise à jour
    const el = document.getElementById('btn-' + lang);
    if (el) el.click();
  }
};

// ── Écran de connexion ────────────────────────────────────────
let currentPseudo = '';

function showAuthScreen() {
  document.getElementById('screen-welcome').classList.remove('hidden');
  document.getElementById('screen-welcome').classList.add('active');
  document.getElementById('screen-game').classList.remove('active');
  document.getElementById('screen-game').classList.add('hidden');
}

function showGameScreen() {
  document.getElementById('screen-welcome').classList.remove('active');
  document.getElementById('screen-welcome').classList.add('hidden');
  document.getElementById('screen-game').classList.remove('hidden');
  document.getElementById('screen-game').classList.add('active');
}

// ── Tabs connexion / inscription ──────────────────────────────
document.querySelectorAll('.auth-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-tab-content').forEach(c => c.classList.add('hidden'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    document.getElementById('tab-' + target)?.classList.remove('hidden');
  });
});

// ── Boutons langue ────────────────────────────────────────────
document.getElementById('btn-fr')?.addEventListener('click', () => {
  setLangDirect('fr');
});
document.getElementById('btn-en')?.addEventListener('click', () => {
  setLangDirect('en');
});

function setLangDirect(lang) {
  if (typeof I18N === 'undefined' || !I18N[lang]) return;
  // Mise à jour de la variable dans i18n.js
  // On recrée l'appel proprement
  localStorage.setItem('eldoria_lang', lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.id === 'btn-' + lang);
  });
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = (I18N[lang] && I18N[lang][key]) || (I18N['fr'] && I18N['fr'][key]) || key;
    el.textContent = val;
  });
  // Met à jour currentLang dans i18n.js via la fonction globale si elle existe
  if (typeof setLang === 'function' && setLang !== window.setLang) setLang(lang);
}

// ── Connexion ─────────────────────────────────────────────────
document.getElementById('btn-login')?.addEventListener('click', doLogin);
document.getElementById('login-pseudo')?.addEventListener('keydown', e => { if (e.key==='Enter') doLogin(); });
document.getElementById('login-password')?.addEventListener('keydown', e => { if (e.key==='Enter') doLogin(); });

function doLogin() {
  const pseudo   = document.getElementById('login-pseudo')?.value.trim();
  const password = document.getElementById('login-password')?.value;
  const errEl    = document.getElementById('login-error');
  if (!pseudo || !password) { if(errEl) errEl.textContent = 'Remplis tous les champs.'; return; }
  if (errEl) errEl.textContent = '';

  socket.emit('login', { pseudo, password }, res => {
    if (res.ok) {
      currentPseudo = pseudo;
      enterGame(res.player);
    } else {
      const msgs = {
        not_found:     'Pseudo introuvable.',
        wrong_password:'Mot de passe incorrect.',
        already_online:'Ce joueur est déjà connecté.',
        banned:        'Vous êtes banni.',
        invalid_data:  'Données invalides.',
      };
      if (errEl) errEl.textContent = msgs[res.reason] || 'Erreur inconnue.';
    }
  });
}

// ── Inscription ───────────────────────────────────────────────
document.getElementById('btn-register')?.addEventListener('click', doRegister);
document.getElementById('register-pseudo')?.addEventListener('keydown', e => { if (e.key==='Enter') doRegister(); });
document.getElementById('register-password')?.addEventListener('keydown', e => { if (e.key==='Enter') doRegister(); });

function doRegister() {
  const pseudo    = document.getElementById('register-pseudo')?.value.trim();
  const password  = document.getElementById('register-password')?.value;
  const password2 = document.getElementById('register-password2')?.value;
  const errEl     = document.getElementById('register-error');
  if (!pseudo || !password) { if(errEl) errEl.textContent='Remplis tous les champs.'; return; }
  if (password !== password2) { if(errEl) errEl.textContent='Les mots de passe ne correspondent pas.'; return; }
  if (errEl) errEl.textContent = '';

  socket.emit('register', { pseudo, password }, res => {
    if (res.ok) {
      currentPseudo = pseudo;
      enterGame(res.player);
    } else {
      const msgs = {
        too_short:    'Pseudo trop court (min 2 caractères).',
        too_long:     'Pseudo trop long (max 15 caractères).',
        taken:        'Ce pseudo est déjà pris.',
        invalid_chars:'Caractères invalides dans le pseudo.',
        pwd_too_short:'Mot de passe trop court (min 4 caractères).',
        pwd_too_long: 'Mot de passe trop long.',
        invalid_data: 'Données invalides.',
      };
      if (errEl) errEl.textContent = msgs[res.reason] || 'Erreur inconnue.';
    }
  });
}

// ── Lancement du jeu ──────────────────────────────────────────
function enterGame(playerData) {
  showGameScreen();
  // Lance la boucle de fond de l'écran de chargement d'abord si besoin
  if (typeof Renderer !== 'undefined') {
    Game.start(playerData, socket);
  } else {
    // Sécurité : attend que Renderer soit prêt
    const waitRenderer = setInterval(() => {
      if (typeof Renderer !== 'undefined') {
        clearInterval(waitRenderer);
        Game.start(playerData, socket);
      }
    }, 50);
  }
}

// ── Fond animé écran d'accueil ────────────────────────────────
let bgAnimRunning = false;
function startBgAnim() {
  if (bgAnimRunning) return;
  bgAnimRunning = true;
  let last = performance.now();
  function animBg(now) {
    if (!bgAnimRunning) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (typeof Renderer !== 'undefined' && typeof Renderer.drawBgScene === 'function') {
      Renderer.drawBgScene(dt);
    }
    requestAnimationFrame(animBg);
  }
  requestAnimationFrame(animBg);
}

// ── Sockets événements globaux ────────────────────────────────
socket.on('connect', () => {
  console.log('[Eldoria] Socket connecté.');
  startBgAnim();
});

socket.on('set_lang', data => {
  setLangDirect(data.lang);
});

socket.on('admin_revoked', () => {
  if (typeof UI !== 'undefined') UI.showMessage('🚫 Droits administrateur révoqués.', '#e03030');
});

// ── Initialisation au chargement ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  startBgAnim();
  // Applique la langue sauvegardée
  const savedLang = localStorage.getItem('eldoria_lang') || 'fr';
  setLangDirect(savedLang);
});