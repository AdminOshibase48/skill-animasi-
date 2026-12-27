#!/usr/bin/env python3
"""Buat waktu.json (durasi shot + waktu tiap kata) dari episode.json.
  python3 waktu.py episode.json                       perkiraan tempo, tanpa suara
  python3 waktu.py episode.json --narasi suara.wav    selaraskan ke jeda di rekaman
  python3 waktu.py episode.json --narasi s.wav --kata kata.json   pakai waktu kata hasil transkripsi
kata.json: [{"word":"di","start":0.1,"end":0.2}, ...] atau keluaran Whisper dengan segments[].words[]"""
import argparse, bisect, difflib, json, os, re, subprocess
ap = argparse.ArgumentParser(); ap.add_argument('episode'); ap.add_argument('--narasi'); ap.add_argument('--kata'); ap.add_argument('-o')
a = ap.parse_args(); ep = json.load(open(a.episode, encoding='utf-8')); out = a.o or os.path.join(os.path.dirname(os.path.abspath(a.episode)), 'waktu.json')
bersih = lambda w: re.sub(r'[^\w]', '', w.lower())
def bobot(w): return max(1, len(re.findall(r'[aiueo]+|\d', w.lower()))) + .55
K = []  # semua kata: shot, teks, bobot, jeda sesudahnya
for i, s in enumerate(ep['shot']):
    for w in s.get('teks', '').split():
        if not bersih(w): continue
        j = 2 if re.search(r'[.!?…]["”]?$', w) else 1 if re.search(r'[,;:]["”]?$', w) else 0
        K.append(dict(i=i, w=w, b=bobot(w), j=j))
if not K: raise SystemExit('Tidak ada teks narasi di episode.')
def durasi(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True,check=True).stdout)
if not a.narasi:
    t = .15; laju = ep.get('sukuPerDetik', 7.6)
    for n, k in enumerate(K):
        k['a'] = t; t += k['b'] / laju; k['b2'] = t; t += (0, .14, .3)[k['j']]
        if n + 1 == len(K) or K[n+1]['i'] != k['i']: t += ep['shot'][k['i']].get('jeda', 0)
    total = t + ep.get('ekor', 1.2)
