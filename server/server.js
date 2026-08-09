// ============================================================
//  ELDORIA — Serveur Principal
// ============================================================
const express = require('express');
const http    = require('http');
const { Server } = require('socket.io');
const path   = require('path');
const fs     = require('fs');
const crypto = require('crypto');

const app    = express();
const server = http.createServer(app);
const io     = new Server(server, { cors: { origin: '*' } });

const PORT       = 3000;
const SAVE_FILE  = path.join(__dirname, 'data', 'players.json');
const ADMIN_PASSWORD = 'GodFirst';

if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
}

function hashPassword(password) {
  return crypto.createHash('sha256').update(String(password) + 'eldoria_salt').digest('hex');
}

function loadPlayers() {
  if (!fs.existsSync(SAVE_FILE)) return {};
  try { return JSON.parse(fs.readFileSync(SAVE_FILE, 'utf8')); }
  catch { return {}; }
}

function savePlayers() {
  fs.writeFileSync(SAVE_FILE, JSON.stringify(playerDB, null, 2));
}

let playerDB         = loadPlayers();
let connectedPlayers = {};
let onlinePlayers    = {};
let admins           = new Set();

setInterval(() => {
  for (const [pseudo, data] of Object.entries(onlinePlayers)) {
    if (playerDB[pseudo]) {
      playerDB[pseudo].x    = data.x;
      playerDB[pseudo].y    = data.y;
      playerDB[pseudo].zone = data.zone;
    }
  }
  savePlayers();
}, 30000);

app.use(express.static(path.join(__dirname, '../client')));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

function validatePseudo(pseudo) {
  if (!pseudo || pseudo.length === 0) return { ok:false, reason:'empty' };
  if (pseudo.length < 2)              return { ok:false, reason:'too_short' };
  if (pseudo.length > 15)             return { ok:false, reason:'too_long' };
  if (!/^[a-zA-Z0-9_\-àâéèêëîïôùûüÿç]+$/.test(pseudo)) return { ok:false, reason:'invalid_chars' };
  return { ok:true };
}

function createNewPlayer(pseudo, passwordHash) {
  return {
    pseudo, passwordHash,
    level:1, xp:0,
    hp:100, maxHp:100,
    stamina:100, maxStamina:100,
    mana:50, maxMana:50,
    gold:0, weapon:'sword', armor:'leather',
    inventory:[],
    x:400, y:300, zone:'town_start',
    kills:0, deaths:0,
    createdAt:Date.now(), isAdmin:false
  };
}

function isAdmin(pseudo) { return admins.has(pseudo); }

function getSocketByPseudo(pseudo) {
  return onlinePlayers[pseudo]?.socketId || null;
}

function getOnlineSnapshot(excludePseudo) {
  const result = {};
  for (const [p, data] of Object.entries(onlinePlayers)) {
    if (p !== excludePseudo) result[p] = data;
  }
  return result;
}

