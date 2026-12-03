# Fonts

`scripts/fonts.py` knows 100+ free Google Fonts across scripts and picks by **look**:
```bash
python3 scripts/fonts.py detect script.txt                  # deva / latn / beng / arab / taml / ...
python3 scripts/fonts.py list --script deva                 # the catalogue
python3 scripts/fonts.py auto script.txt --look comic --out proj   # download + write config.json
python3 scripts/fonts.py set proj --display "Baloo 2:800" --caption "Mukta:800" --body "Hind:500"
```
Roles: **display** (badges, stickers, titles), **caption** (subtitles), **body** (chat bubbles, small text),
**latin** (fallback for English words inside another script — added automatically).

## Popular picks
| script | punchy display | clean | handwritten / fun |
|---|---|---|---|
| Latin | Anton, Bebas Neue, Montserrat 900, Luckiest Guy, Bangers, Archivo Black | Inter, Poppins, DM Sans | Permanent Marker, Caveat, Fredoka, Press Start 2P (retro) |
| Devanagari (ne/hi/mr) | Poppins 800, Baloo 2 800, Mukta 800, Teko, Rajdhani, Khand, Yatra One, Rozha One | Mukta, Hind, Noto Sans Devanagari | Kalam, Amita, Kurale |
| Bengali | Baloo Da 2, Hind Siliguri 700, Galada | Hind Siliguri | Atma |
| Arabic/Urdu | Lalezar, Cairo 900, Changa | Tajawal, Noto Naskh | Noto Nastaliq Urdu |
| Tamil / Telugu / Gujarati / Gurmukhi | Baloo Thambi 2 / Baloo Tammudu 2 / Baloo Bhai 2 / Baloo Paaji 2 | Mukta Malar / Mandali / Hind Vadodara / Mukta Mahee | — |
| Thai / Cyrillic / JP / KR / CN | Kanit / Rubik 900 / Dela Gothic One / Black Han Sans / ZCOOL KuaiLe | Prompt / Inter / Noto Sans JP / Noto Sans KR / Noto Sans SC | Mitr / — / Mochiy Pop One / Jua / — |

Rule: always preview a still — if you see empty boxes (tofu), the font lacks that script: switch to a family
from the right row. Uppercase-only styles (hormozi, beast, comic) have no effect on scripts without case.
