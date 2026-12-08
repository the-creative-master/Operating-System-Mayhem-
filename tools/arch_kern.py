"""Small kern reader for the pinned Chopin first-edition file (not a general importer).
Retains simultaneous spine durations and pitches; ignores layout and grace durations.
"""
import re
from fractions import Fraction

def parsekern(path):
 spines=[];events=[];bars={};time=Fraction(0)
 for line in open(path):
  line=line.strip('\n')
  if not line or line.startswith('!'):continue
  fields=line.split('\t')
  if line.startswith('**'):
   spines=[{'kern':f=='**kern','remain':Fraction(0)} for f in fields];continue
  if line.startswith('='):
   m=re.match(r'=(\d+)',fields[0]);
   if m:bars[int(m[1])]=float(time)
   continue
  if line.startswith('*'):
   new=[];i=0
   while i<len(fields):
    token=fields[i];spine=spines[i].copy()
    if token=='*^':new.extend([spine,spine.copy()])
    elif token=='*v':
     new.append(spine)
     while i+1<len(fields) and fields[i+1]=='*v':i+=1
    elif token=='*-':pass
    else:new.append(spine)
    i+=1
   spines=new;continue
  hasdata=False;hasgrace=False
  for f,sp in zip(fields,spines):
   if not sp['kern'] or f=='.':continue
   m=re.search(r'(\d+)(\.*)',f)
   if not m:continue
   hasdata=True
   grace='q' in f
   if grace:hasgrace=True;duration=Fraction(0)
   else:
    n=m[1];duration=Fraction(4,int(n)) if int(n)>0 else Fraction(4)*2**len(n)
    base=duration
    for dot in range(len(m[2])):duration+=base*Fraction(1,2**(dot+1))
   if not grace:sp['remain']=duration
   notes=[]
   for token in f.split(' '):
    m=re.search(r'([a-g]+|[A-G]+)([#n-]*)',token)
    if not m:continue
    letters,acc=m.groups();octave=3+len(letters) if letters.islower() else 4-len(letters)
    pc={'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11}[letters[0].lower()]
    midi=12*(octave+1)+pc+acc.count('#')-acc.count('-');notes.append(midi)
   if notes and not grace:events.append((float(time),float(duration),notes))
  if hasdata and not hasgrace:
   active=[sp['remain'] for sp in spines if sp['kern'] and sp['remain']>0]
   if active:
    dt=min(active);time+=dt
    for sp in spines:
     if sp['kern']:sp['remain']=max(Fraction(0),sp['remain']-dt)
 return events,bars,float(time)
