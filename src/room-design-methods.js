  // A rear-plane miniature set, in local coordinates; never phantom collision.
  // All large objects end behind the pedestrian lane, above the usable floor.
  drawRoomProp(kind,x,y,size,colors){
    const c=this.ctx,[dark,,light,edge]=colors,type=ROOM_PROP_TYPES[kind];
    const material={desk:'#675d50',cabinet:'#626b67',tree:'#43614c',planter:'#6b6250',cloth:'#6b4d58',bed:'#797568',crate:'#75634c',seat:'#6e6354',furnace:'#6a635b',machinery:'#4c6670',tank:'#58727b',radio:'#71634e',projector:'#62726f',upright:'#443c3c',window:'#6b929b'};
    const body=material[type]||colors[1];
    if(!type)throw Error('Unpainted room prop: '+kind);
    c.save();c.translate(x,y);c.scale(size,size);c.lineJoin='round';c.lineCap='round';
    const box=(x,y,w,h,fill=body,stroke=edge)=>{c.fillStyle=fill;c.fillRect(x,y,w,h);if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.strokeRect(x,y,w,h);}};
    const line=(pts,color=edge,width=3)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();};
    const disk=(x,y,r,fill=body,stroke=edge)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}};
    const poly=(pts,fill=body,stroke=edge)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}};
    const text=(s,x,y,n=10)=>{c.fillStyle=light;c.font='600 '+n+'px sans-serif';c.textAlign='center';c.fillText(s,x,y);};
    const wheel=(x,y,r)=>{disk(x,y,r,dark);disk(x,y,r*.75,body);for(let i=0;i<8;i++){const a=i*TAU/8;line([[x,y],[x+Math.cos(a)*r*.78,y+Math.sin(a)*r*.78]],edge,3);}disk(x,y,5,light);};
    const paper=(x,y,w=36,h=40)=>{box(x,y,w,h,'#bcb79b',null);for(let j=8;j<h-4;j+=7)line([[x+5,y+j],[x+w-6,y+j]],'#5b6766',1);};
    const feet=()=>{line([[-70,-14],[-75,25]],edge,7);line([[70,-14],[75,25]],edge,7);};
    if(type==='desk'){
      const long=['longtable','negotiation','tribunal','comparison'].includes(kind),w=long?238:185;
      box(-w/2,-40,w,20);box(-w/2+8,-20,42,65,dark);box(w/2-50,-20,42,65,dark);line([[-w/2,-45],[w/2,-45]],light,4);
      for(let i=0;i<3;i++){box(-w/2+13,-14+i*18,31,15,body);line([[-w/2+24,-7+i*18],[-w/2+33,-7+i*18]],light,2);}
      paper(-36,-81,52,34);line([[26,-47],[31,-99],[54,-111]],light,3);poly([[40,-114],[70,-114],[81,-97],[30,-97]],edge);
      if(['reception','admissions','boundarydesk','custodian'].includes(kind)){box(-85,-110,53,56,dark);text(kind==='admissions'?'IN':kind==='custodian'?'INDEX':'INFO',-58,-79,11);}
      if(kind==='drafting'||kind==='mapdesk'){poly([[-70,-55],[58,-68],[77,-125],[-45,-112]],'#9eac9d');for(let i=0;i<4;i++)line([[-40,-70-i*9],[55,-85-i*8]],dark,1);}
      if(kind==='comparison'){paper(30,-93,55,43);line([[0,-49],[0,-106]],light,2);}
      if(kind==='lighttable'){box(-69,-58,139,12,'#c4d3b6');line([[-50,-56],[40,-56]],dark,2);}
      if(kind==='tribunal'){box(-125,43,250,19,dark);box(-100,-53,200,50);text('PUBLIC HEARING',0,-21,11);}
      if(kind==='override'){box(-50,-135,100,82,dark);disk(-25,-99,14,body);line([[-25,-99],[-18,-111]],light,2);box(12,-109,24,33,edge);}
      if(kind==='splice'){wheel(-58,-104,23);wheel(42,-104,23);line([[-58,-80],[42,-80]],light,2);}
      if(kind==='negotiation'){paper(40,-85);disk(0,-57,7,edge);}
      if(kind==='eraserdesk'){paper(30,-91);box(45,-71,21,9,light);}
    }else if(type==='cabinet'){
      const mail=kind==='pigeonholes',w=mail?210:150;box(-w/2,-164,w,205,dark);box(-w/2-6,-173,w+12,10,edge);
      const cols=mail?6:3,rows=mail?6:5;
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const xx=-w/2+6+i*(w-12)/cols,yy=-154+j*185/rows;box(xx,yy,(w-18)/cols-3,185/rows-5,body);if(mail){if((i+j)%3)paper(xx+3,yy+4,15,17);}else{box(xx+9,yy+6,20,6,'#b8b49e');line([[xx+12,yy+19],[xx+26,yy+19]],dark,2);}}
      if(kind==='registry'){text('REGISTRY',0,-191,15);}
      if(kind==='filters')for(let i=0;i<3;i++){box(-65+i*45,-145,32,165,edge);for(let j=-130;j<15;j+=10)line([[-61+i*45,j],[-38+i*45,j]],dark,2);}
    }else if(type==='frame'){
      if(kind==='charts'){box(-100,-158,200,175,'#869891');for(let i=0;i<6;i++)line([[-85,-132+i*24],[80,-132+i*24]],body,1);line([[-80,-14],[-50,-84],[-10,-54],[30,-124],[75,-74]],light,3);}
      else if(kind==='publicboard'){box(-115,-165,230,182,dark);for(let i=0;i<6;i++)paper(-97+(i%3)*67,-147+Math.floor(i/3)*75,52,62);text('PUBLIC RECORD',0,-184,15);}
      else{const frame=(xx,yy,w,h)=>{box(xx-7,yy-7,w+14,h+14,edge);box(xx,yy,w,h,dark);if(kind!=='blankframe'){poly([[xx,yy+h],[xx+w*.3,yy+h*.45],[xx+w*.6,yy+h*.75],[xx+w*.8,yy+h*.35],[xx+w,yy+h]],body,null);disk(xx+w*.7,yy+h*.28,14,light,null);}};
       frame(-75,-155,150,150);if(kind==='frames'){frame(-128,-75,61,79);frame(83,-132,62,98);}if(['familyphoto','portrait'].includes(kind)){for(let i=0;i<3;i++){disk(-42+i*40,-94,13,edge);box(-52+i*40,-78,23,44,edge,null);}}}
    }else if(type==='machinery'){
      const count=kind==='pumparray'?3:1;
      for(let n=0;n<count;n++){c.save();c.translate(count===3?(n-1)*95:0,0);const w=count===3?75:160;box(-w/2,-130,w,160,dark);box(-w/2-10,25,w+20,15,body);wheel(0,-65,count===3?26:52);box(-w/2+9,-123,w-18,17,body);for(let i=0;i<4;i++)disk(-w/2+12+i*(w-24)/3,-114,2,light);line([[-w/2,-40],[-w/2-28,-40],[-w/2-28,-185],[10,-185]],edge,12);disk(10,-185,17,dark);line([[10,-185],[17,-194]],light,2);c.restore();}
      if(['dynamo','turbine','generator'].includes(kind)){box(64,-110,55,111,body);for(let y=-100;y<0;y+=12)line([[70,y],[112,y]],dark,4);}
      if(['cooling','chiller','heater'].includes(kind)){box(-91,-182,182,47,body);for(let i=0;i<10;i++)line([[-80+i*17,-174],[-80+i*17,-142]],light,3);}
      if(kind==='returncircuit'||kind==='vaultbus'){line([[-70,-180],[-70,-245],[74,-245],[74,-180]],light,6);for(let i=0;i<5;i++)disk(-50+i*25,-241,5,edge);}
    }else if(type==='tank'){
      c.fillStyle=body;c.beginPath();c.ellipse(0,-145,80,25,0,0,TAU);c.fill();box(-80,-145,160,160);c.beginPath();c.ellipse(0,15,80,25,0,0,TAU);c.fillStyle=body;c.fill();c.strokeStyle=edge;c.stroke();line([[-80,-145],[-80,15]],edge,3);line([[80,-145],[80,15]],edge,3);
      for(let y=-120;y<15;y+=45)line([[-75,y],[75,y]],dark,4);box(-16,-125,32,122,dark);box(-10,-50,20,42,'#73a8ac',null);line([[80,-70],[117,-70],[117,-180]],edge,13);feet();
      if(kind==='reservoir')line([[-125,-175],[-125,-215],[120,-215],[120,-175]],light,5);
    }else if(type==='gate'){
      const open=['opengate','districtgate','unsigned'].includes(kind),sluice=['sluice','floodgate','lockgate'].includes(kind);
      box(-104,-187,25,230,dark);box(79,-187,25,230,dark);box(-115,-204,230,25,body);disk(-91,-195,5,light);disk(91,-195,5,light);
      if(sluice){box(-77,-168,154,208,body);for(let y=-151;y<30;y+=29)box(-74,y,148,8,dark);line([[-92,-216],[-92,-246],[92,-246],[92,-216]],edge,4);wheel(0,-245,24);}
      else{for(const side of [-1,1]){c.save();c.translate(side*78,-170);c.scale(open?.45:1,1);box(side<0?0:-78,0,78,209,dark);for(let i=0;i<4;i++)line([[side<0?8+i*19:-69+i*19,6],[side<0?8+i*19:-69+i*19,203]],edge,3);c.restore();}}
      if(kind==='auditgate'||kind==='barrier'){box(-56,-230,112,23,edge);text('CONTROL',0,-213,12);}
    }else if(type==='bridge'){
      const broken=kind==='brokenbridge';
      for(const xx of [-100,100]){box(xx-10,-30,20,86,dark);line([[xx-21,50],[xx+21,50]],edge,5);}
      for(let xx=-126;xx<125;xx+=18){if(broken&&xx>-15&&xx<65)continue;box(xx,-27,17,10,body);line([[xx,-27],[xx,-102]],edge,3);}
      line([[-126,-98],[-25,-98]],light,4);if(!broken)line([[-25,-98],[126,-98]],light,4);else line([[66,-98],[126,-98]],light,4);
      line([[-126,-13],[-75,28],[75,28],[126,-13]],edge,8);
      if(kind==='aqueduct'){for(let i=-1;i<=1;i++){c.strokeStyle=edge;c.lineWidth=12;c.beginPath();c.arc(i*77,50,32,Math.PI,0);c.stroke();}}
      if(kind==='canal'||kind==='towpath'){for(let i=0;i<4;i++)line([[-130+i*11,71+i*15],[130-i*11,71+i*15]],'#82b8bb',2);}
    }else if(type==='stairs'||type==='floodstair'){
      const spiral=kind==='spiral';
      if(spiral){box(-8,-228,16,280,dark);for(let i=0;i<12;i++){const xx=Math.sin(i*.65)*73;box(Math.min(0,xx),32-i*20,Math.abs(xx)+12,8,body);line([[xx,30-i*20],[xx,-26-i*20]],edge,2);}disk(0,-234,13,light);}
      else{for(let i=0;i<8;i++){const xx=-98+i*25;box(xx,20-i*24,25,24,body);line([[xx,20-i*24],[xx+25,20-i*24]],light,3);}line([[-105,-52],[102,-246]],edge,4);for(let i=0;i<8;i++)line([[-97+i*25,12-i*24],[-97+i*25,-57-i*24]],edge,2);if(kind==='wrongstair')box(70,-249,58,210,dark);}
    }else if(type==='tree'){
      const roots=['rootarch','westernroot','towerbase'].includes(kind);
      if(roots){line([[-135,40],[-72,12],[-25,-60],[0,-195],[32,-256]],body,44);line([[0,-92],[72,10],[140,28]],body,27);line([[-13,-90],[-70,-170],[-95,-236]],edge,15);line([[-130,39],[-60,7],[-18,-60],[3,-175]],edge,3);}
      else{poly([[-25,45],[-14,-168],[-57,-215],[-43,-223],[8,-185],[52,-238],[63,-229],[25,-162],[36,45]],'#71624a');for(const [xx,yy,rr] of [[-66,-208,47],[8,-242,68],[65,-210,53],[-4,-184,58]]){disk(xx,yy,rr,body,null);line([[xx-rr*.5,yy],[xx,yy-rr*.4],[xx+rr*.5,yy]],edge,2);}if(kind==='fruitTree'||kind==='oldtree')for(const [xx,yy] of [[-65,-208],[30,-253],[65,-206],[-10,-186]])disk(xx,yy,7,'#c79d70',null);}
      if(kind==='canopy'){box(-120,-118,240,17,edge);line([[-102,-107],[-72,-63]],body,8);line([[100,-107],[70,-63]],body,8);}
    }else if(type==='shelves'){
      const safe=['safe','recordsafe','sealedreel','publicvault'].includes(kind);box(-100,-200,200,240,dark);box(-108,-207,216,12,body);
      if(safe){box(-83,-182,166,203,body);disk(40,-77,34,dark);wheel(40,-77,26);box(-73,-161,72,52,dark);for(let i=0;i<4;i++)box(-65+i*16,-150,10,30,edge);if(kind==='sealedreel'){line([[-80,-180],[80,21]],light,6);disk(0,-76,16,'#a96f67');}}
      else for(let j=0;j<3;j++){box(-91,-125+j*72,182,8,edge);for(let i=0;i<7;i++){if(kind==='books'){box(-85+i*25,-187+j*72,17,59,i%2?body:edge);line([[-81+i*25,-175+j*72],[-73+i*25,-175+j*72]],light,2);}else{wheel(-70+i*24,-151+j*72,19);}}}
    }else if(type==='window'){
      const w=kind==='conservatory'?250:185;box(-w/2-8,-222,w+16,248,edge);box(-w/2,-214,w,231,dark);poly([[-w/2+4,-96],[-w/2+70,-150],[w/2-4,-84],[w/2-4,13],[-w/2+4,13]],body,null);
      for(let i=1;i<4;i++)line([[-w/2+i*w/4,-211],[-w/2+i*w/4,16]],edge,5);line([[-w/2,-125],[w/2,-125]],edge,5);disk(w*.25,-181,18,light,null);box(-w/2-20,20,w+40,12,body);
      if(kind==='nightwindow'){poly([[-113,-228],[-72,-222],[-78,-10],[-114,23]],body);poly([[113,-228],[72,-222],[78,-10],[114,23]],body);}
    }else if(type==='reel'){
      const n=kind==='spools'?3:1;for(let i=0;i<n;i++){const xx=n===3?(i-1)*70:0,yy=n===3?(i%2)*30-20:-55;wheel(xx,yy,n===3?48:82);disk(xx,yy,11,light);}
      if(kind==='orderspool'||kind==='paperroll'){poly([[-47,8],[58,8],[83,65],[-23,65]],'#bcb79b');for(let i=0;i<5;i++)line([[-30+i*5,20+i*8],[56+i*4,20+i*8]],dark,2);}
    }else if(type==='crane'){
      line([[-105,43],[-105,-244],[113,-244]],edge,13);line([[-105,-165],[14,-244]],body,10);line([[62,-241],[62,-67]],light,3);line([[72,-241],[72,-76]],light,2);c.strokeStyle=edge;c.lineWidth=6;c.beginPath();c.arc(65,-63,12,0,Math.PI);c.stroke();box(-130,32,64,18,dark);wheel(-104,-147,20);
      if(kind==='freight'){box(0,-39,125,69,body);for(let i=0;i<4;i++)line([[10+i*30,-36],[10+i*30,26]],dark,3);wheel(15,38,13);wheel(108,38,13);}
      if(kind==='flysystem')for(let i=0;i<4;i++)line([[-70+i*40,-232],[-70+i*40,20]],light,2);
    }else if(type==='seat'){
      const throne=kind==='emptythrone',w=kind==='stool'?60:throne?100:180;
      box(-w/2,-28,w,17,body);if(kind!=='stool'){box(-w/2,-102,w,66,body);for(let i=0;i<5;i++)line([[-w/2+10,-92+i*12],[w/2-10,-92+i*12]],edge,2);}line([[-w/2+14,-12],[-w/2+10,35]],edge,7);line([[w/2-14,-12],[w/2-10,35]],edge,7);
      if(throne){box(-50,-184,100,90,dark);poly([[-61,-180],[-61,-213],[-30,-199],[0,-228],[30,-199],[61,-213],[61,-180]],edge);}
      if(kind==='rocker'){c.strokeStyle=edge;c.lineWidth=5;c.beginPath();c.ellipse(0,19,96,27,0,0,Math.PI);c.stroke();}
    }else if(type==='bed'){
      const n=kind==='bunks'?2:1;for(let i=0;i<n;i++){const yy=-i*92;box(-105,yy-36,210,29,body);box(-90,yy-49,48,15,'#b3baa7');box(-36,yy-49,131,34,edge);line([[-108,yy-65],[-108,yy+22]],light,4);line([[108,yy-46],[108,yy+22]],light,4);}if(n===2)for(let y=-110;y<25;y+=25)line([[72,y],[104,y]],light,3);
    }else if(type==='screen'){
      if(kind==='screen'){box(-130,-205,260,186,edge);box(-120,-195,240,166,'#b9beab');poly([[-110,-30],[-60,-143],[1,-62],[67,-132],[110,-30]],body,null);line([[-128,-220],[128,-220]],dark,6);}
      else{box(-97,-173,194,137,edge);box(-86,-161,172,111,dark);box(-14,-35,28,61,body);box(-65,20,130,12,body);for(let i=0;i<5;i++)line([[-70,-140+i*17],[40-i*12,-140+i*17]],light,2);if(kind==='oscilloscope'){c.beginPath();for(let xx=-76;xx<76;xx+=3){const yy=-105+Math.sin(xx*.08)*28;xx===-76?c.moveTo(xx,yy):c.lineTo(xx,yy);}c.strokeStyle='#add4a3';c.lineWidth=3;c.stroke();}if(kind==='annexmodel'){poly([[-64,-61],[-64,-118],[0,-146],[64,-118],[64,-61]],edge);}}
    }else if(type==='radio'){
      const board=['switchboard','exchange','inspection'].includes(kind);box(-95,board?-180:-125,190,167,body);box(-83,board?-168:-113,166,board?192:141,dark);
      if(board){for(let j=0;j<5;j++)for(let i=0;i<7;i++)disk(-65+i*22,-146+j*31,4,edge);for(let i=0;i<4;i++)line([[-65+i*35,-113],[-55+i*35,-48],[-30+i*35,-20]],light,2);}
      else if(kind==='telephone'){box(-70,-66,140,66,body);wheel(0,-38,26);line([[-72,-97],[-72,-118],[72,-118],[72,-97]],light,11);line([[71,-97],[100,-75],[100,25],[75,25]],edge,3);}
      else{disk(-42,-42,36,body);for(let i=-60;i<=-24;i+=9)line([[i,-65],[i,-15]],dark,2);box(5,-92,62,35,body);for(let i=0;i<4;i++)disk(16+i*16,-12,5,edge);if(kind==='taperecorder'){wheel(-44,-70,28);wheel(42,-70,28);}}
    }else if(type==='light'||type==='lighting'){
      const big=kind==='searchlight'||kind==='lighting';line([[0,40],[0,-147]],edge,9);box(-40,34,80,13,dark);
      if(big){poly([[-35,-190],[57,-200],[74,-141],[-35,-139]],body);disk(60,-170,29,light);line([[-30,-139],[0,-113],[33,-142]],edge,5);}
      else{line([[0,-146],[0,-206],[43,-206]],edge,5);box(19,-203,48,53,light);box(25,-197,36,39,dark);poly([[15,-206],[42,-231],[73,-206]],body);}
    }else if(type==='post'){
      if(kind==='alarmbell'){line([[-65,35],[-65,-205],[65,-205],[65,35]],edge,8);poly([[-39,-172],[-51,-96],[51,-96],[39,-172]],light);disk(0,-84,9,body);line([[0,-83],[15,25]],edge,2);}
      else{box(-7,-182,14,225,dark);const n=kind==='signpost'?2:3;for(let i=0;i<n;i++){const yy=-170+i*47;box(-109,yy,218,35,body);line([[-99,yy+11],[58-i*12,yy+11]],light,2);poly([[77,yy+8],[94,yy+17],[77,yy+26]],light,null);}if(kind==='departures')text('DEPARTURES',0,-193,13);}
    }else if(type==='crate'){
      const bags=['bags','mailbag','luggage','baskets'].includes(kind);for(let i=0;i<3;i++){const xx=-72+i*62,yy=(i%2)*-48;box(xx,yy-65,58,86,body);if(bags){line([[xx+17,yy-65],[xx+17,yy-77],[xx+40,yy-77],[xx+40,yy-65]],edge,3);line([[xx+13,yy-60],[xx+13,yy+16]],light,3);}else{line([[xx+5,yy-59],[xx+53,yy+14]],edge,4);line([[xx+53,yy-59],[xx+5,yy+14]],edge,4);}}
      if(kind==='mailcart'){line([[-110,-30],[-110,33],[105,33]],edge,5);wheel(-69,43,17);wheel(67,43,17);}
    }else if(type==='planter'){
      if(kind==='arbor'||kind==='trellis'){line([[-100,40],[-100,-186],[100,-186],[100,40]],edge,7);for(let i=0;i<6;i++)line([[-96,-170+i*32],[96,-170+i*32]],body,3);for(let i=0;i<7;i++)disk(-91+i*30,-185+Math.sin(i)*18,20,body,null);}
      else{poly([[-62,-31],[62,-31],[45,38],[-45,38]],body);line([[-67,-36],[67,-36]],edge,9);for(let i=0;i<7;i++){const xx=-47+i*15,yy=-91-Math.sin(i)*21;line([[xx,-34],[xx-5,yy]],edge,3);poly([[xx,-48],[xx-25,-75],[xx-9,-73]],body,null);if(kind==='flowers')disk(xx-5,yy,8,light);else poly([[xx-6,yy],[xx-20,yy-20],[xx+3,yy-11],[xx+12,yy-31],[xx+15,yy-8]],edge,null);}}
    }else if(type==='furnace'){
      if(kind==='hearth'){c.scale(.85,.75);}
      box(-115,-186,230,230,body);box(-125,-192,250,20,edge);box(-87,-140,174,155,dark);poly([[-68,0],[-70,-41],[-39,-26],[-22,-90],[13,-50],[43,-94],[68,-33],[65,0]],'#d59e69',null);for(let i=0;i<7;i++)line([[-80+i*27,-135],[-80+i*27,16]],edge,5);box(-43,-268,86,72,dark);line([[-30,-257],[-30,-201]],edge,4);if(kind==='forge'){box(-137,32,274,29,edge);}
    }else if(type==='wheel'){
      if(kind==='counterweight'){line([[-86,-218],[-86,31],[86,31],[86,-218]],edge,7);wheel(0,-209,45);line([[-34,-204],[-34,-55]],light,3);line([[35,-204],[35,-122]],light,3);for(let i=0;i<3;i++)box(-65,-53+i*24,62,22,body);for(let i=0;i<4;i++)box(7,-120+i*24,62,22,body);}
      else{wheel(0,-71,103);line([[-74,40],[0,-71],[74,40]],edge,8);if(kind==='crank')line([[0,-71],[56,-107],[75,-107]],light,7);}
    }else if(type==='pipes'){
      if(kind==='drain'||kind==='grate'||kind==='underpass'){box(-120,-131,240,177,dark);c.strokeStyle=edge;c.lineWidth=13;c.beginPath();c.arc(0,-77,105,Math.PI,0);c.stroke();for(let i=0;i<8;i++)line([[-98+i*28,-77],[-98+i*28,41]],edge,6);}
      else{line([[-112,40],[-112,-122],[5,-122],[5,-211],[111,-211]],edge,18);line([[-109,40],[-109,-122],[8,-122],[8,-209],[111,-209]],body,10);for(const [xx,yy] of [[-111,-55],[-56,-123],[5,-176],[61,-210]])box(xx-11,yy-6,22,12,dark);wheel(-35,-122,21);}
    }else if(type==='mast'){
      line([[-87,43],[0,-261],[87,43]],edge,6);for(let i=0;i<5;i++){const yy=25-i*50,ww=75-i*13;line([[-ww,yy],[ww-14,yy-50]],body,4);line([[-ww,yy],[ww,yy]],edge,3);}line([[0,-260],[0,-302]],light,4);for(let i=0;i<3;i++)line([[-65+i*15,-182-i*33],[65-i*15,-182-i*33]],light,4);
    }else if(type==='cloth'){
      if(kind==='rescuetent'){poly([[-143,40],[-79,-157],[77,-157],[143,40]],body);poly([[-79,-157],[0,-210],[77,-157]],edge);poly([[-55,40],[0,-120],[55,40]],dark);box(-8,-173,16,47,light);box(-23,-158,46,16,light);}
      else if(['coats','suits','washing'].includes(kind)){line([[-120,-178],[120,-178]],edge,4);for(let i=0;i<4;i++){const xx=-96+i*60;line([[xx,-176],[xx,-155]],light,2);poly([[xx-23,-150],[xx-32,-112],[xx-15,-107],[xx-15,-57],[xx+17,-57],[xx+17,-107],[xx+32,-112],[xx+23,-150],[xx+7,-144],[xx-7,-144]],i%2?body:edge);}}
      else{box(-133,-221,266,14,edge);for(const side of [-1,1]){poly([[side*131,-204],[side*24,-204],[side*88,-34],[side*120,35],[side*139,35]],body);for(let i=0;i<4;i++)line([[side*(42+i*25),-195],[side*(100+i*10),25]],edge,2);}if(kind==='stagedoor'){box(-62,-175,124,214,dark);text('STAGE',0,-127,17);}if(kind==='veranda'||kind==='porch'){box(-150,35,300,20,edge);line([[-140,35],[-140,-210],[140,-210],[140,35]],edge,8);}}
    }else if(type==='stone'){
      if(['inscription','monument','sentinelstand'].includes(kind)){box(-77,10,154,31,dark);box(-60,-13,120,24,body);poly([[-52,-17],[-52,-158],[-33,-180],[33,-180],[52,-158],[52,-17]],body);for(let i=0;i<5;i++)line([[-29,-127+i*19],[29,-127+i*19]],light,2);}
      else{for(const side of [-1,1])box(side*91-22,-201,44,244,body);c.strokeStyle=edge;c.lineWidth=26;c.beginPath();c.arc(0,-143,90,Math.PI,0);c.stroke();for(let i=0;i<5;i++)line([[-115,-171+i*45],[-69,-171+i*45]],dark,2);}
    }else if(type==='projector'){
      box(-78,-81,123,71,body);wheel(-52,-130,43);wheel(35,-137,48);poly([[45,-72],[97,-91],[97,-28],[45,-43]],edge);line([[-30,-10],[-65,50]],edge,6);line([[0,-10],[42,50]],edge,6);disk(-60,-52,8,light);if(!this.lowSpec()){c.globalAlpha=.08;poly([[101,-86],[270,-160],[270,10],[101,-31]],light,null);c.globalAlpha=1;}
    }else if(type==='lens'||type==='mirror'||type==='brokenmirror'||type==='reflection'||type==='prism'||type==='orrery'){
      if(type==='prism'){poly([[-94,18],[8,-190],[105,18]],'#698d9b');poly([[8,-190],[14,-4],[105,18]],'#8aa6a6');line([[-123,-96],[0,-96],[118,-151]],light,3);}
      else{const broken=type==='brokenmirror';disk(0,-86,96,edge);disk(0,-86,85,dark);if(type==='orrery'){c.strokeStyle=light;c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,-86,77,26,i*Math.PI/3,0,TAU);c.stroke();}disk(0,-86,15,light);disk(53,-124,9,edge);}else{poly([[-60,-31],[-60,-128],[58,-145],[59,-52]],body,null);line([[-52,-135],[38,-48]],light,3);line([[-30,-153],[58,-66]],edge,2);if(broken)line([[0,-166],[-29,-96],[20,-65],[-13,-5]],dark,6);}line([[-61,-7],[-77,45]],edge,6);line([[61,-7],[77,45]],edge,6);}
    }else if(type==='telescope'){
      line([[0,-57],[-70,48]],edge,6);line([[0,-57],[70,48]],edge,6);line([[0,-57],[3,48]],edge,5);c.save();c.translate(0,-86);c.rotate(-.35);box(-84,-24,183,48,body);box(77,-33,28,66,dark);disk(92,0,21,light);box(-96,-13,15,27,edge);c.restore();line([[0,-57],[0,-82]],light,7);
    }else if(type==='fountain'){
      c.strokeStyle=edge;c.lineWidth=13;c.beginPath();c.ellipse(0,18,122,37,0,0,TAU);c.stroke();box(-18,-101,36,111,body);c.fillStyle=edge;c.beginPath();c.ellipse(0,-100,62,17,0,0,TAU);c.fill();line([[0,-115],[0,-158]],light,5);for(let i=-2;i<=2;i++){c.strokeStyle='#91bfc0';c.lineWidth=2;c.beginPath();c.moveTo(0,-153);c.quadraticCurveTo(i*55,-212,i*49,7);c.stroke();}
    }else if(type==='train'){
      box(-160,-160,320,181,body);box(-167,14,334,19,dark);for(let i=0;i<5;i++){box(-143+i*62,-145,49,64,dark);line([[-139+i*62,-140],[-104+i*62,-140]],light,2);}box(-17,-70,44,88,dark);wheel(-102,42,27);wheel(100,42,27);line([[-180,66],[180,66]],edge,5);
    }else if(type==='airship'){
      c.fillStyle=body;c.beginPath();c.ellipse(0,-113,167,67,0,0,TAU);c.fill();c.strokeStyle=edge;c.lineWidth=3;c.stroke();for(let i=-2;i<=2;i++){c.beginPath();c.ellipse(0,-113,Math.max(20,150-Math.abs(i)*45),67,0,0,TAU);c.stroke();}poly([[-70,-52],[73,-52],[48,-17],[-45,-17]],dark);for(let i=0;i<4;i++)box(-46+i*26,-46,15,12,light);line([[-50,-52],[-90,-86]],edge,3);line([[50,-52],[90,-86]],edge,3);
    }else if(type==='upright'){
      box(-103,-150,206,184,dark);box(-111,-162,222,14,edge);box(-103,-62,206,24,'#d2cfb8');for(let i=0;i<20;i++)line([[-96+i*10,-60],[-96+i*10,-39]],dark,1);for(let i=0;i<14;i++)if(i%7!==2&&i%7!==6)box(-91+i*14,-60,8,12,dark);box(-35,-125,70,40,body);paper(-24,-119,48,30);
    }else if(type==='gramophone'){
      box(-58,-32,116,62,body);c.fillStyle=dark;c.beginPath();c.ellipse(0,-39,48,13,0,0,TAU);c.fill();line([[20,-40],[37,-98],[1,-130]],edge,6);poly([[3,-126],[-86,-189],[-121,-98],[-12,-113]],body);c.fillStyle=dark;c.beginPath();c.ellipse(-101,-144,25,51,.38,0,TAU);c.fill();
    }else if(type==='typewriter'){
      poly([[-90,9],[-72,-57],[73,-57],[92,9]],body);box(-57,-99,114,49,dark);paper(-42,-142,84,74);for(let j=0;j<4;j++)for(let i=0;i<11;i++)disk(-70+i*14,-38+j*11,3,light);box(-61,13,122,9,dark);
    }else if(type==='bicycle'||type==='wheelbarrow'){
      wheel(-77,6,43);wheel(78,6,43);if(type==='bicycle'){line([[-77,6],[-29,-65],[26,6],[-77,6]],edge,5);line([[-29,-65],[58,-65],[26,6]],edge,5);line([[58,-65],[78,6]],edge,5);line([[58,-65],[55,-91],[88,-91]],light,4);line([[-29,-65],[-30,-90],[-48,-90],[-7,-90]],light,5);}else{poly([[-62,-65],[56,-65],[31,-7],[-39,-7]],body);line([[-61,-61],[-119,-97]],edge,6);}
    }else if(type==='anvil'){
      poly([[-109,-99],[87,-99],[124,-81],[62,-64],[30,-62],[30,-15],[-35,-15],[-35,-60],[-86,-60]],edge);box(-61,-13,122,54,body);for(let i=0;i<4;i++)line([[-55+i*33,-8],[-55+i*33,35]],dark,2);
    }else if(type==='shredder'||type==='press'){
      box(-112,-160,224,194,body);box(-124,-174,248,19,edge);wheel(-51,-110,39);wheel(51,-110,39);box(-79,-58,158,79,dark);for(let i=0;i<10;i++)line([[-70+i*15,-51],[-70+i*15,15]],edge,3);paper(-57,-236,114,70);if(type==='press'){line([[-108,-237],[-108,-173]],edge,8);line([[108,-237],[108,-173]],edge,8);box(-120,-256,240,17,body);}else for(let i=0;i<7;i++)poly([[-62+i*19,13],[-53+i*19,13],[-29+i*16,62],[-37+i*16,62]],'#bcb79b',null);
    }else if(type==='tilewall'){
      for(let j=0;j<5;j++)for(let i=0;i<7;i++)box(-125+i*36,-192+j*43,34,41,(i+j)%3===0?edge:body,dark);text('NORTH',0,-75,24);
    }else if(type==='turnstiles'){
      for(let i=-1;i<=1;i++){box(i*80-23,-115,46,147,body);disk(i*80,-68,12,light);for(let j=0;j<3;j++){const a=j*TAU/3;line([[i*80,-57],[i*80+Math.cos(a)*45,-57+Math.sin(a)*35]],edge,5);}}
    }else if(type==='gauge'||type==='clock'||type==='reverseclock'){
      disk(0,-72,80,body);disk(0,-72,68,dark);for(let i=0;i<12;i++){const a=i*TAU/12;line([[Math.cos(a)*57,-72+Math.sin(a)*57],[Math.cos(a)*62,-72+Math.sin(a)*62]],light,3);}line([[0,-72],[type==='reverseclock'?-40:34,-103]],light,4);line([[0,-72],[-10,-123]],edge,3);disk(0,-72,5,light);
    }else if(type==='decontam'){
      line([[-98,35],[-98,-221],[98,-221],[98,35]],edge,12);box(-70,-211,140,25,body);for(let i=0;i<7;i++)for(let j=0;j<5;j++)line([[-57+i*19,-160+j*33],[-60+i*19,-147+j*33]],light,2);box(-115,35,230,12,dark);
    }else if(type==='lifering'){
      disk(0,-70,77,light);disk(0,-70,48,dark);for(let i=0;i<4;i++){c.save();c.translate(0,-70);c.rotate(i*Math.PI/2);box(-14,-75,28,27,body,null);c.restore();}
    }else if(type==='shutters'){
      box(-113,-215,226,249,dark);for(let i=0;i<7;i++){box(-104,-205+i*33,208,19,body);line([[-103,-184+i*33],[103,-184+i*33]],light,2);}
    }else if(type==='bollard'){
      box(-65,20,130,18,dark);box(-29,-53,58,76,body);box(-66,-64,132,22,edge);for(let i=0;i<5;i++)line([[-35,-39+i*9],[34,-39+i*9]],light,3);
    }else if(type==='lift'){
      line([[-115,43],[-115,-245]],edge,8);line([[115,43],[115,-245]],edge,8);box(-106,-153,212,158,dark);box(-117,0,234,20,edge);for(let i=0;i<7;i++)line([[-97+i*32,-148],[-97+i*32,0]],body,3);line([[0,-153],[0,-264]],light,4);wheel(0,-239,25);text('FREIGHT',0,-76,17);
    }else if(type==='pressuredoor'){
      box(-105,-215,210,253,dark);box(-91,-204,182,230,body);box(-59,-170,118,97,dark);wheel(0,-25,35);for(const xx of [-92,92])for(let yy=-189;yy<20;yy+=38)disk(xx,yy,4,light);text('AIRLOCK',0,-134,16);
    }else if(type==='dish'){
      line([[-53,41],[0,-86],[53,41]],edge,8);c.save();c.translate(0,-115);c.rotate(-.4);c.beginPath();c.arc(0,0,105,0,Math.PI);c.closePath();c.fillStyle=body;c.fill();c.strokeStyle=edge;c.lineWidth=3;c.stroke();for(let i=0;i<5;i++)line([[-83+i*42,0],[0,88]],edge,2);line([[-80,0],[0,-75],[80,0]],light,3);disk(0,-75,7,light);c.restore();
    }else if(type==='camera'){
      line([[-90,40],[-90,-130],[0,-130]],edge,7);poly([[-55,-161],[72,-161],[91,-127],[55,-100],[-55,-110]],body);box(66,-155,26,41,dark);disk(81,-135,10,light);line([[-25,-111],[-25,-93]],edge,5);
    }else if(type==='evacboat'){
      poly([[-146,-40],[144,-40],[102,30],[-92,30]],body);line([[-138,-45],[139,-45]],light,6);for(let i=0;i<4;i++)box(-91+i*53,-38,37,17,edge);line([[-60,-39],[-60,-151],[91,-151],[91,-39]],edge,6);poly([[-75,-155],[12,-194],[104,-155]],body);box(-34,-147,99,56,dark);disk(12,-117,21,light);disk(12,-117,12,dark);
    }else if(type==='small'){
      if(kind==='birds'){for(let i=0;i<5;i++)line([[-90+i*43,-90-i%2*38],[-80+i*43,-98-i%2*38],[-70+i*43,-90-i%2*38]],edge,3);}
      else if(kind==='chain'||kind==='cable'){for(let i=0;i<12;i++){c.beginPath();c.ellipse(Math.sin(i*.35)*9,-220+i*21,6,13,0,0,TAU);c.strokeStyle=edge;c.lineWidth=3;c.stroke();}}
      else if(kind==='ladder'||kind==='rail'){line([[-39,40],[-39,-200]],edge,6);line([[39,40],[39,-200]],edge,6);for(let y=-184;y<40;y+=28)line([[-38,y],[38,y]],edge,4);}
      else if(kind==='fan'||kind==='vents'){box(-84,-168,168,195,dark);wheel(0,-77,68);for(let i=-60;i<70;i+=17)line([[-72,i-72],[72,i-72]],body,3);}
      else if(kind==='beam'){line([[-108,35],[-108,-192],[108,-192],[108,35]],edge,12);line([[-106,-117],[-24,-190]],body,8);}
      else if(kind==='shards'||kind==='icicles'){for(let i=0;i<7;i++)poly([[-105+i*31,-160],[ -83+i*31,-160],[-94+i*31,-50+(i%3)*23]],edge);}
      else if(kind==='kettle'){box(-49,-62,98,70,body);c.strokeStyle=edge;c.lineWidth=8;c.beginPath();c.arc(0,-70,39,Math.PI,0);c.stroke();poly([[-48,-42],[-92,-70],[-82,-41],[-42,-12]],edge);box(-30,-75,60,9,edge);}
      else if(kind==='musicstand'){line([[0,38],[0,-120]],edge,5);line([[-50,38],[0,14],[50,38]],edge,5);box(-64,-187,128,79,body);paper(-51,-178,102,59);}
      else if(kind==='footlights'){for(let i=0;i<6;i++){box(-108+i*40,-28,29,55,dark);disk(-94+i*40,-18,11,light);}}
      else if(kind==='shield'){poly([[0,-185],[-66,-156],[-55,-66],[0,-17],[55,-66],[66,-156]],body);line([[0,-164],[0,-42]],light,5);line([[-42,-124],[42,-124]],light,5);}
      else if(kind==='thermometer'){box(-15,-198,30,197,edge);box(-4,-181,8,158,dark);disk(0,-12,26,body);box(-4,-83,8,65,light);}
      else{box(-90,-131,180,169,dark);for(let i=0;i<5;i++){line([[-70+i*35,-101],[-70+i*35,-24]],edge,5);disk(-70+i*35,-106,10,body);}line([[-91,15],[91,15]],light,3);}
    }
    c.restore();
  }
  drawDesignedRoom(a,r){
    if(!r.design)return false;
    const key=a.key+':'+r.id+':'+Number(this.lowSpec());
    if(!this.roomArtCache)this.roomArtCache=new Map();
    let image=this.roomArtCache.get(key);
    if(!image){
      image=document.createElement('canvas');image.width=r.w;image.height=r.h;
      const old=this.ctx,ctx=image.getContext('2d');if(!ctx)return this.paintDesignedRoom(a,r);
      try{this.ctx=ctx;ctx.save();ctx.translate(-r.x,-r.y);this.paintDesignedRoom(a,r);ctx.restore();}finally{this.ctx=old;}
      this.roomArtCache.set(key,image);
      // A district can be large. Never allocate a world-sized texture or retain
      // all 190 canvases on a phone: at most two room-sized backing images.
      while(this.roomArtCache.size>2)this.roomArtCache.delete(this.roomArtCache.keys().next().value);
    }else{this.roomArtCache.delete(key);this.roomArtCache.set(key,image);}
    this.ctx.drawImage(image,r.x,r.y);return true;
  }
  paintDesignedRoom(a,r){
    const d=r.design;if(!d)return false;
    const c=this.ctx,p=ROOM_LIGHT[d.lighting],arch=d.architecture,top=r.y,bottom=r.floor;
    c.save();c.beginPath();c.rect(r.x,top,r.w,r.h);c.clip();
    const g=c.createLinearGradient(0,top,0,bottom);g.addColorStop(0,p[0]);g.addColorStop(.65,p[1]);g.addColorStop(1,p[0]);c.fillStyle=g;c.fillRect(r.x,top,r.w,r.h);
    c.translate(r.x,top);
    const w=r.w,h=r.h,base=h-65;
    const rect=(x,y,ww,hh,col)=>{c.fillStyle=col;c.fillRect(x,y,ww,hh);};
    const line=(pts,col=p[3],lw=2)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();};
    const outdoors=['harbor','roof','yard','garden','grove','orchard','canopy','courtyard','ruin','railway'].includes(arch);
    // Silhouettes are chosen by room function: no repeated house wallpaper.
    if(outdoors){
      rect(0,h*.65,w,h*.35,p[0]);
      if(['harbor','roof','yard','railway'].includes(arch)){
        for(let i=0;i<5;i++){const x=i*w/4-30,hh=[150,210,130,260,175][i];rect(x,h*.67-hh,w*.2,hh,p[0]);line([[x,h*.67-hh],[x+w*.1,h*.67-hh-34],[x+w*.2,h*.67-hh]],p[3],2);}
        for(let i=0;i<5;i++)line([[i*w/4,h*.67],[i*w/4,base]],p[3],2);
      }else{
        for(const [x,y,s] of [[w*.12,h*.44,.65],[w*.83,h*.42,.85]])this.drawRoomProp(arch==='ruin'?'viaduct':'oldtree',x,y,s,p);
      }
      if(arch==='orchard'||arch==='courtyard')for(let y=h*.64;y<base;y+=31){line([[0,y],[w,y]],p[3],1);for(let x=(Math.round(y)%2)*24;x<w;x+=96)line([[x,y],[x,y+30]],p[0],2);}
      if(arch==='canopy'){line([[0,h*.17],[w*.5,h*.38],[w,h*.12]],p[3],8);}
      if(arch==='roof')for(let x=20;x<w;x+=160)rect(x,base-65,117,65,p[1]);
    }else if(['cistern','pool','trench','sewer','cellar'].includes(arch)){
      for(let x=0;x<w;x+=160){c.strokeStyle=p[0];c.lineWidth=20;c.beginPath();c.arc(x+80,base-120,70,Math.PI,0);c.stroke();rect(x+1,base-120,18,150,p[0]);}
      for(let y=80;y<base;y+=44){line([[0,y],[w,y]],p[3],1);for(let x=(Math.round(y/44)%2)*70;x<w;x+=140)line([[x,y],[x,y+43]],p[0],2);}
      rect(0,base-25,w,90,p[0]);for(let y=base-15;y<base+50;y+=19)for(let x=20;x<w;x+=113)line([[x,y],[x+57,y]],p[3],1);
    }else if(['glasshouse','dome','observatory','bay','clerestory','rotunda'].includes(arch)){
      const glass=arch==='glasshouse'||arch==='dome';
      for(let x=35;x<w-50;x+=glass?170:260){const ww=glass?144:192,yy=arch==='clerestory'?75:120,hh=arch==='clerestory'?105:base-150;
        rect(x,yy,ww,hh,p[0]);line([[x,yy+hh],[x,yy],[x+ww,yy],[x+ww,yy+hh]],p[3],5);line([[x+ww/2,yy],[x+ww/2,yy+hh]],p[3],3);line([[x+4,yy+hh*.55],[x+ww-4,yy+hh*.55]],p[1],4);
        if(glass)line([[x,yy],[w/2,35],[x+ww,yy]],p[3],3);
      }
      if(arch==='rotunda'){c.strokeStyle=p[3];c.lineWidth=4;c.beginPath();c.ellipse(w/2,92,w*.38,51,0,Math.PI,TAU);c.stroke();line([[w*.12,92],[w*.12,base]],p[3],6);line([[w*.88,92],[w*.88,base]],p[3],6);}
    }else if(['vault','airlock','coldstore','cage','industrial','shaft','gantry','hangar','lab','vaulted','lighthouse'].includes(arch)){
      const shaft=arch==='shaft'||arch==='lighthouse';
      for(let x=0;x<w;x+=shaft?130:240){rect(x,50,18,base-50,p[0]);rect(x+21,70,(shaft?130:240)-34,base-95,p[1]);line([[x+28,80],[x+28,base-35]],p[3],1);for(let y=95;y<base-20;y+=78){rect(x+6,y,5,5,p[3]);if(arch==='cage')line([[x+40,y],[x+190,y+70]],p[0],3);}}
      if(['vault','airlock','coldstore'].includes(arch)){line([[0,92],[w,92]],p[3],12);line([[0,base-15],[w,base-15]],p[3],9);for(let i=0;i<6;i++)rect(w*.28+i*27,108,13,6,p[2]);}
      if(arch==='gantry'||arch==='hangar')for(let x=0;x<w;x+=240)line([[x,base],[x+220,70],[x+220,base]],p[0],11);
      if(arch==='lab')for(let x=50;x<w;x+=210){rect(x,100,150,67,p[0]);line([[x+10,150],[x+40,120],[x+60,141],[x+120,115]],p[3],2);}
    }else if(arch==='attic'){
      c.fillStyle=p[0];c.beginPath();c.moveTo(0,base);c.lineTo(0,0);c.lineTo(w,0);c.lineTo(w,base);c.lineTo(w/2,65);c.closePath();c.fill();
      // Paired roof rafters, not a repeated fan of intersecting diagonals.
      for(let j=0;j<4;j++){const inset=j*62;line([[inset,base],[w/2,62+inset*.5],[w-inset,base]],p[0],11);}
      line([[w/2,62],[w/2,base]],p[0],10);
      for(let y=h*.4;y<base;y+=52)line([[0,y],[w,y]],p[3],1);
    }else if(['cottage','pavilion','alcove'].includes(arch)){
      for(let x=0;x<w;x+=78){rect(x,h*.56,58,base-h*.56,p[0]);line([[x+4,h*.56],[x+4,base]],p[3],2);}
      for(const x of [w*.12,w*.78]){rect(x,100,130,160,p[0]);line([[x,100],[x+130,100],[x+130,260],[x,260],[x,100]],p[3],6);line([[x+65,100],[x+65,260]],p[3],4);line([[x,180],[x+130,180]],p[3],4);}
      line([[0,base-1],[w,base-1]],p[3],9);
    }else if(arch==='theatre'){
      // Keep the approved recital composition, but each backstage room has its
      // own furnishings. Only the final Curtain opens onto the full recital.
      if(a.key==='concertDoor'&&r.id===a.world.exitRoom){c.restore();return true;}
      rect(0,0,w,h,p[0]);for(const side of [0,1])for(let i=0;i<6;i++)rect(side?w-115+i*18:i*18,30,13,base-30,i%2?p[1]:p[0]);
      line([[100,base],[100,100],[w-100,100],[w-100,base]],p[3],8);for(let x=0;x<w;x+=90)line([[x,base],[x,base+65]],p[3],1);
    }else{
      // Offices, studios, stations and galleries use different wall divisions.
      const pitch=arch==='postal'?95:arch==='station'?270:arch==='gallery'?310:190;
      for(let x=30;x<w;x+=pitch){rect(x,100,pitch-28,base-155,p[0]);line([[x,100],[x+pitch-28,100],[x+pitch-28,base-55]],p[3],2);}
      line([[0,base-42],[w,base-42]],p[3],5);line([[0,75],[w,75]],p[0],18);
      if(arch==='chamber')for(const x of [w*.1,w*.9]){rect(x-18,80,36,base-80,p[3]);rect(x-28,80,56,15,p[2]);}
      if(arch==='booth'){rect(w*.08,110,w*.84,135,p[0]);for(let x=w*.1;x<w*.9;x+=100)line([[x,114],[x,240]],p[3],4);}
    }
    // A clear rear skirting line separates set dressing from the walk lane.
    rect(0,base+30,w,35,p[0]);line([[0,base+30],[w,base+30]],p[3],3);
    for(const prop of d.props){
      const px=prop.x*w,py=h-110-(.65-prop.y)*55,scale=prop.scale*Math.min(.98,w/1060);
      // Grounded objects share the rear floor plane. Wall art is deliberately
      // mounted above it; furniture must never float near the room ceiling.
      const mounted=['clock','reverseclock','frame','gauge'].includes(ROOM_PROP_TYPES[prop.kind]);
      if(!mounted){c.fillStyle=p[0]+'88';c.beginPath();c.ellipse(px,py+40*scale,95*scale,9*scale,0,0,TAU);c.fill();}
      this.drawRoomProp(prop.kind,px,py-(mounted?90:0),scale,p);
    }
    if(a.course?.mode==='ferry'){
      rect(0,h-40,w,40,'#347783bb');for(let xx=20;xx<w;xx+=90)line([[xx,h-23],[xx+45,h-25]],p[3],2);
    }
    c.restore();return true;
  }
  drawRoomPortal(a,d){
    const c=this.ctx,to=a.world.rooms[d.to],p=ROOM_LIGHT[to.design.lighting],locked=d.requires!==null&&!a.objectives[d.requires]?.done;
    c.save();c.translate(d.x,d.y);c.fillStyle=p[0];c.fillRect(-32,-108,64,126);c.strokeStyle=locked?'#ac7961':p[3];c.lineWidth=4;c.strokeRect(-32,-108,64,126);
    // Destination swatch/emblem is the same on the door, plaque and room header.
    c.fillStyle=p[2];c.fillRect(-24,-99,48,5);c.fillStyle=p[1];c.fillRect(-24,-86,48,60);
    c.save();c.beginPath();c.rect(-24,-85,48,58);c.clip();this.drawRoomProp(to.design.landmark,0,-34,.18,p);c.restore();
    c.fillStyle=p[2];c.font='bold 10px sans-serif';c.textAlign='center';c.fillText(to.code,0,-12);c.fillRect(18,-4,4,5);
    if(locked){c.strokeStyle='#d6b191';c.lineWidth=3;c.strokeRect(-8,-60,16,17);c.beginPath();c.arc(0,-64,6,Math.PI,0);c.stroke();}
    c.restore();
  }

  drawFieldMap(a){
    if(!a.world.mapOpen)return;const c=this.ctx,w=a.world;
    c.save();c.fillStyle='#030a13ed';c.fillRect(0,106,W,529);
    c.fillStyle='#10222f';this.roundRect(125,175,1030,407,14);c.fill();c.strokeStyle='#526d7a';c.lineWidth=2;c.stroke();
    this.fitBattleText('FIELD MAP / '+a.title.toUpperCase(),W/2,205,960,18,'#ead6ab');
    this.fitBattleText(w.rooms[w.active].design.purpose,W/2,230,950,13,'#becdcc');
    const minX=Math.min(...w.rooms.map(r=>r.x)),maxX=Math.max(...w.rooms.map(r=>r.x)),minY=Math.min(...w.rooms.map(r=>r.y)),maxY=Math.max(...w.rooms.map(r=>r.y));
    const at=r=>({x:270+(r.x-minX)/Math.max(1500,maxX-minX)*740,y:296+(r.y-minY)/Math.max(900,maxY-minY)*185});
    for(const [i,j] of w.links){const p=at(w.rooms[i]),q=at(w.rooms[j]),d=w.doors.find(d=>d.from===i&&d.to===j),locked=d.requires!==null&&!a.objectives[d.requires]?.done;c.strokeStyle=locked?'#b27a72':'#527988';c.lineWidth=3;c.setLineDash(locked?[6,6]:[]);c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke();}c.setLineDash([]);
    for(const r of w.rooms){const p=at(r),palette=ROOM_LIGHT[r.design.lighting],known=w.visited.includes(r.id)||w.doors.some(d=>d.from===w.active&&d.to===r.id),current=r.id===w.active;
      c.fillStyle=current?'#254d59':'#101c29';this.roundRect(p.x-110,p.y-34,220,72,7);c.fill();c.strokeStyle=current?'#e6d19c':known?palette[3]:'#34434d';c.lineWidth=current?3:1;c.stroke();
      this.fitBattleText(known?r.name:'Unexplored',p.x,p.y-6,202,13,known?palette[2]:'#8d9ea6');
      const objectives=a.objectives.filter(o=>o.room===r.id),status=current?'YOU ARE HERE':!known?'?':objectives.length?(objectives.every(o=>o.done)?'COMPLETE':'OBJECTIVE'):r.id===w.exitRoom?'DEPARTURE':w.visited.includes(r.id)?'VISITED':'NEIGHBOR';
      this.bigText((known?r.code+' · ':'')+status,p.x,p.y+18,9,current?'#e6d19c':'#9bb1bb',false);
    }
    this.bigText('Match the picture on a door to its destination. Dashed links are locked.',W/2,545,12,'#a9bfc6',false);
    this.bigText('M / ESC / TAP ANYWHERE TO CLOSE · Travel happens through doors, not this map.',W/2,566,10,'#9aadb7',false);
    c.restore();
  }

  drawEarlyRoomSet(a){
    if(a.world||a.ch3Mode==='house')return;
    const set=EARLY_ROOM_SETS[a.ch3Mode]||EARLY_ROOM_SETS[a.key];if(!set)return;
    for(const [kind,x,y,scale] of set.props){if(x<a.cam-250||x>a.cam+W+250||y<(a.camY||0)-80||y>(a.camY||0)+H+250)continue;this.drawRoomProp(kind,x,y,scale,ROOM_LIGHT[set.lighting]);}
  }
  drawStealthRoomSet(a,floor){
    const set=STEALTH_ROOM_SETS[floor],c=this.ctx,y=STEALTH_FLOORS[floor],p=ROOM_LIGHT[set.lighting];
    if(y<(a.camY||0)||y-380>(a.camY||0)+H)return;
    const bg=c.createLinearGradient(0,y-380,0,y);bg.addColorStop(0,p[0]);bg.addColorStop(1,p[1]);c.fillStyle=bg;c.fillRect(60,y-380,2380,380);
    c.strokeStyle=p[3];c.lineWidth=3;for(let x=85;x<2440;x+=330){c.strokeRect(x,y-350,290,268);}
    for(const [kind,x] of set.props)this.drawRoomProp(kind,x,y-95,.82,p);
    c.fillStyle=p[0];c.fillRect(65,y-373,2370,32);this.bigText('F'+(floor+1)+' / '+set.name,1240,y-350,14,p[2],false);
  }