else:
    D = durasi(a.narasi); log = subprocess.run(['ffmpeg','-hide_banner','-i',a.narasi,'-af','silencedetect=noise=-34dB:d=0.13','-f','null','-'],capture_output=True,text=True).stderr
    A = [max(0,float(x)) for x in re.findall(r'silence_start: (-?[\d.]+)', log)]; B = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
    if len(B) < len(A): B.append(D)
    diam = list(zip(A, B)); suara = []; c = 0
    for x, y in diam:
        if x - c > .04: suara.append((c, x))
        c = y
    if D - c > .04: suara.append((c, D))
    if not suara: raise SystemExit('Rekaman narasi kosong atau terlalu pelan.')
    total = D + ep.get('ekor', 1.0); cocok = False
    if a.kata:
        d = json.load(open(a.kata, encoding='utf-8')); d = [w for s in d['segments'] for w in s.get('words', [])] if isinstance(d, dict) and 'segments' in d else d.get('words', d) if isinstance(d, dict) else d
        m = difflib.SequenceMatcher(None, [bersih(k['w']) for k in K], [bersih(w.get('word', w.get('text', ''))) for w in d], autojunk=False); n = 0
        for x, y, L in m.get_matching_blocks():
            for q in range(L): K[x+q]['a'], K[x+q]['b2'] = float(d[y+q]['start']), float(d[y+q]['end']); n += 1
        cocok = n / len(K) > .6; print(f'{n}/{len(K)} kata cocok dengan transkripsi')
        if cocok:
            q = 0
            while q < len(K):
                if 'a' in K[q]: q += 1; continue
                e = q
                while e < len(K) and 'a' not in K[e]: e += 1
                t0 = K[q-1]['b2'] if q else suara[0][0]; t1 = K[e]['a'] if e < len(K) else suara[-1][1]; s = sum(k['b'] for k in K[q:e]); t = t0
                for k in K[q:e]: k['a'] = t; t += max(.02, t1 - t0) * k['b'] / s; k['b2'] = t
                q = e
        else: [k.pop('a', None) or k.pop('b2', None) for k in K]; [k.pop('b2', None) for k in K]
    if not cocok:
        # waktu bersuara kumulatif <-> waktu asli
        kum = [0]
        for x, y in suara: kum.append(kum[-1] + y - x)
        def asli(v, akhir=False):
            n = (bisect.bisect_left if akhir else bisect.bisect_right)(kum, v) - 1; n = min(max(n, 0), len(suara) - 1); return suara[n][0] + v - kum[n]
        tot = sum(k['b'] for k in K); V = kum[-1]; pas = [0.0]; pred = [0.0]
        for k in K: pred.append(pred[-1] + V * k['b'] / tot)
        # kaitkan akhir frasa ke jeda terdekat, urutan dijaga
        batas = [n + 1 for n, k in enumerate(K[:-1]) if k['j']]; jg = [(kum[n], suara[n][0] - suara[n-1][1]) for n in range(1, len(suara))]
        INF = 1e9; dp = [[INF] * (len(jg) + 1) for _ in range(len(batas) + 1)]; jejak = {}
        for q in range(len(jg) + 1): dp[0][q] = 0
        for n in range(1, len(batas) + 1):
            for q in range(len(jg) + 1):
                best, asal = dp[n-1][q] + (.55 if K[batas[n-1]-1]['j'] == 2 else .22), ('lewat', q)
                if q:
                    if dp[n][q-1] < best: best, asal = dp[n][q-1], ('mundur', q - 1)
                    s = abs(jg[q-1][0] - pred[batas[n-1]]); c = dp[n-1][q-1] + s * .5 - min(.3, jg[q-1][1]) * .5
                    if s < 2.2 and c < best: best, asal = c, ('kait', q - 1)
                dp[n][q] = best; jejak[n, q] = asal
        n, q = len(batas), len(jg); jk = {0: 0.0, len(K): V}
        while n:
            c, q2 = jejak[n, q]
            if c == 'kait': jk[batas[n-1]] = jg[q-1][0]
            if c != 'mundur': n -= 1
            q = q2
        kunci = sorted(jk)
        for x, y in zip(kunci, kunci[1:]):
            s = sum(k['b'] for k in K[x:y]); v = jk[x]; r = max(.01, jk[y] - jk[x])
            for k in K[x:y]: k['a'] = asli(v); v += r * k['b'] / s; k['b2'] = asli(v, True)
        print(f'{len(jk)-2}/{len(batas)} batas frasa terkunci ke jeda rekaman')
hasil = []; mulai = 0
for i, s in enumerate(ep['shot']):
    ks = [k for k in K if k['i'] == i]; lanjut = next((k for k in K if k['i'] > i), None)
    if ks: selesai = max(ks[-1]['b2'], lanjut['a'] - .04) if lanjut else total
    else: selesai = mulai + s.get('durasi', 1)   # shot tanpa teks mengambil waktu dari shot berikutnya
    if i == len(ep['shot']) - 1: selesai = max(total, selesai)
    kata = [dict(k=k['w'], tampil=re.sub(r'^[^\w]+|[^\w?!]+$', '', k['w']), a=round(k['a'], 3), b=round(k['b2'], 3)) for k in ks]
    for x, y in zip(kata, kata[1:] + [None]): x['tahan'] = round(min(y['a'], x['b'] + .35) if y else x['b'] + .25, 3)
    hasil.append(dict(mulai=round(mulai, 3), selesai=round(selesai, 3), kata=kata)); mulai = selesai
total = hasil[-1]['selesai']; json.dump(dict(durasi=round(total, 3), narasi=os.path.abspath(a.narasi) if a.narasi else None, shot=hasil), open(out, 'w', encoding='utf-8'), ensure_ascii=False)
d = [h['selesai'] - h['mulai'] for h in hasil]; print(f'{len(K)} kata, {len(d)} shot, {total:.1f} detik, rata-rata {sum(d)/len(d):.2f} detik per shot')
for i, x in enumerate(d):
    if x > 3.2: print(f'  shot {i+1} panjang ({x:.1f} dtk): pertimbangkan dipecah')
    if x < .55: print(f'  shot {i+1} terlalu kilat ({x:.2f} dtk): gabungkan')
