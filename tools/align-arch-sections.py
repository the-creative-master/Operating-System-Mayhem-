#!/usr/bin/env python3
"""Align notated piano pitch spectra to the pinned performance; report bars 27/39/51.
Requires tools/analyze-arch.py's cached CQT. Not a full-note certification.
Score: Fryderyk Chopin Institute, CC BY 4.0, pinned first-edition transcription.
"""
from pathlib import Path
import base64, json, urllib.request
import numpy as np
import librosa

ROOT=Path(__file__).resolve().parents[1]
CACHE=ROOT/'.cache/arch-analysis'
COMMIT='95dfb105c1669c72d10b04088566154f12d3dc1c'
SCORE_URL=f'https://api.github.com/repos/pl-wnifc/humdrum-chopin-first-editions/contents/kern/032-1-Sm-002.krn?ref={COMMIT}'
path=CACHE/'op32-no2.krn'
if not path.exists():
    request=urllib.request.Request(SCORE_URL,headers={'User-Agent':'OS-Mayhem-score-analysis'})
    data=json.load(urllib.request.urlopen(request));path.write_bytes(base64.b64decode(data['content']))
from arch_kern import parsekern
notes,bars,total=parsekern(path)
step=.125
frames=int(total/step)+1
roll=np.zeros((84,frames),dtype=np.float32)
for offset,duration,pitches in notes:
    start=int(round(offset/step));end=max(start+1,int(round((offset+duration)/step)))
    for pitch in pitches:
        for harmonic,weight in [(0,1),(12,.35),(19,.12),(24,.07)]:
            k=pitch+harmonic-24
            if 0<=k<84:roll[k,start:end]+=weight
# Sustained pedal is downweighted by temporal whitening; retain note fundamentals.
C=np.load(CACHE/'features-v2.npz')['C']
hop=110/22050
# ~80ms audio frames, variable-ratio DTW rather than fixed tempo mapping.
stride=16
A=np.log1p(C[:,::stride]*12)
S=np.log1p(roll*5)
# Frequency normalization balances strong bass fundamental against upper partials.
weights=1/np.maximum(np.mean(A,axis=1),.25)
A*=weights[:,None]**.5;S*=weights[:,None]**.5
A+=1e-6;S+=1e-6
print('aligning',S.shape,A.shape,flush=True)
_,wp=librosa.sequence.dtw(X=S,Y=A,metric='cosine',step_sizes_sigma=np.array([[1,1],[1,2],[2,1]]),weights_mul=np.array([1,1,1]))
wp=wp[::-1]
rows=[]
for number in [25,26,27,28,37,38,39,40,49,50,51,52]:
    beat=bars[number]
    frame=int(round(beat/step))
    positions=wp[np.abs(wp[:,0]-frame)<=1,1]*stride*hop
    at=float(np.median(positions))
    pitches=sorted({p for off,dur,ns in notes if beat<=off<beat+1 for p in ns})
    row=dict(bar=number,quarter=beat,dtwTime=round(at,6),span=[round(float(min(positions)),6),round(float(max(positions)),6)],entryPitches=pitches)
    rows.append(row);print(row,flush=True)
report=dict(scoreUrl=SCORE_URL,scoreCommit=COMMIT,license='CC BY 4.0',credit="First Editions of Fryderyk Chopin’s Music, Copyright 2017–2021 The Fryderyk Chopin Institute; https://chopinscores.org",method='Both-staff pitch-spectrum dynamic time warping from directly parsed kern spines. Coarse times require local onset refinement.',bars=rows)
(CACHE/'score-alignment.json').write_text(json.dumps(report,indent=2)+'\n')
np.savez_compressed(CACHE/'score-alignment.npz',path=wp,scoreStep=step,audioStep=stride*hop)
# Repeated themes can make unconstrained whole-piece DTW drift by a phrase.
# Check each known modulation against its own preceding/arrival score context.
local=[]
for bar,lo,hi,before,after in [(27,118,140,4,6),(39,160,185,6,6),(51,200,228,6,8)]:
    beat=bars[bar];left=int((beat-before)/step);right=int((beat+after)/step)
    aa=int(lo/(stride*hop));bb=int(hi/(stride*hop))
    d,w=librosa.sequence.dtw(X=S[:,left:right],Y=A[:,aa:bb],metric='cosine',subseq=True,step_sizes_sigma=np.array([[1,1],[1,2],[2,1]]))
    boundary=int(before/step)
    positions=(w[np.abs(w[:,0]-boundary)<=1,1]+aa)*stride*hop
    item=dict(bar=bar,at=round(float(np.median(positions)),6),span=[float(min(positions)),float(max(positions))]);local.append(item);print('LOCAL',item,flush=True)
report['localChecks']=local
(CACHE/'score-alignment.json').write_text(json.dumps(report,indent=2)+'\n')
