---
name: stick-cartoon-studio
description: Make funny, viral 2D stick-figure cartoon videos (Instagram Reels, TikTok, YouTube Shorts; also exports 4:5, 1:1 and 16:9) in the flat "explainer cartoon" style — white round-head characters, muted flat backgrounds, bold subtitles. Includes a 35-character cast (man, woman, husband, wife, boy, girl, baby, teens, grandpa, grandma, professions, Nepali/South-Asian outfits, hijab, turban...) where every outfit, hair, hat, skin tone and accessory is set by JSON, 22 locations, 18 expressions, 25+ poses, 11 subtitle styles, AI or uploaded voice, auto music and sound effects. Use for any topic: finance, news, tips, stories, comedy skits.
---

# Stick Cartoon Studio

Turns a topic into a ≤60 s vertical cartoon where every gag lands on the exact spoken word.
Look: flat muted colours, thick dark outlines, white stick characters with round heads (like popular
viral explainer cartoons — but every character here is original; never copy a real channel's mascot).

```
stick-cartoon-studio/
  SKILL.md                        <- workflow (this file)
  reference/characters.md         character JSON spec: every body, hair, outfit, hat, accessory + family recipes
  reference/animation.md          scene API: person(), poses, expressions, props, labels, camera, timing helpers
  reference/backgrounds.md        22 locations + how to draw a new one
  reference/subtitles.md          11 subtitle styles, headline bar, placement
  reference/audio.md              voices (AI or uploaded), music moods, 15 sound effects, levels
  reference/formats.md            9:16 / 4:5 / 1:1 / 16:9 exports + Instagram safe zones
  reference/script-writing.md     funny-explainer formulas, hooks, joke patterns, facts & disclaimers
  engine/stick-engine.html        renderer (never edit per video)
  engine/characters.js            rig + wardrobe + CAST presets (add new presets here)
  engine/backgrounds.js           BG library (add new locations here)
  engine/fonts/                   Montserrat (OFL)
  templates/phrases.json          example script split into scenes (Gold & Silver Reel)
  templates/scenes.js             example animation for it (11 scenes, 58 s)
  examples/*.jpg                  cast / wardrobe / expressions+poses galleries, sample frames
  scripts/new_project.py make_voice.py align_upload.py render.js sfx.py build.sh reformat.sh
```

## Requirements
`ffmpeg` (+ffprobe), `python3`, `node` 18+ with `npm i playwright && npx playwright install chromium`
(or `playwright-core` + `CHROME_PATH`). Free AI voice: `pip install edge-tts`. Colour emoji font for 🎄🤔 etc.

## Step 1 — Intake (ask in ONE message, show defaults, accept "you choose")
1. **Topic, angle, audience, language** — and is it factual (finance/news/health)? [funny explainer, English]
2. **Voice**: upload your own recording, or AI voice? male/female, accent [AI · edge `en-US-AndrewMultilingualNeural`]
3. **Main character & cast**: name + look (or "design it for me") [Bob, preset `bob`]
4. **Subtitle style** [classic] · **headline bar text** [auto from topic] · **music** auto/none/file [auto, mood fits topic]
5. **Length** [45–60 s] and **format** [9:16 Reel; offer 4:5 / 1:1 / 16:9 exports]

## Step 2 — Research + script (factual topics MUST be researched)
- For anything about prices, news, laws, health, people: search current sources first; put real numbers in the
  script; round them; never invent figures. Finance → end with "Not financial advice" as a joke beat.
- Read `reference/script-writing.md`. 120–150 words for 60 s. One gag per scene, a scene every 3–7 s.
- Write `phrases.json`: `[scene_id, "spoken text", "caption text", pause_after]`. Spoken text spells numbers
  as words ("fifty six hundred dollars"); caption shows "$5,600". Consecutive phrases share a scene_id.
- Show the script to the user before voicing when they are present.

## Step 3 — Project + voice
```bash
python3 scripts/new_project.py proj --headline "<b>GOLD</b> &amp; SILVER: what's next? 🤔" --caption classic --mood happy
cp my_phrases.json proj/phrases.json
# AI voice, one take per phrase -> exact timing:
python3 scripts/make_voice.py proj/phrases.json proj --engine edge --voice en-US-AndrewMultilingualNeural --rate +8%
# OR the user's own recording:
python3 scripts/align_upload.py proj/phrases.json their_voice.m4a proj
```
Both write `proj/voice.wav` + `proj/timing.json`. Over 60 s? Trim words or add `--tempo 1.1`.
No internet? `--engine flite` works offline but sounds robotic — tell the user and offer a re-voice later
(re-run make_voice/align_upload, then build again; scenes re-time automatically).

## Step 4 — Direct the cartoon: write `proj/scenes.js`
Read `reference/animation.md` and `reference/characters.md`; start from `templates/scenes.js`.
- One `scene('id',0,(g,sc)=>{…})` per scene_id: a background `G(g,BG.shop())`, 1–4 people, 1–4 props/labels.
- Times only from words: `P(i)`, `PE(i)`, `WF(i,'word')`. Never type seconds.
- Each scene: **an action** (walk in, fall, run, jump), **a reaction** (expression change on the punch word),
  **a label/stamp** with the key number ("$3,600", "-30%", "NOT FINANCIAL ADVICE"), and **a sound accent**.
- Design characters with JSON (`person(g,{preset:'wife',top:{type:'saree',color:'#1E88E5'}},{…})`), keep the
  hero identical across scenes. Families: husband/wife/kids/grandparents presets; dress them for the culture.
- Keep the action in y 330–1200; subtitles sit at y≈1262; headline bar at y≈236 (below Instagram's top UI).
- No real logos, brand mascots or real people's likeness; product names as plain text are fine.

## Step 5 — Preview, render, export
```bash
node scripts/render.js proj stills 1 5 10 15 20 25 30 35 40 45 50 55   # -> proj/preview/sheet.jpg — LOOK at it
PREVIEW_SECONDS=10 scripts/build.sh proj proj/draft.mp4                 # optional quick draft with sound
scripts/build.sh proj final_9x16.mp4                                     # full render + voice + music + sfx
scripts/reformat.sh final_9x16.mp4 final_16x9.mp4 16:9                    # also 4:5 and 1:1
```
Check stills for: labels colliding with the headline or each other, people cut by the frame edge, text
overflowing, a scene with nothing moving. Verify the MP4 (1080x1920, ≤60 s, has audio) and grab 4 frames.

## Step 6 — Deliver
Save next to the user's files. Give: the MP4, a cover frame (`render.js proj stills <best t>`), an Instagram
caption (hook line + 3 bullet facts + "Not financial advice" if money + CTA + 8–12 hashtags), 2 pinned-comment
ideas, and the sources used for any facts. Offer: re-voice with their own voice, other formats, part 2.

## config.json
`headline` (HTML or false) · `caption:{style,y,size,highlight}` · `voice` · `music` (auto|none|file) · `musicMood`
(chill|hype|dark|happy) · `bpm` · `musicVolume` 0.13 · `sfx` true · `sfxVolume` 0.45 · `fps` 30 · `fonts:{display,caption}` (optional .ttf).
