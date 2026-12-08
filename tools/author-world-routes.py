"""Authored navigation networks. Coordinates, connections and objective locations are deliberate.
Regenerates assets/story/world-routes.json; no random or index-based route variants.
"""
import json
from pathlib import Path
D={}
def route(key,rooms,links,items,exit_room,theme):
 out=[]
 for text in rooms.split('|'):
  label,rest=text.split('/');shape,pos=rest.split('@');x,y=map(int,pos.split(','))
  out.append(dict(name=label,shape=shape,x=x,y=y))
 edges=[]
 for edge in links.split():
  a,b=map(int,edge.split('-'));edges.append([a,b])
 D[key]=dict(rooms=out,links=edges,items=items,exit=exit_room,theme=theme)
route('w2k','Intake Atrium/atrium@0,1|Flooded Index/pit@0,2|Reading Balcony/loft@1,0|Transfer Cage/shelves@1,2|Roof Registry/shaft@2,0','0-1 0-2 1-3 3-2 2-4',[1,3],4,'archive')
route('wxp','Projection Booth/loft@1,1|Shutter Hall/split@0,1|Splice Room/shelves@0,0|Lens Chamber/pit@1,0|Return Screen/gallery@2,1','0-1 1-2 2-3 3-0 0-4',[2,3],4,'projection')
route('cheetah','Tidal Dock/bridge@1,2|Inlet Cistern/pit@0,2|Overflow Loft/shaft@0,1|Frame Gallery/shelves@1,0|Counterweight/loft@2,1','0-1 1-2 2-3 3-4 4-0',[1,4],3,'water')
route('gentoo','Loading Bay/gallery@0,2|Cooling Trench/pit@1,2|Furnace Gantry/bridge@1,1|Scrap Overlook/loft@0,1|Forksmith Yard/atrium@2,0','0-1 1-2 2-3 3-0 2-4',[3],4,'foundry')
route('fedora','Lift Well/shaft@1,2|Survey Office/shelves@0,1|Broken Mast/bridge@1,0|Counterbalance/pit@2,1|Observation Deck/loft@2,0','0-1 0-3 1-2 3-4 2-4',[1,3],2,'survey')
route('srv2003','Dead Letter Hall/atrium@1,1|Sender Switch/loft@0,1|Recipient Vault/pit@0,2|Spool Walkway/bridge@2,0|Dispatch Roof/shaft@2,1','0-1 1-2 2-0 0-3 3-4 4-0',[3,2,1],4,'dispatch')
route('ubuntu4','Old Gate/garden@0,1|Walled Orchard/split@1,0|Canal Walk/bridge@1,2|Neighbor Courtyard/atrium@2,1|Shelter/garden@3,1','0-1 0-2 1-3 2-3 3-4',[1,2],4,'village')
route('tiger','Service Yard/atrium@1,1|Blind Recess/pit@0,1|Scanning Loft/loft@0,0|Map Terminal/shelves@2,0|Maintenance Drain/bridge@2,2','0-1 1-2 2-3 3-0 0-4 4-1',[2,4],3,'security')
route('wvista','Viaduct Foot/pit@0,2|Inspection Spiral/shaft@1,2|Broken Span/bridge@2,1|Signal Alcove/loft@0,0|Lamp Tower/shaft@1,0','0-1 1-2 2-4 4-3 3-0',[2,3],4,'viaduct')
route('leopard','Glass Vestibule/atrium@1,2|Accession Wing/shelves@0,1|Revision Wing/loft@2,1|Conservatory Crown/shaft@1,0|Unfinished Garden/garden@0,0','0-1 0-2 1-3 2-3 3-4 4-1',[1,2],0,'glass')
route('mint','Garden Gate/garden@1,1|First Stone/split@0,0|Quiet Basin/pit@1,2|Second Stone/loft@2,0|Unmarked Path/bridge@3,1','0-1 0-2 2-3 1-3 3-4',[1,3],4,'garden')
route('snowl','Airlock/gallery@2,2|Cooling Chamber/pit@1,2|Power Mezzanine/loft@0,1|Cold Reel/shelves@1,0|Defrost Shaft/shaft@2,0|Return Airlock/bridge@2,1','0-1 1-2 2-3 3-4 4-5 5-0 5-1',[2,3],5,'ice')
route('w7','Public Lobby/atrium@1,2|Shelter Line/shaft@0,2|Public Record/shelves@2,1|Aerial Gantry/bridge@1,0|Transmitter Roof/loft@0,0','0-1 0-2 1-3 2-3 3-4 4-1',[1,2,4],0,'broadcast')
route('w8','Split Concourse/split@1,1|North Tile/loft@1,0|South Tile/pit@1,2|Crossing Hall/bridge@0,1|Audit Door/gallery@2,0','0-1 0-2 1-3 2-3 3-4 4-1',[2,3],4,'tiles')
route('kali','Audit Landing/loft@2,1|Raw Packet/pit@1,2|Filter Cabinet/shelves@0,2|Comparison Desk/atrium@0,0|Publication Shaft/shaft@1,0','0-1 1-2 2-3 3-4 4-0 2-4',[2,1],3,'audit')
route('w10','Agreement Hall/gallery@0,1|Acceptance Loop/split@1,1|Manual Override/loft@2,0|Pump Chamber/pit@2,2|Release Walk/bridge@0,2','0-1 1-2 1-3 2-3 3-4 4-0',[2,4,3],0,'consent')
route('catalina','Flood Stair/shaft@0,2|Coastal Balcony/bridge@1,0|Evacuation Court/atrium@2,1|Dry Shelter/garden@3,0|Lower Towpath/pit@1,2','0-1 0-4 4-2 1-2 2-3',[1,4],3,'coast')
route('bigsur','Causeway West/bridge@0,1|Surge Cellar/pit@1,2|Pump Gallery/shelves@2,1|Relief Tower/shaft@1,0|East Counterweight/loft@3,0','0-1 1-2 2-3 3-0 2-4 4-3',[1,4],3,'water')
route('monterey','Settlement Table/atrium@1,1|Unsigning Room/shelves@0,0|Shredder Floor/pit@2,2|Archive Escape/shaft@2,0|Refusal Balcony/bridge@0,2','0-1 0-2 1-3 2-3 2-4 4-1',[1,4],3,'settlement')
route('w11','Generated Lobby/split@1,2|Raw Input/shelves@0,1|Reply Chamber/loft@2,1|Question Well/pit@1,1|Auditor Court/atrium@1,0|Boundary Door/bridge@3,0','0-1 0-2 1-3 2-3 3-4 4-5 2-5',[1,2],4,'rounded')
route('sequoia','Root Landing/garden@1,2|Western Sluice/pit@0,2|Root Canopy/shaft@0,0|Return Channel/bridge@2,2|Eastern Sluice/loft@2,0|Tower Foot/atrium@1,0','0-1 0-3 1-2 3-4 2-5 4-5 2-4',[1,4],5,'roots')
route('tahoe','Glass Foyer/atrium@0,2|Lower Reflection/pit@1,2|Spiral Service/shaft@2,1|Broken Looking Glass/split@1,0|Sentinel Balcony/loft@0,0|Backstage Bridge/bridge@2,0','0-1 1-2 2-3 3-4 4-0 3-5',[1,3],5,'glass')
route('wxph','Unlit Porch/garden@1,1|Wrong Stair/shaft@0,2|Reversed Hall/split@0,0|Unrecorded Room/shelves@2,0|Night Window/loft@2,2','0-1 0-2 1-4 4-3 3-2',[4,2],3,'horror')
route('arch','Garden Gate/garden@1,1|Water Channel/bridge@0,1|Photograph Alcove/loft@0,0|House Veranda/atrium@2,0|Evening Path/garden@2,1','0-1 1-2 2-3 3-4 4-0',[2,3],0,'home')
route('steam','Departure Lobby/gallery@0,1|Missed Platform/bridge@1,2|Concourse Roof/loft@1,0|Open Shelter/garden@2,1','0-1 0-2 1-3 2-3',[2,1],3,'rail')
route('chromeos','Window Exchange/atrium@1,1|First Voice/loft@0,0|Second Voice/pit@2,2|Last Reply/shelves@2,0|Goodbye Bridge/bridge@0,2','0-1 0-2 1-3 2-3 3-4 4-0',[3,1,2],4,'windows')
route('rhapsody','Custodian Desk/loft@1,0|First Index/shelves@0,1|Sealed Copy/pit@1,2|Second Index/shaft@2,1|Public Vault/atrium@3,0','0-1 1-2 2-3 3-0 3-4 1-4',[1,3],2,'vault')
route('server2025','Boundary Desk/split@2,1|Closure Trench/pit@1,2|Order Spool/shelves@0,1|Release Tower/shaft@1,0|Open Gate/bridge@2,0','0-1 1-2 2-3 3-4 4-0 0-2',[2,3],4,'boundary')
route('omni','Unclaimed Gate/garden@0,1|Unowned Record/shelves@1,0|Open Morning/bridge@2,1|Empty Throne/pit@1,2','0-1 0-3 1-2 3-2',[1,3],0,'morning')
route('custom','Unmapped Junction/atrium@1,1|Unverified Room/pit@0,1|Found Record/shelves@0,0|Provisional Loft/loft@2,0|Open Question/bridge@2,2','0-1 1-2 2-3 3-0 0-4 4-1',[2,4],3,'unknown')
route('annexLanding','Eastern Mooring/bridge@0,2|Admission Office/shelves@1,1|Baggage Well/pit@0,1|Annex Approach/atrium@2,0','0-2 2-1 1-3 3-0',[2,1],3,'landing')
route('foundryGate','Freight Lock/pit@1,2|Crank House/shaft@0,1|Overflow/bridge@2,1|Loading Crown/loft@1,0','0-1 0-2 1-3 2-3',[2,1],3,'foundry')
route('neighborGate','Service Gate/gallery@0,1|Old Orchard/garden@1,0|Lower Lane/pit@1,2|Shelter Porch/atrium@2,1','0-1 0-2 1-3 2-3',[1,2],3,'village')
route('glassGate','Conservatory Threshold/atrium@1,2|District Exchange/shelves@0,1|Vault Bus/loft@1,0|Return Circuit/pit@2,1','0-1 1-2 2-3 3-0 1-3',[1,3,2],0,'glass')
route('broadcastGate','Station Approach/bridge@1,1|Inspection Booth/loft@0,0|Silent Underpass/pit@0,2|Public Stairs/shaft@2,0','0-1 0-2 1-3 2-3',[1,2],3,'broadcast')
route('tideGate','Alarm Dock/bridge@2,2|Intake Well/pit@1,2|Pump Stair/shaft@0,1|Dry Crossing/garden@1,0|Coastal Landing/loft@2,0','0-1 1-2 2-3 3-4 4-0',[1,3],4,'coast')
route('boundaryGate','Signature Hall/gallery@1,1|Original Refusal/shelves@0,0|Standing Order/pit@2,2|Unsigned Door/split@2,0','0-1 0-2 1-3 2-3 1-2',[1,2],3,'boundary')
route('rootGate','Open District Gate/garden@1,2|Western Root/shaft@0,1|Return Power/bridge@2,1|Last Reservoir/pit@1,0','0-1 0-2 1-3 2-3',[1,2],3,'roots')
route('concertDoor','Service Entrance/gallery@1,2|Record Safe/shelves@0,1|Lighting Bridge/bridge@2,1|Piano Loft/loft@1,0|Curtain/atrium@0,0','0-1 0-2 1-3 2-3 3-4 4-1',[1,2],4,'concert')
# Hand-picked mechanism-controlled return doors; the other connections stay available.
for key,a,b,obj in [('leopard',4,1,0),('w7',4,1,1),('cheetah',4,0,0),('wxp',0,4,1),('gentoo',2,4,0),('kali',2,4,0),('w10',4,0,1),('snowl',5,1,0),('sequoia',2,4,1),('tahoe',3,5,1),('concertDoor',4,1,0)]:
 D[key]['unlock']={'edge':[a,b],'objective':obj}
Path('assets/story/world-routes.json').write_text(json.dumps(D,indent=2)+'\n')
print('Authored',len(D),'different networks;',sum(len(d['rooms']) for d in D.values()),'rooms.')
