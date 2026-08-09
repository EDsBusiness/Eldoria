// ============================================================
//  ELDORIA — Chat, Admin, Shop, Dialogues NPC
// ============================================================

const Chat = (() => {

  let _socket = null;

  function init(socket) {
    _socket = socket;

    const input  = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send');

    if (sendBtn) {
      sendBtn.addEventListener('click', () => sendMessage());
    }
    if (input) {
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') { sendMessage(); e.preventDefault(); }
        e.stopPropagation();
      });
    }
  }

  function sendMessage() {
    const input = document.getElementById('chat-input');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    if (_socket) _socket.emit('chat_message', text);
  }

  function addMessage(data) {
    const log = document.getElementById('chat-log');
    if (!log) return;

    const div = document.createElement('div');
    div.className = 'chat-msg ' + (data.type || 'system');

    if (data.type === 'player') {
      const pseudo = document.createElement('span');
      pseudo.className = 'pseudo ' + (data.isAdmin ? 'admin' : 'normal');
      pseudo.textContent = (data.isAdmin ? '👑 ' : '') + data.pseudo + ' : ';
      div.appendChild(pseudo);
      const txt = document.createTextNode(data.text || '');
      div.appendChild(txt);
    } else if (data.type === 'announce') {
      div.textContent = data.text || '';
      div.style.color = '#f0c040';
      div.style.fontWeight = '700';
      div.style.textAlign = 'center';
    } else {
      // Système : utilise la langue courante
      const lang = localStorage.getItem('eldoria_lang') || 'fr';
      div.textContent = (lang === 'en' && data.textEn) ? data.textEn : (data.text || '');
    }

    log.appendChild(div);
    log.scrollTop = log.scrollHeight;

    // Limite à 100 messages
    while (log.children.length > 100) log.removeChild(log.firstChild);
  }

  // ── Panel Admin ───────────────────────────────────────────
  function openAdminPanel() {
    const panel = document.getElementById('shop-panel');
    if (!panel) return;

    panel.innerHTML = `
      <div class="panel-header">
        <span>👑 Panel Administrateur</span>
        <button class="close-btn" onclick="document.getElementById('shop-panel').classList.add('hidden')">✕</button>
      </div>
      <div style="padding:16px;font-family:var(--hud-font)">
        <div style="color:#a09060;font-size:0.78rem;margin-bottom:12px">
          Entrez le mot de passe administrateur :
        </div>
        <input id="admin-pwd-input" type="password" placeholder="Mot de passe..."
          style="width:100%;padding:8px 12px;background:#1a1208;border:2px solid #5a3a10;
          border-radius:3px;color:#f0c040;font-family:var(--hud-font);font-size:0.9rem;
          outline:none;margin-bottom:10px;letter-spacing:0.1em"/>
        <div id="admin-pwd-err" style="color:#e05040;font-size:0.75rem;min-height:1.2em;margin-bottom:8px"></div>
        <button onclick="Chat.submitAdminPassword()" style="width:100%;padding:10px;
          background:linear-gradient(135deg,#8a6010,#c8a840);border:2px solid #c8a840;
          border-radius:3px;color:#1a0e00;font-family:var(--hud-font);font-size:0.9rem;
          font-weight:700;cursor:pointer;letter-spacing:0.1em">
          Se connecter
        </button>
        <div style="margin-top:16px;color:#6a5030;font-size:0.7rem;line-height:1.8">
          Commandes disponibles :<br>
          /kick /ban /unban /tp /br<br>
          /give_gold /announce /heal /list<br>
          /setlevel /revoke /adminlist /help
        </div>
      </div>
    `;
    panel.classList.remove('hidden');

    setTimeout(() => {
      const i = document.getElementById('admin-pwd-input');
      if (i) i.focus();
    }, 100);
  }

  function submitAdminPassword() {
    const input = document.getElementById('admin-pwd-input');
    const err   = document.getElementById('admin-pwd-err');
    if (!input || !_socket) return;
    const pwd = input.value.trim();
    if (!pwd) { if(err) err.textContent = 'Entrez un mot de passe.'; return; }

    _socket.emit('admin_login', pwd, res => {
      if (res.ok) {
        document.getElementById('shop-panel').classList.add('hidden');
        addMessage({ type:'system', text:'✅ Connecté en mode administrateur.' });
      } else {
        if (err) err.textContent = 'Mot de passe incorrect.';
        if (input) { input.value=''; input.focus(); }
      }
    });
  }

  // ── Panel Boutique ────────────────────────────────────────
  function openShopPanel(npcName, items) {
    const panel = document.getElementById('shop-panel');
    if (!panel) return;

    const player = Player.get();
    const gold   = player ? player.gold : 0;

    panel.innerHTML = `
      <div class="panel-header">
        <span>🏪 ${npcName}</span>
        <button class="close-btn" onclick="document.getElementById('shop-panel').classList.add('hidden')">✕</button>
      </div>
      <div style="padding:12px 16px;border-bottom:1px solid #3a2a10;
        color:#f0c040;font-size:0.8rem;font-family:var(--hud-font)">
        💰 Votre or : <strong>${gold}</strong>
      </div>
      <div class="shop-items" style="padding:12px;display:flex;flex-direction:column;gap:8px;
        max-height:320px;overflow-y:auto;
        scrollbar-width:thin;scrollbar-color:#a07820 #1a1208;">
        ${items.map((item,i) => `
          <div class="shop-item" style="display:flex;align-items:center;gap:10px;
            padding:8px 12px;background:rgba(255,255,255,0.03);
            border:1px solid #3a2a10;border-radius:3px;cursor:pointer;
            transition:border-color 0.15s,background 0.15s"
            onmouseenter="this.style.borderColor='#c8a840';this.style.background='rgba(200,168,64,0.08)'"
            onmouseleave="this.style.borderColor='#3a2a10';this.style.background='rgba(255,255,255,0.03)'"
            onclick="Chat.buyItem(${i})">
            <span style="font-size:1.4rem">${item.icon}</span>
            <div style="flex:1;font-family:var(--hud-font)">
              <div style="color:#e8d8a0;font-size:0.82rem">${item.name}</div>
              <div style="color:#a09060;font-size:0.7rem">${item.desc}</div>
            </div>
            <div style="color:#f0c040;font-size:0.82rem;font-weight:700;
              font-family:var(--hud-font);white-space:nowrap">
              💰 ${item.price}
            </div>
          </div>
        `).join('')}
      </div>
    `;
    panel.classList.remove('hidden');
    panel._shopItems = items;
  }

  function buyItem(index) {
    const panel  = document.getElementById('shop-panel');
    const player = Player.get();
    if (!panel || !player || !panel._shopItems) return;

    const item = panel._shopItems[index];
    if (!item) return;

    if (player.gold < item.price) {
      UI.showMessage('💰 Or insuffisant !', '#e05040');
      return;
    }

    player.gold -= item.price;
    Player.addItems([item.id]);
    UI.showMessage(`✅ Acheté : ${item.name}`, '#40c060');
    UI.updateHud(player);

    // Rafraîchit l'or affiché
    const goldEl = panel.querySelector('strong');
    if (goldEl) goldEl.textContent = player.gold;
  }

  // ── Dialogue Louis Arnote — Nouveau Monde ─────────────────
  function openNewWorldDialog(npcName, question, onYes) {
    const panel = document.getElementById('shop-panel');
    if (!panel) return;

    panel.innerHTML = `
      <div class="panel-header">
        <span>⚓ ${npcName}</span>
        <button class="close-btn" onclick="document.getElementById('shop-panel').classList.add('hidden')">✕</button>
      </div>
      <div style="padding:24px 20px;text-align:center;font-family:var(--hud-font)">
        <div style="font-size:2rem;margin-bottom:14px">🌊</div>
        <div style="color:#e8d8a0;font-size:0.92rem;line-height:1.8;
          margin-bottom:18px;font-style:italic;border-left:2px solid #5a3a10;
          padding-left:12px;text-align:left">
          "${question}"
        </div>
        <div style="background:rgba(200,100,0,0.1);border:1px solid #8a4010;
          border-radius:3px;padding:10px 14px;margin-bottom:18px;
          color:#c8a060;font-size:0.75rem;line-height:1.6;text-align:left">
          ⚠️ <strong>Attention !</strong> En mer, votre arme sera remplacée par un
          <strong>Canon de Bord</strong>. Vous retrouverez votre arme à Fushia.
          <br>Vous devrez survivre <strong>60 secondes</strong> face au Kraken pour atteindre le Nouveau Monde.
        </div>
        <div style="display:flex;gap:12px;justify-content:center">
          <button id="btn-newworld-yes"
            style="padding:11px 28px;
            background:linear-gradient(135deg,#1a4060,#2a6090,#1a4060);
            border:2px solid #4080c0;border-radius:3px;
            color:#d0e8ff;font-family:var(--hud-font);font-size:0.9rem;
            font-weight:700;cursor:pointer;letter-spacing:0.1em;
            transition:filter 0.15s,transform 0.1s">
            ⚓ OUI, EN AVANT !
          </button>
          <button onclick="document.getElementById('shop-panel').classList.add('hidden')"
            style="padding:11px 24px;background:transparent;
            border:2px solid #5a3a10;border-radius:3px;
            color:#a09060;font-family:var(--hud-font);font-size:0.9rem;
            cursor:pointer;transition:border-color 0.15s,color 0.15s">
            Non, peut-être plus tard
          </button>
        </div>
      </div>
    `;
    panel.classList.remove('hidden');

    const yesBtn = document.getElementById('btn-newworld-yes');
    if (yesBtn) {
      yesBtn.addEventListener('mouseenter', () => { yesBtn.style.filter='brightness(1.2)'; yesBtn.style.transform='translateY(-1px)'; });
      yesBtn.addEventListener('mouseleave', () => { yesBtn.style.filter=''; yesBtn.style.transform=''; });
      yesBtn.addEventListener('click', () => {
        panel.classList.add('hidden');
        onYes();
      });
    }
  }

  // ── Dialogue Hermès — Retour Ancien Monde ─────────────────
  function openReturnWorldDialog(npcName, speech, onYes) {
    const panel = document.getElementById('shop-panel');
    if (!panel) return;

    panel.innerHTML = `
      <div class="panel-header">
        <span>🏛️ ${npcName}</span>
        <button class="close-btn" onclick="document.getElementById('shop-panel').classList.add('hidden')">✕</button>
      </div>
      <div style="padding:24px 20px;text-align:center;font-family:var(--hud-font)">
        <div style="font-size:2rem;margin-bottom:14px">🏛️</div>
        <div style="color:#e8d8a0;font-size:0.92rem;line-height:1.8;
          margin-bottom:20px;font-style:italic;border-left:2px solid #5a3a10;
          padding-left:12px;text-align:left">
          "${speech}"
        </div>
        <div style="display:flex;gap:12px;justify-content:center">
          <button id="btn-return-yes"
            style="padding:11px 28px;
            background:linear-gradient(135deg,#203060,#304880,#203060);
            border:2px solid #6080c0;border-radius:3px;
            color:#d0e0ff;font-family:var(--hud-font);font-size:0.9rem;
            font-weight:700;cursor:pointer;letter-spacing:0.08em;
            transition:filter 0.15s,transform 0.1s">
            🌊 Retourner dans l'Ancien Monde
          </button>
          <button onclick="document.getElementById('shop-panel').classList.add('hidden')"
            style="padding:11px 22px;background:transparent;
            border:2px solid #5a3a10;border-radius:3px;
            color:#a09060;font-family:var(--hud-font);font-size:0.9rem;
            cursor:pointer;transition:border-color 0.15s,color 0.15s">
            Rester à Fushia
          </button>
        </div>
      </div>
    `;
    panel.classList.remove('hidden');

    const yesBtn = document.getElementById('btn-return-yes');
    if (yesBtn) {
      yesBtn.addEventListener('mouseenter', () => { yesBtn.style.filter='brightness(1.2)'; yesBtn.style.transform='translateY(-1px)'; });
      yesBtn.addEventListener('mouseleave', () => { yesBtn.style.filter=''; yesBtn.style.transform=''; });
      yesBtn.addEventListener('click', () => {
        panel.classList.add('hidden');
        onYes();
      });
    }
  }

  return {
    init, addMessage, openAdminPanel, submitAdminPassword,
    openShopPanel, buyItem,
    openNewWorldDialog, openReturnWorldDialog,
  };
})();