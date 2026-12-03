# Voiceover options

Always ask first: **upload your own recording** (best authenticity — any phone recording works; MP3/WAV/M4A) or
**auto-generate**. When uploaded, convert if needed: `ffmpeg -i in.m4a -ar 44100 proj/voice.mp3`.
Optional clean-up for phone recordings: `ffmpeg -i in.m4a -af "highpass=f=80,afftdn=nf=-25,loudnorm=I=-14" proj/voice.mp3`.

## Engines in scripts/voice.py
| engine | cost | quality | word timings | setup |
|---|---|---|---|---|
| `edge` (default) | free, no key | good neural voices, 100+ languages | yes → exact captions | `pip install edge-tts` |
| `elevenlabs` | paid | best, most human, emotional | yes (character timestamps) | `ELEVENLABS_API_KEY`, `--voice <voice_id>` |
| `openai` | paid | very good, steerable with `--style` | no (silence fitting) | `OPENAI_API_KEY`, voices: alloy ash ballad coral echo fable onyx nova sage shimmer verse |
| `gtts` | free | robotic | no | `pip install gTTS`, `--lang ne` |
| `say` | free | macOS system voices | no | macOS only, e.g. `--voice Lekha` (Hindi) |

Useful flags: `--rate +10%` (edge, viral pace is usually +5…+15%), `--pitch +2Hz`, `--speed 1.08` (any engine,
ffmpeg atempo), `--style "energetic Gen-Z narrator, playful"` (openai). Output is loudness-normalised to −14 LUFS.

## Edge voices by language (run `python3 scripts/voice.py --list-voices ne` for the full list)
| language | male | female |
|---|---|---|
| Nepali | ne-NP-SagarNeural | ne-NP-HemkalaNeural |
| Hindi | hi-IN-MadhurNeural | hi-IN-SwaraNeural |
| English (US) | en-US-AndrewMultilingualNeural, en-US-GuyNeural | en-US-AvaMultilingualNeural, en-US-JennyNeural |
| English (India) | en-IN-PrabhatNeural | en-IN-NeerjaNeural |
| Bengali | bn-BD-PradeepNeural | bn-BD-NabanitaNeural |
| Urdu | ur-PK-AsadNeural | ur-PK-UzmaNeural |
| Tamil | ta-IN-ValluvarNeural | ta-IN-PallaviNeural |
| Marathi | mr-IN-ManoharNeural | mr-IN-AarohiNeural |
| Arabic | ar-SA-HamedNeural | ar-SA-ZariyahNeural |
| Spanish | es-MX-JorgeNeural | es-MX-DaliaNeural |
Multilingual voices (`…MultilingualNeural`) read mixed-language scripts (English words inside Hindi) better.

## Tips
- TTS reads digits literally; write numbers the way they should sound ("नब्बे प्रतिशत" vs "९०%" — test).
- Spell brands phonetically in the script (captions show the same text).
- If timings drift with an uploaded voice, make sure the script matches what was actually said.
