// Connected Chapters 5–12 in Chromium. Physics traversal, accelerated combat wins.
// The final recording is really fetched/verified/decoded; explicit clock stepping is not a live playthrough.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{
 let executablePath=process.env.CHROMIUM_EXECUTABLE_PATH,args=['--no-sandbox','--disable-dev-shm-usage'];
 if(!executablePath){const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);executablePath=await c.executablePath();args=c.args;}
 const browser=await pw.launch({executablePath,args,headless:true});
 const source=fs.readFileSync(path.join(__dirname,'headless.cjs'),'utf8');
 const controller=require('./world-controller.cjs').walkWorld.toString()+'\n'+source.slice(source.indexOf('function walkChapter('),source.indexOf('\n{\n const maps=BOSSES'));
 try{for(const viewport of [{width:1280,height:720},{width:740,height:800}]){
  const page=await browser.newPage({viewport,hasTouch:viewport.width<800}),errors=[],external=[];
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(60000);
  await page.route('https://**',r=>{external.push(r.request().url());return r.abort();});
  await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);
  await page.evaluate(async controller=>{
   const g=window.__osb;cancelAnimationFrame(g.raf);await RPG_ART_READY;
   const assert=(ok,msg)=>{if(!ok)throw Error(msg||'assertion failed');};assert.equal=(a,b,msg)=>assert(a===b,msg||`${a} !== ${b}`);
   const finishDialogue=g=>{while(g.garden?.dialogue)g.gardenInteract();};
   eval(controller+';window.__campaignWalk=walkChapter;');
   g.save=freshSave();g.save.prologueSeen=true;g.save.ch3.complete=true;g.save.ch4.complete=true;
   g.save.defeated.fill(true,0,BOSS_INDEX.w2k);g.god=true;g.deriveUps();g.applyUpgrades(true);g.persist();
   g.startCampaign();
  },controller);
  const snap=async name=>{await page.evaluate(()=>window.__osb.draw());if(process.env.SCREENSHOT_DIR){fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`${name}-${viewport.width}.png`)});}};
  for(let ci=0;ci<8;ci++){
   const info=await page.evaluate(ci=>{
    const g=window.__osb,c=STORY_CHAPTERS[ci];if(g.garden?.key!==c.gate)throw Error('Missing chapter gate '+c.gate);
    g.garden.dialogue=null;g.draw();return {number:c.number,bosses:c.bosses};
   },ci);await snap('chapter'+info.number);
   await page.evaluate(()=>window.__campaignWalk(window.__osb));
   for(const key of info.bosses){
    if(key==='arch')break;
    const result=await page.evaluate(key=>{
     const g=window.__osb;if(g.state!=='intro'||BOSSES[g.bossIndex].key!==key)throw Error('Wrong next boss '+key);
     g.startFight(g.bossIndex);g.killBoss();g.nextBossIntro();window.__campaignWalk(g);
     return {kills:g.save.stats.kills,floppies:g.save.floppies};
    },key);assert.equal(result.kills,result.floppies);
   }
  }
  await snap('concert-backstage');
  await page.evaluate(()=>{const g=window.__osb;window.__campaignWalk(g);if(g.state!=='dance')throw Error('No concert transition');});
  // Real gesture unlocks AudioContext; normal campaign loader, no developer UI.
  await page.mouse.click(640,500);
  await page.evaluate(()=>{window.__osb.startFight(ARCH_INDEX);window.__osb.draw();});
  await page.waitForFunction(()=>window.__osb.archTest||window.__osb.campaignArchError,undefined,{timeout:60000});
  const audio=await page.evaluate(()=>{
   const g=window.__osb;if(g.campaignArchError)throw Error(g.campaignArchError);
   g.pauseArchTest('Browser route check');g.draw();
   return {practice:g.archTest.practice,hp:g.p.hp,bytes:g.archRecordingBytes.length,editor:g.saveEditorOpen||false,duration:g.archChart.duration};
  });assert.equal(audio.practice,false);assert(Number.isFinite(audio.hp));assert.equal(audio.bytes,6925312);assert.equal(audio.editor,false);assert(audio.duration>340);
  await snap('campaign-arch');
  await page.evaluate(()=>{
   const g=window.__osb,a=g.archTest;a.status='playing';g.paused=false;g.canisterT=-999;
   while(g.state==='fight'&&a.time<a.chart.duration-1e-8)g.stepArchTest(Math.min(a.chart.duration,a.time+.2));
   if(g.state!=='bossDead')throw Error('Performance did not finish: '+g.state);
   g.nextBossIntro();window.__campaignWalk(g);g.draw();
  });await snap('home-ending');
  const end=await page.evaluate(()=>({state:window.__osb.state,kills:window.__osb.save.stats.kills,floppies:window.__osb.save.floppies,home:window.__osb.save.journeysCleared.arch,pending:window.__osb.save.pendingJourney}));
  assert.deepEqual(end,{state:'win',kills:24,floppies:24,home:true,pending:null});
  await page.reload();await page.waitForFunction(()=>!!window.__osb);await page.evaluate(()=>{const g=window.__osb;cancelAnimationFrame(g.raf);g.startCampaign();g.draw();});assert.equal(await page.evaluate(()=>window.__osb.state),'win');
  // Every later route decodes/renders, including its new SVGs, in both quality modes.
  const art=await page.evaluate(async()=>{await RPG_ART_READY;const g=window.__osb;for(const low of [false,true]){g.save.lowSpec=low;for(const c of STORY_CHAPTERS)for(const key of [c.gate,...c.bosses]){g.startJourney(key);g.garden.dialogue=null;g.draw();}}return Object.entries(RPG_IMAGES).filter(([k])=>k.startsWith('campaign-')).map(([k,img])=>({key:k,ok:img.complete&&img.naturalWidth>0}));});
  assert.equal(art.length,8);assert(art.every(a=>a.ok));assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log(`Chromium campaign PASS ${viewport.width}x${viewport.height}: 8 chapters / 24 encounters, physical traversal, +24 floppies, real MP3 campaign loader without editor, mortal build, full recording-clock stepping, ending/reload, 8 SVGs and both quality modes.`);
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
