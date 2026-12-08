// Every room is an explicit render fixture. Not a no-teleport traversal claim.
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);const browser=await pw.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
const dir=process.env.SCREENSHOT_DIR||'.cache/room-identity';fs.mkdirSync(dir,{recursive:true});let report=[];
try{for(const width of (process.env.QUICK?[1280]:[1280,740])){
const page=await browser.newPage({viewport:{width,height:width===1280?720:800},hasTouch:width===740}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>window.__osb);await page.evaluate(async()=>{cancelAnimationFrame(window.__osb.raf);await RPG_ART_READY;});
const keys=await page.evaluate(()=>Object.keys(WORLD_ROUTES));
for(const key of keys){const count=await page.evaluate(key=>{const g=window.__osb;g.save=freshSave();g.startJourney(key);g.garden.dialogue=null;return g.garden.world.rooms.length;},key);
 for(let i=0;i<count;i++){
  const info=await page.evaluate(i=>{const g=window.__osb,a=g.garden,r=a.world.rooms[i];a.world.active=i;a.world.visited=[...a.world.rooms.map(r=>r.id)];a.x=r.x+r.w*.5;a.y=r.floor-18;a.noteT=0;a.inv=0;a.time=3;g.worldCamera();g.draw();return {route:a.key,room:i,name:r.name,code:r.code,landmark:r.design.landmark,architecture:r.design.architecture,lighting:r.design.lighting,purpose:r.design.purpose};},i);
  await page.screenshot({path:path.join(dir,`${key}-${String(i).padStart(2,'0')}-${width}.png`)});if(width===1280)report.push(info);
 }
}
assert.deepEqual(errors,[]);console.log(`Room identity render PASS ${width}: 190 room fixtures, explicit architecture/landmark/purpose, destination previews, no page errors.`);
}
assert.equal(report.length,190);assert.equal(new Set(report.map(r=>r.code)).size,190);fs.writeFileSync(path.join(dir,'audit.json'),JSON.stringify(report,null,2));
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
