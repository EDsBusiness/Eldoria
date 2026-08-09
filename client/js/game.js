// ============================================================
//  ELDORIA — Boucle de Jeu principale
// ============================================================

const Game = (() => {

  let socket=null, map=null, mobs=[], otherPlayers={};
  let openedChests=new Set(), currentZone='town_start';
  let portals=[], npcs=[], chests=[], boss=null;
  let lastTime=0, running=false;

  // Timer Kraken
  let krakenTimer=0, krakenPortalSpawned=false, krakenPortals=[];

  const SEA_ZONES = new Set(['sea_pirates','sea_sirens','sea_kraken']);

  function start(playerData, sock) {
    socket = sock;
    Game._socket = sock;
    Game._mobs   = mobs;
    Player.init(playerData);
    currentZone = playerData.zone || 'town_start';
    loadZone(currentZone);
    Renderer.init();
    UI.initKeyBindings();
    Chat.init(socket);
    setupSocketEvents();
    setupInputEvents();
    running  = true;
    lastTime = performance.now();
    requestAnimationFrame(loop);
    UI.showScreen('game');
    UI.showZone(currentZone);
    if (typeof Mobile !== 'undefined') Mobile.init();
  }

  function isSea(zoneName) {
    return SEA_ZONES.has(zoneName);
  }

  function loadZone(zoneName) {
    map          = World.generateMap(zoneName);
    mobs         = Combat.spawnMobsForZone(zoneName);
    portals      = World.PORTALS[zoneName] || [];
    npcs         = World.NPCS[zoneName]    || [];
    chests       = World.CHESTS[zoneName]  || [];
    openedChests = new Set();
    boss         = mobs.find(m => m.isBoss) || null;
    currentZone  = zoneName;
    Game._mobs   = mobs;
    VFX.clear();
    UI.showZone(zoneName);
    UI.updateBossBar(boss);

    krakenTimer        = 0;
    krakenPortalSpawned = false;
    krakenPortals      = [];

    const player = Player.get();
    if (player) {
      if (isSea(zoneName)) {
        // ── Entrée en mer : sauvegarde l'arme et force le canon ──
        if (!player._savedWeapon) {
          player._savedWeapon = player.weapon;
        }
        player.weapon = 'cannon_ball';
      } else {
        // ── Sortie de mer : restaure l'arme sauvegardée ──────────
        if (player._savedWeapon) {
          player.weapon       = player._savedWeapon;
          player._savedWeapon = null;
        }
      }
    }
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const player = Player.get();

    Player.update(dt, map, mobs, socket);

    if (player) {
      for (const mob of mobs) {
        mob.update(dt, player.x, player.y, map, player, socket);

        for (let pi = mob.projectiles.length-1; pi >= 0; pi--) {
          const proj  = mob.projectiles[pi];
          const pdx   = player.x - proj.x, pdy = player.y - proj.y;
          const pdist = Math.sqrt(pdx*pdx + pdy*pdy);

          if (pdist < 22 && player.invincible <= 0) {
            mob.projectiles.splice(pi, 1);
            if (proj.type === 'enemy_cannon')  { VFX.spawn('explosion',    player.x, player.y); }
            else if (proj.type === 'sonic_wave')    { VFX.spawn('splash_hit',   player.x, player.y); Player.applySlow(proj.slowDuration||3); }
            else if (proj.type === 'kraken_wave')   { VFX.spawn('splash_hit',   player.x, player.y); }
            else if (proj.type === 'ink_burst')     { VFX.spawn('splash_hit',   player.x, player.y); Player.applySlow(proj.slowDuration||5); }
            else if (proj.type === 'ranged_poison') { VFX.spawn('venom_hit',    player.x, player.y); Player.applyPoison(proj.poisonDamage, proj.poisonDuration); }
            else if (proj.type === 'sand_ball')     { VFX.spawn('sand_boss_slam',player.x, player.y); Player.applySlow(proj.slowDuration||5); }
            player.hp = Math.max(1, player.hp - proj.damage);
            player.invincible = 0.6;
            if (socket) socket.emit('mob_hit', {damage: proj.damage});
          }
        }
      }

      // Timer Kraken
      if (currentZone === 'sea_kraken') {
        krakenTimer += dt;
        if (krakenTimer >= 60 && !krakenPortalSpawned) {
          krakenPortalSpawned = true;
          krakenPortals = [{
            x:40*World.TILE, y:50*World.TILE,
            w:2*World.TILE,  h:2*World.TILE,
            dest:'fushia', destX:20*World.TILE, destY:30*World.TILE,
            label:'✨ Nouveau Monde — Fushia'
          }];
          Game.showMessage('✨ Un portail vers Fushia est apparu !', '#f0c040', 5000);
          VFX.spawn('levelup', 40*World.TILE, 50*World.TILE);
        }
      }

      // Effets visuels boss
      if (boss && boss.state !== 'dead') {
        if (Math.floor(now/400)%3 === 0) {
          const vfxType = boss.isFrost ? 'frost_particle' : boss.isDesert ? 'slow_effect' : boss.isSea ? 'splash_hit' : 'fire';
          VFX.spawn(vfxType, boss.x+(Math.random()-0.5)*boss.size, boss.y-boss.size);
        }
        if (Math.floor(now/3500) !== Math.floor((now-dt*1000)/3500)) {
          VFX.spawn(boss.slamVfx||'boss_slam', boss.x, boss.y);
        }
      }
    }

    VFX.update(dt);
    Renderer.updateCamera(player, map);

    const allPortals = [...portals, ...krakenPortals];
    Renderer.render(map, player, mobs, otherPlayers, allPortals, npcs, chests, openedChests, currentZone);

    if (player) {
      UI.updateHud(player);
      UI.updateBossBar(boss && boss.state !== 'dead' ? boss : null);
      if (currentZone === 'sea_kraken' && !krakenPortalSpawned) {
        UI.showKrakenTimer(Math.ceil(Math.max(0, 60 - krakenTimer)));
      } else {
        UI.hideKrakenTimer();
      }
    }

    checkPortals(player, allPortals);
    checkChests(player);
    checkNPCs(player);

    if (socket && player && Math.floor(now/50) !== Math.floor((now-dt*1000)/50)) {
      socket.emit('player_move', {
        x: player.x, y: player.y,
        facing: player.facing, state: player.state,
        // ── CORRECTION BUG 1 : on envoie aussi l'arme et la zone ──
        weapon: player.weapon,
        zone:   currentZone,
      });
    }

    requestAnimationFrame(loop);
  }

  function checkPortals(player, allPortals) {
    if (!player) return;
    const portal = World.getPortalAt(currentZone, player.x, player.y);
    if (portal) {
      loadZone(portal.dest);
      player.x = portal.destX; player.y = portal.destY;
      socket?.emit('change_zone', portal.dest);
      return;
    }
    for (const kp of krakenPortals) {
      if (player.x >= kp.x && player.x < kp.x+kp.w && player.y >= kp.y && player.y < kp.y+kp.h) {
        loadZone(kp.dest);
        player.x = kp.destX; player.y = kp.destY;
        socket?.emit('change_zone', kp.dest);
        return;
      }
    }
  }

  function checkChests(player) {
    if (!player) return;
    for (const chest of chests) {
      if (openedChests.has(chest.id)) continue;
      if (Math.abs(player.x-chest.x)<20 && Math.abs(player.y-chest.y)<20) {
        openedChests.add(chest.id);
        VFX.spawn('chest_open', chest.x, chest.y);
        player.gold += chest.loot.gold;
        if (chest.loot.item) Player.addItems([chest.loot.item]);
        showMessage(`🎁 +${chest.loot.gold}💰${chest.loot.item?' + '+(Combat.ITEMS[chest.loot.item]?.name||chest.loot.item):''}`, '#f0c040');
      }
    }
  }

  const npcDialogShown = {};
  function checkNPCs(player) {
    if (!player) return;
    for (const npc of npcs) {
      if (Math.abs(player.x-npc.x)<36 && Math.abs(player.y-npc.y)<36) {
        if (!npcDialogShown[npc.id]) {
          npcDialogShown[npc.id] = true;

          if (npc.type === 'new_world_gate') {
            Chat.openNewWorldDialog(npc.name, npc.dialog[0], () => {
              Renderer.fadeToBlack('Vous prenez la mer des Périples...', 3000, () => {
                loadZone('sea_pirates');
                player.x = 5*World.TILE; player.y = 30*World.TILE;
                socket?.emit('change_zone', 'sea_pirates');
              });
            });
            setTimeout(() => { npcDialogShown[npc.id] = false; }, 10000);
            continue;
          }

          if (npc.type === 'return_old_world') {
            Chat.openReturnWorldDialog(npc.name, npc.dialog[0], () => {
              Renderer.fadeToBlack('Retour dans l\'Ancien Monde...', 2500, () => {
                loadZone('winter_village');
                player.x = 27*World.TILE; player.y = 32*World.TILE;
                socket?.emit('change_zone', 'winter_village');
              });
            });
            setTimeout(() => { npcDialogShown[npc.id] = false; }, 10000);
            continue;
          }

          const line = npc.dialog[Math.floor(Math.random()*npc.dialog.length)];
          if (npc.type === 'shop' && npc.shop) {
            showMessage(`🏪 ${npc.name}: "${line}"`, '#f0c040');
            setTimeout(() => Chat.openShopPanel(npc.name, npc.shop), 500);
          } else {
            showMessage(`💬 ${npc.name}: "${line}"`, '#e8d8a0');
          }
          setTimeout(() => { npcDialogShown[npc.id] = false; }, 6000);
        }
      }
    }
  }

  function setupInputEvents() {
    const canvas = document.getElementById('game-canvas');
    canvas.addEventListener('mousedown', e => {
      if (document.activeElement.tagName === 'INPUT') return;
      if (e.button === 0) Player.attack(map, mobs, socket);
      if (e.button === 2) Player.startParry();
    });
    canvas.addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('keydown', e => {
      if (document.activeElement.tagName === 'INPUT') return;
      if (!document.getElementById('screen-game')?.classList.contains('active')) return;
      switch(e.code) {
        case 'KeyE': Player.startParry(); break;
        case 'KeyR': Player.castMagic(map, mobs, socket); break;
        case 'KeyI': e.preventDefault(); UI.togglePanel('inventory-panel'); break;
        case 'KeyC': e.preventDefault(); UI.togglePanel('stats-panel'); break;
        case 'Tab':  e.preventDefault(); document.getElementById('chat-input')?.focus(); break;
      }
    });
  }

  function setupSocketEvents() {
    socket.on('player_moved', data => {
      if (!otherPlayers[data.pseudo]) otherPlayers[data.pseudo] = {};
      Object.assign(otherPlayers[data.pseudo], data);
    });

    socket.on('player_joined', data => {
      otherPlayers[data.pseudo] = data;
      Chat.addMessage({type:'system', text:`${data.pseudo} a rejoint la partie !`, textEn:`${data.pseudo} joined the game!`});
    });

    socket.on('player_left',    data => { delete otherPlayers[data.pseudo]; });
    socket.on('online_players', data => { otherPlayers = data; });
    socket.on('chat_message',   data => { Chat.addMessage(data); });

    socket.on('hp_update', data => {
      const p = Player.get(); if (p) { p.hp = data.hp; p.maxHp = data.maxHp; }
    });

    socket.on('xp_update', data => {
      const p = Player.get(); if (p) { p.xp = data.xp; p.level = data.level; p.xpNeeded = data.xpNeeded; }
    });

    socket.on('level_up', data => {
      const p = Player.get();
      if (p) {
        p.level = data.level; p.maxHp = data.maxHp; p.hp = data.maxHp;
        if (data.maxStamina) { p.maxStamina = data.maxStamina; p.stamina = data.maxStamina; }
        if (data.maxMana)    { p.maxMana    = data.maxMana;    p.mana    = data.maxMana;    }
      }
      UI.showLevelUp(data.level);
      VFX.spawn('levelup', p?.x||400, p?.y||300);
    });

    socket.on('gold_update', data => {
      const p = Player.get(); if (p) p.gold = data.gold;
    });

    socket.on('full_restore', data => {
      const p = Player.get();
      if (p) {
        if (data.stamina != null) { p.stamina = data.stamina; p.maxStamina = data.maxStamina; }
        if (data.mana    != null) { p.mana    = data.mana;    p.maxMana    = data.maxMana;    }
      }
    });

    // ── CORRECTION BUG 2 + 3 : mort → restaure arme + zone normale ──
    socket.on('player_died', data => {
      const p = Player.get();
      if (p) {
        p.x = data.respawnX; p.y = data.respawnY;
        p.state = 'idle'; p.hp = p.maxHp;
        p.poisoned = false; p.slowed = false;
        p.poisonTimer = 0;  p.slowTimer = 0;

        // Restaure l'arme sauvegardée si on était en mer
        if (p._savedWeapon) {
          p.weapon       = p._savedWeapon;
          p._savedWeapon = null;
        } else if (data.weapon) {
          p.weapon = data.weapon;
        }

        if (data.inventory !== undefined) p.inventory = data.inventory;
      }
      // Charge la zone de respawn (toujours town_start = pas de mer)
      loadZone(data.zone || 'town_start');
      showMessage('💀 VOUS ÊTES MORT — Inventaire perdu !', '#e03030');
    });

    socket.on('teleport', data => {
      const p = Player.get(); if (p) { p.x = data.x; p.y = data.y; }
    });

    socket.on('teleport_zone', data => {
      const p = Player.get(); if (!p) return;
      if (data.zone && data.zone !== currentZone) {
        loadZone(data.zone);
        socket.emit('change_zone', data.zone);
      }
      p.x = data.x; p.y = data.y;
      Game.showMessage(`📍 Téléporté vers ${data.zone || currentZone}`, '#f0c040');
    });

    socket.on('kicked', data => {
      alert(data.reason || 'Vous avez été expulsé.');
      location.reload();
    });

    socket.on('set_lang',         data => { setLangDirect(data.lang); });
    socket.on('open_admin_panel', ()   => { Chat.openAdminPanel?.(); });
    socket.on('admin_revoked',    ()   => { showMessage('🚫 Droits administrateur révoqués.', '#e03030'); });

    // ── CORRECTION BUG 1 : VFX multijoueur selon l'arme reçue ──
    socket.on('player_attacked', data => {
      const w = data.weapon ? (Combat.WEAPONS[data.weapon] || Combat.WEAPONS.sword) : Combat.WEAPONS.sword;
      if (data.angle !== undefined) {
        VFX.spawnDirectional(w.vfx, data.x, data.y, data.angle);
      } else {
        // Fallback directionnel selon facing
        const angle = data.direction < 0 ? Math.PI : 0;
        VFX.spawnDirectional(w.vfx, data.x, data.y, angle);
      }
    });
  }

  function showMessage(text, color) { UI.showMessage(text, color); }

  return { start, loadZone, showMessage };
})();