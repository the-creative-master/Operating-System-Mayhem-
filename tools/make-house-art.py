"""Original, deterministic cutaway interiors. Run node tools/embed-svg.cjs afterwards."""
from pathlib import Path
from html import escape
out=Path(__file__).resolve().parents[1]/'assets/rpg'
out.mkdir(parents=True,exist_ok=True)
def rect(x,y,w,h,fill,stroke='none',sw=1,rx=0):
 return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def path(d,fill='none',stroke='none',sw=1):
 return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def window(x,y,w=130,h=155):
 return rect(x-9,y-9,w+18,h+22,'#cfbd96','#423a31',4)+rect(x,y,w,h,'url(#night)')+path(f'M{x} {y+h*.55}h{w}M{x+w*.5} {y}v{h}',stroke='#decdae',sw=7)+path(f'M{x+8} {y+5}l{w*.65} {h*.45}m{-w*.4} {-h*.45}l{w*.65} {h*.45}',stroke='#96cbd0',sw=3)+rect(x-17,y+h+10,w+34,10,'#dfcba2')+path(f'M{x-16} {y-12}q20 85 0 {h+22}l33-3q-8-70 4-{h+12}zm{w+33} 0q-20 85 0 {h+22}l-33-3q8-70-4-{h+12}z','#4a6166','#849084',2)
def frame(x,y,w=90,h=95,portrait=False):
 s=rect(x,y,w,h,'#4b3626','#bd9d5f',7)+rect(x+8,y+8,w-16,h-16,'#1e343e')
 if portrait:s+=f'<ellipse cx="{x+w/2}" cy="{y+h*.4}" rx="{w*.16}" ry="{h*.18}" fill="#a58a6d"/>'+path(f'M{x+18} {y+h-12}q4-42 {w/2-18}-42t{w/2-18} 42','#555b60')
 else:s+=path(f'M{x+9} {y+h-9}l{w*.3}-{h*.5} {w*.22} {h*.17} {w*.2}-{h*.4} {w*.18} {h*.73}z','#63807b')
 return s
def cabinet(x,y,w=150,h=200,books=False):
 s=rect(x,y,w,h,'url(#walnut)','#30271f',5)+rect(x-7,y-6,w+14,12,'#b49b68')+rect(x+9,y+12,w-18,h-24,'#2c302b','#a88b60',3)
 if books:
  for row in range(3):
   for i in range(9):
    col=['#96654e','#657b70','#aa956c','#495e71','#7a6772'][(i+row)%5]
    xx=x+14+i*(w-24)/9;yy=y+25+row*(h-32)/3
    s+=rect(xx,yy,(w-31)/9,34+(i%3)*4,col)+path(f'M{xx+3} {yy+7}v22m0-16h5',stroke='#d4bb81',sw=1)
   s+=rect(x+6,y+68+row*(h-32)/3,w-12,6,'#b49b68')
 else:
  s+=path(f'M{x+w/2} {y+14}v{h-28}',stroke='#ac9267',sw=3)
  for xx in [x+w/2-12,x+w/2+10]:s+=rect(xx,y+h*.55,4,14,'#dfc07a')
 return s+rect(x+8,y+h,w-16,8,'#41362b')
def table(x,y,w=230,h=65):
 return path(f'M{x+13} {y+8}v{h}h12l8-{h}m{w-57} 0 8 {h}h12V{y+8}','url(#walnut)','#3c2d24',3)+rect(x,y,w,15,'url(#walnut)','#ceb17f',3)
def lamp(x,y):
 return path(f'M{x} {y+100}v-70m-18 72h36',stroke='#c4a36a',sw=5)+path(f'M{x-24} {y+30}l10-36h28l10 36z','#e6c580','#87704d',2)
def bed(x,y,w=270):
 s=rect(x-8,y-88,w+16,130,'url(#walnut)','#49352c',4,15)+rect(x,y,w,52,'#b2a78a','#e2d4b0',4,8)+rect(x+8,y+6,w-16,65,'#6e8d91','#bad0c5',3)+rect(x+12,y-3,w*.35,24,'#dedac6','#9ba494',2,6)
 for i in range(10):s+=path(f'M{x+12+i*(w-24)/10} {y+32}l15 30m-15-15h24',stroke='#a9b4a0',sw=2)
 return s+path(f'M{x-7} {y+28}v66m{w+14}-66v66',stroke='#b99c6e',sw=10)
