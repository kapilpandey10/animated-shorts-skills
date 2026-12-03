# Viral Video Skills (Agent Skills pack)

Two skills for AI coding agents (Claude, Antigravity, Cursor and any agent that reads `SKILL.md` folders).
Unzip into your agent's skills folder (Claude Code: `~/.claude/skills/`; Antigravity: your workspace skills folder,
e.g. `.agent/skills/`), then ask: *"make a funny 60-second Reel about <topic>"*.

| skill | makes | look |
|---|---|---|
| `stick-cartoon-studio/` | funny 2D stick-figure cartoon explainers & skits, any topic | flat muted cartoon, white round-head characters (viral explainer style) |
| `viral-short-video/` | animated listicles / tips videos with emoji scenes and a talking host | 8 visual styles (neon, comic, whiteboard, retro…) |

What's inside stick-cartoon-studio:
- **35 ready characters**: man, woman, husband, wife, boy, girl, baby, teen boy/girl, grandpa, grandma, uncle, aunt,
  businessman/woman, banker, doctor, nurse, police, teacher, student, chef, farmer, Nepali man (daura + Dhaka topi),
  Nepali woman (kurta + tika + pote), hijab woman, Sikh man, fortune teller, waiter, delivery rider, gamer, king,
  talking gold & silver bars. **Any new character from JSON**: body, skin, 16 hair styles, 19 hats, 22 outfits,
  patterns, 17 accessories. See `stick-cartoon-studio/examples/cast.jpg` and `wardrobe.jpg`.
- **18 expressions, 25+ poses**, walk / run / dance, falls, jumps, lip-flap dialogue.
- **22 backgrounds**: city, shop, TV room, office, bank, restaurant, park, school, hospital, beach, Himalaya, temple…
- **11 subtitle styles**, headline bar, Instagram safe zones.
- **Voice**: upload your own (auto-aligned) or AI voice (free Edge neural voices, ElevenLabs, OpenAI, offline fallback).
- **Auto music** (4 moods) + **15 sound effects** placed automatically, ducked mix.
- **Formats**: 9:16 Reels / Shorts / TikTok, plus exports to 4:5, 1:1, 16:9.
- Full worked example: the 58-second "Gold & Silver: what's next?" Reel (`templates/`).

Requirements: ffmpeg, python3, node 18+ with Playwright (`npm i playwright && npx playwright install chromium`),
optional `pip install edge-tts` for the free AI voice.
# animated-shorts-skills
