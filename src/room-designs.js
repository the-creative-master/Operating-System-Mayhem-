// The room atlas is authored in assets/story/room-designs.json. No random seeds,
// name hashing or generated furniture placement. Shared props are a kit of parts,
// as in the house; a room's architecture, landmark and composition are explicit.
const ROOM_LIGHT={
 paper:['#273741','#65736f','#eddbad','#b4b39b'],steel:['#142b38','#3f5865','#aac5cb','#7e999e'],
 tide:['#102c38','#365963','#a4d6cd','#6b9699'],moss:['#1b322c','#46604c','#d4d5a0','#8da17c'],
 amber:['#302b29','#75624b','#f0ce85','#b5a17a'],rust:['#30252a','#72564d','#e0ad80','#b0866b'],
 ember:['#2c2023','#75483c','#f0b773','#ab7557'],ice:['#20303f','#627b88','#c9e3df','#9abcc5'],
 dawn:['#263d4b','#6d8c92','#f5d7a1','#b5c6ba'],dusk:['#27283b','#5c586f','#d2bbda','#9794b3'],
 sun:['#304239','#7b8b6c','#f0e0aa','#c0c6a0'],warm:['#302f32','#796a60','#eed6a7','#bcaa87'],
 night:['#131c2b','#303b50','#a7bfce','#667d94']
};
// Literal aliases describe which reusable physical prop was drawn. The original
// kind remains available to the renderer for its specific identifying details.
const ROOM_PROP_GROUPS={
 desk:'reception,admissions,custodian,boundarydesk,reading,table,longtable,negotiation,comparison,drafting,eraserdesk,mapdesk,splice,lighttable,workbench,original,foundrecord,unowned,signatures,tribunal,override,provisional',
 cabinet:'drawers,files,cardcatalog,filters,lockers,pigeonholes,registry',
 frame:'frames,portrait,familyphoto,blankframe,publicboard,charts,refusal,unverified',
 machinery:'generator,dynamo,turbine,cooling,chiller,pump,pumparray,heater,relief,release,vaultbus,returncircuit,standingorder',
 tank:'tank,surgetank,reservoir,intake',
 gate:'gate,servicegate,districtgate,opengate,auditgate,barrier,closinggate,unsigned,lockgate,floodgate,sluice',
 bridge:'canal,footbridge,drybridge,causeway,brokenbridge,balcony,towpath,goodbye,crossing,aqueduct',
 stairs:'spiral,wrongstair,floodstair,publicstair,pumpstair,escape',
 tree:'fruitTree,oldtree,canopy,rootarch,westernroot,towerbase,morning,evening',
 shelves:'books,reels,reelvault,recordsafe,safe,publicvault,sealedreel',
 window:'glassdoor,windows,nightwindow,conservatory',
 reel:'spools,cabledrum,orderspool,paperroll,indexwheel',
 crane:'crane,loadingcrane,hoist,freight,flysystem',
 seat:'bench,seats,chairs,stool,rocker,emptythrone',
 bed:'beds,bunks,shelterline,shelter',
 screen:'screen,display,terminal,kiosk,oscilloscope,concourse,stationfront,annexmodel,question,openquestion',
 radio:'radio,taperecorder,telephone,switchboard,exchange,speakers,inspection',
 light:'lamp,lantern,streetlamp,searchlight,signal,coastguard',
 post:'signpost,dispatch,departures,stationclock,alarmbell',
 crate:'crates,bags,mailbag,baskets,luggage,scrap,mailcart',
 planter:'planter,flowers,reeds,watering,trellis,arbor,nest',
 furnace:'furnace,forge,hearth',
 wheel:'waterwheel,balance,counterweight,crank',
 pipes:'pipe,waterline,drain,overflow,underpass,grate',
 mast:'mast,antenna,transmitter',
 cloth:'curtain,rescuetent,coats,suits,washing,porch,veranda,stagedoor',
 stone:'inscription,monument,path,junction,viaduct,sentinelstand',
 small:'tools,kettle,bin,rack,shield,musicstand,footlights,rail,beam,cable,chain,ladder,vents,fan,icicles,shards,birds,thermometer'
};
const ROOM_PROP_TYPES=Object.fromEntries(Object.entries(ROOM_PROP_GROUPS).flatMap(([type,kinds])=>kinds.split(',').map(kind=>[kind,type])));
for(const type of ['shutters','bollard','lift','pressuredoor','dish','camera','evacboat','projector','lens','prism','orrery','telescope','fountain','mirror','brokenmirror','reflection','train','airship','upright','gramophone','typewriter','bicycle','wheelbarrow','anvil','shredder','press','tilewall','turnstiles','floodstair','gauge','clock','reverseclock','brokenmirror','decontam','lighting','lifering'])ROOM_PROP_TYPES[type]=type;
const ROOM_DISTRICT_CODES={w2k:'ANX',wxp:'FILM',cheetah:'TIDE',gentoo:'FORGE',fedora:'SURV',srv2003:'POST',ubuntu4:'HOME',tiger:'SVC',wvista:'VIA',leopard:'GLASS',mint:'GARD',snowl:'COLD',w7:'CAST',w8:'TILE',kali:'AUDIT',w10:'PUMP',catalina:'COAST',bigsur:'SURGE',monterey:'PACT',w11:'INPUT',sequoia:'ROOT',tahoe:'SPIRE',wxph:'NIGHT',arch:'GATE',steam:'RAIL',chromeos:'VOICE',rhapsody:'VAULT',server2025:'ORDER',omni:'DAWN',custom:'OPEN',annexLanding:'DOCK',foundryGate:'LOCK',neighborGate:'LANE',glassGate:'EXCH',broadcastGate:'RADIO',tideGate:'ALARM',boundaryGate:'SIGN',rootGate:'RES',concertDoor:'STAGE'};
function applyRoomDesigns(m){
 const designs=ROOM_DESIGNS[m.key];if(!m.world)return m;
 if(!designs||designs.length!==m.world.rooms.length)throw Error('Missing room art direction: '+m.key);
 m.world.rooms.forEach((r,i)=>{const design=designs[i];if(design.name!==r.name)throw Error('Room atlas/graph mismatch: '+m.key+'/'+i);r.design=design;r.code=ROOM_DISTRICT_CODES[m.key]+'-'+String(i+1).padStart(2,'0');});
 return m;
}
