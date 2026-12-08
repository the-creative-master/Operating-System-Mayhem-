// Headless smoke test: stub DOM + canvas, run the game for thousands of frames across states.
const grad = { addColorStop() {} };
function makeCtx() {
  const ctx = {};
  const noop = () => {};
  const calls = [];
  // Do not silently accept Canvas API misuse: browsers enforce WebIDL arity.
  const required = { ellipse:7, arc:5, arcTo:5, moveTo:2, lineTo:2,
    bezierCurveTo:6, quadraticCurveTo:4, fillRect:4, strokeRect:4, clearRect:4,
    fillText:3, strokeText:3, translate:2, scale:2, rotate:1 };
  const checked = Object.fromEntries(Object.entries(required).map(([name,min])=>[name,(...args)=>{
    if(args.length<min)throw new TypeError(`${name}: ${min} arguments required, ${args.length} provided`);
    if(name==='ellipse'&&(args[2]<0||args[3]<0))throw new RangeError('ellipse: negative radius');
    if(name==='arc'&&args[2]<0)throw new RangeError('arc: negative radius');
    if(name==='fillText')calls.push(String(args[0]));
  }]));
  return new Proxy({}, {
    get(t, k) {
      if (k === '__textCalls') return calls;
      if (checked[k]) return checked[k];
      if (k === 'measureText') return () => ({ width: 80 });
      if (k === 'createLinearGradient' || k === 'createRadialGradient' || k === 'createPattern') return () => grad;
      if (k === 'getImageData') return () => ({ data: new Uint8ClampedArray(4) });
      if (k === 'canvas') return null;
      if (typeof k === 'string') {
        if (!(k in t)) t[k] = noop;
        return t[k];
      }
      return t[k];
    },
    set(t, k, v) { t[k] = v; return true; }
  });
}
const mkEl = () => ({
  style: {}, textContent: '', innerHTML: '', value: '', checked: false,
  addEventListener() {}, removeEventListener() {}, appendChild() {}, remove() {}, click() {},
  getBoundingClientRect: () => ({left:0,top:0,width:1280,height:720}),
  classList: { add() {}, remove() {}, toggle() {} },
  getContext: () => makeCtx(), width: 240, height: 240,
});
const canvas = mkEl(); canvas.width = 1280; canvas.height = 720;
global.window = global;
// This suite exercises the preserved physical-world campaign, not FRAME.
global.location = {search:'?legacy=1'};
global.document = {
  getElementById: id => (id === 'game' ? canvas : mkEl()),
  createElement: () => mkEl(),
  querySelector: () => mkEl(),
  addEventListener() {},
};
const store = new Map();
global.localStorage = {
  getItem: k => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: k => store.delete(k),
  clear: () => store.clear(),
};
global.requestAnimationFrame = () => 0;
global.addEventListener = () => {};
global.focus = () => {};
global.devicePixelRatio = 1;

const html = require('fs').readFileSync(require('path').join(__dirname, '../index.html'), 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1];
// expose internals: run the file, then grab the Game class by exporting via eval trick
const epilogue = '\n;globalThis.__archDefs={ARCH_SCORE,buildArchChart,archPhaseAt,archEventGeometry,ArchAudioTransport,setAudio:c=>AC=c};globalThis.__Game=Game;globalThis.__defs={BOSSES,BOSS_INDEX,MAIN_COUNT,HOUSE_ROOMS,HOUSE_LEVELS,MAYHEM_HEIGHT,MAYHEM_STEPS,makeMayhemPlatforms,xpToNext,LEGACY_42_KEYS,LEGACY_ORDER_BY_LEN,PHASE2,ARCH_INDEX,DEV_CODE_SHA256,loadSave,SAVE_KEY,editorDestinations};globalThis.__journeys={JOURNEY_CHAPTERS,makeJourney,OMNI_INDEX,JOURNEY_MINIBOSSES,WHEEL_SLOTS,STORY_CHAPTERS,STORY_BOSS_ORDER};';
eval(src + epilogue);
const Game = globalThis.__Game;
if (!Game) { console.log('FAIL: Game class not found'); process.exit(1); }

const assert = require('node:assert/strict');
const {BOSSES,BOSS_INDEX,MAIN_COUNT,HOUSE_ROOMS,HOUSE_LEVELS,MAYHEM_HEIGHT,MAYHEM_STEPS,makeMayhemPlatforms,xpToNext,LEGACY_42_KEYS,LEGACY_ORDER_BY_LEN,PHASE2,ARCH_INDEX,DEV_CODE_SHA256,loadSave,SAVE_KEY}=globalThis.__defs;
// Deterministic decoded-audio fixture: no browser/network or musical-alignment claim.
const archContext={state:'running',currentTime:0,createGain:()=>({gain:{value:1},connect(){},disconnect(){}}),resume:async()=>{}};
function game() { store.clear(); const g=new Game(canvas);g.god=true;g.save.gardenComplete=true;g.archBuffer={duration:8};g.archChart={duration:8,phases:[0,2,4,6],onsets:[],events:[]};g.archContext=archContext;return g; }
function finishArch(g){g.archTest.status='playing';g.paused=false;g.canisterT=-999;for(let t=.2;t<g.archChart.duration;t+=.2)g.stepArchTest(t);g.stepArchTest(g.archChart.duration);}
function step(g,n,draw=true) {for(let i=0;i<n;i++){g.update(1/60);if(draw)g.draw();}}
function kill(g) {for(let n=0;n<10 && g.state==='fight';n++)g.damageBoss(1e16,g.boss.x,g.boss.y,{quiet:true});}
function bullet(g,a) {g.bullets=[{x:a.x,y:a.y,vx:0,vy:0,life:1,dmg:1e15,crit:false}];g.update(1/60);}
for(const low of [false,true]) {
  const g=game();g.save.lowSpec=low;
  for(let i=0;i<BOSSES.length;i++) {
    g.startFight(i);const before=g.save.stats.kills,coins=g.save.floppies;
    g.damageBoss(1e16,g.boss.x,g.boss.y,{quiet:true});
    if(i===ARCH_INDEX){assert.equal(g.boss.hp,Infinity);assert.equal(g.save.stats.kills,before);finishArch(g);}
    else if(BOSSES[i].key==='debian'){
      assert.equal(g.state,'garden');assert.equal(g.garden.key,'debianChase');assert.equal(g.save.stats.kills,before);
      while(g.garden.dialogue)g.gardenInteract();
      for(let n=0;n<3;n++){const a=g.garden,b=a.bombs[n];a.x=b.x;a.y=b.y;g.gardenInteract();g.throwChaseBomb();g.updateChapterThree(.8);}
    }else if(BOSSES[i].key==='w98'){
      assert.equal(g.garden.key,'bsod98');assert.equal(g.save.stats.kills,before);finishWindows98(g);
    }else{
    assert.equal(g.state,'fight',BOSSES[i].key+' first death must not win');
    assert(g.boss.reviving,BOSSES[i].key+' revival');
    assert.equal(g.save.stats.kills,before);
    const hp=g.boss.hp;g.damageBoss(1000,0,0);assert.equal(g.boss.hp,hp,'revival immunity');
    step(g,BOSSES[i].key==='msdos'?660:210);assert(g.boss.phase2,BOSSES[i].key+' phase 2 starts');
    if(g.boss.p2Split) {
      assert.equal(g.adds.length,PHASE2[BOSSES[i].key].pieces);
      assert(g.boss.dead);assert.equal(g.combatTarget().piece,true);
      if(i===0){assert(g.adds.every(a=>a.hp===20000));assert.equal(g.splitHealth(),100000);}
      for(const a of [...g.adds]) {
        const left=g.adds.filter(x=>!x.dead).length;
        bullet(g,a);
        if(left>1){assert.equal(g.state,'fight');assert.equal(g.save.stats.kills,before);}
      }
    } else {
      if(BOSSES[i].key==='w11')assert.deepEqual(g.adds.map(a=>a.kind).sort(),['clone','copilot']);
      step(g,380);kill(g);
    }
    }
    assert.equal(g.state,'bossDead',BOSSES[i].key+' second death wins');
    assert.equal(g.save.defeated[i],true);
    assert.equal(g.save.stats.kills,before+1);assert.equal(g.save.floppies,coins+1,'one floppy per completed boss');
    assert.equal(g.adds.length,0);assert.equal(g.projs.length,0);
    g.killBoss();assert.equal(g.save.stats.kills,before+1,'no duplicate rewards');
  }
  console.log(`All ${BOSSES.length} bosses: normal phases + four music-clock Arch phases, split kills, spawns, rewards, rendering; lowSpec=${low}`);
}
// Roster pruning: only the three skipped encounters retire; surviving saves map by key.
{
 const retired=['suse','wnt4','redhat'];
 assert.equal(BOSSES.length,39);assert.equal(MAIN_COUNT,33);
 assert.deepEqual(BOSSES.slice(0,8).map(b=>b.key),['sys6','w1','w31','slack','msdos','w95','debian','os86']);
 const g=game();assert.equal(g.levelNodes().length,39);
 for(const key of retired){assert(!BOSSES.some(b=>b.key===key));assert(!PHASE2[key]);assert(!globalThis.__journeys.JOURNEY_CHAPTERS[key]);}
 assert.equal(LEGACY_42_KEYS[6],'w95');assert.equal(LEGACY_42_KEYS[33],'w11');assert.equal(LEGACY_42_KEYS[37],'arch');
 // Every original slot independently: never unlock the neighbouring boss by accident.
 for(let i=0;i<42;i++){
  const old={defeated:Array(42).fill(false)};old.defeated[i]=true;
  store.set(SAVE_KEY,JSON.stringify(old));const loaded=loadSave(),key=LEGACY_42_KEYS[i];
  assert.deepEqual(loaded.defeated.flatMap((v,j)=>v?[BOSSES[j].key]:[]),retired.includes(key)?[]:[key]);
  assert.deepEqual(loaded.retiredDefeated,retired.includes(key)?[key]:[]);
 }
 // Progress and an in-flight house/ruins quest survive a migration and second reload.
 for(const [key,next] of [['suse','house'],['wnt4','debian'],['redhat','debian']]){
  const old={defeated:Array(42).fill(true),pendingJourney:key,journeyProgress:{key,checkpoint:2},
   level:8,xp:12,ups:{},inventory:{intel80486:1,rage128:1,metalScraps:100},chapter2Loot:true,
   ch3:{room:'attic',basementKey:true,blueKey:true,scanner:true,scanned:[1],genuine:[1]},
   stats:{kills:42,deaths:3},journeysCleared:{sys6:true}};
  store.set(SAVE_KEY,JSON.stringify(old));let loaded=loadSave();
  assert(loaded.defeated.every(Boolean));assert.equal(loaded.pendingJourney,next);assert.equal(loaded.journeyProgress,null);
  assert.equal(loaded.level,8);assert.equal(loaded.xp,12);assert.equal(loaded.inventory.metalScraps,100);assert.equal(loaded.stats.deaths,3);
  assert(loaded.ch3.blueKey);assert(loaded.ch3.scanner);assert.deepEqual(loaded.ch3.genuine,[1]);assert(loaded.journeysCleared.sys6);
  store.set(SAVE_KEY,JSON.stringify(loaded));assert.deepEqual(loadSave(),loaded,'new keyed save reloads without remapping');
  const h=new Game(canvas);h.startCampaign();assert.equal(h.garden.key,next);finishPendingDialogue(h);h.draw();
 }
 function finishPendingDialogue(g){while(g.garden?.dialogue)g.gardenInteract();}
 // Explicit-key saves need not share today's array order.
 const keys=BOSSES.map(b=>b.key).reverse(),flags=keys.map(k=>k==='w95'||k==='arch');
 store.set(SAVE_KEY,JSON.stringify({bossKeys:keys,defeated:flags,retiredDefeated:['suse']}));
 const keyed=loadSave();assert(keyed.defeated[BOSS_INDEX.w95]);assert(keyed.defeated[BOSS_INDEX.arch]);assert.equal(keyed.defeated.filter(Boolean).length,2);assert.deepEqual(keyed.retiredDefeated,['suse']);
 // Older archive and original layouts still migrate after this second roster reduction.
 for(const [length,key,target] of [[17,'m10','cheetah'],[19,'w8','w8'],[50,'suse',null],[94,'wnt4',null],[98,'redhat',null]]){
  const order=LEGACY_ORDER_BY_LEN[length],flags=Array(length).fill(false);flags[order.indexOf(key)]=true;
  store.set(SAVE_KEY,JSON.stringify({defeated:flags}));const saved=loadSave();
  if(target)assert(saved.defeated[BOSS_INDEX[target]]);else{assert(saved.retiredDefeated.includes(key));assert(!saved.defeated.some(Boolean));}
 }
 console.log('Roster removal: 39 nodes / 33 main, no retired chapters/phases, all 42 old slots migrate by key, retired quest redirects, keyed/legacy reloads preserve progress.');
}
// XP is retired. Permanent stats migrate once and never depend on archived levels again.
{
 const g=game(),initial=JSON.stringify(g.save.power);g.addXp(1000000);g.setLevel(99);assert.equal(g.xp,0);assert.equal(JSON.stringify(g.save.power),initial);
 store.set(SAVE_KEY,JSON.stringify({defeated:Array(39).fill(false),level:40,xp:180,veteranLevel:10,veteranXp:430,ups:{cpu:6,ram:4}}));
 const saved=loadSave();assert(saved.power.atk>1000);assert(saved.power.hp>=100);assert(saved.power.ups.cpu===2);
 store.set(SAVE_KEY,JSON.stringify(saved));assert.deepEqual(loadSave(),saved,'permanent-stat migration is idempotent');
 const h=new Game(canvas),atk=h.baseShot,hp=h.maxHpVal;h.save.level=1;h.save.xp=1e9;h.deriveUps();assert.equal(h.baseShot,atk);assert.equal(h.maxHpVal,hp);
 console.log('No levels: XP/debug-level no-ops, one-time stat/utility conversion, archived levels cannot change power, stable reload.');
}
// Autofire must finish all five fragments without manual targeting.
{
 const g=game();g.startFight(BOSS_INDEX.sys6);kill(g);step(g,160);
 g.baseShot=30000;g.autoFire=true;g.canisterT=-999;
 for(let i=0;i<4000&&g.state==='fight';i++)g.update(1/60);
 assert.equal(g.state,'bossDead','autofire can finish System 6');
 g.startFight(BOSS_INDEX.sys6);assert.equal(g.adds.length,0);assert(!g.boss.phase2);assert(!g.boss.dead);
}
// Revivals cannot accumulate frozen player bullets; attacks do not truncate legacy overcap HP.
{
 const g=game();g.startFight(BOSS_INDEX.w11);kill(g);g.autoFire=true;
 step(g,60);assert.equal(g.bullets.length,0,'do not fire into a frozen revival');
 g.autoFire=false;step(g,150);
 g.save.ups.steal=0;g.p.hp=g.p.maxHp+1000000;
 const overheal=g.p.hp;g.damageAdd(g.adds[0],1,0,0,{quiet:true});assert.equal(g.p.hp,overheal);
 const first=g.adds[0],before=first.hp;
 g.dmgBoostT=5;g.damageAdd(first,100,0,0,{quiet:true});assert.equal(first.hp,before-200,'damage boost applies to adds');
 g.startFight(BOSS_INDEX.sys6);assert.equal(g.adds.length,0,'retry clears summons');
}
// All main-menu utilities are reachable directly, not hidden in Options.
{
 const g=game();g.setState('menu');
 const buttons=g.menuBtns();assert(buttons.some(b=>b.id==='cpu'));assert(buttons.some(b=>b.id==='ach'));
 assert.deepEqual(g.optionTools().map(b=>b.id),['menu']);
 for(let i=0;i<buttons.length;i++) {
  const a=buttons[i];assert(a.x>=0&&a.y>=0&&a.x+a.w<=1280&&a.y+a.h<=720);
  for(const b of buttons.slice(i+1))assert(!(a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y),'buttons overlap');
 }
 for(const n of [0,1,12,24,BOSSES.length]) {
   g.save.defeated.fill(false);for(let i=0;i<n;i++)g.save.defeated[i]=true;
   g.draw();assert.equal(g.titleMood().n,n);
 }
 assert.equal(g.levelNodes().length,BOSSES.length);
 g.titleAction('cpu');assert.equal(g.state,'cpu');
 g.titleAction('ach');assert.equal(g.state,'ach');
 g.titleAction('settings');assert.equal(g.state,'settings');g.draw();
}
// Reported title freeze: any explored segment grows a leaf before the buttons render.
{
 for(const low of [false,true])for(const count of [0,1,2,5,6,12,24,BOSSES.length]){
  const g=game();g.save.lowSpec=low;g.save.journeysCleared={};g.save.defeated.fill(false);
  for(const b of BOSSES.slice(0,count)){g.save.journeysCleared[b.key]=true;g.save.defeated[BOSSES.indexOf(b)]=true;}
  g.setState('menu');const labels=g.ctx.__textCalls;labels.length=0;g.draw();
  for(const button of g.menuBtns())assert(labels.includes(button.txt),`all title buttons must render after ${count} explored segments`);
  const play=g.menuBtns().find(b=>b.id==='play');g.onMouseDown({clientX:play.x+play.w/2,clientY:play.y+play.h/2});
  assert.equal(g.state,'levels','Play still responds after the complete title render');
 }
 const g=game();g.save.journeysCleared={sys6:true,w1:true};g.save.pendingJourney='tree';g.setState('menu');g.draw();
 const play=g.menuBtns().find(b=>b.id==='play');g.onMouseDown({clientX:play.x+20,clientY:play.y+20});assert.equal(g.garden.key,'tree');
}
// Every boss routes into a playable chapter before the next arena or ending.
const {JOURNEY_CHAPTERS,makeJourney,OMNI_INDEX}=globalThis.__journeys;
const finishDialogue=g=>{while(g.garden?.dialogue)g.gardenInteract();};
function houseUse(g,match){
 finishDialogue(g);const a=g.garden;
 if(HOUSE_ROOMS[match])g.houseNavigateRoom(match);
 else {const spot=g.houseHotspots().find(s=>s.kind===match);assert(spot,'house hotspot '+match);g.houseNavigate(spot);}
 let prior={x:a.x,y:a.y};
 for(let i=0;i<2600&&g.garden===a&&!a.sequence&&(a.targetSpot||a.housePath?.length||a.houseClimb);i++){
  g.update(1/60);assert(Math.hypot(a.x-prior.x,a.y-prior.y)<10,'house travel must be continuous, including stairs');prior={x:a.x,y:a.y};
 }
 assert(!a.targetSpot,'walk reaches '+match);g.draw();
}

