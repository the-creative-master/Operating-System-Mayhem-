// Explicit canonical completion fixture, NOT an input-only boss victory.
const assert=require('node:assert/strict');
module.exports=async function completeEarlierFixture({page,shot}){
 await page.waitForFunction(()=>window.__bios.chapter?.boss?.mode==='fight');
 const frame=await(await page.locator('#earlier-system6').elementHandle()).contentFrame();await frame.waitForFunction(()=>window.__earlierSystem6);await frame.evaluate(()=>cancelAnimationFrame(window.__osb.raf));
 const before=await frame.evaluate(()=>({key:__osb.boss.def.key,title:__osb.boss.def.title,max:__osb.boss.maxHp,god:__osb.god,profile:{hp:__osb.p.maxHp,atk:__osb.baseShot}}));assert.equal(before.key,'sys6');assert.equal(before.title,'THE GARDEN OF EDEN');assert.equal(before.max,100000);assert.equal(before.god,false);assert.deepEqual(before.profile,{hp:100,atk:1000});
 await frame.evaluate(()=>{const g=__osb;g.damageBoss(1e6,g.boss.x,g.boss.y);for(let i=0;i<170;i++)g.update(1/60);g.draw();});
 const parts=await frame.evaluate(()=>__osb.adds.filter(a=>a.piece&&!a.dead).length);assert.equal(parts,6,'earlier FRAME canonical split produces six real targets');if(shot){await frame.evaluate(()=>__osb.draw());await shot('08-earlier-system6-six-fragments');}
 await frame.evaluate(()=>{const g=__osb,a=g.adds.find(a=>a.piece&&!a.dead);g.damageAdd(a,1e6,a.x,a.y);});assert.equal(await frame.evaluate(()=>__osb.adds.filter(a=>a.piece&&!a.dead).length),5);
 await frame.evaluate(()=>{const g=__osb;for(const a of [...g.adds])if(a.piece&&!a.dead)g.damageAdd(a,1e6,a.x,a.y);});await page.waitForFunction(()=>window.__bios.chapter?.boss?.mode==='victory');assert.equal(await page.locator('#earlier-system6').count(),0,'child encounter is disposed on victory');
};
