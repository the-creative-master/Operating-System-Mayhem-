// Optional Chromium regression; uses the same setup as browser-title.cjs.
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {chromium:playwright}=require('playwright-core');
(async()=>{
 let executablePath=process.env.CHROMIUM_EXECUTABLE_PATH,args=['--no-sandbox','--disable-dev-shm-usage'];
 if(!executablePath){const {default:chromium}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);executablePath=await chromium.executablePath();args=chromium.args;}
 const browser=await playwright.launch({executablePath,args,headless:true});
 try{for(const viewport of [{width:1280,height:720},{width:740,height:800}]){
  const context=await browser.newContext({viewport,hasTouch:viewport.width<800}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.message);});
  await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);await page.evaluate(()=>cancelAnimationFrame(window.__osb.raf));
  await page.evaluate(()=>{const g=window.__osb;g.save=freshSave();g.deriveUps();g.save.prologueSeen=true;g.finishBoot();g.save.defeated[BOSS_INDEX.w95]=true;g.save.pendingJourney='w95';g.save.floppies=17;g.persist();});
  const hit=async id=>{const p=await page.evaluate(id=>{const g=window.__osb,b=g.menuBtns().find(b=>b.id===id),r=g.canvas.getBoundingClientRect();return{x:r.left+(b.x+b.w/2)*r.width/1280,y:r.top+(b.y+b.h/2)*r.height/720};},id);if(viewport.width<800)await page.touchscreen.tap(p.x,p.y);else await page.mouse.click(p.x,p.y);};
  await hit('saveEditor');await page.locator('#save-editor').waitFor({state:'visible'});
  assert.equal(await page.locator('#se-bosses input').count(),39);assert(await page.locator('#se-route option').count()>130);assert.equal(await page.locator('#se-level').count(),0);
  // Confirm required; invalid values neither mutate nor overwrite the save.
  await page.locator('#se-apply').click();assert.match(await page.locator('#se-message').textContent(),/confirmation/);
  await page.locator('#se-confirm').check();await page.locator('#se-hp').fill('-3');await page.locator('#se-apply').click();
  assert.match(await page.locator('#se-message').textContent(),/whole number/);
  await page.locator('#se-hp').fill('1300');await page.locator('#se-floppies').fill('500');await page.locator('#se-route').selectOption('area:plains');
  await page.locator('#se-apply').click();assert.match(await page.locator('#se-message').textContent(),/^Saved/);
  await page.locator('#se-close').click();await hit('play');
  assert.deepEqual(await page.evaluate(()=>{const g=window.__osb;return{route:g.garden.key,hp:g.maxHpVal,money:g.save.floppies,complete:g.save.ch3.complete};}),{route:'plains',hp:1300,money:500,complete:true});
  await page.reload();await page.waitForFunction(()=>!!window.__osb);await page.evaluate(()=>cancelAnimationFrame(window.__osb.raf));await page.evaluate(()=>window.__osb.finishBoot());
  await hit('saveEditor');await page.locator('#se-restore').click();assert.match(await page.locator('#se-message').textContent(),/restored/);
  assert.deepEqual(await page.evaluate(()=>{const g=window.__osb;return{route:g.save.pendingJourney,money:g.save.floppies,complete:g.save.ch3.complete};}),{route:'w95',money:17,complete:false});
  // Cancel draft changes, Escape works even while an input has focus.
  await page.locator('#se-floppies').fill('999');await page.keyboard.press('Escape');
  await page.locator('#save-editor').waitFor({state:'hidden'});
  assert.equal(await page.evaluate(()=>window.__osb.save.floppies),17);
  await page.reload();await page.waitForFunction(()=>!!window.__osb);await page.evaluate(()=>cancelAnimationFrame(window.__osb.raf));assert.equal(await page.evaluate(()=>window.__osb.save.floppies),17);
  assert.deepEqual(errors,[]);
  console.log(`Chromium save editor PASS ${viewport.width}x${viewport.height}: title mouse/touch entry, 39 boss controls, validation, Chapter 4 apply/play/reload, backup restore, cancel/Escape; no page errors.`);
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