function travel(g,point,limit=1500){
 let detour;
 for(let i=0;i<limit;i++){
  const a=g.garden;if(!a||a.sequence||a.dialogue)return;
  const near=Math.hypot(a.x-point.x,a.y-point.y)<35||!point.dive&&a.ground&&Math.abs(a.x-point.x)<25&&a.y<=point.y&&point.y-a.y<70;if(near){g.keys.clear();return;}
  g.keys.clear();
  const floor=g.journeyFloors().find(f=>Math.abs(a.y+18-f.y)<3&&a.x>f.x-14&&a.x<f.x+f.w+14);
  if(detour!==undefined&&a.y>=point.y-60)detour=undefined;
  if((detour===undefined||Math.abs(a.x-detour)<12)&&floor&&point.y>a.y+75&&Math.abs(point.x-a.x)<200)detour=Math.abs(a.x-floor.x)<Math.abs(a.x-floor.x-floor.w)?floor.x-40:floor.x+floor.w+40;
  const target=detour??point.x;if(Math.abs(a.x-target)>7)g.keys.add(a.x<target?'KeyD':'KeyA');
  const targetFloor=g.journeyFloors().find(f=>Math.abs(f.y-18-point.y)<25&&point.x>=f.x-15&&point.x<=f.x+f.w+15);
  const jumpReady=targetFloor&&a.x>targetFloor.x-150&&a.x<targetFloor.x+targetFloor.w+150;
  if(detour===undefined&&!point.dive&&a.ground&&(point.y<a.y-35&&jumpReady||floor&&(point.x>a.x?a.x>floor.x+floor.w-45:a.x<floor.x+45)))g.keys.add('Space');
  g.update(1/60);if(i%120===0)g.draw();
 }
 throw Error('Cannot travel '+g.garden.key+' '+JSON.stringify(point)+' at '+g.garden.x+','+g.garden.y);
}
function finishChapterThreeSegment(g){
 finishDialogue(g);const a=g.garden;
 if(a.ch3Mode==='house'){
  if(a.key==='house'){
   for(const room of ['gallery','stairs','landing','loft','attic'])houseUse(g,room);houseUse(g,'atticKey');
   for(const room of ['loft','landing','stairs','gallery','study','library','dining','kitchen','basement'])houseUse(g,room);houseUse(g,'computer95');
  }else{
   houseUse(g,'pockets95');for(const room of ['kitchen','dining','library','study','gallery','stairs','landing','loft','attic','bathroom'])houseUse(g,room);houseUse(g,'toilet');
   assert.equal(g.garden.ch3Mode,'sewer',JSON.stringify({room:g.garden.room,x:g.garden.x,y:g.garden.y,level:g.garden.houseLevel,ch3:g.save.ch3,note:g.garden.note}));return finishChapterThreeSegment(g);
  }
 }else if(a.ch3Mode==='sewer'){
  for(const point of a.route.slice(1))travel(g,point);travel(g,a.exit);
 }else if(a.ch3Mode==='return'){
  g.chapterThreeInteract();assert(g.save.ch3.arrow);
  for(const point of [{x:6300,y:767},{x:6115,y:677},{x:5910,y:587},{x:5760,y:552},...a.platforms.slice(0,10).reverse().filter(f=>f.x>1600).map(f=>({x:f.x+f.w/2,y:f.y-18})),{x:1715,y:640,dive:true}])travel(g,point);
  for(let i=0;i<190;i++)g.update(1/60);finishDialogue(g);return finishChapterThreeSegment(g);
 }else if(a.ch3Mode==='ruins'){
  travel(g,{x:1130,y:552});g.chapterThreeInteract();
  for(const id of [1,4,8]){
   const r=a.relics[id];
   for(const f of a.platforms.slice(1).filter(f=>f.x<a.relics[id].x&&f.x>a.x-150))travel(g,{x:f.x+f.w/2,y:f.y-18});
   travel(g,{x:r.x,y:r.y+17});g.chapterThreeInteract();g.scanRelic();assert(g.save.ch3.genuine.includes(id));
  }
  travel(g,a.exit);g.chapterThreeInteract();
 }else if(a.ch3Mode==='exit'){
  travel(g,a.exit);g.chapterThreeInteract();
 }
 for(let i=0;i<210&&g.garden===a&&!a.dialogue;i++)g.update(1/60);
 assert(a.ending,'chapter 3 departure '+a.key+' '+a.ch3Mode);finishDialogue(g);g.keys.clear();
}
function finishWindows98(g){
 while(g.garden.dialogue)g.gardenInteract();const a=g.garden;
 for(const point of a.route.slice(1))travel(g,point);
 travel(g,a.exit);g.gardenInteract();
 assert.equal(g.state,'bossDead','physical shutdown button destroys Windows 98');
}
const {walkWorld}=require('./world-controller.cjs');
function walkChapter(g) {
 finishDialogue(g);
 if(g.garden?.world)return walkWorld(g);
 if(g.garden?.route4&&['dock','deck','roof'].includes(g.garden.ch4Mode)){
  const a=g.garden;travel(g,a.exit);g.gardenInteract();return;
 }
 if(g.garden?.chapter===3)return finishChapterThreeSegment(g);
 const a=g.garden,goals=[];
 if(a.kind==='ascent') {
  goals.push(...a.route);
 } else {
  for(const o of a.objectives)goals.push(o);
  if(a.npc)goals.push(a.npc);
 }
 if(a.mini)goals.push(a.mini);
 goals.push(a.exit);let goalIndex=0,falls=0;
 for(let f=0;f<6000&&g.state==='garden';f++) {
  const a=g.garden;
  if(a.dialogue){if(a.ending)break;finishDialogue(g);continue;}
  if(a.choice!==undefined&&a.choice!==null){g.chooseComputer(0);continue;}
  if(a.mash){if(f%6===0)g.onKeyDown({code:a.mash.key,repeat:false,preventDefault(){}});g.update(1/60);if(f%60===0)g.draw();continue;}
  if(a.sequence||a.arrival>0){g.keys.clear();g.update(1/60);if(f%30===0)g.draw();continue;}
  if(a.falling){
   const row=a.fallRows.find(r=>!r.hit),target=row?.gap||640;
   g.keys.clear();if(Math.abs(a.fallX-target)>8)g.keys.add(a.fallX<target?'KeyD':'KeyA');
   g.update(1/60);if(f%30===0)g.draw();continue;
  }
  const goal=goals[goalIndex];
  if(!goal)throw new Error(a.key+': no route goal');
  if(goal.done || goal.dead || (goal===a.npc&&a.npc.rescued)) {goalIndex++;continue;}
  const near=Math.hypot(goal.x-a.x,goal.y-a.y)<(a.kind==='ascent'?40:70);
  if(near) {
   if(goal===a.exit || goal===a.npc || a.objectives.includes(goal))g.gardenInteract();
   else if(a.ground&&Math.abs(a.y-goal.y)<12){goalIndex++;continue;}
   if(g.garden?.ending)break;
  }
  g.keys.clear();g.keys.add("KeyJ");
  // invulnerability isolates route geometry from scanner timing; damage has its own tests below.
  a.inv=999;
  const followWait=a.npc?.rescued&&(a.x-a.npc.x)*a.direction>230;
  const floor=g.journeyFloors().find(p=>Math.abs(a.y+18-p.y)<2&&a.x>=p.x-14&&a.x<=p.x+p.w+14);
  if(a.detourX!==undefined&&a.y>=goal.y-60)delete a.detourX;
  if((a.detourX===undefined||Math.abs(a.x-a.detourX)<12)&&floor&&goal.y>a.y+75&&Math.abs(goal.x-a.x)<200)a.detourX=Math.abs(a.x-floor.x)<Math.abs(a.x-floor.x-floor.w)?floor.x-40:floor.x+floor.w+40;
  const targetX=a.detourX??goal.x;
  if(!followWait&&Math.abs(targetX-a.x)>9)g.keys.add(targetX>a.x?'KeyD':'KeyA');
  if(a.detourX===undefined&&a.ground&&((goal.y<a.y-35)||(floor&&((goal.x>a.x&&a.x>floor.x+floor.w-55)||(goal.x<a.x&&a.x<floor.x+55)))))g.keys.add('Space');
  const beforeX=a.x;
  g.update(1/60);
  if(Math.abs(a.x-beforeX)>900)falls++;
  if(f%80===0)g.draw();
 }
 assert(g.garden?.ending,g.garden?.key+': must reach the exit with normal movement; x='+g.garden?.x+' y='+g.garden?.y+' goal='+goalIndex);
 assert.equal(falls,0,g.garden.key+': route should not need fall resets');
 g.keys.clear();finishDialogue(g);
}
{
 const maps=BOSSES.map(b=>makeJourney(b.key));
 assert.equal(maps.length,39);assert.equal(new Set(maps.map(m=>m.title)).size,BOSSES.length);
 assert.equal(new Set(maps.map(m=>m.kind)).size,8,'eight different traversal/objective grammars');
 assert.equal(new Set(maps.map(m=>JSON.stringify([m.platforms,m.objectives,m.hazards,m.npc,m.exit]))).size,BOSSES.length,'all remaining physical routes differ');
 for(const [i,b] of BOSSES.entries()) {
  assert(JOURNEY_CHAPTERS[b.key],b.key+' has authored aftermath');
  const g=game();g.startFight(i);if(i===ARCH_INDEX)finishArch(g);else g.killBoss();
  const kills=g.save.stats.kills,xp=g.xp;
  assert.equal(g.save.pendingJourney,b.key);
  g.nextBossIntro();assert.equal(g.state,'garden');assert.equal(g.garden.key,b.key);
  g.draw();g.save.lowSpec=true;g.draw();g.save.lowSpec=false;
  walkChapter(g);
  assert.equal(g.save.pendingJourney,b.key==='w1'?'tree':b.key==='msdos'?'house':b.key==='os86'?'plains':b.key==='w98'?'w98':b.key==='os9'?'invertedCity':({wme:'annexLanding',cheetah:'foundryGate',srv2003:'neighborGate',wvista:'glassGate',snowl:'broadcastGate',kali:'tideGate',bigsur:'boundaryGate',server2025:'rootGate',tahoe:'concertDoor'}[b.key]||null));assert(g.save.journeysCleared[b.key]);
  assert.equal(g.save.stats.kills,kills,'chapter does not duplicate boss rewards');
  if(b.key==='arch')assert.equal(g.state,'win');
  else if(b.key==='w1'){assert.equal(g.state,'garden');assert.equal(g.garden.key,'tree');}
  else if(b.key==='msdos'){assert.equal(g.state,'garden');assert.equal(g.garden.key,'house');}
  else if(b.key==='w95'){assert.equal(g.state,'intro');assert.equal(g.bossIndex,BOSS_INDEX.debian);}
  else if(b.key==='debian'){assert.equal(g.state,'intro');assert.equal(g.bossIndex,BOSS_INDEX.os86);}
  else if(b.key==='os86'){assert.equal(g.state,'garden');assert.equal(g.garden.key,'plains');}
  else if(b.key==='os9'){assert.equal(g.garden.key,'invertedCity');}
  else if(b.key==='wme'){assert.equal(g.state,'garden');assert.equal(g.garden.key,'annexLanding');assert(g.save.ch4.complete);}
  else if(['cheetah','srv2003','wvista','snowl','kali','bigsur','server2025','tahoe'].includes(b.key))assert.equal(g.state,'garden');
  else if(b.key==='w11'){assert.equal(g.state,'intro');assert.equal(g.bossIndex,BOSS_INDEX.server2025);}
  else if(i===MAIN_COUNT-1)assert.equal(g.state,'dance');
  else if(i>=MAIN_COUNT)assert.equal(g.state,'levels');
  else {assert.equal(g.state,'intro');assert.equal(g.bossIndex,i+1);}
 }
 console.log('All 39 boss aftermaths: distinct routes traversed, objectives completed, correct continuation.');
}
// Entire connected continuation: eight chapters, three existing bosses each, no roster growth.
{
 const {STORY_CHAPTERS,STORY_BOSS_ORDER}=globalThis.__journeys;
 assert.equal(STORY_CHAPTERS.length,8);assert.equal(STORY_BOSS_ORDER.length,35);
 assert.equal(new Set(STORY_BOSS_ORDER).size,35);
 assert.equal(JSON.stringify(JSON.parse(html.match(/const CAMPAIGN=([^\n]*);/)[1])),JSON.stringify(require('../assets/story/campaign.json')));
 const g=game();g.save.defeated.fill(true,0,BOSS_INDEX.w2k);g.save.ch4.complete=true;g.save.prologueSeen=true;
 const budget=g.save.floppies;
 g.startCampaign();assert.equal(g.garden.key,'annexLanding','old Chapter 4 ending enters the new story');
 let wins=0;
 for(const c of STORY_CHAPTERS){
  assert.equal(c.bosses.length,3);assert.equal(g.garden.key,c.gate);
  assert.equal(g.garden.storyChapter,c.number);assert(!g.garden.chapter,'generic routes must not use bespoke chapter dispatch');
  const before=g.save.stats.kills;walkChapter(g);assert.equal(g.save.stats.kills,before);
  for(const key of c.bosses){
   if(key==='arch'){
    assert.equal(g.garden.key,'concertDoor');walkChapter(g);assert.equal(g.state,'dance');
    g.startFight(ARCH_INDEX);assert.equal(g.archTest.practice,false);assert(Number.isFinite(g.p.hp));finishArch(g);
   }else{
    assert.equal(g.state,'intro',key+' has connected approach');assert.equal(g.bossIndex,BOSS_INDEX[key]);
    g.startFight(BOSS_INDEX[key]);g.killBoss();
   }
   wins++;assert.equal(g.save.floppies,budget+wins);
   assert.equal(g.save.pendingJourney,key);g.nextBossIntro();walkChapter(g);
  }
 }
 assert.equal(wins,24);assert.equal(g.state,'win');assert.equal(g.save.pendingJourney,null);assert(g.save.journeysCleared.arch);
 const h=new Game(canvas);h.startCampaign();assert.equal(h.state,'win','completed campaign does not restart the opening');
 assert.equal(h.campaignCard().title,'Home, at last');
 h.save.inverted=true;h.startCampaign();assert.equal(h.state,'omniCine','inverted epilogue resumes after an interrupted cinematic');
 h.save.journeysCleared.omni=true;h.startCampaign();assert.equal(h.state,'win');assert(h.trueWin);
 // Every new district anchor and completed mechanism survives a save/reload.
 for(const c of STORY_CHAPTERS){
  const a=game();a.continueStoryRoute(c.gate);finishDialogue(a);
  a.garden.checkpointIndex=a.garden.checkpoints.length-1;
  for(const o of a.garden.objectives)o.done=true;
  if(a.garden.npc)a.garden.npc.rescued=true;
  a.saveJourney();const saved=loadSave();assert.equal(saved.pendingJourney,c.gate);
  const b=new Game(canvas);b.startCampaign();assert.equal(b.garden.key,c.gate);
  assert.equal(b.garden.checkpointIndex,a.garden.checkpointIndex);
  assert(b.garden.objectives.every(o=>o.done));assert.equal(b.save.stats.kills,0);b.draw();
 }
 // A save with a later roster already cleared is not forced to replay earlier fights.
 const a=game();a.save.defeated.fill(true,0,MAIN_COUNT);a.startCampaign();
 assert.equal(a.state,'intro');assert.equal(a.bossIndex,BOSS_INDEX.server2025);
 a.save.defeated[BOSS_INDEX.server2025]=true;a.startCampaign();assert.equal(a.garden.key,'concertDoor');
 console.log('Campaign Chapters 5–12 PASS: 24 connected roster encounters, nine arrivals/backstage, physical route completion, 3 bosses each, 24 floppies, mortal campaign Arch, home ending, anchor/reload and legacy completion.');
}
// The bespoke opening climbs to ten 1972 notes; the last is stolen before the fight.
{
 const g=game();g.save.gardenComplete=false;g.startAt(0);assert.equal(g.state,'garden');
 assert.equal(g.garden.key,'opening');assert.equal(g.garden.objectives.length,10);
 walkChapter(g);assert(g.save.gardenComplete);assert.equal(g.state,'intro');assert.equal(g.bossIndex,BOSS_INDEX.sys6);
 g.persist();assert(loadSave().gardenComplete);
}
// Requested opening storyboard: physical note climb, theft, key, bridge, descent, ambush, terminal, forest.
{
 const g=game();g.startJourney('opening');finishDialogue(g);const a=g.garden;
 assert(a.spawn.y>a.exit.y+700,'the first route actually gains altitude');
 assert.equal(a.objectives.length,10);assert(a.objectives.every(o=>o.label.includes('1972')&&o.text));
 const last=a.objectives[9];a.x=last.x;a.y=last.y;g.gardenInteract();assert(!last.done,'cannot manually collect the final page');
 g.update(1/60);assert(!a.sequence,'theft waits for the first nine notes');
 a.objectives.slice(0,9).forEach(o=>o.done=true);g.update(1/60);assert.equal(a.sequence.kind,'apple');
 step(g,175);assert(a.appleTaken);assert(a.ending);assert(g.journeyReady());
 g.leaveJourney();g.startJourney('opening');assert(g.garden.appleTaken,'theft state restores from the saved last objective');
 g.garden.x=g.garden.exit.x;g.garden.y=g.garden.exit.y;g.gardenInteract();finishDialogue(g);assert.equal(g.state,'intro');assert.equal(g.bossIndex,BOSS_INDEX.sys6);
 g.startJourney('sys6');finishDialogue(g);const b=g.garden;
 const [wreck,console]=b.objectives;b.x=console.x;b.y=console.y;g.gardenInteract();assert(!console.done,'the bridge cannot activate without the key');
 b.x=wreck.x;b.y=wreck.y;g.gardenInteract();assert.equal(b.sequence.kind,'dig');assert(!wreck.done);
 step(g,140);assert(wreck.done,'search animation yields the key');assert(!g.journeyFloors().some(f=>f.bridge));
 b.x=console.x;b.y=console.y;g.gardenInteract();assert(console.done);assert(g.journeyFloors().some(f=>f.bridge));
 assert(!g.journeyReady(),'the bridge is not the chapter exit: descent is mandatory');
 g.beginCliffFall();b.fallDepth=575;b.fallX=70;b.fallInv=0;const hp=b.hp;g.update(1/60);assert.equal(b.hp,hp-1,'falling debris damages Square');
 for(let i=0;i<2;i++){const r=b.fallRows.find(r=>!r.hit);if(!r)break;b.fallDepth=r.depth;b.fallX=60;b.fallInv=0;g.update(1/60);}
 assert.equal(b.fallDepth,0,'three collisions restart the descent rather than skipping it');
 g.leaveJourney();const loaded=new Game(canvas);loaded.god=true;loaded.startJourney('sys6');
 assert(loaded.garden.falling,'resume keeps the descent stage');assert.equal(loaded.garden.fallDepth,0);assert(loaded.garden.objectives.every(o=>o.done));
 const c=loaded.garden;c.fallDepth=4200;loaded.update(1/60);assert.equal(c.sequence.kind,'punch');
 step(loaded,95);assert(c.fallComplete);assert(c.ending);finishDialogue(loaded);assert.equal(loaded.state,'intro');assert.equal(loaded.bossIndex,BOSS_INDEX.w1);
 // A previous-layout save never marks unrelated new notes or bridge objectives complete.
 g.save.journeyProgress={key:'opening',checkpoint:2,done:[0,1],introduced:true};g.startJourney('opening');
 assert(g.garden.objectives.every(o=>!o.done));assert.equal(g.garden.checkpointIndex,0);
}
{
 for(const low of [false,true]) {
  const g=game();g.save.lowSpec=low;g.startFight(BOSS_INDEX.w1);g.damageBoss(1e16,0,0);step(g,160);
  assert(g.boss.terminal);assert(!g.boss.p2SpawnKinds,'terminal replaces the generic summoned-prompt phase');
  const seen=[];
  for(let i=0;i<6;i++){
   const t=g.boss.terminal;g.updateDosTerminal(1.6);seen.push(t.command);assert(t.armed);assert(!t.executed);g.draw();
   const attacks=g.projs.length+g.lasers.length;g.updateDosTerminal(1.1);assert(t.executed);assert(g.projs.length+g.lasers.length>attacks);
   g.updateDosTerminal(1.8);assert.equal(t.index,i+1);g.draw();
  }
  assert.equal(seen[0],'DELTREE C:\\');assert.equal(seen[1],'DEL *SQUARE*');assert(seen.includes('FORMAT C:'));
  g.startFight(BOSS_INDEX.w1);assert(!g.boss.terminal,'retry clears terminal state');
 }
 const g=game();g.startJourney('w1');finishDialogue(g);assert(g.garden.arrival>0);
 step(g,180);walkChapter(g);assert.equal(g.garden.key,'tree','forest flows into Chapter 2');assert(g.save.journeysCleared.w1);
 console.log('Opening storyboard: 1972 climb/theft, wreck key/bridge, falling collision/retry/resume, ambush, DOS typing/attacks, pool/forest continuation.');
}
// Chapter 2 opening is a real climb, including the alternating fragile limbs.
{
 const g=game();g.startJourney('tree');walkChapter(g);assert.equal(g.state,'intro');assert.equal(g.bossIndex,BOSS_INDEX.w31);
}
// Missing/unimplemented chapters and invalid battle IDs cannot break or trap the title.
{
 for(const key of ['chapter3','constructor','__proto__','',null,99]){
  const g=game();const before=JSON.stringify(g.save.defeated);g.save.pendingJourney=key;
  g.drawMenu();assert.equal(g.startJourney(key),false);assert.equal(g.state,'menu');assert.equal(g.garden,null);
  assert.equal(g.save.pendingJourney,null);assert.equal(JSON.stringify(g.save.defeated),before);assert(g.menuNotice);g.draw();
  g.openLevels();assert.equal(g.state,'levels');
 }
 for(const id of [-999,999,NaN,undefined]){const g=game();g.startAt(id);assert.equal(g.state,'menu');g.draw();g.startFight(id);g.draw();assert.equal(g.state,'menu');}
 const g=game();g.save.pendingJourney='sys6';g.startJourney('sys6');finishDialogue(g);const saved=JSON.stringify(g.save.journeyProgress);
 g.startJourney('chapter3');assert.equal(g.save.pendingJourney,'sys6');assert.equal(JSON.stringify(g.save.journeyProgress),saved);
 g.openLevels();assert.equal(g.garden.key,'sys6');
}
// Branches break, lose collision, restore after a setback; the tree has stable anchors.
{
 const g=game();g.startJourney('tree');finishDialogue(g);const a=g.garden,f=a.platforms.find(f=>f.fragile);
 assert(a.checkpoints.length>=4);a.x=f.x+60;a.y=f.y-18;a.vy=0;a.ground=true;g.update(1/60);
 assert(f.collapse>0);const initial=f.collapse;g.update(1/60);assert(f.collapse<initial);
 g.updateChapterTwo(1.1);assert(f.gone);assert(!g.journeyFloors().includes(f));
 a.inv=0;g.gardenHurt();assert(!f.gone);assert.equal(f.collapse,null);assert(g.journeyFloors().includes(f));
}
// Both first replies converge; both second replies survive reload and apply the right starting HP.
{
 for(const first of [0,1])for(const second of [0,1]){
  const g=game();g.save.pendingJourney='w31';g.startJourney('w31');finishDialogue(g);step(g,240);
  assert(g.garden.scene.cut);assert(g.journeyFloors().some(p=>p.log),'cut tree creates the path');
  const pc=g.garden.objectives[0];g.garden.x=pc.x;g.garden.y=pc.y;g.gardenInteract();assert.equal(g.garden.choice,0);
  g.chooseComputer(first);assert(g.garden.dialogue.lines.some(l=>l.includes('HOW DARE')));finishDialogue(g);assert.equal(g.garden.choice,1);
  g.leaveJourney();const h=new Game(canvas);h.god=true;h.startCampaign();assert.equal(h.garden.choice,1,'second choice restores after reload');h.draw();
  h.chooseComputer(second);assert.equal(h.save.slackOpeningPenalty,second===1);finishDialogue(h);assert.equal(h.garden.sequence.kind,'pcTransform');
  step(h,140);assert(h.garden.ending);finishDialogue(h);assert.equal(h.bossIndex,BOSS_INDEX.slack);assert.equal(h.state,'intro');
  h.startFight(BOSS_INDEX.slack);assert.equal(h.p.hp,Math.round(h.p.maxHp*(second?.8:1)),'choice penalty applied after arena reset');
  h.startFight(BOSS_INDEX.slack);assert.equal(h.p.hp,Math.round(h.p.maxHp*(second?.8:1)),'retry does not bypass the penalty');
  h.killBoss();assert.equal(h.save.inventory.intel80486,1);assert.equal(h.save.inventory.rage128,1);assert.equal(h.save.inventory.metalScraps,100);
  h.startFight(BOSS_INDEX.slack);h.killBoss();assert.equal(h.save.inventory.metalScraps,100,'salvage is not farmable');h.persist();
  const loaded=loadSave();assert(loaded.chapter2Loot);assert.equal(loaded.inventory.metalScraps,100);
 }
}
// Cargo: held keys/auto-repeat do not count, wrong prompts do not count; mobile gets a tap target.
{
 const g=game();g.startJourney('slack');finishDialogue(g);g.beginCargoClimb();const m=g.garden.mash;
 g.keys.add('KeyF');step(g,60);assert.equal(m.taps,0);g.onKeyDown({code:m.key,repeat:true,preventDefault(){}});assert.equal(m.taps,0);
 assert.equal(g.cargoPress('KeyZ'),false);assert(!g.gardenControls().some(b=>b.id==='mash'));
 g.save.mobileControls=true;const tap=g.gardenControls().find(b=>b.id==='mash');assert(tap);g.gardenPointer({x:tap.x+5,y:tap.y+5},22);assert.equal(m.taps,1);
 step(g,240);assert.equal(g.garden.mash,null,'exhaustion returns to a safe resting point');assert.equal(g.garden.scene.summit,false);
 g.beginCargoClimb();for(let frame=0;frame<1500&&g.garden.mash;frame++){
  if(frame%6===0)g.cargoPress(g.garden.mash.key);g.update(1/60);if(frame%120===0)g.draw();
 }
 assert(g.garden.scene.summit);g.leaveJourney();const loaded=new Game(canvas);loaded.startJourney('slack');
 assert(loaded.garden.scene.summit);assert.equal(loaded.garden.checkpointIndex,loaded.garden.checkpoints.length-1);assert.equal(loaded.garden.mash,undefined);
}
// Screensaver modes are real background replacements, stay readable in low-spec mode, and drive attacks.
{
 for(const low of [false,true]){
  const g=game();g.save.lowSpec=low;g.startFight(BOSS_INDEX.w31);g.damageBoss(1e16,0,0);step(g,160);assert(g.boss.screensaver);assert(!g.boss.p2SpawnKinds);
  for(let mode=0;mode<6;mode++){
   g.boss.screensaver.time=mode*8;g.boss.screensaver.attackT=0;g.updateScreensaver(1/60);assert.equal(g.boss.screensaver.mode,mode);
   // Mode transitions announce the saver before its first attack.
   g.updateScreensaver(1.2);g.draw();assert(g.projs.length+g.lasers.length>0);g.projs=[];g.lasers=[];
  }
  g.setState('menu');g.draw();g.startFight(BOSS_INDEX.w31);assert(!g.boss.screensaver);
 }
 const g=game();g.startFight(BOSS_INDEX.slack);g.damageBoss(1e16,0,0);step(g,160);assert.equal(g.boss.terminal.mode,'linux');
 g.updateDosTerminal(2.7);assert.equal(g.lasers.length,5,'root shell deletes more columns than DOS');
}
// MS-DOS types the exact reboot program, restores original battle HP only once, then ends at the door.
{
 for(const inverted of [false,true]){
  const g=game();g.save.inverted=inverted;g.startFight(BOSS_INDEX.msdos);const initial=g.boss.hp;
  assert(g.boss.terminal);step(g,290);assert(g.boss.terminal.index>=1,'phase one runs the DOS terminal');
  if(inverted)g.boss.hp=1;g.damageBoss(1e16,0,0);assert(g.boss.reviving);assert.equal(g.save.stats.kills,0);
  for(let i=0;i<570;i++){g.update(1/60);if(i%60===0)g.draw();}assert(g.boss.reviving,'the complete typed sequence plays before reboot');
  step(g,40);assert(g.boss.rebooted);assert.equal(g.boss.hp,initial);assert(g.boss.phase2);assert.equal(g.save.stats.kills,0);
  if(inverted)g.boss.hp=1;g.damageBoss(1e16,0,0);assert.equal(g.state,'bossDead');assert.equal(g.save.stats.kills,1);
 }
 const g=game();g.save.pendingJourney='msdos';g.startJourney('msdos');walkChapter(g);assert(g.save.chapter2Complete);assert.equal(g.garden.key,'house');g.draw();
 console.log('Chapter 2: fragile tree, both computer branches/reload/80% HP, one-time salvage, fresh/mobile taps, six screensavers, full-HP DOS reboot, door, unavailable-chapter recovery.');
}
// SVG sources are real, self-contained assets and the embedded offline copy stays in sync.
{
 const fs=require('node:fs'),path=require('node:path');
 const art=JSON.parse(html.match(/const SVG_ASSETS=(.*);\n\/\/ END SVG_ASSETS/)[1]);
 assert(Object.keys(art).length>=27);
 for(const [name,svg] of Object.entries(art)){
  assert.equal(svg,fs.readFileSync(path.join(__dirname,'../assets/rpg',name+'.svg'),'utf8'));
  assert(svg.includes('<svg')&&svg.includes('<path'));assert(!/(?:https?:)?\/\/[^\s]*\.(?:png|jpg)|<script/i.test(svg));
 }
}
// The cargo minigame is now a physical and visual boundary, not just an exit condition.
{
 const g=game();g.startJourney('slack');finishDialogue(g);const a=g.garden;
 a.x=1190;a.y=652;a.ground=true;g.keys.add('KeyD');g.keys.add('Space');
 step(g,150);assert(a.x<=1215);assert(a.checkpointIndex<a.checkpoints.length-1);assert(g.journeyFloors().every(f=>f.x<1250));assert.equal(a.scene.summit,false);
 g.leaveJourney();g.startJourney('slack');assert(!g.garden.scene.summit);assert(g.garden.x<1250);
}
// House graph: the blue lock is foreshadowed, but neither basement nor bathroom can be bypassed.
{
 const g=game();g.save.pendingJourney='house';g.startJourney('house');finishDialogue(g);
 for(const room of ['gallery','study','library','dining','kitchen'])houseUse(g,room);
 houseUse(g,'basement');assert.equal(g.garden.room,'kitchen');assert(!g.save.ch3.computer);
 for(const room of ['dining','library','study','gallery','stairs','landing','loft','attic'])houseUse(g,room);
 houseUse(g,'bathroom');assert.equal(g.garden.room,'loft');assert(!g.save.ch3.blueKey);
 houseUse(g,'atticKey');assert(g.save.ch3.basementKey);g.leaveJourney();const h=new Game(canvas);h.startCampaign();finishDialogue(h);
 assert.equal(h.garden.room,'attic');assert(h.save.ch3.basementKey);assert(!h.save.ch3.blueKey);
 for(const room of ['loft','landing','stairs','gallery','study','library','dining','kitchen','basement'])houseUse(h,room);
 houseUse(h,'computer95');step(h,155);finishDialogue(h);assert.equal(h.state,'intro');assert.equal(h.bossIndex,BOSS_INDEX.w95);
}
// An unopened service shortcut must not prevent the available main-stair route.
{const g=game();g.startJourney('house');finishDialogue(g);houseUse(g,'attic');assert.equal(g.garden.room,'attic');assert(!g.save.ch3.basementKey);}
// Free-roaming house: same world across room boundaries, physical stair travel and save positions.
{
 const g=game();g.save.pendingJourney='house';g.startJourney('house');finishDialogue(g);const a=g.garden;assert(a.width>1280);assert(a.height>720);
 const start=a.x;g.keys.add('KeyD');step(g,75);g.keys.clear();assert.equal(g.garden,a);assert(a.x>start+380);assert.equal(a.room,'gallery');
 const camera=a.cam;g.keys.add('KeyD');step(g,110);g.keys.clear();assert.equal(g.garden,a);assert(a.cam>camera);assert.equal(a.room,'study');
 houseUse(g,'stairs');assert.equal(a.houseLevel,'ground');
 const stair=g.houseHotspots().find(s=>s.kind==='stair'&&s.level==='ground'&&s.id==='main');
 g.houseNavigate(stair);while(!a.houseClimb)g.update(1/60);const y=a.y;step(g,45);assert(a.y<y-100);assert(a.houseClimb,'stairs are traversed, not a scene swap');
 g.leaveJourney();const h=new Game(canvas);h.startCampaign();finishDialogue(h);assert.equal(h.garden.houseLevel,'ground','interrupted stair resumes at safe foot');
 houseUse(h,'nursery');assert.equal(h.garden.houseLevel,'upper');assert.equal(h.garden.room,'nursery');const x=h.garden.x;h.leaveJourney();
 const reloaded=new Game(canvas);reloaded.startCampaign();finishDialogue(reloaded);assert.equal(reloaded.garden.room,'nursery');assert.equal(reloaded.garden.x,x);
 // Every room has its own SVG scene, not a different title pasted on one wallpaper.
 assert.equal(new Set(Object.values(HOUSE_ROOMS).map(r=>r.art)).size,13);
 const fs=require('node:fs');for(const r of Object.values(HOUSE_ROOMS))assert(fs.existsSync(require('node:path').join(__dirname,'../assets/rpg/interior-'+r.art+'.svg')));
 console.log('House: seamless shared coordinates, free keyboard movement/camera, continuous stairs, interrupted-climb safety, exact exit/reload position, 13 distinct interiors.');
}
// Complete pursuit by actual traversal/jumps. Bombs deal exactly one third; no arena reward happens early.
{
 const g=game();g.startFight(BOSS_INDEX.debian);const initial=g.boss.hp,xp=g.xp,kills=g.save.stats.kills;g.damageBoss(1e16,0,0);
 assert.equal(g.garden.chaseMaxHp,initial);assert.equal(g.garden.chaseHp,initial);assert(g.xp>=xp);assert(!g.save.defeated[BOSS_INDEX.debian]);assert.equal(g.save.stats.kills,kills);
 finishDialogue(g);const a=g.garden;
 travel(g,{x:1040,y:552});g.chapterThreeInteract();assert.equal(a.carriedBomb,0);g.throwChaseBomb();step(g,48);
 assert.equal(a.chaseHp,Math.round(initial*2/3));assert.equal(g.save.stats.kills,kills);
 for(const f of a.platforms.slice(1,7))travel(g,{x:f.x+f.w/2,y:f.y-18});
 travel(g,{x:3780,y:532});g.chapterThreeInteract();assert.equal(a.carriedBomb,1);g.throwChaseBomb();step(g,48);
 assert.equal(a.chaseHp,Math.round(initial/3));assert.equal(g.save.stats.kills,kills);
 for(const f of a.platforms.slice(7,11))travel(g,{x:f.x+f.w/2,y:f.y-18});
 travel(g,{x:6120,y:840,dive:true});g.chapterThreeInteract();assert.equal(a.carriedBomb,2,'last bomb is actually below the sewage surface');
 g.throwChaseBomb();step(g,48);assert.equal(g.state,'bossDead');assert.equal(g.save.stats.kills,kills+1);assert(g.save.ch3.chaseWon);assert(g.save.defeated[BOSS_INDEX.debian]);
 g.killBoss();assert.equal(g.save.stats.kills,kills+1);g.nextBossIntro();assert.equal(g.garden.ch3Mode,'return');
}
// Pursuit losses and reloads reset the encounter instead of allowing chip damage or duplicate rewards.
{
 const g=game();g.startFight(BOSS_INDEX.debian);g.damageBoss(1e16,0,0);finishDialogue(g);const a=g.garden;
 a.x=a.bombs[0].x;a.y=a.bombs[0].y;g.chapterThreeInteract();g.throwChaseBomb();g.updateChapterThree(.8);assert.equal(a.chaseHits,1);
 a.x=1700;a.y=650;g.chapterThreeAfterPhysics();assert.equal(a.chaseHits,0);assert.equal(a.chaseHp,a.chaseMaxHp);assert.equal(a.carriedBomb,null);
 a.chaseHits=2;g.leaveJourney();const h=new Game(canvas);h.startCampaign();finishDialogue(h);assert.equal(h.garden.chaseHits,0);assert.equal(h.save.stats.kills,0);
}
// Relics require the Scanner and authenticated specimens; seven fakes never enter the basket.
{
 const g=game();g.save.ch3.sewerExited=true;g.startJourney('debian');finishDialogue(g);const a=g.garden,c=g.save.ch3;
 c.carry=0;g.scanRelic();assert.equal(c.carry,0);assert.equal(c.scanned.length,0,'cannot scan before finding the device');
 a.x=1130;a.y=535;g.chapterThreeInteract();assert(c.scanner);
 for(let id=0;id<10;id++){c.carry=id;g.scanRelic();}
 assert.equal(c.scanned.length,10);assert.deepEqual(c.genuine.sort(),[1,4,8]);assert.equal(c.carry,null);
 c.genuine=[1,4];a.x=a.exit.x;a.y=a.exit.y;g.chapterThreeInteract();assert(!c.basket);assert(!a.sequence);
 c.carry=8;g.scanRelic();g.chapterThreeInteract();assert(c.basket);assert.equal(a.sequence.kind,'macScare');
 step(g,140);finishDialogue(g);assert.equal(g.bossIndex,BOSS_INDEX.os86);assert.equal(g.state,'intro');
 g.persist();assert.deepEqual(loadSave().ch3.genuine.sort(),[1,4,8]);
}
// New boss identities are not generic adds: Start menu attacks and Platinum SVG diamonds.
{
 for(const low of [false,true]){
  const g=game();g.save.lowSpec=low;g.startFight(BOSS_INDEX.w95);g.damageBoss(1e16,0,0);step(g,160);assert(g.boss.startMenu);assert(!g.boss.p2SpawnKinds);
  for(let i=0;i<6;i++){g.updateChapterThreeBoss(2.2);g.draw();}assert(g.projs.length+g.lasers.length>0);
  g.startFight(BOSS_INDEX.os86);g.damageBoss(1e16,0,0);step(g,160);assert(g.boss.platinum);step(g,100);assert(g.projs.some(p=>p.kind==='diamond'));g.draw();
 }
 const g=game();g.save.pendingJourney='os86';g.startJourney('os86');finishChapterThreeSegment(g);assert(g.save.ch3.complete);assert.equal(g.state,'garden');assert.equal(g.garden.key,'plains');
 console.log('Chapter 3: room/key graph and reload, actual dry sewer/pursuit traversal, three exact bomb hits, one victory, clue/ladder return, 10 scans/7 fakes, Start menu, Platinum, SVG parity, hard cargo gate.');
}
// Chapter 4: physical plains traversal, auto-bounce ascent, checkpoint safety and a playable sky landing.
function climbMayhem(g,limit=18000){
 let anchors=0;
 for(let frame=0;frame<limit&&g.garden?.ch4Mode==='jump';frame++){
  const a=g.garden,target=a.platforms[Math.min(MAYHEM_STEPS,a.lastLanded+1)];
  g.keys.clear();const dx=target.x+target.w/2-a.x;if(Math.abs(dx)>12)g.keys.add(dx>0?'KeyD':'KeyA');
  g.update(1/60);if(frame%180===0)g.draw();anchors=Math.max(anchors,g.save.ch4.jumpCheckpoint);
 }
 g.keys.clear();assert.equal(g.garden?.key,'skyHub','normal steering must reach the sky');return anchors;
}
{
 for(const low of [false,true]){
  const g=game();g.save.lowSpec=low;g.save.ch3.complete=true;g.switchChapterThree('plains');finishDialogue(g);
  const a=g.garden;g.keys.add('KeyD');for(let i=0;i<528;i++)g.update(1/60);g.keys.clear();assert.equal(g.garden,a,'no forced minigame before launch pad');assert(a.x>3000);
  g.chapterFourInteract();assert.equal(g.garden.key,'mayhemJump');finishDialogue(g);assert(g.save.ch4.started);
  const kills=g.save.stats.kills,xp=g.xp;assert.equal(climbMayhem(g),5);assert(g.save.ch4.skyReached);assert.equal(g.save.ch4.jumpBest,MAYHEM_HEIGHT);assert.equal(g.save.ch4.falls,0,'the route is reachable without resets');
  assert.equal(g.save.stats.kills,kills);assert.equal(g.xp,xp,'bounces are not farmable XP');finishDialogue(g);g.draw();
  g.keys.add('KeyD');step(g,180);g.keys.clear();assert(g.garden.x>1000);g.leaveJourney();const h=new Game(canvas);h.startCampaign();assert.equal(h.garden.key,'skyHub');assert(h.save.ch4.skyReached);
 }
 const g=game();g.switchChapterThree('mayhemJump');finishDialogue(g);const a=g.garden;
 a.x=-24;g.update(1/60);assert(a.x>1280,'horizontal screen wrap');
 g.save.ch4.jumpCheckpoint=2;g.resetMayhemJump(false);assert.equal(a.lastLanded,24);assert.equal(a.y,a.platforms[24].y-18);
 a.y=a.jumpCam+700;g.update(1/60);assert.equal(g.save.ch4.falls,1);assert.equal(a.lastLanded,24);assert.equal(a.vy,-800);
 a.platforms[3].gone=true;g.resetMayhemJump(false);assert(!a.platforms[3].gone,'crumbling ledges reset');
 const left=g.gardenControls().find(b=>b.id==='left');g.gardenPointer({x:left.x+20,y:left.y+20},17);assert(g.keys.has('KeyA'));g.gardenRelease(17);assert(!g.keys.has('KeyA'));
 g.leaveJourney();const resumed=new Game(canvas);resumed.startCampaign();assert.equal(resumed.garden.key,'mayhemJump');assert.equal(resumed.garden.lastLanded,24);
 // Isolate the special landings as well as traversing them in the full climb.
 const special=game();special.switchChapterThree('mayhemJump');finishDialogue(special);
 for(const [type,velocity] of [['spring',-990],['crumble',-800]]){
  const a=special.garden,f=a.platforms.find(f=>f.type===type);a.x=f.x+f.w/2;a.y=f.y-20;a.vy=100;special.update(1/60);
  assert.equal(a.vy,velocity,type+' bounce impulse');if(type==='crumble'){step(special,20);assert(f.gone,'cracked platform disappears after departure');}
 }
 const moving=special.garden.platforms.find(f=>f.type==='moving'),oldX=moving.x;special.update(1/60);assert.notEqual(moving.x,oldX);
 const platforms=makeMayhemPlatforms();assert.deepEqual(makeMayhemPlatforms(),platforms,'stable seed/route');assert(platforms.length>67);assert.equal(platforms.filter(p=>!p.sidePath).length,67);
 for(const type of ['anchor','moving','crumble','spring','goal'])assert(platforms.some(f=>f.type===type));
 // Saves which previously ended at Chapter 3 now continue instead of being stranded at title.
 const legacy={...resumed.save,ch4:undefined,pendingJourney:null,ch3:{...resumed.save.ch3,complete:true}};
 store.set(SAVE_KEY,JSON.stringify(legacy));assert.equal(loadSave().pendingJourney,'plains');
 console.log('Chapter 4: open plains -> Mayhem Jump, normal auto-bounce/steering completion in both modes, five anchors, wrap, fall/retry, touch steering, save/resume, sky exploration and old-ending migration.');
}
// Chapter 4 continuation: normal-physics traversal, three bosses, checkpoints and stealth.
function flyCity(g){
 finishDialogue(g);const a=g.garden;
 const fly=(x,y)=>{for(let frame=0;frame<3000&&Math.hypot(a.x-x,a.y-y)>9;frame++){
  g.keys.clear();if(Math.abs(a.x-x)>5)g.keys.add(a.x<x?'KeyD':'KeyA');if(Math.abs(a.y-y)>5)g.keys.add(a.y<y?'KeyS':'KeyW');g.update(1/60);if(frame%120===0)g.draw();
 }g.keys.clear();assert(Math.hypot(a.x-x,a.y-y)<15,'airship waypoint '+x+','+y+' got '+a.x+','+a.y);};
 for(const b of a.buildings){const y=b.upside?b.y+b.h+85:b.y-85;fly(b.x-130,y);fly(b.x+b.w+100,y);}
 fly(a.exit.x,a.exit.y);g.gardenInteract();assert.equal(g.garden.key,'mayhemStealth');
}
function sneakTower(g){
 finishDialogue(g);const a=g.garden;
 const walk=x=>{for(let i=0;i<1300&&Math.abs(a.x-x)>8;i++){g.keys.clear();g.keys.add(a.x<x?'KeyD':'KeyA');g.update(1/60);if(i%120===0)g.draw();}g.keys.clear();assert(Math.abs(a.x-x)<10,'stealth walk '+x+' got '+a.x);};
 for(let floor=a.floor;floor<4;floor++){
  const dir=floor%2?-1:1,guard=a.guards[floor],spots=a.hideouts.filter(h=>h.floor===floor).sort((u,v)=>(u.x-v.x)*dir);
  for(const h of spots){
   walk(h.x);g.toggleStealthHide();assert(a.hidden);
   let wait=0;while(wait++<2200){const dx=(guard.x-a.x)*dir;if(dx<-90&&guard.face===-dir||dx>280&&guard.face===dir||dx<-380)break;g.update(1/60);}
   assert(wait<2200,'guard offers a safe patrol window');g.toggleStealthHide();assert(!a.hidden);
  }
  walk(floor%2?180:2320);g.gardenInteract();
  if(floor<3){step(g,125);assert.equal(a.floor,floor+1);}else{assert(a.ambush);step(g,150);}
 }
 assert.equal(g.state,'intro');assert.equal(g.bossIndex,BOSS_INDEX.wme);
}
{
 for(const low of [false,true]){
  const g=game();g.save.lowSpec=low;g.save.ch3.complete=true;g.save.ch4.skyReached=true;g.switchChapterThree('skyHub');finishDialogue(g);
  travel(g,{x:2280,y:552});g.gardenInteract();assert.equal(g.bossIndex,BOSS_INDEX.w98);assert.equal(g.state,'intro');
  g.startFight(BOSS_INDEX.w98);const before=g.save.stats.kills;g.damageBoss(1e16,0,0);assert.equal(g.garden.key,'bsod98');assert.equal(g.save.stats.kills,before);
  // Mandatory touch-the-ground loss even with god mode; only phase 2 restarts.
  finishDialogue(g);g.garden.y=600;g.update(1/60);assert.equal(g.save.ch4.bsodFalls,1);assert.equal(g.garden.x,110);
  finishWindows98(g);assert.equal(g.save.ch4.bsodAnchor,3);assert.equal(g.save.ch4.bsodFalls,1,'all error-window jumps are physically reachable');assert.equal(g.save.stats.kills,before+1);
  g.nextBossIntro();assert.equal(g.garden.key,'w98');walkChapter(g);assert.equal(g.bossIndex,BOSS_INDEX.os9);
  g.startFight(BOSS_INDEX.os9);g.damageBoss(1e16,0,0);step(g,220);kill(g);assert.equal(g.state,'bossDead');
  g.nextBossIntro();walkChapter(g);assert.equal(g.garden.key,'invertedCity');
  flyCity(g);assert.equal(g.save.ch4.flightCrashes,0);assert.equal(g.save.ch4.flightBeacon,2);
  sneakTower(g);assert.equal(g.save.ch4.stealthCaught,0,'waiting and cover give a detection-free route');
  g.startFight(BOSS_INDEX.wme);g.damageBoss(1e16,0,0);assert(g.boss.reviving);step(g,200);assert(g.boss.crashed);assert(g.boss.phase2);assert(!g.boss.p2Heal);
  const {x,y}=g.boss;step(g,180);assert.equal(g.boss.x,x);assert.equal(g.boss.y,y);assert(g.projs.length>0,'crash debris is dangerous');g.draw();kill(g);
  assert.equal(g.save.stats.kills,before+3);g.nextBossIntro();walkChapter(g);assert(g.save.ch4.complete);assert.equal(g.state,'garden');assert.equal(g.garden.key,'annexLanding');
  g.persist();assert(loadSave().ch4.complete);assert.equal(loadSave().pendingJourney,'annexLanding','completed chapter continues east, never reopens the sky hub');
 }
 // Resume the BSOD phase, never replay phase one or grant a win on reload.
 const g=game();g.startFight(BOSS_INDEX.w98);g.damageBoss(1e16,0,0);finishDialogue(g);g.save.ch4.bsodAnchor=2;g.retryChapterFourRoute();g.leaveJourney();
 const h=new Game(canvas);h.startCampaign();assert.equal(h.garden.key,'bsod98');assert.equal(h.garden.x,h.garden.platforms[8].x+70);assert(!h.save.defeated[BOSS_INDEX.w98]);
 h.save.ch4.bsodActive=false;h.switchChapterThree('invertedCity');finishDialogue(h);h.garden.x=700;h.garden.y=200;h.update(1/60);assert.equal(h.save.ch4.flightCrashes,1);assert.equal(h.garden.x,160);
 h.save.ch4.flightBeacon=2;h.retryChapterFourRoute();h.leaveJourney();const flight=new Game(canvas);flight.startCampaign();assert.equal(flight.garden.x,4400);
 // A guard catches a visible player, but cannot see inside cover or through a cabinet.
 h.switchChapterThree('mayhemStealth');finishDialogue(h);const a=h.garden,guard=a.guards[0];guard.x=900;guard.face=1;guard.wait=5;a.x=1040;
 step(h,48);assert.equal(h.save.ch4.stealthCaught,1);assert.equal(a.x,180);
 a.x=820;h.toggleStealthHide();guard.x=700;guard.face=1;guard.wait=5;step(h,120);assert(a.hidden);assert.equal(a.alert,0);
 h.keys.add('KeyD');step(h,20);assert.equal(a.x,820,'hidden player cannot run');h.keys.clear();
 const use=h.gardenControls().find(b=>b.id==='talk');h.gardenPointer({x:use.x+10,y:use.y+10},88);assert(!a.hidden,'Use button leaves cover');
 a.x=900;guard.x=700;guard.face=1;assert(!h.stealthGuardSees(guard),'cabinet between guard and player occludes sight');
 h.save.ch4.stealthFloor=2;h.retryChapterFourRoute();h.leaveJourney();const tower=new Game(canvas);tower.startCampaign();assert.equal(tower.garden.floor,2);assert.equal(tower.garden.y,982);
 console.log('Chapter 4 full route: unchanged Windows 98 phase one, BSOD ground-loss/button-only win, safe dock/Mac OS 9, collision-free piloting, four-floor zero-catch stealth, ME crash/debris, 3 bosses only, checkpoints/reload/touch/cover and completion.');
}

