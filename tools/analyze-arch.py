#!/usr/bin/env python3
"""Offline, recording-specific piano attack analysis. Not a score transcription.
Run: .venv/bin/python tools/analyze-arch.py
Dependencies: numpy scipy librosa soundfile matplotlib (analysis only; not game runtime).
All times refer to decoded PCM sample zero, including the recording's lead-in.
"""
from pathlib import Path
import hashlib, json
import numpy as np
import scipy.ndimage as ndi
import scipy.signal as sig
import librosa
import soundfile as sf
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / '.cache/arch-analysis'
CACHE.mkdir(parents=True, exist_ok=True)
AUDIO = ROOT / 'assets/audio/chopin-op32-no2.mp3'
SHA1 = '9fd17398cc369dc75cfab4eb97dc4f4f16196383'
assert hashlib.sha1(AUDIO.read_bytes()).hexdigest() == SHA1
SR, HOP = 22050, 110  # 4.989 ms analysis grid; no beat quantization.
feature_file = CACHE / 'features-v2.npz'
if feature_file.exists():
    z = np.load(feature_file)
    y, C, SF, chroma, rms = [z[k] for k in ['y','C','SF','chroma','rms']]
else:
    import gc
    stereo, sr = sf.read(AUDIO, dtype='float32')
    mono = stereo.mean(axis=1); del stereo
    y = librosa.resample(mono, orig_sr=sr, target_sr=SR).astype(np.float32); del mono
    cs, fs, chs, rs = [], [], [], []
    # Bounded-memory overlapping chunks, cropped on the global sample grid.
    frames = 1 + len(y)//HOP
    for first in range(0, frames, 4000):
        last = min(frames, first+4000)
        left = max(0, first-220); right = min(frames, last+220)
        block = y[left*HOP:min(len(y),right*HOP)]
        cq = abs(librosa.cqt(block, sr=SR, hop_length=HOP, fmin=librosa.midi_to_hz(24), n_bins=84)).astype(np.float32)
        st = abs(librosa.stft(block, n_fft=2048, hop_length=HOP)).astype(np.float32)
        short = abs(librosa.stft(block, n_fft=512, hop_length=HOP)); log = np.log1p(short*8)
        flux = np.pad(np.maximum(0,log[:,1:]-log[:,:-1]).sum(axis=0),(1,0))
        chrom = librosa.feature.chroma_stft(S=st**2, sr=SR, hop_length=HOP)
        rm = librosa.feature.rms(S=st, frame_length=2048, hop_length=HOP)[0]
        cut=slice(first-left,last-left)
        cs.append(cq[:,cut].copy());fs.append(flux[cut].copy());chs.append(chrom[:,cut].copy());rs.append(rm[cut].copy())
        del cq, st, short, log, chrom, flux, rm
        gc.collect()
    C=np.concatenate(cs,axis=1);SF=np.concatenate(fs);chroma=np.concatenate(chs,axis=1);rms=np.concatenate(rs)
    np.savez_compressed(feature_file,y=y,C=C,SF=SF,chroma=chroma,rms=rms)
print('features', C.shape, flush=True)
times = np.arange(C.shape[1]) * HOP / SR
# Log compression and local frequency maximum reject sustained partials.
# Unlike broadband RMS peaks, separate registers retain quiet upper-voice notes.
L = np.log1p(C * 12)
reference = ndi.maximum_filter1d(L, size=3, axis=0)
flux = np.maximum(0, L[:, 1:] - reference[:, :-1])
flux = np.pad(flux, ((0, 0), (1, 0)))
# Broadband positive spectral difference is used to refine each attack's timestamp.
# CQT has pitch-dependent window smear. Refine to the nearest local broadband
# attack in a narrow window, preserving the measured rubato, never a BPM grid.
attacks = []
for voice, lo, hi in [('bass', 0, 36), ('inner', 36, 48), ('treble', 48, 84)]:
    env = flux[lo:hi].sum(axis=0)
    baseline = ndi.median_filter(env, size=101)
    deviation = ndi.median_filter(abs(env-baseline), size=101)
    threshold = baseline + deviation * 1.4 + np.percentile(env, 70) * .12
    candidates, _ = sig.find_peaks(env, height=threshold, prominence=np.percentile(env, 65)*.16, distance=10)
    for k in candidates:
        if times[k] < .1 or times[k] > len(y)/SR-.5:
            continue
        left, right = max(1, k-9), min(len(SF)-1, k+5)
        # Strongest short-window broadband derivative within the CQT candidate neighborhood.
        peak = left + int(np.argmax(SF[left:right+1]))
        at = float(times[peak])  # 512-sample centered derivative peak, not its smeared leading edge.
        pitches, _ = sig.find_peaks(flux[lo:hi, k], prominence=.025)
        pitches = sorted(pitches, key=lambda p: flux[lo+p, k], reverse=True)[:4]
        if not len(pitches):
            pitches = [int(np.argmax(flux[lo:hi, k]))]
        attacks.append(dict(time=at, voice=voice, strength=float(env[k]),
                            pitches=[int(p+lo+24) for p in pitches], frame=int(k)))
