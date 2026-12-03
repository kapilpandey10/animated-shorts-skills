# Subtitles & headline

`config.json → "caption": {"style":"classic", "y":1262, "size":1.0, "highlight":"#FFC93C"}`

| style | look | best for |
|---|---|---|
| `classic` | white bold, dark outline, current word gold, gentle pop (the reference look) | explainers (default) |
| `hormozi` | UPPERCASE, current word green, punchy | business, motivation |
| `beast` | words appear as spoken, each a different bright colour, bounce | hype, comedy |
| `karaoke` | line visible, words fill gold as spoken | stories, songs |
| `boxed` | TikTok-native black text on white boxes, current word red | casual, talking-head feel |
| `pill` | current word on a red pill | tutorials |
| `oneword` | one giant word at a time | fast hooks, drama |
| `minimal` | small clean bar, underline on current word | calm, premium |
| `comic` | words inside a comic speech bubble | kids, skits |
| `neon` | glowing cyan/violet text | night, tech, gaming |
| `none` | no subtitles | |

Captions show the *caption text* column of phrases.json (so numbers appear as "$5,600" while the voice says
"fifty six hundred dollars"). Lines break at phrase boundaries, max ~4 words — keep caption text short and punchy;
use CAPS for the punch word ("In ONE day.").

**Headline bar** (`"headline"`): a persistent hook at the top — HTML allowed, `<b>` turns gold.
Example: `"<b>GOLD</b> &amp; SILVER: what's next? 🤔"`. `false` hides it.

**Placement / safe zones (Instagram Reels)**: top ~200 px and bottom ~330 px are covered by UI, right ~140 px
has buttons. Headline at y 236, captions at y 1262–1450, nothing important right of x 940.
