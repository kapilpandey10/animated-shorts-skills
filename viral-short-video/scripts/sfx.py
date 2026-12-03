#!/usr/bin/env python3
"""Sound design with zero assets (pure Python stdlib).

usage:
  python3 sfx.py mix   proj            -> proj/sfx.wav   from proj/cues.json (written by render.js cues)
  python3 sfx.py music proj [--bpm 100] [--mood chill|hype|dark|happy]  -> proj/music.wav (procedural loop, length = voice)
  python3 sfx.py bank  outdir          -> writes every effect as a .wav to preview them
Effects: pop boom whoosh swoosh ding click tick typing cash buzz success scratch boing rise camera
"""
import sys, os, json, math, random, wave, array, argparse, subprocess

SR = 44100
def env_exp(n, k): return [math.exp(-k * i / SR) for i in range(n)]
def noise(n, seed=1): r = random.Random(seed); return [r.uniform(-1, 1) for _ in range(n)]
def lp(x, a):  # one-pole low-pass, a in 0..1 (bigger = brighter)
    y, out = 0.0, []
    for v in x: y += a * (v - y); out.append(y)
    return out
def sweep(f0, f1, dur, shape='sin'):
    n = int(SR * dur); ph = 0.0; out = []
    for i in range(n):
        f = f0 * (f1 / f0) ** (i / n); ph += 2 * math.pi * f / SR
        out.append(math.sin(ph) if shape == 'sin' else (1 if math.sin(ph) > 0 else -1))
    return out
def mul(a, b): return [x * y for x, y in zip(a, b)]
def add(*xs):
    n = max(len(x) for x in xs); o = [0.0] * n
    for x in xs:
        for i, v in enumerate(x): o[i] += v
    return o
def gain(x, g): return [v * g for v in x]
def adsr(n, a=0.005, r=0.2):
    na, nr = int(a * SR), int(r * SR); return [min(1, i / max(1, na)) * min(1, (n - i) / max(1, nr)) for i in range(n)]
def tone(f, dur, k=6, harm=()):
    n = int(SR * dur); e = env_exp(n, k)
    return [e[i] * (math.sin(2*math.pi*f*i/SR) + sum(h[1]*math.sin(2*math.pi*f*h[0]*i/SR) for h in harm)) for i in range(n)]

def make(name):
    if name == 'pop':   n = int(SR*.09); return gain(mul(sweep(900, 260, .09), env_exp(n, 40)), .9)
    if name == 'boom':
        n = int(SR*.7); b = mul(sweep(90, 32, .7), env_exp(n, 6)); nz = mul(lp(noise(n, 3), .05), env_exp(n, 12))
        return gain(add(b, gain(nz, 2.5)), .9)
    if name in ('whoosh', 'swoosh', 'rise'):
        dur = {'whoosh': .5, 'swoosh': .28, 'rise': 1.3}[name]; n = int(SR*dur); x = noise(n, 7); out, y = [], 0.0
        for i, v in enumerate(x):
            p = i / n; a = 0.02 + 0.35 * (math.sin(math.pi * p) if name != 'rise' else p**2)
            y += a * (v - y); out.append(y * (math.sin(math.pi * p) if name != 'rise' else p**1.5))
        return gain(out, 2.2)
    if name == 'ding':  return gain(tone(1318.5, 1.0, 4, ((2, .4), (3, .15))), .5)
    if name == 'click': n = int(SR*.012); return gain(mul(noise(n, 5), env_exp(n, 400)), .8)
    if name == 'tick':  n = int(SR*.02); return gain(mul(sweep(3000, 2000, .02), env_exp(n, 300)), .5)
    if name == 'typing':
        out = [0.0] * int(SR*.7); r = random.Random(9)
        for k in range(9):
            st = int(SR * (k*.075 + r.uniform(0, .02))); c = make('click')
            for i, v in enumerate(c):
                if st+i < len(out): out[st+i] += v * r.uniform(.5, 1)
        return out
    if name == 'cash':
        a = tone(2093, .5, 7, ((1.5, .3),)); b = [0.0]*int(SR*.09) + tone(2637, .8, 5, ((1.5, .3),)); nz = mul(noise(int(SR*.15), 2), env_exp(int(SR*.15), 30))
        return gain(add(a, b, gain(nz, .4)), .45)
    if name == 'buzz':  n = int(SR*.35); return gain(mul(lp(sweep(110, 100, .35, 'sq'), .2), adsr(n, .01, .05)), .45)
    if name == 'success':
        out = []
        for k, f in enumerate((523.25, 659.25, 783.99, 1046.5)): out = add(out, [0.0]*int(SR*k*.08) + tone(f, .5, 6, ((2, .25),)))
        return gain(out, .35)
    if name == 'scratch':
        n = int(SR*.45); x = noise(n, 4); out, y = [], 0.0
        for i, v in enumerate(x):
            p = i/n; a = .05 + .3*abs(math.sin(p*math.pi*3)); y += a*(v-y); out.append(y)
        return gain(mul(out, adsr(n, .01, .1)), 2.5)
    if name == 'boing':
        n = int(SR*.5); ph = 0; out = []
        for i in range(n):
            p = i/n; f = 180 + 260*math.sin(p*math.pi) + 30*math.sin(p*60); ph += 2*math.pi*f/SR; out.append(math.sin(ph)*math.exp(-3*p))
        return gain(out, .6)
    if name == 'camera':
        return add(make('click'), [0.0]*int(SR*.06) + gain(mul(noise(int(SR*.12), 8), env_exp(int(SR*.12), 25)), .4))
    raise KeyError(name)

