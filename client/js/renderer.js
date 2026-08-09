// ============================================================
//  ELDORIA — Rendu principal
// ============================================================

const Renderer = (() => {

  const TILE  = 16;
  const SCALE = 3;

  let canvas, ctx, miniCanvas, miniCtx, bgCanvas, bgCtx;
  let W, H;
  const cam = { x: 0, y: 0 };

  const SEA_ZONES = new Set(['sea_pirates','sea_sirens','sea_kraken']);

  function init() {
    canvas     = document.getElementById('game-canvas');
    ctx        = canvas.getContext('2d');
    miniCanvas = document.getElementById('minimap-canvas');
    miniCtx    = miniCanvas.getContext('2d');
    bgCanvas   = document.getElementById('bg-canvas');
    bgCtx      = bgCanvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
    initBgScene();
  }

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    if (canvas)   { canvas.width   = W; canvas.height = H; }
    if (bgCanvas) { bgCanvas.width = W; bgCanvas.height = H; }
  }

  function updateCamera(player, map) {
    if (!player || !map) return;
    const targetX = player.x * SCALE - W/2;
    const targetY = player.y * SCALE - H/2;
    const maxX    = map.width  * TILE * SCALE - W;
    const maxY    = map.height * TILE * SCALE - H;
    cam.x += (Math.max(0, Math.min(maxX, targetX)) - cam.x) * 0.12;
    cam.y += (Math.max(0, Math.min(maxY, targetY)) - cam.y) * 0.12;
  }

  let waveTimer = 0;
  function drawOceanBackground(map) {
    waveTimer += 0.016;
    const startTX = Math.max(0, Math.floor(cam.x/SCALE/TILE));
    const startTY = Math.max(0, Math.floor(cam.y/SCALE/TILE));
    const endTX   = Math.min(map.width,  Math.ceil((cam.x/SCALE+W/SCALE)/TILE)+1);
    const endTY   = Math.min(map.height, Math.ceil((cam.y/SCALE+H/SCALE)/TILE)+1);
    for (let ty=startTY; ty<endTY; ty++) {
      for (let tx=startTX; tx<endTX; tx++) {
        const ts = Sprites.tile(map.tiles[ty*map.width+tx]);
        if (ts) ctx.drawImage(ts, tx*TILE, ty*TILE, TILE, TILE);
      }
    }
    ctx.save(); ctx.globalAlpha = 0.12;
    for (let i=0; i<15; i++) {
      const wx = (i*137.5) % (map.width*TILE);
      const wy = (i*89.3)  % (map.height*TILE);
      const wr = 20 + Math.sin(waveTimer+i)*8;
      ctx.strokeStyle='#80c0ff'; ctx.lineWidth=1.5;
      ctx.beginPath(); ctx.arc(wx, wy+Math.sin(waveTimer*0.8+i)*4, wr, 0, Math.PI); ctx.stroke();
    }
    ctx.restore();
  }

  function fadeToBlack(text, duration, callback) {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;background:#000;opacity:0;
      z-index:1000;display:flex;align-items:center;justify-content:center;
      transition:opacity 0.8s ease;pointer-events:all;
    `;
    const label = document.createElement('div');
    label.style.cssText = `
      color:#c8a840;font-size:1.3rem;letter-spacing:0.2em;
      font-family:var(--hud-font);font-style:italic;
      opacity:0;transition:opacity 0.5s ease;text-align:center;
      text-shadow:0 0 20px #c8a84088;
    `;
    label.textContent = text;
    overlay.appendChild(label);
    document.body.appendChild(overlay);
    requestAnimationFrame(() => {
      overlay.style.opacity = '1';
      setTimeout(() => { label.style.opacity = '1'; }, 600);
      setTimeout(() => { label.style.opacity = '0'; }, duration-600);
      setTimeout(() => {
        overlay.style.opacity = '0';
        callback();
        setTimeout(() => overlay.remove(), 900);
      }, duration);
    });
  }

  function drawWeaponInHand(ctx, weaponId, charX, charY, facing, isAttacking) {
    if (!weaponId || weaponId === 'cannon_ball') return;
    const weaponDef = Combat.WEAPONS[weaponId];
    if (!weaponDef) return;
    const sprite = Sprites.get(weaponDef.sprite);
    if (!sprite) return;
    const sw = sprite.width, sh = sprite.height;
    const handOffsetX = facing > 0 ? 10 : -10;
    const handOffsetY = -4;
    const rotation = isAttacking
      ? (facing > 0 ? -Math.PI/4 : Math.PI+Math.PI/4)
      : (facing > 0 ?  Math.PI/6 : Math.PI-Math.PI/6);
    ctx.save();
    ctx.translate(charX+handOffsetX, charY+handOffsetY);
    ctx.rotate(rotation);
    if (facing < 0) ctx.scale(-1,1);
    const scale = 0.55;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sprite, -sw*scale/2, -sh*0.1, sw*scale, sh*scale);
    ctx.restore();
  }

  // ══════════════════════════════════════════════════════════
  //  LOUIS ARNOTE — même taille que les NPCs standard (16x20)
  //  Distinctif : chapeau colonial brun, veste kaki, sacoche
  // ══════════════════════════════════════════════════════════
  function drawLouisArnote(ctx, x, y) {
    // ── Chapeau colonial (brun, bord large) ───────────────
    // Bord du chapeau
    ctx.fillStyle='#6a4010'; ctx.fillRect(x-8, y-29, 16, 2);
    // Calotte
    ctx.fillStyle='#7a5020'; ctx.fillRect(x-5, y-35, 10, 7);
    // Bande dorée
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-5, y-29, 10, 1);
    // Petite plume sur le chapeau
    ctx.fillStyle='#40c0ff'; ctx.fillRect(x+1, y-38, 2, 5);
    ctx.fillStyle='#80e0ff'; ctx.fillRect(x+2, y-38, 1, 3);

    // ── Tête ──────────────────────────────────────────────
    ctx.fillStyle='#d4a574'; ctx.fillRect(x-4, y-26, 8, 8);
    // Yeux
    ctx.fillStyle='#1a0a00'; ctx.fillRect(x-3, y-23, 1, 1);
    ctx.fillStyle='#1a0a00'; ctx.fillRect(x+1, y-23, 1, 1);
    // Moustache (caractéristique de Louis)
    ctx.fillStyle='#5a3010'; ctx.fillRect(x-2, y-20, 4, 1);
    // Bouche
    ctx.fillStyle='#a06040'; ctx.fillRect(x-1, y-19, 2, 1);

    // ── Corps — veste kaki ────────────────────────────────
    ctx.fillStyle='#6a7a48'; ctx.fillRect(x-4, y-18, 8, 9);
    // Boutons de veste
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-1, y-16, 1, 1);
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-1, y-14, 1, 1);
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-1, y-12, 1, 1);
    // Poche poitrine gauche
    ctx.fillStyle='#5a6a38'; ctx.fillRect(x-4, y-17, 3, 2);
    // Sacoche (côté droit, petite)
    ctx.fillStyle='#7a5020'; ctx.fillRect(x+4, y-16, 3, 4);
    ctx.fillStyle='#c8a040'; ctx.fillRect(x+5, y-15, 1, 1);

    // ── Ceinture ──────────────────────────────────────────
    ctx.fillStyle='#3a2008'; ctx.fillRect(x-4, y-10, 8, 2);
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-1, y-10, 2, 2);

    // ── Bras ──────────────────────────────────────────────
    // Bras gauche (tenant une boussole)
    ctx.fillStyle='#6a7a48'; ctx.fillRect(x-7, y-18, 3, 7);
    ctx.fillStyle='#d4a574'; ctx.fillRect(x-7, y-11, 3, 2);
    // Boussole dans la main gauche
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-8, y-10, 4, 3);
    ctx.fillStyle='#e0f0ff'; ctx.fillRect(x-7, y-9,  2, 1);
    ctx.fillStyle='#e03030'; ctx.fillRect(x-7, y-9,  1, 1);
    // Bras droit
    ctx.fillStyle='#6a7a48'; ctx.fillRect(x+4, y-18, 3, 7);
    ctx.fillStyle='#d4a574'; ctx.fillRect(x+4, y-11, 3, 2);

    // ── Jambes ────────────────────────────────────────────
    ctx.fillStyle='#c8a860'; ctx.fillRect(x-4, y-8, 3, 6);
    ctx.fillStyle='#c8a860'; ctx.fillRect(x+1, y-8, 3, 6);
    // Bottes
    ctx.fillStyle='#2a1a08'; ctx.fillRect(x-4, y-3, 3, 3);
    ctx.fillStyle='#2a1a08'; ctx.fillRect(x+1, y-3, 3, 3);

    // ── Point d'exclamation (bleu, explorateur) ───────────
    const bounce = Math.sin(Date.now()*0.003)*1.5;
    ctx.fillStyle='#40c0ff';
    ctx.fillRect(x-1, Math.floor(y-43+bounce), 2, 5);
    ctx.fillRect(x-1, Math.floor(y-37+bounce), 2, 2);

    // ── Nom ───────────────────────────────────────────────
    ctx.fillStyle='#40c0ff'; ctx.font='5px monospace'; ctx.textAlign='center';
    ctx.fillText('Louis Arnote — Explorateur', x, y+7);
  }

  // ══════════════════════════════════════════════════════════
  //  HERMÈS — même taille que les NPCs standard (16x20)
  //  Distinctif : tunique blanche/dorée, casque ailé, caducée
  // ══════════════════════════════════════════════════════════
  function drawHermes(ctx, x, y) {
    // ── Casque ailé ───────────────────────────────────────
    // Aile gauche
    ctx.fillStyle='#f0f0e0'; ctx.fillRect(x-8, y-33, 4, 3);
    ctx.fillStyle='#d8d8c8'; ctx.fillRect(x-9, y-32, 3, 2);
    // Calotte du casque
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-4, y-35, 8, 7);
    ctx.fillStyle='#e0c060'; ctx.fillRect(x-3, y-34, 6, 5);
    // Croix/insigne sur le casque
    ctx.fillStyle='#ffffff'; ctx.fillRect(x-1, y-33, 2, 4);
    ctx.fillStyle='#ffffff'; ctx.fillRect(x-2, y-32, 4, 2);
    // Rebord du casque
    ctx.fillStyle='#a07020'; ctx.fillRect(x-5, y-29, 10, 1);
    // Aile droite
    ctx.fillStyle='#f0f0e0'; ctx.fillRect(x+4, y-33, 4, 3);
    ctx.fillStyle='#d8d8c8'; ctx.fillRect(x+6, y-32, 3, 2);

    // ── Tête ──────────────────────────────────────────────
    ctx.fillStyle='#e0c8a0'; ctx.fillRect(x-4, y-27, 8, 8);
    // Yeux (regard sage)
    ctx.fillStyle='#1a1000'; ctx.fillRect(x-3, y-24, 1, 1);
    ctx.fillStyle='#1a1000'; ctx.fillRect(x+1, y-24, 1, 1);
    // Iris bleu (dieu)
    ctx.fillStyle='#2040c0'; ctx.fillRect(x-3, y-24, 1, 1);
    ctx.fillStyle='#2040c0'; ctx.fillRect(x+1, y-24, 1, 1);
    // Sourire
    ctx.fillStyle='#a06040'; ctx.fillRect(x-2, y-21, 4, 1);
    // Petite barbe
    ctx.fillStyle='#c0a070'; ctx.fillRect(x-2, y-20, 4, 1);

    // ── Corps — tunique grecque blanche ───────────────────
    ctx.fillStyle='#f0ece4'; ctx.fillRect(x-4, y-19, 8, 9);
    // Liseré doré col
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-4, y-19, 8, 1);
    // Drapé vertical
    ctx.fillStyle='rgba(0,0,0,0.08)'; ctx.fillRect(x-2, y-19, 1, 9);
    ctx.fillStyle='rgba(0,0,0,0.08)'; ctx.fillRect(x+1, y-19, 1, 9);
    // Fibule sur épaule (broche)
    ctx.fillStyle='#e0c040'; ctx.fillRect(x-4, y-18, 2, 2);
    ctx.fillStyle='#ff6020'; ctx.fillRect(x-4, y-18, 1, 1);
    // Ceinture dorée large
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-4, y-12, 8, 2);
    ctx.fillStyle='#e0c060'; ctx.fillRect(x-1, y-12, 2, 2);
    // Liseré bas de tunique
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-4, y-11, 8, 1);

    // ── Bras gauche (tenant le caducée) ───────────────────
    ctx.fillStyle='#f0ece4'; ctx.fillRect(x-7, y-18, 3, 8);
    ctx.fillStyle='#e0c8a0'; ctx.fillRect(x-7, y-10, 3, 2);
    // Caducée (bâton d'Hermès)
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-9, y-28, 2, 18);
    ctx.fillStyle='#e0c060'; ctx.fillRect(x-9, y-28, 1, 18);
    // Serpents (vert)
    ctx.fillStyle='#40a040'; ctx.fillRect(x-10, y-26, 2, 2);
    ctx.fillStyle='#40a040'; ctx.fillRect(x-8,  y-24, 2, 2);
    ctx.fillStyle='#40a040'; ctx.fillRect(x-10, y-22, 2, 2);
    ctx.fillStyle='#40a040'; ctx.fillRect(x-8,  y-20, 2, 2);
    // Ailes du caducée (haut)
    ctx.fillStyle='#f0f0e0'; ctx.fillRect(x-12, y-29, 4, 2);
    ctx.fillStyle='#f0f0e0'; ctx.fillRect(x-8,  y-29, 4, 2);

    // ── Bras droit ────────────────────────────────────────
    ctx.fillStyle='#f0ece4'; ctx.fillRect(x+4, y-18, 3, 8);
    ctx.fillStyle='#e0c8a0'; ctx.fillRect(x+4, y-10, 3, 2);

    // ── Jambes ────────────────────────────────────────────
    ctx.fillStyle='#e0c8a0'; ctx.fillRect(x-4, y-10, 3, 7);
    ctx.fillStyle='#e0c8a0'; ctx.fillRect(x+1, y-10, 3, 7);
    // Sandales dorées
    ctx.fillStyle='#c8a040'; ctx.fillRect(x-4, y-4, 3, 2);
    ctx.fillStyle='#c8a040'; ctx.fillRect(x+1, y-4, 3, 2);
    // Lanières sandales
    ctx.fillStyle='#a08020'; ctx.fillRect(x-4, y-6, 3, 1);
    ctx.fillStyle='#a08020'; ctx.fillRect(x+1, y-6, 3, 1);
    // Petites ailes des sandales
    ctx.fillStyle='#f0f0e0'; ctx.fillRect(x-6, y-5, 2, 2);
    ctx.fillStyle='#f0f0e0'; ctx.fillRect(x+4, y-5, 2, 2);

    // ── Étoile divine animée ──────────────────────────────
    const t    = Date.now()*0.002;
    const bounce = Math.sin(t)*1.5;
    ctx.fillStyle='#f0c040';
    ctx.fillRect(x-1, Math.floor(y-43+bounce), 2, 6);
    ctx.fillRect(x-3, Math.floor(y-40+bounce), 6, 2);
    ctx.fillStyle='#ffe080';
    ctx.fillRect(x-1, Math.floor(y-41+bounce), 2, 2);

    // ── Nom ───────────────────────────────────────────────
    ctx.fillStyle='#c0d0ff'; ctx.font='5px monospace'; ctx.textAlign='center';
    ctx.fillText('Hermès — Navigateur', x, y+7);
  }

  // ── Rendu principal ───────────────────────────────────────
  function render(map, player, mobs, otherPlayers, portals, npcs, chests, openedChests, currentZone) {
    ctx.clearRect(0, 0, W, H);
    if (!map) return;

    ctx.save();
    ctx.scale(SCALE, SCALE);
    ctx.translate(-cam.x/SCALE, -cam.y/SCALE);

    const isSeaZone = SEA_ZONES.has(currentZone);

    // ── Tiles ─────────────────────────────────────────────
    if (isSeaZone) {
      drawOceanBackground(map);
    } else {
      const startTX = Math.max(0, Math.floor(cam.x/SCALE/TILE));
      const startTY = Math.max(0, Math.floor(cam.y/SCALE/TILE));
      const endTX   = Math.min(map.width,  Math.ceil((cam.x/SCALE+W/SCALE)/TILE)+1);
      const endTY   = Math.min(map.height, Math.ceil((cam.y/SCALE+H/SCALE)/TILE)+1);
      for (let ty=startTY; ty<endTY; ty++) {
        for (let tx=startTX; tx<endTX; tx++) {
          const ts = Sprites.tile(map.tiles[ty*map.width+tx]);
          if (ts) ctx.drawImage(ts, tx*TILE, ty*TILE, TILE, TILE);
          else { ctx.fillStyle='#2d2d2d'; ctx.fillRect(tx*TILE, ty*TILE, TILE, TILE); }
        }
      }
    }

    // ── Portails ──────────────────────────────────────────
    if (portals) {
      const t = Date.now()/1000;
      for (const portal of portals) {
        const isFushia = portal.dest === 'fushia';
        ctx.save();
        ctx.globalAlpha = 0.6+Math.sin(t*2)*0.2;
        ctx.fillStyle   = isFushia ? '#c0e0ff' : '#f0c040';
        ctx.fillRect(portal.x, portal.y, portal.w, portal.h);
        ctx.globalAlpha = 0.3; ctx.fillStyle='#ffffff';
        ctx.fillRect(portal.x+1, portal.y+1, portal.w-2, portal.h-2);
        if (isFushia) {
          ctx.globalAlpha=0.8+Math.sin(t*4)*0.2; ctx.fillStyle='#ffffc0';
          for (let s=0;s<6;s++) {
            const sa=(s/6)*Math.PI*2+t;
            ctx.fillRect(portal.x+portal.w/2+Math.cos(sa)*12-1, portal.y+portal.h/2+Math.sin(sa)*12-1, 2, 2);
          }
        }
        ctx.restore();
        ctx.save();
        ctx.fillStyle=isFushia?'#80c0ff':'#f0c040';
        ctx.font='5px monospace'; ctx.textAlign='center';
        ctx.fillText(portal.label||'', portal.x+portal.w/2, portal.y-2);
        ctx.restore();
      }
    }

    // ── Coffres ───────────────────────────────────────────
    if (chests) {
      for (const chest of chests) {
        if (openedChests && openedChests.has(chest.id)) continue;
        ctx.save();
        ctx.fillStyle='#604010'; ctx.fillRect(chest.x-8,chest.y-6,16,12);
        ctx.fillStyle='#f0c040'; ctx.fillRect(chest.x-6,chest.y-4,12,3);
        ctx.fillStyle='#c07818'; ctx.fillRect(chest.x-1,chest.y-5,2,5);
        ctx.restore();
      }
    }

    // ── NPCs ──────────────────────────────────────────────
    if (npcs) {
      const npcSprite = Sprites.get('npc');
      for (const npc of npcs) {

        // Louis Arnote — explorateur ───────────────────────
        if (npc.type === 'new_world_gate') {
          drawLouisArnote(ctx, npc.x, npc.y);
          continue;
        }

        // Hermès — navigateur grec ─────────────────────────
        if (npc.type === 'return_old_world') {
          drawHermes(ctx, npc.x, npc.y);
          continue;
        }

        // NPCs standards
        if (npcSprite) ctx.drawImage(npcSprite, npc.x-8, npc.y-16, 16, 16);
        ctx.save();
        ctx.fillStyle='#f0c040'; ctx.font='5px monospace'; ctx.textAlign='center';
        ctx.fillText(npc.name, npc.x, npc.y-20);
        ctx.restore();
      }
    }

    // ── Mobs ──────────────────────────────────────────────
    if (mobs) for (const mob of mobs) mob.draw(ctx);

    // ── Autres joueurs ────────────────────────────────────
    const playerSprite = Sprites.get('player');
    const boatSprite   = Sprites.get('player_boat');

    if (otherPlayers) {
      for (const [pseudo, data] of Object.entries(otherPlayers)) {
        const px      = data.x;
        const py      = data.y;
        const pfacing = data.facing || 1;
        const isAtk   = data.state === 'attack';
        const otherInSea = SEA_ZONES.has(data.zone || '');

        ctx.save();
        if (otherInSea && boatSprite) {
          const bw=boatSprite.width, bh=boatSprite.height;
          if (pfacing < 0) {
            ctx.save(); ctx.scale(-1,1);
            ctx.drawImage(boatSprite,-px-bw,py-bh/2,bw*2,bh*2);
            ctx.restore();
          } else {
            ctx.drawImage(boatSprite,px-bw,py-bh/2,bw*2,bh*2);
          }
        } else if (playerSprite) {
          if (pfacing < 0) {
            ctx.save(); ctx.scale(-1,1);
            ctx.drawImage(playerSprite,-px-8,py-16,16,20);
            ctx.restore();
          } else {
            ctx.drawImage(playerSprite,px-8,py-16,16,20);
          }
          if (!otherInSea && data.weapon) {
            drawWeaponInHand(ctx, data.weapon, px, py-6, pfacing, isAtk);
          }
        }
        ctx.restore();

        ctx.save();
        ctx.fillStyle='#88aadd'; ctx.font='5px monospace'; ctx.textAlign='center';
        ctx.fillText(pseudo, px, py-24);
        ctx.restore();
      }
    }

    // ── Joueur local ──────────────────────────────────────
    if (player) {
      const isAtk     = player.attackTimer > 0;
      const isSeaMode = SEA_ZONES.has(currentZone);

      ctx.save();
      if (player.invincible > 0 && Math.floor(Date.now()/80)%2) ctx.globalAlpha = 0.4;
      if (player.parryActive) { ctx.shadowColor='#f0c040'; ctx.shadowBlur=12; }

      if (isSeaMode) {
        const boatSway = Math.sin(Date.now()*0.002)*3;
        if (boatSprite) {
          const bw=boatSprite.width, bh=boatSprite.height;
          ctx.save();
          if (player.facing < 0) {
            ctx.scale(-1,1);
            ctx.drawImage(boatSprite,-player.x-bw,player.y-bh/2+boatSway,bw*2,bh*2);
          } else {
            ctx.drawImage(boatSprite,player.x-bw,player.y-bh/2+boatSway,bw*2,bh*2);
          }
          ctx.restore();
        } else {
          ctx.fillStyle='#6a3a10';
          ctx.fillRect(player.x-20,player.y-8+Math.sin(Date.now()*0.002)*3,40,16);
        }
        const mouse = Player.getMouse();
        const cannonAngle = Math.atan2(mouse.worldY-player.y, mouse.worldX-player.x);
        ctx.save();
        ctx.translate(player.x, player.y+Math.sin(Date.now()*0.002)*3);
        ctx.rotate(cannonAngle);
        ctx.fillStyle='#303030'; ctx.fillRect(8,-3,28,6);
        ctx.fillStyle='#404040'; ctx.fillRect(8,-3,5,6);
        ctx.fillStyle='#202020'; ctx.fillRect(34,-2,4,4);
        ctx.restore();
      } else {
        if (playerSprite) {
          if (player.facing < 0) {
            ctx.save(); ctx.scale(-1,1);
            ctx.drawImage(playerSprite,-player.x-8,player.y-16,16,20);
            ctx.restore();
          } else {
            ctx.drawImage(playerSprite,player.x-8,player.y-16,16,20);
          }
        } else {
          ctx.fillStyle='#f0c040';
          ctx.fillRect(player.x-6,player.y-14,12,16);
        }
        drawWeaponInHand(ctx,player.weapon,player.x,player.y-6,player.facing,isAtk);
      }
      ctx.restore();

      ctx.save();
      ctx.fillStyle='#f0c040'; ctx.font='bold 5px monospace'; ctx.textAlign='center';
      ctx.fillText(player.isAdmin?`👑 ${player.pseudo}`:player.pseudo, player.x, player.y-(isSeaMode?32:24));
      ctx.restore();
    }

    // ── VFX ───────────────────────────────────────────────
    VFX.draw(ctx);
    ctx.restore();

    drawMinimap(map, player, mobs, otherPlayers, currentZone);
  }

  // ── Minimap ───────────────────────────────────────────────
  function drawMinimap(map, player, mobs, otherPlayers, currentZone) {
    if (!map || !player || !miniCanvas) return;
    const mW=miniCanvas.width, mH=miniCanvas.height;
    const scaleX=mW/(map.width*TILE), scaleY=mH/(map.height*TILE);

    miniCtx.clearRect(0,0,mW,mH);
    miniCtx.fillStyle='#0a0806'; miniCtx.fillRect(0,0,mW,mH);

    const MINI_COLORS = {
      grass:'#2d6e2d',stone:'#555',water:'#1a4080',sand:'#c8a840',dungeon:'#201818',
      path:'#b09060',wall:'#333',lava:'#601010',snow:'#dce8f0',snow_stone:'#707880',
      snow_path:'#b8c8d8',ice:'#a0c8e8',deep_ice:'#304860',frozen_lake:'#6090b8',
      ice_wall:'#2a3a4a',sandstone:'#c8a040',sand_path:'#b09038',sandstone_wall:'#a88030',
      dune:'#d4ac40',oasis:'#1a6040',pit:'#181008',burning_sand:'#601008',
      deep_ocean:'#041018',ocean_rock:'#3a3530',sea_dock:'#5a3a18',
      marble:'#e8e4de',marble_path:'#d8d4ce',temple_wall:'#d0c8bc',
      fountain:'#1878d0',agora:'#c8c0b4',
    };

    for (let ty=0; ty<map.height; ty++) {
      for (let tx=0; tx<map.width; tx++) {
        const t=map.tiles[ty*map.width+tx];
        miniCtx.fillStyle=MINI_COLORS[t]||'#333';
        miniCtx.fillRect(tx*scaleX,ty*scaleY,Math.max(1,scaleX),Math.max(1,scaleY));
      }
    }

    if (mobs) {
      for (const mob of mobs) {
        if (mob.state !== 'dead') {
          miniCtx.fillStyle=mob.isBoss?'#ff0000':'#ff4040';
          const sz=mob.isBoss?4:2;
          miniCtx.fillRect(mob.x*scaleX-sz/2,mob.y*scaleY-sz/2,sz,sz);
        }
      }
    }

    if (otherPlayers) {
      miniCtx.fillStyle='#88aadd';
      for (const data of Object.values(otherPlayers)) {
        miniCtx.fillRect(data.x*scaleX-2,data.y*scaleY-2,3,3);
      }
    }

    miniCtx.fillStyle='#f0c040';
    miniCtx.fillRect(player.x*scaleX-2,player.y*scaleY-2,4,4);
  }

  // ════════════════════════════════════════════════════════
  //  ÉCRAN D'ACCUEIL
  // ════════════════════════════════════════════════════════
  let bgBuildings=[], bgNpcs=[], bgStars=[], bgClouds=[], bgTime=0;

  function initBgScene() {
    if (!bgCanvas) return;
    bgCanvas.width  = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    const W=bgCanvas.width, H=bgCanvas.height;
    bgStars=[];
    for(let i=0;i<120;i++) bgStars.push({x:Math.random()*W,y:Math.random()*H*0.55,r:Math.random()*1.5,twinkle:Math.random()*Math.PI*2});
    bgClouds=[];
    for(let i=0;i<5;i++) bgClouds.push({x:Math.random()*W,y:30+Math.random()*80,speed:8+Math.random()*12,w:60+Math.random()*80,h:18+Math.random()*14});
    bgBuildings=[];
    const bc=[['#2a1f1a','#3a2a22','#4a3530'],['#1a2030','#2a3040','#354055'],['#201a10','#302812','#3a3218']];
    let bx=40;
    while(bx<W-60){
      const c=bc[Math.floor(Math.random()*3)];
      const bw=50+Math.floor(Math.random()*70), bh=80+Math.floor(Math.random()*160);
      bgBuildings.push({x:bx,y:H-bh-60,w:bw,h:bh,color:c[0],trim:c[1],bright:c[2],windows:generateWindows(bx,H-bh-60,bw,bh),roofType:Math.floor(Math.random()*3)});
      bx+=bw+4+Math.floor(Math.random()*20);
    }
    bgNpcs=[];
    for(let i=0;i<8;i++) bgNpcs.push({x:Math.random()*W,y:H-60+Math.random()*12,speed:(Math.random()>0.5?1:-1)*(20+Math.random()*25),color:`hsl(${Math.random()*360},40%,${30+Math.random()*30}%)`,size:7+Math.floor(Math.random()*5),frame:0,frameTimer:0});
  }

  function generateWindows(bx,by,bw,bh){
    const wins=[];
    for(let wy=by+10;wy<by+bh-14;wy+=18)
      for(let wx=bx+8;wx<bx+bw-10;wx+=16)
        wins.push({x:wx,y:wy,w:8,h:10,lit:Math.random()>0.35,litColor:`hsl(${35+Math.random()*20},90%,${65+Math.random()*20}%)`,blinkTimer:Math.random()*10});
    return wins;
  }

  function drawBgScene(dt){
    if(!bgCanvas||!bgCtx) return;
    if(!bgCanvas.width||!bgCanvas.height){bgCanvas.width=window.innerWidth;bgCanvas.height=window.innerHeight;}
    bgTime+=dt;
    const W=bgCanvas.width,H=bgCanvas.height,ctx=bgCtx;
    ctx.clearRect(0,0,W,H);

    const sg=ctx.createLinearGradient(0,0,0,H*0.65);
    sg.addColorStop(0,'#060410');sg.addColorStop(0.4,'#0d0820');sg.addColorStop(1,'#1a1030');
    ctx.fillStyle=sg;ctx.fillRect(0,0,W,H*0.65);

    const gg=ctx.createLinearGradient(0,H*0.65,0,H);
    gg.addColorStop(0,'#1a1408');gg.addColorStop(1,'#0d0a04');
    ctx.fillStyle=gg;ctx.fillRect(0,H*0.65,W,H*0.35);

    for(const s of bgStars){
      s.twinkle+=dt*2;
      ctx.save();ctx.globalAlpha=0.5+Math.sin(s.twinkle)*0.4;ctx.fillStyle='#ffffff';
      ctx.fillRect(Math.floor(s.x),Math.floor(s.y),Math.ceil(s.r*2),Math.ceil(s.r*2));
      ctx.restore();
    }

    ctx.save();ctx.fillStyle='#f0e0c0';ctx.beginPath();ctx.arc(W*0.82,H*0.12,18,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#0d0820';ctx.beginPath();ctx.arc(W*0.82+6,H*0.12-4,14,0,Math.PI*2);ctx.fill();
    ctx.restore();

    for(const cloud of bgClouds){
      cloud.x+=cloud.speed*dt;if(cloud.x>W+cloud.w)cloud.x=-cloud.w;
      ctx.save();ctx.globalAlpha=0.15;ctx.fillStyle='#a0b0c0';
      ctx.beginPath();ctx.ellipse(cloud.x+cloud.w/2,cloud.y+cloud.h/2,cloud.w/2,cloud.h/2,0,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }

    for(const b of bgBuildings) drawBuilding(ctx,b,bgTime);

    ctx.fillStyle='#181208';ctx.fillRect(0,H-72,W,72);
    ctx.fillStyle='#201a10';for(let px=0;px<W;px+=32)ctx.fillRect(px,H-72,30,3);
    for(let lx=80;lx<W;lx+=180) drawLamp(ctx,lx,H-72,bgTime);

    for(const npc of bgNpcs){
      npc.frameTimer+=dt;if(npc.frameTimer>0.25){npc.frameTimer=0;npc.frame^=1;}
      npc.x+=npc.speed*dt;
      if(npc.x>W+20)npc.x=-20;if(npc.x<-20)npc.x=W+20;
      drawBgNpc(ctx,npc);
    }

    const fg=ctx.createLinearGradient(0,H-80,0,H-50);
    fg.addColorStop(0,'transparent');fg.addColorStop(1,'rgba(10,8,4,0.6)');
    ctx.fillStyle=fg;ctx.fillRect(0,H-80,W,30);
  }

  function drawBuilding(ctx,b,t){
    ctx.fillStyle=b.color;ctx.fillRect(b.x,b.y,b.w,b.h);
    ctx.fillStyle=b.trim;ctx.fillRect(b.x+2,b.y+2,b.w-4,b.h-4);
    ctx.fillStyle=b.bright;
    switch(b.roofType){
      case 0:ctx.fillRect(b.x-3,b.y-4,b.w+6,6);break;
      case 1:
        ctx.beginPath();ctx.moveTo(b.x-4,b.y);ctx.lineTo(b.x+b.w/2,b.y-25);ctx.lineTo(b.x+b.w+4,b.y);ctx.fill();
        break;
      case 2:
        ctx.fillRect(b.x+b.w/2-6,b.y-30,12,30);
        ctx.fillStyle='#e03030';
        ctx.beginPath();ctx.moveTo(b.x+b.w/2-8,b.y-30);ctx.lineTo(b.x+b.w/2,b.y-50);ctx.lineTo(b.x+b.w/2+8,b.y-30);ctx.fill();
        break;
    }
    for(const win of b.windows){
      win.blinkTimer+=0.016;
      const isLit=win.lit&&(win.blinkTimer%8<7.8);
      ctx.fillStyle=isLit?win.litColor:'#0a0808';ctx.fillRect(win.x,win.y,win.w,win.h);
      if(isLit){
        ctx.save();ctx.globalAlpha=0.2;
        const wg=ctx.createRadialGradient(win.x+win.w/2,win.y+win.h/2,1,win.x+win.w/2,win.y+win.h/2,20);
        wg.addColorStop(0,win.litColor);wg.addColorStop(1,'transparent');
        ctx.fillStyle=wg;ctx.fillRect(win.x-10,win.y-10,win.w+20,win.h+20);
        ctx.restore();
      }
    }
    ctx.fillStyle='#1a0e00';ctx.fillRect(b.x+b.w/2-5,b.y+b.h-14,10,14);
    ctx.fillStyle='#f0c040';ctx.fillRect(b.x+b.w/2+2,b.y+b.h-8,2,2);
  }

  function drawLamp(ctx,x,y,t){
    ctx.fillStyle='#303030';ctx.fillRect(x,y-50,3,50);ctx.fillRect(x,y-50,18,3);
    ctx.fillStyle='#404040';ctx.fillRect(x+12,y-58,12,14);
    ctx.save();
    const f=0.85+Math.sin(t*3.7+x)*0.07;ctx.globalAlpha=f;
    const lg=ctx.createRadialGradient(x+18,y-51,2,x+18,y-51,70);
    lg.addColorStop(0,'rgba(255,220,120,0.7)');lg.addColorStop(0.4,'rgba(255,180,80,0.25)');lg.addColorStop(1,'transparent');
    ctx.fillStyle=lg;ctx.beginPath();ctx.arc(x+18,y-51,70,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#ffe080';ctx.fillRect(x+14,y-56,8,10);
    ctx.restore();
  }

  function drawBgNpc(ctx,npc){
    const ls=npc.frame?2:-2;
    ctx.fillStyle=npc.color;ctx.fillRect(npc.x-npc.size/2,npc.y-npc.size*2,npc.size,npc.size*1.5);
    ctx.fillStyle='#d0a878';ctx.fillRect(npc.x-npc.size/2+1,npc.y-npc.size*2-npc.size*0.9,npc.size-2,npc.size*0.9);
    ctx.fillStyle=npc.color;
    ctx.fillRect(npc.x-npc.size/2,npc.y-npc.size/2+ls,npc.size/2-1,npc.size/2);
    ctx.fillRect(npc.x,npc.y-npc.size/2-ls,npc.size/2-1,npc.size/2);
  }

  function getCam()   { return cam; }
  function getScale() { return SCALE; }

  return { init, resize, render, updateCamera, drawBgScene, initBgScene, getCam, getScale, fadeToBlack };
})();