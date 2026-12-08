  courseComplete(o){
    const a=this.garden;if(o.done)return;o.done=true;o.progress=1;
    a.note=o.label+' · '+(o.text||'The way forward has changed.');a.noteT=3;
    this.saveJourney();
  }
  courseInteract(){
    const a=this.garden,c=a.course;if(!c)return false;
    if(c.ride){
      if(c.mode==='ferry'){
        const s=c.ride.station;
        if(Math.min(Math.abs(a.x-s.x),Math.abs(a.x-s.endX))>85&&!a.world.doors.some(d=>d.from===s.room&&Math.abs(a.x-d.x)<62)){a.note='Row to a pier before disembarking.';a.noteT=2;return true;}
        // Step onto the actual dry pier, not the water beside its edge.
        const docks=a.platforms.filter(f=>f.course&&f.room===s.room);
        const distance=f=>Math.abs(a.x-clamp(a.x,f.x+30,f.x+f.w-30));
        const pier=docks.sort((f,g)=>distance(f)-distance(g))[0];
        if(pier){a.x=clamp(a.x,pier.x+30,pier.x+pier.w-30);a.y=pier.y-18;a.ground=true;}
      }
      c.ride=null;a.vy=0;return true;
    }
    if(a.world.doors.some(d=>d.from===a.world.active&&Math.hypot(a.x-d.x,a.y-d.y)<62))return false;
    const s=c.stations.find(s=>s.room===a.world.active&&(Math.hypot(a.x-s.x,a.y-s.y)<95||(c.mode==='ferry'&&Math.hypot(a.x-(s.boatX??s.x),a.y-s.y)<95)));
    const far=c.mode==='ferry'&&c.stations.find(s=>s.room===a.world.active&&Math.hypot(a.x-s.endX,a.y-s.endY)<95);
    if(s||far){c.ride={station:s||far,t:0,x:a.x};a.vx=a.vy=0;a.ground=false;return true;}
    const o=a.objectives.find(o=>!o.done&&o.room===a.world.active&&Math.hypot(a.x-o.x,a.y-o.y)<100);
    if(o){a.note=COURSE_RULES[c.mode].verb;a.noteT=2;return true;}
    return false;
  }
  courseEscortBlocked(){
    const a=this.garden;if(a.course?.mode!=='escort'||!a.npc?.rescued)return false;
    return Math.sin(a.time*1.3)>.45&&!this.k('KeyS','ArrowDown');
  }
  updateCourseRide(dt){
    const a=this.garden,c=a.course,r=c?.ride;if(!r)return false;
    const s=r.station;
    if(this.k('Space')&&c.mode!=='ferry'){c.ride=null;a.vy=-420;return false;}
    if(c.mode==='ferry'){
      const dir=Number(this.k('KeyD','ArrowRight'))-Number(this.k('KeyA','ArrowLeft'));
      r.x=clamp(r.x+dir*235*dt,s.x,s.endX);s.boatX=r.x;a.x=r.x;a.y=s.y-7+Math.sin(a.time*1.4)*4;
    }else{
      r.t=Math.min(1,r.t+dt*225/Math.hypot(s.endX-s.x,s.endY-s.y));
      a.x=s.x+(s.endX-s.x)*r.t;a.y=s.y+(s.endY-s.y)*r.t;
    }
    a.vx=a.vy=0;a.ground=false;return true;
  }
  updateCourse(dt){
    const a=this.garden,c=a.course;if(!c)return;const room=a.world.rooms[a.world.active];
    const up=this.k('KeyW','ArrowUp'),down=this.k('KeyS','ArrowDown');
    if(c.mode==='pressure'){
      for(const b of c.belts)if(b.room===room.id&&a.ground&&a.x>b.x&&a.x<b.x+b.w&&!a.objectives.some(o=>!o.done&&o.room===room.id&&Math.abs(o.x-a.x)<85&&(up||down||o.progress>0)))worldMoveAxis(a,a.solids,b.dir*65*dt,'x');
      for(const p of c.pistons)if(p.room===room.id&&(a.time+p.phase)%4<1.25&&Math.abs(a.x-p.x)<35&&a.y>room.floor-105)this.gardenHurt();
    }
    if(c.mode==='escort'&&this.courseEscortBlocked()&&a.npc?.rescued&&Math.abs(a.npc.x-a.x)>210){a.note='The patrol has your companion pinned. Down shelters the crossing.';a.noteT=.3;}
    if(c.mode==='updraft'&&up){const v=c.vents.find(v=>v.room===room.id&&Math.abs(a.x-v.x)<v.w/2&&a.y>=v.y-15);if(v){a.y=Math.max(v.y-15,a.y-390*dt);a.vy=-130;a.ground=false;}}
    if(c.mode==='ferry'&&!c.ride&&a.x>room.x+room.w*.19&&a.x<room.x+room.w*.81&&a.y>room.floor-35&&!a.world.doors.some(d=>d.from===room.id&&Math.abs(d.x-a.x)<80))this.gardenHurt();
    for(const o of a.objectives){
      if(o.done||o.room!==room.id)continue;
      const near=Math.hypot(a.x-o.x,a.y-o.y)<80;
      if(c.mode==='scan'){
        if(near&&this.k('KeyJ'))o.progress=Math.min(1,o.progress+dt*.8);
        if(o.progress>=1)this.courseComplete(o);
      }else if(c.mode==='pressure'&&near){
        o.pressure=clamp(o.pressure+(up?.32:down?-.42:-.015)*dt,0,1);
        o.progress=Math.abs(o.pressure-o.targetPressure)<.085?o.progress+dt:Math.max(0,o.progress-dt*.5);
        if(o.progress>=.85)this.courseComplete(o);
      }else if(c.mode==='optics'&&near){
        o.angle=clamp(o.angle+(up?.8:down?-.8:0)*dt,-1.2,1.2);
        o.progress=Math.abs(o.angle-o.targetAngle)<.065?o.progress+dt:0;
        if(o.progress>=.65)this.courseComplete(o);
      }else if(c.mode==='escort'){
        if(near&&a.npc?.rescued&&a.npc.room===room.id&&Math.abs(a.npc.x-o.x)<110)o.progress+=dt;
        if(o.progress>=.65)this.courseComplete(o);
      }else if(['cable','rigging'].includes(c.mode)){
        if(near&&c.ride)o.progress+=dt*3;
        if(o.progress>=.2)this.courseComplete(o);
      }else if(c.mode==='ferry'){
        if(c.ride&&Math.abs(a.x-o.x)<65)o.progress+=dt*.6;
        if(o.progress>=1)this.courseComplete(o);
      }else if(c.mode==='breach'){
        const crossed=Number.isFinite(c.previousX)&&c.previousX!==a.x&&(c.previousX-o.x)*(a.x-o.x)<=0;
        if(crossed&&Math.abs(a.y-o.y)<80&&a.dash>0&&(a.time+o.room*.7)%3.6<1.5)this.courseComplete(o);
      }else if(c.mode==='updraft'){
        if(near&&this.k('KeyJ'))o.progress+=dt;
        if(o.progress>=.35)this.courseComplete(o);
      }
    }
  }
  drawCourseWorld(a){
    const c=this.ctx,q=a.course;if(!q)return;const room=a.world.active;
    for(const b of q.belts.filter(b=>b.room===room)){
      c.fillStyle='#202c31';c.fillRect(b.x,b.y-5,b.w,18);c.strokeStyle='#d7a76e';c.lineWidth=2;
      for(let x=b.x+((a.time*b.dir*50)%30);x<b.x+b.w;x+=30){c.beginPath();c.moveTo(x,b.y-2);c.lineTo(x+10*b.dir,b.y-8);c.stroke();}
    }
    for(const p of q.pistons.filter(p=>p.room===room)){
      const active=(a.time+p.phase)%4<1.25;c.fillStyle=active?'#ae6555':'#5e7478';c.fillRect(p.x-22,p.y-55,44,active?215:65);c.strokeStyle=active?'#e5a07a':'#c1b488';c.lineWidth=2;c.strokeRect(p.x-30,p.y+150,60,10);
    }
    for(const s of q.stations.filter(s=>s.room===room)){
      if(q.mode==='ferry'){
        const x=q.ride?.station===s?a.x:(s.boatX??s.x),y=s.y+16;
        c.fillStyle='#967b52';c.beginPath();c.moveTo(x-65,y);c.lineTo(x+65,y);c.lineTo(x+45,y+25);c.lineTo(x-45,y+25);c.closePath();c.fill();c.strokeStyle='#d4b780';c.lineWidth=3;c.stroke();
      }else{
        c.strokeStyle='#172e3c';c.lineWidth=8;c.beginPath();c.moveTo(s.x,s.y-50);c.lineTo(s.endX,s.endY-50);c.stroke();c.strokeStyle='#b3c8c3';c.lineWidth=2;c.stroke();
        for(const [x,y] of [[s.x,s.y],[s.endX,s.endY]]){c.fillStyle='#9d895a';c.fillRect(x-8,y-67,16,70);c.strokeStyle='#d8c897';c.beginPath();c.arc(x,y-60,14,0,TAU);c.stroke();}
        if(q.ride?.station===s){c.fillStyle='#c9ac72';c.fillRect(a.x-27,a.y-44,54,8);c.strokeStyle='#d1b783';c.lineWidth=2;c.strokeRect(a.x-25,a.y-44,50,64);}
      }
      if(Math.hypot(a.x-s.x,a.y-s.y)<110&&!q.ride)this.bigText(q.mode==='ferry'?'E · Board skiff':'E · Board carrier',s.x,s.y-88,11,'#f1d79e');
    }
    for(const v of q.vents.filter(v=>v.room===room)){
      c.strokeStyle='#b4ded088';c.lineWidth=2;for(let i=0;i<5;i++){const x=v.x-45+i*23;c.beginPath();for(let y=v.y;y<v.bottom;y+=16){const dx=Math.sin(y*.023+a.time*3+i)*8;if(y===v.y)c.moveTo(x+dx,y);else c.lineTo(x+dx,y);}c.stroke();}
      c.fillStyle='#7c9972';c.fillRect(v.x-65,v.bottom-12,130,12);this.bigText('↑ UPDRAFT',v.x,v.bottom-30,10,'#d9e4b4',false);
    }
    for(const o of a.objectives.filter(o=>o.room===room)){
      const near=Math.abs(a.x-o.x)<160,done=o.done;c.save();c.globalAlpha=done?.42:1;
      if(q.mode==='scan'){
        for(const dx of [-95,0,95]){c.fillStyle=dx===0&&near&&this.k('KeyJ')?'#e5d79d':'#78817e';c.fillRect(o.x+dx-13,o.y-24,26,32);c.fillStyle='#253c44';c.fillRect(o.x+dx-8,o.y-18,16,2);}
        if(near&&this.k('KeyJ')){c.strokeStyle='#e8d498';c.lineWidth=2;c.beginPath();c.arc(a.x,a.y-4,120,-2.8,-.35);c.stroke();}
      }else if(q.mode==='pressure'){
        c.strokeStyle='#d5b87c';c.lineWidth=4;c.beginPath();c.arc(o.x,o.y-12,26,0,TAU);c.moveTo(o.x-25,o.y-12);c.lineTo(o.x+25,o.y-12);c.moveTo(o.x,o.y-37);c.lineTo(o.x,o.y+13);c.stroke();
        c.fillStyle='#1c3037';c.fillRect(o.x-55,o.y-100,110,14);c.fillStyle='#ba9b5f';c.fillRect(o.x-55+110*(o.targetPressure-.085),o.y-100,110*.17,14);c.fillStyle='#e7f1da';c.fillRect(o.x-57+110*o.pressure,o.y-103,4,20);
      }else if(q.mode==='optics'){
        const x=o.x,y=o.y-170;c.strokeStyle='#708d9c';c.lineWidth=7;c.beginPath();c.moveTo(x,o.y+25);c.lineTo(x,y);c.stroke();
        c.strokeStyle='#f2dc99';c.lineWidth=2;c.beginPath();c.moveTo(x-100,y);c.lineTo(x,y);c.lineTo(x+Math.cos(o.angle)*220,y+Math.sin(o.angle)*220);c.stroke();
        c.strokeStyle='#bcf2e6';c.lineWidth=5;c.beginPath();c.moveTo(x-Math.cos(o.angle/2)*25,y-Math.sin(o.angle/2)*25);c.lineTo(x+Math.cos(o.angle/2)*25,y+Math.sin(o.angle/2)*25);c.stroke();c.strokeStyle=Math.abs(o.angle-o.targetAngle)<.065?'#e8c97d':'#7d9fac';c.lineWidth=3;c.beginPath();c.arc(o.receiver.x,o.receiver.y,15,0,TAU);c.stroke();
      }else if(q.mode==='escort'){
        c.fillStyle='#d9c28022';c.beginPath();c.moveTo(o.x,o.y-200);c.lineTo(o.x-90,o.y+25);c.lineTo(o.x+90,o.y+25);c.fill();c.fillStyle='#e2d5a0';c.fillRect(o.x-10,o.y-200,20,9);
      }else if(q.mode==='ferry'){
        for(let i=0;i<3;i++){c.fillStyle=done?'#527e80':'#d1d7bb';c.fillRect(o.x-28+i*23,o.y-23,13,27);c.beginPath();c.arc(o.x-21+i*23,o.y-30,6,0,TAU);c.fill();}c.fillStyle='#74654f';c.fillRect(o.x-60,o.y+18,120,12);
      }else if(q.mode==='breach'){
        const open=(a.time+o.room*.7)%3.6<1.5;c.strokeStyle=open?'#dbebd6':'#cf7995';c.lineWidth=5;c.strokeRect(o.x-26,o.y-100,52,120);c.fillStyle=open?'#c8e9d42b':'#d34d763f';c.fillRect(o.x-23,o.y-97,46,114);this.bigText(done?'REFUSED':open?'BREACH':'WAIT',o.x,o.y-125,10,open?'#dceac9':'#efb0b6',false);
      }else{
        c.strokeStyle='#dfc78b';c.lineWidth=3;c.beginPath();c.arc(o.x,o.y,22,0,TAU);c.stroke();c.beginPath();c.moveTo(o.x-12,o.y);c.lineTo(o.x+12,o.y);c.moveTo(o.x,o.y-12);c.lineTo(o.x,o.y+12);c.stroke();
      }
      c.restore();
      if(!done&&near){c.fillStyle='#0b1d27ed';c.fillRect(o.x-100,o.y-64,200,6);c.fillStyle='#e2c482';c.fillRect(o.x-100,o.y-64,200*Math.min(1,o.progress),6);}
    }
  }
