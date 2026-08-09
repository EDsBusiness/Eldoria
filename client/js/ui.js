// ============================================================
//  ELDORIA — Interface Utilisateur
// ============================================================

const UI = (() => {

  let lastZone = '', msgTimeout = null;

  function updateHud(player) {
    if (!player) return;
    const hpPct   = (player.hp      / player.maxHp      * 100).toFixed(1);
    const stamPct = (player.stamina / player.maxStamina * 100).toFixed(1);
    const manaPct = (player.mana    / player.maxMana    * 100).toFixed(1);
    const xpPct   = (player.xp      / (player.xpNeeded || 100) * 100).toFixed(1);

    document.getElementById('bar-hp')     .style.width = hpPct   + '%';
    document.getElementById('bar-stamina').style.width = stamPct + '%';
    document.getElementById('bar-mana')   .style.width = manaPct + '%';
    document.getElementById('bar-xp')     .style.width = xpPct   + '%';

    document.getElementById('txt-hp')     .textContent = `${Math.ceil(player.hp)}/${player.maxHp}`;
    document.getElementById('txt-stamina').textContent = `${Math.floor(player.stamina)}/${player.maxStamina}`;
    document.getElementById('txt-mana')   .textContent = `${Math.floor(player.mana)}/${player.maxMana}`;
    document.getElementById('txt-xp')     .textContent = `XP: ${player.xp}/${player.xpNeeded || 100}`;

    document.getElementById('hud-pseudo').textContent = player.pseudo;
    document.getElementById('hud-level') .textContent = `Niv. ${player.level}`;
    document.getElementById('hud-gold')  .textContent = `💰 ${player.gold}`;

    const w       = Combat.WEAPONS[player.weapon];
    document.getElementById('weapon-name').textContent = w ? w.name : player.weapon;

    const slot    = document.getElementById('weapon-slot');
    const wSprite = Sprites.get(w?.sprite || 'sword');
    if (wSprite && slot) {
      slot.innerHTML = '';
      const c   = document.createElement('canvas');
      c.width   = 36; c.height = 36;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      const sw = wSprite.width, sh = wSprite.height;
      const sc = Math.min(34/sw, 34/sh);
      ctx.drawImage(wSprite, (36-sw*sc)/2, (36-sh*sc)/2, sw*sc, sh*sc);
      slot.appendChild(c);
    }
  }

  function showZone(zoneName) {
    if (zoneName === lastZone) return;
    lastZone = zoneName;
    const zoneDef   = World.ZONES[zoneName];
    const popup     = document.getElementById('zone-popup');
    const zoneLabel = document.getElementById('hud-zone');
    const name = zoneDef ? t(zoneDef.nameKey) : zoneName;
    popup.textContent = name;
    popup.classList.remove('hidden');
    zoneLabel.textContent = name;
    setTimeout(() => popup.classList.add('hidden'), 3000);
    zoneLabel.style.color = (zoneDef && !zoneDef.safe) ? '#e05040' : '#a09060';
  }

  function showLevelUp(level) {
    const el = document.getElementById('levelup-notif');
    el.textContent     = `${t('levelup')} — NIVEAU ${level}`;
    el.classList.remove('hidden');
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = 'levelup-anim 2.5s forwards';
    setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function updateBossBar(boss) {
    const container = document.getElementById('boss-bar-container');
    if (!boss || boss.state === 'dead') { container.classList.add('hidden'); return; }
    container.classList.remove('hidden');
    const nameEl  = document.getElementById('boss-bar-name');
    const fillEl  = document.getElementById('boss-bar-fill');
    const phaseEl = document.getElementById('boss-phase-label');
    nameEl.textContent = boss.name;
    if (boss.isFrost) {
      fillEl.style.background = 'linear-gradient(90deg,#204060,#40a0e0)';
      nameEl.style.color      = '#80d0ff';
    } else if (boss.isDesert) {
      fillEl.style.background = 'linear-gradient(90deg,#604000,#e0a020)';
      nameEl.style.color      = '#f0c040';
    } else if (boss.isSea) {
      fillEl.style.background = 'linear-gradient(90deg,#0a1840,#2060c0)';
      nameEl.style.color      = '#40a0ff';
    } else {
      fillEl.style.background = 'linear-gradient(90deg,#601010,#e03030)';
      nameEl.style.color      = '#e03030';
    }
    fillEl.style.width = (boss.hp / boss.maxHp * 100) + '%';
    if (phaseEl && boss.type === 'kraken') {
      phaseEl.textContent = boss.krakPhase === 2 ? '⚡ PHASE 2 — FUREUR' : 'Phase 1 — Éveil';
      phaseEl.style.color = boss.krakPhase === 2 ? '#ff4040' : '#80c0ff';
    }
  }

  // ── Timer Kraken ──────────────────────────────────────────
  function showKrakenTimer(seconds) {
    let el = document.getElementById('kraken-timer');
    if (!el) {
      el = document.createElement('div');
      el.id = 'kraken-timer';
      el.style.cssText = `
        position:fixed;top:58%;left:50%;transform:translate(-50%,-50%);
        font-family:var(--hud-font);font-size:1.1rem;letter-spacing:0.18em;
        color:#ff4040;text-shadow:0 0 12px #ff2020;
        pointer-events:none;z-index:200;
        background:rgba(0,0,0,0.75);padding:8px 20px;
        border:1px solid #ff2020;border-radius:3px;text-transform:uppercase;
      `;
      document.getElementById('screen-game')?.appendChild(el);
    }
    el.textContent = `⏱ Survivez encore ${seconds}s...`;
    el.style.display = 'block';
    el.style.opacity = seconds <= 10 ? (Math.floor(Date.now()/300)%2 ? '1' : '0.4') : '1';
  }

  function hideKrakenTimer() {
    const el = document.getElementById('kraken-timer');
    if (el) el.style.display = 'none';
  }

  // ── Menu contextuel d'item ────────────────────────────────
  function showItemContextMenu(e, itemIndex, itemId) {
    closeItemContextMenu();
    const item = Combat.ITEMS[itemId];
    if (!item) return;

    const menu = document.createElement('div');
    menu.id = 'item-context-menu';
    menu.style.cssText = `
      position:fixed;
      left:${Math.min(e.clientX, window.innerWidth-160)}px;
      top:${Math.min(e.clientY, window.innerHeight-140)}px;
      background:#0e0a04;
      border:2px solid #a07820;
      border-radius:4px;
      padding:6px 0;
      z-index:600;
      min-width:150px;
      box-shadow:0 4px 20px #000000cc;
      font-family:var(--hud-font);
    `;

    const title = document.createElement('div');
    title.style.cssText = 'padding:6px 14px 8px;color:#f0c040;font-size:0.8rem;border-bottom:1px solid #3a2a10;font-weight:700;letter-spacing:0.06em;';
    title.textContent = `${item.icon} ${item.name}`;
    menu.appendChild(title);

    const addOption = (label, color, onClick) => {
      const opt = document.createElement('div');
      opt.style.cssText = `
        padding:8px 14px;color:${color};font-size:0.78rem;cursor:pointer;
        letter-spacing:0.05em;transition:background 0.12s;
      `;
      opt.textContent = label;
      opt.addEventListener('mouseenter', () => { opt.style.background='rgba(240,192,64,0.1)'; });
      opt.addEventListener('mouseleave', () => { opt.style.background=''; });
      opt.addEventListener('click', () => { closeItemContextMenu(); onClick(); });
      menu.appendChild(opt);
    };

    if (item.effect === 'weapon') {
      addOption('⚔️ Équiper', '#f0c040', () => {
        Player.useItem(itemIndex);
        updateInventory(Player.get()?.inventory || []);
        updateHud(Player.get());
      });
    } else {
      addOption('✅ Utiliser', '#40e060', () => {
        Player.useItem(itemIndex);
        updateInventory(Player.get()?.inventory || []);
      });
    }

    addOption('🗑️ Supprimer', '#e05040', () => {
      Player.removeItem(itemIndex);
      updateInventory(Player.get()?.inventory || []);
    });

    addOption('✕ Annuler', '#808060', () => {});

    document.body.appendChild(menu);

    // Ferme si clic extérieur
    setTimeout(() => {
      document.addEventListener('click', closeItemContextMenu, { once: true });
    }, 10);
  }

  function closeItemContextMenu() {
    document.getElementById('item-context-menu')?.remove();
  }

  // ── Inventaire 48 slots avec scrollbar ───────────────────
  function updateInventory(inventory) {
    const panel = document.getElementById('inventory-panel');
    if (!panel) return;

    let body = panel.querySelector('.inv-body');
    if (!body) {
      body = document.createElement('div');
      body.className = 'inv-body';
      panel.appendChild(body);
      const oldGrid = panel.querySelector('#inventory-grid');
      if (oldGrid) oldGrid.remove();
    }
    body.innerHTML = '';

    // ── Bouton Sauvegarder ────────────────────────────────
    const saveRow = document.createElement('div');
    saveRow.className = 'inv-save-row';
    const saveBtn = document.createElement('button');
    saveBtn.id          = 'inv-save-btn';
    saveBtn.textContent = '💾 Sauvegarder inventaire & arme';
    saveBtn.addEventListener('mouseenter', () => { saveBtn.style.filter = 'brightness(1.2)'; });
    saveBtn.addEventListener('mouseleave', () => { saveBtn.style.filter = ''; });
    saveBtn.addEventListener('click', () => {
      const player = Player.get();
      if (!player || !Game._socket) return;
      saveBtn.disabled    = true;
      saveBtn.textContent = '⏳ Sauvegarde...';
      Game._socket.emit('save_inventory', { inventory: player.inventory, weapon: player.weapon }, (res) => {
        saveBtn.disabled = false;
        if (res && res.ok) {
          saveBtn.textContent       = '✅ Sauvegardé !';
          saveBtn.style.borderColor = '#40c060';
          showMessage('💾 Inventaire et arme sauvegardés !', '#40c060');
        } else {
          saveBtn.textContent       = '❌ Erreur';
          saveBtn.style.borderColor = '#e05040';
        }
        setTimeout(() => {
          saveBtn.textContent       = '💾 Sauvegarder inventaire & arme';
          saveBtn.style.borderColor = '';
        }, 2000);
      });
    });
    saveRow.appendChild(saveBtn);
    body.appendChild(saveRow);

    // ── Wrapper scrollbar ──────────────────────────────────
    const gridWrapper = document.createElement('div');
    gridWrapper.className = 'inv-grid-wrapper';

    const grid = document.createElement('div');
    grid.id        = 'inventory-grid';
    grid.className = 'inv-grid';

    const MAX = Player.MAX_INVENTORY || 48;

    for (let i = 0; i < MAX; i++) {
      const slot = document.createElement('div');
      slot.className = 'inv-slot';

      if (inventory[i]) {
        const item = Combat.ITEMS[inventory[i]];
        slot.textContent = item ? item.icon : '?';
        slot.classList.add('filled');

        let desc = '';
        if (item) {
          switch(item.effect) {
            case 'heal':    desc = `+${item.value} HP`; break;
            case 'stamina': desc = `+${item.value} Endurance`; break;
            case 'mana':    desc = `+${item.value} Mana`; break;
            case 'weapon':  desc = 'Arme équipable'; break;
            case 'antidote':desc = 'Soigne empoisonnement'; break;
            default:        desc = item.effect;
          }
          slot.title = `${item.name} — ${desc}\nClic droit pour les options`;
        }

        // Clic gauche = menu contextuel
        slot.addEventListener('click', (e) => {
          e.stopPropagation();
          showItemContextMenu(e, i, inventory[i]);
        });

        // Tooltip au survol
        slot.addEventListener('mouseenter', ev => showItemTooltip(ev, inventory[i]));
        slot.addEventListener('mouseleave', hideItemTooltip);
      }
      grid.appendChild(slot);
    }

    gridWrapper.appendChild(grid);
    body.appendChild(gridWrapper);

    // ── Info bas ──────────────────────────────────────────
    const info = document.createElement('div');
    info.className = 'inv-info';
    const filled = inventory.filter(Boolean).length;
    const full   = filled >= MAX;
    info.textContent = `${filled} / ${MAX} emplacements utilisés`;
    info.style.color = full ? '#e05040' : '#6a5030';
    if (full) info.textContent += ' — INVENTAIRE COMPLET !';
    body.appendChild(info);
  }

  // ── Tooltip item ──────────────────────────────────────────
  function showItemTooltip(e, itemId) {
    hideItemTooltip();
    const item = Combat.ITEMS[itemId];
    if (!item) return;
    const tip = document.createElement('div');
    tip.id = 'inv-tooltip';
    let desc = '';
    switch(item.effect) {
      case 'heal':    desc = `+${item.value} HP`; break;
      case 'stamina': desc = `+${item.value} Endurance`; break;
      case 'mana':    desc = `+${item.value} Mana`; break;
      case 'weapon':  desc = 'Cliquer pour équiper'; break;
      case 'antidote':desc = 'Soigne l\'empoisonnement'; break;
      default:        desc = item.effect;
    }
    tip.innerHTML = `
      <div class="tip-icon">${item.icon}</div>
      <div class="tip-name">${item.name}</div>
      <div class="tip-desc">${desc}</div>
      <div class="tip-use">Clic → options</div>
    `;
    tip.style.cssText = `
      position:fixed;left:${e.clientX+14}px;top:${e.clientY-10}px;
      background:#0a0806;border:1px solid #a07820;border-radius:4px;
      padding:8px 12px;z-index:500;pointer-events:none;min-width:120px;
      font-family:var(--hud-font);box-shadow:0 4px 16px #000000aa;
    `;
    document.body.appendChild(tip);
    const rect = tip.getBoundingClientRect();
    if (rect.right  > window.innerWidth)  tip.style.left = (e.clientX - rect.width - 14) + 'px';
    if (rect.bottom > window.innerHeight) tip.style.top  = (e.clientY - rect.height + 10) + 'px';
  }

  function hideItemTooltip() {
    document.getElementById('inv-tooltip')?.remove();
  }

  function updateStats(player) {
    if (!player) return;
    const content = document.getElementById('stats-content');
    const rows = [
      [t('stat_level'),   player.level],
      [t('stat_hp'),      `${Math.ceil(player.hp)}/${player.maxHp}`],
      [t('stat_stamina'), `${Math.floor(player.stamina)}/${player.maxStamina}`],
      [t('stat_mana'),    `${Math.floor(player.mana)}/${player.maxMana}`],
      [t('stat_gold'),    player.gold + ' 💰'],
      [t('stat_kills'),   player.kills],
      [t('stat_deaths'),  player.deaths],
      [t('stat_weapon'),  Combat.WEAPONS[player.weapon]?.name || player.weapon],
      ['XP', `${player.xp} / ${player.xpNeeded || 100}`],
    ];
    content.innerHTML = rows.map(([l,v]) =>
      `<div class="stat-row"><span class="stat-label">${l}</span><span class="stat-val">${v}</span></div>`
    ).join('');
  }

  function showMessage(text, color = '#ffffff') {
    let el = document.getElementById('temp-msg');
    if (!el) {
      el = document.createElement('div');
      el.id = 'temp-msg';
      el.style.cssText = `
        position:fixed;top:42%;left:50%;transform:translate(-50%,-50%);
        font-family:var(--hud-font);font-size:1rem;
        letter-spacing:0.1em;text-shadow:0 0 10px currentColor;
        pointer-events:none;z-index:300;transition:opacity 0.3s;
      `;
      document.body.appendChild(el);
    }
    el.style.color   = color;
    el.textContent   = text;
    el.style.opacity = '1';
    clearTimeout(msgTimeout);
    msgTimeout = setTimeout(() => { el.style.opacity = '0'; }, 2000);
  }

  function togglePanel(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const hidden = el.classList.toggle('hidden');
    if (!hidden) {
      if (id === 'inventory-panel') updateInventory(Player.get()?.inventory || []);
      if (id === 'stats-panel')     updateStats(Player.get());
    }
    if (hidden) { hideItemTooltip(); closeItemContextMenu(); }
  }

  function initKeyBindings() {
    document.querySelectorAll('.close-btn[data-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        togglePanel(btn.dataset.close);
        hideItemTooltip();
        closeItemContextMenu();
      });
    });
  }

  function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => {
      s.classList.remove('active'); s.classList.add('hidden');
    });
    const el = document.getElementById(`screen-${name}`);
    if (el) { el.classList.remove('hidden'); el.classList.add('active'); }
  }

  return {
    updateHud, showZone, showLevelUp, updateBossBar,
    updateInventory, updateStats, showMessage,
    togglePanel, initKeyBindings, showScreen,
    showKrakenTimer, hideKrakenTimer,
    closeItemContextMenu,
  };
})();