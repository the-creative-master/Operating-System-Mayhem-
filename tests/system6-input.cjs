const assert=require('node:assert/strict');
// Input-only win, using observed tells. Never writes HP, phases, collision or immunity.
module.exports=async function winSystem6({page,run,tap,shot}){
 const read=()=>page.evaluate(()=>{const b=window.__bios.chapter.boss;return{mode:b.mode,phase:b.phase,state:b.state,timer:b.timer,duration:b.duration(),pattern:b.pattern(),columns:b.columns(),core:b.core,parts:[...b.parts],hp:b.hp,hits:b.hits,p:{...window.__bios.p}};});
 assert.equal((await read()).mode,'intro');if(shot)await shot('07-system6-intro');await tap('talk');await run(['talk'],35);assert.equal((await read()).core,12,'closed armor cannot be damaged');let phase2=false,sawTell=false,sawOpen=false;
 for(let i=0;i<1500;i++){const b=await read();if(b.mode==='victory')break;assert.notEqual(b.mode,'defeat','input-only dodging route must survive');const actions=['talk'];
 if(b.phase===2&&!phase2){phase2=true;assert.equal(b.parts.length,6);assert(b.parts.every(v=>v===3),'phase 2 starts with exactly six intact pieces');if(shot)await shot('08-system6-six-pieces');}
 if(b.mode==='fight'){if(b.state==='tell')sawTell=true;if(b.state==='open')sawOpen=true;
 if(b.pattern==='sweep'){if(b.state==='tell'&&b.duration-b.timer<.3&&b.p.ground)actions.push('jump');}
 else if(b.state==='tell'||b.state==='attack'){const margin=b.pattern==='erase'?78:100;const safe=x=>b.columns.every(c=>Math.abs(c-x)>margin);if(!safe(b.p.x)){const candidates=[80,180,300,450,600,760,...b.columns.flatMap(x=>[x-110,x+110,x-90,x+90])].filter(x=>x>=65&&x<=800&&safe(x)).sort((a,c)=>Math.abs(a-b.p.x)-Math.abs(c-b.p.x));assert(candidates.length,'a visible safe lane exists');actions.push(candidates[0]>b.p.x?'right':'left');}}
 }
 await run(actions,6);
 }
 await run([],1);const end=await read();assert.equal(end.mode,'victory');assert(phase2&&sawTell&&sawOpen);assert.equal(end.hits,30,'12 core cuts plus 3 cuts for each of six pieces');assert(end.hp>0);if(shot)await shot('09-system6-defeated');return end;
};
