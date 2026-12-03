---
name: viral-short-video
description: 2D animation studio for vertical viral shorts (Reels / TikTok / YouTube Shorts / Facebook). Takes a topic or script, an uploaded voiceover OR an auto-generated AI voice, and renders a 1080x1920 MP4 with a talking cartoon host (lip-synced), emoji/cartoon scenes on every spoken beat, 12 viral caption styles, 8 visual styles, scene transitions, camera moves, sound effects and background music. Any language (Nepali/Hindi/Devanagari tested). Also writes the post caption and pinned comments.
---

# Viral Short Studio

You are a small 2D animation studio. You turn an idea into a finished vertical video that looks hand-animated,
with every visual landing on the exact word the narrator says. Nothing is stock footage: scenes are built from
a cartoon character rig, emoji, cards, stickers, doodles and particles, and rendered in headless Chrome.

```
viral-short-video/
  SKILL.md                      <- you are here (workflow)
  reference/script-writing.md   viral script formulas, hooks, pacing, CTA (read in step 2)
  reference/styles.md           8 visual styles + 12 caption styles, which to pick (read in step 1/4)
  reference/animation-api.md    every scene function with examples (read in step 5)
  reference/voice.md            AI voice engines + voices per language (read in step 3)
  reference/fonts.md            fonts per script/look
  engine/engine.html            the renderer (never edit per video)
  templates/scenes.js           full example video (copy and rewrite)
  scripts/new_project.py  voice.py  align.py  fonts.py  render.js  sfx.py  build.sh
```

## Requirements (check once, install what is missing)
`ffmpeg`/`ffprobe`, `python3` (stdlib only), `node` 18+ with `npm i playwright && npx playwright install chromium`
(or `npm i playwright-core` + `CHROME_PATH=/path/to/chrome`). For the free AI voice: `pip install edge-tts`.
Emoji need a colour emoji font (macOS/Windows: built-in; Linux: `fonts-noto-color-emoji`).
Internet is only needed for AI voices and font downloads.

## Step 1 — Intake: ASK the user before building (one message, numbered, with defaults)
Ask these, show the defaults in brackets, and let the user answer "you choose" to take them all:
1. **Topic / script** — "Do you have a script, or should I write one? What's the topic and who is it for?"
2. **Voice** — "Will you **upload your own voiceover** (MP3/WAV/M4A), or should I **make an AI voice automatically**?
   If AI: male/female, language, and do you have an ElevenLabs/OpenAI key? [free Microsoft neural voice via edge-tts]"
3. **Visual style** — neon · flat (Kurzgesagt-like) · whiteboard · comic · minimal · retro synthwave · breaking-news · paper cut-out
   [neon]. Offer to show a preview sheet of 2–3 styles if unsure.
4. **Caption style** — hormozi · beast (MrBeast) · karaoke · boxed (TikTok) · pill (Submagic) · oneword · typewriter ·
   neon · minimal · comic · gradient · reveal [hormozi]
