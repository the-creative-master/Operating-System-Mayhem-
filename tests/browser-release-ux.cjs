// Browser-only UX/lifecycle checks, not Android-device certification.
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{const{default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);const browser=await pw.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
const dir=process.env.SCREENSHOT_DIR||'.cache/release-ux';fs.mkdirSync(dir,{recursive:true});
try{for(const viewport of [{width:1280,height:720},{width:844,height:390},{width:390,height:844}].filter(v=>!process.env.ONLY_WIDTH||v.width===Number(process.env.ONLY_WIDTH))){
 const touch=viewport.width!==1280,context=await browser.newContext({viewport,hasTouch:touch,isMobile:touch}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:6767/');await page.waitForFunction(()=>window.__osb);await page.evaluate(async()=>{cancelAnimationFrame(window.__osb.raf);await RPG_ART_READY;});
 assert.equal(await page.evaluate(()=>freshSave().mobileControls),touch,'new coarse-pointer save has working combat controls');
 await page.evaluate(()=>{const g=window.__osb;g.save=freshSave();g.startJourney('wxp');g.garden.dialogue=null;g.garden.noteT=0;g.garden.inv=0;g.worldCamera();g.draw();});
 await page.screenshot({path:path.join(dir,`projection-${viewport.width}.png`)});
 const sizes=await page.evaluate(()=>{const g=window.__osb,r=g.canvas.getBoundingClientRect();return g.gardenControls().filter(b=>b.y>=630).concat(g.gardenShopRect()).map(b=>({x:b.x,y:b.y,w:b.w,h:b.h,cssW:b.w*r.width/1280,cssH:b.h*r.height/720}));});
 for(let i=0;i<sizes.length;i++){const a=sizes[i];assert(a.x>=0&&a.x+a.w<=1280&&a.y+a.h<=720);for(const b of sizes.slice(i+1))assert(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,'controls do not overlap');if(viewport.width===844)assert(a.cssW>=44&&a.cssH>=44,'landscape phone target is at least 44 CSS px');}
 const hit=await page.evaluate(()=>{const r=window.__osb.canvas.getBoundingClientRect();return {x:r.left+540*r.width/1280,y:r.top+667*r.height/720};});if(touch)await page.touchscreen.tap(hit.x,hit.y);else await page.mouse.click(hit.x,hit.y);
 assert(await page.evaluate(()=>window.__osb.garden.world.mapOpen));
 const x=await page.evaluate(()=>window.__osb.garden.x);await page.keyboard.down('KeyD');await page.evaluate(()=>{for(let i=0;i<60;i++)window.__osb.update(1/60);window.__osb.draw();});await page.keyboard.up('KeyD');assert.equal(await page.evaluate(()=>window.__osb.garden.x),x);
 await page.screenshot({path:path.join(dir,`field-map-${viewport.width}.png`)});await page.keyboard.press('Escape');assert.equal(await page.evaluate(()=>window.__osb.garden.world.mapOpen),false);assert.equal(await page.evaluate(()=>window.__osb.state),'garden','Escape closes map, not journey');
 await page.evaluate(()=>{const g=window.__osb;g.keys.add('KeyD');g.gardenTouch.set(42,'KeyD');g.mouse.down=true;g.joy.id=42;g.aimTouchId=43;window.dispatchEvent(new Event('blur'));});
 assert(await page.evaluate(()=>{const g=window.__osb;return !g.keys.size&&!g.mouse.down&&g.joy.id===-1&&g.aimTouchId===-1&&!g.gardenTouch.size;}));
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden;});
 const before=await page.evaluate(()=>({time:window.__osb.time,x:window.__osb.garden.x}));await page.evaluate(()=>{for(let i=0;i<60;i++)window.__osb.update(1/60);});assert.deepEqual(await page.evaluate(()=>({time:window.__osb.time,x:window.__osb.garden.x})),before);
 assert(await page.locator('#session-pause').isVisible());await page.screenshot({path:path.join(dir,`background-pause-${viewport.width}.png`)});await page.getByRole('button',{name:'Return to game'}).click();assert.equal(await page.evaluate(()=>window.__osb.appSuspended),false);assert.equal(await page.locator('#session-pause').isVisible(),false);
 // Explicit preferences survive reload, rather than being overwritten by detection.
 await page.evaluate(()=>{window.__osb.save.mobileControls=false;window.__osb.persist();});await page.reload();await page.waitForFunction(()=>window.__osb);await page.evaluate(()=>cancelAnimationFrame(window.__osb.raf));assert.equal(await page.evaluate(()=>window.__osb.save.mobileControls),false);
 assert.deepEqual(errors,[]);console.log(`Release UX PASS ${viewport.width}x${viewport.height}: named-map real input/pause, no overlapping controls, background save/freeze, blur cleanup, explicit resume and saved input preference${viewport.width===844?', >=44px landscape touch targets':''}.`);
 // Keep contexts until final browser.close; single-process Chromium cannot
 // reliably reopen after destroying its final page.
}}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
