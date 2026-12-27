#!/usr/bin/env python3
"""Musik, suasana, dan efek suara buatan sendiri, dicampur dengan narasi. Tanpa sampel luar.
  python3 audio.py episode.json -o mix.wav"""
import argparse, json, os, subprocess, zlib, numpy as np
SR = 44100; ap = argparse.ArgumentParser(); ap.add_argument('episode'); ap.add_argument('-o', default='mix.wav'); a = ap.parse_args()
ep = json.load(open(a.episode, encoding='utf-8')); W = json.load(open(os.path.join(os.path.dirname(os.path.abspath(a.episode)), 'waktu.json'), encoding='utf-8')); N = int(W['durasi'] * SR)
T = lambda d: np.arange(int(d * SR)) / SR
def derau(d, lo, hi, s=1):
    n = int(d * SR); f = np.fft.rfft(np.random.default_rng(s).standard_normal(n)); q = np.fft.rfftfreq(n, 1/SR); f *= 1/(1+(lo/np.maximum(q,1))**4) / (1+(q/hi)**4); x = np.fft.irfft(f, n); return x / (np.abs(x).max() + 1e-9)
def nada(f, d, r=6, h=(1,.35,.12)): t = T(d); return sum(k*np.sin(6.2832*f*(i+1)*t) for i,k in enumerate(h)) * np.exp(-r*t) * np.minimum(1, t/.004)
def geser(f0, f1, d): t = T(d); return np.sin(6.2832*np.cumsum(f0*(f1/f0)**(t/d))/SR)
def sela(xs): n = max(int(o*SR)+len(x) for o,x in xs); y = np.zeros(n); [y.__setitem__(slice(int(o*SR),int(o*SR)+len(x)), y[int(o*SR):int(o*SR)+len(x)]+x) for o,x in xs]; return y
lonceng = lambda d, s: np.sin(np.pi*np.clip(T(d)/d,0,1))**s
SFX = {
 'wus': lambda: derau(.42,300,2600)*lonceng(.42,2)*.5, 'pop': lambda: geser(320,900,.09)*np.exp(-T(.09)*22)*.6,
 'debum': lambda: (geser(120,38,.6)+.4*derau(.6,40,300))*np.exp(-T(.6)*7)*.95, 'tetes': lambda: geser(700,1500,.1)*np.exp(-T(.1)*30)*.55,
 'tumbuh': lambda: sela([(i*.06, nada(260*1.122**i,.35,11)*.32) for i in range(7)]+[(0,derau(.6,500,3000)*lonceng(.6,1)*.12)]),
 'langkah': lambda: sela([(i*.27, derau(.09,90,700,i+1)*np.exp(-T(.09)*40)*.55) for i in range(4)]), 'kentongan': lambda: sela([(i*.17, nada(410,.2,26,(1,.6,.3))*.65) for i in range(4)]),
 'denting': lambda: nada(1320,1.3,3.6,(1,.4,.25))*.32, 'kaget': lambda: (nada(233,.9,3.5)+nada(247,.9,3.5)+nada(466,.9,4))*.3,
 'petir': lambda: derau(1.8,30,900)*np.exp(-T(1.8)*2.3)*.95, 'bisik': lambda: derau(1.2,1800,6000)*lonceng(1.2,1)*(.5+.5*np.sin(T(1.2)*42))*.22,
 'geram': lambda: np.sign(geser(70,48,1.1))*.22*lonceng(1.1,1)+derau(1.1,50,350)*lonceng(1.1,1)*.4, 'gong': lambda: sum(np.sin(6.2832*f*T(2.6))*k for f,k in ((98,1),(147,.4),(203,.3),(291,.15)))*np.exp(-T(2.6)*1.5)*.45,
 'motor': lambda: np.sign(np.sin(6.2832*np.cumsum(75+25*np.sin(T(1.2)*3))/SR))*lonceng(1.2,1)*.13+derau(1.2,80,600)*lonceng(1.2,1)*.2, 'kresek': lambda: derau(.35,1500,8000)*np.abs(derau(.35,1,18,4))*.45,
}
def ruang(x, k=.25):
    y = np.copy(x)
    for d, g in ((.029,.5),(.047,.42),(.071,.36),(.113,.28),(.171,.2)): n = int(d*SR); y[n:] += x[:-n]*g*k
    return y
