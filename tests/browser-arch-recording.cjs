// Actual bundled MP3: local fetch/hash/decode/play/clock/cues/export, with all external networking blocked.
// This is not a listening review or a claim of zero-ms audio/display latency.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {pathToFileURL}=require('node:url'),{chromium:pw}=require('playwright-core');
(async()=>{
 const bytes=fs.readFileSync(path.join(__dirname,'../assets/audio/chopin-op32-no2.mp3'));
 assert.equal(bytes.length,6925312);assert.equal(crypto.createHash('sha1').update(bytes).digest('hex'),'9fd17398cc369dc75cfab4eb97dc4f4f16196383');
 let executablePath=process.env.CHROMIUM_EXECUTABLE_PATH,args=['--no-sandbox','--disable-dev-shm-usage'];
 if(!executablePath){const {default:c}=await import(pathToFileURL(require.resolve('@sparticuz/chromium')).href);executablePath=await c.executablePath();args=c.args;}
 if(process.env.SCREENSHOT_DIR)fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});
 const browser=await pw.launch({executablePath,args,headless:true});
 try{for(const viewport of [{width:1280,height:720},{width:740,height:800}]){
  const page=await browser.newPage({viewport}),errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://**',r=>{external.push(r.request().url());return r.abort('blockedbyclient');});
  await page.goto(process.env.GAME_URL||'http://127.0.0.1:6767/');await page.waitForFunction(()=>!!window.__osb);
  await page.evaluate(()=>{const g=window.__osb;g.save=freshSave();g.save.prologueSeen=true;g.deriveUps();g.finishBoot();g.setState('menu');g.openSaveEditor();g.god=true;});
  await page.getByRole('button',{name:'Test Arch Linux',exact:true}).click();await page.waitForFunction(()=>window.__osb.archTest?.status==='playing',undefined,{timeout:30000});
  await page.evaluate(()=>cancelAnimationFrame(window.__osb.raf));
  const report=await page.evaluate(()=>{
   const g=window.__osb,a=g.archTest,data=g.archBuffer.getChannelData(0);let peak=0;for(let i=0;i<Math.min(data.length,g.archBuffer.sampleRate*15);i++)peak=Math.max(peak,Math.abs(data[i]));
   return {state:g.state,bytes:g.archRecordingBytes.length,duration:g.archBuffer.duration,sampleRate:g.archBuffer.sampleRate,sourceIsActual:a.transport.source.buffer===g.archBuffer,peak,onsets:a.chart.onsets.length,cues:a.chart.events.length,phaseSeconds:a.chart.phases,sha1:ARCH_RECORDING.sha1};
  });
  assert.equal(report.state,'fight');assert.equal(report.bytes,6925312);assert(report.duration>340&&report.duration<347);assert(report.sourceIsActual);assert(report.peak>.01);assert(report.onsets>100);assert(report.cues>100);
  // Independent PCM sanity check of the opening articulation: 5ms RMS windows
  // cross the noise floor at the same instant as the chart (not center-window pre-echo).
  const opening=await page.evaluate(()=>{const g=window.__osb,d=g.archBuffer.getChannelData(0),sr=g.archBuffer.sampleRate;let onset=null;
   for(let t=.60;t<.72;t+=.001){let sum=0,n=0;for(let i=Math.floor(t*sr);i<Math.floor((t+.004)*sr);i++){sum+=d[i]*d[i];n++;}if(Math.sqrt(sum/n)>.0015){onset=t;break;}}
   const events=g.archTest.chart.events;return {pcm:onset,chart:events[0].at,count:events.length,rows:ARCH_SCORE.attacks.length,sourceMatch:events.every(e=>e.at===ARCH_SCORE.attacks[e.sourceId][0]),fixed:JSON.stringify(events)===JSON.stringify(g.archChart.events)};
  });
  assert(Math.abs(opening.pcm-opening.chart)<.012,'opening cue matches decoded PCM onset within 12ms');assert.equal(opening.count,opening.rows);assert(opening.sourceMatch&&opening.fixed,'no timer thinning or run remix');
  const stage=await page.evaluate(()=>{const g=window.__osb;g.drawBg();const set=g.archStageCanvas,ctx=set.getContext('2d'),curtain=[...ctx.getImageData(60,300,1,1).data],floor=[...ctx.getImageData(640,550,1,1).data];g.save.lowSpec=true;g.drawBg();g.save.lowSpec=false;return {curtain,floor,cached:set===g.archStageCanvas};});
  assert(stage.cached);assert(stage.curtain[0]>stage.curtain[2],'red velvet curtain is painted');assert(stage.floor[0]>stage.floor[2],'warm wood stage replaces black void');
  const initial=await page.evaluate(()=>window.__osb.archTest.transport.now());await page.waitForTimeout(300);assert(await page.evaluate(t=>window.__osb.archTest.transport.now()>t+.1,initial));
  await page.keyboard.press('KeyP');assert(await page.evaluate(()=>window.__osb.paused));await page.keyboard.press('KeyP');await page.waitForFunction(()=>window.__osb.archTest.status==='playing');
  // Real recording-derived cue launches through the shared projectile system.
  await page.evaluate(()=>{const g=window.__osb,a=g.archTest;a.transport.pause(a.time);a.status='playing';g.paused=false;g.canisterT=-999;const target=a.chart.events[0].at+.02;while(a.time<target-1e-8)g.stepArchTest(Math.min(target,a.time+.2));g.draw();});
  assert(await page.evaluate(()=>window.__osb.projs.some(q=>q.musicCue===0)));
  // Every new family enters the normal collision/render system; screenshots are explicit fixtures.
  for(const kind of ['helix','crossfire','comets','cage','lances','scissors','singularity']){
   await page.evaluate(kind=>{const g=window.__osb,a=g.archTest;g.projs=[];g.lasers=[];g.parts=[];g.hearts=[];g.p.x=620;g.p.y=600;g.p.vx=g.p.vy=0;g.p.inv=0;
    const event={id:0,at:2,phase:3,kind,seed:.4,lead:1.2,life:['cage','lances'].includes(kind)?1.65:kind==='scissors'?.8:3.2};
    a.chart={duration:20,phases:[0,0,0,0],events:[event],onsets:[]};a.time=1;a.phase=3;a.nextEvent=0;a.targets=new Map();a.status='playing';g.paused=false;g.prepareArchWarnings(1);g.draw();},kind);
   if(process.env.SCREENSHOT_DIR&&['scissors','singularity'].includes(kind))await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`${kind}-warning-${viewport.width}.png`)});
   await page.evaluate(()=>{const g=window.__osb;for(let i=1;i<=7;i++)g.stepArchTest(1+i*.2);g.draw();});
   const hazards=await page.evaluate(()=>({p:window.__osb.projs.length,l:window.__osb.lasers.length,finite:window.__osb.projs.every(q=>[q.x,q.y,q.vx,q.vy].every(Number.isFinite))}));
   assert(hazards.p+hazards.l>0,kind+' launches');assert(hazards.finite);if(kind==='scissors')assert.equal(hazards.l,2);
   if(process.env.SCREENSHOT_DIR)await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`${kind}-${viewport.width}.png`)});
   await page.evaluate(()=>{const g=window.__osb;g.save.lowSpec=true;g.draw();g.save.lowSpec=false;});
  }
  for(const [register,velocity] of [['bass',.4],['inner',.5],['treble',.4],['treble',.95]]){
   await page.evaluate(({register,velocity})=>{const g=window.__osb,a=g.archTest;g.projs=[];g.lasers=[];g.parts=[];g.p.x=630;g.p.y=630;const e={id:0,at:2,phase:3,kind:'notes',pitch:79,register,velocity,seed:.58,lead:.65,life:2.1};a.chart={duration:20,phases:[0,0,0,0],events:[e],onsets:[]};a.time=1.5;a.nextEvent=0;a.targets=new Map();a.status='playing';g.paused=false;g.prepareArchWarnings(1.5);for(let i=1;i<=5;i++)g.stepArchTest(1.5+i*.2);g.draw();},{register,velocity});
   assert(await page.evaluate(()=>window.__osb.projs.filter(q=>q.musicNote).length>=5),'expressive '+register+' volley');
   if(process.env.SCREENSHOT_DIR)await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`concert-${register}-${velocity}-${viewport.width}.png`)});
  }
  // Dispatch trace across the entire actual score (explicit stepping, not a live
  // playback latency certification). Verify no missed/duplicate/late cues.
  const dispatch=await page.evaluate(()=>{const g=window.__osb,a=g.archTest;g.projs=[];g.lasers=[];g.parts=[];a.chart=g.archChart;a.time=0;a.phase=0;a.nextEvent=0;a.targets=new Map();a.status='playing';g.paused=false;
   let peak=0,beams=0;const seen=[],original=g.spawnArchCue;g.spawnArchCue=function(e){seen.push({id:e.id,error:this.archTest.time-e.at});return original.call(this,e);};
   try{const end=a.chart.duration-.1;while(a.time<end-1e-8){g.stepArchTest(Math.min(end,a.time+.2));peak=Math.max(peak,g.projs.length);beams=Math.max(beams,g.lasers.length);}}finally{g.spawnArchCue=original;}
   return {peak,beams,seen:seen.length,expected:a.chart.events.filter(e=>e.at<=a.time).length,unique:new Set(seen.map(e=>e.id)).size,maxError:Math.max(...seen.map(e=>Math.abs(e.error)))};
  });
  assert(dispatch.peak<420&&dispatch.beams<=4,'full-song expressive chart stays bounded');assert.equal(dispatch.seen,dispatch.expected);assert.equal(dispatch.unique,dispatch.seen);assert(dispatch.maxError<.000001,'audio-clock dispatch error below 1 microsecond in deterministic stepping');
  const pressure=await page.evaluate(()=>{const g=window.__osb,a=g.archTest,result=[];a.chart=g.archChart;
   for(let phase=0;phase<4;phase++){g.projs=[];g.lasers=[];a.time=a.chart.phases[phase];a.phase=phase;a.status='playing';g.paused=false;a.targets=new Map();a.nextEvent=a.chart.events.findIndex(e=>e.at>=a.time);let peak=0,beams=0;const end=a.time+10;
    while(a.time<end-1e-8){g.stepArchTest(Math.min(end,a.time+.2));peak=Math.max(peak,g.projs.length);beams=Math.max(beams,g.lasers.length);}result.push({phase:phase+1,peak,beams});}
   g.parts=[];g.draw();return result;});
  assert(pressure.every(p=>p.peak<420&&p.beams<=4),'bounded combined attacks');assert(pressure.some(p=>p.peak>20),'real score layers piano voices');
  if(process.env.SCREENSHOT_DIR)await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`combined-finale-${viewport.width}.png`)});
  // Export must include the actual recording and credits, not merely a link.
  await page.evaluate(()=>{const g=window.__osb;g.__zipFiles=[];g.makeZip=files=>{g.__zipFiles=files.map(f=>({name:f.name,length:f.bytes?.length,text:f.text}));return new Blob(['test zip']);};});
  const download=page.waitForEvent('download');await page.evaluate(()=>window.__osb.downloadZip());await download;
  const zip=await page.evaluate(()=>window.__osb.__zipFiles);assert(zip.some(f=>f.name==='assets/audio/chopin-op32-no2.chart.json'&&JSON.parse(f.text).attacks.length===1978));assert(zip.some(f=>f.name==='assets/audio/chopin-op32-no2.mp3'&&f.length===6925312));assert(zip.some(f=>f.name==='assets/audio/ATTRIBUTION.md'&&f.text.includes('Olga Gurevich')&&f.text.includes('CC BY 4.0')));
  if(process.env.SCREENSHOT_DIR){fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,`real-recording-${viewport.width}.png`)});fs.writeFileSync(path.join(process.env.SCREENSHOT_DIR,`recording-report-${viewport.width}.json`),JSON.stringify({...report,opening,stage,dispatch,pressure},null,2)+'\n');}
  assert.deepEqual(external,[],'no external requests needed');assert.deepEqual(errors,[]);console.log(`Bundled Arch recording PASS ${viewport.width}x${viewport.height}: hash-verified ${report.bytes} bytes, ${report.duration.toFixed(6)}s decoded audio, ${report.onsets} analyzed articulations/${report.cues} fixed cues; opening PCM check + full-score dispatch error ${dispatch.maxError.toExponential(2)}s, actual Web Audio source/clock/pause/resume, shared cue launch + all seven new attack-family renders/telegraphs, music+credits in ZIP, zero external requests. Not a musical-alignment certification.`);
  await page.evaluate(()=>window.__osb.setState('menu'));await page.goto('about:blank');
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
