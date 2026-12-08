// Optional Chromium: real mouse/touch purchases, RPG return, final-phase payouts and saves.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{
 let executablePath=process.env.CHROMIUM_EXECUTABLE_PATH,args=['--no-sandbox','--disable-dev-shm-usage'];
 if(!executablePath){const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);executablePath=await c.executablePath();args=c.args;}
 const browser=await pw.launch({executablePath,args,headless:true});
 try{for(const viewport of [{width:1280,height:720},{width:740,height:800}]){
  const page=await browser.newPage({viewport,hasTouch:viewport.width<800}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);
  await page.evaluate(()=>{const g=window.__osb;cancelAnimationFrame(g.raf);g.save=freshSave();g.save.prologueSeen=true;g.deriveUps();g.applyUpgrades(true);g.finishBoot();g.draw();});
  const hit=async(x,y)=>{const p=await page.evaluate(({x,y})=>{const r=window.__osb.canvas.getBoundingClientRect();return{x:r.left+x*r.width/1280,y:r.top+y*r.height/720};},{x,y});if(viewport.width<800)await page.touchscreen.tap(p.x,p.y);else await page.mouse.click(p.x,p.y);};
  const menu=await page.evaluate(()=>{const b=window.__osb.menuBtns().find(b=>b.id==='cpu');return{x:b.x+b.w/2,y:b.y+b.h/2};});await hit(menu.x,menu.y);assert.equal(await page.evaluate(()=>window.__osb.state),'cpu');
  await hit(400,430);assert.equal(await page.evaluate(()=>window.__osb.save.power.hp),100);assert.match(await page.evaluate(()=>window.__osb.shopNotice),/Not enough/);await page.keyboard.press('Escape');
  // A real completed two-phase win creates one coin; duplicate kill notifications cannot repeat it.
  await page.evaluate(()=>{const g=window.__osb;g.god=true;g.startFight(BOSS_INDEX.w95);g.damageBoss(1e16,0,0);});assert.equal(await page.evaluate(()=>window.__osb.save.floppies),0);
  await page.evaluate(()=>{const g=window.__osb;for(let i=0;i<220;i++)g.update(1/60);g.damageBoss(1e16,0,0);g.killBoss();g.setState('menu');});assert.equal(await page.evaluate(()=>window.__osb.save.floppies),1);
  await hit(menu.x,menu.y);await hit(880,430);assert.deepEqual(await page.evaluate(()=>{const g=window.__osb;return{atk:g.baseShot,money:g.save.floppies,spent:g.save.shop.spent};}),{atk:1500,money:0,spent:1});
  await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>!!window.__osb);await page.evaluate(()=>{const g=window.__osb;cancelAnimationFrame(g.raf);g.finishBoot();g.startFight(BOSS_INDEX.w95);g.fleeFight();});
  const at=await page.evaluate(()=>({x:window.__osb.garden.x,y:window.__osb.garden.y}));await hit(790,670);assert.equal(await page.evaluate(()=>window.__osb.state),'cpu');
  // One credited coin fixture isolates HP purchase / RPG return input from combat duration.
  await page.evaluate(()=>{window.__osb.save.floppies=1;window.__osb.draw();});await hit(400,430);assert.equal(await page.evaluate(()=>window.__osb.maxHpVal),200);await hit(80,43);
  assert.deepEqual(await page.evaluate(()=>({x:window.__osb.garden.x,y:window.__osb.garden.y})),at);assert.equal(await page.evaluate(()=>window.__osb.state),'garden');assert.equal(await page.evaluate(()=>window.__osb.garden.finds.length),0);
  await page.keyboard.press('KeyC');await page.evaluate(()=>window.__osb.draw());
  if(process.env.SCREENSHOT_DIR){fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`shop-${viewport.width}.png`)});}
  await page.evaluate(()=>{const g=window.__osb;g.save.shop.hpBought=2;g.save.floppies=2;g.draw();});await hit(400,430);assert.equal(await page.evaluate(()=>window.__osb.save.floppies),0);assert.equal(await page.evaluate(()=>window.__osb.maxHpVal),400);assert.equal(await page.evaluate(()=>window.__osb.shopOffer('hp').cost),1);
  await page.keyboard.press('Escape');await page.keyboard.press('KeyB');assert.equal(await page.evaluate(()=>window.__osb.state),'fight');assert.equal(await page.evaluate(()=>window.__osb.maxHpVal),400);
  assert.deepEqual(errors,[]);console.log(`Chromium shop PASS ${viewport.width}x${viewport.height}: title mouse/touch entry, insufficient funds, final-phase +1/duplicate guard, real ATK/HP purchases, reload, RPG shop/return, no hidden finds and flee/re-entry.`);
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
