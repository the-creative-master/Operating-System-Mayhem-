// Screenshot every implemented route and house room; images stay in ignored .cache/.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);const browser=await pw.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
 try{const page=await browser.newPage({viewport:{width:1280,height:720}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);
 await page.evaluate(async()=>{cancelAnimationFrame(window.__osb.raf);await RPG_ART_READY;});
 const keys=await page.evaluate(()=>Object.keys(JOURNEY_CHAPTERS).filter(journeyAvailable));
 const dir=process.env.SCREENSHOT_DIR||'.cache/world-audit';fs.mkdirSync(dir,{recursive:true});const report=[];
 for(const key of keys){const info=await page.evaluate(key=>{const g=window.__osb;g.save=freshSave();g.save.prologueSeen=true;g.god=true;g.startJourney(key);g.garden.dialogue=null;g.garden.inv=0;g.draw();const a=g.garden;return {key,width:a.width,height:a.height||720,platforms:a.platforms.length,objectives:a.objectives.length,world:!!a.world,chapter:a.chapter};},key);
 await page.screenshot({path:path.join(dir,key+'-entry.png')});report.push(info);
 if(info.world){const rooms=await page.evaluate(()=>window.__osb.garden.world.rooms.length);for(let i=1;i<rooms;i++){
 await page.evaluate(i=>{const g=window.__osb,a=g.garden,r=a.world.rooms[i];a.cam=Math.max(0,Math.min(a.width-1280,r.x+r.w/2-640));a.camY=Math.max(0,Math.min(a.height-635,r.floor-500));g.draw();},i);
 await page.screenshot({path:path.join(dir,key+'-room'+i+'.png')});}}
 }
 for(const id of await page.evaluate(()=>Object.keys(HOUSE_ROOMS))){await page.evaluate(id=>{const g=window.__osb;g.save=freshSave();g.save.ch3.room=id;g.save.ch3.blueKey=true;g.startJourney('house');g.garden.dialogue=null;g.draw();},id);await page.screenshot({path:path.join(dir,'house-'+id+'.png')});}
 fs.writeFileSync(path.join(dir,'audit.json'),JSON.stringify({routes:report,errors},null,2));assert.deepEqual(errors,[]);console.log('World screenshot audit:',keys.length,'routes + 13 house rooms; no page errors. Files:',dir);
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
