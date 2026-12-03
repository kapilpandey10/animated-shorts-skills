#!/usr/bin/env python3
"""Caption timing for any language.

usage: python3 align.py <script.txt> <voice.(mp3|wav)> <out timing.json> [--words words.json] [--db -35] [--min-sil 0.3]

Produces {duration, words:[{w,s,e,ph}], phrases:[{i,text,s,e}], env:[...], envFps}
- With --words (word boundaries from voice.py / TTS), word times come from the TTS engine (most accurate).
- Without it, phrases are fitted onto the speech segments found by ffmpeg silencedetect (works for any
  language, any human recording); words inside a phrase are spread by character length.
- env = loudness envelope per video frame (0..1) used for the character's lip-sync and 'talk' loops.
Only the Python standard library + ffmpeg/ffprobe are needed.
"""
import re, json, subprocess, sys, argparse, array, math

ap = argparse.ArgumentParser()
ap.add_argument('script'); ap.add_argument('audio'); ap.add_argument('out')
ap.add_argument('--words'); ap.add_argument('--db', type=float, default=-35); ap.add_argument('--min-sil', type=float, default=0.3)
ap.add_argument('--fps', type=int, default=30)
A = ap.parse_args()

PUNCT = ('...', '…', '|', ',', '?', '!', '।', '॥', '.', '؟', '،', '。', '！', '？', '，')
def clean_len(p): return len(re.sub(r'[\s.,?!।॥"“”\'‘’()\-–—:;…؟،。！？，]', '', p))

def get_phrases(txt):
    txt = re.sub(r'<break[^>]*/>', ' | ', txt)
    txt = re.sub(r'\[[^\]]{1,40}\]', ' ', txt)          # [laughs] style audio tags
    parts = re.split(r'(\.\.\.|…|\||[,?!।॥؟،。！？，]|\.(?=\s|$))', txt)
    out, cur = [], ''
    for p in parts:
        if p in PUNCT:
            if p != '|': cur += p
            if cur.strip(): out.append(cur.strip())
            cur = ''
        else: cur += p
    if cur.strip(): out.append(cur.strip())
    return [re.sub(r'\s+', ' ', p) for p in out if clean_len(p)]

def duration(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                                capture_output=True, text=True).stdout.strip())

def envelope(path, fps):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    a = array.array('h'); a.frombytes(raw[:len(raw)//2*2])
    hop = 16000 // fps; env = []
    for i in range(0, len(a), hop):
        seg = a[i:i+hop]
        if not seg: break
        env.append(math.sqrt(sum(x*x for x in seg[::4]) / max(1, len(seg[::4]))) / 32768)
    peak = sorted(env)[int(len(env)*0.98)] if env else 1
    return [round(min(1, v/peak), 3) for v in env] if peak > 0 else env

phrases = get_phrases(open(A.script, encoding='utf8').read())
D = duration(A.audio)
words = []

if A.words:
    # ---- map script words onto TTS word boundaries by cumulative character position
    B = [b for b in json.load(open(A.words, encoding='utf8')) if clean_len(b['w'])]
    bpos, acc = [], 0
    for b in B: bpos.append(acc); acc += clean_len(b['w'])
    NB = acc
    SW = [(w, pi) for pi, p in enumerate(phrases) for w in p.split()]
    NS = max(1, sum(clean_len(w) for w, _ in SW))
    def t_at(q):  # q = char position on the boundary scale
        q = min(max(q, 0), NB - 1e-6)
        lo, hi = 0, len(B) - 1
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if bpos[mid] <= q: lo = mid
            else: hi = mid - 1
        b = B[lo]; L = max(1, clean_len(b['w']))
        return b['s'] + (b['e'] - b['s']) * ((q - bpos[lo]) / L)
    acc = 0
    for w, pi in SW:
        L = clean_len(w)
        s = t_at(acc * NB / NS); e = t_at((acc + max(L, 0.6)) * NB / NS - 0.4)
        words.append(dict(w=w, s=round(s, 3), e=round(max(e, s + 0.08), 3), ph=pi)); acc += L
else:
    # ---- silence-based fitting
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', A.audio, '-af', f'silencedetect=n={A.db}dB:d={A.min_sil}', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]
    se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
    segs, st = [], 0.0
    for a, b in zip(ss, se):
        if a - st > 0.05: segs.append((st, a))
        st = b
    if len(ss) > len(se): pass  # trailing silence to the end
    elif D - st > 0.1: segs.append((st, D))
    if not segs: segs = [(0.0, D)]
    tot = sum(clean_len(p) for p in phrases); k = sum(b - a for a, b in segs) / tot
    P, S = len(phrases), len(segs); INF = 1e18
    dp = [[INF]*(S+1) for _ in range(P+1)]; bk = [[None]*(S+1) for _ in range(P+1)]; dp[0][0] = 0
    for i in range(P+1):
        for j in range(S+1):
            if dp[i][j] >= INF: continue
            for m in range(1, 6):
                for n in range(1, 6):
                    if (m > 1 and n > 1) or i+m > P or j+n > S: continue
                    c = sum(clean_len(p) for p in phrases[i:i+m]) * k; d = segs[j+n-1][1] - segs[j][0]
                    cost = (c - d)**2 / (d + 0.5) + 0.3*(n-1) + 0.05*(m-1)
                    if dp[i][j] + cost < dp[i+m][j+n]: dp[i+m][j+n] = dp[i][j] + cost; bk[i+m][j+n] = (i, j)
    if dp[P][S] >= INF:  # more phrases than segments etc.: fall back to uniform spread
        groups = [(0, P, 0, S)]
    else:
        i, j, groups = P, S, []
        while (i, j) != (0, 0):
            pi, pj = bk[i][j]; groups.append((pi, i, pj, j)); i, j = pi, pj
        groups.reverse()
    for pi, i, pj, j in groups:
        sp = segs[pj:j]; spd = sum(b - a for a, b in sp)
        wl = [(w, pi + n) for n, p in enumerate(phrases[pi:i]) for w in p.split()]
        lens = [max(1, clean_len(w)) for w, _ in wl]; Tt = sum(lens)
        def tmap(f):
            x = f * spd
            for a, b in sp:
                if x <= b - a + 1e-9: return a + x
                x -= b - a
            return sp[-1][1]
        acc = 0
        for (w, ph), l in zip(wl, lens):
            words.append(dict(w=w, s=round(tmap(acc/Tt), 3), e=round(tmap((acc+l)/Tt), 3), ph=ph)); acc += l

lines = []
for idx, p in enumerate(phrases):
    ws = [w for w in words if w['ph'] == idx]
    if ws: lines.append(dict(i=idx, text=p, s=ws[0]['s'], e=ws[-1]['e']))
env = envelope(A.audio, A.fps)
json.dump(dict(duration=round(D, 3), words=words, phrases=lines, env=env, envFps=A.fps), open(A.out, 'w', encoding='utf8'), ensure_ascii=False)
for l in lines: print(f"{l['s']:7.2f}-{l['e']:7.2f}  {l['text']}")
print(f"\n{len(phrases)} phrases, {len(words)} words, duration {D:.2f}s, mode={'tts-words' if A.words else 'silence-fit'}")