5. **Length & language** [30–60 s, the script's language], **host character** yes/no and its look [yes, auto],
   **music** auto/none/own file [auto], **platform** [Reels/TikTok/Shorts — all 9:16].
If the user already uploaded audio + script, skip 1–2 and only confirm 3–5 (or just use defaults if they said "make it").

## Step 2 — Script (skip if the user gave one)
Read `reference/script-writing.md`. Write 110–160 words per minute, a hook in the first 2 seconds, one idea per
sentence, a relatable local joke/comparison for every point, a CTA ending. Put `<break time="0.6s" />` between beats.
Show the script to the user and get a yes before making the voice (voice credits / time).

## Step 3 — Project + voice
```bash
python3 scripts/new_project.py proj --style neon --caption hormozi --music auto --mood chill --fonts-auto script.txt
# A) user uploaded audio:
cp "<their file>" proj/voice.mp3
# B) automatic AI voice (writes proj/voice.mp3 + proj/words.json with exact word timings):
python3 scripts/voice.py script.txt proj/voice.mp3 --engine edge --voice ne-NP-SagarNeural --rate +8%
```
`--fonts-auto` detects the script's writing system and downloads matching Google Fonts for the chosen look
(offline: set `"fonts":{"display":"/abs/Bold.ttf","body":"/abs/Medium.ttf"}` in config.json by hand).

## Step 4 — Caption timing + lip-sync envelope
```bash
python3 scripts/align.py script.txt proj/voice.mp3 proj/timing.json [--words proj/words.json]
```
Read the printed phrase table. With `--words` (AI voice) timings are exact. With an uploaded recording, phrases
are fitted to the pauses: if a line is clearly off, rerun with `--db -30` (noisy audio) or `--min-sil 0.2`
(fast talker). The script text must match what is spoken (fix the script, not the timings).

## Step 5 — Direct the animation: write `proj/scenes.js`
Read `reference/animation-api.md`, open `templates/scenes.js` (a complete 2-minute example) and rewrite
`buildScenes()` for this script. Directing rules that make it feel like a studio, not a slideshow:
- **Every time comes from words**: `at('phrase text')`, `atWord('word', after)`. Never type seconds.
- **Something new every 1.5–3 s**: an entrance, a sticker, a pose/expression change, a camera move or particles.
  Nothing sits still longer than ~4 s.
- **Turn every joke into a literal picture** (the "shop in the jungle" → 🌳🏪😭🦗; "stuck in traffic" → moving
  car lanes + 😵‍💫 robot). Comedy = exaggeration + a reaction (character expression, 💀, crickets 🦗, record scratch).
- **The host character carries emotion**: give it 2–4 expression/pose keys per appearance (`excited`→`shocked`→`cool`;
  `present`→`facepalm`→`thumbsup`). It lip-syncs automatically. Hide it during busy diagrams.
- **Numbered points**: `badge(i,…)` + a chip in the HUD + dots fill up = retention ("how many left?").
- **Sound design is automatic** (pops, whooshes, booms per entrance + transitions); add accents with
  `sfx(t,'scratch'|'cash'|'success'|'buzz'|'boing'…)` on punchlines.
- Layout: illustration in y 300–1250; captions own y 1330–1700; keep 60 px side margins.
- Never draw real logos/copyrighted characters; write product names as text, use emoji and generic shapes.

## Step 6 — Preview, then render
```bash
node scripts/render.js proj stills 2 8 15 25 40 55 70 90     # -> proj/preview/sheet.jpg  (LOOK at it)
PREVIEW_SECONDS=15 scripts/build.sh proj proj/draft.mp4       # optional quick draft with sound
scripts/build.sh proj out_vertical.mp4                          # full render, all CPU cores
```
Check in the stills: text renders in the right script (no boxes), nothing collides with captions, every section
has a visual. Fix and re-preview — a full render costs ~1–3 min per minute of video on 8 cores.
Verify the result: `ffprobe` shows 1080x1920, the duration equals the voice, there's audio. Grab 3–4 frames to check.
Re-render one scene only: `node scripts/render.js proj seg <f0> <f1> proj/seg/sK.mp4`, then rerun build's concat/mix.

## Step 7 — Deliver
Save the MP4 next to the user's files and give them, in the video's language:
- **Post caption**: hook question + emoji → numbered list of the points → punchline → "📌 SAVE · 👥 TAG · 🔔 FOLLOW"
  → 8–10 hashtags (local + topic + broad) — plus a one-line short version.
- **2 creator comments to pin**: (1) engagement bait ("made 100% free with AI — comment FREE and I'll show how");
  (2) a casual behind-the-scenes line inviting people to try it and tag you.
- Offer variations: another style/caption combo, a 30-second cut (re-time with a shorter script), a thumbnail still
  (`render.js proj stills <best moment>`).

## Config reference (proj/config.json)
`style`, `caption:{style,y,size}`, `transition` (auto|flash|wipe|circle|slice|zoom|whip|glitch|none),
`music` (auto|none|path), `musicMood` (chill|hype|dark|happy), `bpm`, `musicVolume` 0.12, `sfx` true, `sfxVolume` 0.5,
`voice`, `fonts:{display,body,caption,latin}`, `hud:{progress,dots,chip}`, `punch` (section zoom punch), `kenburns`,
`newsLabel`/`ticker` (news style), `fps` 30, `crf` 20.
