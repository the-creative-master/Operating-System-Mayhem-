// Single downloadable file, with the recording embedded; no asset server required.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{
 let executablePath=process.env.CHROMIUM_EXECUTABLE_PATH,args=['--no-sandbox','--disable-dev-shm-usage'];
 if(!executablePath){const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);executablePath=await c.executablePath();args=c.args;}
 const browser=await pw.launch({executablePath,args,headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:720}}),errors=[],network=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url());});
  await page.goto(pathToFileURL(path.join(__dirname,'../downloads/Operating-System-Mayhem.html')).href);await page.waitForFunction(()=>!!window.__osb);
  await page.evaluate(async()=>{const g=window.__osb;cancelAnimationFrame(g.raf);await RPG_ART_READY;g.save=freshSave();g.save.prologueSeen=true;g.finishBoot();g.save.ch4.complete=true;g.save.defeated.fill(true,0,BOSS_INDEX.w2k);g.startCampaign();g.draw();});
  assert.equal(await page.evaluate(()=>window.__osb.garden.key),'annexLanding');
  const courses=await page.evaluate(()=>{const maps=Object.keys(CAMPAIGN_COURSES).map(key=>makeJourney(key));return {count:maps.length,modes:new Set(maps.map(m=>m.course.mode)).size,noLadders:maps.every(m=>m.ladders.length===0&&m.routeVersion===7)};});
  assert.deepEqual(courses,{count:32,modes:9,noLadders:true},'offline file contains all revised courses');
  // Recoverable load failure is visible outside the save editor; real retry uses a click.
  await page.evaluate(()=>{const g=window.__osb;g.realCampaignLoad=g.loadArchRecording;g.loadArchRecording=async()=>{throw Error('Deliberate loader failure');};g.startFight(ARCH_INDEX);});
  await page.waitForFunction(()=>window.__osb.campaignArchError);
  await page.evaluate(()=>window.__osb.draw());
  assert.equal(await page.evaluate(()=>window.__osb.state),'archLoad');assert.equal(await page.evaluate(()=>!!window.__osb.saveEditorOpen),false);
  await page.evaluate(()=>{const g=window.__osb;g.loadArchRecording=g.realCampaignLoad;});
  await page.mouse.click(560,505);await page.waitForFunction(()=>!!window.__osb.archTest,undefined,{timeout:60000});
  const report=await page.evaluate(()=>{const g=window.__osb;g.pauseArchTest();g.draw();return {practice:g.archTest.practice,hp:g.p.hp,bytes:g.archRecordingBytes.length,duration:g.archBuffer.duration};});
  assert.equal(report.practice,false);assert(Number.isFinite(report.hp));assert.equal(report.bytes,6925312);assert(report.duration>340);
  await page.evaluate(()=>{const g=window.__osb;g.setState('win');g.trueWin=false;g.draw();});
  if(process.env.SCREENSHOT_DIR){fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,'standalone-home-ending.png')});}
  // Cancel a pending load with the real title button; stale completion cannot start a fight.
  await page.evaluate(()=>{const g=window.__osb;g.archBuffer=null;g.loadArchRecording=()=>new Promise(resolve=>window.resolveCampaignLoad=resolve);g.launchCampaignArch();g.draw();});
  await page.mouse.click(770,505);await page.evaluate(async()=>{window.resolveCampaignLoad();await Promise.resolve();});
  assert.equal(await page.evaluate(()=>window.__osb.state),'menu');assert.equal(await page.evaluate(()=>window.__osb.save.pendingJourney),'concertDoor');
  assert.deepEqual(network,[]);assert.deepEqual(errors,[]);
  console.log('Standalone Chromium PASS: file:// campaign, embedded verified MP3, loader error/retry/cancel, mortal build, no editor, garden ending render, zero HTTP requests/page errors.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
