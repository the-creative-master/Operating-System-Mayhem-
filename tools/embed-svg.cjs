// Rebuild the inline copy so the standalone HTML and offline ZIP need no asset server.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),dir=path.join(root,'assets/rpg');
const art=Object.fromEntries(fs.readdirSync(dir).filter(f=>f.endsWith('.svg')).sort().map(f=>[f.slice(0,-4),fs.readFileSync(path.join(dir,f),'utf8')]));
const file=path.join(root,'index.html'),source=fs.readFileSync(file,'utf8');
const block='// BEGIN SVG_ASSETS\nconst SVG_ASSETS='+JSON.stringify(art)+';\n// END SVG_ASSETS';
fs.writeFileSync(file,source.replace(/\/\/ BEGIN SVG_ASSETS[\s\S]*?\/\/ END SVG_ASSETS/,block));
