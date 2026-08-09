// ============================================================
//  ELDORIA — Sprites Pixel Art
// ============================================================

const Sprites = (() => {

  function makeSprite(w,h,drawFn){
    const cv=document.createElement('canvas');
    cv.width=w; cv.height=h;
    drawFn(cv.getContext('2d'));
    return cv;
  }

  // ── JOUEUR ───────────────────────────────────────────────
  function drawPlayer(ctx){
    ctx.fillStyle='#d4a574'; ctx.fillRect(5,0,6,6);
    ctx.fillStyle='#1a0a00'; ctx.fillRect(6,2,1,1); ctx.fillRect(9,2,1,1);
    ctx.fillStyle='#3a1a00'; ctx.fillRect(5,0,6,1); ctx.fillRect(5,1,1,2); ctx.fillRect(10,1,1,2);
    ctx.fillStyle='#3060c0'; ctx.fillRect(4,6,8,7);
    ctx.fillStyle='#2040a0'; ctx.fillRect(4,6,1,7); ctx.fillRect(11,6,1,7); ctx.fillRect(4,10,8,1);
    ctx.fillStyle='#f0c040'; ctx.fillRect(7,7,2,4); ctx.fillRect(6,9,4,1);
    ctx.fillStyle='#3060c0'; ctx.fillRect(2,6,2,5); ctx.fillRect(12,6,2,5);
    ctx.fillStyle='#d4a574'; ctx.fillRect(2,11,2,2); ctx.fillRect(12,11,2,2);
    ctx.fillStyle='#1a2060'; ctx.fillRect(4,13,3,5); ctx.fillRect(9,13,3,5);
    ctx.fillStyle='#1a0a00'; ctx.fillRect(4,17,3,2); ctx.fillRect(9,17,3,2);
    ctx.fillStyle='#f0c040'; ctx.fillRect(4,13,8,1);
  }

  // ── SKELETON ─────────────────────────────────────────────
  function drawSkeleton(ctx){
    ctx.fillStyle='#e8e0d0'; ctx.fillRect(3,0,8,7);
    ctx.fillStyle='#ff2020'; ctx.fillRect(4,2,2,2); ctx.fillRect(8,2,2,2);
    ctx.fillStyle='#1a1a1a'; ctx.fillRect(6,4,2,1);
    ctx.fillStyle='#e8e0d0'; ctx.fillRect(4,6,6,2);
    ctx.fillStyle='#1a1a1a'; ctx.fillRect(5,6,1,2); ctx.fillRect(7,6,1,2); ctx.fillRect(9,6,1,2);
    ctx.fillStyle='#d0c8b8';
    ctx.fillRect(6,8,2,5); ctx.fillRect(3,8,3,1); ctx.fillRect(8,8,3,1);
    ctx.fillRect(3,10,3,1); ctx.fillRect(8,10,3,1); ctx.fillRect(4,12,2,1); ctx.fillRect(8,12,2,1);
    ctx.fillRect(1,8,2,6); ctx.fillRect(11,8,2,6);
    ctx.fillStyle='#909090'; ctx.fillRect(0,5,1,8);
    ctx.fillStyle='#c0a000'; ctx.fillRect(0,8,1,2);
    ctx.fillStyle='#c8c0b0'; ctx.fillRect(4,13,6,2);
    ctx.fillStyle='#d0c8b8'; ctx.fillRect(4,15,2,3); ctx.fillRect(8,15,2,3);
  }

  // ── ORC ──────────────────────────────────────────────────
  function drawOrc(ctx){
    ctx.fillStyle='#4a8c3a'; ctx.fillRect(3,0,12,9);
    ctx.fillStyle='#2a5020'; ctx.fillRect(4,1,4,1); ctx.fillRect(10,1,4,1);
    ctx.fillStyle='#ff3010'; ctx.fillRect(4,2,3,2); ctx.fillRect(11,2,3,2);
    ctx.fillStyle='#3a7030'; ctx.fillRect(7,4,4,2);
    ctx.fillStyle='#f0f0e0'; ctx.fillRect(6,7,2,3); ctx.fillRect(10,7,2,3);
    ctx.fillStyle='#3a7030'; ctx.fillRect(2,9,14,8);
    ctx.fillStyle='#505050'; ctx.fillRect(4,9,10,6);
    ctx.fillStyle='#404040'; ctx.fillRect(4,9,1,6); ctx.fillRect(13,9,1,6); ctx.fillRect(4,12,10,1);
    ctx.fillStyle='#c0c0c0'; ctx.fillRect(5,10,1,1); ctx.fillRect(12,10,1,1); ctx.fillRect(5,13,1,1); ctx.fillRect(12,13,1,1);
    ctx.fillStyle='#4a8c3a'; ctx.fillRect(0,9,2,7); ctx.fillRect(16,9,2,7);
    ctx.fillStyle='#604020'; ctx.fillRect(17,5,2,10);
    ctx.fillStyle='#505050'; ctx.fillRect(16,4,4,4);
    ctx.fillStyle='#3a7030'; ctx.fillRect(3,17,5,3); ctx.fillRect(10,17,5,3);
    ctx.fillStyle='#2a1a00'; ctx.fillRect(3,19,5,1); ctx.fillRect(10,19,5,1);
  }

  // ── NPC ──────────────────────────────────────────────────
  function drawNpc(ctx){
    ctx.fillStyle='#8b4513'; ctx.fillRect(2,0,10,2); ctx.fillRect(4,2,6,3);
    ctx.fillStyle='#f0c890'; ctx.fillRect(4,5,6,6);
    ctx.fillStyle='#1a0a00'; ctx.fillRect(5,7,1,1); ctx.fillRect(8,7,1,1);
    ctx.fillRect(5,9,4,1); ctx.fillRect(5,8,1,1); ctx.fillRect(8,8,1,1);
    ctx.fillStyle='#c8a060'; ctx.fillRect(4,10,6,2);
    ctx.fillStyle='#c86020'; ctx.fillRect(3,11,8,7);
    ctx.fillStyle='#f0c040'; ctx.fillRect(6,11,2,7); ctx.fillRect(3,14,8,1); ctx.fillRect(6,12,1,1); ctx.fillRect(6,15,1,1);
    ctx.fillStyle='#c86020'; ctx.fillRect(1,11,2,5); ctx.fillRect(11,11,2,5);
    ctx.fillStyle='#f0c040'; ctx.fillRect(0,15,3,3);
    ctx.fillStyle='#2a1a60'; ctx.fillRect(4,18,2,2); ctx.fillRect(8,18,2,2);
  }

  // ── BOSS FEU ─────────────────────────────────────────────
  function drawBoss(ctx){
    ctx.fillStyle='#1a0808'; ctx.fillRect(0,12,32,24);
    ctx.fillStyle='#3a0808'; ctx.fillRect(2,14,28,20);
    ctx.fillStyle='#600808'; ctx.fillRect(4,16,24,16);
    ctx.fillStyle='#e03020'; for(let i=0;i<8;i++) ctx.fillRect(i*4,30+(i%2)*2,3,4);
    ctx.fillStyle='#f08020'; for(let i=0;i<8;i++) ctx.fillRect(i*4+1,31+(i%2)*2,1,2);
    ctx.fillStyle='#1a1a1a'; ctx.fillRect(8,12,16,18);
    ctx.fillStyle='#2a2a2a'; ctx.fillRect(9,13,14,16);
    ctx.fillStyle='#f0c040'; ctx.fillRect(13,14,1,6); ctx.fillRect(18,14,1,6); ctx.fillRect(13,17,6,1); ctx.fillRect(13,20,6,1);
    ctx.fillStyle='#303030'; ctx.fillRect(5,12,5,5); ctx.fillRect(22,12,5,5);
    ctx.fillStyle='#f0c040'; ctx.fillRect(6,13,3,1); ctx.fillRect(23,13,3,1);
    ctx.fillStyle='#0a0a0a'; ctx.fillRect(10,2,12,11);
    ctx.fillStyle='#1a1a1a'; ctx.fillRect(9,2,14,10);
    ctx.fillStyle='#2a2a2a'; ctx.fillRect(10,3,12,8);
    ctx.fillStyle='#f06020'; ctx.fillRect(10,0,2,4); ctx.fillRect(14,0,2,5); ctx.fillRect(16,0,2,5); ctx.fillRect(20,0,2,4);
    ctx.fillStyle='#f0c040'; ctx.fillRect(15,0,2,2);
    ctx.fillStyle='#ff0000'; ctx.fillRect(11,5,4,2); ctx.fillRect(17,5,4,2);
    ctx.fillStyle='#ff6060'; ctx.fillRect(12,5,2,2); ctx.fillRect(18,5,2,2);
    ctx.fillStyle='#0a0a0a'; ctx.fillRect(10,8,12,2);
    ctx.fillStyle='#808080'; ctx.fillRect(27,6,3,22);
    ctx.fillStyle='#a0a0a0'; ctx.fillRect(28,6,1,22);
    ctx.fillStyle='#c0a000'; ctx.fillRect(24,12,9,3);
    ctx.fillStyle='#f0c040'; ctx.fillRect(25,13,7,1);
    ctx.fillStyle='#3a1a00'; ctx.fillRect(28,6,2,7);
    ctx.fillStyle='#f0c040'; ctx.fillRect(27,5,4,2);
    ctx.fillStyle='#1a1a1a'; ctx.fillRect(10,28,5,8); ctx.fillRect(17,28,5,8);
    ctx.fillStyle='#f0c040'; ctx.fillRect(10,28,5,1); ctx.fillRect(17,28,5,1);
    ctx.fillStyle='#e03020'; ctx.fillRect(8,34,4,2); ctx.fillRect(20,34,4,2);
    ctx.fillStyle='#f08020'; ctx.fillRect(9,33,2,2); ctx.fillRect(21,33,2,2);
  }

  // ── BOSS GLACE ───────────────────────────────────────────
  function drawFrostBoss(ctx){
    ctx.fillStyle='#c0d8f0'; ctx.fillRect(2,14,28,22);
    ctx.fillStyle='#e8f4ff'; ctx.fillRect(4,16,24,18);
    ctx.fillStyle='#80b0e0'; for(let i=0;i<7;i++) ctx.fillRect(i*4+2,32+(i%2)*2,4,4);
    ctx.fillStyle='#ffffff'; for(let i=0;i<7;i++) ctx.fillRect(i*4+3,33+(i%2)*2,2,2);
    ctx.fillStyle='#d0e8f8'; ctx.fillRect(8,12,16,20);
    ctx.fillStyle='#e8f4ff'; ctx.fillRect(9,13,14,18);
    ctx.fillStyle='#4090d0'; ctx.fillRect(14,14,4,10); ctx.fillRect(11,18,10,3);
    ctx.fillStyle='#80c0f0'; ctx.fillRect(15,15,2,8); ctx.fillRect(12,19,8,1);
    ctx.fillStyle='#b0d0f0'; ctx.fillRect(3,12,7,8); ctx.fillRect(22,12,7,8);
    ctx.fillStyle='#d0e8ff'; ctx.fillRect(4,13,5,6); ctx.fillRect(23,13,5,6);
    ctx.fillStyle='#4090d0'; ctx.fillRect(4,13,5,1); ctx.fillRect(23,13,5,1);
    ctx.fillStyle='#ffffff'; ctx.fillRect(5,12,2,2); ctx.fillRect(24,12,2,2); ctx.fillRect(4,14,1,2); ctx.fillRect(27,14,1,2);
    ctx.fillStyle='#c0d8f0'; ctx.fillRect(8,2,16,12);
    ctx.fillStyle='#d8ecff'; ctx.fillRect(9,3,14,10);
    ctx.fillStyle='#b0d0f0'; ctx.fillRect(8,2,16,2);
    ctx.fillStyle='#1a2840'; ctx.fillRect(12,6,8,5);
    ctx.fillStyle='#0a1828'; ctx.fillRect(14,5,4,7);
    ctx.fillStyle='#00aaff'; ctx.fillRect(12,7,3,2); ctx.fillRect(17,7,3,2);
    ctx.fillStyle='#80d8ff'; ctx.fillRect(13,7,1,2); ctx.fillRect(18,7,1,2);
    ctx.fillStyle='#a0c8e8'; ctx.fillRect(9,0,2,4); ctx.fillRect(13,0,2,5); ctx.fillRect(16,0,2,5); ctx.fillRect(21,0,2,4);
    ctx.fillStyle='#e0f4ff'; ctx.fillRect(10,0,1,2); ctx.fillRect(14,0,1,3); ctx.fillRect(17,0,1,3); ctx.fillRect(22,0,1,2);
    ctx.fillStyle='#ffffff'; ctx.fillRect(15,0,2,2);
    ctx.fillStyle='#00ccff'; ctx.fillRect(15,1,2,1);
    ctx.fillStyle='#a0d0f0'; ctx.fillRect(27,4,3,26);
    ctx.fillStyle='#d0f0ff'; ctx.fillRect(28,4,1,26);
    ctx.fillStyle='#60a0d0'; ctx.fillRect(27,4,1,26);
    ctx.fillStyle='#4080c0'; ctx.fillRect(24,14,9,3);
    ctx.fillStyle='#80b0e0'; ctx.fillRect(25,15,7,1);
    ctx.fillStyle='#2050a0'; ctx.fillRect(28,4,2,11);
    ctx.fillStyle='#a0d0f0'; ctx.fillRect(27,3,4,2);
    ctx.fillStyle='#ffffff'; ctx.fillRect(28,3,2,1);
    ctx.fillStyle='#8090b0'; ctx.fillRect(2,14,7,12);
    ctx.fillStyle='#a0b8d8'; ctx.fillRect(3,15,5,10);
    ctx.fillStyle='#4090d0'; ctx.fillRect(5,16,1,8); ctx.fillRect(3,19,5,2);
    ctx.fillStyle='#80c0f0'; ctx.fillRect(5,17,1,6); ctx.fillRect(4,20,4,1);
    ctx.fillStyle='#c0d8f0'; ctx.fillRect(10,30,5,8); ctx.fillRect(17,30,5,8);
    ctx.fillStyle='#d8ecff'; ctx.fillRect(11,31,3,6); ctx.fillRect(18,31,3,6);
    ctx.fillStyle='#4090d0'; ctx.fillRect(10,30,5,2); ctx.fillRect(17,30,5,2);
    ctx.fillStyle='#2050a0'; ctx.fillRect(10,36,5,2); ctx.fillRect(17,36,5,2);
  }

  // ── BOSS PHARAON ─────────────────────────────────────────
  function drawPharaohBoss(ctx){
    ctx.fillStyle='#c09010'; ctx.fillRect(3,16,28,24);
    ctx.fillStyle='#e0b020'; ctx.fillRect(5,18,24,20);
    ctx.fillStyle='#1040a0'; for(let y=18;y<38;y+=4) ctx.fillRect(5,y,24,2);
    ctx.fillStyle='#e0b020'; for(let y=20;y<38;y+=4) ctx.fillRect(5,y,24,2);
    ctx.fillStyle='#f0c040'; ctx.fillRect(3,16,2,24); ctx.fillRect(29,16,2,24); ctx.fillRect(3,38,28,2);
    ctx.fillStyle='#f0c040';
    ctx.fillRect(10,20,2,3); ctx.fillRect(10,22,4,1);
    ctx.fillRect(20,20,4,1); ctx.fillRect(22,20,1,3);
    ctx.fillRect(13,28,1,4); ctx.fillRect(12,29,3,1);
    ctx.fillRect(22,28,2,2); ctx.fillRect(21,30,4,2);
    ctx.fillStyle='#c09010'; ctx.fillRect(8,12,18,8);
    ctx.fillStyle='#e0b020'; ctx.fillRect(9,13,16,6);
    ctx.fillStyle='#1040a0'; ctx.fillRect(11,13,12,2); ctx.fillRect(11,17,12,2);
    ctx.fillStyle='#f0c040'; ctx.fillRect(16,13,2,6);
    ctx.fillStyle='#f0c040'; ctx.fillRect(9,12,16,2);
    ctx.fillStyle='#1040a0'; ctx.fillRect(11,12,4,2); ctx.fillRect(19,12,4,2);
    ctx.fillStyle='#e03020'; ctx.fillRect(15,12,4,2);
    ctx.fillStyle='#d0a010'; ctx.fillRect(3,12,7,6); ctx.fillRect(24,12,7,6);
    ctx.fillStyle='#f0c040'; ctx.fillRect(4,13,5,4); ctx.fillRect(25,13,5,4);
    ctx.fillStyle='#1040a0'; ctx.fillRect(4,13,5,1); ctx.fillRect(25,13,5,1);
    ctx.fillStyle='#e03020'; ctx.fillRect(6,14,2,2); ctx.fillRect(26,14,2,2);
    ctx.fillStyle='#1040a0'; ctx.fillRect(7,2,20,12);
    ctx.fillStyle='#2050c0'; ctx.fillRect(8,3,18,10);
    ctx.fillStyle='#f0c040'; for(let x=9;x<25;x+=3) ctx.fillRect(x,3,1,10);
    ctx.fillStyle='#f0c040'; ctx.fillRect(8,2,18,3);
    ctx.fillStyle='#e0b020'; ctx.fillRect(9,2,16,2);
    ctx.fillStyle='#1040a0'; ctx.fillRect(5,10,4,8); ctx.fillRect(25,10,4,8);
    ctx.fillStyle='#f0c040'; ctx.fillRect(5,10,1,8); ctx.fillRect(28,10,1,8);
    ctx.fillStyle='#d4a060'; ctx.fillRect(10,5,14,8);
    ctx.fillStyle='#c09050'; ctx.fillRect(11,6,12,6);
    ctx.fillStyle='#f0c040'; ctx.fillRect(12,7,4,3); ctx.fillRect(18,7,4,3);
    ctx.fillStyle='#ffffff'; ctx.fillRect(13,8,2,2); ctx.fillRect(19,8,2,2);
    ctx.fillStyle='#000000'; ctx.fillRect(14,8,1,2); ctx.fillRect(20,8,1,2);
    ctx.fillStyle='#1a0800'; ctx.fillRect(12,7,1,3); ctx.fillRect(15,7,1,3); ctx.fillRect(18,7,1,3); ctx.fillRect(21,7,1,3);
    ctx.fillStyle='#f0c040'; ctx.fillRect(14,12,6,4);
    ctx.fillStyle='#c09020'; ctx.fillRect(15,12,4,3);
    ctx.fillStyle='#f0f0e0'; ctx.fillRect(14,0,6,3);
    ctx.fillStyle='#f0c040'; ctx.fillRect(14,0,1,3); ctx.fillRect(19,0,1,3);
    ctx.fillStyle='#e03020'; ctx.fillRect(15,0,4,1);
    ctx.fillStyle='#c8c880'; ctx.fillRect(11,0,3,5); ctx.fillRect(20,0,3,5);
    ctx.fillStyle='#f0c040'; ctx.fillRect(11,0,1,5); ctx.fillRect(22,0,1,5);
    ctx.fillStyle='#f0c040'; ctx.fillRect(16,2,2,3); ctx.fillRect(15,4,4,2);
    ctx.fillStyle='#c09010'; ctx.fillRect(30,8,3,28);
    ctx.fillStyle='#f0c040'; ctx.fillRect(31,8,1,28); ctx.fillRect(28,8,5,3);
    ctx.fillStyle='#f0c040'; ctx.fillRect(28,6,2,4); ctx.fillRect(29,5,3,2);
    ctx.fillStyle='#e03020'; ctx.fillRect(30,10,3,2); ctx.fillRect(30,14,3,2); ctx.fillRect(30,18,3,2);
    ctx.fillStyle='#1040a0'; ctx.fillRect(30,12,3,2); ctx.fillRect(30,16,3,2);
    ctx.fillStyle='#c09010'; ctx.fillRect(0,12,3,12);
    ctx.fillStyle='#f0c040'; ctx.fillRect(1,12,1,12);
    for(let i=0;i<4;i++){ctx.fillStyle='#f0c040';ctx.fillRect(-1+i,22+i,3,2);ctx.fillStyle='#e03020';ctx.fillRect(i,22+i,1,1);}
    ctx.fillStyle='#c09010'; ctx.fillRect(10,38,6,4); ctx.fillRect(18,38,6,4);
    ctx.fillStyle='#e0b020'; ctx.fillRect(11,39,4,3); ctx.fillRect(19,39,4,3);
    ctx.fillStyle='#f0c040'; ctx.fillRect(10,38,6,1); ctx.fillRect(18,38,6,1);
    ctx.fillStyle='#8a6010'; ctx.fillRect(10,41,6,1); ctx.fillRect(18,41,6,1);
  }

  // ── SERPENT DU DÉSERT (20×12) ────────────────────────────
  function drawDesertSnake(ctx){
    ctx.fillStyle='#8a6010'; ctx.fillRect(0,5,3,3);
    ctx.fillStyle='#c89020'; ctx.fillRect(1,5,2,3);
    ctx.fillStyle='#c89020'; ctx.fillRect(3,4,3,4); ctx.fillRect(6,5,3,4); ctx.fillRect(9,4,3,4); ctx.fillRect(12,5,3,4);
    ctx.fillStyle='#e0a830'; ctx.fillRect(3,5,3,2); ctx.fillRect(6,6,3,2); ctx.fillRect(9,5,3,2); ctx.fillRect(12,6,3,2);
    ctx.fillStyle='#a07018'; ctx.fillRect(4,4,1,1); ctx.fillRect(7,5,1,1); ctx.fillRect(10,4,1,1); ctx.fillRect(13,5,1,1);
    ctx.fillStyle='#f0c040'; ctx.fillRect(4,6,1,1); ctx.fillRect(7,7,1,1); ctx.fillRect(10,6,1,1); ctx.fillRect(13,7,1,1);
    ctx.fillStyle='#d09010'; ctx.fillRect(15,3,5,6);
    ctx.fillStyle='#e0a020'; ctx.fillRect(15,4,4,4);
    ctx.fillStyle='#ff2020'; ctx.fillRect(17,4,2,2);
    ctx.fillStyle='#ff6060'; ctx.fillRect(18,4,1,1);
    ctx.fillStyle='#ff2020'; ctx.fillRect(19,6,1,1); ctx.fillRect(19,8,1,1);
    ctx.fillStyle='#ffffff'; ctx.fillRect(17,8,1,1); ctx.fillRect(19,8,1,1);
    ctx.fillStyle='#e8b020'; ctx.fillRect(14,2,6,2);
    ctx.fillStyle='#f0c040'; ctx.fillRect(15,2,4,1);
    ctx.fillStyle='#e03020'; ctx.fillRect(16,2,2,1);
    ctx.fillStyle='#f0e080'; ctx.fillRect(15,6,4,2);
  }

  // ── SCORPION DU DÉSERT (18×14) ───────────────────────────
  function drawDesertScorpion(ctx){
    ctx.fillStyle='#c07818'; ctx.fillRect(5,4,8,7);
    ctx.fillStyle='#d88820'; ctx.fillRect(6,5,6,5);
    ctx.fillStyle='#a06010'; ctx.fillRect(7,4,4,1); ctx.fillRect(6,6,6,1); ctx.fillRect(7,8,4,1);
    ctx.fillStyle='#f0a020'; ctx.fillRect(8,5,2,1); ctx.fillRect(8,7,2,1);
    ctx.fillStyle='#c07818'; ctx.fillRect(0,3,5,3);
    ctx.fillStyle='#d88820'; ctx.fillRect(1,3,3,2);
    ctx.fillStyle='#a06010'; ctx.fillRect(0,2,3,2);
    ctx.fillStyle='#e09020'; ctx.fillRect(1,2,2,1);
    ctx.fillStyle='#c07818'; ctx.fillRect(13,3,5,3);
    ctx.fillStyle='#d88820'; ctx.fillRect(14,3,3,2);
    ctx.fillStyle='#a06010'; ctx.fillRect(15,2,3,2);
    ctx.fillStyle='#e09020'; ctx.fillRect(15,2,2,1);
    ctx.fillStyle='#a06010';
    ctx.fillRect(3,5,2,1); ctx.fillRect(3,7,2,1); ctx.fillRect(2,9,2,1); ctx.fillRect(1,11,3,1);
    ctx.fillRect(13,5,2,1); ctx.fillRect(13,7,2,1); ctx.fillRect(14,9,2,1); ctx.fillRect(14,11,3,1);
    ctx.fillStyle='#c07818';
    ctx.fillRect(8,11,2,2); ctx.fillRect(9,10,2,2); ctx.fillRect(10,9,2,2); ctx.fillRect(12,8,2,2); ctx.fillRect(14,7,2,2);
    ctx.fillStyle='#d88820';
    ctx.fillRect(8,11,1,2); ctx.fillRect(9,10,1,2); ctx.fillRect(10,9,1,2);
    ctx.fillStyle='#8020c0'; ctx.fillRect(15,6,2,2);
    ctx.fillStyle='#c040ff'; ctx.fillRect(16,6,1,1);
    ctx.fillStyle='#ff2020'; ctx.fillRect(7,5,1,1); ctx.fillRect(10,5,1,1);
  }

  // ── BATEAU JOUEUR (40×28) ────────────────────────────────
  function drawPlayerBoat(ctx){
    // Coque
    ctx.fillStyle='#6a3a10'; ctx.fillRect(2,14,36,12);
    ctx.fillStyle='#8a5018'; ctx.fillRect(2,14,36,4);
    ctx.fillStyle='#4a2808'; for(let i=0;i<5;i++) ctx.fillRect(2+i*7,14,1,12);
    // Bastingage
    ctx.fillStyle='#5a3010'; ctx.fillRect(0,12,40,3);
    ctx.fillStyle='#7a4818'; ctx.fillRect(1,12,38,1);
    // Poupe
    ctx.fillStyle='#6a3a10'; ctx.fillRect(0,18,4,6); ctx.fillRect(36,18,4,6);
    ctx.fillStyle='#4a2808'; ctx.fillRect(0,22,4,2); ctx.fillRect(36,22,2,2);
    // Pont
    ctx.fillStyle='#c0a050'; ctx.fillRect(4,10,32,4);
    ctx.fillStyle='#a08840'; ctx.fillRect(4,10,32,1);
    // Mât
    ctx.fillStyle='#3a2008'; ctx.fillRect(18,0,4,26);
    ctx.fillStyle='#5a3818'; ctx.fillRect(19,0,2,26);
    // Grande voile
    ctx.fillStyle='#e8e0c8'; ctx.fillRect(5,2,14,16);
    ctx.fillStyle='#d8d0b8'; ctx.fillRect(5,2,2,16); ctx.fillRect(17,2,2,16);
    ctx.fillStyle='#c03020'; ctx.fillRect(10,4,4,12); ctx.fillRect(5,9,14,3);
    // Voile arrière
    ctx.fillStyle='#e0d8c0'; ctx.fillRect(22,4,12,12);
    ctx.fillStyle='#c03020'; ctx.fillRect(28,5,3,10); ctx.fillRect(22,10,12,3);
    // Vergue
    ctx.fillStyle='#3a2008'; ctx.fillRect(3,6,36,2);
    // Canons
    ctx.fillStyle='#505050'; ctx.fillRect(0,16,6,4); ctx.fillRect(34,16,6,4);
    ctx.fillStyle='#303030'; ctx.fillRect(0,16,2,4); ctx.fillRect(38,16,2,4);
    // Drapeau
    ctx.fillStyle='#e03020'; ctx.fillRect(22,0,10,6);
    ctx.fillStyle='#ffffff'; ctx.fillRect(22,0,5,3);
    // Vague
    ctx.fillStyle='#1a4080'; ctx.fillRect(0,24,40,4);
    ctx.fillStyle='rgba(64,128,200,0.5)'; ctx.fillRect(0,24,40,1);
  }

  // ── BATEAU PIRATE ENNEMI (44×32) ─────────────────────────
  function drawPirateShip(ctx){
    // Coque sombre et abîmée
    ctx.fillStyle='#2a1208'; ctx.fillRect(2,18,40,12);
    ctx.fillStyle='#3a1a0c'; ctx.fillRect(2,18,40,4);
    ctx.fillStyle='#1a0804'; for(let i=0;i<6;i++) ctx.fillRect(4+i*7,18,1,12);
    // Cicatrices
    ctx.fillStyle='#1a0804';
    ctx.fillRect(8,22,3,1); ctx.fillRect(20,24,4,1); ctx.fillRect(32,20,2,2);
    // Bastingage
    ctx.fillStyle='#3a1a08'; ctx.fillRect(0,16,44,3);
    ctx.fillStyle='#2a1004'; ctx.fillRect(0,18,44,1);
    // Poupe
    ctx.fillStyle='#2a1208'; ctx.fillRect(0,20,4,8); ctx.fillRect(40,20,4,8);
    // Pont
    ctx.fillStyle='#3a2a10'; ctx.fillRect(4,12,36,5);
    ctx.fillStyle='#2a1a08'; ctx.fillRect(4,12,36,1);
    // Mât (légèrement tordu)
    ctx.fillStyle='#1a0c04'; ctx.fillRect(19,0,5,28);
    ctx.fillStyle='#2a1808'; ctx.fillRect(20,0,2,28);
    // Grande voile noire déchirée
    ctx.fillStyle='#151010'; ctx.fillRect(4,2,16,18);
    ctx.fillStyle='#100808'; ctx.fillRect(4,2,2,18); ctx.fillRect(18,2,2,18);
    // Déchirures
    ctx.fillStyle='rgba(255,255,255,0.07)';
    ctx.fillRect(8,5,1,8); ctx.fillRect(14,10,1,6); ctx.fillRect(11,3,1,4);
    // Tête de mort sur voile
    ctx.fillStyle='#e0e0e0'; ctx.fillRect(9,6,6,5);
    ctx.fillStyle='#151010'; ctx.fillRect(10,7,2,2); ctx.fillRect(13,7,2,2);
    ctx.fillRect(9,10,1,1); ctx.fillRect(11,10,2,1); ctx.fillRect(14,10,1,1);
    // Os croisés
    ctx.fillStyle='#d0d0d0';
    ctx.fillRect(7,12,10,1); ctx.fillRect(9,11,1,3); ctx.fillRect(14,11,1,3);
    // Voile arrière rouge/noire
    ctx.fillStyle='#3a0808'; ctx.fillRect(24,4,14,14);
    ctx.fillStyle='#200404'; ctx.fillRect(24,4,2,14); ctx.fillRect(36,4,2,14);
    // Vergue
    ctx.fillStyle='#1a0c04'; ctx.fillRect(2,7,40,2);
    // Canons gauche + mèche
    ctx.fillStyle='#404040'; ctx.fillRect(0,18,8,5);
    ctx.fillStyle='#202020'; ctx.fillRect(0,20,2,2);
    ctx.fillStyle='#f08020'; ctx.fillRect(6,19,2,3);
    // Canons droit + mèche
    ctx.fillStyle='#404040'; ctx.fillRect(36,18,8,5);
    ctx.fillStyle='#202020'; ctx.fillRect(42,20,2,2);
    ctx.fillStyle='#f08020'; ctx.fillRect(36,19,2,3);
    // Drapeau Jolly Roger
    ctx.fillStyle='#101010'; ctx.fillRect(24,0,16,8);
    ctx.fillStyle='#e0e0e0'; ctx.fillRect(28,1,8,6);
    ctx.fillStyle='#101010';
    ctx.fillRect(30,2,2,2); ctx.fillRect(34,2,2,2);
    ctx.fillRect(28,5,2,1); ctx.fillRect(31,5,2,1); ctx.fillRect(34,5,2,1);
    // Vague
    ctx.fillStyle='#1a3060'; ctx.fillRect(0,28,44,4);
    ctx.fillStyle='rgba(40,80,160,0.5)'; ctx.fillRect(0,28,44,1);
  }

  // ── SIRÈNE DES ABYSSES (20×30) ───────────────────────────
  function drawSeaSiren(ctx){
    // Queue
    ctx.fillStyle='#0a5050'; ctx.fillRect(5,18,10,12);
    ctx.fillStyle='#1a8070'; ctx.fillRect(6,18,8,10);
    ctx.fillStyle='#20a080'; ctx.fillRect(7,19,6,8);
    // Nageoire caudale
    ctx.fillStyle='#0a5050'; ctx.fillRect(2,26,6,4); ctx.fillRect(12,26,6,4);
    ctx.fillStyle='#1a8070'; ctx.fillRect(0,28,5,2); ctx.fillRect(15,28,5,2);
    // Écailles
    ctx.fillStyle='#0a6060';
    for(let y=19;y<28;y+=3) for(let x=6;x<14;x+=2) ctx.fillRect(x,y,1,1);
    ctx.fillStyle='#40c0a0';
    for(let y=20;y<28;y+=3) for(let x=7;x<13;x+=2) ctx.fillRect(x,y,1,1);
    // Torse
    ctx.fillStyle='#c8a880'; ctx.fillRect(4,10,12,10);
    ctx.fillStyle='#d8b890'; ctx.fillRect(5,11,10,8);
    // Coquillages
    ctx.fillStyle='#e0c0a0'; ctx.fillRect(5,12,3,3); ctx.fillRect(12,12,3,3);
    ctx.fillStyle='#f0d0b0'; ctx.fillRect(6,13,1,1); ctx.fillRect(13,13,1,1);
    // Bras
    ctx.fillStyle='#c8a880'; ctx.fillRect(1,10,4,8); ctx.fillRect(15,10,4,8);
    ctx.fillStyle='#d8b890'; ctx.fillRect(2,11,2,6); ctx.fillRect(16,11,2,6);
    // Mains avec griffes
    ctx.fillStyle='#b89870'; ctx.fillRect(0,17,4,3); ctx.fillRect(16,17,4,3);
    ctx.fillStyle='#80c0a0';
    ctx.fillRect(0,16,1,2); ctx.fillRect(2,16,1,2); ctx.fillRect(4,16,1,2);
    ctx.fillRect(16,16,1,2); ctx.fillRect(18,16,1,2); ctx.fillRect(20,16,1,2);
    // Tête
    ctx.fillStyle='#c8a880'; ctx.fillRect(4,2,12,10);
    ctx.fillStyle='#d8b890'; ctx.fillRect(5,3,10,8);
    // Yeux lumineux bleu-vert
    ctx.fillStyle='#00e0d0'; ctx.fillRect(6,5,3,3); ctx.fillRect(11,5,3,3);
    ctx.fillStyle='#00ffee'; ctx.fillRect(7,6,1,1); ctx.fillRect(12,6,1,1);
    ctx.fillStyle='#004040'; ctx.fillRect(6,5,3,1); ctx.fillRect(11,5,3,1);
    // Nez/bouche/crocs
    ctx.fillStyle='#a08060'; ctx.fillRect(9,8,2,1);
    ctx.fillStyle='#c04040'; ctx.fillRect(7,9,6,2);
    ctx.fillStyle='#e06060'; ctx.fillRect(8,9,4,1);
    ctx.fillStyle='#f0f0e0'; ctx.fillRect(8,10,1,2); ctx.fillRect(10,10,1,2); ctx.fillRect(12,10,1,2);
    // Cheveux longs vert-bleu
    ctx.fillStyle='#0a6050'; ctx.fillRect(4,0,12,4);
    ctx.fillStyle='#1a8060'; ctx.fillRect(5,1,10,3);
    ctx.fillStyle='#0a6050';
    ctx.fillRect(2,2,3,10); ctx.fillRect(15,2,3,10);
    ctx.fillRect(1,4,2,8);  ctx.fillRect(17,4,2,8);
    // Perles
    ctx.fillStyle='#f0e0c0';
    ctx.fillRect(3,5,2,2); ctx.fillRect(15,5,2,2);
    ctx.fillRect(2,9,2,2); ctx.fillRect(16,9,2,2);
  }

  // ── KRAKEN (64×60) ───────────────────────────────────────
  function drawKraken(ctx){
    // Tentacules arrière
    const tBack=[[5,48],[12,52],[24,54],[36,54],[48,52],[56,48],[60,44],[2,44]];
    tBack.forEach(([tx,ty],i)=>{
      ctx.fillStyle=i%2===0?'#301060':'#401080';
      ctx.fillRect(tx,ty,6,8);
      ctx.fillStyle='#6020c0'; ctx.fillRect(tx+1,ty+1,4,6);
      ctx.fillStyle='#a040e0'; ctx.fillRect(tx+1,ty+3,2,2); ctx.fillRect(tx+3,ty+5,2,2);
    });
    // Corps principal
    ctx.fillStyle='#2a1060'; ctx.fillRect(8,8,48,40);
    ctx.fillStyle='#3a1880'; ctx.fillRect(10,10,44,36);
    ctx.fillStyle='#4020a0'; ctx.fillRect(12,12,40,32);
    ctx.fillStyle='#5030b0'; ctx.fillRect(14,14,36,28);
    // Texture corps
    ctx.fillStyle='#301060';
    for(let y=16;y<40;y+=6) for(let x=16;x<48;x+=8) ctx.fillRect(x,y,4,3);
    ctx.fillStyle='#6040c0';
    for(let y=18;y<40;y+=6) for(let x=18;x<48;x+=8) ctx.fillRect(x,y,2,1);
    // Manteau/tête
    ctx.fillStyle='#1a0840'; ctx.fillRect(16,0,32,16);
    ctx.fillStyle='#2a1060'; ctx.fillRect(18,2,28,14);
    ctx.fillStyle='#3a1880'; ctx.fillRect(20,4,24,12);
    ctx.fillStyle='#1a0840';
    ctx.fillRect(24,0,4,3); ctx.fillRect(36,0,4,3);
    ctx.fillRect(20,0,6,2); ctx.fillRect(38,0,6,2);
    // Œil gauche
    ctx.fillStyle='#ff6000'; ctx.fillRect(14,18,14,10);
    ctx.fillStyle='#ff8020'; ctx.fillRect(15,19,12,8);
    ctx.fillStyle='#1a0040'; ctx.fillRect(17,20,8,6);
    ctx.fillStyle='#ff4000'; ctx.fillRect(18,21,6,4);
    ctx.fillStyle='#ff6000'; ctx.fillRect(19,22,4,2);
    ctx.fillStyle='#ffffff'; ctx.fillRect(18,20,2,2);
    ctx.fillStyle='#0a0020';
    ctx.fillRect(14,18,14,1); ctx.fillRect(14,27,14,1);
    ctx.fillRect(14,18,1,10); ctx.fillRect(27,18,1,10);
    // Œil droit
    ctx.fillStyle='#ff6000'; ctx.fillRect(36,18,14,10);
    ctx.fillStyle='#ff8020'; ctx.fillRect(37,19,12,8);
    ctx.fillStyle='#1a0040'; ctx.fillRect(39,20,8,6);
    ctx.fillStyle='#ff4000'; ctx.fillRect(40,21,6,4);
    ctx.fillStyle='#ff6000'; ctx.fillRect(41,22,4,2);
    ctx.fillStyle='#ffffff'; ctx.fillRect(40,20,2,2);
    ctx.fillStyle='#0a0020';
    ctx.fillRect(36,18,14,1); ctx.fillRect(36,27,14,1);
    ctx.fillRect(36,18,1,10); ctx.fillRect(49,18,1,10);
    // Bouche/bec
    ctx.fillStyle='#0a0020'; ctx.fillRect(22,32,20,10);
    ctx.fillStyle='#1a0040'; ctx.fillRect(24,34,16,6);
    ctx.fillStyle='#d0c040'; ctx.fillRect(22,32,8,4); ctx.fillRect(34,32,8,4);
    ctx.fillStyle='#f0e050'; ctx.fillRect(23,32,6,2); ctx.fillRect(35,32,6,2);
    ctx.fillStyle='#f0f0e0';
    for(let i=0;i<5;i++) ctx.fillRect(24+i*3,34,2,3);
    for(let i=0;i<5;i++) ctx.fillRect(24+i*3,38,2,2);
    // Tentacules avant
    const tFront=[{x:4,y:28,len:20},{x:0,y:32,len:22},{x:54,y:28,len:20},{x:58,y:32,len:22}];
    tFront.forEach((t,i)=>{
      ctx.fillStyle='#301060';
      ctx.fillRect(t.x,t.y,8,t.len);
      ctx.fillStyle='#4020a0'; ctx.fillRect(t.x+1,t.y+1,6,t.len-2);
      ctx.fillStyle='#8030d0';
      for(let j=0;j<4;j++) ctx.fillRect(t.x+2,t.y+4+j*5,3,3);
    });
  }

  // ── ARMES ────────────────────────────────────────────────
  function drawSword(ctx){
    ctx.fillStyle='#d8e8f8'; ctx.fillRect(3,0,4,18);
    ctx.fillStyle='#f0f8ff'; ctx.fillRect(4,0,2,18);
    ctx.fillStyle='#a0b8d0'; ctx.fillRect(3,0,1,18);
    ctx.fillStyle='#c09020'; ctx.fillRect(0,17,10,3);
    ctx.fillStyle='#f0c040'; ctx.fillRect(1,18,8,1);
    ctx.fillStyle='#5a2a00'; ctx.fillRect(3,20,4,8);
    ctx.fillStyle='#8a4a10'; ctx.fillRect(3,21,4,1); ctx.fillRect(3,23,4,1); ctx.fillRect(3,25,4,1);
    ctx.fillStyle='#f0c040'; ctx.fillRect(2,28,6,3);
    ctx.fillStyle='#c09020'; ctx.fillRect(3,29,4,1);
  }

  function drawFrostSword(ctx){
    ctx.fillStyle='#80c0f0'; ctx.fillRect(3,0,4,18);
    ctx.fillStyle='#c0e8ff'; ctx.fillRect(4,0,2,18);
    ctx.fillStyle='#4090c0'; ctx.fillRect(3,0,1,18);
    ctx.fillStyle='#ffffff'; ctx.fillRect(3,4,1,2); ctx.fillRect(6,8,1,2); ctx.fillRect(4,13,1,2);
    ctx.fillStyle='#5090b0'; ctx.fillRect(0,17,10,3);
    ctx.fillStyle='#80c0e0'; ctx.fillRect(1,18,8,1);
    ctx.fillStyle='#c0f0ff'; ctx.fillRect(2,17,1,3); ctx.fillRect(7,17,1,3);
    ctx.fillStyle='#2a3a5a'; ctx.fillRect(3,20,4,8);
    ctx.fillStyle='#4060a0'; ctx.fillRect(3,22,4,1); ctx.fillRect(3,24,4,1);
    ctx.fillStyle='#80c0f0'; ctx.fillRect(2,28,6,3);
    ctx.fillStyle='#ffffff'; ctx.fillRect(4,29,2,1);
  }

  function drawKhopesh(ctx){
    ctx.fillStyle='#d4a020'; ctx.fillRect(3,0,4,8);
    ctx.fillStyle='#e8b830'; ctx.fillRect(4,0,2,8);
    ctx.fillStyle='#d4a020'; ctx.fillRect(1,6,6,4); ctx.fillRect(0,8,5,4); ctx.fillRect(1,10,6,4);
    ctx.fillStyle='#e8b830'; ctx.fillRect(2,7,4,2); ctx.fillRect(1,9,4,2); ctx.fillRect(2,11,4,2);
    ctx.fillStyle='#f0d050'; ctx.fillRect(4,1,1,7); ctx.fillRect(5,7,1,3); ctx.fillRect(4,9,1,3);
    ctx.fillStyle='#f0c040'; ctx.fillRect(2,12,3,2);
    ctx.fillStyle='#e0a020'; ctx.fillRect(2,13,1,1);
    ctx.fillStyle='#c09010'; ctx.fillRect(0,14,10,3);
    ctx.fillStyle='#f0c040'; ctx.fillRect(1,15,8,1);
    ctx.fillStyle='#1040a0'; ctx.fillRect(3,14,4,1);
    ctx.fillStyle='#8a5010'; ctx.fillRect(3,17,4,8);
    ctx.fillStyle='#1040a0'; ctx.fillRect(3,18,4,2); ctx.fillRect(3,21,4,2);
    ctx.fillStyle='#f0c040'; ctx.fillRect(3,20,4,1);
    ctx.fillStyle='#f0c040'; ctx.fillRect(2,25,6,4);
    ctx.fillStyle='#e03020'; ctx.fillRect(4,26,2,2);
  }

  function drawDesertAxe(ctx){
    ctx.fillStyle='#7a4a10'; ctx.fillRect(6,10,4,22);
    ctx.fillStyle='#9a6a20'; ctx.fillRect(7,10,2,22);
    ctx.fillStyle='#f0c040'; ctx.fillRect(6,14,4,2); ctx.fillRect(6,22,4,2);
    ctx.fillStyle='#d04010'; ctx.fillRect(0,2,14,14);
    ctx.fillStyle='#e06020'; ctx.fillRect(2,4,10,10);
    ctx.fillStyle='#f08040'; ctx.fillRect(0,2,2,14);
    ctx.fillStyle='#f0c040'; ctx.fillRect(4,5,1,6); ctx.fillRect(7,5,1,6); ctx.fillRect(4,8,4,1);
    ctx.fillStyle='#1040a0'; ctx.fillRect(5,6,4,3);
    ctx.fillStyle='#ffffff'; ctx.fillRect(6,7,2,2);
    ctx.fillStyle='#000000'; ctx.fillRect(7,7,1,2);
    ctx.fillStyle='#f0c040'; ctx.fillRect(5,9,4,1);
    ctx.fillStyle='#b03010'; ctx.fillRect(12,4,4,10);
    ctx.fillStyle='#f0c040'; ctx.fillRect(5,10,6,3);
  }

  function drawPharaohStaff(ctx){
    ctx.fillStyle='#9a7010'; ctx.fillRect(3,8,4,24);
    ctx.fillStyle='#c09010'; ctx.fillRect(4,8,2,24);
    ctx.fillStyle='#f0c040'; ctx.fillRect(3,14,4,2); ctx.fillRect(3,22,4,2);
    ctx.fillStyle='#e0b010'; ctx.fillRect(1,4,8,8);
    ctx.fillStyle='#f0c040'; ctx.fillRect(2,5,6,6);
    ctx.fillStyle='#c09010'; ctx.fillRect(4,4,2,8); ctx.fillRect(1,7,8,2);
    const g=ctx.createRadialGradient(5,5,1,5,5,3);
    g.addColorStop(0,'#ffffff'); g.addColorStop(0.5,'#f0c030'); g.addColorStop(1,'#c09010');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(5,5,3,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#2060e0'; ctx.fillRect(4,4,2,2);
    ctx.fillStyle='#4080ff'; ctx.fillRect(4,4,1,1);
  }

  function drawAxe(ctx){
    ctx.fillStyle='#6a3a10'; ctx.fillRect(6,10,4,22);
    ctx.fillStyle='#8a5a20'; ctx.fillRect(7,10,2,22);
    ctx.fillStyle='#4060c0'; ctx.fillRect(0,2,14,14);
    ctx.fillStyle='#5070d0'; ctx.fillRect(2,4,10,10);
    ctx.fillStyle='#a0c0f0'; ctx.fillRect(0,2,2,14);
    ctx.fillStyle='#f0c040'; ctx.fillRect(4,5,1,6); ctx.fillRect(7,5,1,6); ctx.fillRect(4,8,4,1); ctx.fillRect(10,6,1,4);
    ctx.fillStyle='#80c0ff'; ctx.fillRect(5,6,3,3);
    ctx.fillStyle='#f0c040'; ctx.fillRect(6,7,1,1);
    ctx.fillStyle='#3050a0'; ctx.fillRect(12,4,4,10);
    ctx.fillStyle='#f0c040'; ctx.fillRect(5,10,6,3);
  }

  function drawStaff(ctx){
    ctx.fillStyle='#5a3a10'; ctx.fillRect(3,8,4,24);
    ctx.fillStyle='#7a5a20'; ctx.fillRect(4,8,2,24);
    ctx.fillStyle='#3a2000'; ctx.fillRect(3,14,4,2); ctx.fillRect(3,22,4,2);
    ctx.fillStyle='#c09020'; ctx.fillRect(1,4,8,5); ctx.fillRect(2,3,6,2);
    const g=ctx.createRadialGradient(5,3,1,5,3,5);
    g.addColorStop(0,'#ffffff'); g.addColorStop(0.3,'#c080ff'); g.addColorStop(0.7,'#6040c0'); g.addColorStop(1,'#201060');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(5,3,5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#e0c0ff'; ctx.fillRect(1,1,1,1); ctx.fillRect(9,2,1,1); ctx.fillRect(5,0,1,1);
  }

  function drawIceStaff(ctx){
    ctx.fillStyle='#2a4060'; ctx.fillRect(3,8,4,24);
    ctx.fillStyle='#4060a0'; ctx.fillRect(4,8,2,24);
    ctx.fillStyle='#80c0e0'; ctx.fillRect(3,14,4,2); ctx.fillRect(3,22,4,2);
    ctx.fillStyle='#5090b0'; ctx.fillRect(1,4,8,5); ctx.fillRect(2,3,6,2);
    const g=ctx.createRadialGradient(5,3,1,5,3,5);
    g.addColorStop(0,'#ffffff'); g.addColorStop(0.3,'#80d0ff'); g.addColorStop(0.7,'#2080c0'); g.addColorStop(1,'#0a2040');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(5,3,5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#c0f0ff'; ctx.fillRect(0,0,1,2); ctx.fillRect(9,1,1,2); ctx.fillRect(4,0,2,1);
  }

  function drawBow(ctx){
    ctx.strokeStyle='#7a5020'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(7,1); ctx.quadraticCurveTo(1,16,7,30); ctx.stroke();
    ctx.strokeStyle='#9a7040'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(7,3); ctx.quadraticCurveTo(3,16,7,28); ctx.stroke();
    ctx.strokeStyle='#e0d0a0'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(7,1); ctx.lineTo(5,16); ctx.lineTo(7,30); ctx.stroke();
    ctx.fillStyle='#c09020'; ctx.fillRect(5,0,4,2); ctx.fillRect(5,29,4,2);
    ctx.strokeStyle='#c0a060'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(5,16); ctx.lineTo(12,10); ctx.stroke();
    ctx.fillStyle='#909090'; ctx.fillRect(11,8,2,3);
    ctx.fillStyle='#e03030'; ctx.fillRect(4,17,2,2); ctx.fillRect(3,16,2,2);
  }

  // ── TILES ────────────────────────────────────────────────
  function makeTile(type){
    const cv=document.createElement('canvas'); cv.width=16; cv.height=16;
    const ctx=cv.getContext('2d');
    switch(type){
      case 'grass':
        ctx.fillStyle='#2d6e2d'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#388838'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        ctx.fillStyle='#4ab84a'; ctx.fillRect(2,3,1,3); ctx.fillRect(5,1,1,2); ctx.fillRect(10,5,1,3); ctx.fillRect(13,2,1,2); ctx.fillRect(7,10,1,3); ctx.fillRect(14,12,1,2);
        ctx.fillStyle='#f0e040'; ctx.fillRect(4,11,1,1);
        ctx.fillStyle='#ff8080'; ctx.fillRect(11,8,1,1);
        break;
      case 'stone':
        ctx.fillStyle='#585858'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#484848'; ctx.fillRect(0,0,1,16); ctx.fillRect(0,0,16,1); ctx.fillRect(8,0,1,7); ctx.fillRect(0,8,7,1); ctx.fillRect(9,9,7,1);
        ctx.fillStyle='#686868'; ctx.fillRect(2,2,5,5); ctx.fillRect(10,10,5,5);
        ctx.fillStyle='#707070'; ctx.fillRect(3,3,2,2); ctx.fillRect(11,11,2,2);
        break;
      case 'water':
        ctx.fillStyle='#1a4080'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#2050a0'; ctx.fillRect(0,3,16,3); ctx.fillRect(0,10,16,3);
        ctx.fillStyle='#4080c0'; ctx.fillRect(1,4,4,1); ctx.fillRect(9,11,4,1);
        ctx.fillStyle='#80c0e0'; ctx.fillRect(2,4,2,1); ctx.fillRect(10,11,2,1);
        ctx.fillStyle='#a0d0f0'; ctx.fillRect(0,3,2,1); ctx.fillRect(14,10,2,1);
        break;
      case 'sand':
        ctx.fillStyle='#c8a840'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#d8b850'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        ctx.fillStyle='#b89030'; ctx.fillRect(3,3,1,1); ctx.fillRect(10,7,1,1); ctx.fillRect(6,13,1,1); ctx.fillRect(13,2,1,1);
        ctx.fillStyle='#e0c060'; ctx.fillRect(1,9,1,1); ctx.fillRect(12,5,1,1);
        break;
      case 'dungeon':
        ctx.fillStyle='#181010'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#201818'; ctx.fillRect(0,0,7,7); ctx.fillRect(9,9,7,7);
        ctx.fillStyle='#282020'; ctx.fillRect(1,1,5,5); ctx.fillRect(10,10,5,5);
        ctx.fillStyle='rgba(240,192,64,0.1)'; ctx.fillRect(7,0,2,16); ctx.fillRect(0,7,16,2);
        ctx.fillStyle='#102008'; ctx.fillRect(0,6,2,2); ctx.fillRect(14,8,2,2);
        break;
      case 'path':
        ctx.fillStyle='#a08850'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#b09860'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        ctx.fillStyle='#888060'; ctx.fillRect(2,4,2,1); ctx.fillRect(9,2,2,1); ctx.fillRect(5,12,2,1); ctx.fillRect(12,10,2,1);
        ctx.fillStyle='#907840'; ctx.fillRect(0,7,16,2);
        break;
      case 'wall':
        ctx.fillStyle='#2a2a2a'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#383838'; ctx.fillRect(1,1,13,6); ctx.fillRect(3,9,12,6);
        ctx.fillStyle='#1a1a1a'; ctx.fillRect(0,7,16,2); ctx.fillRect(14,1,2,6); ctx.fillRect(2,9,2,6);
        ctx.fillStyle='#444444'; ctx.fillRect(3,2,4,4); ctx.fillRect(5,10,5,4);
        break;
      case 'lava':
        ctx.fillStyle='#500808'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#281010'; ctx.fillRect(0,0,5,5); ctx.fillRect(11,11,5,5); ctx.fillRect(6,3,4,3);
        ctx.fillStyle='#c03010'; ctx.fillRect(2,5,5,5); ctx.fillRect(9,2,5,7); ctx.fillRect(3,12,8,3);
        ctx.fillStyle='#f06020'; ctx.fillRect(3,6,3,3); ctx.fillRect(10,3,3,4); ctx.fillRect(5,13,5,1);
        ctx.fillStyle='#f0c040'; ctx.fillRect(4,7,1,1); ctx.fillRect(11,4,1,1);
        break;
      case 'snow':
        ctx.fillStyle='#dce8f0'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#c8d8e8'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        ctx.fillStyle='#eef4f8'; ctx.fillRect(2,3,2,1); ctx.fillRect(9,1,2,1); ctx.fillRect(5,11,2,1); ctx.fillRect(13,8,2,1);
        ctx.fillStyle='#ffffff'; ctx.fillRect(3,3,1,1); ctx.fillRect(10,1,1,1);
        break;
      case 'snow_stone':
        ctx.fillStyle='#707880'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#dce8f0'; ctx.fillRect(0,0,16,5);
        ctx.fillStyle='#eef4f8'; ctx.fillRect(2,1,3,2); ctx.fillRect(9,0,4,3);
        ctx.fillStyle='#585858'; ctx.fillRect(0,5,16,1); ctx.fillRect(8,6,1,10); ctx.fillRect(0,11,8,1);
        break;
      case 'snow_path':
        ctx.fillStyle='#b8c8d8'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#c8d8e8'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        ctx.fillStyle='#a0b0c0'; ctx.fillRect(3,5,2,1); ctx.fillRect(10,3,2,1); ctx.fillRect(7,12,2,1);
        ctx.fillStyle='#9090a8'; ctx.fillRect(0,7,16,2);
        break;
      case 'ice':
        ctx.fillStyle='#a0c8e8'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#b8d8f0'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        ctx.fillStyle='#d0ecff'; ctx.fillRect(2,2,4,4); ctx.fillRect(10,10,4,4);
        ctx.fillStyle='#ffffff'; ctx.fillRect(3,3,1,1); ctx.fillRect(11,11,1,1);
        ctx.fillStyle='#80b0d0'; ctx.fillRect(0,7,16,1); ctx.fillRect(7,0,1,16);
        break;
      case 'deep_ice':
        ctx.fillStyle='#304860'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#406080'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        ctx.fillStyle='#5080a0'; ctx.fillRect(2,2,3,3); ctx.fillRect(10,10,3,3);
        ctx.fillStyle='rgba(128,176,208,0.12)'; ctx.fillRect(0,7,16,2); ctx.fillRect(7,0,2,16);
        break;
      case 'frozen_lake':
        ctx.fillStyle='#6090b8'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#7aaad0'; ctx.fillRect(0,3,16,3); ctx.fillRect(0,10,16,3);
        ctx.fillStyle='#90c0e0'; ctx.fillRect(2,4,4,1); ctx.fillRect(9,11,4,1);
        ctx.fillStyle='#ffffff'; ctx.fillRect(1,4,2,1); ctx.fillRect(12,11,2,1);
        ctx.fillStyle='rgba(192,224,248,0.38)'; ctx.fillRect(0,7,16,1); ctx.fillRect(5,0,1,16);
        break;
      case 'ice_wall':
        ctx.fillStyle='#2a3a4a'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#3a5060'; ctx.fillRect(1,1,13,6); ctx.fillRect(3,9,12,6);
        ctx.fillStyle='#1a2830'; ctx.fillRect(0,7,16,2); ctx.fillRect(14,1,2,6); ctx.fillRect(2,9,2,6);
        ctx.fillStyle='#5090b0'; ctx.fillRect(3,2,4,4); ctx.fillRect(5,10,5,4);
        ctx.fillStyle='#80c0e0'; ctx.fillRect(4,3,1,1); ctx.fillRect(6,11,1,1);
        break;
      case 'sandstone':
        ctx.fillStyle='#c8a040'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#d8b050'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        ctx.fillStyle='#b09030';
        ctx.fillRect(0,0,1,16); ctx.fillRect(0,0,16,1);
        ctx.fillRect(8,0,1,7);  ctx.fillRect(0,8,7,1); ctx.fillRect(9,9,7,1);
        ctx.fillStyle='#e0c060'; ctx.fillRect(2,2,5,5); ctx.fillRect(10,10,5,5);
        ctx.fillStyle='#906820'; ctx.fillRect(4,4,1,2); ctx.fillRect(3,5,3,1);
        break;
      case 'sand_path':
        ctx.fillStyle='#b09038'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#c0a048'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        ctx.fillStyle='#987828'; ctx.fillRect(2,4,3,1); ctx.fillRect(9,2,3,1); ctx.fillRect(5,12,3,1);
        ctx.fillStyle='#a08030'; ctx.fillRect(0,7,16,2);
        ctx.fillStyle='#906820'; ctx.fillRect(4,2,2,2); ctx.fillRect(10,9,2,2);
        break;
      case 'sandstone_wall':
        ctx.fillStyle='#a88030'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#b89040'; ctx.fillRect(1,1,13,6); ctx.fillRect(3,9,12,6);
        ctx.fillStyle='#987020'; ctx.fillRect(0,7,16,2); ctx.fillRect(14,1,2,6); ctx.fillRect(2,9,2,6);
        ctx.fillStyle='#c8a050'; ctx.fillRect(3,2,4,4); ctx.fillRect(5,10,5,4);
        ctx.fillStyle='#806010'; ctx.fillRect(5,3,2,2); ctx.fillRect(7,11,3,2);
        break;
      case 'dune':
        ctx.fillStyle='#d4ac40'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#e8c050'; ctx.fillRect(2,2,12,12);
        ctx.fillStyle='#c09830'; ctx.fillRect(0,8,16,8); ctx.fillRect(0,0,16,2);
        ctx.fillStyle='#f0d060'; ctx.fillRect(0,6,16,3);
        ctx.fillStyle='#e8c858'; ctx.fillRect(1,7,14,1);
        ctx.fillStyle='#ffffff'; ctx.fillRect(3,7,2,1); ctx.fillRect(10,7,2,1);
        break;
      case 'oasis':
        ctx.fillStyle='#1a6040'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#2a8050'; ctx.fillRect(2,2,12,12);
        ctx.fillStyle='#1878d0'; ctx.fillRect(4,4,8,8);
        ctx.fillStyle='#40a0f0'; ctx.fillRect(5,5,6,6);
        ctx.fillStyle='#60c0ff'; ctx.fillRect(6,6,2,2); ctx.fillRect(9,8,2,1);
        ctx.fillStyle='#604010'; ctx.fillRect(7,0,2,5);
        ctx.fillStyle='#208030'; ctx.fillRect(4,0,3,2); ctx.fillRect(9,0,3,2); ctx.fillRect(5,2,6,2);
        break;
      case 'pit':
        ctx.fillStyle='#181008'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#281810'; ctx.fillRect(2,2,12,12);
        ctx.fillStyle='#100800'; ctx.fillRect(4,4,8,8);
        ctx.fillStyle='#c8a040'; ctx.fillRect(0,0,16,2); ctx.fillRect(0,14,16,2); ctx.fillRect(0,0,2,16); ctx.fillRect(14,0,2,16);
        ctx.fillStyle='#806020'; ctx.fillRect(2,2,2,2); ctx.fillRect(12,2,2,2); ctx.fillRect(2,12,2,2); ctx.fillRect(12,12,2,2);
        break;
      case 'burning_sand':
        ctx.fillStyle='#601008'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#301008'; ctx.fillRect(0,0,5,5); ctx.fillRect(11,11,5,5); ctx.fillRect(6,3,4,3);
        ctx.fillStyle='#c05008'; ctx.fillRect(2,5,5,5); ctx.fillRect(9,2,5,7); ctx.fillRect(3,12,8,3);
        ctx.fillStyle='#e08010'; ctx.fillRect(3,6,3,3); ctx.fillRect(10,3,3,4); ctx.fillRect(5,13,5,1);
        ctx.fillStyle='#f0c040'; ctx.fillRect(4,7,1,1); ctx.fillRect(11,4,1,1);
        ctx.fillStyle='#f8d060'; ctx.fillRect(1,1,1,1); ctx.fillRect(13,6,1,1); ctx.fillRect(7,14,1,1);
        break;

      // ── TILES MER DES PÉRIPLES ────────────────────────────
      case 'deep_ocean':
        // Océan profond sombre avec reflets
        ctx.fillStyle='#041018'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#061828'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        // Vagues subtiles
        ctx.fillStyle='#0a2840'; ctx.fillRect(0,4,16,2); ctx.fillRect(0,11,16,2);
        ctx.fillStyle='#0d3050'; ctx.fillRect(2,5,4,1); ctx.fillRect(10,12,4,1);
        // Reflets lumineux
        ctx.fillStyle='rgba(64,128,192,0.25)'; ctx.fillRect(1,4,3,1); ctx.fillRect(9,11,3,1);
        ctx.fillStyle='rgba(80,160,240,0.12)'; ctx.fillRect(0,3,16,1); ctx.fillRect(0,10,16,1);
        // Bulles
        ctx.fillStyle='rgba(100,180,255,0.18)'; ctx.fillRect(5,1,1,1); ctx.fillRect(12,7,1,1); ctx.fillRect(3,14,1,1);
        break;

      case 'ocean_rock':
        // Rocher dans l'océan
        ctx.fillStyle='#041018'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#3a3530'; ctx.fillRect(2,3,12,10);
        ctx.fillStyle='#4a4540'; ctx.fillRect(3,4,10,8);
        ctx.fillStyle='#5a5550'; ctx.fillRect(4,5,8,6);
        // Mousse/algues
        ctx.fillStyle='#204a20'; ctx.fillRect(3,3,3,2); ctx.fillRect(10,3,3,2);
        ctx.fillStyle='#306030'; ctx.fillRect(4,3,2,1); ctx.fillRect(11,3,2,1);
        // Vague autour du rocher
        ctx.fillStyle='rgba(64,128,200,0.4)'; ctx.fillRect(0,10,16,3);
        ctx.fillStyle='rgba(100,160,240,0.2)'; ctx.fillRect(1,10,14,1);
        break;

      case 'sea_dock':
        // Quai/dock maritime
        ctx.fillStyle='#5a3a18'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#6a4a28'; ctx.fillRect(0,0,16,12);
        // Planches horizontales
        ctx.fillStyle='#4a2a08';
        for(let y=0;y<12;y+=4) ctx.fillRect(0,y,16,1);
        // Planches verticales
        ctx.fillStyle='#7a5a38';
        for(let x=0;x<16;x+=5) ctx.fillRect(x,0,2,12);
        // Eau sous le quai
        ctx.fillStyle='#041828'; ctx.fillRect(0,12,16,4);
        ctx.fillStyle='#062040'; ctx.fillRect(0,13,16,2);
        // Reflet
        ctx.fillStyle='rgba(64,128,200,0.3)'; ctx.fillRect(0,12,16,1);
        break;

      // ── TILES DE FUSHIA (Grèce antique) ──────────────────
      case 'marble':
        // Marbre blanc avec veines
        ctx.fillStyle='#e8e4de'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#f0ece8'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        // Veines de marbre
        ctx.fillStyle='#d0ccc6';
        ctx.fillRect(3,2,1,6); ctx.fillRect(10,5,1,8);
        ctx.fillRect(6,10,8,1); ctx.fillRect(0,13,6,1);
        ctx.fillStyle='#c8c4be';
        ctx.fillRect(4,1,1,4); ctx.fillRect(11,4,1,5);
        // Légère texture
        ctx.fillStyle='rgba(200,196,190,0.3)';
        ctx.fillRect(0,0,8,1); ctx.fillRect(8,8,8,1);
        break;

      case 'marble_path':
        // Chemin de marbre poli
        ctx.fillStyle='#d8d4ce'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#e0dcd8'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        // Joints entre les dalles
        ctx.fillStyle='#b8b4ae';
        ctx.fillRect(0,7,16,2); ctx.fillRect(7,0,2,16);
        // Reflets polis
        ctx.fillStyle='rgba(255,255,255,0.3)';
        ctx.fillRect(1,1,4,3); ctx.fillRect(9,9,4,3);
        break;

      case 'temple_wall':
        // Mur de temple grec
        ctx.fillStyle='#d0c8bc'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#dcd4c8'; ctx.fillRect(1,1,13,6); ctx.fillRect(3,9,12,6);
        // Joints
        ctx.fillStyle='#b8b0a4'; ctx.fillRect(0,7,16,2); ctx.fillRect(14,1,2,6); ctx.fillRect(2,9,2,6);
        // Pierres
        ctx.fillStyle='#e8e0d4'; ctx.fillRect(3,2,4,4); ctx.fillRect(5,10,5,4);
        // Cannelure décorative
        ctx.fillStyle='#a8a09a';
        ctx.fillRect(1,1,1,6); ctx.fillRect(5,1,1,6); ctx.fillRect(9,1,1,6); ctx.fillRect(13,1,1,6);
        break;

      case 'fountain':
        // Fontaine / vasque
        ctx.fillStyle='#e8e4de'; ctx.fillRect(0,0,16,16);
        // Bassin
        ctx.fillStyle='#1878d0'; ctx.fillRect(3,4,10,8);
        ctx.fillStyle='#2090e0'; ctx.fillRect(4,5,8,6);
        ctx.fillStyle='#40b0f8'; ctx.fillRect(5,6,6,4);
        // Eau animée
        ctx.fillStyle='rgba(80,160,255,0.5)'; ctx.fillRect(5,6,2,2); ctx.fillRect(10,8,2,1);
        // Rebord
        ctx.fillStyle='#d0c8bc'; ctx.fillRect(2,3,12,2); ctx.fillRect(2,11,12,2); ctx.fillRect(2,3,2,10); ctx.fillRect(12,3,2,10);
        ctx.fillStyle='#e8e0d4'; ctx.fillRect(3,3,10,1); ctx.fillRect(3,12,10,1);
        // Jet d'eau central
        ctx.fillStyle='rgba(100,180,255,0.6)'; ctx.fillRect(7,2,2,5);
        ctx.fillStyle='rgba(160,220,255,0.4)'; ctx.fillRect(6,1,4,3);
        break;

      case 'agora':
        // Place publique grecque (sol dalles)
        ctx.fillStyle='#c8c0b4'; ctx.fillRect(0,0,16,16);
        ctx.fillStyle='#d4ccc0'; ctx.fillRect(0,0,8,8); ctx.fillRect(8,8,8,8);
        // Joints de dalles
        ctx.fillStyle='#a8a09a'; ctx.fillRect(0,8,16,1); ctx.fillRect(8,0,1,16);
        ctx.fillStyle='#b4aca8'; ctx.fillRect(4,0,1,8); ctx.fillRect(12,8,1,8); ctx.fillRect(0,4,8,1); ctx.fillRect(8,12,8,1);
        // Petits détails
        ctx.fillStyle='rgba(200,196,190,0.4)'; ctx.fillRect(1,1,3,3); ctx.fillRect(9,9,3,3);
        break;

      default:
        ctx.fillStyle='#2d2d2d'; ctx.fillRect(0,0,16,16);
    }
    return cv;
  }

  // ── Construction de tous les sprites ─────────────────────
  const sprites = {
    player:          makeSprite(16,20, drawPlayer),
    skeleton:        makeSprite(14,18, drawSkeleton),
    orc:             makeSprite(18,20, drawOrc),
    npc:             makeSprite(14,20, drawNpc),
    boss:            makeSprite(32,36, drawBoss),
    frost_boss:      makeSprite(32,38, drawFrostBoss),
    pharaoh_boss:    makeSprite(34,42, drawPharaohBoss),
    desert_snake:    makeSprite(20,12, drawDesertSnake),
    desert_scorpion: makeSprite(18,14, drawDesertScorpion),
    // ── Nouveaux sprites mer ──
    player_boat:     makeSprite(40,28, drawPlayerBoat),
    pirate_ship:     makeSprite(44,32, drawPirateShip),
    sea_siren:       makeSprite(20,30, drawSeaSiren),
    kraken:          makeSprite(64,60, drawKraken),
    // ── Armes ──
    sword:           makeSprite(10,31, drawSword),
    frost_sword:     makeSprite(10,31, drawFrostSword),
    khopesh:         makeSprite(10,29, drawKhopesh),
    desert_axe:      makeSprite(16,32, drawDesertAxe),
    pharaoh_staff:   makeSprite(10,32, drawPharaohStaff),
    axe:             makeSprite(16,32, drawAxe),
    staff:           makeSprite(10,32, drawStaff),
    ice_staff:       makeSprite(10,32, drawIceStaff),
    bow:             makeSprite(14,32, drawBow),
    tiles: {}
  };

  const tileNames = [
    'grass','stone','water','sand','dungeon','path','wall','lava',
    'snow','snow_stone','snow_path','ice','deep_ice','frozen_lake','ice_wall',
    'sandstone','sand_path','sandstone_wall','dune','oasis','pit','burning_sand',
    'deep_ocean','ocean_rock','sea_dock',
    'marble','marble_path','temple_wall','fountain','agora',
  ];
  for(const k of tileNames) sprites.tiles[k] = makeTile(k);

  return {
    get:  (name) => sprites[name],
    tile: (name) => sprites.tiles[name]
  };
})();