// Mandatory aftermaths survive a title exit and reload; level selection cannot skip them.
{
 const g=game();g.save.pendingJourney='w1';g.save.defeated[BOSS_INDEX.w1]=true;g.startCampaign();finishDialogue(g);step(g,180);
 const first=g.garden.objectives[0];g.garden.x=first.x;g.garden.y=first.y;g.gardenInteract();assert(first.done);
 g.garden.checkpointIndex=1;g.leaveJourney();
 const loaded=new Game(canvas);loaded.god=true;loaded.startAt(3);
 assert.equal(loaded.state,'garden');assert.equal(loaded.garden.key,'w1');assert(loaded.garden.objectives[0].done);
 assert.equal(loaded.garden.checkpointIndex,1);assert.equal(loaded.garden.dialogue,null,'do not repeat completed introduction');
 walkChapter(loaded);assert.equal(loaded.garden.key,'tree');
}
// Late chapters use different physical verbs, not the old ladder/switch template.
{
 const {STORY_CHAPTERS}=globalThis.__journeys;
 const keys=STORY_CHAPTERS.flatMap(c=>[c.gate,...c.bosses.filter(k=>k!=='arch')]).concat('concertDoor'),modes=new Set();
 assert.equal(keys.length,32);
 for(const key of keys){
  const g=game();g.startJourney(key);finishDialogue(g);const a=g.garden;modes.add(a.course.mode);
  assert.equal(a.routeVersion,7);assert.equal(a.ladders.length,0);assert(a.objectives.every(o=>o.course&&o.instruction));
  // Graph/record indices did not change: migrate a version-six checkpoint without replaying work.
  g.save.journeyProgress={key,routeVersion:6,checkpoint:1,done:[0],visited:[0,1],introduced:true,rescued:!!a.npc};g.persist();
  const h=new Game(canvas);h.startJourney(key);assert.equal(h.garden.checkpointIndex,1,key+' v6 checkpoint');assert(h.garden.objectives[0].done,key+' v6 completed record');assert.equal(h.garden.dialogue,null);assert.equal(h.save.journeyProgress.routeVersion,7);
  if(a.npc)assert(h.garden.npc.rescued);
  assert.equal(h.save.floppies,0);
 }
 assert.equal(modes.size,9);
 const fixture=key=>{const g=game();g.startJourney(key);finishDialogue(g);const a=g.garden,o=a.objectives[0];a.world.active=o.room;a.checkpointIndex=o.room;a.x=o.x;a.y=o.y;a.ground=false;a.inv=0;a.enemies=[];a.mini=null;return {g,a,o};};
 {
  const {g,a,o}=fixture('w2k');g.gardenInteract();g.updateCourse(2);assert(!o.done,'E is not an inspection');
  g.keys.add('KeyJ');a.x=o.x-95;g.updateCourse(2);assert(!o.done,'copy is not preserved');a.x=o.x;g.updateCourse(.5);assert(!o.done);g.updateCourse(.8);assert(o.done);
 }
 {
  const {g,a,o}=fixture('gentoo');g.updateCourse(2);assert(!o.done);const start=o.pressure;g.keys.add('KeyW');g.updateCourse(.5);assert(o.pressure>start);g.keys.clear();g.keys.add('KeyS');g.updateCourse(.5);assert(o.pressure<start);g.keys.clear();
  o.pressure=0;g.saveJourney();const h=new Game(canvas);h.startJourney('gentoo');assert.equal(h.garden.objectives[0].pressure,0,'zero pressure is not replaced by default');
  o.pressure=o.targetPressure;g.updateCourse(.9);assert(o.done,'pressure must be held in brass');
 }
 {
  const {g,a,o}=fixture('ubuntu4');a.npc.x=o.x;a.npc.room=o.room;g.updateCourse(1);assert(!o.done,'companion must consent');a.npc.rescued=true;a.npc.x=o.x-250;g.updateCourse(1);assert(!o.done,'companion must arrive');a.time=1.2;assert(g.courseEscortBlocked());g.keys.add('KeyS');assert(!g.courseEscortBlocked());a.npc.x=o.x-55;g.updateCourse(.7);assert(o.done);
 }
 {
  const {g,a,o}=fixture('leopard');g.updateCourse(1);assert(!o.done);const before=o.angle;g.keys.add('KeyW');g.updateCourse(.25);assert(o.angle>before);g.keys.clear();o.angle=o.targetAngle;g.saveJourney();const h=new Game(canvas);h.startJourney('leopard');assert.equal(h.garden.objectives[0].angle,o.targetAngle);assert(!h.garden.course.ride);g.updateCourse(.7);assert(o.done);
 }
 for(const key of ['w7','concertDoor']){
  const {g,a,o}=fixture(key);g.updateCourse(1);assert(!o.done,'carrier required');const s=a.course.stations.find(s=>s.room===o.room);a.x=s.x;a.y=s.y;assert(g.courseInteract());assert(a.course.ride);g.updateCourseRide(.5);assert(a.x>s.x&&a.y<s.y);g.keys.add('Space');g.updateCourseRide(1/60);assert(!a.course.ride,'jump releases aerial carrier');g.keys.clear();a.x=o.x;a.y=o.y;a.course.ride={station:s,t:1};g.updateCourse(.1);assert(o.done);
 }
 {
  const {g,a,o}=fixture('w10'),s=a.course.stations.find(s=>s.room===o.room);a.x=s.x;a.y=s.y;g.courseInteract();g.updateCourseRide(.1);const start=a.x;g.keys.add('KeyD');g.updateCourseRide(.5);assert(a.x>start);g.keys.clear();g.keys.add('Space');g.updateCourseRide(.1);assert(a.course.ride,'no jumping out into deep water');g.keys.clear();g.courseInteract();assert(a.course.ride,'must reach pier before disembarking');
  a.x=o.x;g.updateCourse(1.7);assert(o.done,'boat loads stranded group');a.x=s.endX;g.courseInteract();assert(!a.course.ride);g.updateCourse(.01);assert.equal(a.hp,3,'disembark onto a dry pier, never directly into water');
  const dock=a.world.doors.find(d=>d.from===o.room&&d.x>s.x+100&&d.x<s.endX-80);
  if(dock){a.x=dock.x;a.y=s.y;s.boatX=a.x;a.course.ride={station:s,x:a.x};g.courseInteract();assert(!a.course.ride);g.updateCourse(.01);assert.equal(a.hp,3,'mid-channel doors have dry landing docks');a.x=dock.x+65;assert(g.courseInteract());assert(a.course.ride,'moored boat can be boarded again away from door');a.course.ride=null;}
  a.x=s.x+(s.endX-s.x)*.5;a.y=a.world.rooms[o.room].floor-18;a.inv=0;g.updateCourse(.01);assert.equal(a.hp,2,'water is dangerous without skiff');assert.equal(a.x,a.checkpoints[o.room].x);
 }
 {
  const {g,a,o}=fixture('w11');a.time=2;a.dash=.18;a.course.previousX=o.x-10;a.x=o.x+2;g.updateCourse(.01);assert(!o.done,'closed scanner refuses breach');a.time=(3.6-o.room*.7)%3.6+.1;a.dash=0;g.updateCourse(.01);assert(!o.done,'walking is not a breach');a.dash=.18;a.course.previousX=a.x;g.updateCourse(.01);assert(!o.done,'nearby dash must actually cross the seal');a.course.previousX=o.x-10;g.updateCourse(.01);assert(o.done);
 }
 {
  const {g,a,o}=fixture('sequoia'),v=a.course.vents.find(v=>v.room===o.room);a.y=a.world.rooms[o.room].floor-18;g.keys.add('KeyJ');g.updateCourse(.5);assert(!o.done,'ground pulse cannot reach high root');g.keys.clear();g.keys.add('KeyW');const before=a.y;g.updateCourse(.2);assert(a.y<before,'updraft provides lift');g.keys.clear();a.y=o.y;g.keys.add('KeyJ');g.updateCourse(.4);assert(o.done);
 }
 console.log('Chapter courses PASS: 32 version-six checkpoint migrations; 9 verbs, wrong-input rejection, pressure/angle reload, companion shelter, carrier release, skiff/water safety, actual dash crossing and high-root reach.');
}

