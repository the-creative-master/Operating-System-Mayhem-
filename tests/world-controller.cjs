// Shared browser/headless traversal controller. Only ordinary inputs and E interactions.
// Uses the authored graph as a route planner, never writes player coordinates.
function walkWorld(g,onRoom){
 const a=g.garden,w=a.world;
 const assert=globalThis.__worldAssert||((ok,msg)=>{if(!ok)throw Error(msg);});
 const tick=()=>{a.inv=999;g.update(1/60);};
 const clearTalk=()=>{let n=0;while(g.garden===a&&a.dialogue&&n++<30)g.gardenInteract();};
 clearTalk();
 function settle(){
  g.keys.clear();let n=0;
  while(!a.ground&&n++<500){const l=a.ladders.find(l=>l.room===w.active&&Math.abs(a.x-l.x)<35&&a.y+18>=l.y-8&&a.y-18<=l.bottom);if(l)g.keys.add('KeyS');tick();}
  g.keys.clear();
 }
 function floor(){
  const r=w.rooms[w.active];let n=0;
  if(a.course?.mode==='ferry'&&a.ground)return; // dry piers are valid door-height footing
  while(a.y<r.floor-20&&n++<600){
   g.keys.clear();const l=a.ladders.filter(l=>l.room===w.active&&Math.abs(a.x-l.x)<35&&a.y+18>=l.y-8&&a.y-18<=l.bottom+1)[0];
   if(l)g.keys.add('KeyS');else g.keys.add('KeyD');tick();
  }g.keys.clear();assert(n<600,a.key+' cannot descend '+r.name);
 }
 function moveX(x){let n=0;g.keys.clear();while(Math.abs(a.x-x)>6&&n++<1600){g.keys.clear();if(!(a.npc?.rescued&&Math.abs(a.npc.x-a.x)>230))g.keys.add(x>a.x?'KeyD':'KeyA');g.keys.add('KeyJ');if(a.course?.mode==='escort')g.keys.add('KeyS');tick();clearTalk();}g.keys.clear();assert(n<1600,a.key+' blocked walking to '+x+' from '+a.x);}
 function useDoor(d){floor();moveX(d.x);let wait=0;while(a.npc?.rescued&&Math.abs(a.npc.x-a.x)>175&&wait++<400)tick();g.gardenInteract();let n=0;while(w.travel&&n++<60)tick();assert(w.active===d.to,a.key+' door failed '+d.label+' @ '+a.x+','+a.y+' expected '+d.x+','+d.y+' note '+a.note+' ride '+!!a.course?.ride+' room '+w.active+'->'+d.to);if(onRoom)onRoom(w.active);}
 function gotoRoom(id){
  if(w.active===id)return;
  const q=[{id:w.active,path:[]}],seen=new Set([w.active]);let path;
  while(q.length){const n=q.shift();if(n.id===id){path=n.path;break;}for(const d of w.doors.filter(d=>d.from===n.id&&(d.requires===null||a.objectives[d.requires]?.done)))if(!seen.has(d.to)){seen.add(d.to);q.push({id:d.to,path:[...n.path,d]});}}
  assert(path,a.key+' disconnected room '+id);for(const d of path)useDoor(d);
 }
 if(a.npc&&!a.npc.rescued){moveX(a.npc.x);g.gardenInteract();clearTalk();}
 function completeCourseObjective(o){
  const mode=a.course.mode;gotoRoom(o.room);floor();
  if(['cable','rigging','ferry'].includes(mode)){
   const station=a.course.stations.find(s=>s.room===w.active);moveX(station.x);g.gardenInteract();assert(a.course.ride,a.key+' cannot board '+mode);
   let n=0;while(!o.done&&n++<1600){g.keys.clear();if(mode==='ferry'&&Math.abs(a.x-o.x)>20)g.keys.add(a.x<o.x?'KeyD':'KeyA');g.keys.add('KeyJ');tick();}g.keys.clear();assert(o.done,a.key+' carrier goal failed');
   if(mode==='ferry'){while(a.x<station.endX-10&&n++<2000){g.keys.add('KeyD');tick();}g.keys.clear();g.gardenInteract();}else{while(a.course.ride?.t<1&&n++<2000)tick();g.gardenInteract();}
   return;
  }
  moveX(mode==='breach'?o.x-135:o.x);let n=0;
  while(!o.done&&n++<1800){
   g.keys.clear();
   if(mode==='scan')g.keys.add('KeyJ');
   if(mode==='pressure'){if(o.pressure<o.targetPressure-.01)g.keys.add('KeyW');else if(o.pressure>o.targetPressure+.02)g.keys.add('KeyS');}
   if(mode==='optics'){if(o.angle<o.targetAngle-.015)g.keys.add('KeyW');else if(o.angle>o.targetAngle+.015)g.keys.add('KeyS');}
   if(mode==='escort')g.keys.add('KeyS');
   if(mode==='updraft'){if(a.y>o.y-12)g.keys.add('KeyW');g.keys.add('KeyJ');}
   if(mode==='breach'){
    const open=(a.time+o.room*.7)%3.6<1.15;
    if(open&&a.dashCd<=0){a.face=a.x<o.x?1:-1;g.keys.add(a.face>0?'KeyD':'KeyA');g.keys.add('ShiftLeft');}
    else if(a.dash<=0&&Math.abs(a.x-o.x)<90)g.keys.add(a.x<o.x?'KeyA':'KeyD');
   }
   tick();clearTalk();
  }
  g.keys.clear();assert(o.done,a.key+' '+mode+' objective failed at '+a.x+','+a.y+' progress '+o.progress);
 }
 for(const o of a.objectives){if(o.done)continue;if(a.course){completeCourseObjective(o);continue;}gotoRoom(o.room);floor();moveX(o.x);
  const ladder=a.ladders.find(l=>l.room===w.active&&Math.abs(l.x-o.x)<2);assert(ladder,a.key+' missing objective ladder');
  let n=0;while(a.y>o.y+20&&n++<600){g.keys.clear();g.keys.add('KeyW');tick();}g.keys.clear();g.gardenInteract();clearTalk();assert(o.done,a.key+' inaccessible objective '+o.label+' @ '+a.x+','+a.y);
 }
 gotoRoom(w.exitRoom);floor();
 if(a.mini&&!a.mini.dead){
  const e=a.mini;let n=0;while(!e.dead&&n++<1800){g.keys.clear();if(Math.abs(e.x-a.x)>73)g.keys.add(e.x>a.x?'KeyD':'KeyA');a.face=e.x>a.x?1:-1;g.keys.add('KeyJ');tick();}g.keys.clear();assert(e.dead,a.key+' miniboss not defeated');
 }
 moveX(a.exit.x);
 if(a.npc?.rescued){let n=0;while(Math.abs(a.npc.x-a.exit.x)>130&&n++<400)tick();}
 assert(g.journeyReady(),a.key+' route incomplete');g.gardenInteract();assert(a.ending,a.key+' no departure');clearTalk();g.keys.clear();
}
module.exports={walkWorld};
