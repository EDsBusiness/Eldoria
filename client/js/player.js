// ============================================================
//  ELDORIA — Logique du Joueur Local
// ============================================================

const Player = (() => {

  const SPEED         = 110;
  const STAMINA_REGEN = 22;
  const MANA_REGEN    = 8;
  const HP_REGEN      = 22; // ── Même vitesse que stamina ──
  const PARRY_WINDOW  = 0.22;
  const MAX_INVENTORY = 48; // ── Limite étendue ──

  let state = null;

  const keys = {};
  document.addEventListener('keydown', e => {
    if (document.activeElement.tagName === 'INPUT') return;
    keys[e.code] = true;
  });
  document.addEventListener('keyup', e => { keys[e.code] = false; });

  const mouse = { x: 0, y: 0, worldX: 0, worldY: 0 };
  document.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (typeof Renderer !== 'undefined') {
      const cam   = Renderer.getCam();
      const scale = Renderer.getScale();
      mouse.worldX = (e.clientX + cam.x) / scale;
      mouse.worldY = (e.clientY + cam.y) / scale;
    }
  });

  function init(data) {
    state = {
      pseudo:     data.pseudo,
      level:      data.level      || 1,
      xp:         data.xp         || 0,
      hp:         data.hp         || 100,
      maxHp:      data.maxHp      || 100,
      stamina:    data.stamina    || 100,
      maxStamina: data.maxStamina || 100,
      mana:       data.mana       || 50,
      maxMana:    data.maxMana    || 50,
      gold:       data.gold       || 0,
      weapon:     data.weapon     || 'sword',
      inventory:  data.inventory  || [],
      kills:      data.kills      || 0,
      deaths:     data.deaths     || 0,
      isAdmin:    data.isAdmin    || false,
      x: data.x || 400, y: data.y || 300,
      vx: 0, vy: 0, facing: 1,
      attackTimer: 0, parryTimer: 0, parryActive: false,
      rollTimer: 0, rolling: false, rollVx: 0, rollVy: 0,
      invincible: 0,
      state: 'idle', animFrame: 0, animTimer: 0,
      xpNeeded: (data.level || 1) * 100,
      poisoned: false, poisonTimer: 0, poisonDamage: 0, _poisonTick: 0,
      slowed:   false, slowTimer:   0,
      _savedWeapon: null,
    };
  }

  function update(dt, map, mobs, socket) {
    if (!state || state.state === 'dead') return;
    const s = state;

    s.attackTimer = Math.max(0, s.attackTimer - dt);
    s.parryTimer  = Math.max(0, s.parryTimer  - dt);
    s.rollTimer   = Math.max(0, s.rollTimer   - dt);
    s.invincible  = Math.max(0, s.invincible  - dt);

    const w = Combat.WEAPONS[s.weapon] || Combat.WEAPONS.sword;
    s.parryActive = s.parryTimer > w.cooldown - PARRY_WINDOW;

    // ── Régénération ──────────────────────────────────────
    if (!s.rolling) s.stamina = Math.min(s.maxStamina, s.stamina + STAMINA_REGEN * dt);
    s.mana = Math.min(s.maxMana, s.mana + MANA_REGEN * dt);
    // HP regen = même vitesse que stamina
    if (!s.poisoned && s.invincible <= 0 && s.hp < s.maxHp) {
      s.hp = Math.min(s.maxHp, s.hp + HP_REGEN * dt);
    }

    // ── Empoisonnement ────────────────────────────────────
    if (s.poisoned) {
      s.poisonTimer -= dt;
      if (s.poisonTimer <= 0) {
        s.poisoned = false; s._poisonTick = 0;
        Game.showMessage('✅ Empoisonnement terminé.', '#80e040');
      } else {
        s._poisonTick += dt;
        if (s._poisonTick >= 1.0) {
          s._poisonTick = 0;
          s.hp = Math.max(1, s.hp - s.poisonDamage);
          VFX.spawn('poison_effect', s.x, s.y - 10);
          Game.showMessage(`☠️ Venin -${s.poisonDamage}`, '#80e040');
        }
      }
    }

    // ── Ralentissement ────────────────────────────────────
    if (s.slowed) {
      s.slowTimer -= dt;
      if (s.slowTimer <= 0) {
        s.slowed = false;
        Game.showMessage('✅ Ralentissement terminé.', '#f0c040');
      } else {
        if (Math.random() < 0.08) VFX.spawn('slow_effect', s.x, s.y);
      }
    }

    s.facing = (mouse.worldX - s.x) >= 0 ? 1 : -1;

    const slowMult = s.slowed ? 0.4 : 1;

    if (s.rolling) {
      s.x += s.rollVx * dt;
      s.y += s.rollVy * dt;
      if (s.rollTimer <= 0) { s.rolling = false; s.invincible = 0.15; }
    } else {
      let mx = 0, my = 0;
      if (keys['KeyZ'] || keys['ArrowUp'])    my -= 1;
      if (keys['KeyS'] || keys['ArrowDown'])  my += 1;
      if (keys['KeyQ'] || keys['ArrowLeft'])  mx -= 1;
      if (keys['KeyD'] || keys['ArrowRight']) mx += 1;

      if (mx !== 0 || my !== 0) {
        const len = Math.sqrt(mx*mx + my*my); mx /= len; my /= len;
        const spd = SPEED * (s.attackTimer > 0 ? 0.35 : 1) * slowMult;
        const nx  = s.x + mx * spd * dt;
        const ny  = s.y + my * spd * dt;
        if (map && !World.isSolidAt(map, nx, s.y)) s.x = nx;
        if (map && !World.isSolidAt(map, s.x, ny)) s.y = ny;
        s.state = 'walk';
      } else {
        s.state = s.attackTimer > 0 ? 'attack' : 'idle';
      }

      s.animTimer += dt;
      if (s.animTimer > 0.15) { s.animTimer = 0; s.animFrame ^= 1; }

      if (keys['Space'] && s.stamina >= 25 && s.rollTimer <= 0) {
        const rdx = (keys['KeyD']||keys['ArrowRight']) ? 1 : (keys['KeyQ']||keys['ArrowLeft']) ? -1 : s.facing;
        const rdy = (keys['KeyS']||keys['ArrowDown'])  ? 1 : (keys['KeyZ']||keys['ArrowUp'])   ? -1 : 0;
        s.rollVx = rdx * 200; s.rollVy = rdy * 200;
        s.rolling    = true;
        s.rollTimer  = 0.35;
        s.invincible = 0.35;
        s.stamina   -= 25;
        keys['Space'] = false;
        VFX.spawn('parry', s.x, s.y);
      }
    }

    updateStatusBadges();
  }

  function updateStatusBadges() {
    const s = state; if (!s) return;
    let container = document.getElementById('status-effects');
    if (!container) {
      container = document.createElement('div');
      container.id = 'status-effects';
      document.getElementById('screen-game')?.appendChild(container);
    }
    container.innerHTML = '';
    if (s.poisoned) {
      const b = document.createElement('div');
      b.className   = 'status-badge status-poison';
      b.textContent = `☠️ Venin ${Math.ceil(s.poisonTimer)}s`;
      container.appendChild(b);
    }
    if (s.slowed) {
      const b = document.createElement('div');
      b.className   = 'status-badge status-slow';
      b.textContent = `🏺 Ralenti ${Math.ceil(s.slowTimer)}s`;
      container.appendChild(b);
    }
  }

  function attack(map, mobs, socket) {
    const s = state;
    if (!s || s.state === 'dead') return;
    const w = Combat.WEAPONS[s.weapon] || Combat.WEAPONS.sword;
    if (s.attackTimer > 0 || s.stamina < w.stamina) return;

    s.attackTimer = w.cooldown;
    s.stamina    -= w.stamina;

    const dx    = mouse.worldX - s.x;
    const dy    = mouse.worldY - s.y;
    const dist  = Math.sqrt(dx*dx + dy*dy) || 1;
    const angle = Math.atan2(dy, dx);
    const dirX  = dx/dist, dirY = dy/dist;

    VFX.spawnDirectional(w.vfx, s.x + dirX*20, s.y + dirY*20, angle);
    if (socket) socket.emit('player_attack', { x:s.x, y:s.y, weapon:s.weapon, direction:s.facing, angle });

    if (mobs) {
      for (const mob of mobs) {
        if (mob.state === 'dead') continue;
        const mdx     = mob.x - s.x, mdy = mob.y - s.y;
        const mobDist = Math.sqrt(mdx*mdx + mdy*mdy);
        if (mobDist > w.range) continue;
        const mobAngle = Math.atan2(mdy, mdx);
        let diff = Math.abs(angle - mobAngle);
        if (diff > Math.PI) diff = Math.PI*2 - diff;
        if (diff > Math.PI/2) continue;
        const { dmg, crit } = Combat.calcDamage(s.weapon, s.level);
        const finalDmg = crit ? dmg*2 : dmg;
        const dead     = mob.takeDamage(finalDmg);
        VFX.spawn(w.hitVfx, mob.x, mob.y);
        if (crit) Game.showMessage(`💥 CRITIQUE ! -${finalDmg}`, '#f0c040');
        else      Game.showMessage(`-${finalDmg}`, '#ff8080');
        if (dead) {
          VFX.spawn('death', mob.x, mob.y);
          const loot = mob.getLoot();
          s.gold += loot.gold;
          if (socket) socket.emit('gain_xp', mob.xp);
          if (loot.items.length > 0) addItems(loot.items);
          Game.showMessage(`+${mob.xp} XP  +${loot.gold}💰${crit?' CRITIQUE!':''}`, crit?'#f0c040':'#88dd88');
        }
      }
    }
  }

  function attackAngle(angle) {
    const s = state;
    if (!s || s.state === 'dead') return;
    const w = Combat.WEAPONS[s.weapon] || Combat.WEAPONS.sword;
    if (s.attackTimer > 0 || s.stamina < w.stamina) return;
    s.attackTimer = w.cooldown;
    s.stamina    -= w.stamina;
    s.facing      = Math.cos(angle) >= 0 ? 1 : -1;
    VFX.spawnDirectional(w.vfx, s.x + Math.cos(angle)*20, s.y + Math.sin(angle)*20, angle);
    if (Game._mobs) {
      for (const mob of Game._mobs) {
        if (mob.state === 'dead') continue;
        const mdx = mob.x - s.x, mdy = mob.y - s.y;
        const d   = Math.sqrt(mdx*mdx + mdy*mdy);
        if (d > w.range) continue;
        const ma   = Math.atan2(mdy, mdx);
        let diff   = Math.abs(angle - ma);
        if (diff > Math.PI) diff = Math.PI*2 - diff;
        if (diff > Math.PI/2) continue;
        const { dmg, crit } = Combat.calcDamage(s.weapon, s.level);
        const fd   = crit ? dmg*2 : dmg;
        const dead = mob.takeDamage(fd);
        VFX.spawn(w.hitVfx, mob.x, mob.y);
        if (dead) {
          VFX.spawn('death', mob.x, mob.y);
          const loot = mob.getLoot();
          s.gold += loot.gold;
          if (Game._socket) Game._socket.emit('gain_xp', mob.xp);
          if (loot.items.length > 0) addItems(loot.items);
        }
        Game.showMessage(`-${fd}`, crit?'#f0c040':'#ff8080');
      }
    }
  }

  function castMagicAngle(angle) {
    const s = state;
    if (!s || s.mana < 20) return;
    s.mana -= 20;
    const w       = Combat.WEAPONS[s.weapon] || Combat.WEAPONS.sword;
    const vfxType = w.type==='frost_magic'?'ice_bolt':w.type==='desert_magic'?'sand_bolt':'magic_bolt';
    VFX.spawnDirectional(vfxType, s.x, s.y, angle);
    if (Game._mobs) {
      let closest = null, cd = 999;
      for (const mob of Game._mobs) {
        if (mob.state === 'dead') continue;
        const mdx = mob.x - s.x, mdy = mob.y - s.y;
        const d   = Math.sqrt(mdx*mdx + mdy*mdy);
        if (d > 220) continue;
        const ma = Math.atan2(mdy, mdx);
        let diff = Math.abs(angle - ma);
        if (diff > Math.PI) diff = Math.PI*2 - diff;
        if (diff > Math.PI/3) continue;
        if (d < cd) { closest = mob; cd = d; }
      }
      if (closest) {
        const dmg  = 15 + s.level*2;
        const dead = closest.takeDamage(dmg);
        VFX.spawn(w.hitVfx||'hit', closest.x, closest.y);
        if (dead) {
          VFX.spawn('death', closest.x, closest.y);
          const loot = closest.getLoot();
          s.gold += loot.gold;
          if (Game._socket) Game._socket.emit('gain_xp', closest.xp);
          if (loot.items.length > 0) addItems(loot.items);
        }
        Game.showMessage(`🔮 -${dmg}`, '#a060ff');
      }
    }
  }

  function startParry() {
    const s = state;
    if (!s || s.parryTimer > 0 || s.stamina < 20) return;
    s.parryTimer = 0.8; s.stamina -= 20;
  }

  function castMagic(map, mobs, socket) {
    const s = state;
    if (!s || s.mana < 20) return;
    s.mana -= 20;
    const dx      = mouse.worldX - s.x;
    const dy      = mouse.worldY - s.y;
    const angle   = Math.atan2(dy, dx);
    const w       = Combat.WEAPONS[s.weapon] || Combat.WEAPONS.sword;
    const vfxType = w.type==='frost_magic'?'ice_bolt':w.type==='desert_magic'?'sand_bolt':'magic_bolt';
    VFX.spawnDirectional(vfxType, s.x, s.y, angle);
    if (mobs) {
      let closest = null, cd = 999;
      for (const mob of mobs) {
        if (mob.state === 'dead') continue;
        const mdx = mob.x - s.x, mdy = mob.y - s.y;
        const d   = Math.sqrt(mdx*mdx + mdy*mdy);
        if (d > 220) continue;
        const ma = Math.atan2(mdy, mdx);
        let diff = Math.abs(angle - ma);
        if (diff > Math.PI) diff = Math.PI*2 - diff;
        if (diff > Math.PI/3) continue;
        if (d < cd) { closest = mob; cd = d; }
      }
      if (closest) {
        const dmg  = 15 + s.level*2;
        const dead = closest.takeDamage(dmg);
        VFX.spawn(w.hitVfx||'hit', closest.x, closest.y);
        if (dead) {
          VFX.spawn('death', closest.x, closest.y);
          const loot = closest.getLoot();
          s.gold += loot.gold;
          if (socket) socket.emit('gain_xp', closest.xp);
          if (loot.items.length > 0) addItems(loot.items);
        }
        const color = w.type==='frost_magic'?'#80d0ff':w.type==='desert_magic'?'#e0b020':'#a060ff';
        Game.showMessage(`🔮 -${dmg}`, color);
      }
    }
  }

  function startRoll(rdx, rdy) {
    const s = state;
    if (!s || s.stamina < 25 || s.rollTimer > 0) return;
    s.rollVx = rdx*200; s.rollVy = rdy*200;
    s.rolling = true; s.rollTimer = 0.35;
    s.invincible = 0.35; s.stamina -= 25;
    VFX.spawn('parry', s.x, s.y);
  }

  function applyPoison(damage, duration) {
    const s = state; if (!s) return;
    s.poisoned = true; s.poisonTimer = duration;
    s.poisonDamage = damage; s._poisonTick = 0;
    Game.showMessage(`☠️ Empoisonné ! (${duration}s)`, '#80e040');
    VFX.spawn('venom_hit', s.x, s.y);
  }

  function applySlow(duration) {
    const s = state; if (!s) return;
    s.slowed = true; s.slowTimer = duration;
    Game.showMessage(`🏺 Ralenti ! (${duration}s)`, '#e0b020');
    VFX.spawn('slow_effect', s.x, s.y);
  }

  // ── useItem avec swap d'arme + menu contextuel ────────────
  function useItem(index) {
    const s = state; if (!s) return;
    const itemId = s.inventory[index]; if (!itemId) return;
    const item   = Combat.ITEMS[itemId]; if (!item) return;

    if (item.effect === 'weapon') {
      // ── SWAP : l'arme actuelle va dans l'inventaire ───────
      const currentWeapon = s.weapon;
      // On retire l'item de l'inventaire à l'index donné
      s.inventory.splice(index, 1);
      // On équipe la nouvelle arme
      s.weapon = item.value;
      // On remet l'ancienne arme dans l'inventaire si elle existe
      // et si ce n'est pas l'arme de départ (sword)
      if (currentWeapon && currentWeapon !== 'sword') {
        // Cherche si l'ancienne arme a un item correspondant
        const oldItemId = Object.keys(Combat.ITEMS).find(id => {
          const it = Combat.ITEMS[id];
          return it.effect === 'weapon' && it.value === currentWeapon;
        });
        if (oldItemId) {
          addItems([oldItemId]);
        }
      }
      Game.showMessage(`⚔️ Arme équipée : ${item.name}`, '#f0c040');
      VFX.spawn('levelup', s.x, s.y);
      return;
    }

    switch (item.effect) {
      case 'heal':
        s.hp = Math.min(s.maxHp, s.hp + item.value);
        VFX.spawn('heal', s.x, s.y);
        Game.showMessage(`💊 +${item.value} HP`, '#40e060');
        break;
      case 'stamina':
        s.stamina = Math.min(s.maxStamina, s.stamina + item.value);
        Game.showMessage(`⚡ +${item.value} Endurance`, '#e0c030');
        break;
      case 'mana':
        s.mana = Math.min(s.maxMana, s.mana + item.value);
        Game.showMessage(`🔮 +${item.value} Mana`, '#a060ff');
        break;
      case 'antidote':
        s.poisoned = false; s.poisonTimer = 0; s._poisonTick = 0;
        VFX.spawn('heal', s.x, s.y);
        Game.showMessage('💊 Empoisonnement soigné !', '#80e040');
        break;
    }
    s.inventory.splice(index, 1);
  }

  function removeItem(index) {
    const s = state; if (!s) return;
    const itemId = s.inventory[index]; if (!itemId) return;
    const item   = Combat.ITEMS[itemId];
    s.inventory.splice(index, 1);
    Game.showMessage(`🗑️ ${item?.name || itemId} supprimé.`, '#a09060');
  }

  // ── addItems avec vérification limite 48 ─────────────────
  function addItems(itemIds) {
    const s = state; if (!s) return;
    for (const id of itemIds) {
      if (s.inventory.length >= MAX_INVENTORY) {
        Game.showMessage('🎒 Votre inventaire est complet !', '#e05040');
        break;
      }
      s.inventory.push(id);
    }
  }

  function getMouse() { return mouse; }
  function get()      { return state; }
  function set(data)  { if (state) Object.assign(state, data); }

  return {
    init, update, attack, attackAngle, castMagicAngle,
    startRoll, startParry, castMagic, useItem, removeItem, addItems,
    applyPoison, applySlow, get, set, keys, getMouse,
    MAX_INVENTORY,
  };
})();