// Scanners, relay order, bridges, escort visibility, and pursuit resets have actual gameplay effects.
{
 const g=game();g.startJourney('srv2003');finishDialogue(g);
 const wrong=g.garden.objectives[1];g.garden.x=wrong.x;g.garden.y=552;g.gardenInteract();assert(!wrong.done);
 g.startJourney('sys6');finishDialogue(g);
 assert(!g.journeyFloors().some(p=>p.bridge));g.garden.objectives.forEach(o=>o.done=true);assert(g.journeyFloors().some(p=>p.bridge));
 g.startJourney('wxph');finishDialogue(g);const a=g.garden,h=a.hazards[0];
 a.world.active=h.room;a.checkpointIndex=h.room;a.x=h.x;a.y=h.y+40;a.inv=0;a.time=(h.period-h.phase)%h.period+.1;g.update(1/60);assert.equal(a.hp,2,'active scanner hurts');
 a.world.active=h.room;a.checkpointIndex=h.room;a.x=h.x;a.y=h.y+40;a.inv=0;a.time=(h.period-h.phase+2)%h.period;g.update(1/60);assert.equal(a.hp,2,'inactive scanner is safe');
 g.startJourney('ubuntu4');finishDialogue(g);g.garden.npc.rescued=true;const npc=g.garden.npc;
 g.garden.x=npc.x+400;const x=npc.x;g.update(1/60);assert.equal(npc.x,x,'escort waits if player leaves sight');
 g.startJourney('gentoo');finishDialogue(g);const machine=g.garden.course.pistons[0],r=g.garden.world.rooms[0];g.garden.x=machine.x;g.garden.y=r.floor-18;g.garden.inv=0;g.garden.time=0;g.update(1/60);assert.equal(g.garden.hp,2,'active foundry piston hurts');assert(Math.abs(g.garden.x-machine.x)>100,'piston returns player to safe anchor');
}
// Epilogues exist after the secret encounter and custom fights too; Arch's mirror route reaches Legion afterward.
{
 for(const key of ['omni','custom']) {
  const g=game();g.save.pendingJourney=key;g.startJourney(key);walkChapter(g);
  assert.equal(g.state,key==='omni'?'win':'levels');if(key==='omni')assert(g.trueWin);
 }
 const g=game();g.save.inverted=true;g.save.pendingJourney='arch';g.startJourney('arch');walkChapter(g);assert.equal(g.state,'omniCine');
}

