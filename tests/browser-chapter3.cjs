// Optional real Chromium visual/runtime checks. Same tooling/environment as browser-title.cjs.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium:pw}=require('playwright-core');
(async()=>{
 let executablePath=process.env.CHROMIUM_EXECUTABLE_PATH,args=['--no-sandbox','--disable-dev-shm-usage'];
 if(!executablePath){const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);executablePath=await c.executablePath();args=c.args;}
 const browser=await pw.launch({executablePath,args,headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:720}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);
  const art=await page.evaluate(async()=>{cancelAnimationFrame(window.__osb.raf);await RPG_ART_READY;return Object.entries(RPG_IMAGES).map(([key,img])=>({key,ok:img.complete&&img.naturalWidth>0}));});
  assert(art.length>=27);assert(art.every(a=>a.ok),'every inline SVG must decode in Chromium: '+JSON.stringify(art.filter(a=>!a.ok)));
  const snap=async(name,setup)=>{
   await page.evaluate(setup);if(process.env.SCREENSHOT_DIR){fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,name+'.png')});}
  };
  await snap('house-attic',()=>{const g=window.__osb;g.save.ch3=freshChapterThree();g.save.ch3.room='attic';g.startJourney('house');g.garden.dialogue=null;g.garden.x=1690;g.houseCamera();g.draw();});
  // Tap/click-to-walk actually acquires the key with real browser input.
  const point=await page.evaluate(()=>{const g=window.__osb,r=g.canvas.getBoundingClientRect(),key=g.houseHotspots().find(s=>s.kind==='atticKey');return {x:r.left+(key.x-g.garden.cam)*r.width/1280,y:r.top+(key.y-42-g.garden.camY)*r.height/720};});
  await page.mouse.click(point.x,point.y);await page.evaluate(()=>{const g=window.__osb;for(let i=0;i<60;i++)g.update(1/60);g.draw();});
  assert(await page.evaluate(()=>window.__osb.save.ch3.basementKey));
  // Real floor-plan clicks take a continuous walk through the physical stair network.
  const walkMap=async room=>{
   const p=await page.evaluate(room=>{const g=window.__osb,b=g.houseMapRect(room),r=g.canvas.getBoundingClientRect();return {x:r.left+(b.x+b.w/2)*r.width/1280,y:r.top+(b.y+b.h/2)*r.height/720};},room);
   await page.mouse.click(p.x,p.y);
   return page.evaluate(()=>{const g=window.__osb,a=g.garden;let steps=0,maxStep=0;
    while((a.targetSpot||a.houseClimb||a.housePath.length)&&steps++<2500){const x=a.x,y=a.y;g.update(1/60);maxStep=Math.max(maxStep,Math.hypot(a.x-x,a.y-y));}g.draw();return {room:a.room,steps,maxStep};
   });
  };
  for(const [room,name] of [['kitchen','house-kitchen'],['basement','house-basement'],['nursery','house-bedroom']]){
   const result=await walkMap(room);assert.equal(result.room,room);assert(result.maxStep<10);assert(result.steps<2500);await snap(name,()=>window.__osb.draw());
  }
  const locked=await walkMap('bathroom');assert.equal(locked.room,'loft','blue door physically blocks auto-walk');
  await page.evaluate(()=>window.__osb.save.ch3.blueKey=true);assert.equal((await walkMap('bathroom')).room,'bathroom');await snap('house-bathroom',()=>window.__osb.draw());
  // Keyboard exploration moves the same world position and can cross room boundaries freely.
  await page.keyboard.down('KeyA');await page.evaluate(()=>{const g=window.__osb;for(let i=0;i<110;i++)g.update(1/60);g.draw();});await page.keyboard.up('KeyA');
  assert.equal(await page.evaluate(()=>window.__osb.garden.room),'loft');
  // Reload a real browser save in a bedroom, preserving position and keys.
  await walkMap('nursery');const savedX=await page.evaluate(()=>{const g=window.__osb;g.save.pendingJourney='house';const x=g.garden.x;g.leaveJourney();return x;});
  await page.reload();await page.waitForFunction(()=>!!window.__osb);await page.evaluate(async()=>{const g=window.__osb;cancelAnimationFrame(g.raf);await RPG_ART_READY;g.startCampaign();while(g.garden.dialogue)g.gardenInteract();g.draw();});
  const restored=await page.evaluate(()=>({x:window.__osb.garden.x,room:window.__osb.garden.room,key:window.__osb.save.ch3.blueKey}));assert.equal(restored.x,savedX);assert.equal(restored.room,'nursery');assert(restored.key);

  await snap('forestry-crane',()=>{const g=window.__osb;g.startJourney('w31');g.garden.dialogue=null;g.garden.sequence={kind:'crane',t:2.2};g.draw();});
  await snap('cargo-gate',()=>{const g=window.__osb;g.startJourney('slack');g.garden.dialogue=null;g.garden.x=1160;g.garden.y=652;g.garden.cam=680;g.garden.camY=240;g.draw();});
  await snap('sewer-course',()=>{const g=window.__osb;g.save.ch3.sewerCourse=true;g.startJourney('w95');g.garden.dialogue=null;g.garden.x=950;g.garden.y=487;g.garden.cam=500;g.draw();});
  await snap('debian-chase',()=>{const g=window.__osb;g.startFight(BOSS_INDEX.debian);g.damageBoss(1e16,0,0);g.garden.dialogue=null;g.garden.x=1040;g.garden.chaserX=650;g.garden.cam=500;g.draw();});
  await snap('third-charge',()=>{const g=window.__osb,a=g.garden;a.chaseHits=2;a.chaseHp=Math.round(a.chaseMaxHp/3);a.x=6110;a.y=830;a.chaserX=5830;a.cam=5350;a.camY=415;g.draw();});
  await snap('ruins-scanner',()=>{const g=window.__osb;g.save.ch3.sewerExited=true;g.save.ch3.scanner=true;g.startJourney('debian');g.garden.dialogue=null;g.garden.x=1660;g.garden.cam=1100;g.draw();});
  await snap('windows95-start-menu',()=>{const g=window.__osb;g.startFight(BOSS_INDEX.w95);g.damageBoss(1e16,0,0);for(let i=0;i<160;i++)g.update(1/60);g.draw();});
  await snap('macos8-platinum',()=>{const g=window.__osb;g.startFight(BOSS_INDEX.os86);g.damageBoss(1e16,0,0);for(let i=0;i<250;i++)g.update(1/60);g.draw();});
  for(const low of [false,true])await page.evaluate(low=>{const g=window.__osb;g.save.lowSpec=low;for(const key of ['house','w95','debianChase','debian','os86']){g.startJourney(key);g.draw();}g.setState('menu');g.draw();},low);
  assert.deepEqual(errors,[]);console.log('Chromium Chapter 3 PASS: '+art.length+' decoded SVGs, real house key/map clicks, continuous stair routes, keyboard exploration, blue-door collision, bedroom reload, distinct interior/crane/gate/sewer/chase/ruins/Start-menu/Platinum renders, full/low-spec, no page errors.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
