#!/usr/bin/env python3
"""Use the user's OWN recording: fit phrases.json onto the pauses of the uploaded audio.
usage: python3 align_upload.py phrases.json their_voice.m4a proj [--db -35] [--min-sil 0.25]
Writes proj/voice.wav + proj/timing.json (same format as make_voice.py). Read the printed table and
fix the phrases text if the speaker said something different."""
import argparse, json, re, subprocess, os
ap = argparse.ArgumentParser(); ap.add_argument('phrases'); ap.add_argument('audio'); ap.add_argument('proj')
ap.add_argument('--db', type=float, default=-35); ap.add_argument('--min-sil', type=float, default=0.25)
A = ap.parse_args(); os.makedirs(A.proj, exist_ok=True)
P = json.load(open(A.phrases, encoding='utf8')); out = os.path.join(A.proj, 'voice.wav')
subprocess.run(['ffmpeg','-y','-v','error','-i',A.audio,'-af','highpass=f=80,loudnorm=I=-15:TP=-1.5','-ar','44100','-ac','1',out], check=True)
D = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout)
log = subprocess.run(['ffmpeg','-hide_banner','-i',out,'-af',f'silencedetect=n={A.db}dB:d={A.min_sil}','-f','null','-'],capture_output=True,text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
segs, st = [], 0.0
for a, b in zip(ss, se):
    if a - st > 0.05: segs.append((st, a))
    st = b
if len(se) == len(ss) and D - st > 0.1: segs.append((st, D))
L = lambda p: max(1, len(re.sub(r'\W', '', p[1])))
k = sum(b-a for a, b in segs) / sum(L(p) for p in P); n, m = len(P), len(segs); INF = 1e18
dp = [[INF]*(m+1) for _ in range(n+1)]; bk = [[None]*(m+1) for _ in range(n+1)]; dp[0][0] = 0
for i in range(n+1):
    for j in range(m+1):
        if dp[i][j] >= INF: continue
        for a in range(1, 5):
            for b in range(1, 5):
                if (a > 1 and b > 1) or i+a > n or j+b > m: continue
                c = sum(L(p) for p in P[i:i+a])*k; d = segs[j+b-1][1]-segs[j][0]; cost = (c-d)**2/(d+.5)+.3*(b-1)+.05*(a-1)
                if dp[i][j]+cost < dp[i+a][j+b]: dp[i+a][j+b] = dp[i][j]+cost; bk[i+a][j+b] = (i, j)
i, j, groups = n, m, []
while (i, j) != (0, 0): pi, pj = bk[i][j]; groups.append((pi, i, pj, j)); i, j = pi, pj
words, phr = [], [None]*n
for pi, i, pj, j in reversed(groups):
    s0, e0 = segs[pj][0], segs[j-1][1]; tot = sum(L(p) for p in P[pi:i]); acc = 0
    for q in range(pi, i):
        s = s0 + (e0-s0)*acc/tot; acc += L(P[q]); e = s0 + (e0-s0)*acc/tot
        phr[q] = dict(i=q, scene=P[q][0], text=P[q][2], s=round(s,3), e=round(e,3))
        ws = P[q][2].split(); ll = [max(1, len(re.sub(r'[^\w$%]','',w))) for w in ws]; T = sum(ll); a2 = 0
        for w, l in zip(ws, ll): words.append(dict(w=w, s=round(s+(e-s)*a2/T,3), e=round(s+(e-s)*(a2+l)/T,3), ph=q)); a2 += l
json.dump(dict(duration=round(D+0.2,3), words=words, phrases=phr), open(os.path.join(A.proj,'timing.json'),'w'), ensure_ascii=False)
for p in phr: print(f"{p['s']:6.2f}-{p['e']:6.2f} {p['scene']:10s} {p['text']}")