// Headless input checks: pointer buttons, touch release, map navigation, and title changes.
{
 const g=game();g.setState('menu');
 const cpu=g.menuBtns().find(b=>b.id==='cpu');g.onMouseDown({clientX:cpu.x+10,clientY:cpu.y+10});assert.equal(g.state,'cpu');
 g.startGarden();while(g.garden.dialogue)g.gardenInteract();
 g.gardenPointer({x:130,y:660},9);assert(g.keys.has('KeyD'));g.gardenRelease(9);assert(!g.keys.has('KeyD'));
 g.gardenPointer({x:1150,y:660},10);assert(g.keys.has('ShiftLeft'));g.onTouchEnd({changedTouches:[{identifier:10}]});assert(!g.keys.has('ShiftLeft'));
 for(const low of [true,false]) {g.save.lowSpec=low;g.draw();}
 g.onKeyDown({code:'Escape',preventDefault(){}});assert.equal(g.state,'menu');
 g.onKeyDown({code:'Enter',preventDefault(){}});assert.equal(g.state,'levels');g.draw();
 g.onWheel({deltaY:100,preventDefault(){}});assert(g.levelScroll>0);
 g.onKeyDown({code:'Escape',preventDefault(){}});assert.equal(g.state,'menu');
}
// Canister prizes are canonical, bounded, and gated; the pointer matches the selected slice.
{
 const {WHEEL_SLOTS}=globalThis.__journeys;
 assert(!WHEEL_SLOTS.some(s=>['flops','neg'].includes(s.kind)));
 const g=game();g.startFight(BOSS_INDEX.sys6);g.p.hp=g.p.maxHp/2;
 const byId=id=>WHEEL_SLOTS.find(s=>s.id===id);
 assert(g.wheelLock(byId('full')));assert(g.wheelLock(byId('overclock')));
 assert.equal(g.applyWheelPrize(byId('full')),false,'cannot apply a locked prize');
 const balance=g.save.floppies,initial=g.p.hp;
 g.applyWheelPrize(byId('patch'));assert.equal(g.p.hp,initial+g.p.maxHp*.25);
 g.applyWheelPrize(byId('patch'));assert.equal(g.p.hp,g.p.maxHp);
 assert(g.wheelLock(byId('patch')));assert.equal(g.applyWheelPrize({kind:'heal',amount:1e8}),false,'reject legacy/injected payouts');
 g.save.defeated.fill(true,0,10);g.p.hp=1;assert(!g.wheelLock(byId('full')));g.applyWheelPrize(byId('full'));assert.equal(g.p.hp,g.p.maxHp);
 for(let i=0;i<10;i++)g.applyWheelPrize(byId('shield'));assert.equal(g.p.shieldQ,Math.max(2,g.shieldMax));
 g.applyWheelPrize(byId('overclock'));g.applyWheelPrize(byId('overclock'));assert.equal(g.dmgBoostT,6);
 g.applyWheelPrize(byId('lag'));assert.equal(g.sluggishT,3);assert(g.p.hp>0);assert.equal(g.save.floppies,balance);
 g.p.dashCd=5;g.applyWheelPrize(byId('coolant'));assert.equal(g.p.dashCd,0);
 for(let i=0;i<120;i++) {
  g.setState('fight');g.wheel=null;g.p.hp=g.p.maxHp*.3;
  g.openWheel();const w=g.wheel;assert(!w.slots[w.resultIdx].lock);
  g.updateWheel(w.dur+.1);assert.equal(w.phase,'result');
  const tau=Math.PI*2,seg=tau/w.slots.length;
  const atPointer=Math.floor((((-Math.PI/2-w.angle)%tau)+tau)%tau/seg);
  assert.equal(atPointer,w.resultIdx);
  assert(g.p.hp<=g.p.maxHp);g.draw();g.closeWheel();assert.equal(g.state,'fight');
 }
 // First-level canisters cannot select late-game unlocks even over many rolls.
 const fresh=game();fresh.startFight(BOSS_INDEX.sys6);fresh.p.hp=1000;
 for(let i=0;i<300;i++){fresh.setState('fight');fresh.wheel=null;fresh.openWheel();assert(!fresh.wheel.slots[fresh.wheel.resultIdx].level);}
 console.log('Canister: scaled repairs, caps, progression locks, pointer alignment, no currency or lethal prizes.');
}
// Enemy patrols stay on solid terrain and out of safe anchors; only five chapters have minibosses.
{
 const {JOURNEY_MINIBOSSES}=globalThis.__journeys;
 assert.equal(Object.keys(JOURNEY_MINIBOSSES).length,4);
 for(const b of BOSSES) {
  const m=makeJourney(b.key);
  for(const e of m.enemies) {
   assert(m.platforms.some(f=>!f.bridge&&Math.abs(f.y-e.y-20)<1&&e.min>=f.x+20&&e.max<=f.x+f.w-20),b.key+': supported patrol');
   assert(Math.hypot(e.x-m.spawn.x,e.y-m.spawn.y)>=300,b.key+': safe entry');
   for(const cp of m.checkpoints)assert(Math.hypot(e.x-cp.x,e.y-cp.y)>110,b.key+': safe anchor');
  }
  if(m.kind==='sanctuary')assert.equal(m.enemies.length,0,'sanctuaries stay quiet');
 }
 for(const key of Object.keys(JOURNEY_MINIBOSSES)) {
  const g=game();g.save.pendingJourney=key;g.startJourney(key);finishDialogue(g);
  const a=g.garden,e=a.mini;assert(!g.journeyReady());
  const hp=e.hp;g.hitRpgEnemy(e);assert.equal(e.hp,hp,'guard blocks attacks');
  e.state='recover';g.hitRpgEnemy(e);assert.equal(e.hp,hp-1);
  g.hitRpgEnemy(e);assert.equal(e.hp,hp-1,'one pulse does not hit every frame');
  a.inv=0;g.gardenHurt();assert.equal(e.hp,e.maxHp,'retry resets encounter, not a chip-damage exploit');
  if(a.world)a.world.active=e.room;
  e.state='warn';e.t=.01;e.active=true;e.aim=0;e.chargeDir=1;
  g.updateJourneyCombat(.02,a.y);assert(['recover','charge'].includes(e.state),'telegraph precedes attack');
  e.hitT=0;
  for(let i=0;i<e.maxHp;i++){e.state='recover';e.hitT=0;g.hitRpgEnemy(e);}
  assert(e.dead);g.leaveJourney();g.startJourney(key);assert(g.garden.mini.dead,'defeated miniboss survives resume');
  for(const low of [false,true]){g.save.lowSpec=low;g.draw();}
 }
 const g=game();g.startJourney('gentoo');finishDialogue(g);const a=g.garden;
 a.world.active=a.mini.room;a.x=a.mini.home-400;a.y=a.mini.y;a.checkpointIndex=a.mini.room;a.wall=a.mini.home-a.direction*500;a.inv=999;const wall=a.wall;
 for(let i=0;i<30;i++)g.update(1/60);
 assert.equal(a.wall,wall,'pursuit boundary waits at the miniboss arena');
 console.log('RPG: safe patrols, guarded/exposed minibosses, retry/resume, pursuit arena breathing room.');
}

