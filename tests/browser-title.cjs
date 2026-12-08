// Optional real-browser regression. Requires playwright-core and a Chromium binary.
// See README: Browser title regression. No browser dependencies are bundled with the game.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium: playwright} = require('playwright-core');

(async () => {
  let executablePath = process.env.CHROMIUM_EXECUTABLE_PATH;
  let args = ['--no-sandbox', '--disable-dev-shm-usage'];
  if (!executablePath) {
    const {default: chromium} = await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);
    executablePath = await chromium.executablePath();
    args = chromium.args;
  }
  const browser = await playwright.launch({executablePath, args, headless:true});
  try {
    for (const viewport of [{width:1280,height:720}, {width:740,height:800}]) {
      const context = await browser.newContext({viewport, hasTouch:viewport.width<800});
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(process.env.GAME_URL || 'http://127.0.0.1:6767/');
      await page.waitForFunction(() => !!window.__osb);
      await page.evaluate(() => cancelAnimationFrame(window.__osb.raf));
      for (const lowSpec of [false,true]) for (const count of [0,1,2,6,39]) {
        const result = await page.evaluate(({count,lowSpec}) => {
          const g=window.__osb, keys=Object.keys(g.save.journeysCleared);
          // Use actual roster keys, including a fresh-save case with no leaves.
          const roster=g.levelNodes().map(n=>n.i);
          for(const key of keys)delete g.save.journeysCleared[key];
          g.save.defeated.fill(false);
          // The source has a lexical BOSSES registry, also used by levelNodes.
          for(const i of roster.slice(0,count)){g.save.defeated[i]=true;g.save.journeysCleared[BOSSES[i].key]=true;}
          g.save.lowSpec=lowSpec;g.save.pendingJourney=null;g.save.chapter2Complete=false;
          g.setState('menu');g.time=3;
          const drawn=[], original=g.drawUiButton;
          g.drawUiButton=function(button,primary){drawn.push(button.id);return original.call(this,button,primary);};
          try {g.draw();} finally {g.drawUiButton=original;}
          const pixel=Array.from(g.ctx.getImageData(110,355,1,1).data);
          return {drawn,expected:g.menuBtns().map(b=>b.id),pixel};
        }, {count,lowSpec});
        assert.deepEqual(result.drawn,result.expected,`complete title render: ${count} segments, lowSpec=${lowSpec}`);
        assert.deepEqual(result.pixel.slice(0,3),[8,145,178],'Play button is visibly painted on the canvas');
      }
      // Recreate the reported two-clear save, then verify it survives an actual reload.
      await page.evaluate(() => {
        const g=window.__osb;g.save.defeated.fill(false);g.save.defeated[0]=g.save.defeated[1]=true;
        g.save.journeysCleared={sys6:true,w1:true};g.save.prologueSeen=true;g.save.lowSpec=false;g.persist();
      });
      await page.reload();
      await page.waitForFunction(() => !!window.__osb);
      await page.evaluate(() => {const g=window.__osb;cancelAnimationFrame(g.raf);g.finishBoot();g.draw();});
      if (process.env.SCREENSHOT_DIR) {
        fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});
        await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`title-${viewport.width}.png`)});
      }
      const hit = async id => {
        const point = await page.evaluate(id => {
          const g=window.__osb,b=g.menuBtns().find(b=>b.id===id),r=g.canvas.getBoundingClientRect();
          return {x:r.left+(b.x+b.w/2)*r.width/1280,y:r.top+(b.y+b.h/2)*r.height/720};
        },id);
        if(viewport.width<800)await page.touchscreen.tap(point.x,point.y);
        else await page.mouse.click(point.x,point.y);
      };
      await hit('settings');assert.equal(await page.evaluate(()=>window.__osb.state),'settings');
      await page.keyboard.press('Escape');
      await hit('play');assert.equal(await page.evaluate(()=>window.__osb.state),'levels');
      const roster=await page.evaluate(()=>({nodes:window.__osb.levelNodes().length,keys:BOSSES.map(b=>b.key)}));
      assert.equal(roster.nodes,39);for(const key of ['suse','wnt4','redhat'])assert(!roster.keys.includes(key));
      await page.keyboard.press('Escape');
      await page.evaluate(()=>{const g=window.__osb;g.save.pendingJourney='tree';g.draw();});
      await hit('play');assert.equal(await page.evaluate(()=>window.__osb.garden?.key),'tree');
      await page.keyboard.press('Escape');
      // Finally prove the animation loop continues after returning to the grown-leaf title.
      const before=await page.evaluate(()=>{const g=window.__osb;g.raf=requestAnimationFrame(g.loop);return g.time;});
      await page.waitForFunction(before=>window.__osb.time>before+.15,before);
      await page.evaluate(()=>cancelAnimationFrame(window.__osb.raf));
      assert.deepEqual(errors,[],'no uncaught browser errors');
      console.log(`Chromium title PASS: ${viewport.width}×${viewport.height}, progress leaves, both quality modes, reload, Play/Options/Resume, animation loop.`);
      // Keep contexts until browser.close(): single-process Chromium exits when a context closes.
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
