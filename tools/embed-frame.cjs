// Deterministic FRAME embedding: preserve existing game/audio/archive sources.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),file=path.join(root,'index.html');let html=fs.readFileSync(file,'utf8');
const files=['frame-content.js','frame-runtime.js','frame-presentation.js','frame-editor.js','frame-integration.js'];
const block='// BEGIN FRAME REBUILD\n'+files.map(f=>fs.readFileSync(path.join(root,'src',f),'utf8')).join('\n')+'\n// END FRAME REBUILD';
if(html.includes('// BEGIN FRAME REBUILD'))html=html.replace(/\/\/ BEGIN FRAME REBUILD[\s\S]*?\/\/ END FRAME REBUILD/,()=>block);
else{if(!html.includes('// ---------------- boot ----------------'))throw Error('Missing boot insertion point');html=html.replace('// ---------------- boot ----------------',()=>block+'\n// ---------------- boot ----------------');}
if(!html.includes('installFrame(game);'))html=html.replace('window.__osb = game;','window.__osb = game;\ninstallFrame(game);');
const old='const b = this.boss, cfg = PHASE2[key];';
if(html.includes(old))html=html.replace(old,"const b = this.boss, cfg = this.frame?.battle&&this.frame.chapter===1&&key==='sys6'?{...PHASE2[key],pieces:6,callout:'SYSTEM 6 FRACTURES INTO 6 PIECES!'}:PHASE2[key];");
html=html.replace(/<title>[^<]+<\/title>/,'<title>FRAME — Operating System Mayhem / 12 chapters / rebuild 1</title>');
new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/)[1]);fs.writeFileSync(file,html);console.log('FRAME rebuild embedded, syntax verified.');
