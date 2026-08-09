// ============================================================
//  ELDORIA — Combat, Armes, Mobs, Boss
// ============================================================

const Combat = (() => {

  const WEAPONS = {
    sword:             { name:'Épée de bois',         damage:[8,14],   stamina:15, cooldown:0.45, range:40,  type:'melee',       sprite:'sword',        vfx:'slash',          hitVfx:'hit'       },
    sword_iron:        { name:'Épée de fer',           damage:[12,20],  stamina:18, cooldown:0.42, range:42,  type:'melee',       sprite:'sword',        vfx:'slash',          hitVfx:'hit'       },
    axe_runic:         { name:'Hache runique',         damage:[18,28],  stamina:28, cooldown:0.65, range:38,  type:'melee',       sprite:'axe',          vfx:'slash',          hitVfx:'hit'       },
    staff_elder:       { name:'Bâton des Anciens',     damage:[20,32],  stamina:10, cooldown:0.80, range:180, type:'magic',       sprite:'staff',        vfx:'magic_bolt',     hitVfx:'hit'       },
    bow_elven:         { name:'Arc elfique',           damage:[15,22],  stamina:20, cooldown:0.60, range:220, type:'ranged',      sprite:'bow',          vfx:'arrow',          hitVfx:'hit'       },
    greatsword_cinder: { name:'Lame des Cendres',      damage:[35,55],  stamina:40, cooldown:1.10, range:52,  type:'melee',       sprite:'sword',        vfx:'slash',          hitVfx:'blood'     },
    frost_sword:       { name:'Épée de Givre',         damage:[22,34],  stamina:20, cooldown:0.48, range:44,  type:'frost_melee', sprite:'frost_sword',  vfx:'frost_slash',    hitVfx:'frost_hit' },
    ice_staff:         { name:'Bâton de Glace',        damage:[28,42],  stamina:12, cooldown:0.85, range:200, type:'frost_magic', sprite:'ice_staff',    vfx:'ice_bolt',       hitVfx:'frost_hit' },
    blizzard_bow:      { name:'Arc du Blizzard',       damage:[20,30],  stamina:22, cooldown:0.62, range:230, type:'frost_ranged',sprite:'bow',          vfx:'blizzard_arrow', hitVfx:'frost_hit' },
    frostblade:        { name:'Lame du Roi Givré',     damage:[45,70],  stamina:45, cooldown:1.20, range:55,  type:'frost_melee', sprite:'frost_sword',  vfx:'frost_slash',    hitVfx:'frost_hit' },
    khopesh:           { name:'Khépesh des Sables',    damage:[25,38],  stamina:22, cooldown:0.50, range:45,  type:'desert_melee',sprite:'khopesh',      vfx:'sand_slash',     hitVfx:'sand_hit'  },
    desert_axe:        { name:'Hache des Dunes',       damage:[30,45],  stamina:32, cooldown:0.70, range:42,  type:'desert_melee',sprite:'desert_axe',   vfx:'sand_slash',     hitVfx:'sand_hit'  },
    pharaoh_staff:     { name:'Sceptre du Pharaon',    damage:[35,50],  stamina:15, cooldown:0.90, range:190, type:'desert_magic',sprite:'pharaoh_staff',vfx:'sand_bolt',      hitVfx:'sand_hit'  },
    blade_of_anubis:   { name:'Lame d\'Anubis',        damage:[55,80],  stamina:50, cooldown:1.15, range:58,  type:'desert_melee',sprite:'khopesh',      vfx:'sand_slash',     hitVfx:'sand_hit'  },
    cannon_ball:       { name:'Canon de Bord',         damage:[60,80],  stamina:0,  cooldown:1.20, range:300, type:'sea_ranged',  sprite:'sword',        vfx:'cannonball',     hitVfx:'explosion' },
  };

  const ITEMS = {
    health_potion:     { name:'Fiole de soin',        effect:'heal',    value:50,  icon:'🧪' },
    stamina_potion:    { name:'Fiole d\'endurance',   effect:'stamina', value:40,  icon:'⚡' },
    mana_potion:       { name:'Fiole de mana',        effect:'mana',    value:30,  icon:'🔮' },
    elixir_life:       { name:'Élixir de vie',        effect:'heal',    value:100, icon:'💖' },
    frost_potion:      { name:'Essence de Givre',     effect:'heal',    value:60,  icon:'❄️' },
    elixir_frost:      { name:'Élixir du Blizzard',   effect:'heal',    value:100, icon:'🌨️' },
    antidote:          { name:'Antidote',              effect:'antidote',value:0,   icon:'💊' },
    elixir_desert:     { name:'Élixir du Désert',     effect:'heal',    value:120, icon:'🏺' },
    axe_runic:         { name:'Hache runique',        effect:'weapon',  value:'axe_runic',         icon:'🪓' },
    staff_elder:       { name:'Bâton des Anciens',    effect:'weapon',  value:'staff_elder',       icon:'🪄' },
    bow_elven:         { name:'Arc elfique',          effect:'weapon',  value:'bow_elven',         icon:'🏹' },
    greatsword_cinder: { name:'Lame des Cendres',     effect:'weapon',  value:'greatsword_cinder', icon:'⚔️' },
    frost_sword:       { name:'Épée de Givre',        effect:'weapon',  value:'frost_sword',       icon:'🗡️' },
    ice_staff:         { name:'Bâton de Glace',       effect:'weapon',  value:'ice_staff',         icon:'🪄' },
    blizzard_bow:      { name:'Arc du Blizzard',      effect:'weapon',  value:'blizzard_bow',      icon:'🏹' },
    frostblade:        { name:'Lame du Roi Givré',    effect:'weapon',  value:'frostblade',        icon:'❄️' },
    khopesh:           { name:'Khépesh des Sables',   effect:'weapon',  value:'khopesh',           icon:'⚔️' },
    desert_axe:        { name:'Hache des Dunes',      effect:'weapon',  value:'desert_axe',        icon:'🪓' },
    pharaoh_staff:     { name:'Sceptre du Pharaon',   effect:'weapon',  value:'pharaoh_staff',     icon:'🪄' },
    blade_of_anubis:   { name:'Lame d\'Anubis',       effect:'weapon',  value:'blade_of_anubis',   icon:'🗡️' },
  };

  const MOB_TYPES = {
    skeleton:        { name:'Squelette',              hp:40,   maxHp:40,   damage:[5,10],   xp:20,  gold:[3,8],    speed:55, range:30,  aggroRange:120, attackCooldown:1.4, sprite:'skeleton',       size:14, color:'#cccccc', attackType:'melee',        dropTable:[{item:'health_potion',chance:0.2}] },
    orc:             { name:'Orc',                    hp:80,   maxHp:80,   damage:[10,18],  xp:40,  gold:[8,15],   speed:45, range:32,  aggroRange:140, attackCooldown:1.8, sprite:'orc',            size:16, color:'#40a040', attackType:'melee',        dropTable:[{item:'stamina_potion',chance:0.15},{item:'health_potion',chance:0.25}] },
    dark_knight:     { name:'Chevalier des Ombres',   hp:150,  maxHp:150,  damage:[15,25],  xp:80,  gold:[20,35],  speed:60, range:36,  aggroRange:160, attackCooldown:1.6, sprite:'skeleton',       size:18, color:'#4040aa', attackType:'melee',        dropTable:[{item:'health_potion',chance:0.3},{item:'axe_runic',chance:0.05}] },
    fire_imp:        { name:'Imp de Feu',             hp:35,   maxHp:35,   damage:[12,20],  xp:35,  gold:[5,12],   speed:90, range:20,  aggroRange:180, attackCooldown:1.2, sprite:'skeleton',       size:12, color:'#e04020', attackType:'melee',        dropTable:[{item:'mana_potion',chance:0.2}] },
    frost_wolf:      { name:'Loup des Neiges',        hp:60,   maxHp:60,   damage:[8,15],   xp:30,  gold:[5,12],   speed:80, range:28,  aggroRange:150, attackCooldown:1.1, sprite:'skeleton',       size:14, color:'#a0c0e0', attackType:'melee',        dropTable:[{item:'frost_potion',chance:0.15},{item:'health_potion',chance:0.2}] },
    ice_golem:       { name:'Golem de Glace',         hp:200,  maxHp:200,  damage:[18,30],  xp:90,  gold:[25,45],  speed:30, range:38,  aggroRange:120, attackCooldown:2.2, sprite:'orc',            size:22, color:'#80c0f0', attackType:'melee',        dropTable:[{item:'frost_potion',chance:0.3},{item:'frost_sword',chance:0.04}] },
    blizzard_wraith: { name:'Spectre du Blizzard',    hp:80,   maxHp:80,   damage:[14,22],  xp:60,  gold:[12,20],  speed:70, range:24,  aggroRange:200, attackCooldown:1.3, sprite:'skeleton',       size:15, color:'#c0d8ff', attackType:'melee',        dropTable:[{item:'mana_potion',chance:0.25},{item:'ice_staff',chance:0.04}] },
    frozen_knight:   { name:'Chevalier Gelé',         hp:180,  maxHp:180,  damage:[20,32],  xp:100, gold:[30,50],  speed:50, range:38,  aggroRange:160, attackCooldown:1.7, sprite:'orc',            size:18, color:'#6090d0', attackType:'melee',        dropTable:[{item:'health_potion',chance:0.3},{item:'frost_sword',chance:0.06}] },
    desert_snake:    {
      name:'Serpent des Sables', hp:1000, maxHp:1000, damage:[75,75], xp:150, gold:[20,40],
      speed:65, range:200, aggroRange:220, attackCooldown:2.0,
      sprite:'desert_snake', size:14, color:'#c8a020',
      attackType:'ranged_poison', poisonDamage:8, poisonDuration:5,
      dropTable:[{item:'antidote',chance:0.35},{item:'health_potion',chance:0.2}]
    },
    desert_scorpion: {
      name:'Scorpion des Dunes', hp:1000, maxHp:1000, damage:[75,75], xp:150, gold:[20,40],
      speed:55, range:35, aggroRange:160, attackCooldown:1.6,
      sprite:'desert_scorpion', size:16, color:'#d08020',
      attackType:'melee_poison', poisonDamage:6, poisonDuration:5,
      dropTable:[{item:'antidote',chance:0.3},{item:'health_potion',chance:0.25}]
    },
    pirate_ship: {
      name:'Bateau Pirate', hp:2000, maxHp:2000, damage:[150,150], xp:300, gold:[80,150],
      speed:35, range:280, aggroRange:350, attackCooldown:2.5,
      sprite:'pirate_ship', size:28, color:'#3a1a08',
      attackType:'sea_cannon',
      dropTable:[{item:'health_potion',chance:0.3}], isSea:true,
    },
    sea_siren: {
      name:'Sirène des Abysses', hp:2000, maxHp:2000, damage:[150,150], xp:300, gold:[60,120],
      speed:50, range:220, aggroRange:300, attackCooldown:2.0,
      sprite:'sea_siren', size:18, color:'#4080c0',
      attackType:'sonic_wave', slowDuration:3,
      dropTable:[{item:'mana_potion',chance:0.3}], isSea:true,
    },
  };

  const BOSS_TYPES = {
    cinder_lord: {
      name:'Seigneur des Cendres', hp:1200, maxHp:1200, damage:[25,45], xp:500, gold:[200,400],
      speed:50, range:50, aggroRange:999, attackCooldown:1.8,
      sprite:'boss', size:32, isFrost:false, isDesert:false, slamVfx:'boss_slam',
      attackType:'melee',
      phases:[{hpThreshold:0.7,name:'Phase 1'},{hpThreshold:0.4,name:'Phase 2'},{hpThreshold:0.1,name:'Phase 3'}],
      dropTable:[{item:'greatsword_cinder',chance:1.0}]
    },
    frost_king: {
      name:'Roi Givré Malachar', hp:1500, maxHp:1500, damage:[30,50], xp:700, gold:[400,600],
      speed:40, range:55, aggroRange:999, attackCooldown:1.6,
      sprite:'frost_boss', size:34, isFrost:true, isDesert:false, slamVfx:'frost_boss_slam',
      attackType:'melee',
      phases:[{hpThreshold:0.7,name:'Phase 1'},{hpThreshold:0.4,name:'Phase 2'},{hpThreshold:0.15,name:'Phase 3'}],
      dropTable:[{item:'frostblade',chance:1.0}]
    },
    pharaoh_maldarak: {
      name:'Pharaon Maldarak', hp:2000, maxHp:2000, damage:[300,300], xp:1000, gold:[600,900],
      speed:40, range:220, aggroRange:999, attackCooldown:2.5,
      sprite:'pharaoh_boss', size:36, isFrost:false, isDesert:true, slamVfx:'sand_boss_slam',
      attackType:'sand_ball', slowDuration:5,
      phases:[{hpThreshold:0.7,name:'Phase 1 — Éveil'},{hpThreshold:0.4,name:'Phase 2 — Malédiction'},{hpThreshold:0.1,name:'Phase 3 — Colère'}],
      dropTable:[{item:'blade_of_anubis',chance:1.0}]
    },
    kraken: {
      name:'Kraken des Abysses', hp:4000, maxHp:4000, damage:[600,600], xp:2000, gold:[1500,2000],
      speed:25, range:250, aggroRange:999, attackCooldown:2.2,
      sprite:'kraken', size:48, isFrost:false, isDesert:false, isSea:true,
      slamVfx:'kraken_wave', attackType:'kraken_p1', slowDuration:5,
      phases:[{hpThreshold:0.5,name:'Phase 1 — Éveil des Abysses'},{hpThreshold:0.0,name:'Phase 2 — Fureur du Kraken'}],
      dropTable:[]
    },
  };

  const ZONE_SPAWNS = {
    plains:        [{type:'skeleton',count:6,areaX:10,areaY:5,areaW:60,areaH:40},{type:'orc',count:3,areaX:40,areaY:30,areaW:30,areaH:20}],
    forest:        [{type:'skeleton',count:5,areaX:5,areaY:5,areaW:50,areaH:50},{type:'dark_knight',count:3,areaX:30,areaY:30,areaW:30,areaH:30}],
    dungeon:       [{type:'orc',count:4,areaX:5,areaY:5,areaW:40,areaH:40},{type:'dark_knight',count:5,areaX:10,areaY:10,areaW:30,areaH:30},{type:'fire_imp',count:4,areaX:5,areaY:5,areaW:40,areaH:40}],
    boss_lair:     [{type:'fire_imp',count:4,areaX:8,areaY:8,areaW:20,areaH:20}],
    frozen_plains: [{type:'frost_wolf',count:6,areaX:8,areaY:5,areaW:55,areaH:40},{type:'ice_golem',count:2,areaX:30,areaY:20,areaW:30,areaH:25},{type:'blizzard_wraith',count:3,areaX:10,areaY:30,areaW:50,areaH:20}],
    ice_dungeon:   [{type:'frost_wolf',count:4,areaX:5,areaY:5,areaW:40,areaH:40},{type:'frozen_knight',count:5,areaX:10,areaY:10,areaW:30,areaH:30},{type:'blizzard_wraith',count:4,areaX:5,areaY:5,areaW:40,areaH:40},{type:'ice_golem',count:2,areaX:20,areaY:20,areaW:20,areaH:20}],
    frost_lair:    [{type:'frost_wolf',count:3,areaX:8,areaY:8,areaW:20,areaH:20},{type:'frozen_knight',count:2,areaX:20,areaY:20,areaW:10,areaH:10}],
    desert:        [{type:'desert_snake',count:6,areaX:8,areaY:5,areaW:60,areaH:45},{type:'desert_scorpion',count:5,areaX:15,areaY:15,areaW:50,areaH:35}],
    pyramid:       [{type:'desert_scorpion',count:5,areaX:5,areaY:5,areaW:40,areaH:40},{type:'desert_snake',count:4,areaX:10,areaY:10,areaW:30,areaH:30}],
    pharaoh_lair:  [{type:'desert_scorpion',count:3,areaX:8,areaY:8,areaW:20,areaH:20}],
    sea_pirates:   [{type:'pirate_ship',count:4,areaX:15,areaY:8,areaW:55,areaH:44}],
    sea_sirens:    [{type:'sea_siren',  count:5,areaX:10,areaY:8,areaW:60,areaH:44}],
    sea_kraken:    [],
  };

  const TILE = 16;
  const ICE_MOBS    = new Set(['frost_wolf','ice_golem','blizzard_wraith','frozen_knight']);
  const DESERT_MOBS = new Set(['desert_snake','desert_scorpion','pharaoh_maldarak']);
  const SEA_MOBS    = new Set(['pirate_ship','sea_siren','kraken']);

  class Mob {
    constructor(type, x, y, id) {
      const def = MOB_TYPES[type] || BOSS_TYPES[type] || MOB_TYPES.skeleton;
      Object.assign(this, JSON.parse(JSON.stringify(def)));
      this.type  = type; this.x = x; this.y = y;
      this.id    = id || `mob_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      this.vx    = 0; this.vy = 0; this.state = 'idle';
      this.attackTimer  = 0;
      this.respawnTimer = 0;
      this.spawnX = x; this.spawnY = y;
      this.animTimer = 0; this.animFrame = 0; this.facing = 1;
      this.phase  = 0;
      this.isBoss = !!BOSS_TYPES[type];
      this.flashTimer = 0;
      this.isIce    = ICE_MOBS.has(type)    || (BOSS_TYPES[type]?.isFrost  || false);
      this.isDesert = DESERT_MOBS.has(type) || (BOSS_TYPES[type]?.isDesert || false);
      this.isSea    = SEA_MOBS.has(type)    || (BOSS_TYPES[type]?.isSea    || false);
      this.projectiles = [];
      this._playerRef  = null;
      this._socket     = null;
      this.tentacleT   = 0;
      this.krakPhase   = 1;
    }

    update(dt, playerX, playerY, map, playerRef, socket) {
      this._playerRef = playerRef;
      this._socket    = socket;

      if (this.state === 'dead') {
        this.respawnTimer -= dt;
        if (this.respawnTimer <= 0) {
          this.hp = this.maxHp;
          this.x  = this.spawnX; this.y = this.spawnY;
          this.state = 'idle'; this.projectiles = [];
        }
        return;
      }

      this.animTimer += dt;
      if (this.animTimer > 0.3) { this.animTimer = 0; this.animFrame ^= 1; }
      if (this.flashTimer > 0) this.flashTimer -= dt;
      this.attackTimer = Math.max(0, this.attackTimer - dt);
      if (this.isBoss && this.type === 'kraken') this.tentacleT += dt * 1.5;

      const dx   = playerX - this.x;
      const dy   = playerY - this.y;
      const dist = Math.sqrt(dx*dx + dy*dy);

      if (dist < this.aggroRange) { this.state = 'chase'; this.facing = dx > 0 ? 1 : -1; }
      else if (dist > this.aggroRange * 1.5) { this.state = 'idle'; }

      if (this.state === 'chase') {
        const isRangedType = ['ranged_poison','sand_ball','sea_cannon','sonic_wave','kraken_p1','kraken_p2'].includes(this.attackType);
        const stopDistance = isRangedType ? this.range * 0.7 : this.range;

        if (dist > stopDistance) {
          const nx  = dx/dist, ny = dy/dist, spd = this.speed;
          const nx2 = this.x + nx*spd*dt, ny2 = this.y + ny*spd*dt;
          if (map && !World.isSolidAt(map, nx2, this.y)) this.x = nx2;
          if (map && !World.isSolidAt(map, this.x, ny2)) this.y = ny2;
        }

        if (dist <= this.range) this._tryAutoAttack(playerX, playerY, dist);
      }

      for (let i = this.projectiles.length-1; i >= 0; i--) {
        const proj = this.projectiles[i];
        proj.x += proj.vx * dt; proj.y += proj.vy * dt; proj.life -= dt;
        if (proj.life <= 0) this.projectiles.splice(i, 1);
      }

      if (this.isBoss && this.phases) {
        const hpRatio = this.hp / this.maxHp;
        for (let i = this.phases.length-1; i >= 0; i--) {
          if (hpRatio <= this.phases[i].hpThreshold && this.phase <= i) { this.phase = i+1; break; }
        }
        if (this.phase >= 2) this.speed = Math.min(this.speed + 0.5, 65);
        if (this.phase >= 3) this.attackCooldown = Math.max(this.attackCooldown - 0.005, 0.9);
        if (this.type === 'kraken' && this.hp/this.maxHp < 0.5 && this.krakPhase === 1) {
          this.krakPhase = 2; this.attackType = 'kraken_p2'; this.attackCooldown = 1.5;
          if (typeof Game !== 'undefined') Game.showMessage('🐙 PHASE 2 — FUREUR DU KRAKEN !', '#ff4040');
        }
      }
    }

    _tryAutoAttack(playerX, playerY, dist) {
      if (this.attackTimer > 0 || !this._playerRef) return;
      const player = this._playerRef;
      if (player.state === 'dead') return;

      this.attackTimer = this.attackCooldown;
      const dmg = this.damage[0] + Math.floor(Math.random()*(this.damage[1]-this.damage[0]));
      const dx  = playerX - this.x, dy = playerY - this.y;
      const d   = Math.sqrt(dx*dx + dy*dy) || 1;

      // ══════════════════════════════════════════════════════
      //  VITESSES PROJECTILES MOBS = 125% des vitesses joueur
      //
      //  Référence joueur (100%) :
      //    flèche/arrow       : 300 px/s
      //    magie/magic_bolt   : 240 px/s
      //    boulet canon       : 280 px/s
      //
      //  Mobs (125%) :
      //    venin serpent      : 300 * 1.25 = 375 px/s
      //    boule sable pharaon: 240 * 1.25 = 300 px/s
      //    boulet pirate      : 280 * 1.25 = 350 px/s
      //    onde sonore sirène : 240 * 1.25 = 300 px/s
      //    vague kraken p1    : 240 * 1.25 = 300 px/s
      //    encre kraken p2    : 280 * 1.25 = 350 px/s
      // ══════════════════════════════════════════════════════

      if (this.attackType === 'ranged_poison') {
        this.projectiles.push({
          x:this.x, y:this.y,
          vx:(dx/d)*375, vy:(dy/d)*375,
          life:2.5, type:'ranged_poison', damage:dmg,
          poisonDamage:this.poisonDamage||0, poisonDuration:this.poisonDuration||0,
        });
        return;
      }

      if (this.attackType === 'sand_ball') {
        this.projectiles.push({
          x:this.x, y:this.y,
          vx:(dx/d)*300, vy:(dy/d)*300,
          life:3.0, type:'sand_ball', damage:dmg,
          slowDuration:this.slowDuration||5,
        });
        return;
      }

      if (this.attackType === 'sea_cannon') {
        this.projectiles.push({
          x:this.x, y:this.y,
          vx:(dx/d)*350, vy:(dy/d)*350,
          life:3.0, type:'enemy_cannon', damage:dmg,
        });
        return;
      }

      if (this.attackType === 'sonic_wave') {
        for (let i=-1;i<=1;i++) {
          const angle = Math.atan2(dy,dx)+i*0.25;
          this.projectiles.push({
            x:this.x, y:this.y,
            vx:Math.cos(angle)*300, vy:Math.sin(angle)*300,
            life:2.0, type:'sonic_wave', damage:dmg, slowDuration:this.slowDuration||3,
          });
        }
        return;
      }

      if (this.attackType === 'kraken_p1') {
        this.projectiles.push({
          x:this.x, y:this.y,
          vx:(dx/d)*300, vy:(dy/d)*300,
          life:3.0, type:'kraken_wave', damage:dmg, r:30,
        });
        return;
      }

      if (this.attackType === 'kraken_p2') {
        for (let i=0;i<6;i++) {
          const a = Math.atan2(dy,dx)+(i-2.5)*0.18+(Math.random()-0.5)*0.1;
          this.projectiles.push({
            x:this.x, y:this.y,
            vx:Math.cos(a)*350, vy:Math.sin(a)*350,
            life:2.5, type:'ink_burst', damage:dmg, slowDuration:this.slowDuration||5,
          });
        }
        return;
      }

      // ── Corps à corps ─────────────────────────────────────
      if (player.invincible > 0) return;
      if (player.parryActive) {
        VFX.spawn('parry', player.x, player.y);
        this.hp = Math.max(0, this.hp - dmg*2.5);
        this.attackTimer = 2.5;
        if (typeof Game !== 'undefined') Game.showMessage('⚡ PARADE PARFAITE !', '#f0c040');
        return;
      }
      player.hp -= Math.max(1, dmg);
      player.invincible = 0.6;
      VFX.spawn(this.isDesert?'sand_hit':this.isIce?'frost_hit':this.isSea?'splash_hit':'hit', player.x, player.y);
      VFX.spawn('blood', player.x, player.y);
      if (this.attackType === 'melee_poison' && !player.poisoned) {
        if (typeof Player !== 'undefined') Player.applyPoison(this.poisonDamage, this.poisonDuration);
      }
      if (this._socket) this._socket.emit('mob_hit', {damage:Math.max(1,dmg)});
      if (player.hp <= 0) { player.state = 'dead'; VFX.spawn('death', player.x, player.y); }
    }

    tryAttack() { return false; }

    takeDamage(amount) {
      this.hp -= amount; this.flashTimer = 0.12;
      if (this.hp <= 0) {
        this.hp = 0; this.state = 'dead';
        this.respawnTimer = this.isBoss ? 120 : 25;
        this.projectiles  = [];
        return true;
      }
      return false;
    }

    draw(ctx) {
      if (this.state === 'dead') return;

      for (const proj of this.projectiles) {
        ctx.save();
        if (proj.type === 'ranged_poison') {
          const g=ctx.createRadialGradient(proj.x,proj.y,1,proj.x,proj.y,7);
          g.addColorStop(0,'#80ff40');g.addColorStop(0.5,'#40c020');g.addColorStop(1,'transparent');
          ctx.fillStyle=g;ctx.beginPath();ctx.arc(proj.x,proj.y,7,0,Math.PI*2);ctx.fill();
          ctx.fillStyle='#c0ff40';ctx.fillRect(proj.x-2,proj.y-2,4,4);
        } else if (proj.type === 'sand_ball') {
          const g=ctx.createRadialGradient(proj.x,proj.y,2,proj.x,proj.y,14);
          g.addColorStop(0,'#f0c060');g.addColorStop(0.5,'#c88020');g.addColorStop(1,'transparent');
          ctx.fillStyle=g;ctx.beginPath();ctx.arc(proj.x,proj.y,14,0,Math.PI*2);ctx.fill();
          ctx.fillStyle='#e0a040';
          for(let i=0;i<6;i++){const a=(i/6)*Math.PI*2;ctx.fillRect(proj.x+Math.cos(a)*12-2,proj.y+Math.sin(a)*12-2,4,4);}
        } else if (proj.type === 'enemy_cannon') {
          ctx.fillStyle='#2a1a08';ctx.beginPath();ctx.arc(proj.x,proj.y,8,0,Math.PI*2);ctx.fill();
          ctx.fillStyle='#604020';ctx.beginPath();ctx.arc(proj.x-2,proj.y-2,3,0,Math.PI*2);ctx.fill();
          ctx.globalAlpha=0.5;ctx.fillStyle='#808080';
          ctx.beginPath();ctx.arc(proj.x-proj.vx*0.02,proj.y-proj.vy*0.02,5,0,Math.PI*2);ctx.fill();
        } else if (proj.type === 'sonic_wave') {
          ctx.globalAlpha=0.8;
          const g=ctx.createRadialGradient(proj.x,proj.y,1,proj.x,proj.y,12);
          g.addColorStop(0,'rgba(64,192,255,0.9)');g.addColorStop(1,'transparent');
          ctx.fillStyle=g;ctx.beginPath();ctx.arc(proj.x,proj.y,12,0,Math.PI*2);ctx.fill();
          ctx.strokeStyle='#80e0ff';ctx.lineWidth=2;
          ctx.beginPath();ctx.arc(proj.x,proj.y,16,0,Math.PI*2);ctx.stroke();
        } else if (proj.type === 'kraken_wave') {
          ctx.globalAlpha=0.7;
          const g2=ctx.createRadialGradient(proj.x,proj.y,2,proj.x,proj.y,proj.r||30);
          g2.addColorStop(0,'rgba(20,60,140,0.9)');g2.addColorStop(1,'transparent');
          ctx.fillStyle=g2;ctx.beginPath();ctx.arc(proj.x,proj.y,proj.r||30,0,Math.PI*2);ctx.fill();
          ctx.strokeStyle='#4080e0';ctx.lineWidth=3;
          ctx.beginPath();ctx.arc(proj.x,proj.y,(proj.r||30)+4,0,Math.PI*2);ctx.stroke();
        } else if (proj.type === 'ink_burst') {
          ctx.globalAlpha=0.85;ctx.fillStyle='#1a0040';
          ctx.beginPath();ctx.arc(proj.x,proj.y,9,0,Math.PI*2);ctx.fill();
          ctx.fillStyle='#6020b0';ctx.beginPath();ctx.arc(proj.x-2,proj.y-2,4,0,Math.PI*2);ctx.fill();
        }
        ctx.restore();
      }

      ctx.save();
      if (this.flashTimer > 0) ctx.filter='brightness(10) saturate(0)';
      else if (this.isIce && !this.isBoss) ctx.filter='hue-rotate(180deg) saturate(1.5) brightness(1.2)';

      const sprite = Sprites.get(this.sprite);
      if (sprite) {
        const sw=sprite.width*2, sh=sprite.height*2;
        ctx.save();
        if (this.facing<0){ctx.scale(-1,1);ctx.drawImage(sprite,-this.x-sw/2,this.y-sh/2,sw,sh);}
        else ctx.drawImage(sprite,this.x-sw/2,this.y-sh/2,sw,sh);
        ctx.restore();
      } else {
        ctx.fillStyle=this.color||'#ff4040';
        ctx.fillRect(this.x-this.size,this.y-this.size,this.size*2,this.size*2);
      }
      ctx.restore();

      if (this.hp < this.maxHp) {
        const bw=this.isBoss?80:this.size*2.5;
        const bx=this.x-bw/2, by=this.y-this.size-8;
        ctx.fillStyle='#300000';ctx.fillRect(bx,by,bw,4);
        ctx.fillStyle=this.isIce?'#40a0e0':this.isDesert?'#e0a030':this.isSea?'#2060c0':'#e03030';
        ctx.fillRect(bx,by,bw*(this.hp/this.maxHp),4);
        if (!this.isBoss){
          ctx.fillStyle='#e8c880';ctx.font='7px monospace';ctx.textAlign='center';
          ctx.fillText(this.name,this.x,by-2);
        }
      }
    }

    getLoot() {
      const drops=[];
      for(const e of (this.dropTable||[])) if(Math.random()<e.chance) drops.push(e.item);
      const gold=this.gold[0]+Math.floor(Math.random()*(this.gold[1]-this.gold[0]));
      return{gold,items:drops};
    }
  }

  function spawnMobsForZone(zoneName) {
    const mobs=[], spawns=ZONE_SPAWNS[zoneName]||[];
    let id=0;
    for(const g of spawns){
      for(let i=0;i<g.count;i++){
        const tx=g.areaX+Math.floor(Math.random()*g.areaW);
        const ty=g.areaY+Math.floor(Math.random()*g.areaH);
        mobs.push(new Mob(g.type,tx*TILE+8,ty*TILE+8,`${zoneName}_${g.type}_${id++}`));
      }
    }
    if(zoneName==='boss_lair')    mobs.push(new Mob('cinder_lord',     20*TILE,20*TILE,'boss_cinder'));
    if(zoneName==='frost_lair')   mobs.push(new Mob('frost_king',       20*TILE,20*TILE,'boss_frost'));
    if(zoneName==='pharaoh_lair') mobs.push(new Mob('pharaoh_maldarak', 20*TILE,20*TILE,'boss_pharaoh'));
    if(zoneName==='sea_kraken')   mobs.push(new Mob('kraken',           40*TILE,30*TILE,'boss_kraken'));
    return mobs;
  }

  function calcDamage(weapon,level){
    const w=WEAPONS[weapon]||WEAPONS.sword;
    const base=w.damage[0]+Math.floor(Math.random()*(w.damage[1]-w.damage[0]));
    const lvlBonus=Math.floor(level*1.5);
    const crit=Math.random()<0.08;
    return{dmg:base+lvlBonus,crit};
  }

  return{WEAPONS,ITEMS,MOB_TYPES,BOSS_TYPES,Mob,spawnMobsForZone,calcDamage};
})();