def rug(x,y,w=250):
 return rect(x,y,w,20,'#8d6552','#c7a778',2)+rect(x+8,y+4,w-16,12,'none','#c7a778',2)+path(f'M{x+25} {y+10}h{w-50}',stroke='#b89d6f',sw=2)
def base(name,wall,floor,body,tile=False):
 defs='''<defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="WALL"/><stop offset="1" stop-color="#17282c"/></linearGradient><linearGradient id="walnut" x2="0.4" y2="1"><stop stop-color="#b29262"/><stop offset=".15" stop-color="#705236"/><stop offset="1" stop-color="#392e27"/></linearGradient><linearGradient id="night" x2=".4" y2="1"><stop stop-color="#81a8b4"/><stop offset=".4" stop-color="#294756"/><stop offset="1" stop-color="#142c39"/></linearGradient><linearGradient id="steel" x2=".5" y2="1"><stop stop-color="#d9e5df"/><stop offset=".4" stop-color="#7a999c"/><stop offset=".5" stop-color="#bfd3ce"/><stop offset="1" stop-color="#435d65"/></linearGradient><radialGradient id="light"><stop stop-color="#f7d69d" stop-opacity=".18"/><stop offset="1" stop-color="#f7d69d" stop-opacity="0"/></radialGradient></defs>'''.replace('WALL',wall)
 s=rect(0,0,640,360,'url(#wall)')
 if tile:
  for x in range(0,640,40):
   for y in range(35,310,36):s+=rect(x+1,y+1,38,34,'none','#90a69b',1)
 else:
  for x in range(0,640,32):s+=path(f'M{x} 15v270',stroke='#b8ad8d',sw=.5)
  s+=rect(0,240,640,71,floor)+path('M0 240h640M0 247h640M0 302h640',stroke='#c1a87c',sw=3)
 s+=rect(0,311,640,49,floor)
 for i in range(12):s+=path(f'M{i*60-60} 360l50-49',stroke='#182326',sw=1)
 s+=path('M0 327h640M0 347h640',stroke='#263030',sw=1)+rect(0,0,640,10,'#d2bb92')+rect(0,307,640,7,'#c5b18b')
 s+=body
 s+=f'<ellipse cx="320" cy="180" rx="340" ry="200" fill="url(#light)"/>'
 out.joinpath('interior-'+name+'.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360" role="img"><title>'+escape(name.title()+' interior')+'</title>'+defs+s+'</svg>')
base('entry','#4d6463','#544536',window(60,70,110,155)+frame(300,65,95,100,True)+path('M475 309V92m-36 20h72m-60 0-12 37m58-37 12 37',stroke='#c4a879',sw=8)+path('M436 144l-12 100 39 5 14-92m26-11 25 96-31 6-22-93','#485c64','#abac95',3)+rug(170,322,300)+table(220,263,180,50))
base('gallery','#69545b','#584536',frame(70,75,100,140,True)+frame(275,95,90,105)+frame(465,75,100,140,True)+table(245,271,150,45)+path('M310 271v-42q-20-25-7-34h21q13 9-7 34v42','#b18c59','#dfc391',2)+rug(60,325,520))
base('stairs','#3e565a','#554939',window(305,60,160,170)+frame(70,90,100,120)+path('M60 295h170m-145 0v-45h145m-115 0v-45h145m-115 0v-45h145m-115 0v-45h145',stroke='#8b7b5a',sw=6))
base('study','#455864','#504235',window(55,55,125,150)+cabinet(450,95,145,215,True)+table(215,242,230,70)+rect(255,225,66,18,'#d4caa7','#877659',2)+path('M288 227v14m-26-10h20m14 0h18',stroke='#85765e',sw=1)+lamp(399,139)+rect(300,260,70,55,'#59696b','#aa956b',5)+rug(185,329,300))
base('library','#384c43','#504731',cabinet(35,55,160,253,True)+cabinet(236,55,165,253,True)+cabinet(442,55,160,253,True)+path('M391 306l-28-175m58 175-28-175m-30 27h32m-25 35h31m-26 35h31m-25 35h31',stroke='#b79d6e',sw=5)+rug(150,330,330))
body=window(245,45,150,135)+table(128,245,385,65)+rect(164,244,313,8,'#d3c9ad')
for x in [155,230,310,390,466]:
 body+=f'<ellipse cx="{x}" cy="244" rx="22" ry="4" fill="#ddded0" stroke="#a0aea1"/>'+path(f'M{x-32} 288v-65h-26v83m25-48h-25',stroke='#b49662',sw=5)