io.on('connection', (socket) => {
  console.log(`[+] Connexion : ${socket.id}`);

  socket.on('check_pseudo', (pseudo, cb) => {
    cb({ exists: !!playerDB[pseudo] });
  });

  socket.on('register', (data, cb) => {
    let pseudo, password;
    if (typeof data === 'object' && data !== null) {
      pseudo   = String(data.pseudo   || '').trim();
      password = String(data.password || '');
    } else return cb({ ok:false, reason:'invalid_data' });

    const pseudoCheck = validatePseudo(pseudo);
    if (!pseudoCheck.ok) return cb({ ok:false, reason:pseudoCheck.reason });
    if (!password || password.length < 4)  return cb({ ok:false, reason:'pwd_too_short' });
    if (password.length > 50)              return cb({ ok:false, reason:'pwd_too_long' });

    const taken = Object.keys(playerDB).some(p => p.toUpperCase() === pseudo.toUpperCase());
    if (taken) return cb({ ok:false, reason:'taken' });

    const passwordHash = hashPassword(password);
    const newPlayer    = createNewPlayer(pseudo, passwordHash);
    playerDB[pseudo]   = newPlayer;
    savePlayers();

    connectedPlayers[socket.id] = pseudo;
    onlinePlayers[pseudo] = {
      socketId:socket.id, x:newPlayer.x, y:newPlayer.y,
      zone:newPlayer.zone, hp:newPlayer.hp, maxHp:newPlayer.maxHp,
      weapon:newPlayer.weapon, level:newPlayer.level, facing:1
    };
    socket.join(newPlayer.zone);
    socket.emit('online_players', {});

    const p = { ...newPlayer }; delete p.passwordHash;
    cb({ ok:true, player:p });

    io.emit('chat_message', {
      type:'system',
      text:`⚔️ ${pseudo} a rejoint Eldoria pour la première fois !`,
      textEn:`⚔️ ${pseudo} joined Eldoria for the first time!`,
      timestamp:Date.now()
    });
    console.log(`[REGISTER] ${pseudo}`);
  });

  socket.on('login', (data, cb) => {
    let pseudo, password;
    if (typeof data === 'object' && data !== null) {
      pseudo   = String(data.pseudo   || '').trim();
      password = String(data.password || '');
    } else return cb({ ok:false, reason:'invalid_data' });

    if (!playerDB[pseudo])       return cb({ ok:false, reason:'not_found' });
    if (playerDB[pseudo].banned) return cb({ ok:false, reason:'banned' });

    if (playerDB[pseudo].passwordHash) {
      if (hashPassword(password) !== playerDB[pseudo].passwordHash)
        return cb({ ok:false, reason:'wrong_password' });
    }

    if (Object.values(connectedPlayers).includes(pseudo))
      return cb({ ok:false, reason:'already_online' });

    connectedPlayers[socket.id] = pseudo;
    onlinePlayers[pseudo] = {
      socketId:socket.id, x:playerDB[pseudo].x, y:playerDB[pseudo].y,
      zone:playerDB[pseudo].zone, hp:playerDB[pseudo].hp, maxHp:playerDB[pseudo].maxHp,
      weapon:playerDB[pseudo].weapon, level:playerDB[pseudo].level, facing:1
    };

    socket.join(playerDB[pseudo].zone);
    const p = { ...playerDB[pseudo], isAdmin:isAdmin(pseudo) }; delete p.passwordHash;
    cb({ ok:true, player:p });

    socket.broadcast.emit('player_joined', { pseudo, ...onlinePlayers[pseudo] });
    socket.emit('online_players', getOnlineSnapshot(pseudo));

    io.emit('chat_message', {
      type:'system', text:`${pseudo} a rejoint Eldoria !`,
      textEn:`${pseudo} joined Eldoria!`, timestamp:Date.now()
    });
    console.log(`[LOGIN] ${pseudo}`);
  });

  socket.on('save_inventory', (data, cb) => {
    const pseudo = connectedPlayers[socket.id];
    if (!pseudo || !playerDB[pseudo]) return cb({ ok:false });
    if (Array.isArray(data.inventory)) playerDB[pseudo].inventory = data.inventory;
    if (data.weapon && typeof data.weapon === 'string') playerDB[pseudo].weapon = data.weapon;
    savePlayers();
    console.log(`[SAVE_INV] ${pseudo} — ${data.inventory?.length || 0} items, arme: ${data.weapon}`);
    cb({ ok:true });
  });

  socket.on('admin_login', (password, cb) => {
    const pseudo = connectedPlayers[socket.id];
    if (!pseudo) return cb({ ok:false, reason:'not_logged' });
    if (String(password) === ADMIN_PASSWORD) {
      admins.add(pseudo);
      console.log(`[ADMIN] ${pseudo} est devenu admin.`);
      io.emit('chat_message', {
        type:'system', text:`👑 ${pseudo} est maintenant administrateur.`,
        textEn:`👑 ${pseudo} is now an administrator.`, timestamp:Date.now()
      });
      cb({ ok:true });
    } else {
      cb({ ok:false, reason:'wrong_password' });
    }
  });

  socket.on('admin_logout', () => {
    const pseudo = connectedPlayers[socket.id];
    if (!pseudo) return;
    admins.delete(pseudo);
    socket.emit('chat_message', { type:'system', text:'Vous avez quitté le mode administrateur.' });
  });

  socket.on('player_move', (data) => {
    const pseudo = connectedPlayers[socket.id];
    if (!pseudo) return;
    onlinePlayers[pseudo] = {
      ...onlinePlayers[pseudo],
      x:data.x, y:data.y, facing:data.facing, state:data.state
    };
    playerDB[pseudo].x = data.x;
    playerDB[pseudo].y = data.y;
    socket.to(onlinePlayers[pseudo].zone).emit('player_moved', { pseudo, ...data });
  });

  socket.on('change_zone', (newZone) => {
    const pseudo = connectedPlayers[socket.id];
    if (!pseudo) return;
    const oldZone = onlinePlayers[pseudo]?.zone;
    if (oldZone) socket.leave(oldZone);
    socket.join(newZone);
    onlinePlayers[pseudo].zone = newZone;
    playerDB[pseudo].zone      = newZone;
    io.emit('chat_message', {
      type:'system', text:`${pseudo} est entré dans : ${newZone}`,
      textEn:`${pseudo} entered: ${newZone}`, timestamp:Date.now()
    });
  });

  socket.on('player_attack', (data) => {
    const pseudo = connectedPlayers[socket.id];
    if (!pseudo) return;
    socket.to(onlinePlayers[pseudo]?.zone).emit('player_attacked', { pseudo, ...data });
  });

  socket.on('mob_hit', (data) => {
    const pseudo = connectedPlayers[socket.id];
    if (!pseudo || !playerDB[pseudo]) return;
    const player = playerDB[pseudo];
    player.hp = Math.max(0, player.hp - (data.damage || 10));
    socket.emit('hp_update', { hp:player.hp, maxHp:player.maxHp });

    if (player.hp <= 0) {
      player.deaths++;
      player.hp    = player.maxHp;
      player.x     = 400; player.y = 300;
      playerDB[pseudo].zone = 'town_start';

      const savedWeapon = playerDB[pseudo].weapon;
      playerDB[pseudo].inventory = [];
      playerDB[pseudo].weapon    = savedWeapon;
      savePlayers();

      socket.emit('player_died', {
        respawnX:400, respawnY:300, zone:'town_start',
        weapon:savedWeapon, inventory:[]
      });

      io.emit('chat_message', {
        type:'system',
        text:`💀 ${pseudo} est mort. Il perd son inventaire mais conserve son arme.`,
        textEn:`💀 ${pseudo} died. Lost inventory but kept their weapon.`,
        timestamp:Date.now()
      });
    }
  });

  socket.on('gain_xp', (amount) => {
    const pseudo = connectedPlayers[socket.id];
    if (!pseudo || !playerDB[pseudo]) return;
    const player = playerDB[pseudo];
    player.xp += amount; player.kills++;

    let xpNeeded = player.level * 100;
    while (player.xp >= xpNeeded) {
      player.xp     -= xpNeeded;
      player.level++;
      player.maxHp      += 20; player.hp          = player.maxHp;
      player.maxStamina += 15; player.stamina      = player.maxStamina;
      player.maxMana    += 10; player.mana         = player.maxMana;
      xpNeeded           = player.level * 100;

      socket.emit('level_up', {
        level:player.level, maxHp:player.maxHp,
        maxStamina:player.maxStamina, maxMana:player.maxMana
      });

      io.emit('chat_message', {
        type:'system',
        text:`🎉 ${pseudo} est passé niveau ${player.level} !`,
        textEn:`🎉 ${pseudo} reached level ${player.level}!`,
        timestamp:Date.now()
      });
    }
    socket.emit('xp_update', { xp:player.xp, level:player.level, xpNeeded:player.level*100 });
  });

  socket.on('chat_message', (msg) => {
    const pseudo = connectedPlayers[socket.id];
    if (!pseudo) return;
    const text = String(msg).substring(0, 200).trim();
    if (!text) return;

    if (text.toLowerCase() === '/admin') { socket.emit('open_admin_panel'); return; }
    if (text.startsWith('/') && isAdmin(pseudo)) { handleAdminCommand(socket, pseudo, text); return; }
    if (text.startsWith('/')) { handlePlayerCommand(socket, pseudo, text); return; }

    io.emit('chat_message', {
      type:'player', pseudo, text,
      timestamp:Date.now(), isAdmin:isAdmin(pseudo)
    });
  });

  socket.on('disconnect', () => {
    const pseudo = connectedPlayers[socket.id];
    if (pseudo) {
      if (onlinePlayers[pseudo]) {
        playerDB[pseudo].x    = onlinePlayers[pseudo].x;
        playerDB[pseudo].y    = onlinePlayers[pseudo].y;
        playerDB[pseudo].zone = onlinePlayers[pseudo].zone;
      }
      playerDB[pseudo].hp = Math.max(1, playerDB[pseudo].hp);
      admins.delete(pseudo);
      savePlayers();
      delete connectedPlayers[socket.id];
      delete onlinePlayers[pseudo];
      io.emit('player_left', { pseudo });
      io.emit('chat_message', {
        type:'system', text:`${pseudo} a quitté Eldoria.`,
        textEn:`${pseudo} left Eldoria.`, timestamp:Date.now()
      });
      console.log(`[-] Déconnexion : ${pseudo}`);
    }
  });
});

