/* Narrow canonical-engine adapters. All original combat methods remain intact
 * and the archived campaign bypasses these when ?legacy=1 is requested. */
function installFrame(g){
 if(new URLSearchParams(location.search).get('legacy')==='1')return;
 const f=new FrameStory(g);g.frame=f;
 const wrap=(name,adapter)=>{const original=g[name];g[name]=function(...args){return adapter.call(this,original.bind(this),...args);};};
 wrap('update',function(original,dt){if(this.state==='frame'){if(!this.appSuspended)f.update(dt);return;}return original(dt);});
 wrap('draw',function(original){if(this.state==='frame'){f.draw();return;}return original();});
 wrap('persist',function(original){if(f.battle){f.battleSave();return;}return original();});
 wrap('retry',function(original){if(f.battle)return f.beginBattle();return original();});
 wrap('fleeFight',function(original){if(f.battle)return f.leaveBattle();return original();});
 wrap('killBoss',function(original){if(f.battle)return f.winBattle();return original();});
 wrap('setState',function(original,state){if(f.battle&&!['fight','gameover','wheel','archLoad'].includes(state)&&!(state==='garden'&&f.special)){f.leaveBattle();return;}return original(state);});
 wrap('drawPlayer',function(original,x,y,rot=0,scale=1){if(f.battle){f.player(x,y+23*scale,scale);return;}return original(x,y,rot,scale);});
 wrap('drawBattleScenery',function(original){if(f.battle&&!this.boss?.nocturne){f.motif();f.text('FRAME / '+f.def.place,40,165,12,f.def.color,'left',true);return true;}return original();});
 wrap('goButtons',function(original,y){if(f.battle)return [{id:'retry',txt:'RETRY ENCOUNTER',x:420,y,w:210,h:46},{id:'menu',txt:'RETURN TO STORY',x:650,y,w:210,h:46}];return original(y);});
 for(const [method,key] of [['beginDebianChase','debian'],['beginWindows98Background','w98']])wrap(method,function(original){if(!f.battle)return original();f.special=key;original();if(this.garden){const a=this.garden;a.dialogue=null;a.title=key==='debian'?'DEBIAN / LINKER PURSUIT':'WINDOWS 98 / CACHE TAKEOVER';a.note=key==='debian'?'E picks up a charge; J throws. Three charges. The last waits below the corrupt-data surface.':'The floor is fatal. Cross the error windows and E on the red shutdown switch.';a.noteT=8;}});
 wrap('drawGarden',function(original){if(f.battle&&f.special){f.drawSpecial();return;}return original();});
 wrap('suspendApp',function(original){if(this.state==='frame'){f.paused=f.mode!=='title';f.clear();f.save();return;}return original();});
 wrap('clearHeldInput',function(original){f.clear();return original();});
}
Object.assign(FrameStory.prototype,{
 drawSpecial(){const c=this.c,a=this.g.garden,chase=this.special==='debian',color=chase?'#d397bd':'#8aaee8';if(!a)return;c.fillStyle='#050814';c.fillRect(0,0,1280,720);c.save();c.beginPath();c.rect(0,105,1280,525);c.clip();c.translate(-a.cam,-(a.camY||0));c.fillStyle=chase?'#34142d':'#132450';c.fillRect(0,chase?600:610,a.width,550);this.line(0,chase?600:610,a.width,chase?600:610,chase?'#a45e91':'#dc828b',3);for(const p of a.platforms){if(p.gone)continue;c.fillStyle=p.anchor?'#244c5c':'#273348';c.fillRect(p.x,p.y,p.w,18);this.line(p.x,p.y,p.x+p.w,p.y,p.anchor?'#a4d8dd':color,3);this.text(chase?'LINKER PAGE':p.anchor?'CACHE ANCHOR':'ERROR WINDOW',p.x+12,p.y+34,10,'#6f84a0','left',true);}if(chase){const b=a.bombs[a.chaseHits];if(b&&a.carriedBomb===null&&!a.bombFlight){this.box(b.x-20,b.y-25,40,32,'#e4be8a','#32213a');this.text('E / CHARGE '+(a.chaseHits+1),b.x,b.y-50,12,'#dec89f','center',true);}this.g.drawBossFace(BOSSES[BOSS_INDEX.debian],a.chaserX,a.y-55,57,a.time);if(a.bombFlight){c.fillStyle='#edbd89';c.beginPath();c.arc(a.bombFlight.x,a.bombFlight.y,12,0,TAU);c.fill();}for(const q of a.chaseShots||[]){c.fillStyle='#f2a9ce';c.fillRect(q.x-5,q.y-5,10,10);}}else{const q=a.shutdown;this.box(q.x-36,q.y-65,72,65,'#a6c1dd','#17263d');c.fillStyle='#d85464';c.beginPath();c.arc(q.x,q.y-34,22,0,TAU);c.fill();this.text('E / SHUT DOWN',q.x,q.y-95,15,'#f3cbb2','center',true);this.g.drawBossFace(BOSSES[BOSS_INDEX.w98],a.cam+1090,230,62,a.time);}this.player(a.x,a.y+18);if(chase&&a.carriedBomb!==null)this.text('[ CHARGE ]',a.x,a.y-65,11,'#edc698','center',true);c.restore();this.text(a.title,24,31,22,color);this.text(chase?'E PICK UP / J THROW / THREE CHARGES / CORRUPT DATA BELOW':'A/D + SPACE / FLOOR IS FATAL / REACH THE RED SWITCH',24,67,12,'#9eacc1','left',true);if(a.noteT>0)this.wrap(a.note,160,125,960,13,'#ddd1bd');for(const b of this.g.gardenControls())this.g.drawUiButton(b);this.text(FRAME_BUILD,1260,708,10,'#65798c','right',true);}
});
