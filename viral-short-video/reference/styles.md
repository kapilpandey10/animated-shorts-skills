# Visual styles (`config.style`) and caption styles (`config.caption.style`)

## Visual styles
| style | look | best for | default transition | good captions |
|---|---|---|---|---|
| `neon` | dark gradient blobs, grid, glow, colour shifts per section | tech, AI, money, "things you didn't know" | flash | hormozi, pill, neon |
| `flat` | Kurzgesagt-like navy sky, stars, planets, pastel flat cards, no outlines | science, explainers, history, facts | circle | minimal, karaoke, reveal |
| `whiteboard` | off-white board, marker outlines, red accent, doodles draw on | tutorials, study tips, business lessons | wipe | typewriter, minimal, boxed |
| `comic` | halftone + rotating sun rays, thick black outlines, POW bursts | comedy, roasts, memes, kids | slice | comic, beast |
| `minimal` | warm off-white, soft shadows, black + orange | finance, productivity, premium brands | zoom | minimal, boxed, karaoke |
| `retro` | synthwave sunset, striped sun, moving grid floor, scanlines | gaming, music, nostalgia, internet culture | glitch | neon, gradient |
| `news` | navy stripes, BREAKING bar, scrolling ticker | "breaking" reveals, myths busted, current affairs | wipe | boxed, hormozi |
| `paper` | kraft paper, cut-out shapes with shadows, tilted cards | storytelling, food, culture, kids, DIY | slice | karaoke, reveal |

Each style recolours every card, sticker, badge and HUD through CSS variables, and rotates palettes per section
(neon/flat/comic/retro/paper). Preview several quickly: copy the project, change `style`, `render.js … stills 10 40`.

## Caption styles
| caption | what it does | max words/line |
|---|---|---|
| `hormozi` | huge white outlined uppercase, current word yellow/green (alternating lines), pop | 3 |
| `beast` | MrBeast: each word a different bright colour, bounces in as spoken, thick outline | 3 |
| `karaoke` | whole line visible, words fill yellow as sung | 5 |
| `boxed` | TikTok native: black text on white rounded boxes, current word pink | 6 |
| `pill` | current word gets a coloured pill background (Submagic look) | 4 |
| `oneword` | one giant word at a time, slams in | 1 visible |
| `typewriter` | letters type out with a blinking cursor | 6 |
| `neon` | glowing text, current word brighter | 4 |
| `minimal` | small clean lower-third on a dark bar, current word underlined | 7 |
| `comic` | words inside a comic speech bubble, current word red | 5 |
| `gradient` | gradient-filled words with hard shadow | 3 |
| `reveal` | words rise in one by one as spoken | 4 |
| `none` | no captions (e.g. you burn them elsewhere) | — |
Tune with `caption.y` (default 1505, centre of caption block) and `caption.size` (1 = default).

## Pairing cheat-sheet (proven combos)
- Tech/AI tips → `neon` + `hormozi`, music `chill` 100 bpm
- Funny roast/listicle → `comic` + `beast`, music `hype` 110 bpm
- Study/tutorial → `whiteboard` + `typewriter`, music `happy` 95 bpm
- Finance/business → `minimal` + `boxed`, music `chill`
- Science fact → `flat` + `karaoke`
- "Breaking: you've been lied to" → `news` + `hormozi`, music `dark`
- Gaming/nostalgia → `retro` + `neon`, music `hype`
- Story/culture/food → `paper` + `reveal`, music `happy`