// ════════════════════════════════════════════════════════════
//  COMMANDES ADMIN
// ════════════════════════════════════════════════════════════
function handleAdminCommand(socket, pseudo, text) {
  const parts = text.split(' ');
  const cmd   = parts[0].toLowerCase();

  switch (cmd) {
    case '/kick': {
      const target = parts[1];
      if (!target) return socket.emit('chat_message', { type:'system', text:'Usage: /kick <pseudo>' });
      const ts = getSocketByPseudo(target);
      if (ts) {
        io.to(ts).emit('kicked', { reason:'Expulsé par un administrateur.' });
        io.emit('chat_message', { type:'system', text:`[ADMIN] ${target} a été expulsé.`, timestamp:Date.now() });
      } else socket.emit('chat_message', { type:'system', text:`Joueur ${target} introuvable.` });
      break;
    }
    case '/ban': {
      const target = parts[1];
      if (!target) return socket.emit('chat_message', { type:'system', text:'Usage: /ban <pseudo>' });
      if (playerDB[target]) {
        playerDB[target].banned = true; savePlayers();
        const ts = getSocketByPseudo(target);
        if (ts) io.to(ts).emit('kicked', { reason:'Vous avez été banni.' });
        io.emit('chat_message', { type:'system', text:`[ADMIN] ${target} a été banni.`, timestamp:Date.now() });
      } else socket.emit('chat_message', { type:'system', text:`Joueur ${target} introuvable.` });
      break;
    }
    case '/unban': {
      const target = parts[1];
      if (!target) return socket.emit('chat_message', { type:'system', text:'Usage: /unban <pseudo>' });
      if (playerDB[target]) {
        playerDB[target].banned = false; savePlayers();
        socket.emit('chat_message', { type:'system', text:`${target} a été débanni.` });
      }
      break;
    }

    // ── /tp — CORRIGÉ : téléporte l'admin vers la zone ET coordonnées de la cible ──
    case '/tp': {
      const target = parts[1];
      if (!target) return socket.emit('chat_message', { type:'system', text:'Usage: /tp <pseudo>' });
      if (!onlinePlayers[target]) return socket.emit('chat_message', { type:'system', text:`${target} n'est pas en ligne.` });

      const targetData  = onlinePlayers[target];
      const targetZone  = targetData.zone;
      const targetX     = targetData.x;
      const targetY     = targetData.y;
      const adminZone   = onlinePlayers[pseudo]?.zone;

      // Change la zone de l'admin si nécessaire
      if (adminZone && adminZone !== targetZone) {
        socket.leave(adminZone);
        socket.join(targetZone);
        if (onlinePlayers[pseudo]) onlinePlayers[pseudo].zone = targetZone;
        if (playerDB[pseudo]) playerDB[pseudo].zone = targetZone;
      }

      // Téléporte aux coordonnées
      socket.emit('teleport_zone', { x:targetX, y:targetY, zone:targetZone });
      socket.emit('chat_message', { type:'system', text:`Téléporté vers ${target} (${targetZone}).` });
      break;
    }

    // ── /br — CORRIGÉ : téléporte la cible vers la zone ET coordonnées de l'admin ──
    case '/br': {
      const target = parts[1];
      if (!target) return socket.emit('chat_message', { type:'system', text:'Usage: /br <pseudo>' });
      if (!onlinePlayers[target]) return socket.emit('chat_message', { type:'system', text:`${target} n'est pas en ligne.` });

      const adminData  = onlinePlayers[pseudo];
      const adminZone  = adminData?.zone;
      const adminX     = adminData?.x || 400;
      const adminY     = adminData?.y || 300;
      const targetZone = onlinePlayers[target]?.zone;
      const ts         = getSocketByPseudo(target);

      if (ts) {
        // Change la zone de la cible si nécessaire
        if (targetZone && targetZone !== adminZone) {
          const targetSocket = io.sockets.sockets.get(ts);
          if (targetSocket) {
            targetSocket.leave(targetZone);
            targetSocket.join(adminZone);
          }
          if (onlinePlayers[target]) onlinePlayers[target].zone = adminZone;
          if (playerDB[target]) playerDB[target].zone = adminZone;
        }

        // Téléporte aux coordonnées de l'admin
        io.to(ts).emit('teleport_zone', { x:adminX, y:adminY, zone:adminZone });
        socket.emit('chat_message', { type:'system', text:`${target} téléporté vers vous (${adminZone}).` });
      }
      break;
    }

    case '/give_gold': {
      const target = parts[1];
      const amount = parseInt(parts[2]);
      if (!target || isNaN(amount) || amount <= 0)
        return socket.emit('chat_message', { type:'system', text:'Usage: /give_gold <pseudo> <montant>' });
      if (!playerDB[target]) return socket.emit('chat_message', { type:'system', text:`Joueur ${target} introuvable.` });
      playerDB[target].gold = (playerDB[target].gold || 0) + amount;
      savePlayers();
      const ts = getSocketByPseudo(target);
      if (ts) {
        io.to(ts).emit('gold_update', { gold:playerDB[target].gold });
        io.to(ts).emit('chat_message', { type:'system', text:`💰 Vous avez reçu ${amount} or de l'administrateur !` });
      }
      socket.emit('chat_message', { type:'system', text:`✅ ${amount} or donné à ${target}.` });
      break;
    }
    case '/announce': {
      const msg = parts.slice(1).join(' ');
      if (!msg) return socket.emit('chat_message', { type:'system', text:'Usage: /announce <message>' });
      io.emit('chat_message', { type:'announce', text:`📢 ${msg}`, timestamp:Date.now() });
      break;
    }
    case '/heal': {
      const target = parts[1] || pseudo;
      if (playerDB[target]) {
        playerDB[target].hp      = playerDB[target].maxHp;
        playerDB[target].stamina = playerDB[target].maxStamina;
        playerDB[target].mana    = playerDB[target].maxMana;
        const ts = getSocketByPseudo(target);
        if (ts) {
          io.to(ts).emit('hp_update', { hp:playerDB[target].hp, maxHp:playerDB[target].maxHp });
          io.to(ts).emit('full_restore', {
            stamina:playerDB[target].stamina, maxStamina:playerDB[target].maxStamina,
            mana:playerDB[target].mana,       maxMana:playerDB[target].maxMana
          });
        }
        socket.emit('chat_message', { type:'system', text:`${target} entièrement soigné.` });
      }
      break;
    }
    case '/list': {
      const list = Object.keys(onlinePlayers).map(p => isAdmin(p)?`👑${p}`:p).join(', ') || 'Aucun';
      socket.emit('chat_message', { type:'system', text:`En ligne : ${list}` });
      break;
    }
    case '/setlevel': {
      const target = parts[1]; const lvl = parseInt(parts[2]);
      if (!target || isNaN(lvl)) return socket.emit('chat_message', { type:'system', text:'Usage: /setlevel <pseudo> <niveau>' });
      if (playerDB[target]) {
        playerDB[target].level      = lvl;
        playerDB[target].maxHp      = 100+(lvl-1)*20; playerDB[target].hp      = playerDB[target].maxHp;
        playerDB[target].maxStamina = 100+(lvl-1)*15; playerDB[target].stamina = playerDB[target].maxStamina;
        playerDB[target].maxMana    = 50 +(lvl-1)*10; playerDB[target].mana    = playerDB[target].maxMana;
        savePlayers();
        const ts = getSocketByPseudo(target);
        if (ts) io.to(ts).emit('level_up', {
          level:lvl, maxHp:playerDB[target].maxHp,
          maxStamina:playerDB[target].maxStamina, maxMana:playerDB[target].maxMana
        });
        socket.emit('chat_message', { type:'system', text:`${target} est maintenant niveau ${lvl}.` });
      }
      break;
    }
    case '/revoke': {
      const target = parts[1];
      if (!target) return socket.emit('chat_message', { type:'system', text:'Usage: /revoke <pseudo>' });
      if (admins.has(target)) {
        admins.delete(target);
        const ts = getSocketByPseudo(target);
        if (ts) io.to(ts).emit('admin_revoked');
        socket.emit('chat_message', { type:'system', text:`Droits admin retirés à ${target}.` });
      } else socket.emit('chat_message', { type:'system', text:`${target} n'est pas admin.` });
      break;
    }
    case '/adminlist': {
      const list = [...admins].join(', ') || 'Aucun admin actif';
      socket.emit('chat_message', { type:'system', text:`Admins actifs : ${list}` });
      break;
    }
    case '/help':
      socket.emit('chat_message', {
        type:'system',
        text:'[ADMIN] /kick /ban /unban /tp /br /give_gold /announce /heal /list /setlevel /revoke /adminlist /help'
      });
      break;
    default:
      socket.emit('chat_message', { type:'system', text:`Commande inconnue : ${cmd}` });
  }
}