// Cover has real collisions, pulses break it, projectiles stop at it, and lifts carry Square.
{
 const g=game();g.startJourney('wxp');finishDialogue(g);const a=g.garden,b=a.cover[0];
 a.x=b.x-70;a.y=b.y+20;a.inv=999;g.keys.add('KeyJ');
 g.updateJourneyCombat(1/60,a.y);assert.equal(b.hp,1);
 g.updateJourneyCombat(1/60,a.y);assert.equal(b.hp,1,'one pulse hits cover only once');
 g.keys.clear();a.shots=[];g.rpgShot(b.x-5,b.y+20,0,600);
 g.updateJourneyCombat(1/60,a.y);assert.equal(a.shots.length,0,'cover stops hostile shots');
 for(let i=0;i<45;i++)g.updateJourneyCombat(1/60,a.y);
 g.keys.add('KeyJ');g.updateJourneyCombat(1/60,a.y);assert.equal(b.hp,0);
 g.keys.clear();g.startJourney('steam');finishDialogue(g);const room=g.garden.world.rooms[0];
 const f={x:room.x+290,y:room.floor-130,baseY:room.floor-130,w:125,travel:65,room:0};g.garden.movers.push(f);
 g.garden.x=f.x+30;g.garden.y=f.y-18;g.garden.ground=true;
 g.update(1/60);assert(Math.abs(g.garden.y+18-f.y)<1,'lift carries a grounded player');
}
// Late builds still get proportional, capped repair; utility layouts fit even with developer/invert tools.
{
 const {WHEEL_SLOTS}=globalThis.__journeys;const g=game();g.setLevel(100);
 for(const hp of [55000,200000,500000]){g.p.maxHp=hp;g.p.hp=hp/2;g.applyWheelPrize(WHEEL_SLOTS.find(s=>s.id==='patch'));assert.equal(g.p.hp,hp*.75);}
 g.p.shieldQ=0;for(let i=0;i<20;i++)g.applyWheelPrize(WHEEL_SLOTS.find(s=>s.id==='shield'));assert.equal(g.p.shieldQ,g.canisterBarrierCap);
 g.devMode=true;g.save.inverted=true;g.setState('menu');g.draw();
 const buttons=g.menuBtns();
 for(let i=0;i<buttons.length;i++){const a=buttons[i];assert(a.x>=0&&a.y>=0&&a.x+a.w<=1280&&a.y+a.h<=650);for(const b of buttons.slice(i+1))assert(!(a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y));}
}
// Temporary editor: presets bypass complete chapters coherently without farming rewards.
{
 const g=game();g.save.defeated[BOSS_INDEX.w95]=true;g.save.defeated[BOSS_INDEX.w11]=true;
 g.save.level=12;g.save.xp=7;g.save.veteranXp=5;g.save.stats.kills=23;g.save.ach={existing:true};
 g.save.pendingJourney='w95';g.deriveUps();const original=JSON.stringify(g.save);
 assert(g.titleTools().some(b=>b.id==='saveEditor'));
 for(const route of ['plains','mayhemJump','skyHub']){
  const next=g.buildEditedSave({route});
  assert.equal(JSON.stringify(g.save),original,'draft does not mutate save');
  assert.equal(next.pendingJourney,route);assert(next.ch3.complete);assert(next.chapter2Complete);
  assert(next.defeated.slice(0,BOSS_INDEX.os86+1).every(Boolean));assert(next.defeated[BOSS_INDEX.w11]);
  assert.equal(next.stats.kills,23);assert.deepEqual(next.ach,{existing:true});assert.equal(next.xp,7);
  assert.equal(next.ch4.skyReached,route==='skyHub');assert.equal(next.ch4.started,route!=='plains');
  g.installEditedSave(next);
  const reloaded=loadSave();assert.equal(reloaded.pendingJourney,route);assert(reloaded.ch3.complete);
  assert.equal(store.get(SAVE_KEY+'.editor-backup'),original);
  g.startCampaign();assert.equal(g.garden.key,route);g.draw();
  g.restoreEditorBackup();assert.equal(JSON.stringify(g.save),original);assert.equal(store.get(SAVE_KEY),original);
 }
 const changed=g.buildEditedSave({hp:1300,atk:25000,floppies:12345});assert.equal(changed.power.hp,1300);assert.equal(changed.power.atk,25000);assert.equal(changed.floppies,12345);assert.equal(changed.pendingJourney,'w95');
 for(const args of [{hp:NaN},{hp:0},{atk:1.5},{floppies:-1},{floppies:Infinity},{route:'missing'},{defeated:[]}])assert.throws(()=>g.buildEditedSave(args));
 assert.equal(JSON.stringify(g.save),original);
 const set=localStorage.setItem;localStorage.setItem=()=>{throw Error('quota');};
 assert.throws(()=>g.installEditedSave(changed),/quota/);assert.equal(JSON.stringify(g.save),original);localStorage.setItem=set;
 g.devMode=true;g.installEditedSave(g.buildEditedSave({route:'plains'}));assert(store.has('osb2.save.dev.editor-backup'));assert.equal(store.get(SAVE_KEY),original);
 console.log('Save editor: nonmutating drafts, Chapter 4 presets/reload/play, permanent HP/ATK/currency, boss progress, reward isolation, backup/restore, storage failures and separate developer slot.');
}
// Shop replaces collectible hunting; retreat and anywhere editor remain supported.
{
 const g=game();g.switchChapterThree('plains');finishDialogue(g);assert.equal(g.garden.finds.length,0);
 const hp=g.maxHpVal,atk=g.baseShot;g.save.floppies=2;const area=g.garden;g.openShop();assert.equal(g.state,'cpu');assert(g.buyShopItem('hp'));assert(g.buyShopItem('atk'));assert.equal(g.maxHpVal,hp+100);assert.equal(g.baseShot,Math.ceil(atk*1.5));assert.equal(g.save.floppies,0);assert(!g.buyShopItem('hp'));g.closeShop();assert.equal(g.garden,area);assert.equal(g.state,'garden');
 // Actual Flee chip and keyboard return; battle progress is not awarded or kept.
 g.switchChapterThree('skyHub');finishDialogue(g);g.garden.x=2280;g.garden.y=552;g.gardenInteract();g.startFight(BOSS_INDEX.w98);const kills=g.save.stats.kills;
 const chip=g.fightChips().find(b=>b.id==='flee');g.fightChipAt({x:chip.x+3,y:chip.y+3});assert.equal(g.garden.key,'skyHub');assert.equal(g.save.fleeBoss,'w98');assert.equal(g.save.stats.kills,kills);assert(!g.save.defeated[BOSS_INDEX.w98]);
 g.save.floppies=1;g.openShop();g.buyShopItem('atk');g.closeShop();const attack=g.baseShot;
 g.leaveJourney();const resumed=new Game(canvas);resumed.startCampaign();assert.equal(resumed.save.fleeBoss,'w98');resumed.returnToFledBoss();assert.equal(resumed.state,'fight');assert.equal(resumed.boss.def.key,'w98');assert.equal(resumed.baseShot,attack);assert.equal(resumed.boss.hp,resumed.boss.initialHp);
 resumed.damageBoss(1e16,0,0);assert.equal(resumed.garden.key,'bsod98');assert(resumed.fleeFight());assert.equal(resumed.garden.key,'skyHub');assert(!resumed.save.ch4.bsodActive);assert.equal(resumed.save.stats.kills,kills);
 // Every roster boss, including direct map/debug fights, has a valid RPG retreat.
 for(let i=0;i<BOSSES.length;i++){
  const t=game();t.startFight(i);assert(t.fleeFight(),'flee '+BOSSES[i].key);assert.equal(t.state,'garden');assert.equal(t.save.fleeBoss,BOSSES[i].key);assert.equal(t.garden.finds.length,0);assert(t.openShop());t.closeShop();t.returnToFledBoss();assert.equal(t.boss.def.key,BOSSES[i].key);assert.equal(t.save.stats.kills,0);
 }
 const deb=game();deb.startFight(BOSS_INDEX.debian);deb.damageBoss(1e16,0,0);assert(deb.fleeFight());assert.equal(deb.garden.key,'w95');assert(!deb.save.defeated[BOSS_INDEX.debian]);
 // Every authored editor destination and every offered checkpoint is actually playable.
 const t=game(),destinations=globalThis.__defs.editorDestinations();assert(destinations.length>130);
 for(const d of destinations.filter(d=>d.value!=='keep'&&d.value!=='boss:custom')){
  const before=JSON.stringify(t.save);const options=t.editorCheckpointOptions(d.value);
  for(const checkpoint of options.map((_,i)=>i)){
   const next=t.buildEditedSave({route:d.value,checkpoint,hp:1500,atk:45000});assert.equal(JSON.stringify(t.save),before,'draft is nonmutating');
   t.save=next;t.refreshEditedSave();t.travelEditorTarget();assert(['fight','garden'].includes(t.state),d.value);assert(Number.isFinite(t.maxHpVal)&&Number.isFinite(t.baseShot));t.draw();
   // Restore fixture to ensure destination construction never relies on earlier jumps.
   t.save=JSON.parse(before);t.refreshEditedSave();
  }
 }
 assert.throws(()=>t.buildEditedSave({route:'area:mayhemJump',checkpoint:6}));assert.throws(()=>t.buildEditedSave({route:'boss:missing'}));
 const mirror=game();mirror.save.ch3.complete=true;mirror.save.ch4.skyReached=true;mirror.save.ch4.jumpCheckpoint=5;mirror.save.ch4.stealthFloor=3;mirror.startFight(BOSS_INDEX.w95);mirror.fleeFight();assert(mirror.save.ch3.complete&&mirror.save.ch4.skyReached);assert.equal(mirror.save.ch4.stealthFloor,3,'old-boss flee never erases later exploration');
 const exit=game();exit.save.ch3.computer=true;exit.save.ch3.sewerCourse=true;exit.save.ch3.courseDone=true;exit.save.pendingJourney='w95';exit.startJourney('w95');finishDialogue(exit);exit.garden.x=exit.garden.exit.x;exit.garden.y=exit.garden.exit.y;exit.captureBattleEntry('debian');exit.garden=null;exit.startFight(BOSS_INDEX.debian);exit.fleeFight();step(exit,10);assert(!exit.garden.dialogue,'flee at a completed sewer exit does not auto-trap exploration in departure dialogue');exit.keys.add('KeyA');const exitX=exit.garden.x;step(exit,20);assert(exit.garden.x<exitX);exit.keys.clear();
 const dmg=game();dmg.god=false;dmg.startFight(BOSS_INDEX.w95);dmg.p.inv=0;dmg.p.hp=100;dmg.hurt(8700);assert.equal(dmg.p.hp,91,'raw 8700 damage becomes 9 HP');assert.equal(dmg.heartHeal,12);assert.equal(dmg.regenRate,0);
 const extras=game();extras.startOmniFight();assert(extras.fleeFight());assert.equal(extras.garden.key,'arch');extras.returnToFledBoss();assert.equal(extras.bossIndex,globalThis.__journeys.OMNI_INDEX);
 extras.save.custom={...BOSSES[0],key:'custom'};extras.garden=null;extras.startCustomFight();assert(extras.fleeFight());assert.equal(extras.garden.key,'custom');extras.returnToFledBoss();assert.equal(extras.bossIndex,-1);
 const customDraft=extras.buildEditedSave({route:'boss:custom'});extras.installEditedSave(customDraft);extras.travelEditorTarget();assert.equal(extras.bossIndex,-1);
 console.log('Shop/anywhere editor: fixed-price HP/ATK, persistent purchases, no hidden pickups, normal/BSOD/Debian flee and return, all 39 boss retreats, every area/house room/boss phase and safe checkpoint render.');
}

