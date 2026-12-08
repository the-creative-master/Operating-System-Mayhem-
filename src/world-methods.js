  worldDoorUse(){
    const a=this.garden,w=a?.world;if(!w)return false;
    const door=w.doors.find(d=>d.from===w.active&&Math.hypot(a.x-d.x,a.y-d.y)<62);if(!door)return false;
    if(w.travel)return true;
    if(door.requires!==null&&!a.objectives[door.requires]?.done){a.note='Locked return door · '+a.objectives[door.requires].label;a.noteT=4;return true;}
    if(a.npc?.rescued&&a.npc.room===w.active&&Math.abs(a.npc.x-a.x)>190){a.note='Wait for your companion before entering.';a.noteT=3;return true;}
    const target=w.doors.find(d=>d.id===door.id&&d.from===door.to);
    w.travel={target,t:0};this.keys.clear();a.vx=a.vy=0;return true;
  }
  updateWorld(dt){
    const a=this.garden,w=a.world;a.noteT=Math.max(0,a.noteT-dt);if(a.dialogue||w.mapOpen)return;
    a.time+=dt;a.inv=Math.max(0,a.inv-dt);a.dashCd=Math.max(0,a.dashCd-dt);
    if(w.travel){const tr=w.travel;tr.t+=dt;if(tr.t>=.22&&!tr.entered){
      tr.entered=true;if(a.course)a.course.ride=null;const d=tr.target,r=w.rooms[d.from];w.active=r.id;if(!w.visited.includes(r.id))w.visited.push(r.id);
      a.x=d.x;a.y=d.y;a.vx=a.vy=0;a.ground=true;a.inv=1;a.checkpointIndex=r.id;
      if(a.npc?.rescued){a.npc.room=r.id;a.npc.x=a.x+45;a.npc.y=r.floor-20;}
      if(w.pursuit)a.wall=r.x-400;
      a.note=r.name;a.noteT=1.2;this.saveJourney();
    }if(tr.t>.44)w.travel=null;this.worldCamera();return;}
    if(a.course)a.course.previousX=a.x;
    const r=w.rooms[w.active],dir=Number(this.k('KeyD','ArrowRight'))-Number(this.k('KeyA','ArrowLeft'));if(dir)a.face=dir;
    const up=this.k('KeyW','ArrowUp'),down=this.k('KeyS','ArrowDown'),jump=this.k('Space');
    const ladder=a.ladders.filter(l=>l.room===w.active&&Math.abs(a.x-l.x)<35&&a.y+18>=l.y-8&&a.y-18<=l.bottom+4).sort((u,v)=>Math.abs(a.x-u.x)-Math.abs(a.x-v.x))[0];
    if(this.updateCourseRide(dt)){}
    else if((up||down)&&ladder){a.climbing=ladder;a.x=ladder.x;a.vy=0;a.ground=false;a.y=clamp(a.y+(down?1:-1)*240*dt,ladder.y-18,ladder.bottom-18);if(a.y===ladder.y-18||a.y===ladder.bottom-18)a.ground=true;}
    else{
      a.climbing=null;if(jump&&!a.jumpHeld&&a.ground){a.vy=-780;a.ground=false;}a.jumpHeld=jump;
      if(this.k('ShiftLeft','ShiftRight','KeyK')&&a.dashCd<=0){a.dash=.18;a.dashCd=1.1;}
      a.dash=Math.max(0,a.dash-dt);a.vx=a.dash>0?a.face*820:dir*(a.course?.mode==='escort'&&down?170:310);
      const solids=[...a.solids,...a.cover.filter(b=>b.hp>0)];
      for(let rem=dt;rem>1e-8;){const d=Math.min(rem,1/120);rem-=d;const oldY=a.y;
        worldMoveAxis(a,solids,a.vx*d,'x');a.vy=Math.min(950,a.vy+1850*d);a.ground=false;worldMoveAxis(a,solids,a.vy*d,'y');
        for(const f of [...a.platforms.filter(f=>f.oneWay),...a.movers])if(a.vy>=0&&oldY+18<=f.y+1&&a.y+18>=f.y&&a.x+14>f.x&&a.x-14<f.x+f.w){a.y=f.y-18;a.vy=0;a.ground=true;}
      }
    }
    // Movers, hazards and enemies still use OS Mayhem's shared exploration combat.
    for(const f of a.movers){const old=f.y;f.y=f.baseY-Math.sin(a.time*1.2)*f.travel;if(a.ground&&Math.abs(a.y+18-old)<3&&a.x>f.x-14&&a.x<f.x+f.w+14)a.y+=f.y-old;}
    this.updateJourneyCombat(dt,a.y-a.vy*dt);
    for(const h of a.hazards)if(h.room===w.active&&this.journeyBeamActive(h)&&a.x+14>h.x&&a.x-14<h.x+h.w&&a.y+18>h.y&&a.y-18<h.y+h.h&&a.dash<=0)this.gardenHurt();
    if(w.pursuit){const stop=a.mini&&!a.mini.dead&&a.mini.room===w.active?a.mini.home-500:r.x+r.w-80;a.wall=Math.min(stop,a.wall+50*dt);if(a.x<a.wall+18)this.gardenHurt();}
    if(a.npc?.rescued&&a.npc.room===w.active&&Math.abs(a.npc.x-a.x)>55&&Math.abs(a.npc.x-a.x)<350&&!this.courseEscortBlocked()){a.npc.x+=Math.sign(a.x-a.npc.x)*Math.min(230*dt,Math.abs(a.x-a.npc.x)-55);}
    for(const o of a.objectives)if(o.type==='record'&&!o.done&&Math.hypot(a.x-o.x,a.y-o.y)<55){o.done=true;a.note=o.label+' · Preserved';a.noteT=4;this.saveJourney();}
    this.updateCourse(dt);this.worldCamera();
  }
  worldCamera(){const a=this.garden,r=a.world.rooms[a.world.active];a.cam=r.x+(r.w-W)/2;a.camY=clamp(a.y-530,0,Math.max(0,a.height-635));}
  drawWorldArchitecture(a,sceneryOnly=false){
    const c=this.ctx,w=a.world,[sky,wall,light]=a.palette,destination=nextRouteDestination(this);
    for(const r of w.rooms){if(r.x+r.w<a.cam-30||r.x>a.cam+W+30||r.floor<a.camY||r.y>a.camY+H)continue;
      this.drawDesignedRoom(a,r);
    }
    if(sceneryOnly)return;
    for(const b of a.solids){c.fillStyle='#101e28';c.fillRect(b.x,b.y,b.w,b.h);c.strokeStyle=light;c.lineWidth=2;c.strokeRect(b.x,b.y,b.w,b.h);}
    for(const l of a.ladders){if(l.x<a.cam-30||l.x>a.cam+W+30)continue;c.strokeStyle=destination&&Math.abs(destination.x-l.x)<4?'#e4bd75':'#6e8590';c.lineWidth=3;c.beginPath();c.moveTo(l.x-14,l.y);c.lineTo(l.x-14,l.bottom);c.moveTo(l.x+14,l.y);c.lineTo(l.x+14,l.bottom);for(let y=l.y;y<l.bottom;y+=20){c.moveTo(l.x-14,y);c.lineTo(l.x+14,y);}c.stroke();}
    for(const d of w.doors){const r=w.rooms[d.from];if(r.id!==w.active&& !w.visited.includes(r.id))continue;
      this.drawRoomPortal(a,d);

    }
  }
  drawWorldWaymarks(a){
    // Door captions are irrelevant in flight and would sit across the carrier.
    // The reserved guidance panel still names the next relay/departure.
    if(a.course?.ride&&['cable','rigging'].includes(a.course.mode))return;
    const c=this.ctx,target=nextRouteDestination(this);
    for(const d of a.world.doors.filter(d=>d.from===a.world.active)){
      const label=(Math.abs(a.x-d.x)<70?'E · ':'↔ ')+a.world.rooms[d.to].code+'  '+d.label,chosen=target?.from===d.from&&target?.id===d.id;
      const font=this.save.mobileControls?16:11;c.font='bold '+font+'px sans-serif';const width=c.measureText(label).width+20;
      c.fillStyle='#0a1b25ed';c.fillRect(d.x-width/2,d.y-141,width,23);
      if(chosen){c.fillStyle='#edc37d';c.fillRect(d.x-width/2,d.y-141,3,23);}
      this.bigText(label,d.x,d.y-129,font,chosen?'#f4d394':'#c7e4df',false);
    }
  }
  drawWorldSurface(a,f){
    if(f.worldFloor)return true;
    const r=a.world.rooms[f.room];if(!r)return false;
    const c=this.ctx,timber=['garden','bridge'].includes(r.shape);
    // Each traversable shelf is an anchored gallery/catwalk, not a floating tile.
    c.strokeStyle=timber?'#524c3c':'#243943';c.lineWidth=8;
    for(const x of [f.x+24,f.x+f.w-24]){c.beginPath();c.moveTo(x,f.y+10);c.lineTo(x,f.y+55);c.lineTo(x+(x<f.x+f.w/2?38:-38),f.y+10);c.stroke();}
    c.fillStyle=timber?'#766046':'#465c66';c.fillRect(f.x,f.y,f.w,15);
    c.fillStyle=timber?'#c4a16b':'#a8bcb9';c.fillRect(f.x,f.y,f.w,4);
    c.strokeStyle=timber?'#453b2e':'#2b424d';c.lineWidth=1;
    for(let x=f.x+18;x<f.x+f.w;x+=32){c.beginPath();c.moveTo(x,f.y+4);c.lineTo(x,f.y+14);c.stroke();}
    // Rear suspension rails visually join the shelf to the room's ceiling beam.
    c.strokeStyle=timber?'#625c49':'#3c535f';c.lineWidth=4;
    for(const x of [f.x+18,f.x+f.w-18]){c.beginPath();c.moveTo(x,r.y+10);c.lineTo(x,f.y-2);c.stroke();}
    return true;
  }
  drawWorldMap(a){
    const c=this.ctx,w=a.world;const maxX=Math.max(...w.rooms.map(r=>r.x)),maxY=Math.max(...w.rooms.map(r=>r.y));
    const pos=r=>({x:405+(r.x-100)/Math.max(1500,maxX-100)*270,y:649+(r.y-100)/Math.max(900,maxY-100)*42});
    c.fillStyle='#06121df2';c.fillRect(390,638,300,64);c.lineWidth=2;c.strokeStyle='#39566a';
    for(const [i,j] of w.links){const a=pos(w.rooms[i]),b=pos(w.rooms[j]);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
    for(const r of w.rooms){const p=pos(r),known=w.visited.includes(r.id);c.fillStyle=r.id===w.active?'#fff':known?'#7ad9bb':'#334155';c.fillRect(p.x-5,p.y-4,10,8);}
    this.bigText('FIELD MAP · TAP / M',540,620,12,'#cbdcd8',false);
    if(w.travel){c.fillStyle='rgba(0,0,0,'+Math.sin(Math.min(1,w.travel.t/.44)*Math.PI)+')';c.fillRect(0,0,W,H);}
  }
