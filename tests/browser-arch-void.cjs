// Shared OS Mayhem combat with real Web Audio synthetic fixtures, NOT real-recording sync validation.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{
 let executablePath=process.env.CHROMIUM_EXECUTABLE_PATH,args=['--no-sandbox','--disable-dev-shm-usage'];
 if(!executablePath){const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);executablePath=await c.executablePath();args=c.args;}
 args=[...args,'--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding'];
 const browser=await pw.launch({executablePath,args,headless:true});
 try{for(const viewport of [{width:1280,height:720},{width:740,height:800}]){
  const page=await browser.newPage({viewport,hasTouch:true}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/assets/audio/chopin-op32-no2.mp3',r=>r.abort('failed'));
  await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);
  await page.evaluate(()=>{const g=window.__osb;g.save=freshSave();g.deriveUps();g.applyUpgrades(true);g.save.prologueSeen=true;g.finishBoot();g.startFight(ARCH_INDEX);});
  await page.locator('#save-editor').waitFor({state:'visible'});assert.match(await page.locator('#se-arch-message').textContent(),/requires the Nocturne/);
  const original=await page.evaluate(()=>JSON.stringify(window.__osb.save));
  await page.getByRole('button',{name:'Test Arch Linux',exact:true}).click();await page.waitForFunction(()=>document.querySelector('#se-arch-message').textContent.startsWith('Audio not started'));
  assert.equal(await page.evaluate(()=>window.__osb.state),'menu');
  await page.locator('#se-arch-file').setInputFiles({name:'wrong.mp3',mimeType:'audio/mpeg',buffer:Buffer.from('wrong recording')});
  await page.getByRole('button',{name:'Test Arch Linux',exact:true}).click();await page.waitForFunction(()=>document.querySelector('#se-arch-message').textContent.includes('Different recording'));
  assert.equal(await page.evaluate(()=>JSON.stringify(window.__osb.save)),original,'failed loading never edits saves');
  await page.evaluate(()=>{
   initAudio();const g=window.__osb,b=AC.createBuffer(1,344*8000,8000),data=b.getChannelData(0);
   for(let t=2;t<341;t+=.48){const n=Math.floor(t*8000);for(let j=0;j<200;j++)data[n+j]=Math.sin(j*.4)*Math.exp(-j/32)*.6;}
   g.archBuffer=b;g.archChart=buildArchChart(b,{...ARCH_SCORE,duration:b.duration});g.save.power.hp=3500;g.save.power.atk=45000;g.save.power.ups.cool=1;g.save.mobileControls=true;g.deriveUps();g.persist();g.god=true;
  });
  await page.getByRole('button',{name:'Test Arch Linux',exact:true}).click();
  await page.waitForFunction(()=>!!window.__osb.archTest);await page.evaluate(()=>cancelAnimationFrame(window.__osb.raf));
  if(await page.evaluate(()=>window.__osb.archTest.status==='paused'&&!window.__osb.archTest.starting))await page.keyboard.press('KeyP');
  try{await page.waitForFunction(()=>window.__osb.archTest?.status==='playing');}catch(e){console.error('Arch launch diagnostics',await page.evaluate(()=>({state:window.__osb.state,music:window.__osb.archTest?.status,reason:window.__osb.archTest?.message,loader:document.querySelector('#se-arch-message').textContent})),errors);throw e;}
  // Explicit gameplay stepping avoids headless compositor stalls; transport uses real Web Audio.
  await page.evaluate(()=>cancelAnimationFrame(window.__osb.raf));
  assert.deepEqual(await page.evaluate(()=>{const g=window.__osb;return {state:g.state,hp:g.p.maxHp,atk:g.baseShot,infinite:g.boss.hp===Infinity,practice:g.p.hp===Infinity,secondPlayer:'hp' in g.archTest||'x' in g.archTest};}),{state:'fight',hp:3500,atk:45000,infinite:true,practice:true,secondPlayer:false});
  await page.waitForTimeout(300);assert(await page.evaluate(()=>window.__osb.archTest.transport.now()>.1));
  const origin=await page.evaluate(()=>({x:window.__osb.p.x,y:window.__osb.p.y}));await page.keyboard.down('KeyD');await page.keyboard.down('KeyW');await page.evaluate(()=>{const g=window.__osb;g.stepArchTest(g.archTest.time+.1);});await page.keyboard.up('KeyD');await page.keyboard.up('KeyW');
  assert(await page.evaluate(o=>window.__osb.p.x>o.x&&window.__osb.p.y<o.y,origin));
  await page.keyboard.down('ShiftLeft');await page.evaluate(()=>{const g=window.__osb;g.stepArchTest(g.archTest.time+.01);});await page.keyboard.up('ShiftLeft');assert(await page.evaluate(()=>window.__osb.p.inv>0&&window.__osb.p.dashCd>0));
  await page.keyboard.down('KeyJ');await page.evaluate(()=>{const g=window.__osb;g.stepArchTest(g.archTest.time+.01);});await page.keyboard.up('KeyJ');assert(await page.evaluate(()=>window.__osb.bullets.some(b=>b.dmg===45000)&&window.__osb.save.stats.shots>0));
  await page.keyboard.press('KeyP');assert(await page.evaluate(()=>window.__osb.paused&&window.__osb.archTest.status==='paused'));
  const paused=await page.evaluate(()=>window.__osb.archTest.transport.now());await page.waitForTimeout(120);assert.equal(await page.evaluate(()=>window.__osb.archTest.transport.now()),paused);
  await page.keyboard.press('KeyP');await page.waitForFunction(()=>window.__osb.archTest.status==='playing');await page.waitForTimeout(250);assert(await page.evaluate(t=>window.__osb.archTest.transport.now()>t+.05,paused));
  const point=async(x,y)=>page.evaluate(({x,y})=>{const r=window.__osb.canvas.getBoundingClientRect();return{x:r.left+x*r.width/1280,y:r.top+y*r.height/720};},{x,y});
  const tapChip=async id=>{const b=await page.evaluate(id=>{const b=window.__osb.fightChips().find(b=>b.id===id);return{x:b.x+b.w/2,y:b.y+b.h/2};},id),p=await point(b.x,b.y);await page.touchscreen.tap(p.x,p.y);};
  await tapChip('pause');assert(await page.evaluate(()=>window.__osb.paused));await tapChip('pause');await page.waitForFunction(()=>window.__osb.archTest.status==='playing');
  // Existing OS Mayhem left joystick + right aim/shoot, not drag-to-position movement.
  const session=await page.context().newCDPSession(page),left=await point(380,430);
  await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...left,id:5}]});await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:left.x+35,y:left.y-35,id:5}]});assert(await page.evaluate(()=>window.__osb.joy.id!==-1&&window.__osb.keys.has('KeyD')&&window.__osb.keys.has('KeyW')));
  await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert.equal(await page.evaluate(()=>window.__osb.joy.id),-1);
  // Shared repair pickup and wheel pause/resume.
  await page.evaluate(()=>{const g=window.__osb;g.p.hp=1;g.hearts.push({x:g.p.x,y:g.p.y,t:0,life:9});g.stepArchTest(g.archTest.time+.02);});assert(await page.evaluate(()=>window.__osb.p.hp>1));
  await page.evaluate(()=>window.__osb.openWheel());assert.equal(await page.evaluate(()=>window.__osb.state),'wheel');assert.equal(await page.evaluate(()=>window.__osb.archTest.status),'paused');assert.equal(await page.evaluate(()=>window.__osb.paused),false);
  await page.evaluate(()=>{const g=window.__osb;g.wheel.phase='result';g.wheel.lethal=false;g.closeWheel();});await page.waitForFunction(()=>window.__osb.archTest.status==='playing');
  await page.evaluate(()=>{const g=window.__osb;g.archTest.transport.pause(g.archTest.time);g.canisterT=-999;});
  for(let phase=0;phase<4;phase++){
   await page.evaluate(phase=>{const g=window.__osb,a=g.archTest;a.status='playing';g.paused=false;a.time=a.chart.phases[phase];a.nextEvent=a.chart.events.findIndex(e=>e.at>=a.time);if(a.nextEvent<0)a.nextEvent=a.chart.events.length;g.projs=[];g.p.hp=g.p.maxHp;g.p.x=450;g.p.y=500;const end=a.time+4;while(a.time<end-1e-8)g.stepArchTest(Math.min(end,a.time+.2));g.draw();},phase);
   if(process.env.SCREENSHOT_DIR){fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`arch-${viewport.width}-p${phase+1}.png`)});}
  }
  await page.evaluate(()=>{const g=window.__osb,a=g.archTest;a.time=a.chart.duration-.1;a.nextEvent=a.chart.events.length;g.stepArchTest(a.chart.duration);g.draw();});
  assert.deepEqual(await page.evaluate(()=>({state:window.__osb.state,money:window.__osb.save.floppies,cleared:window.__osb.save.defeated[ARCH_INDEX],after:window.__osb.save.pendingJourney})),{state:'bossDead',money:1,cleared:true,after:'arch'});
  await page.evaluate(()=>{const g=window.__osb;g.killBoss();g.startFight(ARCH_INDEX);});await page.waitForFunction(()=>window.__osb.archTest?.status==='playing');
  await page.evaluate(()=>{const g=window.__osb;g.god=false;g.p.hp=1;g.p.inv=0;g.p.shieldQ=0;g.add({x:g.p.x,y:g.p.y,r:25,life:1});g.stepArchTest(.02);g.draw();});assert.equal(await page.evaluate(()=>window.__osb.state),'gameover');assert.equal(await page.evaluate(()=>window.__osb.save.stats.deaths),1);
  await page.keyboard.press('KeyR');await page.waitForFunction(()=>window.__osb.archTest?.status==='playing');assert.equal(await page.evaluate(()=>window.__osb.p.hp),3500);assert.equal(await page.evaluate(()=>window.__osb.archTest.time),0);
  await page.keyboard.press('KeyB');assert.equal(await page.evaluate(()=>window.__osb.state),'garden');assert.equal(await page.evaluate(()=>window.__osb.save.fleeBoss),'arch');assert.equal(await page.evaluate(()=>window.__osb.archTest),null);
  await page.keyboard.press('KeyB');await page.waitForFunction(()=>window.__osb.archTest?.status==='playing');assert.equal(await page.evaluate(()=>window.__osb.archTest.time),0);assert.equal(await page.evaluate(()=>window.__osb.save.floppies),1);
  await page.keyboard.press('KeyP');await page.keyboard.press('KeyM');assert.equal(await page.evaluate(()=>window.__osb.archTest),null);assert.equal(await page.evaluate(()=>window.__osb.state),'menu');
  assert.deepEqual(errors,[]);console.log(`Chromium Arch shared combat PASS ${viewport.width}x${viewport.height}: normal fight/HP/ATK/jetpack/dash/bullets/touch joystick/HUD/repairs/wheel; real synthetic-buffer audio pause/resume; four phase renders; normal victory/+1 floppy/aftermath, death/retry, flee/rematch. Real recording alignment NOT tested.`);
  await page.goto('about:blank');
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
