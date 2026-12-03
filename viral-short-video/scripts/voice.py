#!/usr/bin/env python3
"""Make the voiceover automatically (when the user has no audio).

usage:
  python3 voice.py script.txt proj/voice.mp3 --engine edge --voice ne-NP-SagarNeural [--rate +8%] [--pitch +0Hz]
  python3 voice.py script.txt proj/voice.mp3 --engine elevenlabs --voice <voice_id>      (env ELEVENLABS_API_KEY)
  python3 voice.py script.txt proj/voice.mp3 --engine openai --voice onyx [--style "energetic, punchy"]  (env OPENAI_API_KEY)
  python3 voice.py script.txt proj/voice.mp3 --engine gtts --lang ne
  python3 voice.py script.txt proj/voice.mp3 --engine say --voice Lekha        (macOS only)
  python3 voice.py --list-voices ne            (edge voices for a language code)

Writes the audio and, when the engine reports timings (edge, elevenlabs), proj/words.json next to it.
Pass that file to align.py with --words for exact caption timing.
<break time="0.8s" /> tags become real pauses for every engine.
Engines: edge (FREE, no key, Microsoft neural voices, 100+ languages incl. Nepali/Hindi) - default
         elevenlabs (best quality, paid key)  openai (good, paid key)  gtts (free, robotic)  say (macOS)
"""
import argparse, asyncio, base64, json, os, re, subprocess, sys, tempfile, urllib.request

ap = argparse.ArgumentParser()
ap.add_argument('script', nargs='?'); ap.add_argument('out', nargs='?')
ap.add_argument('--engine', default='edge', choices=['edge', 'elevenlabs', 'openai', 'gtts', 'say'])
ap.add_argument('--voice'); ap.add_argument('--rate', default='+5%'); ap.add_argument('--pitch', default='+0Hz')
ap.add_argument('--lang', default='ne'); ap.add_argument('--style', default='energetic, punchy, viral short-form narrator')
ap.add_argument('--model'); ap.add_argument('--speed', type=float, default=1.0, help='post speed-up via ffmpeg atempo (e.g. 1.1)')
ap.add_argument('--list-voices')
A = ap.parse_args()

DEFAULT_EDGE = {'ne': 'ne-NP-SagarNeural', 'hi': 'hi-IN-MadhurNeural', 'en': 'en-US-AndrewMultilingualNeural', 'bn': 'bn-BD-PradeepNeural',
                'ur': 'ur-PK-AsadNeural', 'ta': 'ta-IN-ValluvarNeural', 'te': 'te-IN-MohanNeural', 'mr': 'mr-IN-ManoharNeural',
                'gu': 'gu-IN-NiranjanNeural', 'ar': 'ar-SA-HamedNeural', 'es': 'es-MX-JorgeNeural', 'fr': 'fr-FR-HenriNeural',
                'pt': 'pt-BR-AntonioNeural', 'de': 'de-DE-ConradNeural', 'id': 'id-ID-ArdiNeural', 'ja': 'ja-JP-KeitaNeural',
                'ko': 'ko-KR-InJoonNeural', 'zh': 'zh-CN-YunxiNeural', 'si': 'si-LK-SameeraNeural'}

def sh(*cmd): subprocess.run(cmd, check=True, capture_output=True)
def dur(p): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

if A.list_voices is not None:
    import edge_tts
    vs = asyncio.run(edge_tts.list_voices())
    for v in vs:
        if v['Locale'].lower().startswith(A.list_voices.lower()): print(v['ShortName'], v['Gender'])
    sys.exit()

text = open(A.script, encoding='utf8').read().strip()
text = re.sub(r'\[[^\]]{1,40}\]', '', text) if A.engine != 'elevenlabs' else text
# split into chunks at break tags -> [(text, pause_after_seconds)]
chunks = []
for m in re.split(r'(<break[^>]*/>)', text):
    if m.startswith('<break'):
        sec = float(re.search(r'([\d.]+)\s*s', m).group(1)) if re.search(r'([\d.]+)\s*s', m) else 0.5
        if chunks: chunks[-1][1] += sec
    elif m.strip(): chunks.append([re.sub(r'\s+', ' ', m.strip()), 0.0])
tmp = tempfile.mkdtemp()
words_out = os.path.join(os.path.dirname(os.path.abspath(A.out)), 'words.json')

def http(url, body, headers):
    req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', **headers})
    with urllib.request.urlopen(req, timeout=300) as r: return r.read()

