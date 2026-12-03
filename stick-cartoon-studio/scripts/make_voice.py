#!/usr/bin/env python3
"""Make the voiceover phrase by phrase -> exact caption/scene timing.

usage: python3 make_voice.py phrases.json proj [--engine edge|elevenlabs|openai|gtts|say|flite] [--voice NAME] [--rate +8%] [--tempo 1.0]

phrases.json = [[scene_id, "text the voice SAYS", "text the captions SHOW", pause_after_seconds], ...]
  (say "fifty six hundred dollars", show "$5,600"; same scene_id for consecutive phrases of one scene)
writes proj/voice.wav + proj/timing.json {duration, words[], phrases[{i,scene,text,s,e}]}
Engines: edge = free Microsoft neural voices (pip install edge-tts, internet) - best free choice
         elevenlabs (ELEVENLABS_API_KEY) / openai (OPENAI_API_KEY) = premium
         gtts (pip install gTTS) / say (macOS) / flite (ffmpeg built-in, offline, robotic - last resort)
"""
import argparse, asyncio, json, os, re, subprocess, sys, tempfile, urllib.request, base64
ap = argparse.ArgumentParser(); ap.add_argument('phrases'); ap.add_argument('proj')
ap.add_argument('--engine', default='edge'); ap.add_argument('--voice'); ap.add_argument('--rate', default='+8%')
ap.add_argument('--tempo', type=float, default=1.0, help='extra speed-up for any engine (1.1 = 10%% faster)')
ap.add_argument('--style', default='funny, energetic, conversational narrator'); ap.add_argument('--lang', default='en')
A = ap.parse_args(); os.makedirs(A.proj, exist_ok=True); tmp = tempfile.mkdtemp()
P = json.load(open(A.phrases, encoding='utf8'))
def sh(*c): subprocess.run(c, check=True, capture_output=True)
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def http(url, body, headers):
    r = urllib.request.Request(url, data=json.dumps(body).encode(), headers={'Content-Type':'application/json', **headers})
    return urllib.request.urlopen(r, timeout=300).read()
def synth(i, text):
    out = os.path.join(tmp, f'raw{i}.wav'); words = None
    if A.engine == 'edge':
        import edge_tts
        mp3 = os.path.join(tmp, f'raw{i}.mp3')
        async def go():
            try: c = edge_tts.Communicate(text, A.voice or 'en-US-AndrewMultilingualNeural', rate=A.rate, boundary='WordBoundary')
            except TypeError: c = edge_tts.Communicate(text, A.voice or 'en-US-AndrewMultilingualNeural', rate=A.rate)
            ws = []
            with open(mp3, 'wb') as f:
                async for ch in c.stream():
                    if ch['type'] == 'audio': f.write(ch['data'])
                    elif ch['type'] == 'WordBoundary': ws.append((ch['offset']/1e7, (ch['offset']+ch['duration'])/1e7))
            return ws
        words = asyncio.run(go()); sh('ffmpeg','-y','-i',mp3,'-ar','44100','-ac','1',out)
    elif A.engine == 'elevenlabs':
        r = json.loads(http(f"https://api.elevenlabs.io/v1/text-to-speech/{A.voice or 'pNInz6obpgDQGcFmaJgB'}/with-timestamps?output_format=mp3_44100_128",
            {'text': text, 'model_id': 'eleven_multilingual_v2'}, {'xi-api-key': os.environ['ELEVENLABS_API_KEY']}))
        mp3 = os.path.join(tmp, f'raw{i}.mp3'); open(mp3,'wb').write(base64.b64decode(r['audio_base64'])); sh('ffmpeg','-y','-i',mp3,'-ar','44100','-ac','1',out)
    elif A.engine == 'openai':
        mp3 = os.path.join(tmp, f'raw{i}.mp3'); open(mp3,'wb').write(http('https://api.openai.com/v1/audio/speech',
            {'model':'gpt-4o-mini-tts','voice':A.voice or 'ash','input':text,'instructions':A.style,'response_format':'mp3'},{'Authorization':'Bearer '+os.environ['OPENAI_API_KEY']}))
        sh('ffmpeg','-y','-i',mp3,'-ar','44100','-ac','1',out)
    elif A.engine == 'gtts':
        from gtts import gTTS; mp3 = os.path.join(tmp, f'raw{i}.mp3'); gTTS(text, lang=A.lang).save(mp3); sh('ffmpeg','-y','-i',mp3,'-ar','44100','-ac','1',out)
    elif A.engine == 'say':
        aiff = os.path.join(tmp, f'raw{i}.aiff'); sh('say', *(['-v',A.voice] if A.voice else []), '-o', aiff, text); sh('ffmpeg','-y','-i',aiff,'-ar','44100','-ac','1',out)
    elif A.engine == 'flite':
        tf = os.path.join(tmp, f't{i}.txt'); open(tf,'w').write(text)
        sh('ffmpeg','-y','-f','lavfi','-i',f'flite=textfile={tf}:voice={A.voice or "slt"}','-ar','44100','-ac','1',out)
    else: sys.exit('unknown engine')
    # trim silence at both ends, optional tempo
    fin = os.path.join(tmp, f'p{i}.wav'); af = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    if A.tempo != 1.0: af = f'atempo={A.tempo},' + af
    sh('ffmpeg','-y','-i',out,'-af',af,'-ar','44100','-ac','1',fin); return fin, words
parts, phr, words, t = [], [], [], 0.25
sil = lambda d, n: (sh('ffmpeg','-y','-f','lavfi','-i','anullsrc=r=44100:cl=mono','-t',str(d),n), n)[1]
parts.append(sil(0.25, os.path.join(tmp,'s0.wav')))
for i, (scene, say, show, gap) in enumerate(P):
    f, wb = synth(i, say); d = dur(f); phr.append(dict(i=i, scene=scene, text=show, s=round(t,3), e=round(t+d,3)))
    ws = show.split(); L = [max(1, len(re.sub(r'[^\w$%]', '', w))) for w in ws]; T = sum(L); acc = 0
    for w, l in zip(ws, L):
        words.append(dict(w=w, s=round(t+d*acc/T,3), e=round(t+d*(acc+l)/T,3), ph=i)); acc += l
    parts.append(f); t += d
    if gap > 0: parts.append(sil(gap, os.path.join(tmp, f'g{i}.wav'))); t += gap
    print(f'{phr[-1]["s"]:6.2f}-{phr[-1]["e"]:6.2f} {scene:10s} {show}')
lst = os.path.join(tmp, 'l.txt'); open(lst,'w').write(''.join(f"file '{p}'\n" for p in parts))
sh('ffmpeg','-y','-f','concat','-safe','0','-i',lst,'-af','highpass=f=80,loudnorm=I=-15:TP=-1.5','-ar','44100',os.path.join(A.proj,'voice.wav'))
D = dur(os.path.join(A.proj,'voice.wav'))
json.dump(dict(duration=round(D+0.4,3), words=words, phrases=phr), open(os.path.join(A.proj,'timing.json'),'w'), ensure_ascii=False)
print(f'\nvoice.wav {D:.1f}s  ->  timing.json ({len(phr)} phrases). Keep Reels under 60 s: shorten text or use --tempo 1.1')
