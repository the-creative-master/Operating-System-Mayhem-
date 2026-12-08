// Focused apparatus fixtures exercise actual keyboard/touch events. Coordinates
// select a fixture; full no-teleport traversal is browser-world-traversal.cjs.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{const{default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);const browser=await pw.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
const dir=process.env.SCREENSHOT_DIR||'.cache/course-inputs';fs.mkdirSync(dir,{recursive:true});
try{for(const width of [1280,740]){
 const page=await browser.newPage({viewport:{width,height:width===1280?720:800},hasTouch:width===740}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>window.__osb);await page.evaluate(async()=>{cancelAnimationFrame(window.__osb.raf);await RPG_ART_READY;});
 const codes={left:'KeyA',right:'KeyD',climbUp:'KeyW',climbDown:'KeyS',pulse:'KeyJ',jump:'Space',dash:'ShiftLeft',talk:'KeyE'};
 async function input(id,down){
  if(width===1280){await page.keyboard[down?'down':'up'](codes[id]);return;}
  await page.evaluate(({id,down})=>{const g=window.__osb,b=g.gardenControls().find(b=>b.id===id),r=g.canvas.getBoundingClientRect(),identifier=Object.keys({left:1,right:1,climbUp:1,climbDown:1,pulse:1,jump:1,dash:1,talk:1}).indexOf(id)+20;
   const t=new Touch({identifier,target:g.canvas,clientX:r.left+(b.x+b.w/2)*r.width/1280,clientY:r.top+(b.y+b.h/2)*r.height/720});
   (down?g.canvas:window).dispatchEvent(new TouchEvent(down?'touchstart':'touchend',{changedTouches:[t],touches:down?[t]:[],bubbles:true,cancelable:true}));
  },{id,down});
 }
 const frames=n=>page.evaluate(n=>{const g=window.__osb;for(let i=0;i<n;i++){g.garden.inv=999;g.update(1/60);}},n);
 const hold=async(id,n)=>{await input(id,true);await frames(n);await input(id,false);};
 const shot=async(key,stage)=>{await page.evaluate(()=>{const g=window.__osb;g.garden.inv=0;g.garden.noteT=0;g.worldCamera();g.draw();});await page.screenshot({path:path.join(dir,`${key}-${stage}-${width}.png`)});};
 for(const key of ['w2k','gentoo','ubuntu4','leopard','w7','w10','w11','sequoia','concertDoor']){
  const mode=await page.evaluate(key=>{const g=window.__osb;g.save=freshSave();g.startJourney(key);const a=g.garden,o=a.objectives[0],r=a.world.rooms[o.room];a.dialogue=null;a.world.active=o.room;a.checkpointIndex=o.room;a.x=o.x;a.y=r.floor-18;a.ground=true;a.enemies=[];a.mini=null;a.cover=[];a.time=0;a.noteT=0;a.inv=999;g.worldCamera();return a.course.mode;},key);
  await shot(key,'before');
  if(mode==='scan'){await hold('talk',5);assert.equal(await page.evaluate(()=>window.__osb.garden.objectives[0].done),false);await input('pulse',true);await frames(35);await shot(key,'working');await frames(50);await input('pulse',false);}
  if(mode==='pressure'||mode==='optics'){
   // Feedback uses the same keys a player uses, rather than assigning the answer.
   for(let n=0;n<80;n++){const command=await page.evaluate(()=>{const a=window.__osb.garden,o=a.objectives[0];if(o.done)return 'done';if(a.course.mode==='pressure')return o.pressure<o.targetPressure-.01?'climbUp':o.pressure>o.targetPressure+.02?'climbDown':null;return o.angle<o.targetAngle-.015?'climbUp':o.angle>o.targetAngle+.015?'climbDown':null;});if(command==='done')break;if(command)await hold(command,6);else await frames(6);if(n===12)await shot(key,'working');}
  }
  if(mode==='escort'){
   await page.evaluate(()=>{const a=window.__osb.garden,o=a.objectives[0];a.npc.rescued=true;a.npc.room=o.room;a.npc.x=o.x-100;a.npc.y=a.y;a.time=1.2;});await hold('climbDown',25);await shot(key,'working');await hold('climbDown',30);
  }
  if(['cable','rigging','ferry'].includes(mode)){
   await page.evaluate(()=>{const a=window.__osb.garden,s=a.course.stations.find(s=>s.room===a.world.active);a.x=s.x;a.y=s.y;a.ground=true;});await hold('talk',1);assert(await page.evaluate(()=>!!window.__osb.garden.course.ride),key+' input boards');
   if(mode==='ferry')await input('right',true);await frames(45);await shot(key,'working');
   if(mode==='ferry'){
    for(let n=0;n<100;n++){if(await page.evaluate(()=>Math.abs(window.__osb.garden.x-window.__osb.garden.objectives[0].x)<20))break;await frames(3);}await input('right',false);await frames(105);
   }else await frames(300);
  }
  if(mode==='breach'){
   await page.evaluate(()=>{const a=window.__osb.garden,o=a.objectives[0];a.x=o.x-110;a.time=(3.6-o.room*.7)%3.6;});await input('right',true);await input('dash',true);await frames(4);await shot(key,'working');await frames(8);await input('dash',false);await input('right',false);
  }
  if(mode==='updraft'){
   await input('climbUp',true);await frames(25);await shot(key,'working');
   for(let n=0;n<70;n++){if(await page.evaluate(()=>{const a=window.__osb.garden;return a.y<=a.objectives[0].y-12;}))break;await frames(1);}
   await input('climbUp',false);await hold('pulse',40);
  }
  assert(await page.evaluate(()=>window.__osb.garden.objectives[0].done),key+' objective completed with '+(width===740?'touch':'keyboard'));
  await shot(key,'complete');assert.equal(await page.evaluate(()=>window.__osb.keys.size),0,key+' released input');
  if(mode==='ferry'){
   await hold('right',180);await hold('talk',1);
   assert(await page.evaluate(()=>{const g=window.__osb,a=g.garden;a.inv=0;g.update(1/60);return !a.course.ride&&a.hp===3&&a.x>a.world.rooms[a.world.active].x+a.world.rooms[a.world.active].w*.81;}),'disembark reaches a safe dry pier');
   await shot(key,'docked');
  }
 }
 assert.deepEqual(errors,[]);console.log(`Course input PASS ${width}: all 9 apparatus modes completed using real ${width===740?'touch':'keyboard'} events; 28 screenshots; no stuck controls or page errors.`);
}}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