// One floppy per final roster/Legion victory, fixed prices and migration accounting.
{
 const g=game();g.startFight(BOSS_INDEX.w95);g.damageBoss(1e16,0,0);assert.equal(g.save.floppies,0,'phase 1 pays nothing');step(g,220);kill(g);assert.equal(g.save.floppies,1);assert.equal(g.killReward,1);g.killBoss();assert.equal(g.save.floppies,1,'duplicate reward guard');
 g.startFight(BOSS_INDEX.w95);g.damageBoss(1e16,0,0);step(g,220);kill(g);assert.equal(g.save.floppies,2,'full rematch pays one');
 const raw={...g.save,shop:undefined,floppies:999999,power:{...g.save.power,hp:700,atk:9000,collected:['old-heart']}};
 store.set(SAVE_KEY,JSON.stringify(raw));const migrated=loadSave();assert.equal(migrated.floppies,1);assert.equal(migrated.shop.legacyBalance,999999);assert.equal(migrated.power.hp,700);assert.equal(migrated.power.atk,9000);store.set(SAVE_KEY,JSON.stringify(migrated));assert.deepEqual(loadSave(),migrated);
 const t=new Game(canvas);t.openShop();assert(t.buyShopItem('atk'));assert.equal(t.save.floppies,0);assert.equal(t.baseShot,13500);assert.equal(loadSave().power.atk,13500);assert(!t.buyShopItem('atk'));
 t.save.floppies=1;const before=JSON.stringify(t.save),set=localStorage.setItem;localStorage.setItem=()=>{throw Error('quota');};assert(!t.buyShopItem('hp'));assert.equal(JSON.stringify(t.save),before);localStorage.setItem=set;
 t.setState('fight');assert(!t.buyShopItem('hp'));assert(!t.openShop());
 let peak=0;for(let i=0;i<MAIN_COUNT;i++){if(i===ARCH_INDEX)continue;const hpBuys=Math.floor(i/3),atkBuys=i-hpBuys,atk=1000*1.5**atkBuys,maxHp=100+100*hpBuys;const seconds=BOSSES[i].hp*1.65/(atk*12);assert(seconds<100,'budget kill-time bound '+BOSSES[i].key);assert(maxHp/Math.max(1,Math.round(BOSSES[i].dmg/1000))>=6,'budget survivability '+BOSSES[i].key);peak=Math.max(peak,seconds);}
 const custom=game();custom.save.custom={...BOSSES[0],key:'custom'};custom.startCustomFight();custom.killBoss();assert.equal(custom.save.floppies,0,'custom practice cannot print money');
 console.log('Floppy economy: final wins/rematches +1, no phase-one/duplicate/custom payout; fixed 1-floppy upgrades, insufficient funds/storage/combat guards, stable migration, preserved old stats; 2 ATK : 1 HP budget ideal full-fight estimate peaks at '+Math.ceil(peak)+'s (not an actual-hit-rate guarantee).');
}
// Arch is a shared OS Mayhem encounter: synthetic transients test mechanics, NOT musical alignment.
{
 const {ARCH_SCORE,buildArchChart,archPhaseAt,archEventGeometry,ArchAudioTransport,setAudio}=globalThis.__archDefs;
 const rate=8000,data=new Float32Array(rate*344);
 for(let t=2;t<341;t+=.48){const start=Math.floor(t*rate);for(let j=0;j<200;j++)data[start+j]=Math.sin(j*.4)*Math.exp(-j/32)*.6;}
 const buffer={duration:344,sampleRate:rate,getChannelData:()=>data};
 const fixture={...ARCH_SCORE,duration:344};const chart=buildArchChart(buffer,fixture),again=buildArchChart(buffer,fixture);assert.deepEqual(chart,again);assert(chart.events.length>200);assert.equal(chart.phases.length,4);
 for(let i=0;i<4;i++){assert.equal(archPhaseAt(chart,chart.phases[i]),i);if(i)assert.equal(archPhaseAt(chart,chart.phases[i]-.0001),i-1);}
 for(const e of chart.events){assert.equal(archEventGeometry(e,e.at-.001).length,0);assert.equal(archEventGeometry(e,e.at+e.life+.001).length,0);assert(archEventGeometry(e,e.at).length>0);}
 let stops=0,starts=[];const context={state:'running',currentTime:10,baseLatency:.02,
  createGain:()=>({gain:{value:1},connect(){},disconnect(){}}),createBufferSource:()=>({connect(){},disconnect(){},start(...a){starts.push(a);},stop(){stops++;}}),resume:async()=>{},destination:{}};
 const transport=new ArchAudioTransport(context,buffer);transport.running=true;transport.when=10;context.currentTime=12;assert(Math.abs(transport.now()-1.98)<1e-9);transport.pause(1.9);assert.equal(transport.now(),1.9);context.currentTime=60;assert.equal(transport.now(),1.9,'paused clock cannot drift');transport.dispose();
 const resume=new ArchAudioTransport(context,buffer);resume.offset=1.9;resume.running=true;resume.when=60.12;assert.equal(resume.now(),1.9,'scheduled resume preroll never moves backward');resume.dispose();

 const g=game();g.save.power.hp=3500;g.save.power.atk=45000;g.save.power.ups.ssd=2;g.save.power.ups.cool=2;g.save.power.ups.av=1;g.deriveUps();g.archBuffer=buffer;g.archChart=chart;g.beginArchTest();
 assert.equal(g.state,'fight');assert.equal(g.boss.hp,Infinity);assert.equal(g.p.hp,3500);assert.equal(g.p.maxHp,3500);assert.equal(g.baseShot,45000);assert.equal(g.archTest.hp,undefined,'no second player');assert.equal(g.archTest.x,undefined);assert.equal(g.dashCdVal,.3);
 const a=g.archTest;a.status='playing';g.paused=false;g.canisterT=-999;
 const dispatches=[],spawn=g.spawnArchCue.bind(g);g.spawnArchCue=e=>{dispatches.push({id:e.id,expected:e.at,actual:g.archTest.time});return spawn(e);};
 const beforeX=g.p.x,beforeY=g.p.y;g.keys.add('KeyD');g.keys.add('KeyW');g.stepArchTest(.2);assert(g.p.x>beforeX);assert(g.p.y<beforeY,'normal jetpack thrust');const pos=g.p.x;g.stepArchTest(.2);assert.equal(g.p.x,pos,'no drift without audio advance');g.keys.clear();
 g.keys.add('ShiftLeft');g.stepArchTest(.21);assert(g.p.dashT>0);assert(g.p.inv>0);assert.equal(g.save.stats.dashes,1);g.keys.clear();
 g.keys.add('KeyJ');g.stepArchTest(.23);assert(g.bullets.length>0);assert.equal(g.bullets[0].dmg,45000);assert(g.save.stats.shots>0);g.keys.clear();
 g.damageBoss(Infinity,0,0);assert.equal(g.boss.hp,Infinity);assert(Number.isFinite(g.dmgDealt));g.killBoss();assert.equal(g.state,'fight','infinity cannot bypass song');
 for(let t=.4;t<344;t+=.2){g.stepArchTest(t);if(Math.round(t*5)%100===0)g.draw();assert.equal(g.boss.hp,Infinity);}
 g.stepArchTest(344);assert.equal(dispatches.length,chart.events.length,'complete chart dispatches every articulation exactly once');assert(dispatches.every(d=>Math.abs(d.actual-d.expected)<1e-6),'full-song dispatch follows exact timestamps, not frame or cooldown intervals');assert.equal(g.state,'bossDead');assert.equal(g.save.floppies,1);assert.equal(g.save.pendingJourney,'arch');assert(g.save.defeated[ARCH_INDEX]);g.killBoss();assert.equal(g.save.floppies,1);
 const hit=game();hit.god=false;hit.save.power.hp=3500;hit.save.power.ups.av=1;hit.deriveUps();hit.beginArchTest();hit.archTest.status='playing';hit.paused=false;hit.p.x=20;hit.p.y=400;hit.p.inv=0;
 hit.add({x:20,y:400,r:15,life:1});hit.stepArchTest(.01);assert.equal(hit.p.hp,3500);assert.equal(hit.p.shieldQ,0,'normal antivirus shield');hit.p.inv=0;const dmg=Math.round(hit.boss.def.dmg*hit.dmgMul()/1000);hit.add({x:hit.p.x,y:hit.p.y,r:15,life:1});hit.stepArchTest(.02);assert.equal(hit.p.hp,3500-dmg,'normal hurt scaling');
 hit.p.inv=0;hit.p.hp=1;hit.add({x:hit.p.x,y:hit.p.y,r:15,life:1});hit.stepArchTest(.03);assert.equal(hit.state,'gameover');assert.equal(hit.save.stats.deaths,1);assert.equal(hit.archTest.status,'dead');assert.equal(hit.save.floppies,0);hit.retry();assert.equal(hit.state,'fight');assert.equal(hit.archTest.time,0);assert.equal(hit.p.hp,3500);
 const supply=game();supply.beginArchTest();supply.archTest.status='playing';supply.paused=false;supply.p.hp=1;supply.hearts.push({x:supply.p.x,y:supply.p.y,t:0,life:9});supply.stepArchTest(.01);assert(supply.p.hp>1,'normal repairs');supply.heartT=4.99;supply.stepArchTest(.03);assert(supply.hearts.length>0,'five-second heart drip');supply.canisterT=supply.canisterInterval-.01;supply.stepArchTest(.05);assert.equal(supply.canisters.length,1);
 supply.openWheel();assert.equal(supply.state,'wheel');assert.equal(supply.archTest.status,'paused');assert.equal(supply.paused,false,'wheel keeps updating while song stops');supply.wheel.phase='result';supply.closeWheel();assert.equal(supply.state,'fight');
 const pickup=game();pickup.beginArchTest();pickup.archTest.status='playing';pickup.paused=false;pickup.archTest.transport.running=true;pickup.archTest.transport.source={stop(){},disconnect(){}};pickup.canisters.push({x:pickup.p.x,y:pickup.p.y,t:0,life:10});pickup.stepArchTest(.02);assert.equal(pickup.state,'wheel');assert(Math.abs(pickup.archTest.transport.offset-pickup.archTest.time)<1e-9,'in-substep wheel pickup freezes the exact simulated audio position');
 const retreat=game();retreat.beginArchTest();retreat.archTest.status='playing';retreat.paused=false;retreat.fleeFight();assert.equal(retreat.state,'garden');assert.equal(retreat.save.fleeBoss,'arch');assert.equal(retreat.archTest,null);retreat.returnToFledBoss();assert.equal(retreat.state,'fight');assert(retreat.boss.nocturne);assert.equal(retreat.archTest.time,0);assert.equal(retreat.save.floppies,0);
 const slow=game();slow.beginArchTest();slow.save.ups.adblock=2;const event={id:1,at:2,kind:'rain',phase:0,life:3};slow.spawnArchCue(event);assert(slow.projs.length>0);assert.equal(slow.projs[0].vy,180*slow.slowF);slow.archTest.status='playing';slow.paused=false;slow.stepArchTest(1);assert.equal(slow.archTest.status,'paused','stall safety');slow.setState('menu');assert.equal(slow.archTest,null);
 // Expanded attack vocabulary, real projectile modifiers and bounded arena gates.
 const kinds=new Set(chart.events.map(e=>e.kind));for(const kind of ['helix','crossfire','comets','cage','lances','scissors','singularity'])assert(kinds.has(kind),kind+' is scheduled');
 assert.equal(chart.events.length,ARCH_SCORE.attacks.length,'every retained articulation is charted, with no cooldown thinning');
 for(const kind of kinds){
  const arena=game();arena.beginArchTest();arena.archTest.chart={duration:10,phases:[0,3,6,8],events:[],onsets:[]};arena.archTest.status='playing';arena.paused=false;arena.canisterT=-999;
  const e={id:5,at:1,kind,phase:3,seed:.3,life:['cage','lances'].includes(kind)?1.65:kind==='scissors'?.8:3.2,lead:1.2};arena.spawnArchCue(e);
  assert(arena.projs.length+arena.lasers.length>0,kind+' creates real hazards');assert(arena.projs.length<=36,'bounded spawn count');
  for(const q of arena.projs)for(const field of ['x','y','vx','vy','life'])assert(Number.isFinite(q[field]),kind+' finite '+field);
  if(kind==='scissors'){assert.equal(arena.lasers.length,2);assert(arena.lasers.every(l=>Math.abs(l.angVel)>0));}
  if(kind==='helix'){const q=arena.projs[0],vx=q.vx;arena.stepArchTest(.1);assert.notEqual(q.vx,vx,'spiral arms curve using normal projectile integration');}
  if(kind==='cage'||kind==='lances'){
   for(let i=1;i<=6;i++)arena.stepArchTest(i*.2);
   assert(arena.projs.length>0);for(const q of arena.projs){const field=kind==='cage'?'x':'y',stop=kind==='cage'?'musicStopX':'musicStopY';assert(Math.abs(q[field]-q[stop])<1e-6,kind+' clamps at the warned lane');assert.equal(q[kind==='cage'?'vx':'vy'],0);}
  }
  arena.draw();arena.save.lowSpec=true;arena.draw();
 }
 const lock=game();lock.beginArchTest();lock.archTest.chart={duration:10,phases:[0,3,6,8],onsets:[],events:[{id:0,at:2,lead:1.2,kind:'singularity',phase:0,seed:.2,life:2.6}]};lock.p.x=330;lock.p.y=440;lock.prepareArchWarnings(1);const marked={...lock.archTest.targets.get(0)};lock.p.x=950;lock.prepareArchWarnings(1.5);assert.deepEqual(lock.archTest.targets.get(0),marked,'aimed warnings do not chase the player');
 lock.projs=[{musicCue:0}];lock.lasers=[{}];lock.archPhaseImpact(2);assert.equal(lock.projs.length,0);assert.equal(lock.lasers.length,0);assert(lock.p.inv>=.7);
 const motifs=new Set();
 for(const register of ['bass','inner','treble'])for(const velocity of [.35,.95]){
  const e={id:0,at:2,phase:3,seed:.3,kind:'notes',life:2.1,register,velocity,pitch:76};
  const q=archEventGeometry(e,e.at);assert(q.length>=5&&q.length<=18,'piano notes are expressive bounded volleys, not one aimed dot');
  motifs.add(JSON.stringify(q));for(const p of q)assert([p.x,p.y,p.vx,p.vy].every(Number.isFinite));
 }
 assert(motifs.size>=4,'distinct register and forte motifs');
 const stage=game();stage.beginArchTest();let paints=0;const paint=stage.paintArchStage.bind(stage);stage.paintArchStage=c=>{paints++;return paint(c);};
 stage.drawBg();stage.drawBg();stage.save.lowSpec=true;stage.drawBg();assert.equal(paints,1,'concert set is cached across frames/quality changes');assert(stage.archStageCanvas,'stage remains present in both qualities');
 const accent={id:4,at:2,phase:3,seed:.4,kind:'helix',life:3.2,velocity:.9};
 assert.equal(archEventGeometry(accent,2).filter(p=>p.musicAccent).length,8,'accent counterpoint is simultaneous and timestamp-bound');
 console.log('Concert-stage Arch PASS: cached backdrop in both qualities, four expressive note-figure motifs, bounded volleys and simultaneous accent counterpoint.');
 const fixed=game();fixed.archBuffer=buffer;fixed.archChart=chart;
 fixed.beginArchTest();const snapshot=JSON.stringify(fixed.archTest.chart.events);fixed.beginArchTest();assert.equal(JSON.stringify(fixed.archTest.chart.events),snapshot,'rematches retain the recording-specific choreography');
 for(const e of chart.events){const row=ARCH_SCORE.attacks[e.sourceId];assert.equal(e.at,row[0]);assert.equal(e.velocity,row[1]);assert.equal(e.kind,row[4]);}
 assert.throws(()=>buildArchChart({duration:12}),/does not match/,'wrong recording duration cannot silently generate a substitute');
 const embedded=JSON.parse(html.match(/const ARCH_SCORE=(.*);\n\/\/ END GENERATED ARCH SCORE/)[1]);
 assert.deepEqual(embedded,JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'../assets/audio/chopin-op32-no2.chart.json'),'utf8')),'offline HTML and editable chart stay identical');
 console.log('Arch piano chart PASS: fixed recording-bound choreography, all measured articulations retained, no cooldown thinning/remix, exact source timestamps, duration rejection and inline/export chart parity.');
 console.log('Arch attack expansion PASS: seven new attack families, frozen aim telegraphs, recording-bound accents, bounded spawns, shared curving missiles/lasers, clamp-to-gap shutters/spikes and phase-reset safety; both quality modes render.');
 console.log('Arch shared-combat PASS: saved HP/ATK/utility stats, real jetpack/inertia/dash/bullets, normal shields/damage/death/retry, hearts/canisters/wheel, slow modifiers, four music phases/infinite HP, standard +1 floppy/aftermath and flee/rematch. Synthetic audio only.');
}

