// Bundle the exact, unchanged recording into a downloadable single-file game.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const root=path.join(__dirname,'..'),audio=fs.readFileSync(path.join(root,'assets/audio/chopin-op32-no2.mp3'));
if(crypto.createHash('sha1').update(audio).digest('hex')!=='9fd17398cc369dc75cfab4eb97dc4f4f16196383')throw Error('Unexpected recording.');
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
if((html.match(/fetch\(ARCH_RECORDING\.url/g)||[]).length!==2)throw Error('Audio fetch sites changed: review the standalone bundler.');
html=html.replace('const ARCH_RECORDING=',`const ARCH_BUNDLED_DATA_URL='data:audio/mpeg;base64,${audio.toString('base64')}';\nconst ARCH_RECORDING=`).replaceAll('fetch(ARCH_RECORDING.url','fetch(ARCH_BUNDLED_DATA_URL');
new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
const dest=path.join(root,'downloads/Operating-System-Mayhem.html');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,html);
console.log(`Standalone built: ${fs.statSync(dest).size.toLocaleString()} bytes; script syntax and recording SHA-1 verified.`);