def write_wav(path, x, sr=SR):
    peak = max(1e-9, max(abs(v) for v in x)); g = min(1.0, 0.89/peak)
    a = array.array('h', (int(max(-1, min(1, v*g))*32767) for v in x))
    with wave.open(path, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(a.tobytes())

def voice_len(proj):
    t = json.load(open(os.path.join(proj, 'timing.json'))); return t['duration']

def cmd_mix(proj):
    cues = json.load(open(os.path.join(proj, 'cues.json'))); D = voice_len(proj) + 1
    out = [0.0] * int(SR * D); cache = {}
    for c in cues:
        nm = c['name']
        if nm not in cache:
            try: cache[nm] = make(nm)
            except KeyError: print('unknown sfx', nm); cache[nm] = []
        st = int(max(0, c['t']) * SR); g = c.get('vol', 1)
        for i, v in enumerate(cache[nm]):
            j = st + i
            if j >= len(out): break
            out[j] += v * g
    # soft limiter
    out = [math.tanh(v * 1.2) for v in out]
    write_wav(os.path.join(proj, 'sfx.wav'), out); print(f'sfx.wav: {len(cues)} cues')

MOODS = {'chill': ([57, 53, 48, 55], 'tri'), 'hype': ([45, 45, 48, 43], 'saw'), 'dark': ([45, 41, 43, 40], 'saw'), 'happy': ([48, 55, 57, 53], 'tri')}
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def cmd_music(proj, bpm, mood):
    sr = 22050; beat = 60 / bpm; bar = int(sr * beat * 4); roots, wav = MOODS.get(mood, MOODS['chill']); loop = []
    r = random.Random(5)
    for b, root in enumerate(roots):
        x = [0.0] * bar
        def put(st, sig):
            for i, v in enumerate(sig):
                if st + i < bar: x[st + i] += v
        for k in range(4):  # kick on 1 and 3 (+ "and of 3" for hype), snare 2 and 4, hats 8ths
            st = int(k * beat * sr)
            if k in (0, 2): put(st, [math.sin(2*math.pi*(50+90*math.exp(-i/sr*30))*i/sr)*math.exp(-i/sr*9)*0.9 for i in range(int(sr*.35))])
            if k in (1, 3): put(st, [r.uniform(-1, 1)*math.exp(-i/sr*18)*0.35 for i in range(int(sr*.2))])
            for h in range(2): put(st + int(h*beat*sr/2), [r.uniform(-1, 1)*math.exp(-i/sr*90)*0.12 for i in range(int(sr*.05))])
            # bass
            f = midi(root - 12); put(st, [(math.sin(2*math.pi*f*i/sr) * 0.35) * min(1, i/200) * math.exp(-i/sr*2.5) for i in range(int(beat*sr))])
        # chord pad / pluck (root, +3/4, +7, +12)
        third = 3 if mood in ('chill', 'dark') else 4
        for n in (root, root+third, root+7, root+12):
            f = midi(n)
            for k in range(0, 8):
                st = int(k * beat * sr / 2)
                if r.random() < (0.55 if mood != 'hype' else 0.7):
                    def osc(i):
                        p = (f*i/sr) % 1
                        return (4*abs(p-.5)-1) if wav == 'tri' else (2*p-1)*0.5
                    put(st, [osc(i)*0.06*math.exp(-i/sr*5) for i in range(int(sr*.4))])
        loop += x
    D = voice_len(proj) + 1; n = int(D * sr); out = [loop[i % len(loop)] for i in range(n)]
    fade = sr * 2
    for i in range(fade): out[-1 - i] *= i / fade
    write_wav(os.path.join(proj, 'music.wav'), [math.tanh(v) for v in out], sr); print(f'music.wav: {D:.1f}s {bpm}bpm {mood}')

ap = argparse.ArgumentParser(); ap.add_argument('cmd'); ap.add_argument('proj'); ap.add_argument('--bpm', type=int, default=100); ap.add_argument('--mood', default='chill')
A = ap.parse_args()
if A.cmd == 'mix': cmd_mix(A.proj)
elif A.cmd == 'music': cmd_music(A.proj, A.bpm, A.mood)
elif A.cmd == 'bank':
    os.makedirs(A.proj, exist_ok=True)
    for nm in 'pop boom whoosh swoosh ding click tick typing cash buzz success scratch boing rise camera'.split(): write_wav(os.path.join(A.proj, nm + '.wav'), make(nm))
    print('ok')
