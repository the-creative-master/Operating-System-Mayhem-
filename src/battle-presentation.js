  // Shared scenery, never a flattened screenshot of the player, HUD or platforms.
  // The lightweight entry descriptor survives reload; its canvas is runtime-only.
  battleSceneDescriptor(a){
    return {cam:a.cam||0,camY:a.camY||0,time:a.time||0,room:a.world?.active??0,houseRoom:a.room||null,houseDoors:{...(a.houseDoors||{})}};
  }
  makeBattleScene(key){
    const entry=this.save.battleEntry?.boss===key?this.save.battleEntry:null;
    const area=entry?.key||approachForBoss(key);
    if(!journeyAvailable(area))return null;
    const a=makeJourney(area,entry?.ch3||this.save.ch3,entry?.ch4||this.save.ch4),s=entry?.scenery;
    const room=a.world?.rooms[s?.room??a.world.exitRoom];
    a.x=entry?.x??a.exit.x;a.y=entry?.y??a.exit.y;a.time=s?.time||0;
    a.cam=s?.cam??clamp(a.x-W*.45,0,Math.max(0,a.width-W));
    a.camY=s?.camY??clamp(a.y-420,0,Math.max(0,(a.height||720)-635));
    a.scene=entry?.progress?.scene||cleanScene();a.face=1;
    if(a.world){a.world.active=room?.id??0;a.world.visited=[a.world.active];}
    if(a.ch3Mode==='house')a.room=s?.houseRoom&&HOUSE_ROOMS[s.houseRoom]?s.houseRoom:entry?.ch3?.room||'basement';
    a.houseDoors={...(s?.houseDoors||{})};
    return a;
  }
  renderRpgScenery(a){
    if(a.ch3Mode==='house'){this.drawHouseScenery(a);return;}
    if(a.chapter===4){this.drawChapterFourSky(a);return;}
    this.drawJourneyBackdrop(a);
    if(a.world){this.ctx.save();this.ctx.translate(-a.cam,-(a.camY||0));this.drawWorldArchitecture(a,true);this.ctx.restore();}
  }
  ensureBattleScenery(key){
    const e=this.save.battleEntry?.boss===key?this.save.battleEntry:null;
    const signature=JSON.stringify([key,e?.key,e?.scenery,e?.ch3?.room,this.lowSpec()]);
    if(this.battleScenery?.signature===signature||!e&&this.battleScenery?.key===key&&['bossDead','wheel'].includes(this.state))return this.battleScenery;
    const a=this.makeBattleScene(key);if(!a)return null;
    const image=document.createElement('canvas');image.width=W;image.height=H;
    const old=this.ctx,oldGarden=this.garden,ctx=image.getContext('2d');if(!ctx)return null;
    try{this.ctx=ctx;this.garden=a;this.renderRpgScenery(a);}finally{this.ctx=old;this.garden=oldGarden;}
    this.battleScenery={signature,key,area:a.key,canvas:image,descriptor:this.battleSceneDescriptor(a)};
    return this.battleScenery;
  }
  drawBattleScenery(){
    const combat=['intro','fight','bossDead','gameover','wheel','dance','omniCine'].includes(this.state);
    if(!combat)return false;
    const key=this.boss?.def?.key||BOSSES[this.bossIndex]?.key;
    if(!key)return false;
    const scene=this.ensureBattleScenery(key);if(!scene)return false;
    this.ctx.drawImage(scene.canvas,0,0);
    return true;
  }
  drawStoryScenery(a){
    const c=this.ctx;c.save();c.translate(-a.cam,-(a.camY||0));
    if(a.story==='tree')svgArt(c,'ancient-tree',590,100,810,1655);
    if(a.story==='w31')svgArt(c,'forestry-crane',110,110,1050,470);
    if(a.story==='opening'){
      const last=a.objectives[9],ex=last.x+60,ey=last.y+35;
      c.strokeStyle='#765f42';c.lineWidth=22;c.beginPath();c.moveTo(ex,ey);c.lineTo(ex,ey-180);c.stroke();
      c.fillStyle='#385d46';for(let i=0;i<5;i++){c.beginPath();c.arc(ex+(i-2)*34,ey-190-Math.sin(i)*20,60,0,TAU);c.fill();}
    }
    if(a.ch3Mode==='ruins'){
      svgArt(c,'ancient-tree',120,160,230,460);svgArt(c,'ancient-tree',540,150,240,480);svgArt(c,'ruins',1250,110,2200,480);
    }else if(a.ch3Mode==='exit')svgArt(c,'ruins',100,100,1500,500);
    this.drawEarlyRoomSet(a);
    c.restore();
  }
  drawChapterFourArchitecture(a){
    const c=this.ctx,sky=a.ch4Mode==='sky',mode=a.ch4Mode;
    if(sky)for(let i=0;i<4;i++)this.drawCloud(150+i*330,430+(i%2)*70,320,.6);
    c.save();c.translate(-a.cam,-(a.camY||0));
      if(sky){
        for(const [x,y,w] of [[600,340,200],[1200,230,250],[1900,320,220]]){this.drawCloud(x,y,w,.58);c.fillStyle='#6c8698';c.fillRect(x+w*.4,y-75,20,65);c.strokeStyle='#abc6cb';c.strokeRect(x+w*.4,y-75,60,65);}
      }
    if(sky)svgArt(c,'ruins',2000,260,540,310);
    if(mode==='stealth'){
      for(let floor=0;floor<4;floor++){
        const y=STEALTH_FLOORS[floor];this.drawStealthRoomSet(a,floor);
        c.fillStyle='#6b7e83';c.fillRect(60,y,2380,23);c.fillStyle='#b0b6a0';c.fillRect(60,y,2380,5);
        const stairX=floor%2?180:2320;c.fillStyle='#6b8292';c.fillRect(stairX-55,y-70,110,70);
        for(let step=0;step<6;step++){c.strokeStyle='#d4c69c';c.beginPath();c.moveTo(stairX-50+step*12,y-8-step*10);c.lineTo(stairX+50,y-8-step*10);c.stroke();}
      }
    }else if(mode==='deck'){
        for(let x=150;x<1600;x+=260){c.fillStyle='#203c52';c.fillRect(x,240,180,200);c.strokeStyle='#d2b67f';c.lineWidth=8;c.strokeRect(x,240,180,200);this.drawCloud(x+20,300,130,.4);}
        svgArt(c,'sky-airship',40,120,650,405);c.strokeStyle='#b9a27d';c.lineWidth=5;c.beginPath();c.moveTo(0,525);c.lineTo(a.width,525);c.stroke();
    }else if(mode==='dock'){
      svgArt(c,'ruins',450,290,480,280);svgArt(c,'sky-airship',2100,160,640,400);
    }else if(mode==='roof'){
      for(let i=0;i<5;i++)svgArt(c,'inverted-tower',400+i*380,115,150,320);
      svgArt(c,'sky-airship',a.exit.x-420,260,600,310);
    }
    this.drawEarlyRoomSet(a);
    c.restore();
  }
  drawSceneryDetail(a){
    if(a.key==='concertDoor')return;
    const c=this.ctx,t=a.time||0,forest=a.landscape==='forest'||['garden','roots','home','village'].includes(a.world?.theme);
    // Distant glints and depth haze are scenery, shared by approach AND arena.
    c.save();
    if(!this.lowSpec()){
      const mist=c.createLinearGradient(0,360,0,630);mist.addColorStop(0,'#c7ddd000');mist.addColorStop(1,forest?'#b0d8c012':'#c1ddeb09');c.fillStyle=mist;c.fillRect(0,360,W,270);
      for(let i=0;i<18;i++){const x=((i*197-a.cam*.12+t*3)%(W+50)+W+50)%(W+50),y=180+(i*83)%390;c.globalAlpha=.15+(i%3)*.07;c.fillStyle=forest?'#f1df9c':'#b3d5dd';c.beginPath();c.arc(x,y,1+i%2*.5,0,TAU);c.fill();}
    }
    c.restore();
  }
  drawChapterFourSky(a){
    const c=this.ctx,jump=a.ch4Mode==='jump',sky=a.ch4Mode==='sky',progress=jump?clamp((570-a.y)/MAYHEM_HEIGHT,0,1):sky?1:0;
    if(a.route4){
      const mode=a.ch4Mode,bsod=mode==='bsod',stealth=mode==='stealth';
      const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,bsod?'#000078':stealth?'#081423':'#345c85');bg.addColorStop(1,bsod?'#0000aa':stealth?'#1d3449':'#c1d9d1');c.fillStyle=bg;c.fillRect(0,0,W,H);
      if(!stealth&&!bsod)for(let i=0;i<(this.lowSpec()?4:8);i++)this.drawCloud((i*317-a.cam*.15+W*4)%(W+400)-180,180+(i%3)*130,230,.3);
      this.drawChapterFourArchitecture(a);return;
    }
    const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,jump&&progress>.65?'#365a91':sky?'#457eb0':'#74afc0');bg.addColorStop(1,sky?'#c8e5dd':'#deead0');c.fillStyle=bg;c.fillRect(0,0,W,H);
    c.fillStyle='#fae7b6';c.beginPath();c.arc(1060,195,54,0,TAU);c.fill();
    for(let i=0;i<(this.lowSpec()?4:9);i++){const x=((i*277-a.cam*.12+a.time*5)%(W+350)+W+350)%(W+350)-130,y=160+(i*89-(jump?a.camY*.13:0))%440;this.drawCloud(x,y,150+i%3*55,.26+(i%3)*.11);}
    this.drawChapterFourArchitecture(a);
  }
  drawRecitalScenery(){
    if(!this.archStageCanvas){const image=document.createElement('canvas');image.width=W;image.height=H;const ctx=image.getContext('2d');if(ctx){this.paintArchStage(ctx);this.paintRecitalArchitecture(ctx);this.archStageCanvas=image;}}
    if(this.archStageCanvas)this.ctx.drawImage(this.archStageCanvas,0,0);
  }
  paintRecitalArchitecture(c){
    // Monumental vaulted galleries, not decorations in the collision plane.
    c.save();
    for(const side of [-1,1]){
      c.save();if(side===1){c.translate(W,0);c.scale(-1,1);}
      const gold=c.createLinearGradient(155,0,235,0);gold.addColorStop(0,'#30232d');gold.addColorStop(.45,'#b28a57');gold.addColorStop(.57,'#e0bd7b');gold.addColorStop(1,'#35242a');
      c.fillStyle=gold;c.fillRect(162,150,20,320);c.fillRect(151,453,44,15);c.fillRect(153,146,39,12);
      c.strokeStyle='#af895459';c.lineWidth=1;
      for(let j=0;j<5;j++){c.beginPath();c.moveTo(185+j*12,435);c.lineTo(185+j*12,220+j*9);c.stroke();}
      c.restore();
    }
    c.strokeStyle='#d7b67980';c.lineWidth=2;
    for(const inset of [0,15,35]){c.beginPath();c.moveTo(193+inset,431);c.lineTo(193+inset,238);c.bezierCurveTo(193+inset,45+inset,1087-inset,45+inset,1087-inset,238);c.lineTo(1087-inset,431);c.stroke();}
    // Ceiling rosette and radiating ribs stay behind the boss, below the HUD.
    c.save();c.translate(640,236);c.strokeStyle='#ad88572c';c.lineWidth=1;
    for(let j=0;j<24;j++){c.rotate(TAU/24);c.beginPath();c.moveTo(110,0);c.lineTo(310,0);c.stroke();}
    for(const r of [138,152,278,290]){c.beginPath();c.ellipse(0,0,r,r*.48,0,Math.PI,TAU);c.stroke();}c.restore();
    c.restore();
  }
  drawArchGrandeur(phase,t,pulse){
    const c=this.ctx,hot=phase===1||phase===2,color=['#e9c58a','#67d9f2','#e987c9','#f6d9a1'][phase];
    c.save();c.beginPath();c.rect(26,124,W-52,FLOOR-124);c.clip();
    if(hot){
      // A cathedral-scale root engine replaces the acoustic shell, not the HUD.
      const glow=c.createRadialGradient(640,310,20,640,310,570);glow.addColorStop(0,phase===2?'#441e4d':'#123c54');glow.addColorStop(.55,'#0a1429');glow.addColorStop(1,'#040710');c.fillStyle=glow;c.fillRect(132,124,1016,FLOOR-124);
      c.save();c.translate(640,318);c.rotate(t*(phase===2?-.035:.025));
      const count=this.lowSpec()?16:32;
      for(let j=0;j<count;j++){
        const angle=j*TAU/count;c.save();c.rotate(angle);
        c.strokeStyle=color+'50';c.lineWidth=1;c.fillStyle='#112334';
        c.beginPath();c.moveTo(220,0);c.lineTo(285,-8);c.lineTo(400,-13);c.lineTo(422,0);c.lineTo(400,13);c.lineTo(285,8);c.closePath();c.fill();c.stroke();
        c.fillStyle=color+'88';c.fillRect(365,-2,32,4);c.restore();
      }
      c.strokeStyle=color+'4d';c.lineWidth=2;
      for(const r of [208,218,292,301,407]){c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();}
      c.restore();
      // Displaced fragments of the hall frame a genuinely open central void.
      for(const side of [-1,1])for(let i=0;i<5;i++){
        const x=640+side*(340+i*20),y=200+i*82+Math.sin(t*.35+i)*9;
        c.save();c.translate(x,y);c.rotate(side*(.12+Math.sin(t*.15+i)*.08));c.fillStyle='#172131';c.strokeStyle=color+'65';c.lineWidth=1.5;c.beginPath();c.moveTo(-25,-32);c.lineTo(21,-25);c.lineTo(30,27);c.lineTo(-20,34);c.closePath();c.fill();c.stroke();c.fillStyle='#bc9e6b55';c.fillRect(-15,-23,3,44);c.restore();
      }
      // Horizon corona is deliberately dimmer than every hostile projectile.
      c.strokeStyle=color;c.globalAlpha=.17+pulse*.08;c.lineWidth=3;c.beginPath();c.ellipse(640,555,420,62,0,0,TAU);c.stroke();
    }else{
      // Warm opening / triumphant return: architectural fan-light, not screen flash.
      c.globalAlpha=phase===3?.13:.075;c.fillStyle=color;
      for(const side of [-1,1])for(let j=0;j<3;j++){c.beginPath();c.moveTo(640+side*(220+j*110),126);c.lineTo(640+side*(40+j*95),610);c.lineTo(640+side*(130+j*95),610);c.closePath();c.fill();}
    }
    c.restore();
  }
  drawArchRegalia(b){
    const a=this.archTest;if(!a)return;const c=this.ctx,phase=a.phase,t=a.time,color=['#f1d39c','#7fdef1','#ed96d2','#ffe9bb'][phase];
    c.save();c.beginPath();c.rect(22,124,W-44,FLOOR-124);c.clip();c.translate(b.x,b.y);
    // Wing/crown shapes are scenery, not phantom extra enemies or hitboxes.
    c.globalAlpha=.28;c.strokeStyle=color;c.lineWidth=1.5;
    for(const side of [-1,1])for(let j=0;j<(phase===2?5:3);j++){
      const spread=130+j*28+Math.sin(t*.8+j)*5;
      c.beginPath();c.moveTo(side*64,-12+j*13);c.lineTo(side*spread,-50+j*26);c.lineTo(side*(spread-20),-10+j*30);c.lineTo(side*82,42+j*12);c.stroke();
    }
    c.globalAlpha=.65;c.lineWidth=2;c.beginPath();c.ellipse(0,-104,58,10,0,0,TAU);c.stroke();
    for(let j=0;j<5;j++){const x=(j-2)*22;c.beginPath();c.moveTo(x-6,-108);c.lineTo(x,-127-(2-Math.abs(j-2))*7);c.lineTo(x+6,-108);c.stroke();}
    c.restore();
  }
  fitBattleText(text,x,y,maxWidth,size,color,align='center'){
    const c=this.ctx;let font=size;c.font=`700 ${font}px system-ui`;
    while(font>8&&c.measureText(text).width>maxWidth){font-=.5;c.font=`700 ${font}px system-ui`;}
    c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y,maxWidth);
  }
