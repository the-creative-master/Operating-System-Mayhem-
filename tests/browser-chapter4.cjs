// Optional real Chromium smoke test: plains, Mayhem Jump, Cloudsea and reload.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');const {chromium}=require('playwright-core');
(async()=>{
 let executablePath=process.env.CHROMIUM_EXECUTABLE_PATH,args=['--no-sandbox','--disable-dev-shm-usage'];
 if(!executablePath){const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);executablePath=await c.executablePath();args=c.args;}
 const browser=await chromium.launch({executablePath,args,headless:true});
 try{
  for(const viewport of [{width:1280,height:720},{width:740,height:800}]){
   const page=await browser.newPage({viewport,hasTouch:viewport.width<800}),errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);
   await page.evaluate(async()=>{const g=window.__osb;cancelAnimationFrame(g.raf);await RPG_ART_READY;g.save.ch3.complete=true;g.save.ch4=freshChapterFour();g.switchChapterThree('plains');while(g.garden.dialogue)g.gardenInteract();g.draw();});
   const snap=async name=>{await page.evaluate(()=>window.__osb.draw());if(process.env.SCREENSHOT_DIR){fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,name+'-'+viewport.width+'.png')});}};
   await snap('plains');await page.keyboard.down('KeyD');await page.evaluate(()=>{for(let i=0;i<528;i++)window.__osb.update(1/60);});await page.keyboard.up('KeyD');await snap('launch-pad');
   await page.keyboard.press('KeyE');assert.equal(await page.evaluate(()=>window.__osb.garden.key),'mayhemJump');
   await page.keyboard.press('Enter');await page.keyboard.press('Enter');await snap('mayhem-jump');
   const result=await page.evaluate(()=>{const g=window.__osb;let frames=0,maxAnchor=0,mid=false;
    while(g.garden?.ch4Mode==='jump'&&frames++<18000){const a=g.garden,f=a.platforms[Math.min(MAYHEM_STEPS,a.lastLanded+1)];g.keys.clear();const dx=f.x+f.w/2-a.x;if(Math.abs(dx)>12)g.keys.add(dx>0?'KeyD':'KeyA');g.update(1/60);maxAnchor=Math.max(maxAnchor,g.save.ch4.jumpCheckpoint);if(frames%120===0)g.draw();}
    g.keys.clear();while(g.garden?.dialogue)g.gardenInteract();g.draw();return {key:g.garden.key,falls:g.save.ch4.falls,maxAnchor,frames,sky:g.save.ch4.skyReached};
   });assert.equal(result.key,'skyHub');assert.equal(result.falls,0);assert.equal(result.maxAnchor,5);assert(result.sky);await snap('cloudsea');
   for(const low of [false,true])await page.evaluate(low=>{const g=window.__osb;g.save.lowSpec=low;for(const key of ['plains','mayhemJump','skyHub']){g.startJourney(key);while(g.garden.dialogue)g.gardenInteract();g.draw();}},low);
   await page.evaluate(()=>{const g=window.__osb;g.save.pendingJourney='skyHub';g.leaveJourney();});await page.reload();await page.waitForFunction(()=>!!window.__osb);
   const resume=await page.evaluate(()=>{const g=window.__osb;cancelAnimationFrame(g.raf);g.startCampaign();return {key:g.garden.key,sky:g.save.ch4.skyReached};});assert.equal(resume.key,'skyHub');assert(resume.sky);
   assert.deepEqual(errors,[]);console.log(`Chromium Chapter 4 PASS ${viewport.width}x${viewport.height}: real walk/start input, full physical ascent, five anchors, no falls, Cloudsea, both modes, reload, no page errors.`);
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
