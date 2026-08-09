// ============================================================
//  ELDORIA — Monde, Zones, Tiles, Objets
// ============================================================

const World = (() => {

  const TILE = 16;

  const ZONES = {
    town_start:     { nameKey:'zone_town',           safe:true,  width:60, height:40, bgColor:'#1a2a10', spawnX:25, spawnY:20 },
    plains:         { nameKey:'zone_plains',          safe:false, width:80, height:60, bgColor:'#151f0a', spawnX:5,  spawnY:30 },
    forest:         { nameKey:'zone_forest',          safe:false, width:70, height:70, bgColor:'#0a150a', spawnX:5,  spawnY:35 },
    dungeon:        { nameKey:'zone_dungeon',          safe:false, width:50, height:50, bgColor:'#0a0808', spawnX:5,  spawnY:5  },
    boss_lair:      { nameKey:'zone_boss',             safe:false, width:40, height:40, bgColor:'#0a0404', spawnX:5,  spawnY:20 },
    winter_village: { nameKey:'zone_winter_village',   safe:true,  width:55, height:38, bgColor:'#0a1020', spawnX:10, spawnY:18 },
    frozen_plains:  { nameKey:'zone_frozen_plains',    safe:false, width:75, height:55, bgColor:'#080c14', spawnX:5,  spawnY:27 },
    ice_dungeon:    { nameKey:'zone_ice_dungeon',       safe:false, width:50, height:50, bgColor:'#050810', spawnX:5,  spawnY:5  },
    frost_lair:     { nameKey:'zone_frost_lair',        safe:false, width:40, height:40, bgColor:'#030508', spawnX:5,  spawnY:20 },
    sand_village:   { nameKey:'zone_sand_village',     safe:true,  width:55, height:40, bgColor:'#1a1408', spawnX:12, spawnY:20 },
    desert:         { nameKey:'zone_desert',            safe:false, width:80, height:60, bgColor:'#140e04', spawnX:5,  spawnY:30 },
    pyramid:        { nameKey:'zone_pyramid',           safe:false, width:50, height:50, bgColor:'#0e0c04', spawnX:5,  spawnY:5  },
    pharaoh_lair:   { nameKey:'zone_pharaoh_lair',      safe:false, width:40, height:40, bgColor:'#100c00', spawnX:5,  spawnY:20 },
    // ── MER DES PÉRIPLES ──────────────────────────────────
    sea_pirates:    { nameKey:'zone_sea_pirates',       safe:false, width:80, height:60, bgColor:'#040c18', spawnX:5,  spawnY:30, isSea:true },
    sea_sirens:     { nameKey:'zone_sea_sirens',        safe:false, width:80, height:60, bgColor:'#040c18', spawnX:5,  spawnY:30, isSea:true },
    sea_kraken:     { nameKey:'zone_sea_kraken',        safe:false, width:80, height:60, bgColor:'#020810', spawnX:5,  spawnY:30, isSea:true },
    // ── FUSHIA — NOUVEAU MONDE ────────────────────────────
    fushia:         { nameKey:'zone_fushia',            safe:true,  width:90, height:60, bgColor:'#0a0820', spawnX:20, spawnY:30, isNewWorld:true },
  };

  function generateMap(zoneName) {
    const zone = ZONES[zoneName];
    if (!zone) return null;
    const W = zone.width, H = zone.height;
    const map = new Array(W * H);

    let base;
    switch (zoneName) {
      case 'town_start':    base = 'stone';      break;
      case 'dungeon':       base = 'dungeon';     break;
      case 'boss_lair':     base = 'lava';        break;
      case 'winter_village':base = 'snow_stone';  break;
      case 'frozen_plains': base = 'snow';        break;
      case 'ice_dungeon':   base = 'ice';         break;
      case 'frost_lair':    base = 'deep_ice';    break;
      case 'sand_village':  base = 'sand';        break;
      case 'desert':        base = 'sand';        break;
      case 'pyramid':       base = 'sandstone';   break;
      case 'pharaoh_lair':  base = 'sandstone';   break;
      case 'sea_pirates':
      case 'sea_sirens':
      case 'sea_kraken':    base = 'deep_ocean';  break;
      case 'fushia':        base = 'marble';      break;
      default:              base = 'grass';
    }
    map.fill(base);

    if (zoneName === 'town_start') {
      for (let x = 0; x < W; x++) {
        map[Math.floor(H/2)*W+x]     = 'path';
        map[(Math.floor(H/2)-1)*W+x] = 'path';
      }
      for (let y = 0; y < H; y++) {
        map[y*W+Math.floor(W/2)]   = 'path';
        map[y*W+Math.floor(W/2)+1] = 'path';
      }
      addRect(map,W,5,5,10,8,'wall'); addRect(map,W,18,5,8,7,'wall');
      addRect(map,W,35,5,10,8,'wall'); addRect(map,W,5,25,8,8,'wall');
      addRect(map,W,40,25,10,8,'wall');
      addRect(map,W,Math.floor(W/2)-2,Math.floor(H/2)-3,5,5,'water');
    }

    if (zoneName === 'plains') {
      for (let x = 0; x < W; x++) map[Math.floor(H/2)*W+x] = 'path';
      addRect(map,W,30,10,8,6,'water');
      addRect(map,W,55,35,6,5,'sand');
      addRect(map,W,10,40,5,5,'water');
    }

    if (zoneName === 'forest') {
      for (let y = 0; y < H; y++) {
        map[y*W+35] = 'water'; map[y*W+36] = 'water';
      }
    }

    if (zoneName === 'dungeon') {
      for (let x = 0; x < W; x++) map[Math.floor(H/2)*W+x] = 'dungeon';
      for (let y = 0; y < H; y++) map[y*W+Math.floor(W/2)] = 'dungeon';
      addRect(map,W,5,5,12,10,'dungeon'); addRect(map,W,30,5,12,10,'dungeon');
      addRect(map,W,5,30,12,10,'dungeon'); addRect(map,W,30,30,12,10,'dungeon');
    }

    if (zoneName === 'boss_lair') {
      addRect(map,W,5,5,30,30,'stone');
      addRect(map,W,0,0,W,3,'lava'); addRect(map,W,0,H-3,W,3,'lava');
      addRect(map,W,0,0,3,H,'lava'); addRect(map,W,W-3,0,3,H,'lava');
      addRect(map,W,0,17,6,6,'stone'); addRect(map,W,34,17,6,6,'stone');
    }

    if (zoneName === 'winter_village') {
      for (let x = 0; x < W; x++) {
        map[Math.floor(H/2)*W+x]     = 'snow_path';
        map[(Math.floor(H/2)-1)*W+x] = 'snow_path';
      }
      for (let y = 0; y < H; y++) {
        map[y*W+Math.floor(W/2)]   = 'snow_path';
        map[y*W+Math.floor(W/2)+1] = 'snow_path';
      }
      addRect(map,W,4,4,10,8,'ice_wall'); addRect(map,W,18,4,8,7,'ice_wall');
      addRect(map,W,34,4,10,8,'ice_wall'); addRect(map,W,4,24,8,8,'ice_wall');
      addRect(map,W,38,24,10,8,'ice_wall');
      addRect(map,W,Math.floor(W/2)-3,Math.floor(H/2)-3,7,7,'frozen_lake');
    }

    if (zoneName === 'frozen_plains') {
      for (let x = 0; x < W; x++) map[Math.floor(H/2)*W+x] = 'snow_path';
      addRect(map,W,20,8,10,8,'frozen_lake'); addRect(map,W,50,30,8,6,'frozen_lake');
      addRect(map,W,8,38,6,6,'frozen_lake');
      addRect(map,W,30,15,4,6,'ice_wall'); addRect(map,W,55,10,4,5,'ice_wall');
    }

    if (zoneName === 'ice_dungeon') {
      for (let x = 0; x < W; x++) map[Math.floor(H/2)*W+x] = 'ice';
      for (let y = 0; y < H; y++) map[y*W+Math.floor(W/2)] = 'ice';
      addRect(map,W,5,5,12,10,'ice'); addRect(map,W,30,5,12,10,'ice');
      addRect(map,W,5,30,12,10,'ice'); addRect(map,W,30,30,12,10,'ice');
      addRect(map,W,20,20,3,3,'ice_wall'); addRect(map,W,38,15,3,4,'ice_wall');
    }

    if (zoneName === 'frost_lair') {
      addRect(map,W,5,5,30,30,'ice');
      addRect(map,W,0,0,W,3,'deep_ice'); addRect(map,W,0,H-3,W,3,'deep_ice');
      addRect(map,W,0,0,3,H,'deep_ice'); addRect(map,W,W-3,0,3,H,'deep_ice');
      addRect(map,W,0,17,6,6,'ice'); addRect(map,W,34,17,6,6,'ice');
    }

    if (zoneName === 'sand_village') {
      for (let x = 0; x < W; x++) {
        map[Math.floor(H/2)*W+x]     = 'sand_path';
        map[(Math.floor(H/2)-1)*W+x] = 'sand_path';
      }
      for (let y = 0; y < H; y++) {
        map[y*W+Math.floor(W/2)]   = 'sand_path';
        map[y*W+Math.floor(W/2)+1] = 'sand_path';
      }
      addRect(map,W,4,4,10,8,'sandstone_wall'); addRect(map,W,18,4,8,7,'sandstone_wall');
      addRect(map,W,34,4,10,8,'sandstone_wall'); addRect(map,W,4,24,8,8,'sandstone_wall');
      addRect(map,W,38,24,10,8,'sandstone_wall');
      addRect(map,W,Math.floor(W/2)-2,Math.floor(H/2)-3,6,6,'oasis');
    }

    if (zoneName === 'desert') {
      addRect(map,W,15,8,8,6,'dune'); addRect(map,W,40,15,6,8,'dune');
      addRect(map,W,60,5,10,6,'dune'); addRect(map,W,25,40,8,8,'dune');
      addRect(map,W,55,38,8,6,'dune');
      addRect(map,W,10,20,4,4,'sandstone_wall'); addRect(map,W,50,10,3,3,'sandstone_wall');
      addRect(map,W,35,30,4,3,'sandstone_wall'); addRect(map,W,65,25,3,4,'sandstone_wall');
      for (let x = 0; x < W; x++) map[Math.floor(H/2)*W+x] = 'sand_path';
    }

    if (zoneName === 'pyramid') {
      for (let x = 0; x < W; x++) map[Math.floor(H/2)*W+x] = 'sandstone';
      for (let y = 0; y < H; y++) map[y*W+Math.floor(W/2)] = 'sandstone';
      addRect(map,W,5,5,12,10,'sandstone'); addRect(map,W,30,5,12,10,'sandstone');
      addRect(map,W,5,30,12,10,'sandstone'); addRect(map,W,30,30,12,10,'sandstone');
      addRect(map,W,20,20,3,3,'pit'); addRect(map,W,38,15,2,4,'pit'); addRect(map,W,10,35,3,3,'pit');
    }

    if (zoneName === 'pharaoh_lair') {
      addRect(map,W,5,5,30,30,'sandstone');
      addRect(map,W,0,0,W,3,'burning_sand'); addRect(map,W,0,H-3,W,3,'burning_sand');
      addRect(map,W,0,0,3,H,'burning_sand'); addRect(map,W,W-3,0,3,H,'burning_sand');
      addRect(map,W,0,17,6,6,'sandstone'); addRect(map,W,34,17,6,6,'sandstone');
      addRect(map,W,7,7,2,2,'sandstone_wall'); addRect(map,W,31,7,2,2,'sandstone_wall');
      addRect(map,W,7,31,2,2,'sandstone_wall'); addRect(map,W,31,31,2,2,'sandstone_wall');
    }

    // ── MER DES PÉRIPLES (3 zones) ────────────────────────
    if (zoneName === 'sea_pirates' || zoneName === 'sea_sirens' || zoneName === 'sea_kraken') {
      // Tout l'océan profond — les joueurs naviguent dessus
      map.fill('deep_ocean');
      // Quelques îlots rocheux décoratifs
      const rocks = zoneName === 'sea_pirates'
        ? [[10,8],[45,15],[65,35],[20,42]]
        : zoneName === 'sea_sirens'
        ? [[8,12],[38,8],[70,28],[15,45]]
        : [[5,5],[75,5],[5,55],[75,55]];
      rocks.forEach(([rx,ry]) => addRect(map,W,rx,ry,3,2,'ocean_rock'));
    }

    // ── FUSHIA — grande ville grecque ──────────────────────
    if (zoneName === 'fushia') {
      map.fill('marble');
      // Grandes avenues
      for (let x = 0; x < W; x++) {
        map[Math.floor(H/2)*W+x]     = 'marble_path';
        map[(Math.floor(H/2)+1)*W+x] = 'marble_path';
      }
      for (let y = 0; y < H; y++) {
        map[y*W+Math.floor(W/2)]   = 'marble_path';
        map[y*W+Math.floor(W/2)+1] = 'marble_path';
      }
      // Deuxième avenue
      for (let x = 0; x < W; x++) {
        map[10*W+x] = 'marble_path'; map[11*W+x] = 'marble_path';
        map[48*W+x] = 'marble_path'; map[49*W+x] = 'marble_path';
      }
      for (let y = 0; y < H; y++) {
        map[y*W+18] = 'marble_path'; map[y*W+19] = 'marble_path';
        map[y*W+70] = 'marble_path'; map[y*W+71] = 'marble_path';
      }
      // Temples (murs de marbre)
      addRect(map,W,3,3,14,8,'temple_wall');   // Grand temple Nord-Ouest
      addRect(map,W,22,3,14,8,'temple_wall');  // Temple Nord-Centre
      addRect(map,W,50,3,14,8,'temple_wall');  // Temple Nord-Est
      addRect(map,W,74,3,14,8,'temple_wall');  // Temple NE
      addRect(map,W,3,14,12,8,'temple_wall');
      addRect(map,W,3,52,14,8,'temple_wall');
      addRect(map,W,74,14,12,8,'temple_wall');
      addRect(map,W,74,52,12,8,'temple_wall');
      addRect(map,W,22,52,14,8,'temple_wall');
      addRect(map,W,50,52,14,8,'temple_wall');
      // Fontaine centrale
      addRect(map,W,Math.floor(W/2)-3,Math.floor(H/2)-4,8,8,'fountain');
      // Agora (place centrale)
      addRect(map,W,25,20,40,20,'agora');
      // Port de Fushia (bord gauche)
      addRect(map,W,0,25,3,10,'sea_dock');
    }

    return { tiles: map, width: W, height: H, tileSize: TILE, zone: ZONES[zoneName] };
  }

  function addRect(map, W, x, y, w, h, tile) {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        const tx = x+dx, ty = y+dy;
        if (tx >= 0 && tx < W && ty >= 0) map[ty*W+tx] = tile;
      }
    }
  }

  const PORTALS = {
    town_start: [
      { x:58*TILE, y:19*TILE, w:2*TILE, h:2*TILE, dest:'plains',         destX:4*TILE,  destY:29*TILE, label:'→ Plaines' },
      { x:25*TILE, y:0,       w:2*TILE, h:2*TILE, dest:'forest',         destX:5*TILE,  destY:66*TILE, label:'↑ Forêt' },
      { x:0,       y:19*TILE, w:2*TILE, h:2*TILE, dest:'winter_village', destX:51*TILE, destY:17*TILE, label:'← Village Hivernal' },
    ],
    plains: [
      { x:0,       y:29*TILE, w:2*TILE, h:2*TILE, dest:'town_start', destX:56*TILE, destY:19*TILE, label:'← Ville' },
      { x:78*TILE, y:29*TILE, w:2*TILE, h:2*TILE, dest:'dungeon',    destX:4*TILE,  destY:24*TILE, label:'→ Donjon' },
    ],
    forest: [
      { x:5*TILE,  y:68*TILE, w:2*TILE, h:2*TILE, dest:'town_start',  destX:25*TILE, destY:3*TILE,  label:'↓ Ville' },
      { x:68*TILE, y:35*TILE, w:2*TILE, h:2*TILE, dest:'sand_village', destX:51*TILE, destY:19*TILE, label:'→ Village du Sable' },
    ],
    dungeon: [
      { x:0,       y:24*TILE, w:2*TILE, h:2*TILE, dest:'plains',    destX:76*TILE, destY:29*TILE, label:'← Plaines' },
      { x:48*TILE, y:24*TILE, w:2*TILE, h:2*TILE, dest:'boss_lair', destX:6*TILE,  destY:20*TILE, label:'→ Seigneur des Cendres' },
    ],
    boss_lair: [
      { x:2*TILE, y:18*TILE, w:2*TILE, h:4*TILE, dest:'dungeon', destX:46*TILE, destY:24*TILE, label:'← Donjon' },
    ],
    winter_village: [
      { x:53*TILE, y:17*TILE, w:2*TILE, h:2*TILE, dest:'town_start',    destX:3*TILE,  destY:19*TILE, label:'→ Ville' },
      { x:0,       y:17*TILE, w:2*TILE, h:2*TILE, dest:'frozen_plains', destX:71*TILE, destY:26*TILE, label:'← Plaines Gelées' },
    ],
    frozen_plains: [
      { x:73*TILE, y:26*TILE, w:2*TILE, h:2*TILE, dest:'winter_village', destX:3*TILE,  destY:17*TILE, label:'→ Village' },
      { x:0,       y:26*TILE, w:2*TILE, h:2*TILE, dest:'ice_dungeon',    destX:4*TILE,  destY:24*TILE, label:'← Donjon de Glace' },
    ],
    ice_dungeon: [
      { x:0,       y:24*TILE, w:2*TILE, h:2*TILE, dest:'frozen_plains', destX:4*TILE,  destY:26*TILE, label:'← Plaines' },
      { x:48*TILE, y:24*TILE, w:2*TILE, h:2*TILE, dest:'frost_lair',    destX:6*TILE,  destY:20*TILE, label:'→ Roi Givré' },
    ],
    frost_lair: [
      { x:2*TILE, y:18*TILE, w:2*TILE, h:4*TILE, dest:'ice_dungeon', destX:46*TILE, destY:24*TILE, label:'← Donjon' },
    ],
    sand_village: [
      { x:53*TILE, y:19*TILE, w:2*TILE, h:2*TILE, dest:'forest',  destX:66*TILE, destY:35*TILE, label:'→ Forêt' },
      { x:0,       y:19*TILE, w:2*TILE, h:2*TILE, dest:'desert',  destX:76*TILE, destY:29*TILE, label:'← Désert' },
    ],
    desert: [
      { x:78*TILE, y:29*TILE, w:2*TILE, h:2*TILE, dest:'sand_village', destX:3*TILE,  destY:19*TILE, label:'→ Village' },
      { x:0,       y:29*TILE, w:2*TILE, h:2*TILE, dest:'pyramid',      destX:4*TILE,  destY:24*TILE, label:'← Pyramide' },
    ],
    pyramid: [
      { x:0,       y:24*TILE, w:2*TILE, h:2*TILE, dest:'desert',       destX:4*TILE,  destY:29*TILE, label:'← Désert' },
      { x:48*TILE, y:24*TILE, w:2*TILE, h:2*TILE, dest:'pharaoh_lair', destX:6*TILE,  destY:20*TILE, label:'→ Pharaon' },
    ],
    pharaoh_lair: [
      { x:2*TILE, y:18*TILE, w:2*TILE, h:4*TILE, dest:'pyramid', destX:46*TILE, destY:24*TILE, label:'← Pyramide' },
    ],
    // ── MER DES PÉRIPLES ──────────────────────────────────
    sea_pirates: [
      { x:78*TILE, y:29*TILE, w:2*TILE, h:2*TILE, dest:'sea_sirens', destX:4*TILE, destY:29*TILE, label:'→ Eaux des Sirènes' },
    ],
    sea_sirens: [
      { x:0,       y:29*TILE, w:2*TILE, h:2*TILE, dest:'sea_pirates', destX:76*TILE, destY:29*TILE, label:'← Zone Pirates' },
      { x:78*TILE, y:29*TILE, w:2*TILE, h:2*TILE, dest:'sea_kraken',  destX:4*TILE,  destY:29*TILE, label:'→ Antre du Kraken' },
    ],
    sea_kraken: [
      { x:0, y:29*TILE, w:2*TILE, h:2*TILE, dest:'sea_sirens', destX:76*TILE, destY:29*TILE, label:'← Zone Sirènes' },
      // Portail Fushia — apparaît après 60s (géré dans game.js)
    ],
    // ── FUSHIA ────────────────────────────────────────────
    fushia: [
      // Pas de portail fixe — retour via NPC
    ],
  };

  const NPCS = {
    town_start: [
      { id:'merchant', x:20*TILE, y:18*TILE, name:'Barin le Marchand', type:'shop',
        dialog:['Bienvenue !','J\'ai les meilleures potions !'],
        shop:[
          { id:'health_potion',  name:'Fiole de soin',     icon:'🧪', price:30,  desc:'Restaure 50 HP' },
          { id:'stamina_potion', name:'Fiole d\'endurance', icon:'⚡', price:25,  desc:'Restaure 40 Stamina' },
          { id:'mana_potion',    name:'Fiole de mana',      icon:'🔮', price:25,  desc:'Restaure 30 Mana' },
          { id:'elixir_life',    name:'Élixir de vie',      icon:'💖', price:80,  desc:'Restaure 100 HP' },
        ]
      },
      { id:'elder', x:30*TILE, y:22*TILE, name:'Sage Aldric', type:'dialog',
        dialog:['Les ombres s\'épaississent...','Le Seigneur des Cendres renaît.','Au nord un froid mortel s\'étend...','À l\'est dans la forêt, un portail mène aux sables brûlants...']
      },
      { id:'guard', x:55*TILE, y:19*TILE, name:'Garde Torben', type:'dialog',
        dialog:['Halte ! Les plaines sont dangereuses.','Assure-toi d\'être bien équipé.']
      },
    ],
    winter_village: [
      { id:'frost_merchant', x:20*TILE, y:17*TILE, name:'Frigga la Marchande', type:'shop',
        dialog:['Bienvenue dans le froid !','Mes potions te garderont en vie !'],
        shop:[
          { id:'health_potion',  name:'Fiole de soin',      icon:'🧪', price:30,  desc:'Restaure 50 HP' },
          { id:'frost_potion',   name:'Essence de Givre',   icon:'❄️', price:45,  desc:'Résistance au gel' },
          { id:'stamina_potion', name:'Fiole d\'endurance', icon:'⚡', price:25,  desc:'Restaure 40 Stamina' },
          { id:'elixir_frost',   name:'Élixir du Blizzard', icon:'🌨️',price:120, desc:'Restaure tout' },
        ]
      },
      { id:'frost_elder', x:30*TILE, y:20*TILE, name:'Vieux Bjorn', type:'dialog',
        dialog:['Le Roi Givré dort dans les profondeurs...','Personne n\'est revenu du donjon de glace.','Méfie-toi des loups des neiges !']
      },
      { id:'blacksmith_winter', x:38*TILE, y:17*TILE, name:'Ulfric le Forgeron', type:'shop',
        dialog:['Je forge des armes pour les braves !'],
        shop:[
          { id:'frost_sword',  name:'Épée de Givre',   icon:'🗡️', price:200, desc:'Dégâts +glace' },
          { id:'ice_staff',    name:'Bâton de Glace',  icon:'🪄', price:250, desc:'Magie glaciale' },
          { id:'blizzard_bow', name:'Arc du Blizzard', icon:'🏹', price:220, desc:'Flèches gelées' },
          { id:'mana_potion',  name:'Fiole de mana',   icon:'🔮', price:25,  desc:'Restaure 30 Mana' },
        ]
      },
      // ── Louis Arnote — explorateur vers le Nouveau Monde ──
      {
        id:'louis_arnote',
        x:27*TILE, y:34*TILE,   // Sud du village hivernal
        name:'Louis Arnote — Explorateur',
        type:'new_world_gate',
        dialog:[
          'Voulez-vous prendre la Mer de Tous les Périples afin de rejoindre le Nouveau Monde ?',
        ]
      },
    ],
    sand_village: [
      { id:'sand_merchant', x:20*TILE, y:19*TILE, name:'Rashid le Marchand', type:'shop',
        dialog:['Sois le bienvenu, voyageur !','J\'ai ce qu\'il faut pour survivre au désert !'],
        shop:[
          { id:'health_potion',  name:'Fiole de soin',        icon:'🧪', price:35,  desc:'Restaure 50 HP' },
          { id:'antidote',       name:'Antidote',              icon:'💊', price:40,  desc:'Soigne l\'empoisonnement' },
          { id:'stamina_potion', name:'Fiole d\'endurance',    icon:'⚡', price:25,  desc:'Restaure 40 Stamina' },
          { id:'elixir_desert',  name:'Élixir du Désert',      icon:'🏺', price:100, desc:'Restaure 120 HP' },
        ]
      },
      { id:'sand_elder', x:30*TILE, y:22*TILE, name:'Anubis le Sage', type:'dialog',
        dialog:['Le Pharaon Maldarak dort dans la pyramide...','Le venin des serpents ralentit l\'esprit !','Les scorpions des sables frappent vite et empoisonnent...']
      },
      { id:'sand_blacksmith', x:38*TILE, y:19*TILE, name:'Khalid le Forgeron', type:'shop',
        dialog:['Les armes du désert sont forgées dans la lave des volcans !'],
        shop:[
          { id:'khopesh',       name:'Khépesh des Sables',  icon:'⚔️', price:180, desc:'Épée courbe du désert' },
          { id:'desert_axe',    name:'Hache des Dunes',      icon:'🪓', price:220, desc:'Hache lourde enflammée' },
          { id:'pharaoh_staff', name:'Sceptre du Pharaon',   icon:'🪄', price:280, desc:'Magie des sables' },
          { id:'antidote',      name:'Antidote',             icon:'💊', price:40,  desc:'Soigne l\'empoisonnement' },
        ]
      },
    ],
    // ── NPCs de Fushia ────────────────────────────────────
    fushia: [
      {
        id:'hermes_fushia',
        x:8*TILE, y:30*TILE,
        name:'Hermès — Navigateur',
        type:'return_old_world',
        dialog:[
          'Bienvenue à Fushia, héros ! Tu as traversé la Mer de Tous les Périples.',
          'Si tu souhaites retourner dans l\'Ancien Monde, je peux te ramener directement au Village Hivernal.',
        ]
      },
    ],
  };

  const CHESTS = {
    town_start: [],
    plains:  [
      { id:'chest_p1', x:40*TILE, y:15*TILE, loot:{ gold:30, item:'health_potion' } },
      { id:'chest_p2', x:65*TILE, y:45*TILE, loot:{ gold:50, item:'stamina_potion' } },
    ],
    forest:  [{ id:'chest_f1', x:20*TILE, y:20*TILE, loot:{ gold:40, item:'axe_runic' } }],
    dungeon: [
      { id:'chest_d1', x:38*TILE, y:8*TILE,  loot:{ gold:80,  item:'staff_elder' } },
      { id:'chest_d2', x:8*TILE,  y:38*TILE, loot:{ gold:100, item:'bow_elven'   } },
    ],
    boss_lair:  [{ id:'chest_b1', x:20*TILE, y:18*TILE, loot:{ gold:500, item:'greatsword_cinder' } }],
    winter_village: [],
    frozen_plains: [
      { id:'chest_fp1', x:35*TILE, y:12*TILE, loot:{ gold:60,  item:'frost_potion' } },
      { id:'chest_fp2', x:60*TILE, y:40*TILE, loot:{ gold:80,  item:'frost_sword'  } },
    ],
    ice_dungeon: [
      { id:'chest_id1', x:38*TILE, y:8*TILE,  loot:{ gold:120, item:'ice_staff'    } },
      { id:'chest_id2', x:8*TILE,  y:38*TILE, loot:{ gold:100, item:'blizzard_bow' } },
    ],
    frost_lair: [{ id:'chest_fl1', x:20*TILE, y:18*TILE, loot:{ gold:800, item:'frostblade' } }],
    sand_village: [],
    desert: [
      { id:'chest_des1', x:35*TILE, y:12*TILE, loot:{ gold:70,  item:'antidote'   } },
      { id:'chest_des2', x:60*TILE, y:45*TILE, loot:{ gold:90,  item:'khopesh'    } },
    ],
    pyramid: [
      { id:'chest_pyr1', x:38*TILE, y:8*TILE,  loot:{ gold:150, item:'desert_axe'    } },
      { id:'chest_pyr2', x:8*TILE,  y:38*TILE, loot:{ gold:120, item:'pharaoh_staff' } },
    ],
    pharaoh_lair: [{ id:'chest_ph1', x:20*TILE, y:18*TILE, loot:{ gold:1000, item:'blade_of_anubis' } }],
    sea_pirates:  [{ id:'chest_sp1', x:60*TILE, y:15*TILE, loot:{ gold:200, item:'health_potion' } }],
    sea_sirens:   [{ id:'chest_ss1', x:60*TILE, y:15*TILE, loot:{ gold:250, item:'mana_potion'   } }],
    sea_kraken:   [],
    fushia:       [],
  };

  const BLOCKING_TILES = new Set([
    'wall','water','lava','ice_wall','frozen_lake','deep_ice',
    'sandstone_wall','dune','pit','burning_sand','oasis',
    'ocean_rock','temple_wall','fountain',
  ]);

  // Les zones de mer ne bloquent pas les déplacements (bateau glisse)
  function isSolidAt(map, px, py) {
    const tx = Math.floor(px/TILE), ty = Math.floor(py/TILE);
    if (tx < 0 || ty < 0 || tx >= map.width || ty >= map.height) return true;
    const tile = map.tiles[ty*map.width+tx];
    // Tiles de mer/ocean non bloquantes pour la navigation
    if (tile === 'deep_ocean' || tile === 'sea_dock') return false;
    return BLOCKING_TILES.has(tile);
  }

  function getPortalAt(zoneName, px, py) {
    for (const portal of (PORTALS[zoneName] || [])) {
      if (px >= portal.x && px < portal.x+portal.w &&
          py >= portal.y && py < portal.y+portal.h) return portal;
    }
    return null;
  }

  return { TILE, ZONES, PORTALS, NPCS, CHESTS, generateMap, isSolidAt, getPortalAt };
})();