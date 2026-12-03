#!/usr/bin/env python3
"""Fonts for every script + every viral look (free Google Fonts, OFL).

usage:
  python3 fonts.py detect script.txt                       -> prints script code (deva, latn, beng, arab, taml, ...)
  python3 fonts.py list [--script deva]                    -> catalogue
  python3 fonts.py auto script.txt --look hormozi --out proj   -> downloads display/body/caption fonts into proj/fonts and
                                                              writes the "fonts" block into proj/config.json
  python3 fonts.py get "Baloo 2" 800 --out proj/fonts      -> one family/weight
  python3 fonts.py set proj --display "Anton" --caption "Montserrat:900" --body "Inter:500"   (download + config)
Download uses the Google Fonts CSS API, which hands TTF links to simple clients. Needs internet.
If offline, point config.json fonts at local .ttf files instead (any bold font that covers the script).
"""
import sys, os, re, json, argparse, urllib.request, urllib.parse

# ---- catalogue: script -> {role: [(family, weight), ...]}  (first = default)
CATALOG = {
 'latn': {'display': [('Anton',400),('Bebas Neue',400),('Montserrat',900),('Archivo Black',400),('Luckiest Guy',400),('Bangers',400),('Poppins',800),('Oswald',700),('Rubik',900),('Lilita One',400),('Titan One',400),('Fredoka',700),('Permanent Marker',400),('Press Start 2P',400),('Monoton',400),('Bungee',400),('Russo One',400),('Black Ops One',400),('Righteous',400),('Paytone One',400)],
          'body': [('Inter',600),('Poppins',500),('Montserrat',600),('DM Sans',600),('Nunito',700),('Space Grotesk',600),('Caveat',700),('Patrick Hand',400),('VT323',400),('IBM Plex Mono',500)]},
 'deva': {'display': [('Poppins',800),('Baloo 2',800),('Mukta',800),('Hind',700),('Teko',600),('Rajdhani',700),('Khand',700),('Yatra One',400),('Rozha One',400),('Kalam',700),('Amita',700),('Sarpanch',800),('Palanquin Dark',600),('Tiro Devanagari Hindi',400),('Martel',800),('Eczar',800),('Karma',700),('Laila',700),('Kurale',400),('Gotu',400),('Noto Sans Devanagari',800)],
          'body': [('Mukta',600),('Hind',500),('Poppins',500),('Noto Sans Devanagari',600),('Kalam',400),('Khula',600)]},
 'beng': {'display': [('Baloo Da 2',800),('Hind Siliguri',700),('Galada',400),('Noto Sans Bengali',800),('Atma',700),('Mina',700)],'body': [('Hind Siliguri',500),('Noto Sans Bengali',600)]},
 'arab': {'display': [('Lalezar',400),('Cairo',900),('Changa',800),('Reem Kufi',700),('Tajawal',900),('Noto Nastaliq Urdu',700),('Amiri',700)],'body': [('Cairo',600),('Tajawal',500),('Noto Naskh Arabic',600)]},
 'taml': {'display': [('Baloo Thambi 2',800),('Mukta Malar',800),('Catamaran',900),('Hind Madurai',700)],'body': [('Mukta Malar',600),('Catamaran',600)]},
 'telu': {'display': [('Baloo Tammudu 2',800),('Ramabhadra',400),('Mandali',400)],'body': [('Mandali',400),('Noto Sans Telugu',600)]},
 'gujr': {'display': [('Baloo Bhai 2',800),('Hind Vadodara',700)],'body': [('Hind Vadodara',500)]},
 'guru': {'display': [('Baloo Paaji 2',800),('Mukta Mahee',800)],'body': [('Mukta Mahee',600)]},
 'knda': {'display': [('Baloo Tamma 2',800),('Noto Sans Kannada',800)],'body': [('Noto Sans Kannada',600)]},
 'mlym': {'display': [('Baloo Chettan 2',800),('Manjari',700)],'body': [('Manjari',400)]},
 'sinh': {'display': [('Noto Sans Sinhala',800),('Abhaya Libre',800)],'body': [('Noto Sans Sinhala',600)]},
 'thai': {'display': [('Kanit',800),('Prompt',800),('Mitr',600)],'body': [('Prompt',500),('Sarabun',600)]},
 'cyrl': {'display': [('Rubik',900),('Russo One',400),('Montserrat',900),('Oswald',700)],'body': [('Inter',600),('Rubik',500)]},
 'jpan': {'display': [('Dela Gothic One',400),('Zen Maru Gothic',900),('Noto Sans JP',900),('Mochiy Pop One',400)],'body': [('Noto Sans JP',600)]},
 'kore': {'display': [('Black Han Sans',400),('Do Hyeon',400),('Noto Sans KR',900),('Jua',400)],'body': [('Noto Sans KR',600)]},
 'hans': {'display': [('ZCOOL KuaiLe',400),('Noto Sans SC',900),('ZCOOL QingKe HuangYou',400)],'body': [('Noto Sans SC',600)]},
}
# ---- look -> preferred display family per script (falls back to the script default)
LOOKS = {
 'hormozi':  {'latn': ('Montserrat',900), 'deva': ('Poppins',800)},
 'beast':    {'latn': ('Luckiest Guy',400), 'deva': ('Baloo 2',800)},
 'comic':    {'latn': ('Bangers',400), 'deva': ('Baloo 2',800)},
 'whiteboard': {'latn': ('Permanent Marker',400), 'deva': ('Kalam',700), 'body': {'latn': ('Patrick Hand',400), 'deva': ('Kalam',400)}},
 'retro':    {'latn': ('Press Start 2P',400), 'deva': ('Teko',600), 'body': {'latn': ('VT323',400)}},
 'news':     {'latn': ('Oswald',700), 'deva': ('Khand',700)},
 'minimal':  {'latn': ('Inter',800), 'deva': ('Mukta',800)},
 'flat':     {'latn': ('Fredoka',700), 'deva': ('Baloo 2',800)},
 'neon':     {'latn': ('Bebas Neue',400), 'deva': ('Rajdhani',700)},
 'paper':    {'latn': ('Lilita One',400), 'deva': ('Yatra One',400)},
 'cinematic': {'latn': ('Bebas Neue',400), 'deva': ('Rozha One',400)},
}
RANGES = [('deva', 0x0900, 0x097F), ('beng', 0x0980, 0x09FF), ('guru', 0x0A00, 0x0A7F), ('gujr', 0x0A80, 0x0AFF), ('taml', 0x0B80, 0x0BFF),
          ('telu', 0x0C00, 0x0C7F), ('knda', 0x0C80, 0x0CFF), ('mlym', 0x0D00, 0x0D7F), ('sinh', 0x0D80, 0x0DFF), ('thai', 0x0E00, 0x0E7F),
          ('arab', 0x0600, 0x06FF), ('cyrl', 0x0400, 0x04FF), ('jpan', 0x3040, 0x30FF), ('kore', 0xAC00, 0xD7AF), ('hans', 0x4E00, 0x9FFF)]

