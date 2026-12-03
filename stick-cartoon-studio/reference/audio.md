# Audio: voice, music, sound effects

## Voice (ask the user first: upload their own, or AI?)
| path | command | notes |
|---|---|---|
| user's recording | `align_upload.py phrases.json their.m4a proj` | most authentic; read phrases.json aloud with small pauses between lines |
| free AI (best free) | `make_voice.py phrases.json proj --engine edge --voice en-US-AndrewMultilingualNeural --rate +8%` | needs `pip install edge-tts` + internet |
| premium AI | `--engine elevenlabs --voice <id>` (ELEVENLABS_API_KEY) · `--engine openai --voice ash --style "sarcastic, playful"` | most human |
| simple | `--engine gtts --lang en` · `--engine say --voice Samantha` (macOS) | |
| offline fallback | `--engine flite --tempo 1.12` | robotic; tell the user, offer a re-voice |
Funny-explainer voices (edge): en-US-AndrewMultilingualNeural, en-US-GuyNeural, en-US-ChristopherNeural (male);
en-US-AvaMultilingualNeural, en-US-JennyNeural (female); en-GB-RyanNeural (British deadpan); en-IN-PrabhatNeural /
en-IN-NeerjaNeural (Indian English); ne-NP-SagarNeural / ne-NP-HemkalaNeural (Nepali); hi-IN-MadhurNeural (Hindi).
Each phrase is synthesised separately → exact scene/caption timing; pauses come from column 4 of phrases.json
(0.1 inside a scene, 0.3–0.4 between scenes, 0.05 for rapid-fire lines).

## Music (`config.json`)
`"music":"auto"` generates a royalty-free loop: `"musicMood"` chill (lo-fi) · happy (quirky ukulele-ish plucks) ·
hype (driving) · dark (tension); `"bpm"` 95–120; `"musicVolume"` 0.10–0.15 (ducked automatically under the voice).
Or `"music":"my_track.mp3"` (make sure the user has the rights) or `"none"`.

## Sound effects (automatic + manual)
Auto: pop (labels/props pop in), whoosh (scene cuts, drops), boom (slams), click, ding (badges).
Manual: `cue(t,'name',vol)` — `pop boom whoosh swoosh ding click tick typing cash buzz success scratch boing rise camera`.
Comedy timing: `scratch` right before a reveal ("Today?"), `boom`+shake on a crash, `boing` on a silly fall or hyper
character, `cash` when a bill appears, `buzz` for a wrong answer / "0% interest", `rise` under a mystery.
`"sfxVolume"` 0.4–0.5. Preview the bank: `python3 scripts/sfx.py bank /tmp/sfx`.

## Mix
build.sh: voice (−15 LUFS) + sfx + music ducked by sidechain, limiter at −0.4 dBFS, AAC 192 k.