body+=path('M320 35v55m-80 0h160m-160 0 18 16m142-16-18 16',stroke='#d2b079',sw=4)
base('dining','#625e4c','#564638',body+rug(105,330,435))
body=window(255,45,170,130)+cabinet(25,67,155,100)+cabinet(475,67,140,100)+rect(25,220,590,92,'#506d68','#bcb697',4)+rect(18,211,605,12,'#d6d6bd')+rect(238,217,153,19,'url(#steel)','#405558',3)+path('M310 212v-31q0-22 24-20v15',stroke='#c0d3d1',sw=7)+rect(58,237,125,65,'#253943','#afbcaf',4)
for x in [75,110,145,175]:body+=f'<circle cx="{x}" cy="230" r="4" fill="#e5d1a2"/>'
for x in [222,391,506]:body+=path(f'M{x} 239v63m15-46h28',stroke='#b8b89b',sw=3)
body+=rect(480,192,115,18,'#b69c6c')+path('M502 191v-26h18v26m22 0v-36h22v36',stroke='#91b0aa',sw=7)
base('kitchen','#59746d','#64716a',body,True)
base('landing','#5c6362','#5b493c',window(75,55,135,180)+table(300,252,180,58)+frame(337,100,100,110,True)+lamp(544,178)+rug(65,327,510))
base('bedroom','#565a73','#564936',bed(255,240,290)+cabinet(35,85,140,220)+table(190,265,65,45)+lamp(219,170)+frame(348,65,98,90,True)+rug(200,330,355))
base('linen','#62716b','#66513c',cabinet(28,65,190,245)+window(305,65,125,170)+cabinet(480,185,120,125)+rect(491,164,98,20,'#c8c8b2','#e2ddc6',3)+rect(495,144,92,18,'#8daba7','#bec7b3',2)+rug(260,328,200))
body=window(420,50,145,125)+rect(45,60,150,135,'#bcd0ca','#e4dfc2',9,50)+path('M66 178l109-95m-96 95 109-95',stroke='#dfefe3',sw=3)+rect(40,223,160,85,'#55807b','#c9d1b6',4)+path('M30 218q95 45 185 0z','#d9e1cf','#7f9c98',3)+path('M115 218v-30h24',stroke='#d2ded1',sw=6)+rect(265,243,250,63,'#c4d8ce','#e5e8d7',6,26)+path('M282 238v-26q0-18 25-18m-19 111v10m201-10v10',stroke='#abc7be',sw=7)+path('M590 150v104m-21-84h42',stroke='#cab482',sw=5)
base('bathroom','#638e89','#9faea0',body,True)
body=path('M0 0h640v45L320 10 0 50z','#342c26')+path('M0 20l320 110L640 20M80 0v280m500-280v280M320 0v130',stroke='#9d7a51',sw=14)+cabinet(395,161,140,146)+path('M55 306v-65h145v65zm8-67v-47h113v47z','#806345','#b49763',4)+path('M60 257l133 35m-131 0 135-35m-125-58 98 34',stroke='#bc9d6a',sw=3)+table(245,260,120,48)+rect(265,251,50,10,'#b49c63')
base('attic','#3b3434','#554332',body)
body=''
for y in range(32,290,28):
 for x in range(-30 if y%56 else 0,640,62):body+=rect(x,y,59,25,'none','#7c8272',1)
body+=path('M10 75h480q40 0 40 40v80m-490-75h390q35 0 35 35v145',stroke='#536f6e',sw=16)+path('M10 72h480q40 0 40 40v80',stroke='#a0a88d',sw=3)+cabinet(35,181,150,128)+table(275,254,245,57)+path('M580 300V155h40v145',stroke='#8b8771',sw=5)
base('basement','#303f40','#494c42',body)
