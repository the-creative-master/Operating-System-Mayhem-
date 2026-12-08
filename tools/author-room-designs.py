"""Authored room art direction, not seeded/random wallpaper.
Each row follows the order of the room graph. Props are back-plane scenery;
walkable surfaces and apparatus continue to be defined by the physical courses.
Format: architecture, lighting, landmark, supporting props, room purpose.
"""
import json
from pathlib import Path
# Landmark and support placements are explicit room-local composition choices.
DATA={
'w2k':[
 ('clerestory','paper','reception','clock,files','Admissions and recovered family registers'),
 ('cistern','tide','drawers','waterline,pipe','Submerged catalogue drawers'),
 ('bay','paper','reading','lamp,books','Reading desks overlooking the canal'),
 ('cage','steel','hoist','crates,chain','The locked document-transfer cradle'),
 ('roof','dawn','registry','antenna,planter','Open-air registry under the signal mast')],
'wxp':[
 ('booth','amber','projector','reels,stool','The projector that still holds the street reel'),
 ('industrial','steel','shutters','clock,cable','Light baffles and shutter controls'),
 ('studio','paper','splice','reels,lamp','Cut film and a manual splicing bench'),
 ('rotunda','ice','lens','prism,charts','The great focusing lens'),
 ('theatre','amber','screen','seats,projector','The return screening room')],
'cheetah':[
 ('harbor','tide','crane','bollard,crates','Tidal freight pier'),
 ('cistern','moss','tank','pipe,gauge','A cylindrical intake reservoir'),
 ('attic','amber','waterwheel','beam,pipe','The overflow wheel beneath the rafters'),
 ('gallery','paper','frames','bench,planter','Original photographs in their frames'),
 ('industrial','steel','counterweight','chain,hoist','The suspended tidal counterweight')],
'gentoo':[
 ('hangar','rust','freight','crates,hoist','Freight carts at the furnace mouth'),
 ('trench','ice','cooling','pipe,gauge','Cooling pipes above the trench'),
 ('vaulted','ember','furnace','anvil,chain','A furnace behind its iron safety screen'),
 ('roof','rust','scrap','hoist,beam','Sorted scrap and the city overlook'),
 ('yard','ember','forge','anvil,rack','The forksmith’s working yard')],
'fedora':[
 ('shaft','steel','lift','chain,counterweight','A freight lift in its guide rails'),
 ('office','paper','drafting','charts,lamp','Survey drawings of the broken tower'),
 ('roof','dusk','mast','cable,crates','The fallen transmission mast'),
 ('cage','rust','balance','chain,gauge','Twin counterbalance drums'),
 ('observatory','dawn','telescope','bench,charts','The survey telescope on the open deck')],
'srv2003':[
 ('postal','paper','pigeonholes','clock,mailcart','Undeliverable letters sorted by hand'),
 ('booth','amber','switchboard','mailbag,cable','The manual sender exchange'),
 ('vault','steel','safe','pigeonholes,lamp','Recipient addresses behind the vault door'),
 ('industrial','rust','spools','chain,mailcart','Cable reels along the dispatch walkway'),
 ('roof','dawn','dispatch','antenna,mailbag','Dispatch flags above the sorting office')],
'ubuntu4':[
 ('courtyard','moss','gate','bicycle,planter','The old district gate and abandoned bicycle'),
 ('orchard','sun','fruitTree','baskets,bench','The orchard inside its brick wall'),
 ('arcade','tide','canal','footbridge,planter','The footpath beside the neighborhood canal'),
 ('courtyard','amber','washing','table,planter','A shared courtyard with laundry overhead'),
 ('cottage','warm','hearth','beds,kettle','Beds and a warm hearth for the evacuees')],
'tiger':[
 ('yard','steel','generator','tools,crates','The service generator and repair bench'),
 ('alcove','dusk','shelter','lamp,bench','A screened recess outside the patrol light'),
 ('attic','amber','searchlight','ladder,charts','The rotating inspection lantern'),
 ('office','ice','mapdesk','charts,radio','The readable map and its radio receiver'),
 ('sewer','tide','drain','pipe,grate','A maintenance outfall beneath the yard')],
'wvista':[
 ('arcade','rust','viaduct','crates,planter','Massive stone viaduct foundations'),
 ('rotunda','steel','spiral','searchlight,rail','The inspection stair winding around its core'),
 ('ruin','dawn','brokenbridge','beam,cable','The severed span and hanging cables'),
 ('alcove','amber','signal','bench,radio','A sheltered railway signal cabin'),
 ('lighthouse','dusk','lantern','lens,ladder','The tall lantern above the district')],
'leopard':[
 ('glasshouse','ice','glassdoor','planter,bench','The conservatory’s glazed entrance'),
 ('gallery','paper','portrait','files,reading','An accession wall of unedited portraits'),
 ('studio','dusk','lighttable','frames,stool','The revision studio and tracing table'),
 ('dome','sun','orrery','prism,planter','A suspended optical crown beneath the dome'),
 ('ruin','moss','trellis','wheelbarrow,planter','An unfinished garden growing through its frame')],
'mint':[
 ('garden','moss','arbor','watering,planter','The small gate into the memorial garden'),
 ('courtyard','sun','inscription','flowers,bench','The first carved stone beneath the sun'),
 ('pool','tide','fountain','reeds,bench','A quiet reflecting basin'),
 ('grove','dusk','monument','flowers,lantern','The second memorial under the trees'),
 ('garden','dawn','path','bicycle,trellis','A path left deliberately unmarked')],
'snowl':[
 ('airlock','steel','pressuredoor','suits,gauge','Pressure suits beside the outer airlock'),
 ('coldstore','ice','chiller','pipe,icicles','The cold archive’s refrigeration plant'),
 ('industrial','amber','dynamo','cable,gauge','Power distribution above the coolant lines'),
 ('vault','ice','reelvault','reels,thermometer','The original reel in its cold-storage cabinet'),
 ('shaft','rust','heater','fan,pipe','Defrost heaters in the return shaft'),
 ('airlock','warm','decontam','bench,coats','The warm return chamber and coat rack')],
'w7':[
 ('station','paper','departures','seats,clock','The public information hall'),
 ('arcade','amber','shelterline','beds,bags','A waiting line leading to the shelters'),
 ('gallery','ice','publicboard','reading,files','The unedited record made public'),
 ('gantry','steel','cabledrum','antenna,cable','Aerial cable drums over the city'),
 ('roof','dawn','transmitter','dish,signal','The district’s broadcasting mast')],
'w8':[
 ('station','steel','concourse','clock,kiosk','A split-level station concourse'),
 ('bay','ice','tilewall','bench,display','The blue north platform'),
 ('trench','ember','turnstiles','lockers,signpost','The red south ticket barrier'),
 ('arcade','paper','crossing','departures,rail','The crossing between both station wings'),
 ('vault','dusk','auditgate','camera,files','A guarded audit entrance')],
'kali':[
 ('gantry','dusk','dish','cable,radio','A receiving dish on the audit landing'),
 ('lab','ice','oscilloscope','spools,terminal','Unfiltered packets on the scope'),
 ('coldstore','steel','filters','fan,pipe','A bank of physical filter cartridges'),
 ('office','paper','comparison','charts,lamp','Two records compared side by side'),
 ('shaft','amber','press','paperroll,dispatch','A publication press rising through the shaft')],
'w10':[
 ('chamber','paper','longtable','chairs,clock','A hall of unsigned agreements'),
 ('rotunda','dusk','turnstiles','display,rail','The repeating acceptance corridor'),
 ('booth','amber','override','tools,gauge','A manual release behind the panel'),
 ('cistern','tide','pump','pipe,tank','The evacuation pumping station'),
 ('harbor','dawn','evacboat','lifering,bags','A release pier for the rescued families')],
'catalina':[
 ('shaft','tide','floodstair','waterline,lifering','A stairwell cut by rising water'),
 ('bay','dawn','balcony','telescope,bench','A coastal lookout above the tide'),
 ('courtyard','warm','rescuetent','bags,table','The evacuation assembly court'),
 ('cottage','amber','bunks','kettle,coats','A dry shelter above the surge'),
 ('sewer','steel','towpath','bollard,pipe','The lower towpath and mooring posts')],
'bigsur':[
 ('harbor','dawn','causeway','bollard,crates','The western causeway approach'),
 ('cellar','tide','surgetank','pipe,waterline','A surge reservoir in the cellar'),
 ('gallery','steel','pumparray','gauge,tools','Three pumps along the service gallery'),
 ('lighthouse','amber','relief','ladder,pipe','The pressure-relief tower'),
 ('gantry','rust','counterweight','hoist,cable','The eastern causeway counterweight')],
'monterey':[
 ('chamber','warm','negotiation','chairs,lamp','A settlement table set for two'),
 ('office','paper','eraserdesk','files,bin','The room where signatures are removed'),
 ('industrial','ember','shredder','paperroll,bin','The archive shredder and its feed rollers'),
 ('sewer','steel','escape','ladder,lamp','A narrow service escape behind the archive'),
 ('bay','dawn','refusal','bench,flowers','A balcony where no signature is required')],
'w11':[
 ('rotunda','ice','reception','display,chairs','An immaculate generated reception desk'),
 ('lab','amber','typewriter','paperroll,lamp','The original input, typed by hand'),
 ('dome','dusk','speakers','terminal,cable','A chamber built to repeat an answer'),
 ('cistern','steel','question','chain,mirror','A deep well that returns the question'),
 ('chamber','paper','tribunal','chairs,files','An auditor’s raised hearing desk'),
 ('vault','rust','barrier','camera,clock','The final generated boundary')],
'sequoia':[
 ('grove','moss','rootarch','reeds,planter','The landing beneath the old roots'),
 ('trench','tide','sluice','waterwheel,pipe','The western sluice gates'),
 ('canopy','sun','canopy','nest,lantern','A high platform woven between branches'),
 ('pool','ice','aqueduct','reeds,grate','The reservoir’s return channel'),
 ('gantry','amber','floodgate','gauge,chain','The elevated eastern sluice'),
 ('ruin','dusk','towerbase','rootarch,beam','Roots gripping the foot of the inner tower')],
'tahoe':[
 ('glasshouse','ice','glassdoor','mirror,bench','The glass foyer of the inner spire'),
 ('pool','dusk','reflection','shards,waterline','The flooded lower reflection'),
 ('rotunda','steel','spiral','tools,cable','The spiral service stair'),
 ('ruin','amber','brokenmirror','shards,frames','The shattered looking glass'),
 ('bay','rust','sentinelstand','shield,lantern','A sentinel’s post on the balcony'),
 ('gantry','warm','flysystem','curtain,crates','The bridge into the theatre’s fly tower')],
'wxph':[
 ('cottage','night','rocker','lantern,coats','An empty chair on an unlit porch'),
 ('attic','dusk','wrongstair','frames,clock','A stair that ends against the wall'),
 ('gallery','night','reverseclock','mirror,chairs','A hall whose clock runs the wrong way'),
 ('office','amber','taperecorder','blankframe,files','A recording with no corresponding photograph'),
 ('bay','night','nightwindow','curtain,stool','A single lit window in the unrecorded night')],
'arch':[
 ('garden','sun','arbor','flowers,bicycle','The unlocked gate into Square’s garden'),
 ('pool','tide','footbridge','reeds,watering','A narrow bridge over the garden channel'),
 ('alcove','warm','familyphoto','bench,flowers','The unedited family photograph'),
 ('cottage','paper','veranda','kettle,rocker','An ordinary veranda, finally home'),
 ('grove','dusk','evening','lantern,bench','The evening path beside the house')],
'steam':[
 ('station','paper','departures','clock,seats','The departure board with unfinished journeys'),
 ('railway','dusk','train','bags,signal','The train that never left the platform'),
 ('roof','dawn','stationclock','vents,birds','The roof above the old concourse'),
 ('pavilion','warm','shelter','kettle,bench','An open shelter without a departure condition')],
'chromeos':[
 ('arcade','ice','windows','switchboard,cable','The neighborhood window exchange'),
 ('cottage','warm','radio','reading,flowers','The first voice at a kitchen window'),
 ('cellar','amber','gramophone','reels,stool','The second voice on an old recording'),
 ('attic','dusk','telephone','table,lamp','The last reply beside the dormer'),
 ('harbor','dawn','goodbye','bench,lantern','The bridge where the conversation can end')],
'rhapsody':[
 ('office','warm','custodian','lamp,kettle','The custodian’s desk and handwritten index'),
 ('postal','paper','cardcatalog','books,stool','The first half of the original index'),
 ('vault','dusk','sealedreel','chain,safe','An untouched copy behind its wax seal'),
 ('attic','amber','indexwheel','files,ladder','The index wheel in the upper archive'),
 ('chamber','ice','publicvault','reading,publicboard','A vault whose contents belong to everyone')],
'server2025':[
 ('office','steel','boundarydesk','camera,files','An officer’s boundary-control desk'),
 ('trench','ember','closinggate','chain,grate','The automatic closure trench'),
 ('postal','paper','orderspool','spools,typewriter','The standing order on its endless spool'),
 ('lighthouse','dawn','release','lantern,dispatch','A release signal above the boundary'),
 ('yard','sun','opengate','flowers,signpost','The boundary gate held open')],
'omni':[
 ('garden','dawn','opengate','reeds,flowers','A gate with no owner’s mark'),
 ('alcove','paper','unowned','reading,lamp','The record left without a name'),
 ('grove','sun','morning','bench,birds','An open morning without instructions'),
 ('chamber','dusk','emptythrone','curtain,flowers','The throne left deliberately empty')],
'custom':[
 ('ruin','dusk','junction','signpost,beam','An unmapped junction with no false directions'),
 ('lab','ice','workbench','charts,terminal','A district whose history is not yet verified'),
 ('office','paper','foundrecord','files,lamp','The evidence that can actually be confirmed'),
 ('attic','amber','provisional','tools,crates','A temporary survey loft'),
 ('observatory','dawn','openquestion','telescope,bench','An observation point left open to discovery')],
'annexLanding':[
 ('harbor','dawn','airship','bollard,crates','The annex’s eastern airship mooring'),
 ('office','paper','admissions','clock,files','An admission ledger beside the ticket window'),
 ('cellar','rust','luggage','hoist,bags','Unclaimed baggage in the landing well'),
 ('arcade','ice','annexmodel','planter,signpost','The approach to the Records Annex')],
'foundryGate':[
 ('cistern','tide','lockgate','bollard,pipe','The flooded freight lock'),
 ('cottage','rust','crank','tools,chain','A hand-cranked lock mechanism'),
 ('trench','steel','overflow','waterline,gauge','The overflow channel beside the works'),
 ('gantry','ember','loadingcrane','freight,cable','The loading crown above the furnace')],
'neighborGate':[
 ('yard','steel','servicegate','tools,bicycle','The gate into the occupied district'),
 ('orchard','moss','oldtree','baskets,bench','The orchard that survived reconstruction'),
 ('arcade','dusk','streetlamp','washing,planter','The lower lane between neighbors’ houses'),
 ('cottage','warm','porch','kettle,coats','A porch light kept on for the missing')],
'glassGate':[
 ('glasshouse','sun','conservatory','planter,prism','The conservatory’s tall glazed threshold'),
 ('postal','amber','exchange','telephone,cable','A manual district exchange'),
 ('industrial','ice','vaultbus','cable,gauge','The protected line to the cold vault'),
 ('rotunda','dusk','returncircuit','spools,terminal','The physical return circuit')],
'broadcastGate':[
 ('yard','dawn','stationfront','bicycle,clock','The approach to the broadcast station'),
 ('booth','amber','inspection','searchlight,chairs','The inspection booth and its shutters'),
 ('sewer','night','underpass','grate,pipe','A silent route beneath the aerial lines'),
 ('shaft','ice','publicstair','publicboard,rail','Public stairs up to the transmitter')],
' tideGate'.strip():[
 ('harbor','rust','alarmbell','lifering,bollard','The coastal alarm dock'),
 ('cistern','tide','intake','pipe,grate','The surge intake below the sea wall'),
 ('shaft','steel','pumpstair','gauge,tools','A pump stair rising from the flooded well'),
 ('garden','sun','drybridge','flowers,bags','A dry crossing above the evacuation route'),
 ('bay','dawn','coastguard','telescope,lifering','The coastal landing and rescue lookout')],
'boundaryGate':[
 ('chamber','paper','signatures','chairs,clock','The signature hall at the district boundary'),
 ('postal','amber','original','files,typewriter','The original refusal, still on paper'),
 ('trench','rust','standingorder','orderspool,chain','An order that outlived its author'),
 ('vault','ice','unsigned','blankframe,lamp','A door that does not require consent')],
'rootGate':[
 ('garden','sun','districtgate','flowers,bicycle','The open gate back into the district'),
 ('grove','moss','westernroot','reeds,pipe','The western root breaking into the reservoir'),
 ('gantry','amber','turbine','cable,gauge','The district’s return-power turbine'),
 ('cistern','ice','reservoir','waterline,rootarch','The last reservoir below the spire')],
'concertDoor':[
 ('theatre','warm','stagedoor','crates,coats','The theatre’s working service entrance'),
 ('vault','amber','recordsafe','reels,lamp','The evidence safe behind the stage'),
 ('gantry','steel','lighting','searchlight,cable','The lighting bridge and its fly ropes'),
 ('attic','warm','upright','musicstand,stool','A rehearsal piano in the musicians’ loft'),
 ('theatre','dusk','curtain','musicstand,footlights','The last curtain before Arch’s recital')]
}
# These compositional positions are selected, not derived from names or hashes.
COMPOSITIONS=[(.56,.55,1.12,[(.22,.69,.58),(.84,.53,.64)]),(.38,.56,1.02,[(.76,.46,.75),(.17,.79,.50)]),(.68,.49,1.16,[(.25,.57,.72),(.47,.80,.45)]),(.49,.58,1.18,[(.19,.46,.65),(.81,.73,.58)]),(.39,.48,1.10,[(.75,.72,.72),(.16,.76,.47)]),(.66,.60,1.04,[(.30,.46,.62),(.85,.76,.42)])]
world=json.loads(Path('assets/story/world-routes.json').read_text())
assert set(DATA)==set(world)
result={}
for key,rows in DATA.items():
 assert len(rows)==len(world[key]['rooms']),key
 result[key]=[]
 for i,((arch,mood,hero,support,purpose),room) in enumerate(zip(rows,world[key]['rooms'])):
  x,y,scale,spots=COMPOSITIONS[i]
  result[key].append(dict(name=room['name'],architecture=arch,lighting=mood,landmark=hero,purpose=purpose,
    props=[dict(kind=hero,x=x,y=y,scale=scale)]+[dict(kind=k,x=s[0],y=s[1],scale=s[2]) for k,s in zip(support.split(','),spots)]))
Path('assets/story/room-designs.json').write_text(json.dumps(result,indent=2,ensure_ascii=False)+'\n')
print('Authored',sum(map(len,result.values())),'room designs across',len(result),'districts')