// Infinite HP belongs only to the editor's Arch shortcut; prices are deterministic disk packs.
{
 const g=game();g.god=false;g.beginArchTest(0,{practice:true});g.archTest.status='playing';g.paused=false;const saved=g.save.power.hp;
 assert.equal(g.p.hp,Infinity);g.p.inv=0;g.hurt(1e12);assert.equal(g.p.hp,Infinity);g.playerDies();assert.equal(g.state,'fight');assert.equal(g.save.stats.deaths,0);
 g.hearts.push({x:g.p.x,y:g.p.y,t:0,life:9});g.stepArchTest(.02);assert.equal(g.p.hp,Infinity);assert.equal(g.p.maxHp,saved);g.applyWheelPrize({id:'full'});assert.equal(g.p.hp,Infinity);g.persist();assert.equal(loadSave().power.hp,saved);assert(!JSON.stringify(g.save).includes('Infinity'));g.draw();assert(g.ctx.__textCalls.includes('YOU  ∞ HP · ARCH TEST'));
 g.fleeFight();assert(Number.isFinite(g.p.hp));assert.equal(g.p.hp,saved);g.returnToFledBoss();assert(!g.archInfiniteHp);assert(Number.isFinite(g.p.hp),'regular rematch uses normal HP');g.setState('menu');
 const shop=game();shop.openShop();const hp=[],atk=[];
 for(let i=0;i<40;i++){shop.save.shop.hpBought=shop.save.shop.atkBought=i;const h=shop.shopOffer('hp'),a=shop.shopOffer('atk');hp.push(h.cost);atk.push(a.cost);assert(h.cost>=1&&h.cost<=4);assert(a.cost>=1&&a.cost<=5);assert.equal(h.after-h.before,100*h.cost);assert.equal(a.after,Math.ceil(a.before*1.5**a.cost));}
 assert.deepEqual(hp.slice(0,8),[1,1,2,1,2,2,3,2]);assert.deepEqual(atk.slice(0,8),[1,2,2,1,2,3,3,2]);assert(atk[3]<atk[2]);shop.save.shop.hpBought=2;shop.save.floppies=1;const initial=shop.maxHpVal;assert(!shop.buyShopItem('hp'));shop.save.floppies=2;assert(shop.buyShopItem('hp'));assert.equal(shop.maxHpVal,initial+200);assert.equal(shop.save.floppies,0);assert.equal(shop.shopOffer('hp').cost,1);shop.persist();const reload=new Game(canvas);assert.equal(reload.shopOffer('hp').cost,1);assert.equal(reload.save.power.hp,initial+200);
 console.log('Arch practice ∞ HP PASS: damage/repairs/death guard, infinite HUD, finite saved stats and exit/rematch cleanup. Creative shop PASS: deterministic price cycles/caps, scaled bundles, unaffordable/paid purchases and reload.');
}

// World-wide collision and topology guarantees, independent of traversal invulnerability.
{
 const plans=require('../assets/story/world-routes.json'),geometry=new Set();let rooms=0;
 for(const [key,plan] of Object.entries(plans)){
  const g=game();g.continueStoryRoute(key);finishDialogue(g);const a=g.garden,w=a.world;
  assert(w,key+' uses the authored graph');assert.equal(a.routeVersion,a.course?7:6);
  assert(w.links.length>=w.rooms.length,key+' has a return loop, not a linear room chain');
  const signature=JSON.stringify([plan.rooms.map(r=>[r.shape,r.x,r.y]),plan.links,plan.items,plan.exit]);assert(!geometry.has(signature),key+' has an independently arranged network');geometry.add(signature);
  for(const r of w.rooms){
   rooms++;w.active=r.id;a.checkpointIndex=r.id;a.inv=999;a.y=r.floor-18;a.x=r.x+16;a.ground=true;g.keys.clear();g.keys.add('KeyA');g.keys.add('ShiftLeft');for(let f=0;f<25;f++)g.update(1/60);assert(a.x>=r.x+14,key+' left facade stops dash');
   a.x=r.x+r.w-16;a.dashCd=0;g.keys.clear();g.keys.add('KeyD');g.keys.add('ShiftLeft');for(let f=0;f<25;f++)g.update(1/60);assert(a.x<=r.x+r.w-14,key+' right facade stops dash');g.keys.clear();
   if(!['garden','bridge'].includes(r.shape)){a.x=r.x+40;a.y=r.y+20;a.vy=-900;a.ground=false;g.update(1/60);assert(a.y>=r.y+18,key+' solid ceiling');}
  }
  const last=w.rooms.at(-1);w.active=last.id;w.visited=[0,last.id];a.checkpointIndex=last.id;a.x=last.x+150;a.y=last.floor-18;g.saveJourney();
  const h=new Game(canvas);h.startCampaign();assert.equal(h.garden.world.active,last.id);assert(h.garden.world.visited.includes(last.id));
 }
 assert.equal(rooms,190);assert.equal(geometry.size,39);
 console.log('World overhaul PASS: 39 independently arranged cyclic graphs / 190 rooms, solid left/right facades under dash, solid ceilings, visited-room/anchor reload, no linear-chain fallback.');
}
assert.match(DEV_CODE_SHA256,/^[a-f0-9]{64}$/);
// Room art direction is explicit and cannot silently fall back to a chapter wallpaper.
{
 const atlas=JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'../assets/story/room-designs.json'),'utf8'));
 const graph=require('../assets/story/world-routes.json'),signatures=new Set(),codes=new Set();let count=0;
 for(const [key,rows] of Object.entries(atlas)){
  const g=game();g.startJourney(key);finishDialogue(g);const a=g.garden;
  assert.equal(rows.length,graph[key].rooms.length);
  for(const [i,r] of a.world.rooms.entries()){
   assert.equal(r.design.name,r.name);assert.equal(r.design.landmark,r.design.props[0].kind);assert(r.design.purpose.length>12);
   const sig=JSON.stringify([r.design.architecture,r.design.lighting,r.design.props]);assert(!signatures.has(sig),'duplicate room composition: '+key+'/'+i);signatures.add(sig);
   assert(!codes.has(r.code));codes.add(r.code);
   for(const p of r.design.props){assert(p.x>0&&p.x<1&&p.y>0&&p.y<1&&p.scale>0&&p.scale<2);}
   a.world.active=i;a.x=r.x+r.w/2;a.y=r.floor-18;g.worldCamera();g.draw();assert(g.roomArtCache.size<=2,'phone memory bound');count++;
  }
  a.world.mapOpen=true;g.keys.add('KeyD');const before=a.x;g.updateWorld(.5);assert.equal(a.x,before,'field map pauses movement');g.keys.clear();g.drawFieldMap(a);
 }
 assert.equal(count,190);assert.equal(signatures.size,190);
 const g=game();g.startJourney('w2k');finishDialogue(g);g.keys.add('KeyD');g.mouse.down=true;g.gardenTouch.set(8,'KeyD');g.joy.id=8;g.aimTouchId=9;
 g.suspendApp();assert(g.appSuspended);assert.equal(g.keys.size,0);assert(!g.mouse.down);assert.equal(g.joy.id,-1);assert.equal(g.aimTouchId,-1);assert.equal(g.gardenTouch.size,0);
 const time=g.time;g.update(1);assert.equal(g.time,time);g.resumeApp();assert(!g.appSuspended);assert.equal(g.lastTime,0);assert.equal(g.save.journeyProgress.key,'w2k');
 console.log('Room identity PASS: all 190 explicit nonduplicate compositions render; named-map movement lock; at most two backing textures; suspension clears held inputs and saves the safe anchor.');
}
console.log('REGRESSION TESTS PASSED: phases, all aftermath chapters, routes, story progression, saves, and inputs.');
