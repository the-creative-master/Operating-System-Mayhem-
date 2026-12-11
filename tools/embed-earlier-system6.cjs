// Package the actual previously shipped game, not a reimplementation of System 6.
// Only the unrelated 343-second Arch MP3 is omitted. Combat/art code is unchanged.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),release='downloads/Operating-System-Mayhem.html';
const raw=fs.readFileSync(path.join(root,release),'utf8');const sha=s=>crypto.createHash('sha256').update(s).digest('hex');const archiveSha256=sha(Buffer.from(raw));const pinned=JSON.parse(fs.readFileSync(path.join(root,'downloads/FRAME-build.json'),'utf8')).sha256[release];if(archiveSha256!==pinned)throw Error('Earlier release hash differs from its manifest. Do not silently substitute a different boss.');
let html=raw.replace(/const ARCH_BUNDLED_DATA_URL='[^']*';/,"const ARCH_BUNDLED_DATA_URL='';");
const engineScript=html.match(/<script>([\s\S]*?)<\/script>/)[1],engineScriptSha256=sha(engineScript);
const storageBootstrap=`<script>/* Isolated ephemeral saves: the earlier game never reads or writes parent progress. */
(()=>{const data=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data.has(String(k))?data.get(String(k)):null,setItem:(k,v)=>data.set(String(k),String(v)),removeItem:k=>data.delete(String(k)),clear:()=>data.clear(),key:i=>[...data.keys()][i]??null,get length(){return data.size;}}});})();</script>`;
const adapter=`<script>
(()=>{const g=window.__osb,f=window.__frame;const send=kind=>parent.postMessage({channel:'osm2-earlier-system6',kind},'*');
// Chapter-one profile, artwork, attacks, projectiles, jetpack, dash, fire rate,
// health, damage, phase transition and fragment AI are the earlier release's.
f.one=FrameStory.freshOne();f.s=FrameStory.fresh();f.chapter=1;f.save=()=>{};
f.winBattle=()=>{if(!f.battle||g.boss?.def.key!=='sys6'||g.boss.hp>0||g.adds.some(a=>a.piece&&!a.dead&&a.hp>0))return;g.paused=true;g.clearHeldInput();send('won');};
f.leaveBattle=()=>{g.paused=true;g.clearHeldInput();send('exit');};
addEventListener('keydown',e=>{if(['F2','Backquote'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation();}},true);
addEventListener('pointerdown',()=>{g.canvas.focus({preventScroll:true});},true);
addEventListener('message',e=>{if(e.source!==parent||e.data?.channel!=='osm2-earlier-system6')return;if(e.data.action==='retry'){g.paused=false;g.appSuspended=false;f.beginBattle();g.canvas.focus({preventScroll:true});}if(e.data.action==='key'){const code=e.data.code;dispatchEvent(new KeyboardEvent('keydown',{code,key:code,bubbles:true,cancelable:true}));dispatchEvent(new KeyboardEvent('keyup',{code,key:code,bubbles:true,cancelable:true}));}});
f.beginBattle();g.canvas.focus({preventScroll:true});window.focus();
window.__earlierSystem6={archiveSha256:${JSON.stringify(archiveSha256)},engineScriptSha256:${JSON.stringify(engineScriptSha256)},g,f};send('ready');
})();</script>`;
html=html.replace('<head>','<head>'+storageBootstrap).replace('<script>\n','<script data-earlier-core>\n').replace('</body>',adapter+'</body>');
const data={release,archiveSha256,engineScriptSha256,html:Buffer.from(html).toString('base64')};
const block='// BEGIN EARLIER SYSTEM6 PAYLOAD\nconst EARLIER_SYSTEM6='+JSON.stringify(data)+';\n// END EARLIER SYSTEM6 PAYLOAD';
const file=path.join(root,'index.html');let current=fs.readFileSync(file,'utf8');if(current.includes('// BEGIN EARLIER SYSTEM6 PAYLOAD'))current=current.replace(/\/\/ BEGIN EARLIER SYSTEM6 PAYLOAD[\s\S]*?\/\/ END EARLIER SYSTEM6 PAYLOAD/,()=>block);else current=current.replace('// EARLIER SYSTEM6 PAYLOAD INSERTION POINT',()=>block);
if(!current.includes(block))throw Error('Missing embedding marker');if(process.argv.includes('--check')){if(fs.readFileSync(file,'utf8')!==current)throw Error('Embedded earlier encounter is stale.');console.log('Earlier System 6 payload verified: '+archiveSha256);}else{fs.writeFileSync(file,current);console.log('Embedded unchanged earlier combat engine ('+Buffer.byteLength(html)+' bytes); archive SHA-256 '+archiveSha256);}
