// Keep editable campaign prose and the standalone runtime in exact parity.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),file=path.join(root,'index.html');
const data=JSON.parse(fs.readFileSync(path.join(root,'assets/story/campaign.json'),'utf8'));
const source=fs.readFileSync(file,'utf8');
if(!source.includes('// BEGIN CAMPAIGN\nconst CAMPAIGN='))throw Error('Campaign runtime is missing.');
fs.writeFileSync(file,source.replace(/(\/\/ BEGIN CAMPAIGN\nconst CAMPAIGN=)[^\n]*;/,(_,prefix)=>prefix+JSON.stringify(data)+';'));
console.log('Embedded campaign content.');
