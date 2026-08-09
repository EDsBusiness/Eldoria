// ============================================================
//  ELDORIA — VFX complet
// ============================================================

const VFX = (() => {
  const particles = [];

  class Particle {
    constructor(x,y,vx,vy,life,color,size=2,type='square'){
      this.x=x; this.y=y; this.vx=vx; this.vy=vy;
      this.life=life; this.maxLife=life;
      this.color=color; this.size=size; this.type=type;
      this.alpha=1; this.gravity=0; this.rotation=0; this.rotSpeed=0;
    }
    update(dt){
      this.x+=this.vx*dt; this.y+=this.vy*dt;
      this.vy+=this.gravity*dt;
      this.rotation+=this.rotSpeed*dt;
      this.life-=dt;
      this.alpha=Math.max(0,this.life/this.maxLife);
    }
    draw(ctx){
      ctx.save(); ctx.globalAlpha=this.alpha; ctx.fillStyle=this.color;
      if(this.type==='circle'){
        ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,Math.PI*2); ctx.fill();
      } else if(this.type==='snowflake'){
        ctx.translate(this.x,this.y); ctx.rotate(this.rotation);
        for(let i=0;i<6;i++){ctx.save();ctx.rotate(i*Math.PI/3);ctx.fillRect(-this.size/2,0,this.size,this.size*2.5);ctx.restore();}
      } else if(this.type==='crystal'){
        ctx.translate(this.x,this.y); ctx.rotate(this.rotation);
        ctx.beginPath(); ctx.moveTo(0,-this.size*2); ctx.lineTo(this.size,0); ctx.lineTo(0,this.size*2); ctx.lineTo(-this.size,0);
        ctx.closePath(); ctx.fill();
      } else {
        ctx.fillRect(this.x-this.size/2,this.y-this.size/2,this.size,this.size);
      }
      ctx.restore();
    }
    get dead(){return this.life<=0;}
  }

  // ════════════════════════════════════════════════════════
  //  VFX CLASSIQUES
  // ════════════════════════════════════════════════════════

  function spawnSlashDirectional(x,y,angle){
    const colors=['#f0f0ff','#c0d0f0','#8090d0','#f0c040'];
    for(let i=0;i<10;i++){
      const a=angle+(Math.random()-0.5)*Math.PI*0.6, spd=80+Math.random()*100;
      particles.push(new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd,0.3,colors[Math.floor(Math.random()*4)],2+Math.random()*2));
    }
    particles.push({
      x,y,angle,life:0.2,maxLife:0.2,
      update(dt){this.life-=dt;},
      draw(ctx){
        ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.85;
        ctx.strokeStyle='#e0e8ff'; ctx.lineWidth=3;
        ctx.beginPath(); ctx.arc(this.x,this.y,22,this.angle-Math.PI*0.4,this.angle+Math.PI*0.4); ctx.stroke();
        ctx.strokeStyle='#f0c04055'; ctx.lineWidth=7; ctx.stroke();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnMagicBoltDirectional(x,y,angle){
    const spd=240;
    particles.push({
      x,y,vx:Math.cos(angle)*spd,vy:Math.sin(angle)*spd,
      life:0.9,maxLife:0.9,trail:[],
      update(dt){
        this.trail.push({x:this.x,y:this.y});
        if(this.trail.length>10) this.trail.shift();
        this.x+=this.vx*dt; this.y+=this.vy*dt; this.life-=dt;
      },
      draw(ctx){
        for(let i=0;i<this.trail.length;i++){
          ctx.save(); ctx.globalAlpha=(i/this.trail.length)*0.5;
          ctx.fillStyle='#8060ff';
          ctx.beginPath(); ctx.arc(this.trail[i].x,this.trail[i].y,(i/this.trail.length)*5,0,Math.PI*2); ctx.fill();
          ctx.restore();
        }
        ctx.save(); ctx.globalAlpha=Math.min(1,this.life/this.maxLife*2);
        const g=ctx.createRadialGradient(this.x,this.y,1,this.x,this.y,8);
        g.addColorStop(0,'#ffffff'); g.addColorStop(0.4,'#c080ff'); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(this.x,this.y,8,0,Math.PI*2); ctx.fill();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnArrowDirectional(x,y,angle){
    particles.push({
      x,y,vx:Math.cos(angle)*300,vy:Math.sin(angle)*300,angle,
      life:0.7,maxLife:0.7,
      update(dt){this.x+=this.vx*dt;this.y+=this.vy*dt;this.vy+=40*dt;this.angle=Math.atan2(this.vy,this.vx);this.life-=dt;},
      draw(ctx){
        ctx.save(); ctx.globalAlpha=Math.min(1,this.life*3);
        ctx.translate(this.x,this.y); ctx.rotate(this.angle);
        ctx.fillStyle='#c0a060'; ctx.fillRect(-12,-1,20,2);
        ctx.fillStyle='#a0a0a0'; ctx.beginPath(); ctx.moveTo(8,0); ctx.lineTo(4,-3); ctx.lineTo(4,3); ctx.fill();
        ctx.fillStyle='#e03030'; ctx.fillRect(-12,-3,5,2); ctx.fillRect(-12,1,5,2);
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnHit(x,y){
    const colors=['#ff4040','#ff8040','#ffcc00','#ffffff'];
    for(let i=0;i<12;i++){
      const a=Math.random()*Math.PI*2, spd=50+Math.random()*120;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd,0.35,colors[Math.floor(Math.random()*4)],2+Math.random()*3);
      p.gravity=150; particles.push(p);
    }
    particles.push({
      x,y,life:0.1,maxLife:0.1,
      update(dt){this.life-=dt;},
      draw(ctx){
        ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.5;
        const g=ctx.createRadialGradient(this.x,this.y,0,this.x,this.y,18);
        g.addColorStop(0,'#ffffff'); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(this.x,this.y,18,0,Math.PI*2); ctx.fill();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnParry(x,y){
    for(let i=0;i<16;i++){
      const a=(i/16)*Math.PI*2, spd=100+Math.random()*60;
      particles.push(new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd,0.5,i%2===0?'#f0c040':'#ffffff',3));
    }
    particles.push({
      x,y,r:5,life:0.4,maxLife:0.4,
      update(dt){this.r+=80*dt;this.life-=dt;},
      draw(ctx){
        ctx.save(); ctx.globalAlpha=this.life/this.maxLife;
        ctx.strokeStyle='#f0c040'; ctx.lineWidth=3;
        ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.stroke();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnHeal(x,y){
    for(let i=0;i<10;i++){
      const p=new Particle(x+(Math.random()-0.5)*20,y+(Math.random()-0.5)*20,(Math.random()-0.5)*30,-60-Math.random()*60,0.8+Math.random()*0.4,Math.random()>0.5?'#40e060':'#80ff80',2+Math.random()*2,'circle');
      particles.push(p);
    }
  }

  function spawnLevelUp(x,y){
    for(let i=0;i<30;i++){
      const a=(i/30)*Math.PI*2, spd=60+Math.random()*80;
      const colors=['#f0c040','#ffe066','#ffffff','#ffa020'];
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd-40,1.2,colors[Math.floor(Math.random()*4)],3,'circle');
      p.gravity=40; particles.push(p);
    }
  }

  function spawnDeath(x,y){
    for(let i=0;i<20;i++){
      const a=Math.random()*Math.PI*2, spd=40+Math.random()*100;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd,1.5,i%3===0?'#ff2020':'#222222',3+Math.random()*4);
      p.gravity=80; particles.push(p);
    }
  }

  function spawnFire(x,y){
    const colors=['#ff2000','#ff6020','#f0c040','#ff8000'];
    for(let i=0;i<6;i++){
      const p=new Particle(x+(Math.random()-0.5)*8,y,(Math.random()-0.5)*30,-50-Math.random()*80,0.4+Math.random()*0.3,colors[Math.floor(Math.random()*4)],2+Math.random()*3,'circle');
      particles.push(p);
    }
  }

  function spawnBlood(x,y){
    for(let i=0;i<8;i++){
      const p=new Particle(x+(Math.random()-0.5)*6,y,(Math.random()-0.5)*80,-40+Math.random()*60,0.6,'#cc1010',2+Math.random()*2,'circle');
      p.gravity=200; particles.push(p);
    }
  }

  function spawnChestOpen(x,y){
    for(let i=0;i<20;i++){
      const a=-Math.PI-Math.random()*Math.PI, spd=60+Math.random()*100;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd,0.8,Math.random()>0.5?'#f0c040':'#ffffff',2+Math.random()*3);
      p.gravity=200; particles.push(p);
    }
  }

  function spawnBossSlam(x,y){
    for(let i=0;i<40;i++){
      const a=Math.random()*Math.PI*2, spd=80+Math.random()*150;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd-50,1.0,i%2===0?'#e03030':'#f06020',3+Math.random()*5);
      p.gravity=200; particles.push(p);
    }
    particles.push({
      x,y,r:10,life:0.5,maxLife:0.5,
      update(dt){this.r+=200*dt;this.life-=dt;},
      draw(ctx){
        ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.6;
        ctx.strokeStyle='#e03030'; ctx.lineWidth=4;
        ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.stroke();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  // ════════════════════════════════════════════════════════
  //  VFX GLACE
  // ════════════════════════════════════════════════════════

  function spawnFrostSlashDirectional(x,y,angle){
    particles.push({
      x,y,angle,r:5,life:0.35,maxLife:0.35,
      update(dt){this.r+=120*dt;this.life-=dt;},
      draw(ctx){
        ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.9;
        ctx.strokeStyle='#a0d8ff'; ctx.lineWidth=4;
        ctx.beginPath(); ctx.arc(this.x,this.y,this.r,this.angle-Math.PI*0.5,this.angle+Math.PI*0.5); ctx.stroke();
        ctx.strokeStyle='#ffffff'; ctx.lineWidth=1.5;
        ctx.beginPath(); ctx.arc(this.x,this.y,this.r+2,this.angle-Math.PI*0.45,this.angle+Math.PI*0.45); ctx.stroke();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
    for(let i=0;i<12;i++){
      const a=angle+(Math.random()-0.5)*Math.PI*0.7, spd=60+Math.random()*120;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd,0.5+Math.random()*0.3,Math.random()>0.5?'#c0e8ff':'#ffffff',1.5+Math.random()*2,'crystal');
      p.rotSpeed=(Math.random()-0.5)*8; p.gravity=30; particles.push(p);
    }
  }

  function spawnIceBoltDirectional(x,y,angle){
    const spd=200;
    particles.push({
      x,y,vx:Math.cos(angle)*spd,vy:Math.sin(angle)*spd,
      life:1.0,maxLife:1.0,trail:[],timer:0,
      update(dt){
        this.timer+=dt;
        this.trail.push({x:this.x,y:this.y});
        if(this.trail.length>14) this.trail.shift();
        this.x+=this.vx*dt; this.y+=this.vy*dt; this.life-=dt;
        if(Math.random()<0.4){
          const offA=this.timer*8;
          const p=new Particle(this.x+Math.cos(offA)*10,this.y+Math.sin(offA)*10,(Math.random()-0.5)*20,(Math.random()-0.5)*20-10,0.3,'#80d0ff',1.5,'crystal');
          p.rotSpeed=5; particles.push(p);
        }
      },
      draw(ctx){
        for(let i=0;i<this.trail.length;i++){
          ctx.save(); ctx.globalAlpha=(i/this.trail.length)*0.6;
          ctx.fillStyle=i%2===0?'#60b0e0':'#c0e8ff';
          ctx.fillRect(this.trail[i].x-2,this.trail[i].y-2,4,4);
          ctx.restore();
        }
        ctx.save(); ctx.globalAlpha=Math.min(1,this.life/this.maxLife*2);
        ctx.translate(this.x,this.y); ctx.rotate(this.timer*6);
        ctx.fillStyle='#ffffff';
        for(let i=0;i<6;i++){ctx.save();ctx.rotate(i*Math.PI/3);ctx.fillRect(-1,0,2,8);ctx.fillRect(-3,4,6,2);ctx.restore();}
        const g=ctx.createRadialGradient(0,0,1,0,0,6);
        g.addColorStop(0,'#ffffff'); g.addColorStop(0.5,'#80d0ff'); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,6,0,Math.PI*2); ctx.fill();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnBlizzardArrowDirectional(x,y,angle){
    particles.push({
      x,y,vx:Math.cos(angle)*320,vy:Math.sin(angle)*320,angle,
      life:0.7,maxLife:0.7,timer:0,
      update(dt){
        this.timer+=dt;
        this.x+=this.vx*dt; this.y+=this.vy*dt;
        this.angle=Math.atan2(this.vy,this.vx); this.life-=dt;
        if(Math.random()<0.6){
          const p=new Particle(this.x+(Math.random()-0.5)*6,this.y+(Math.random()-0.5)*6,(Math.random()-0.5)*40,(Math.random()-0.5)*40,0.4,Math.random()>0.5?'#c0e8ff':'#ffffff',1+Math.random(),'snowflake');
          p.rotSpeed=(Math.random()-0.5)*6; particles.push(p);
        }
      },
      draw(ctx){
        ctx.save(); ctx.globalAlpha=Math.min(1,this.life*3);
        ctx.translate(this.x,this.y); ctx.rotate(this.angle);
        ctx.fillStyle='#a0d0f0'; ctx.fillRect(-14,-1,22,2);
        ctx.fillStyle='#e0f8ff'; ctx.beginPath(); ctx.moveTo(8,0); ctx.lineTo(3,-4); ctx.lineTo(3,4); ctx.fill();
        ctx.fillStyle='#80b0d0'; ctx.fillRect(-14,-4,6,3); ctx.fillRect(-14,1,6,3);
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnFrostHit(x,y){
    for(let i=0;i<15;i++){
      const a=Math.random()*Math.PI*2, spd=60+Math.random()*100;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd,0.5,Math.random()>0.4?'#a0d8ff':Math.random()>0.5?'#ffffff':'#60b0e0',2+Math.random()*3,'crystal');
      p.rotSpeed=(Math.random()-0.5)*10; p.gravity=80; particles.push(p);
    }
  }

  function spawnFrostParticle(x,y){
    const colors=['#c0e8ff','#e0f4ff','#80c0e0','#ffffff'];
    for(let i=0;i<3;i++){
      const p=new Particle(x+(Math.random()-0.5)*10,y,(Math.random()-0.5)*20,-30-Math.random()*50,0.6+Math.random()*0.4,colors[Math.floor(Math.random()*4)],1.5+Math.random()*2,Math.random()>0.5?'snowflake':'crystal');
      p.rotSpeed=(Math.random()-0.5)*6; particles.push(p);
    }
  }

  function spawnFrostBossSlam(x,y){
    for(let i=0;i<50;i++){
      const a=Math.random()*Math.PI*2, spd=60+Math.random()*160;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd-60,1.2,['#a0d8ff','#ffffff','#60b0e0','#e0f4ff'][Math.floor(Math.random()*4)],2+Math.random()*5,'crystal');
      p.rotSpeed=(Math.random()-0.5)*12; p.gravity=150; particles.push(p);
    }
    for(let r=0;r<3;r++){
      const delay=r*0.1;
      particles.push({
        x,y,r:10+r*20,life:0.6-delay,maxLife:0.6,delay,
        update(dt){if(this.delay>0){this.delay-=dt;return;}this.r+=150*dt;this.life-=dt;},
        draw(ctx){
          if(this.delay>0) return;
          ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.8;
          ctx.strokeStyle='#ffffff'; ctx.lineWidth=2;
          ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.stroke();
          ctx.restore();
        },
        get dead(){return this.life<=0;}
      });
    }
  }

  // ════════════════════════════════════════════════════════
  //  VFX DÉSERT
  // ════════════════════════════════════════════════════════

  function spawnSandSlashDirectional(x,y,angle){
    const colors=['#e0b020','#f0c030','#d09010','#f0e060'];
    for(let i=0;i<12;i++){
      const a=angle+(Math.random()-0.5)*Math.PI*0.65, spd=70+Math.random()*110;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd,0.35,colors[Math.floor(Math.random()*4)],2+Math.random()*3,'square');
      p.gravity=30; particles.push(p);
    }
    particles.push({
      x,y,angle,life:0.22,maxLife:0.22,
      update(dt){this.life-=dt;},
      draw(ctx){
        ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.9;
        ctx.strokeStyle='#f0c030'; ctx.lineWidth=3;
        ctx.beginPath(); ctx.arc(this.x,this.y,24,this.angle-Math.PI*0.45,this.angle+Math.PI*0.45); ctx.stroke();
        ctx.strokeStyle='#c8901030'; ctx.lineWidth=7; ctx.stroke();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnSandBoltDirectional(x,y,angle){
    const spd=200;
    particles.push({
      x,y,vx:Math.cos(angle)*spd,vy:Math.sin(angle)*spd,
      life:0.9,maxLife:0.9,trail:[],timer:0,
      update(dt){
        this.timer+=dt;
        this.trail.push({x:this.x,y:this.y});
        if(this.trail.length>10) this.trail.shift();
        this.x+=this.vx*dt; this.y+=this.vy*dt; this.life-=dt;
        if(Math.random()<0.4){
          const p=new Particle(this.x+(Math.random()-0.5)*8,this.y+(Math.random()-0.5)*8,(Math.random()-0.5)*20,(Math.random()-0.5)*20,0.3,'#e0b020',2,'square');
          particles.push(p);
        }
      },
      draw(ctx){
        for(let i=0;i<this.trail.length;i++){
          ctx.save(); ctx.globalAlpha=(i/this.trail.length)*0.5;
          ctx.fillStyle='#c89010';
          ctx.beginPath(); ctx.arc(this.trail[i].x,this.trail[i].y,(i/this.trail.length)*6,0,Math.PI*2); ctx.fill();
          ctx.restore();
        }
        ctx.save(); ctx.globalAlpha=Math.min(1,this.life/this.maxLife*2);
        ctx.translate(this.x,this.y); ctx.rotate(this.timer*5);
        const g=ctx.createRadialGradient(0,0,1,0,0,10);
        g.addColorStop(0,'#ffffff'); g.addColorStop(0.4,'#f0c030'); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,10,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#e0b020';
        for(let i=0;i<4;i++){const a=(i/4)*Math.PI*2;ctx.fillRect(Math.cos(a)*8-1,Math.sin(a)*8-1,3,3);}
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnSandHit(x,y){
    const colors=['#e0b020','#f0c030','#d09010','#c8a040','#ffffff'];
    for(let i=0;i<12;i++){
      const a=Math.random()*Math.PI*2, spd=50+Math.random()*100;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd,0.4,colors[Math.floor(Math.random()*5)],2+Math.random()*3,'square');
      p.gravity=120; particles.push(p);
    }
  }

  function spawnVenomSpit(x,y,angle){
    const spd=160;
    particles.push({
      x,y,vx:Math.cos(angle)*spd,vy:Math.sin(angle)*spd,
      life:0.9,maxLife:0.9,trail:[],
      update(dt){
        this.trail.push({x:this.x,y:this.y});
        if(this.trail.length>8) this.trail.shift();
        this.x+=this.vx*dt; this.y+=this.vy*dt; this.life-=dt;
      },
      draw(ctx){
        for(let i=0;i<this.trail.length;i++){
          ctx.save(); ctx.globalAlpha=(i/this.trail.length)*0.5;
          ctx.fillStyle='#60c020';
          ctx.beginPath(); ctx.arc(this.trail[i].x,this.trail[i].y,(i/this.trail.length)*5,0,Math.PI*2); ctx.fill();
          ctx.restore();
        }
        ctx.save(); ctx.globalAlpha=Math.min(1,this.life/this.maxLife*2);
        const g=ctx.createRadialGradient(this.x,this.y,1,this.x,this.y,8);
        g.addColorStop(0,'#c0ff60'); g.addColorStop(0.4,'#60c020'); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(this.x,this.y,8,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#80e040'; ctx.fillRect(this.x-1,this.y-1,2,2);
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnVenomHit(x,y){
    for(let i=0;i<14;i++){
      const a=Math.random()*Math.PI*2, spd=40+Math.random()*80;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd,0.6,Math.random()>0.5?'#80e040':'#40c000',2+Math.random()*3,'circle');
      p.gravity=60; particles.push(p);
    }
    particles.push({
      x,y,r:5,life:0.5,maxLife:0.5,
      update(dt){this.r+=50*dt;this.life-=dt;},
      draw(ctx){
        ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.5;
        ctx.fillStyle='#60c020'; ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fill();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnPoisonEffect(x,y){
    for(let i=0;i<3;i++){
      const p=new Particle(x+(Math.random()-0.5)*12,y+(Math.random()-0.5)*12,(Math.random()-0.5)*20,-30-Math.random()*40,0.7+Math.random()*0.3,Math.random()>0.5?'#80e040':'#40c000',2+Math.random()*2,'circle');
      particles.push(p);
    }
  }

  function spawnSandBallDirectional(x,y,angle){
    const spd=130;
    particles.push({
      x,y,vx:Math.cos(angle)*spd,vy:Math.sin(angle)*spd,
      life:1.5,maxLife:1.5,timer:0,trail:[],
      update(dt){
        this.timer+=dt;
        this.trail.push({x:this.x,y:this.y});
        if(this.trail.length>12) this.trail.shift();
        this.x+=this.vx*dt; this.y+=this.vy*dt; this.life-=dt;
        if(Math.random()<0.5){
          const p=new Particle(this.x+(Math.random()-0.5)*6,this.y+(Math.random()-0.5)*6,(Math.random()-0.5)*30,(Math.random()-0.5)*30,0.4,'#d4a020',2,'square');
          p.gravity=20; particles.push(p);
        }
      },
      draw(ctx){
        for(let i=0;i<this.trail.length;i++){
          ctx.save(); ctx.globalAlpha=(i/this.trail.length)*0.4;
          ctx.fillStyle='#c89020'; ctx.beginPath(); ctx.arc(this.trail[i].x,this.trail[i].y,(i/this.trail.length)*10,0,Math.PI*2); ctx.fill();
          ctx.restore();
        }
        ctx.save(); ctx.globalAlpha=Math.min(1,this.life/this.maxLife*2);
        const g=ctx.createRadialGradient(this.x,this.y,2,this.x,this.y,16);
        g.addColorStop(0,'#f0d060'); g.addColorStop(0.5,'#c89020'); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(this.x,this.y,16,0,Math.PI*2); ctx.fill();
        ctx.save(); ctx.translate(this.x,this.y); ctx.rotate(this.timer*4);
        ctx.strokeStyle='#e0b030'; ctx.lineWidth=2;
        ctx.beginPath(); ctx.arc(0,0,12,0,Math.PI*1.5); ctx.stroke();
        ctx.restore(); ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  function spawnSandBossSlam(x,y){
    for(let i=0;i<50;i++){
      const a=Math.random()*Math.PI*2, spd=70+Math.random()*160;
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd-40,1.2,['#e0b020','#f0d050','#c89010','#ffffff'][Math.floor(Math.random()*4)],2+Math.random()*5,'square');
      p.gravity=150; particles.push(p);
    }
    for(let r=0;r<3;r++){
      particles.push({
        x,y,r:15+r*20,life:0.7,maxLife:0.7,delay:r*0.08,
        update(dt){if(this.delay>0){this.delay-=dt;return;}this.r+=160*dt;this.life-=dt;},
        draw(ctx){
          if(this.delay>0) return;
          ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.8;
          ctx.strokeStyle='#e0b020'; ctx.lineWidth=3;
          ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.stroke();
          ctx.restore();
        },
        get dead(){return this.life<=0;}
      });
    }
  }

  function spawnSlowEffect(x,y){
    for(let i=0;i<8;i++){
      const a=Math.random()*Math.PI*2, r=15+Math.random()*10;
      const p=new Particle(x+Math.cos(a)*r,y+Math.sin(a)*r,Math.cos(a)*(-10),Math.sin(a)*(-10),1.0,Math.random()>0.5?'#e0b020':'#c89010',2+Math.random()*2,'circle');
      particles.push(p);
    }
  }

  // ════════════════════════════════════════════════════════
  //  VFX MER DES PÉRIPLES
  // ════════════════════════════════════════════════════════

  // ── Boulet de canon joueur ────────────────────────────────
  function spawnCannonball(x,y,angle){
    particles.push({
      x,y,vx:Math.cos(angle)*280,vy:Math.sin(angle)*280,
      life:1.2,maxLife:1.2,trail:[],smoke:[],timer:0,
      update(dt){
        this.timer+=dt;
        // Traîne de boulet
        this.trail.push({x:this.x,y:this.y,life:0.25});
        if(this.trail.length>8) this.trail.shift();
        // Fumée
        if(Math.random()<0.6){
          this.smoke.push({x:this.x+(Math.random()-0.5)*4,y:this.y+(Math.random()-0.5)*4,life:0.4,r:3+Math.random()*4});
        }
        this.smoke=this.smoke.filter(s=>{s.life-=dt;s.r+=8*dt;return s.life>0;});
        this.x+=this.vx*dt; this.y+=this.vy*dt; this.life-=dt;
      },
      draw(ctx){
        // Fumée
        for(const s of this.smoke){
          ctx.save(); ctx.globalAlpha=s.life/0.4*0.3; ctx.fillStyle='#808080';
          ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill();
          ctx.restore();
        }
        // Traîne
        for(let i=0;i<this.trail.length;i++){
          ctx.save(); ctx.globalAlpha=(i/this.trail.length)*0.5;
          ctx.fillStyle='#a08060';
          ctx.beginPath(); ctx.arc(this.trail[i].x,this.trail[i].y,(i/this.trail.length)*6,0,Math.PI*2); ctx.fill();
          ctx.restore();
        }
        // Boulet principal
        ctx.save();
        ctx.fillStyle='#1a1a1a';
        ctx.beginPath(); ctx.arc(this.x,this.y,8,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#404040';
        ctx.beginPath(); ctx.arc(this.x-2,this.y-2,3,0,Math.PI*2); ctx.fill();
        // Lueur de poudre
        ctx.globalAlpha=0.3;
        const g=ctx.createRadialGradient(this.x,this.y,2,this.x,this.y,14);
        g.addColorStop(0,'#f0a020'); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(this.x,this.y,14,0,Math.PI*2); ctx.fill();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  // ── Explosion de boulet de canon ──────────────────────────
  function spawnExplosion(x,y){
    // Flash central
    particles.push({
      x,y,r:5,life:0.15,maxLife:0.15,
      update(dt){this.r+=180*dt;this.life-=dt;},
      draw(ctx){
        ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.9;
        const g=ctx.createRadialGradient(this.x,this.y,0,this.x,this.y,this.r);
        g.addColorStop(0,'#ffffff'); g.addColorStop(0.3,'#f0c040'); g.addColorStop(0.7,'#e05010'); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fill();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
    // Éclats de métal/bois
    for(let i=0;i<30;i++){
      const a=Math.random()*Math.PI*2, spd=80+Math.random()*180;
      const col=['#f0c040','#e05010','#808080','#4a2808','#ff6020'][Math.floor(Math.random()*5)];
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd-50,0.8+Math.random()*0.4,col,2+Math.random()*4,'square');
      p.gravity=180; p.rotSpeed=(Math.random()-0.5)*15; particles.push(p);
    }
    // Fumée noire
    for(let i=0;i<8;i++){
      const a=Math.random()*Math.PI*2, spd=20+Math.random()*40;
      particles.push({
        x:x+(Math.random()-0.5)*10, y:y+(Math.random()-0.5)*10,
        vx:Math.cos(a)*spd, vy:Math.sin(a)*spd-30,
        r:8+Math.random()*8, life:0.8+Math.random()*0.4, maxLife:1.0,
        update(dt){this.x+=this.vx*dt;this.y+=this.vy*dt;this.vy-=10*dt;this.r+=20*dt;this.life-=dt;},
        draw(ctx){
          ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.5;
          ctx.fillStyle='#303030'; ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fill();
          ctx.restore();
        },
        get dead(){return this.life<=0;}
      });
    }
    // Anneaux de souffle
    for(let r=0;r<2;r++){
      particles.push({
        x,y,r:8+r*15,life:0.4,maxLife:0.4,delay:r*0.06,
        update(dt){if(this.delay>0){this.delay-=dt;return;}this.r+=200*dt;this.life-=dt;},
        draw(ctx){
          if(this.delay>0) return;
          ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.7;
          ctx.strokeStyle='#f0a020'; ctx.lineWidth=3;
          ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.stroke();
          ctx.restore();
        },
        get dead(){return this.life<=0;}
      });
    }
  }

  // ── Onde sonore (sirène) ──────────────────────────────────
  function spawnSonicWave(x,y,angle){
    const spd=180;
    particles.push({
      x,y,vx:Math.cos(angle)*spd,vy:Math.sin(angle)*spd,
      life:1.2,maxLife:1.2,trail:[],angle,timer:0,
      update(dt){
        this.timer+=dt;
        this.trail.push({x:this.x,y:this.y});
        if(this.trail.length>12) this.trail.shift();
        this.x+=this.vx*dt; this.y+=this.vy*dt; this.life-=dt;
        // Ondes latérales
        if(Math.random()<0.4){
          const perpAngle=this.angle+Math.PI/2;
          const off=(Math.random()-0.5)*16;
          const p=new Particle(
            this.x+Math.cos(perpAngle)*off,
            this.y+Math.sin(perpAngle)*off,
            (Math.random()-0.5)*20,(Math.random()-0.5)*20,
            0.3,Math.random()>0.5?'#40c0ff':'#80e8ff',2,'circle'
          );
          particles.push(p);
        }
      },
      draw(ctx){
        // Traîne d'écho
        for(let i=0;i<this.trail.length;i++){
          ctx.save(); ctx.globalAlpha=(i/this.trail.length)*0.4;
          ctx.strokeStyle='#40c0ff'; ctx.lineWidth=2;
          ctx.beginPath(); ctx.arc(this.trail[i].x,this.trail[i].y,8+(this.trail.length-i)*1.5,this.angle-Math.PI*0.3,this.angle+Math.PI*0.3);
          ctx.stroke();
          ctx.restore();
        }
        // Corps principal
        ctx.save(); ctx.globalAlpha=Math.min(1,this.life/this.maxLife*2);
        // Arc sonique
        ctx.strokeStyle='#00e0ff'; ctx.lineWidth=4;
        ctx.beginPath(); ctx.arc(this.x,this.y,16,this.angle-Math.PI*0.35,this.angle+Math.PI*0.35); ctx.stroke();
        ctx.strokeStyle='#80f0ff'; ctx.lineWidth=2;
        ctx.beginPath(); ctx.arc(this.x,this.y,24,this.angle-Math.PI*0.28,this.angle+Math.PI*0.28); ctx.stroke();
        ctx.strokeStyle='rgba(0,200,255,0.3)'; ctx.lineWidth=8;
        ctx.beginPath(); ctx.arc(this.x,this.y,10,this.angle-Math.PI*0.4,this.angle+Math.PI*0.4); ctx.stroke();
        // Noyau
        const g=ctx.createRadialGradient(this.x,this.y,1,this.x,this.y,10);
        g.addColorStop(0,'rgba(0,220,255,0.8)'); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(this.x,this.y,10,0,Math.PI*2); ctx.fill();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  // ── Vague du Kraken (phase 1) ─────────────────────────────
  function spawnKrakenWave(x,y){
    // Grande vague circulaire qui s'étend
    for(let r=0;r<4;r++){
      const delay=r*0.12;
      particles.push({
        x,y,r:20+r*15,life:0.9-delay*0.1,maxLife:0.9,delay,
        update(dt){if(this.delay>0){this.delay-=dt;return;}this.r+=120*dt;this.life-=dt;},
        draw(ctx){
          if(this.delay>0) return;
          ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.85;
          ctx.strokeStyle=`rgba(20,80,160,${0.9-r*0.15})`; ctx.lineWidth=4+r;
          ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.stroke();
          ctx.strokeStyle=`rgba(64,140,220,0.4)`; ctx.lineWidth=2;
          ctx.beginPath(); ctx.arc(this.x,this.y,this.r+4,0,Math.PI*2); ctx.stroke();
          ctx.restore();
        },
        get dead(){return this.life<=0;}
      });
    }
    // Éclaboussures d'eau
    for(let i=0;i<25;i++){
      const a=Math.random()*Math.PI*2, spd=60+Math.random()*140;
      const col=Math.random()>0.5?'#2060c0':'#4090e0';
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd-80,0.8+Math.random()*0.4,col,3+Math.random()*4,'circle');
      p.gravity=200; particles.push(p);
    }
    // Mousse blanche
    for(let i=0;i<12;i++){
      const a=Math.random()*Math.PI*2, spd=30+Math.random()*70;
      const p=new Particle(x+Math.cos(a)*20,y+Math.sin(a)*20,Math.cos(a)*spd,Math.sin(a)*spd-40,1.0,'#c0e0ff',2+Math.random()*3,'circle');
      p.gravity=100; particles.push(p);
    }
  }

  // ── Rafale d'encre (Kraken phase 2) ──────────────────────
  function spawnInkBurst(x,y,angle){
    const spd=200;
    particles.push({
      x,y,vx:Math.cos(angle)*spd,vy:Math.sin(angle)*spd,
      life:1.0,maxLife:1.0,trail:[],drips:[],
      update(dt){
        this.trail.push({x:this.x,y:this.y});
        if(this.trail.length>10) this.trail.shift();
        this.x+=this.vx*dt; this.y+=this.vy*dt; this.life-=dt;
        // Gouttelettes d'encre
        if(Math.random()<0.5){
          this.drips.push({
            x:this.x+(Math.random()-0.5)*10,y:this.y+(Math.random()-0.5)*10,
            vx:(Math.random()-0.5)*40,vy:(Math.random()-0.5)*40,life:0.4
          });
        }
        this.drips=this.drips.filter(d=>{d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=60*dt;d.life-=dt;return d.life>0;});
      },
      draw(ctx){
        // Gouttelettes
        for(const d of this.drips){
          ctx.save(); ctx.globalAlpha=d.life/0.4*0.7; ctx.fillStyle='#1a0060';
          ctx.beginPath(); ctx.arc(d.x,d.y,3,0,Math.PI*2); ctx.fill();
          ctx.restore();
        }
        // Traîne
        for(let i=0;i<this.trail.length;i++){
          ctx.save(); ctx.globalAlpha=(i/this.trail.length)*0.6;
          ctx.fillStyle='#2a0080';
          ctx.beginPath(); ctx.arc(this.trail[i].x,this.trail[i].y,(i/this.trail.length)*7,0,Math.PI*2); ctx.fill();
          ctx.restore();
        }
        // Corps du projectile
        ctx.save(); ctx.globalAlpha=Math.min(1,this.life/this.maxLife*2);
        ctx.fillStyle='#0a0030';
        ctx.beginPath(); ctx.arc(this.x,this.y,10,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#5020b0';
        ctx.beginPath(); ctx.arc(this.x-2,this.y-2,4,0,Math.PI*2); ctx.fill();
        // Aura violette
        const g=ctx.createRadialGradient(this.x,this.y,2,this.x,this.y,16);
        g.addColorStop(0,'rgba(80,0,200,0.5)'); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(this.x,this.y,16,0,Math.PI*2); ctx.fill();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  // ── Impact sur la coque (splash) ─────────────────────────
  function spawnSplashHit(x,y){
    for(let i=0;i<18;i++){
      const a=Math.random()*Math.PI*2, spd=50+Math.random()*100;
      const col=Math.random()>0.6?'#c0e0ff':Math.random()>0.5?'#4090d0':'#ffffff';
      const p=new Particle(x,y,Math.cos(a)*spd,Math.sin(a)*spd-40,0.5+Math.random()*0.4,col,2+Math.random()*4,'circle');
      p.gravity=150; particles.push(p);
    }
    // Cercle d'éclaboussure
    particles.push({
      x,y,r:5,life:0.35,maxLife:0.35,
      update(dt){this.r+=100*dt;this.life-=dt;},
      draw(ctx){
        ctx.save(); ctx.globalAlpha=this.life/this.maxLife*0.7;
        ctx.strokeStyle='#80c0ff'; ctx.lineWidth=3;
        ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.stroke();
        ctx.restore();
      },
      get dead(){return this.life<=0;}
    });
  }

  // ── API ───────────────────────────────────────────────────
  function spawn(type,x,y,dir){
    switch(type){
      case 'slash':            spawnSlashDirectional(x,y,dir||0);          break;
      case 'frost_slash':      spawnFrostSlashDirectional(x,y,dir||0);     break;
      case 'sand_slash':       spawnSandSlashDirectional(x,y,dir||0);      break;
      case 'magic_bolt':       spawnMagicBoltDirectional(x,y,dir||0);      break;
      case 'ice_bolt':         spawnIceBoltDirectional(x,y,dir||0);        break;
      case 'sand_bolt':        spawnSandBoltDirectional(x,y,dir||0);       break;
      case 'arrow':            spawnArrowDirectional(x,y,dir||0);          break;
      case 'blizzard_arrow':   spawnBlizzardArrowDirectional(x,y,dir||0);  break;
      case 'venom_spit':       spawnVenomSpit(x,y,dir||0);                 break;
      case 'sand_ball':        spawnSandBallDirectional(x,y,dir||0);       break;
      case 'cannonball':       spawnCannonball(x,y,dir||0);                break;
      case 'sonic_wave':       spawnSonicWave(x,y,dir||0);                 break;
      case 'ink_burst':        spawnInkBurst(x,y,dir||0);                  break;
      case 'hit':              spawnHit(x,y);                              break;
      case 'frost_hit':        spawnFrostHit(x,y);                         break;
      case 'sand_hit':         spawnSandHit(x,y);                          break;
      case 'venom_hit':        spawnVenomHit(x,y);                         break;
      case 'explosion':        spawnExplosion(x,y);                        break;
      case 'kraken_wave':      spawnKrakenWave(x,y);                       break;
      case 'splash_hit':       spawnSplashHit(x,y);                        break;
      case 'heal':             spawnHeal(x,y);                             break;
      case 'levelup':          spawnLevelUp(x,y);                          break;
      case 'parry':            spawnParry(x,y);                            break;
      case 'death':            spawnDeath(x,y);                            break;
      case 'fire':             spawnFire(x,y);                             break;
      case 'frost_particle':   spawnFrostParticle(x,y);                    break;
      case 'boss_slam':        spawnBossSlam(x,y);                         break;
      case 'frost_boss_slam':  spawnFrostBossSlam(x,y);                    break;
      case 'sand_boss_slam':   spawnSandBossSlam(x,y);                     break;
      case 'chest_open':       spawnChestOpen(x,y);                        break;
      case 'blood':            spawnBlood(x,y);                            break;
      case 'poison_effect':    spawnPoisonEffect(x,y);                     break;
      case 'slow_effect':      spawnSlowEffect(x,y);                       break;
    }
  }

  function spawnDirectional(type,x,y,angle){
    switch(type){
      case 'slash':          spawnSlashDirectional(x,y,angle);          break;
      case 'frost_slash':    spawnFrostSlashDirectional(x,y,angle);     break;
      case 'sand_slash':     spawnSandSlashDirectional(x,y,angle);      break;
      case 'magic_bolt':     spawnMagicBoltDirectional(x,y,angle);      break;
      case 'ice_bolt':       spawnIceBoltDirectional(x,y,angle);        break;
      case 'sand_bolt':      spawnSandBoltDirectional(x,y,angle);       break;
      case 'arrow':          spawnArrowDirectional(x,y,angle);          break;
      case 'blizzard_arrow': spawnBlizzardArrowDirectional(x,y,angle);  break;
      case 'venom_spit':     spawnVenomSpit(x,y,angle);                 break;
      case 'sand_ball':      spawnSandBallDirectional(x,y,angle);       break;
      case 'cannonball':     spawnCannonball(x,y,angle);                break;
      case 'sonic_wave':     spawnSonicWave(x,y,angle);                 break;
      case 'ink_burst':      spawnInkBurst(x,y,angle);                  break;
      default:               spawn(type,x,y);                           break;
    }
  }

  function update(dt){
    for(let i=particles.length-1;i>=0;i--){
      particles[i].update(dt);
      if(particles[i].dead) particles.splice(i,1);
    }
  }

  function draw(ctx){ for(const p of particles) p.draw(ctx); }
  function clear(){ particles.length=0; }

  return{spawn,spawnDirectional,update,draw,clear};
})();