// Actual Chromium route traversal with screenshots at every room transition.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core'),{walkWorld}=require('./world-controller.cjs');
(async()=>{const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);const browser=await pw.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
 const dir=process.env.SCREENSHOT_DIR||'.cache/world-walk';fs.mkdirSync(dir,{recursive:true});
 try{for(const viewport of [{width:1280,height:720},{width:740,height:800}]){
 const page=await browser.newPage({viewport,hasTouch:viewport.width<800}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);
 await page.evaluate(async code=>{cancelAnimationFrame(window.__osb.raf);await RPG_ART_READY;eval('window.__walkWorld='+code);},walkWorld.toString());
 const keys=await page.evaluate(()=>Object.keys(WORLD_ROUTES));let captures=0;
 for(const key of keys){
  const result=await page.evaluate(key=>{
   const g=window.__osb;g.save=freshSave();g.save.prologueSeen=true;g.god=true;g.continueStoryRoute(key);
   const a=g.garden,snaps=[],visited=new Set();
   const snap=id=>{const inv=a.inv;a.inv=0;g.draw();a.inv=inv;snaps.push({name:key+'-'+String(snaps.length).padStart(2,'0')+'-room'+id,png:g.canvas.toDataURL('image/png').split(',')[1]});visited.add(id);};
   while(a.dialogue)g.gardenInteract();snap(0);window.__walkWorld(g,snap);
   if(!g.save.journeysCleared[key])throw Error('Departure not completed: '+key);
   return {snaps,rooms:[...visited],currency:g.save.floppies};
  },key);
  assert.equal(result.currency,0,'traversal never pays boss currency');
  for(const shot of result.snaps){fs.writeFileSync(path.join(dir,shot.name+'-'+viewport.width+'.png'),Buffer.from(shot.png,'base64'));captures++;}
 }
 // Keyboard and touch climb the SAME collision-backed ladder. No teleport traversal.
 const controls=await page.evaluate(()=>{const g=window.__osb;g.save=freshSave();g.startJourney('steam');g.garden.dialogue=null;const a=g.garden,l=a.ladders.find(l=>l.room===0);a.x=l.x;a.y=l.bottom-18;a.ground=true;g.worldCamera();g.draw();return {start:a.y};});
 if(viewport.width===1280){await page.keyboard.down('KeyW');await page.evaluate(()=>{for(let i=0;i<30;i++)window.__osb.update(1/60);});await page.keyboard.up('KeyW');}
 else await page.evaluate(()=>{const g=window.__osb,b=g.gardenControls().find(b=>b.id==='climbUp'),r=g.canvas.getBoundingClientRect();const t=new Touch({identifier:41,target:g.canvas,clientX:r.left+(b.x+b.w/2)*r.width/1280,clientY:r.top+(b.y+b.h/2)*r.height/720});g.canvas.dispatchEvent(new TouchEvent('touchstart',{changedTouches:[t],touches:[t],bubbles:true,cancelable:true}));for(let i=0;i<30;i++)g.update(1/60);window.dispatchEvent(new TouchEvent('touchend',{changedTouches:[t],touches:[],bubbles:true,cancelable:true}));});
 assert(await page.evaluate(y=>window.__osb.garden.y<y-90,controls.start));assert.equal(await page.evaluate(()=>window.__osb.keys.has('KeyW')),false);
 await page.evaluate(()=>window.__osb.draw());await page.screenshot({path:path.join(dir,'ladder-input-'+viewport.width+'.png')});
 // House door leaves cannot be walked through while closing/opening. Blue lock stays solid.
 const doors=await page.evaluate(()=>{const g=window.__osb;g.save=freshSave();g.startJourney('house');g.garden.dialogue=null;const a=g.garden,d=g.housePortals().find(d=>d.id==='gallery');a.x=d.x-30;g.keys.add('KeyD');for(let i=0;i<3;i++)g.update(1/60);const blocked=a.x<=d.x-18;for(let i=0;i<45;i++)g.update(1/60);g.keys.clear();const crossed=a.x>d.x+25;g.houseCamera();g.draw();return {blocked,crossed};});assert(doors.blocked&&doors.crossed);
 await page.screenshot({path:path.join(dir,'house-real-door-'+viewport.width+'.png')});
 await page.evaluate(()=>{const g=window.__osb;g.save.ch3.room='loft';g.save.ch3.houseX=2140;g.save.ch3.blueKey=false;g.startJourney('house');g.garden.dialogue=null;g.keys.add('KeyD');for(let i=0;i<90;i++)g.update(1/60);g.keys.clear();if(g.garden.x>2170)throw Error('Blue door noclip');g.draw();});
 await page.screenshot({path:path.join(dir,'house-blue-lock-'+viewport.width+'.png')});
 assert.deepEqual(errors,[]);console.log(`World browser PASS ${viewport.width}x${viewport.height}: all ${keys.length} authored networks completed with ordinary movement/ladders/doors, ${captures} room-transition screenshots, keyboard/touch ladder input, real house doors, blue-lock collision, zero page errors.`);
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