MOOD = {'misteri': (220., [[0,3,7],[-4,0,3],[-7,-4,0],[-5,-1,2]], [0,3,7,10,12], 1.15), 'hangat': (261.6, [[0,4,7],[-3,0,4],[-7,-3,0],[-5,-1,2]], [0,2,4,7,9,12], .95), 'tegang': (146.8, [[0,3,6],[1,4,7],[0,3,6],[-1,2,5]], [0,1,6,7], .55), 'lucu': (293.7, [[0,4,7],[5,9,12],[7,11,14],[0,4,7]], [0,2,4,7,9,12], .5)}
def musik(mood, d, off, s):
    f0, prog, sk, lk = MOOD[mood]; y = np.zeros(int((d+3)*SR)); r = np.random.default_rng(s); L = lk*4; t = off % L * -1; b = int(off // L)
    while t < d:
        for n in prog[b % 4]:
            x = T(L+.6); w = f0/2*2**(n/12); p = (np.sin(6.2832*w*x)+.5*np.sin(6.2832*w*1.004*x)+.18*np.sin(6.2832*w*2*x))*np.minimum(1,x/.7)*np.clip((L+.6-x)/.8,0,1)*.085; i = int(t*SR); j = max(0,-i); m = min(len(y)-max(i,0), len(p)-j)
            if m > 0: y[max(i,0):max(i,0)+m] += p[j:j+m]
        for q in range(8):
            i = int((t+q*lk/2)*SR)
            if i >= 0 and r.random() < (.8 if mood == 'lucu' else .5): p = nada(f0*2*2**(r.choice(sk)/12), 1.3, 4.2, (1,.12,.22))*.13; m = min(len(y)-i, len(p)); y[i:i+m] += p[:m] if m > 0 else 0
        t += L; b += 1
    y = y[:int(d*SR)]; n = min(len(y)//2, int(.35*SR)); y[:n] *= np.linspace(0,1,n); y[len(y)-n:] *= np.linspace(1,0,n); return y
mus = np.zeros(N+SR); efk = np.zeros(N+SR*4); sua = np.zeros(N+SR); S = W['shot']; mood = [s.get('musik') for s in ep['shot']]; now = ep.get('musik','misteri')
for i, m in enumerate(mood): now = m or now; mood[i] = now
i = 0
while i < len(S):
    j = i
    while j+1 < len(S) and mood[j+1] == mood[i]: j += 1
    if mood[i] != 'hening':
        if mood[i] not in MOOD: raise SystemExit(f'musik tidak dikenal: {mood[i]} (pilih {", ".join(MOOD)}, hening)')
        o = int(S[i]['mulai']*SR); y = musik(mood[i], S[j]['selesai']-S[i]['mulai'], S[i]['mulai'], 3); mus[o:o+len(y)] += y
    i = j+1
for i, s in enumerate(ep['shot']):
    d = S[i]['selesai']-S[i]['mulai']; o = int(S[i]['mulai']*SR); w = s.get('waktu', ep.get('waktu','siang')); w = w[-1] if isinstance(w, list) else w; n = int(d*SR); t = np.arange(o, o+n)/SR
    if w == 'malam': b = np.sin(6.2832*4300*t)*(np.sin(6.2832*17*t)>0)*(np.sin(6.2832*.9*t)>-.2)*.012
    elif w in ('pagi','siang'): b = derau(d+.01,200,900,i+1)[:n]*.012
    else: b = derau(d+.01,80,500,i+1)[:n]*.022
    if s.get('partikel') == 'hujan': b = b[:n]+derau(d+.01,900,7000,i+9)[:n]*.07
    sua[o:o+len(b)] += b
    for e in (s.get('sfx') or []):
        e = {'jenis': e} if isinstance(e, str) else e
        if e['jenis'] not in SFX: raise SystemExit(f"shot {i+1}: sfx tidak dikenal {e['jenis']} (pilih {', '.join(SFX)})")
        x = ruang(SFX[e['jenis']]())*e.get('kuat',1); q = o+int(e.get('pada',0)*d*SR); m = min(len(x), len(efk)-q); efk[q:q+m] += x[:m]
mus, efk, sua = mus[:N], efk[:N], sua[:N]
if W.get('narasi'):
    r = subprocess.run(['ffmpeg','-v','error','-i',W['narasi'],'-af','highpass=f=70,loudnorm=I=-17:TP=-2:LRA=9','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout; v = np.frombuffer(r, np.float32).astype(float); nar = np.zeros(N); m = min(N, len(v)); nar[:m] = v[:m]
    n = int(.08*SR); e = np.sqrt(np.convolve(nar**2, np.ones(n)/n, 'same')); duk = 1-.55*np.clip(e/.05,0,1); mix = nar + mus*.55*duk + efk*.5*(.5+.5*duk) + sua
else: mix = mus*1.3 + efk*.8 + sua*1.5
mix = np.tanh(mix*1.05); n = int(.4*SR); mix[-n:] *= np.linspace(1,0,n)
p = subprocess.Popen(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-16:TP=-1.5:LRA=8','-ar',str(SR),'-ac','2',a.o],stdin=subprocess.PIPE); p.communicate(mix.astype(np.float32).tobytes())
if p.returncode: raise SystemExit('ffmpeg gagal menulis audio')
print(f"audio: {a.o} ({N/SR:.1f} dtk, {'dengan' if W.get('narasi') else 'TANPA'} narasi)")
