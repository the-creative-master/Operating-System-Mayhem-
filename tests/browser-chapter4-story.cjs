// Real Chromium Chapter 4 story regression. Controllers use ordinary movement physics.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{
 let executablePath=process.env.CHROMIUM_EXECUTABLE_PATH,args=['--no-sandbox','--disable-dev-shm-usage'];
 if(!executablePath){const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);executablePath=await c.executablePath();args=c.args;}
 const browser=await pw.launch({executablePath,args,headless:true});
 // Share the tested controllers, not a second teleport-based browser shortcut.
 const headless=fs.readFileSync(path.join(__dirname,'headless.cjs'),'utf8');
 const controllers=headless.slice(headless.indexOf('function travel('),headless.indexOf('function finishChapterThreeSegment('))+
  headless.slice(headless.indexOf('function finishWindows98('),headless.indexOf('const {walkWorld}'))+
  headless.slice(headless.indexOf('function flyCity('),headless.indexOf('\n{\n for(const low',headless.indexOf('function flyCity(')));
 try{for(const viewport of [{width:1280,height:720},{width:740,height:800}]){
  const page=await browser.newPage({viewport,hasTouch:viewport.width<800}),errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultNavigationTimeout(60000);
  await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);
  await page.evaluate(async()=>{cancelAnimationFrame(window.__osb.raf);await RPG_ART_READY;});
  await page.evaluate(controllers=>{
   const assert=(ok,msg)=>{if(!ok)throw Error(msg||'assertion failed');};assert.equal=(a,b,msg)=>assert(a===b,msg||`${a} !== ${b}`);
   const finishDialogue=g=>{while(g.garden?.dialogue)g.gardenInteract();};
   const step=(g,n)=>{for(let i=0;i<n;i++)g.update(1/60);};
   // Test helpers are injected into this evaluation's closure.
   eval(controllers+';window.__routeCheck={travel,finishWindows98,flyCity,sneakTower};');
   const g=window.__osb;g.save=freshSave();g.deriveUps();g.applyUpgrades(true);g.god=true;g.save.prologueSeen=true;g.finishBoot();g.save.ch3.complete=true;g.save.ch4.skyReached=true;
   g.switchChapterThree('skyHub');finishDialogue(g);g.garden.x=2280;g.gardenInteract();g.startFight(BOSS_INDEX.w98);g.damageBoss(1e16,0,0);finishDialogue(g);g.draw();
  },controllers);
  const snap=async name=>{await page.evaluate(()=>window.__osb.draw());if(process.env.SCREENSHOT_DIR){fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`${name}-${viewport.width}.png`)});}};
  await snap('bsod98');
  const win98=await page.evaluate(()=>{const g=window.__osb;window.__routeCheck.finishWindows98(g);const r={state:g.state,anchors:g.save.ch4.bsodAnchor,falls:g.save.ch4.bsodFalls};g.nextBossIntro();while(g.garden.dialogue)g.gardenInteract();g.draw();return r;});
  assert.deepEqual(win98,{state:'bossDead',anchors:3,falls:0});await snap('airship-dock');
  await page.evaluate(()=>{const g=window.__osb;window.__routeCheck.travel(g,g.garden.exit);g.gardenInteract();g.startFight(BOSS_INDEX.os9);g.damageBoss(1e16,0,0);for(let i=0;i<220;i++)g.update(1/60);g.damageBoss(1e16,0,0);g.nextBossIntro();while(g.garden.dialogue)g.gardenInteract();g.levelUp=null;});await snap('airship-helm');
  await page.evaluate(()=>{const g=window.__osb;window.__routeCheck.travel(g,g.garden.exit);g.gardenInteract();while(g.garden.dialogue)g.gardenInteract();});
  // Actual mouse/touch flight button, not just a direct key Set.
  const button=await page.evaluate(()=>{const g=window.__osb,b=g.gardenControls().find(b=>b.id==='up'),r=g.canvas.getBoundingClientRect();return{x:r.left+(b.x+b.w/2)*r.width/1280,y:r.top+(b.y+b.h/2)*r.height/720};});
  if(viewport.width<800){await page.touchscreen.tap(button.x,button.y);}else{await page.mouse.move(button.x,button.y);await page.mouse.down();await page.evaluate(()=>{for(let i=0;i<10;i++)window.__osb.update(1/60);});await page.mouse.up();}
  await snap('inverted-city');
  await page.evaluate(()=>{const g=window.__osb;window.__routeCheck.flyCity(g);while(g.garden.dialogue)g.gardenInteract();g.draw();});await snap('mayhem-stealth');
  await page.evaluate(()=>{const g=window.__osb;window.__routeCheck.sneakTower(g);g.startFight(BOSS_INDEX.wme);g.damageBoss(1e16,0,0);for(let i=0;i<240;i++)g.update(1/60);g.draw();});await snap('me-crash');
  const end=await page.evaluate(()=>{const g=window.__osb;g.damageBoss(1e16,0,0);g.nextBossIntro();while(g.garden.dialogue)g.gardenInteract();g.levelUp=null;return{kills:g.save.stats.kills,flight:g.save.ch4.flightCrashes,caught:g.save.ch4.stealthCaught};});
  assert.deepEqual(end,{kills:3,flight:0,caught:0});await snap('chapter4-roof');
  await page.evaluate(()=>{const g=window.__osb;window.__routeCheck.travel(g,g.garden.exit);g.gardenInteract();g.persist();});
  await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>!!window.__osb);const saved=await page.evaluate(()=>{const g=window.__osb;cancelAnimationFrame(g.raf);return{complete:g.save.ch4.complete,pending:g.save.pendingJourney};});assert.deepEqual(saved,{complete:true,pending:'annexLanding'});
  for(const low of [false,true])await page.evaluate(low=>{const g=window.__osb;g.save.lowSpec=low;for(const key of ['bsod98','w98','os9','invertedCity','mayhemStealth','wme']){g.startJourney(key);g.garden.dialogue=null;g.draw();}},low);
  assert.deepEqual(errors,[]);console.log(`Chromium Chapter 4 story PASS ${viewport.width}x${viewport.height}: physical BSOD/button, dock/helm, collision-free flight, zero-catch four-floor stealth, ME crash, three wins, completed-save reload, both quality modes, no page errors.`);
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