def detect(text):
    counts = {}
    for ch in text:
        o = ord(ch)
        for code, a, b in RANGES:
            if a <= o <= b: counts[code] = counts.get(code, 0) + 1
    return max(counts, key=counts.get) if counts else 'latn'

def download(family, weight, outdir):
    os.makedirs(outdir, exist_ok=True)
    fn = os.path.join(outdir, re.sub(r'\W+', '', family) + f'-{weight}.ttf')
    if os.path.exists(fn): return fn
    for w in (weight, 400):
        url = 'https://fonts.googleapis.com/css2?family=' + urllib.parse.quote(family) + (f':wght@{w}' if w != 400 else '')
        try:
            css = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'curl/8'}), timeout=30).read().decode()
        except Exception as e:
            css = ''
        m = re.findall(r'src:\s*url\((https://[^)]+)\)', css)
        if m:
            urllib.request.urlretrieve(m[0], fn)
            return fn
    raise SystemExit(f'could not download {family} {weight} (offline? wrong name?)')

def parse(spec):
    fam, _, w = spec.partition(':'); return fam, int(w or 400)

def write_cfg(proj, fonts):
    p = os.path.join(proj, 'config.json'); cfg = json.load(open(p)) if os.path.exists(p) else {}
    cfg['fonts'] = {k: os.path.abspath(v) for k, v in fonts.items()}; json.dump(cfg, open(p, 'w'), indent=2, ensure_ascii=False)
    print('config.json fonts ->', cfg['fonts'])

ap = argparse.ArgumentParser(); sub = ap.add_subparsers(dest='cmd')
a = sub.add_parser('detect'); a.add_argument('file')
a = sub.add_parser('list'); a.add_argument('--script')
a = sub.add_parser('auto'); a.add_argument('file'); a.add_argument('--look', default='hormozi'); a.add_argument('--out', required=True)
a = sub.add_parser('get'); a.add_argument('family'); a.add_argument('weight', type=int, nargs='?', default=700); a.add_argument('--out', default='fonts')
a = sub.add_parser('set'); a.add_argument('proj'); a.add_argument('--display'); a.add_argument('--caption'); a.add_argument('--body')
A = ap.parse_args()

if A.cmd == 'detect': print(detect(open(A.file, encoding='utf8').read()))
elif A.cmd == 'list':
    for sc, roles in CATALOG.items():
        if A.script and sc != A.script: continue
        print(f'[{sc}]'); [print(f'  {r:8s} ' + ', '.join(f'{f}:{w}' for f, w in fl)) for r, fl in roles.items()]
    print('\nlooks:', ', '.join(LOOKS))
elif A.cmd == 'get': print(download(A.family, A.weight, A.out))
elif A.cmd == 'auto':
    sc = detect(open(A.file, encoding='utf8').read()); look = LOOKS.get(A.look, {})
    disp = look.get(sc) or CATALOG.get(sc, CATALOG['latn'])['display'][0]
    body = (look.get('body') or {}).get(sc) or CATALOG.get(sc, CATALOG['latn'])['body'][0]
    out = os.path.join(A.out, 'fonts')
    fonts = {'display': download(*disp, out), 'body': download(*body, out)}; fonts['caption'] = fonts['display']
    if sc != 'latn':  # Latin fallback for English words inside a non-Latin script
        lat = LOOKS.get(A.look, {}).get('latn') or CATALOG['latn']['display'][0]; fonts['latin'] = download(*lat, out)
    print('script:', sc, '| look:', A.look); write_cfg(A.out, fonts)
elif A.cmd == 'set':
    out = os.path.join(A.proj, 'fonts'); cfgp = os.path.join(A.proj, 'config.json')
    cur = (json.load(open(cfgp)).get('fonts', {}) if os.path.exists(cfgp) else {})
    for role in ('display', 'caption', 'body'):
        spec = getattr(A, role)
        if spec: cur[role] = download(*parse(spec), out)
    write_cfg(A.proj, cur)
else: ap.print_help()
