// Exact scenery-layer continuity, readable HUD fixtures, and four Arch set-pieces.
// Scene/phase positions are explicit render fixtures, not movement/audio-sync claims.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{const{default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);const browser=await pw.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const dir=process.env.SCREENSHOT_DIR||'.cache/epic-battles';fs.mkdirSync(dir,{recursive:true});
try{for(const viewport of [{width:1280,height:720},{width:740,height:800}]){
 const page=await browser.newPage({viewport}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);await page.evaluate(async()=>{cancelAnimationFrame(window.__osb.raf);await RPG_ART_READY;});
 const keys=await page.evaluate(()=>[...BOSSES.map(b=>b.key),'omni','custom']);let equal=0;
 for(const key of keys){
 const result=await page.evaluate(key=>{const g=window.__osb;g.stopArchTest();g.save=freshSave();g.save.tutorialDone=true;g.save.prologueSeen=true;g.save.ch3.computer=true;g.battleScenery=null;g.startJourney(approachForBoss(key));const a=g.garden;a.dialogue=null;a.noteT=0;a.arrival=0;a.inv=0;a.time=17.25;
 // Use the actual final room, not a synthetic boss-color environment.
 if(a.world){a.world.active=a.world.exitRoom;const r=a.world.rooms[a.world.active];a.x=r.x+r.w*.66;a.y=r.floor-18;g.worldCamera();}else if(a.ch3Mode==='house'){a.room='basement';a.houseLevel=HOUSE_ROOMS.basement.level;a.x=2700;a.y=HOUSE_LEVELS[a.houseLevel].y-18;g.houseCamera();}else{a.x=a.exit.x;a.y=a.exit.y;a.cam=clamp(a.x-W*.45,0,Math.max(0,a.width-W));a.camY=clamp(a.y-420,0,Math.max(0,(a.height||720)-635));}a.ground=true;
 const image=document.createElement('canvas');image.width=W;image.height=H;const old=g.ctx;try{g.ctx=image.getContext('2d');g.renderRpgScenery(a);}finally{g.ctx=old;}
 const expected=image.toDataURL();g.draw();const before=g.canvas.toDataURL().split(',')[1];g.captureBattleEntry(key);g.garden=null;
 const first=g.ensureBattleScenery(key);if(first.canvas.toDataURL()!==expected)throw Error(key+': scenery pixels changed on battle entry');
 g.save.battleEntry=cleanBattleEntry(JSON.parse(JSON.stringify(g.save.battleEntry)));g.battleScenery=null;const restored=g.ensureBattleScenery(key);if(restored.canvas.toDataURL()!==expected)throw Error(key+': scenery pixels changed after descriptor reload');
 if(key==='arch'){initAudio();g.archBuffer=AC.createBuffer(1,344*8000,8000);g.archChart=buildArchChart(g.archBuffer,{...ARCH_SCORE,duration:g.archBuffer.duration});g.beginArchTest(0,{practice:false});g.paused=false;g.archTest.status='playing';}else if(key==='omni')g.startOmniFight();else if(key==='custom')g.startCustomFight({...BOSSES[0],key:'custom',custom:true});else g.startFight(BOSS_INDEX[key]);
 if(key!=='arch'){const ctx=g.ctx;try{g.ctx=image.getContext('2d');g.drawBg();}finally{g.ctx=ctx;}if(image.toDataURL()!==expected)throw Error(key+': fight renderer replaced the RPG background');}
 g.flash=0;g.shake=0;g.callout.t=0;g.p.inv=0;g.draw();return {area:restored.area,before};},key);
 equal++;fs.writeFileSync(path.join(dir,`${key}-rpg-${viewport.width}.png`),Buffer.from(result.before,'base64'));await page.screenshot({path:path.join(dir,`${key}-fight-${viewport.width}.png`),timeout:60000});
 }
 // Four large compositions, with the actual chart attacks present; both quality modes.
 for(const low of [false,true])for(let phase=0;phase<4;phase++){
 await page.evaluate(({low,phase})=>{const g=window.__osb;g.stopArchTest();g.save=freshSave();g.save.lowSpec=low;g.startJourney('concertDoor');g.garden.dialogue=null;g.captureBattleEntry('arch');g.garden=null;g.beginArchTest();const a=g.archTest;a.status='playing';g.paused=false;a.phase=phase;a.time=a.chart.phases[phase]+4;a.nextEvent=a.chart.events.findIndex(e=>e.at>=a.time);g.projs=[];g.lasers=[];g.parts=[];g.p.x=400;g.p.y=580;g.p.inv=0;g.flash=0;g.shake=0;g.callout.t=0;
 const cue=a.chart.events.find(e=>e.phase===phase&&e.kind==='notes');if(cue)g.spawnArchCue({...cue,at:a.time});g.draw();}, {low,phase});
 await page.screenshot({path:path.join(dir,`arch-phase${phase+1}-${low?'low':'high'}-${viewport.width}.png`),timeout:60000});
 }
 // Reserved button/header boxes cannot intersect the boss bar or each other.
 const boxes=await page.evaluate(()=>window.__osb.fightChips());for(let i=0;i<boxes.length;i++){const a=boxes[i];assert(a.x>=1040&&a.x+a.w<=1280&&a.y>=0&&a.y+a.h<=122);for(const b of boxes.slice(i+1))assert(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y);}
 assert.deepEqual(errors,[]);console.log(`Battle presentation PASS ${viewport.width}x${viewport.height}: ${equal} exact RPG scenery/entry/reload pixel matches; all boss before/after captures; Arch four phases x two quality modes; nonoverlapping header controls; no page errors.`);
}}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
