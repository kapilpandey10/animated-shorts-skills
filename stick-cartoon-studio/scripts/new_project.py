#!/usr/bin/env python3
"""Scaffold a stick-cartoon video project.
usage: python3 new_project.py proj [--headline "<b>GOLD</b> & SILVER: what's next? 🤔"] [--caption classic] [--music auto] [--mood happy] [--bpm 112]
Copies the engine (+characters, backgrounds, fonts) and the example scenes.js / phrases.json into proj/."""
import argparse, json, os, shutil
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(H)
ap = argparse.ArgumentParser(); ap.add_argument('proj'); ap.add_argument('--headline', default=''); ap.add_argument('--caption', default='classic')
ap.add_argument('--music', default='auto'); ap.add_argument('--mood', default='happy'); ap.add_argument('--bpm', type=int, default=112)
A = ap.parse_args(); os.makedirs(A.proj, exist_ok=True)
shutil.copy(os.path.join(ROOT,'engine','stick-engine.html'), os.path.join(A.proj,'engine.html'))
for f in ('characters.js','backgrounds.js'): shutil.copy(os.path.join(ROOT,'engine',f), os.path.join(A.proj,f))
shutil.copytree(os.path.join(ROOT,'engine','fonts'), os.path.join(A.proj,'fonts'), dirs_exist_ok=True)
for f in ('scenes.js','phrases.json'):
    if not os.path.exists(os.path.join(A.proj,f)): shutil.copy(os.path.join(ROOT,'templates',f), os.path.join(A.proj,f))
cfg = {'fps':30,'headline':A.headline or False,'caption':{'style':A.caption},'voice':'voice.wav','music':A.music,'musicMood':A.mood,'bpm':A.bpm,'musicVolume':0.13,'sfx':True,'sfxVolume':0.45}
json.dump(cfg, open(os.path.join(A.proj,'config.json'),'w'), indent=2, ensure_ascii=False); print('ready:', os.path.abspath(A.proj))
