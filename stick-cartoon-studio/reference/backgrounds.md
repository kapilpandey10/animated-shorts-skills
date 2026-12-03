# Backgrounds (engine/backgrounds.js)

`G(g, BG.name())` — each returns a flat SVG for the full 1080x1920 frame; ground line y≈1180, floor below it
(subtitles sit on the floor at y≈1262), keep busy details above y 330 small (headline bar lives at y≈236).

| name | place | good for |
|---|---|---|
| `street` | teal city skyline, sun | intros, "this is Bob" |
| `shop` | gold shop: shelves of bars, sign, counter | buying anything |
| `tvroom` | big TV/monitor on the wall | charts, news, crashes |
| `dining` | dining room, clock, rainy window | family scenes, callbacks |
| `office` | presentation board | experts, bankers, plans |
| `diner` | restaurant with TV | friends, bills, lunch jokes |
| `bank` | columned "CENTRAL BANK" building | institutions, governments |
| `stairs` | big staircase | progress, "one step vs three" |
| `tent` | fortune-teller tent, stars | predictions, the future |
| `kitchen` | tiled kitchen, counter | home life, disclaimers |
| `subway` | train platform | commuting, phone-checking endings |
| `park` | trees, bench, hills | outdoor, relax, kids |
| `classroom` | chalkboard, clock | school, explaining, quizzes |
| `hospital` | red cross sign, bed | health topics |
| `bedroom` | night window, bed | sleep, late-night scrolling |
| `livingroom` | sofa, painting | family TV, guests |
| `beach` | sea, palm tree | holidays, retirement dreams |
| `mountains` | Himalaya peaks + prayer flags | Nepal, travel, trekking |
| `temple` | stupa with eyes + flags | Nepal/Asia culture, festivals |
| `market` | fruit stalls with awnings | prices, inflation, shopping |
| `night` | night city with lit windows | late night, stress, nightlife |
| `studio(c1,c2)` | plain two-colour stage | title cards, end screens |

## Add a new one
```js
Object.assign(BG,{ airport:()=>`<rect width="1080" height="1920" fill="#CFE2EE"/> … <rect x="0" y="1180" width="1080" height="740" fill="#8FA3AF"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>` });
```
Style rules: 2–4 muted flat colours from one family + one accent, 5–8 px `INK` outlines, no gradients/photos,
big simple shapes, nothing busy behind the characters' heads. Draw wall/sky above 1180, floor below.