# Merge simultaneous hands/chord notes into one attack, not three projectile systems.
attacks.sort(key=lambda a: a['time'])
groups = []
for a in attacks:
    if groups and a['time'] - groups[-1]['time'] < .045:
        g = groups[-1]
        g['voices'] = sorted(set(g['voices'] + [a['voice']]))
        g['pitches'] = sorted(set(g['pitches'] + a['pitches']))
        if a['strength'] > g['dominantStrength']:
            g['voice'] = a['voice']; g['dominantStrength'] = a['strength']
        g['strength'] += a['strength']
    else:
        groups.append(dict(time=round(a['time'], 6), voices=[a['voice']], pitches=a['pitches'], strength=a['strength'], voice=a['voice'], dominantStrength=a['strength']))
strengths = np.array([g['strength'] for g in groups])
for g in groups:
    g.pop('dominantStrength')
    g['velocity'] = round(float(np.clip(g.pop('strength') / np.percentile(strengths, 95), .08, 1)), 4)
groups = [g for g in groups if g['velocity'] >= .12]
# Slow dynamics and harmonic-change view for explicit, reviewed section markers.
novelty = np.zeros(chroma.shape[1])
window = int(3.0*SR/HOP)
for k in range(window, len(novelty)-window, 20):
    before = chroma[:, k-window:k].mean(axis=1)
    after = chroma[:, k:k+window].mean(axis=1)
    novelty[k] = 1-np.dot(before, after)/(np.linalg.norm(before)*np.linalg.norm(after)+1e-9)
np.savez_compressed(CACHE / 'attacks.npz', times=times, rms=rms, novelty=novelty)
# Diagnostic report is not packaged as part of the game.
report = dict(audioSha1=SHA1, duration=round(len(y)/SR, 6), resolutionMs=HOP/SR*1000,
              method='Register-separated log-CQT positive spectral flux; 512-sample broadband peak refinement; 45ms chord merge. Estimated pitches, not verified score notes.', attacks=groups)
(CACHE / 'detected-attacks.json').write_text(json.dumps(report, indent=2)+'\n')
fig, axes = plt.subplots(3, 1, figsize=(20, 10), sharex=True)
axes[0].plot(np.arange(len(rms))*HOP/SR, rms, lw=.5); axes[0].set_ylabel('RMS')
axes[1].imshow(np.log1p(C*12), origin='lower', aspect='auto', extent=[0,len(y)/SR,24,108]); axes[1].set_ylabel('MIDI pitch bin')
axes[2].vlines([g['time'] for g in groups], 0, [g['velocity'] for g in groups], lw=.4); axes[2].set_ylabel('Attack strength')
for ax in axes:
    ax.set_xticks(np.arange(0, 345, 10)); ax.grid(alpha=.25)
fig.tight_layout(); fig.savefig(CACHE / 'overview.png', dpi=130); plt.close(fig)
# Four pages show onset placement against PCM and spectrogram in close detail.
for start in [0, 80, 160, 250]:
    fig, axes = plt.subplots(2, 1, figsize=(20, 6), sharex=True)
    end=start+12; a,b=int(start*SR),int(end*SR)
    axes[0].plot(np.arange(a,b)/SR,y[a:b], lw=.4)
    for g in groups:
        if start<=g['time']<=end:
            axes[0].axvline(g['time'], color='r', alpha=.5, lw=.7)
    lo,hi=int(start*SR/HOP),int(end*SR/HOP)
    axes[1].imshow(np.log1p(C[:,lo:hi]*12),origin='lower',aspect='auto',extent=[start,end,24,108])
    axes[1].set_xticks(np.arange(start,end,.25)); axes[1].grid(alpha=.25)
    fig.tight_layout(); fig.savefig(CACHE / f'window-{start}.png',dpi=130); plt.close(fig)
