// Chapter-specific physical courses. Coordinates are authored per route/room,
// in room-local thousandths horizontally and actual pixels vertically.
const CAMPAIGN_COURSES={
 annexLanding:{mode:'scan',ledges:[[],[[110,95,260]],[[540,115,300],[240,220,220]],[[200,80,530]]],goals:[.72,.29]},
 w2k:{mode:'scan',ledges:[[[160,90,270]],[[600,110,260],[300,215,240]],[[80,120,340]],[[180,95,250],[510,200,330]],[]],goals:[.24,.79]},
 wxp:{mode:'scan',ledges:[[[530,85,330]],[[160,110,250],[510,210,300]],[],[[110,100,560]],[[480,120,350]]],goals:[.68,.32]},
 cheetah:{mode:'scan',ledges:[[[220,90,410]],[],[[100,100,250],[460,205,320]],[[550,95,280]],[[160,115,330]]],goals:[.64,.35]},
 foundryGate:{mode:'pressure',ledges:[[[80,85,300]],[[450,120,400]],[[170,100,350],[570,205,290]],[]],goals:[.58,.28],belt:1},
 gentoo:{mode:'pressure',ledges:[[],[[110,110,240],[480,210,320]],[[500,90,340]],[[170,120,360]],[[350,85,360]]],goals:[.67],belt:-1},
 fedora:{mode:'pressure',ledges:[[[130,110,350]],[[520,90,320]],[],[[100,100,280],[440,205,320]],[[250,120,430]]],goals:[.31,.7],belt:1},
 srv2003:{mode:'pressure',ledges:[[[400,110,360]],[],[[190,95,330]],[[90,110,280],[460,210,360]],[[310,100,450]]],goals:[.7,.3,.66],belt:-1},
 neighborGate:{mode:'escort',ledges:[[],[[550,80,280]],[[140,95,320]],[[300,90,400]]],goals:[.72,.33]},
 ubuntu4:{mode:'escort',ledges:[[[150,80,300]],[[520,95,330]],[],[[160,110,300],[540,205,300]],[]],goals:[.68,.3]},
 tiger:{mode:'escort',ledges:[[],[[300,100,350]],[[540,110,300]],[[140,85,320]],[[100,110,250],[470,205,320]]],goals:[.7,.32]},
 wvista:{mode:'escort',ledges:[[[120,100,300]],[[480,110,350]],[[240,90,470]],[],[[150,110,280],[510,215,310]]],goals:[.64,.36]},
 glassGate:{mode:'optics',ledges:[[[160,90,310]],[[500,105,320]],[[200,120,400]],[]],goals:[.3,.7,.42],angles:[-.65,.55,-.25]},
 leopard:{mode:'optics',ledges:[[],[[150,110,330]],[[560,95,300]],[[300,120,380]],[[100,100,300],[500,210,350]]],goals:[.34,.7],angles:[.45,-.6]},
 mint:{mode:'optics',ledges:[[[420,80,350]],[],[[150,100,390]],[[520,105,300]],[[230,90,430]]],goals:[.64,.32],angles:[-.35,.7]},
 snowl:{mode:'optics',ledges:[[],[[150,110,300]],[[450,120,350]],[[110,85,330]],[[520,95,320]],[[250,110,400]]],goals:[.34,.68],angles:[.6,-.45]},
 broadcastGate:{mode:'cable',ledges:[[[600,260,300]],[[550,250,350]],[[570,270,330]],[[560,250,340]]],goals:[.72,.72]},
 w7:{mode:'cable',ledges:[[[570,250,330]],[[600,270,290]],[[570,260,330]],[[550,250,360]],[[600,270,300]]],goals:[.72,.72,.72]},
 w8:{mode:'cable',ledges:[[[600,250,300]],[[560,260,340]],[[590,270,310]],[[550,250,350]],[[580,260,320]]],goals:[.72,.72]},
 kali:{mode:'cable',ledges:[[[560,250,340]],[[590,260,310]],[[570,270,330]],[[600,250,300]],[[550,260,350]]],goals:[.72,.72]},
 tideGate:{mode:'ferry',ledges:[[[0,22,180],[820,22,180]],[[0,22,180],[820,22,180]],[[0,22,180],[820,22,180]],[[0,22,180],[820,22,180]],[[0,22,180],[820,22,180]]],goals:[.79,.75]},
 w10:{mode:'ferry',ledges:[[[0,25,170],[830,25,170]],[[0,25,200],[800,25,200]],[[0,25,180],[820,25,180]],[[0,25,170],[830,25,170]],[[0,25,190],[810,25,190]]],goals:[.73,.79,.76]},
 catalina:{mode:'ferry',ledges:[[[0,25,200],[800,25,200]],[[0,25,160],[840,25,160]],[[0,25,190],[810,25,190]],[[0,25,180],[820,25,180]],[[0,25,170],[830,25,170]]],goals:[.74,.79]},
 bigsur:{mode:'ferry',ledges:[[[0,25,180],[820,25,180]],[[0,25,170],[830,25,170]],[[0,25,200],[800,25,200]],[[0,25,170],[830,25,170]],[[0,25,190],[810,25,190]]],goals:[.78,.74]},
 boundaryGate:{mode:'breach',ledges:[[[140,100,280]],[[510,105,310]],[[200,115,330]],[]],goals:[.67,.32]},
 monterey:{mode:'breach',ledges:[[],[[100,110,320]],[[530,100,310]],[[250,120,410]],[[170,90,320]]],goals:[.7,.34]},
 w11:{mode:'breach',ledges:[[[450,100,350]],[[160,110,330]],[],[[510,105,320]],[[150,95,380]],[[300,100,400]]],goals:[.68,.34]},
 server2025:{mode:'breach',ledges:[[],[[170,100,310]],[[510,115,330]],[[140,110,350]],[[400,100,360]]],goals:[.7,.35]},
 rootGate:{mode:'updraft',ledges:[[[520,210,330]],[[510,280,350]],[[540,260,330]],[[500,300,380]]],goals:[.65,.68]},
 sequoia:{mode:'updraft',ledges:[[[520,240,350]],[[500,300,360]],[[550,330,330]],[[510,260,350]],[[520,310,350]],[[500,280,380]]],goals:[.65,.67]},
 tahoe:{mode:'updraft',ledges:[[[500,250,360]],[[530,310,350]],[[510,330,350]],[[500,290,360]],[[540,310,330]],[[510,270,370]]],goals:[.68,.65]},
 concertDoor:{mode:'rigging',ledges:[[[590,250,310]],[[570,270,330]],[[550,260,350]],[[580,250,320]],[[560,260,340]]],goals:[.72,.72]}
};
const COURSE_RULES={
 scan:{title:'INVESTIGATION',verb:'Hold Pulse / J to reveal and preserve the original',hint:'Search the archive with the inspection lamp. Copies do not count.'},
 pressure:{title:'THE WORKING FOUNDRY',verb:'Hold Up / Down to turn the wheel; hold the pressure in brass',hint:'Conveyors carry you. Read the piston warning before crossing.'},
 escort:{title:'THE PEOPLE INSIDE',verb:'Bring your companion into the refuge light',hint:'Stay together. Down shelters both of you from the patrol sweep.'},
 optics:{title:'THE LIGHT EXCHANGE',verb:'Up / Down rotates the mirror. Hold the beam on its receiver',hint:'Trace the reflected light, not a numbered switch sequence.'},
 cable:{title:'THE BROADCAST SKYWAY',verb:'E boards the carrier. Jump releases the cable',hint:'Ride the aerial line through each relay. Fight while suspended.'},
 ferry:{title:'THE FLOOD EVACUATION',verb:'E boards the skiff; Left / Right rows; E disembarks',hint:'Bring the boat beside the stranded group and wait to load them.'},
 breach:{title:'THE REFUSAL CORRIDOR',verb:'Dash through the forged seal while its scanner is open',hint:'An amber sweep warns you; the pale opening is your breach window.'},
 updraft:{title:'THE ROOT RESERVOIR',verb:'Hold Up inside an updraft; Pulse disconnects the high root',hint:'Ride the reservoir vents onto the root balconies. No ladder chain.'},
 rigging:{title:'THE LAST RIGGING',verb:'E boards the stage carriage; ride through the lighting bridge',hint:'Secure the evidence above the stage, then descend to the curtain.'}
};
function applyCampaignCourse(m){
 const spec=CAMPAIGN_COURSES[m.key];if(!spec)return m;
 const mode=spec.mode;m.course={mode,title:COURSE_RULES[mode].title,stations:[],vents:[],belts:[],pistons:[]};m.routeVersion=7;
 m.platforms=m.platforms.filter(f=>f.worldFloor);m.ladders=[];m.movers=[];m.hazards=[];m.echoes=[];m.world.pursuit=false;delete m.wall;
 if(mode!=='escort')delete m.npc;
 else if(!m.npc){const r=m.world.rooms[0];m.npc={x:r.x+300,y:r.floor-20,rescued:false,room:0};}
 if(['scan','optics','ferry','updraft','rigging'].includes(mode))m.enemies=[];
 for(const r of m.world.rooms){
  for(const [x,up,w] of spec.ledges[r.id]||[])m.platforms.push({x:r.x+x/1000*r.w,y:r.floor-up,w:w/1000*r.w,oneWay:true,room:r.id,course:true});
  if(mode==='pressure'){
   m.course.belts.push({x:r.x+r.w*.18,y:r.floor,w:r.w*.64,dir:spec.belt,room:r.id});
   m.course.pistons.push({x:r.x+r.w*.48,y:r.floor-160,w:44,h:160,phase:r.id*.73,room:r.id});
  }
  if(['cable','rigging'].includes(mode)){
   const f=m.platforms.filter(f=>f.room===r.id).at(-1);
   m.course.stations.push({x:r.x+r.w*.23,y:r.floor-18,endX:r.x+r.w*.72,endY:f.y-18,room:r.id});
  }
  if(mode==='ferry'){
   m.course.stations.push({x:r.x+r.w*.22,y:r.floor-18,endX:r.x+r.w*.8,endY:r.floor-18,room:r.id});
   for(const d of m.world.doors.filter(d=>d.from===r.id&&d.x>r.x+r.w*.2&&d.x<r.x+r.w*.8))m.platforms.push({x:d.x-75,y:r.floor-22,w:150,oneWay:true,room:r.id,course:true});
  }
  if(mode==='updraft'){const f=m.platforms.filter(f=>f.room===r.id).at(-1);m.course.vents.push({x:r.x+r.w*.65,y:f.y-100,bottom:r.floor,w:130,room:r.id});}
 }
 if(mode==='cable')for(const e of m.enemies){
  const s=m.course.stations.find(s=>s.room===e.room),t=clamp((e.x-s.x)/(s.endX-s.x),0,1);
  e.type='sentry';e.y=s.y+(s.endY-s.y)*t;
  m.platforms.push({x:e.x-120,y:e.y+20,w:240,oneWay:true,room:e.room,course:true});
 }
 m.objectives.forEach((o,i)=>{
  const r=m.world.rooms[o.room];o.type=mode;o.course=true;o.x=r.x+r.w*spec.goals[i];o.y=r.floor-35;o.progress=0;
  if(['cable','rigging'].includes(mode)){const s=m.course.stations.find(s=>s.room===o.room);o.x=s.endX;o.y=s.endY-17;}
  if(mode==='updraft'){const f=m.platforms.filter(f=>f.room===o.room).at(-1);o.x=r.x+r.w*.65;o.y=f.y-35;}
  if(mode==='optics'){o.angle=-1.1;o.targetAngle=spec.angles[i];o.receiver={x:o.x+Math.cos(o.targetAngle)*220,y:o.y-170+Math.sin(o.targetAngle)*220};}
  if(mode==='pressure'){o.pressure=.12;o.targetPressure=.48+(i%3)*.13+(r.id%2)*.04;}
  const labels={pressure:'Stabilize '+r.name,escort:'Reach '+r.name+' together',optics:'Light the '+r.name+' receiver',cable:'Transmit from '+r.name,ferry:'Rescue the '+r.name+' group',breach:'Refuse the '+r.name+' seal',updraft:'Disconnect the '+r.name+' root',rigging:'Secure the '+r.name+' evidence'};
  if(labels[mode])o.label=labels[mode];
  if(mode==='scan')o.label='Inspect the '+r.name+' original';
  o.instruction=COURSE_RULES[mode].verb;
 });
 if(mode==='ferry')m.exit.x=endForCourse(m).x+endForCourse(m).w*.9;
 m.mission=COURSE_RULES[mode].hint;
 // Keep the story arrival, but replace obsolete switch/ladder instructions.
 m.intro=[m.intro[0],COURSE_RULES[mode].hint,COURSE_RULES[mode].title+' · '+COURSE_RULES[mode].verb];
 return m;
}

function endForCourse(m){return m.world.rooms[m.world.exitRoom];}
function cleanCourseProgress(list){const finite=(n,fallback)=>Number.isFinite(Number(n))?Number(n):fallback;return Array.isArray(list)?list.slice(0,10).map(o=>({angle:clamp(finite(o?.angle,0),-1.2,1.2),pressure:clamp(finite(o?.pressure,.12),0,1)})):[];}
