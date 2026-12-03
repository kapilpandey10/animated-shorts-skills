#!/usr/bin/env python3
"""Scaffold a video project.
usage: python3 new_project.py <proj> --style neon --caption hormozi [--transition auto] [--music auto|none|file] [--mood chill]
       [--voice path/to/voice.mp3] [--fonts-auto script.txt]
styles  : neon flat whiteboard comic minimal retro news paper
captions: hormozi beast karaoke boxed pill oneword typewriter neon minimal comic gradient reveal none
"""
import argparse, json, os, shutil, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
ap = argparse.ArgumentParser(); ap.add_argument('proj')
ap.add_argument('--style', default='neon'); ap.add_argument('--caption', default='hormozi'); ap.add_argument('--transition', default='auto')
ap.add_argument('--music', default='auto'); ap.add_argument('--mood', default='chill'); ap.add_argument('--bpm', type=int, default=100)
ap.add_argument('--voice', default='voice.mp3'); ap.add_argument('--fonts-auto'); ap.add_argument('--caption-y', type=int); ap.add_argument('--caption-size', type=float)
A = ap.parse_args()
os.makedirs(A.proj, exist_ok=True)
shutil.copy(os.path.join(ROOT, 'engine', 'engine.html'), os.path.join(A.proj, 'engine.html'))
if not os.path.exists(os.path.join(A.proj, 'scenes.js')): shutil.copy(os.path.join(ROOT, 'templates', 'scenes.js'), os.path.join(A.proj, 'scenes.js'))
p = os.path.join(A.proj, 'config.json'); cfg = json.load(open(p)) if os.path.exists(p) else {}
cfg.update({'fps': 30, 'style': A.style, 'caption': {'style': A.caption, **({'y': A.caption_y} if A.caption_y else {}), **({'size': A.caption_size} if A.caption_size else {})},
            'transition': A.transition, 'music': A.music, 'musicMood': A.mood, 'bpm': A.bpm, 'musicVolume': 0.12, 'sfx': True, 'sfxVolume': 0.5,
            'voice': A.voice, 'hud': {'progress': True, 'dots': True, 'chip': True}})
json.dump(cfg, open(p, 'w'), indent=2, ensure_ascii=False)
if A.fonts_auto:
    look = A.caption if A.caption in ('hormozi', 'beast', 'comic') else A.style
    subprocess.run([sys.executable, os.path.join(HERE, 'fonts.py'), 'auto', A.fonts_auto, '--look', look, '--out', A.proj])
print('project ready:', os.path.abspath(A.proj)); print(json.dumps(cfg, indent=1, ensure_ascii=False))