function handlePlayerCommand(socket, pseudo, text) {
  const parts = text.split(' ');
  const cmd   = parts[0].toLowerCase();
  switch (cmd) {
    case '/help':
      socket.emit('chat_message', { type:'system', text:'Commandes : /who, /stats, /lang fr|en, /admin' });
      break;
    case '/who': {
      const list = Object.keys(onlinePlayers).map(p => isAdmin(p)?`👑${p}`:p).join(', ') || 'Aucun';
      socket.emit('chat_message', { type:'system', text:`En ligne : ${list}` });
      break;
    }
    case '/stats': {
      const p = playerDB[pseudo];
      if (p) socket.emit('chat_message', {
        type:'system',
        text:`[${pseudo}] Niv.${p.level} | HP:${p.hp}/${p.maxHp} | Stamina:${p.stamina}/${p.maxStamina} | Mana:${p.mana}/${p.maxMana} | Or:${p.gold} | Kills:${p.kills}`
      });
      break;
    }
    case '/lang': {
      const lang = parts[1];
      if (lang==='fr'||lang==='en') socket.emit('set_lang', { lang });
      else socket.emit('chat_message', { type:'system', text:'Usage: /lang fr|en' });
      break;
    }
    default:
      socket.emit('chat_message', { type:'system', text:'Commande inconnue. Tapez /help' });
  }
}

server.listen(PORT, () => {
  console.log(`\n⚔️  ELDORIA Server lancé sur http://localhost:${PORT}`);
  console.log(`   Mot de passe admin : ${ADMIN_PASSWORD}`);
  console.log(`   Joueurs enregistrés : ${Object.keys(playerDB).length}\n`);
});