// Chapters 1–2: physical switchbacks, canopy fork, crane and cargo route.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);const browser=await pw.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
 const src=fs.readFileSync(path.join(__dirname,'headless.cjs'),'utf8');
 const controller=src.slice(src.indexOf('function walkChapter('),src.indexOf('\n{\n const maps=BOSSES'));
 const dir=process.env.SCREENSHOT_DIR||'.cache/world-early';fs.mkdirSync(dir,{recursive:true});
 try{for(const viewport of [{width:1280,height:720},{width:740,height:800}]){
 const page=await browser.newPage({viewport}),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);
 await page.evaluate(async code=>{cancelAnimationFrame(window.__osb.raf);await RPG_ART_READY;const assert=(ok,msg)=>{if(!ok)throw Error(msg);};assert.equal=(a,b,msg)=>assert(a===b,msg||`${a} !== ${b}`);const finishDialogue=g=>{while(g.garden?.dialogue)g.gardenInteract();};eval(code+';window.__earlyWalk=walkChapter;');},controller);
 for(const key of ['opening','sys6','w1','tree','w31','slack','msdos']){
 await page.evaluate(key=>{const g=window.__osb;g.save=freshSave();g.save.prologueSeen=true;g.save.gardenComplete=true;g.god=true;g.startJourney(key);while(g.garden?.dialogue)g.gardenInteract();g.garden.inv=0;g.draw();},key);
 await page.screenshot({path:path.join(dir,key+'-before-'+viewport.width+'.png')});
 await page.evaluate(()=>window.__earlyWalk(window.__osb));await page.evaluate(()=>window.__osb.draw());
 await page.screenshot({path:path.join(dir,key+'-completed-'+viewport.width+'.png')});
 assert(await page.evaluate(key=>!!window.__osb.save.journeysCleared[key],key));
 }
 assert.deepEqual(errors,[]);console.log(`Early-route Chromium PASS ${viewport.width}x${viewport.height}: opening switchbacks/ten notes, summit key/bridge/descent, canopy trail, fragile tree, crane/computer, cargo gate/climb and water/door; physical movement, 14 screenshots, no page errors.`);
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
