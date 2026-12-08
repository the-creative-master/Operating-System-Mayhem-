// Rebuild or verify the self-contained FRAME recovery release.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),cp=require('node:child_process');
const root=path.join(__dirname,'..'),manifestPath=path.join(root,'downloads/FRAME-build.json');
const files=['index.html','downloads/Operating-System-Mayhem.html','src/frame-content.js','src/frame-runtime.js','src/frame-presentation.js','src/frame-editor.js','src/frame-integration.js','tools/embed-frame.cjs','assets/audio/chopin-op32-no2.mp3'];
const digest=file=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
if(process.argv.includes('--check')){const manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'));for(const file of files)if(manifest.sha256[file]!==digest(file))throw Error('Build mismatch: '+file+' — rebuild before previewing.');console.log('FRAME build integrity verified.');}
else{for(const tool of ['embed-frame.cjs','build-standalone.cjs'])cp.execFileSync(process.execPath,[path.join(__dirname,tool)],{cwd:root,stdio:'inherit'});const data={build:'FRAME rebuild 1 · 12 chapters',sha256:Object.fromEntries(files.map(file=>[file,digest(file)]))};fs.writeFileSync(manifestPath,JSON.stringify(data,null,2)+'\n');console.log('Wrote downloads/FRAME-build.json integrity manifest.');}
