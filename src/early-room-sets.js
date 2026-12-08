// Bespoke Chapters 1–4 keep their physical courses. These are deliberately
// placed landmarks/back-plane sets, not extra random platforms or new blockers.
const EARLY_ROOM_SETS={
 opening:{lighting:'dawn',props:[['telescope',380,1320,.5],['lantern',950,1090,.45],['inscription',1520,780,.65]]},
 sys6:{lighting:'steel',props:[['tools',620,455,.45],['mast',2110,240,.65]]},
 w1:{lighting:'moss',props:[['footbridge',480,485,.72],['fountain',2040,480,.66],['arbor',3040,465,.62]]},
 tree:{lighting:'moss',props:[['nest',290,1190,.45],['lantern',1260,920,.4],['birds',1100,340,.6]]},
 w31:{lighting:'rust',props:[['crates',370,460,.6],['drafting',1130,450,.7],['cabledrum',2130,450,.7]]},
 slack:{lighting:'rust',props:[['hoist',420,430,.7],['freight',1670,480,.8],['counterweight',2610,210,.7]]},
 msdos:{lighting:'tide',props:[['lifering',430,180,.55],['pump',1140,960,.75],['bollard',2090,980,.6]]},
 sewer:{lighting:'tide',props:[['pressuredoor',200,465,.7],['pump',1430,455,.85],['filters',2850,380,.9],['overflow',3910,455,.8]]},
 chase:{lighting:'steel',props:[['intake',660,455,.8],['waterwheel',2180,400,.8],['surgetank',4440,400,.9],['drain',6190,770,.9]]},
 return:{lighting:'steel',props:[['intake',660,455,.8],['waterwheel',2180,400,.8],['surgetank',4440,400,.9],['drain',6190,770,.9]]},
 ruins:{lighting:'moss',props:[['rescuetent',770,460,.6],['inscription',1460,410,.8],['brokenmirror',2460,410,.8],['monument',3340,410,.7]]},
 exit:{lighting:'dawn',props:[['brokenmirror',380,450,.85],['fountain',1040,465,.65],['arbor',1800,460,.75]]},
 plains:{lighting:'sun',props:[['inscription',720,475,.65],['oldtree',1810,480,.9],['signpost',2780,485,.7]]},
 skyHub:{lighting:'dawn',props:[['dish',630,470,.75],['telescope',1420,475,.6]]},
 w98:{lighting:'dawn',props:[['bollard',260,475,.7],['luggage',1150,470,.7],['departures',1790,470,.8]]},
 os9:{lighting:'paper',props:[['mapdesk',540,470,.85],['radio',1030,470,.6]]},
 wme:{lighting:'rust',props:[['generator',650,470,.85],['mast',1720,470,.9],['crates',2290,470,.6]]}
};
const STEALTH_ROOM_SETS=[
 {name:'INTAKE / PARCEL HALL',lighting:'paper',props:[['pigeonholes',640],['mailcart',1370],['departures',2110]]},
 {name:'POWER / MACHINE FLOOR',lighting:'rust',props:[['dynamo',550],['tank',1380],['gauge',2040]]},
 {name:'RECORDS / SURVEY OFFICE',lighting:'warm',props:[['drafting',640],['files',1370],['clock',2060]]},
 {name:'SECURITY / SIGNAL CONTROL',lighting:'ice',props:[['switchboard',550],['oscilloscope',1380],['dish',2070]]}
];
