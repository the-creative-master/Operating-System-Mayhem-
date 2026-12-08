// The editable room graph is compiled into the standalone HTML by embed-world.cjs.
// Doors change rooms explicitly; rendered walls, floors and ceilings ARE collision geometry.
function makeAuthoredWorld(key){
 const plan=WORLD_ROUTES[key];if(!plan)return null;
 const entry=JOURNEY_CHAPTERS[key],m={key,title:entry[0],kind:entry[1],index:BOSS_INDEX[key]||0,v:0,routeVersion:6,
  palette:['#111e2a','#354958','#b8d9d2'],platforms:[],solids:[],ladders:[],objectives:[],enemies:[],hazards:[],checkpoints:[],echoes:[],shots:[],cover:[],movers:[],intro:[entry[2],entry[3]],outro:[entry[4]],direction:1};
 const sizes={atrium:[1100,620],pit:[1020,720],loft:[880,580],shelves:[1000,640],shaft:[700,780],bridge:[1180,580],split:[1080,650],gallery:[1180,540],garden:[1100,600]};
 const rooms=plan.rooms.map((r,i)=>{const [w,h]=sizes[r.shape];return {...r,id:i,x:r.x*1500+100,y:r.y*900+100,w,h,floor:r.y*900+100+h};});
 m.world={rooms,links:plan.links,doors:[],active:0,visited:[0],theme:plan.theme};
 for(const r of rooms){
  m.solids.push({x:r.x-24,y:r.y,w:24,h:r.h+26},{x:r.x+r.w,y:r.y,w:24,h:r.h+26},{x:r.x,y:r.floor,w:r.w,h:26});
  if(r.shape!=='garden'&&r.shape!=='bridge')m.solids.push({x:r.x-24,y:r.y-20,w:r.w+48,h:20});
  m.platforms.push({x:r.x,y:r.floor,w:r.w,worldFloor:true});
  const shelf=(x,up,w)=>{const f={x:r.x+x,y:r.floor-up,w,oneWay:true,room:r.id};m.platforms.push(f);m.ladders.push({x:f.x+w*.5,y:f.y,bottom:r.floor,room:r.id});return f;};
  if(r.shape==='shaft'){shelf(30,150,250);shelf(340,300,280);shelf(60,460,260);shelf(330,610,280);}
  if(r.shape==='shelves'){shelf(80,145,320);shelf(580,270,330);shelf(320,420,310);}
  if(r.shape==='loft'){shelf(400,155,420);shelf(80,315,330);}
  if(r.shape==='pit'){shelf(60,170,260);shelf(380,310,300);shelf(730,170,240);}
  if(r.shape==='atrium'){shelf(60,170,280);shelf(r.w-360,170,300);shelf(r.w*.5-130,340,280);}
  if(r.shape==='split'){shelf(100,140,330);shelf(640,290,350);shelf(80,430,400);}
  if(r.shape==='bridge'){shelf(340,140,500);shelf(60,290,260);}
  if(r.shape==='gallery'){shelf(480,160,330);shelf(820,290,260);}
  if(r.shape==='garden'){shelf(560,110,300);shelf(230,240,280);}
  m.checkpoints.push({x:r.x+150,y:r.floor-18,room:r.id});
 }
 plan.links.forEach(([ai,bi],id)=>{
  for(const [from,to] of [[ai,bi],[bi,ai]]){
   const r=rooms[from],slots=plan.links.filter(e=>e.includes(from)),slot=slots.findIndex(e=>e[0]===ai&&e[1]===bi);
   const x=r.x+70+(r.w-140)*(slots.length===1?.5:slot/(slots.length-1));
   const gate=plan.unlock?.edge;const requires=gate&&gate.includes(ai)&&gate.includes(bi)?plan.unlock.objective:null;
   m.world.doors.push({id,from,to,x,y:r.floor-18,label:rooms[to].name,requires});
  }
 });
 const original=CAMPAIGN.routes[key]?.records||[];const chapter=storyChapterFor(key);
 const labelDefaults={relay:['Connect the first circuit','Connect the second circuit','Complete the return circuit'],canal:['Release the inlet','Release the outlet'],sanctuary:['Restore the first inscription','Restore the second inscription']};
 plan.items.forEach((room,i)=>{
  const r=rooms[room],ledges=m.platforms.filter(f=>f.room===room),f=ledges[(i+room)%ledges.length];
  m.objectives.push({x:f.x+f.w*.5,y:f.y-35,type:m.kind==='archive'?'record':m.kind==='canal'?'valve':m.kind==='relay'?'relay':'name',
   label:original[i]?.label||(chapter?.gate===key?chapter.labels[i]:null)||labelDefaults[m.kind]?.[i]||['Release the local lock','Preserve the recovery log','Restore the return signal'][i%3],
   text:original[i]?.text||'This district is connected by hand. The route back remains available.',done:false,room});
 });
 const home=rooms[0],end=rooms[plan.exit];m.spawn={x:home.x+170,y:home.floor-18};m.exit={x:end.x+end.w*.66,y:end.floor-18};
 m.width=Math.max(...rooms.map(r=>r.x+r.w))+100;m.height=Math.max(...rooms.map(r=>r.floor))+110;
 m.mission='Explore the district · W/S ladders · E marked doors · Find the mechanisms and return paths';
 m.world.exitRoom=plan.exit;
 if(m.kind==='escort')m.npc={x:home.x+300,y:home.floor-20,rescued:false,room:0};
 const safe=key==='arch'||key==='omni'||m.kind==='sanctuary'||key==='concertDoor';
 if(!safe)rooms.forEach((r,i)=>{
  if(i===0||i===plan.exit)return;
  const x=r.x+r.w*.5;m.enemies.push({type:i%2?'sentry':'charger',x,y:r.floor-20,home:x,min:x-90,max:x+90,hp:2,hitT:0,t:1.5,state:'idle',atkT:1.5,dead:false,room:i});
  if(['blackout','relay'].includes(m.kind))m.hazards.push({x:r.x+r.w*.68,y:r.floor-300,w:14,h:300,phase:i*.8,period:4.4,on:1.25,room:i});
 });
 const mini=JOURNEY_MINIBOSSES[key];
 if(mini){const x=end.x+end.w*.72;m.mini={...mini,maxHp:mini.hp,x,y:end.floor-30,home:x,min:end.x+200,max:end.x+end.w-100,state:'idle',t:.7,hitT:0,active:false,dead:false,aim:0,dir:1,room:end.id};m.exit.x=end.x+end.w*.9;m.cover.push({x:x-240,y:end.floor-64,w:44,h:64,hp:2,room:end.id});}
 if(m.kind==='pursuit'){m.wall=home.x-400;m.world.pursuit=true;}
 if(key==='fedora'){const r=rooms[0];m.movers.push({x:r.x+290,y:r.floor-130,baseY:r.floor-130,w:125,travel:65,room:0});}
 m.echoes=rooms.map(r=>({x:r.x+230,y:r.floor-45,room:r.id,text:r.name+' · '+entry[3]}));
 decorateCampaignJourney(m);m.routeVersion=6;m.landmarks=[];
 return applyRoomDesigns(applyCampaignCourse(m));
}

// Swept AABB substeps prevent dashing through a facade or snapping through a ceiling.
function worldOverlaps(a,b){return a.x+14>b.x&&a.x-14<b.x+b.w&&a.y+18>b.y&&a.y-18<b.y+b.h;}
function worldMoveAxis(a,solids,delta,axis){
 a[axis]+=delta;
 for(const b of solids)if(worldOverlaps(a,b)){
  if(axis==='x'){a.x=delta>0?b.x-14:b.x+b.w+14;a.vx=0;}
  else{a.y=delta>0?b.y-18:b.y+b.h+18;if(delta>0)a.ground=true;a.vy=0;}
 }
}
