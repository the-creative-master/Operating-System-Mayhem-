// No scatter-pass platforms. Every elevated surface belongs to the actual route
// and has a visible structural purpose: cliff boardwalk, branch or bridge.
function expandBespokeRoute(m){
 if(m.ch3Mode==='house')return m;
 if(m.key==='opening'){
  const xs=[240,470,720,610,850,1110,1000,1240,1500,1770];
  m.platforms=[];
  m.objectives.forEach((o,i)=>{o.x=xs[i];m.platforms.push({x:xs[i]-(i===0?240:130),y:o.y+35,w:i===9?650:i===0?450:300,material:'boardwalk'});});
  m.exit={x:2020,y:622};m.width=2450;m.route=m.objectives.map(o=>({x:o.x,y:o.y+17}));
  m.checkpoints=[{...m.spawn},...[3,6,9].map(i=>({x:xs[i],y:m.objectives[i].y+17}))];
  m.landscape='cliff';
 }
 if(m.key==='sys6'||m.key==='slack'){
  m.landscape='cliff';for(const f of m.platforms)f.material=f.bridge?'bridge':'boardwalk';
 }
 if(m.key==='tree'){
  const positions=[560,860,1130,900,620,340,600,880,1150,930,650,920];
  const branches=m.platforms.filter(f=>f.fragile!==undefined);
  branches.forEach((f,i)=>{f.x=positions[i];});
  m.route=[{x:750,y:1732},...branches.map(f=>({x:f.x+f.w/2,y:f.y-18})),{...m.exit}];
  m.checkpoints=[{...m.spawn},...branches.filter(f=>!f.fragile).map(f=>({x:f.x+f.w/2,y:f.y-18}))];
 }
 if(m.key==='w1'){
  m.landscape='forest';m.kind='ascent';
  const ground=[[0,570,850],[960,570,630],[1700,570,680],[2500,570,900]];
  const canopy=[[430,475,230],[640,385,230],[860,285,350],[1160,375,240],[1430,470,250],[1740,475,250],[1970,380,240],[2170,290,300],[2440,385,240],[2700,475,240]];
  m.platforms=[...ground.map(([x,y,w])=>({x,y,w,material:'ground'})),...canopy.map(([x,y,w])=>({x,y,w,material:'canopy'}))];
  m.objectives[0].x=1020;m.objectives[0].y=250;m.objectives[1].x=2280;m.objectives[1].y=255;
  m.route=canopy.map(f=>({x:f[0]+f[2]/2,y:f[1]-18}));m.route.push({...m.exit});
 }
 if(['w31','msdos'].includes(m.key))for(const f of m.platforms)f.material=f.bridge?'bridge':'ground';
 m.routeIdentity={name:m.title,alternatives:0,bespoke:true};return m;
}
function drawBespokeLandscape(g,a){
 if(!a.landscape)return false;
 const c=g.ctx,forest=a.landscape==='forest';
 const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,forest?'#122b30':'#152d42');sky.addColorStop(1,forest?'#698979':'#92a7a2');c.fillStyle=sky;c.fillRect(0,0,W,H);
 // Distant scenery has low contrast; playable timber is warm and much brighter.
 c.save();c.translate(-a.cam*.16,-(a.camY||0)*.08);c.fillStyle=forest?'#32534b':'#4c6570';
 for(let x=-800;x<a.width+W;x+=780){c.beginPath();c.moveTo(x,800);c.lineTo(x+200,180);c.lineTo(x+400,360);c.lineTo(x+660,110);c.lineTo(x+1000,800);c.fill();}c.restore();
 c.save();c.translate(-a.cam,-(a.camY||0));
 if(forest){
  for(const x of [80,510,970,1500,1900,2330,2820,3260]){
   svgArt(c,'ancient-tree',x-100,80,340,570);
   c.fillStyle='#94b09925';c.beginPath();c.ellipse(x+70,550,140,20,0,0,TAU);c.fill();
  }
 }else{
  c.fillStyle='#344850';c.beginPath();c.moveTo(-200,0);c.lineTo(a.width+300,0);c.lineTo(a.width+300,(a.height||720)+300);c.lineTo(-200,(a.height||720)+300);c.closePath();c.fill();
  // Broad geological facets, never drawn over the walking surfaces.
  for(let x=-180;x<a.width+200;x+=390){
   c.fillStyle=x%780?'#3d5358':'#2d414a';c.beginPath();c.moveTo(x,0);c.lineTo(x+140,0);c.lineTo(x+275,(a.height||720)+150);c.lineTo(x-90,(a.height||720)+150);c.closePath();c.fill();
   c.strokeStyle='#8aa2a020';c.lineWidth=2;for(let y=150;y<(a.height||720)+200;y+=210){c.beginPath();c.moveTo(x,y);c.lineTo(x+230,y+35);c.lineTo(x+350,y+14);c.stroke();}
  }
  // Sparse rooted plants, not a grass tile pasted onto every surface.
  for(const [x,y] of [[-60,1100],[2080,460],[1780,890]])svgArt(c,'ancient-tree',x,y,250,460);
 }
 c.restore();return true;
}
function drawBespokeSurface(g,a,f){
 if(!f.material)return false;const c=g.ctx;
 if(f.material==='ground'){
  c.fillStyle='#34483c';c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.x+f.w,f.y);c.lineTo(f.x+f.w+30,f.y+160);c.lineTo(f.x-30,f.y+160);c.closePath();c.fill();
  c.fillStyle='#987f59';c.fillRect(f.x,f.y,f.w,5);c.fillStyle='#beaa7b';c.fillRect(f.x+10,f.y+1,f.w-20,2);
  return true;
 }
 const canopy=f.material==='canopy',bridge=f.material==='bridge';
 // Timber fascia, individual deck boards and rock/tree anchor brackets.
 c.fillStyle=canopy?'#66513a':'#554536';c.fillRect(f.x,f.y,f.w,19);
 c.fillStyle='#c4a16b';c.fillRect(f.x,f.y,f.w,5);c.fillStyle='#87704d';c.fillRect(f.x,f.y+5,f.w,4);
 c.strokeStyle='#302c28';c.lineWidth=1;for(let x=f.x+15;x<f.x+f.w;x+=23){c.beginPath();c.moveTo(x,f.y+1);c.lineTo(x-3,f.y+18);c.stroke();}
 for(const x of [f.x+24,f.x+f.w-24]){
  c.strokeStyle='#4b3d32';c.lineWidth=9;c.beginPath();c.moveTo(x,f.y+15);c.lineTo(x+(x<f.x+f.w/2?32:-32),f.y+67);c.stroke();
  c.strokeStyle='#948068';c.lineWidth=3;c.beginPath();c.arc(x,f.y+12,4,0,TAU);c.stroke();
 }
 // A rear handrail makes the route read as one maintained mountain/forest walk.
 c.strokeStyle='#70604a';c.lineWidth=4;
 for(let x=f.x+15;x<f.x+f.w;x+=100){c.beginPath();c.moveTo(x,f.y);c.lineTo(x,f.y-47);c.stroke();}
 c.strokeStyle=bridge?'#d1bd88':'#a99470';c.lineWidth=2;c.beginPath();c.moveTo(f.x+15,f.y-43);c.quadraticCurveTo(f.x+f.w/2,f.y-31,f.x+f.w-15,f.y-43);c.stroke();
 return true;
}
function nextRouteDestination(g){
 const a=g.garden;if(!a)return null;
 let objective=a.objectives.find(o=>!o.done&&!o.stolenNote)||a.objectives.find(o=>!o.done);
 if(a.world){
  if(a.npc&&!a.npc.rescued)objective={...a.npc,label:'Speak to your companion',instruction:'E / Use to begin the escort'};
  if(!objective&&a.mini&&!a.mini.dead)objective={...a.mini,label:'Clear the departure guard',instruction:'J / Pulse · Use the cover'};
  const targetRoom=objective?.room??a.world.exitRoom;
  if(targetRoom!==a.world.active){
   const queue=[{room:a.world.active,path:[]}],seen=new Set([a.world.active]);
   while(queue.length){const n=queue.shift();if(n.room===targetRoom)return {...n.path[0],label:objective?.label||'District departure',instruction:'Door to '+n.path[0].label};
    for(const d of a.world.doors.filter(d=>d.from===n.room&&(d.requires===null||a.objectives[d.requires]?.done)))if(!seen.has(d.to)){seen.add(d.to);queue.push({room:d.to,path:[...n.path,d]});}
   }
   const locked=a.world.doors.find(d=>d.from===a.world.active&&d.requires!==null&&!a.objectives[d.requires]?.done);
   if(locked)return {...locked,label:'Locked return door',instruction:a.objectives[locked.requires].label};
  }
  if(objective&&a.course){
   if(['cable','rigging','ferry'].includes(a.course.mode)&&!a.course.ride){const s=a.course.stations.find(s=>s.room===a.world.active);if(s)return {...s,label:objective.label,instruction:a.course.mode==='ferry'?'E boards the skiff · Left / Right rows':'E boards the aerial carrier'};}
   return {...objective,instruction:objective.instruction||'Stay together at the departure'};
  }
  if(objective){const l=a.ladders.find(l=>l.room===a.world.active&&Math.abs(l.x-objective.x)<3);return {...objective,instruction:l&&a.y>objective.y+60?'W / Up · Climb the highlighted ladder':objective.instruction||(objective.type==='record'?'Walk to the recovery page':'E / Use to inspect')};}
  if(a.npc&&Math.abs(a.npc.x-a.exit.x)>=150)return {...a.npc,label:'Bring your companion to the departure',instruction:'Stay close so they can follow'};
 }
 const target=objective||a.exit;return {...target,label:objective?.label||(a.story==='sys6'?'The far cliff':'Continue the journey'),instruction:a.world?'E / Use at the departure':a.story==='sys6'&&!objective?'Jump right off the cliff toward the water':a.story==='tree'?'Follow the branches toward the canopy':'Follow the maintained trail'};
}
function drawRouteDirection(g,a){
 if(a.dialogue||a.falling||a.sequence||a.mash||a.noteT>0)return;
 const target=nextRouteDestination(g);if(!target)return;const c=g.ctx;
 c.fillStyle='#091a25ed';g.roundRect(278,116,724,47,8);c.fill();
 c.fillStyle='#b99b64';c.fillRect(278,126,3,26);
 const dx=target.x-a.x,dy=target.y-a.y,arrow=Math.abs(dy)>Math.abs(dx)*.7?(dy<0?'↑':'↓'):dx<0?'←':'→';
 g.fitBattleText('NEXT  '+arrow+'  '+target.label,W/2,132,690,g.save.mobileControls?19:12,'#eed8ab');
 g.fitBattleText(target.instruction,W/2,153,690,g.save.mobileControls?16:10,'#b5c9c7');
}