def synth_chunk(i, t):
    """returns (path, words[{w,s,e}] or None)"""
    p = os.path.join(tmp, f'c{i}.mp3')
    if A.engine == 'edge':
        import edge_tts
        async def go():
            try: comm = edge_tts.Communicate(t, A.voice or DEFAULT_EDGE.get(A.lang, 'en-US-AndrewMultilingualNeural'), rate=A.rate, pitch=A.pitch, boundary='WordBoundary')
            except TypeError: comm = edge_tts.Communicate(t, A.voice or DEFAULT_EDGE.get(A.lang, 'en-US-AndrewMultilingualNeural'), rate=A.rate, pitch=A.pitch)
            ws = []
            with open(p, 'wb') as f:
                async for ch in comm.stream():
                    if ch['type'] == 'audio': f.write(ch['data'])
                    elif ch['type'] == 'WordBoundary':
                        ws.append(dict(w=ch['text'], s=ch['offset']/1e7, e=(ch['offset']+ch['duration'])/1e7))
            return ws
        return p, asyncio.run(go()) or None
    if A.engine == 'openai':
        key = os.environ['OPENAI_API_KEY']
        audio = http('https://api.openai.com/v1/audio/speech', {'model': A.model or 'gpt-4o-mini-tts', 'voice': A.voice or 'onyx', 'input': t,
                     'instructions': A.style, 'response_format': 'mp3'}, {'Authorization': 'Bearer ' + key})
        open(p, 'wb').write(audio); return p, None
    if A.engine == 'gtts':
        from gtts import gTTS
        gTTS(t, lang=A.lang).save(p); return p, None
    if A.engine == 'say':
        aiff = os.path.join(tmp, f'c{i}.aiff'); sh('say', *(['-v', A.voice] if A.voice else []), '-o', aiff, t); sh('ffmpeg', '-y', '-i', aiff, p); return p, None

if A.engine == 'elevenlabs':
    # one request, break tags kept (ElevenLabs understands them); character timestamps -> words
    key = os.environ['ELEVENLABS_API_KEY']
    vid = A.voice or 'pNInz6obpgDQGcFmaJgB'
    r = json.loads(http(f'https://api.elevenlabs.io/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128',
                        {'text': text, 'model_id': A.model or 'eleven_multilingual_v2',
                         'voice_settings': {'stability': 0.4, 'similarity_boost': 0.8, 'style': 0.5, 'use_speaker_boost': True}},
                        {'xi-api-key': key}))
    raw = os.path.join(tmp, 'el.mp3'); open(raw, 'wb').write(base64.b64decode(r['audio_base64']))
    al = r.get('alignment') or r.get('normalized_alignment'); ws, cur = [], None
    for ch, s, e in zip(al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']):
        if ch.isspace() or ch in '<>':
            if cur: ws.append(cur); cur = None
            continue
        if cur is None: cur = dict(w=ch, s=s, e=e)
        else: cur['w'] += ch; cur['e'] = e
    if cur: ws.append(cur)
    ws = [w for w in ws if not re.match(r'^(break|time=)', w['w'])]
    final, words = raw, ws
else:
    parts, words, offset = [], [], 0.0
    for i, (t, pause) in enumerate(chunks):
        p, ws = synth_chunk(i, t)
        d = dur(p)
        if ws is not None: words += [dict(w=w['w'], s=round(w['s']+offset, 3), e=round(w['e']+offset, 3)) for w in ws]
        parts.append(p); offset += d
        if pause > 0:
            sp = os.path.join(tmp, f's{i}.mp3'); sh('ffmpeg', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(pause), '-c:a', 'libmp3lame', sp)
            parts.append(sp); offset += pause
        print(f'chunk {i+1}/{len(chunks)}  {d:.2f}s', file=sys.stderr)
    lst = os.path.join(tmp, 'l.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts))
    final = os.path.join(tmp, 'all.wav')
    sh('ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ar', '44100', '-ac', '1', final)
    if not words: words = None

# optional speed-up + loudness normalise, write output
af = ['loudnorm=I=-14:TP=-1.5:LRA=11']
if A.speed != 1.0: af.insert(0, f'atempo={A.speed}')
sh('ffmpeg', '-y', '-i', final, '-af', ','.join(af), '-ar', '44100', A.out)
if words:
    if A.speed != 1.0: words = [dict(w=w['w'], s=round(w['s']/A.speed, 3), e=round(w['e']/A.speed, 3)) for w in words]
    json.dump(words, open(words_out, 'w', encoding='utf8'), ensure_ascii=False)
    print(f'wrote {A.out} ({dur(A.out):.1f}s) + {words_out} ({len(words)} word timings)')
else:
    print(f'wrote {A.out} ({dur(A.out):.1f}s); this engine gives no word timings -> align.py will use silence fitting')