print(json.dumps({k:v for k,v in report.items() if k!='attacks'}))
print('attacks',len(groups), 'first', groups[:5], flush=True)

# Modulation entries: score bars 27 / 39 / 51, locally checked against the
# recording's bass + upper-voice arrivals. These are refined analyzed cues,
# not claims that every polyphonic score note has been aligned perfectly.
sections = [
    dict(at=0, name='I · A-FLAT MAJOR / THE RECITAL', key='A-flat major', bar=1),
    dict(at=128.093878, name='II · F MINOR / ROOT TAKEOVER', key='F minor', bar=27),
    dict(at=170.776871, name='III · F-SHARP MINOR / OVERDRIVE', key='F-sharp minor', bar=39),
    dict(at=209.917914, name='IV · A-FLAT MAJOR / RECLAMATION', key='A-flat major', bar=51),
]
# Dynamic-envelope maxima locate accent *regions*. The actual launch is the
# strongest detected piano attack on that region's rising edge, never RMS peak time.
accent_regions, _ = sig.find_peaks(ndi.gaussian_filter1d(rms, .4*SR/HOP), prominence=.006)
accents = set()
for frame in accent_regions:
    t = frame*HOP/SR
    options = [(i,g) for i,g in enumerate(groups) if t-.8 <= g['time'] <= t+.08]
    if options:
        accents.add(max(options, key=lambda pair: pair[1]['velocity'])[0])
# Musical register/contour determine shapes. There is no seed, shuffle, minimum
# inter-attack interval, fixed BPM or phase-based timer thinning this event list.
rows = []
last_pitch = None
for i,g in enumerate(groups):
    pitches = g['pitches']
    pitch = min(pitches) if g['voice']=='bass' else max([p for p in pitches if p<=96] or pitches)
    contour = 0 if last_pitch is None else pitch-last_pitch
    section = sum(g['time']>=s['at'] for s in sections)-1
    kind = 'notes'
    if i in accents:
        if section==0:
            kind = 'helix' if contour>2 else 'petals' if contour<0 else 'comets'
        else:
            palette = ['cage','lances','crossfire','scissors','singularity','helix','comets']
            kind = palette[(min(pitches) + (2 if contour>0 else 0)) % len(palette)]
    rows.append([g['time'],g['velocity'],g['voice'],pitch,kind])
    last_pitch = pitch
score = dict(version=3,audioSha1=SHA1,duration=round(len(y)/SR,6),resolutionMs=round(HOP/SR*1000,6),
    method=report['method'],reviewStatus='machine-analyzed; waveform spot-checked, not score-verified or pianist-certified',
    sectionSource='Fryderyk Chopin Institute, First Editions of Fryderyk Chopin’s Music, 2017–2021, CC BY 4.0; https://chopinscores.org; https://github.com/pl-wnifc/humdrum-chopin-first-editions/blob/95dfb105c1669c72d10b04088566154f12d3dc1c/kern/032-1-Sm-002.krn',sectionReview='Score bars identified; local pitch-spectrum/onset checks. Whole-piece unconstrained DTW drifts and is not used as final cue timing.',sections=sections,columns=['time','velocity','register','estimatedMidi','attack'],attacks=rows)
encoded=json.dumps(score,separators=(',',':'),ensure_ascii=False)
(ROOT/'assets/audio/chopin-op32-no2.chart.json').write_text(encoded+'\n')
# Inline the exact same data so the existing single-file/file:// export still works.
html_path=ROOT/'index.html'
html=html_path.read_text()
begin='// BEGIN GENERATED ARCH SCORE';end='// END GENERATED ARCH SCORE'
block=begin+'\nconst ARCH_SCORE='+encoded+';\n'+end
if begin in html:
    a=html.index(begin);b=html.index(end,a)+len(end);html=html[:a]+block+html[b:]
else:
    at=html.index('function buildArchChart(');html=html[:at]+block+'\n'+html[at:]
html_path.write_text(html)
print('Packaged',len(rows),'articulations;',len(accents),'dynamic accents; kinds',sorted(set(row[4] for row in rows)),flush=True)
