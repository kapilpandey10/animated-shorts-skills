# Characters — design anyone with JSON

```js
person(g, 'grandma', {s, e, x, y, pose, expr, ...})                       // a preset from CAST
person(g, {preset:'wife', top:{type:'dress', color:'#2E86DE'}}, {...})   // preset + overrides
person(g, { base:'woman', skin:'tan', hair:{style:'ponytail', color:'#3B2A20'},
            top:{type:'saree', color:'#C2185B', color2:'#F5B700'}, acc:['bindi','bangles'] }, {...})  // from scratch
```
An AI model designs a new character by writing this JSON — nothing else to code. Add reusable ones to
`CAST` in `engine/characters.js`. See `examples/cast.jpg`, `examples/wardrobe.jpg`, `examples/expressions_poses.jpg`.

## Spec fields
| field | values |
|---|---|
| `preset` | any CAST name (below) — then override any field |
| `base` | `man` `woman` `boy` `girl` `baby` `teenBoy` `teenGirl` `grandpa` `grandma` `object` |
| `build` | `average` `slim` `wide` `tall` `teen` `kid` `baby` (`base` picks a default) |
| `skin` | `classic` (white cartoon, default) `fair` `light` `tan` `brown` `deep` or any `#hex` |
| `hair.style` | `none` `cowlick` `short` `side` `spiky` `curly` `afro` `long` `wavy` `ponytail` `pigtails` `braid` `bun` `bobcut` `bald` `babytuft` |
| `hair.color` | any `#hex` (grey `#D9D9D9` for elders) |
| `face.mustache` | `classic` `thick` · `face.beard`: `full` `goatee` `stubble` · `mustacheColor` `beardColor` |
| `face.glasses` | `round` `square` `shades` · `face.blush` true/false · `face.freckles` true |
| `head.wear` | `cap` `flatcap` `hat` `strawhat` `dhakatopi` `turban` `hijab` `scarf` `crown` `helmet` `chef` `grad` `bonnet` `beanie` `headband` `headset` `policecap` `nursecap` `santa` · `head.color` |
| `top.type` | `plain` `tshirt` `shirt` `suit` `hoodie` `sweater` `cardigan` `dress` `saree` `kurta` `daura` `abaya` `shawl` `labcoat` `scrubs` `uniform` `schooluniform` `chefcoat` `overalls` `vest` `robe` `onesie` |
| `top.color` / `top.color2` | main / secondary colour (saree border+pallu, lab coat shirt, vest shirt, cardigan inner, uniform tie) |
| `top.pattern` | `stripes` `dots` (uses color2) · `top.sleeve` `none|short|long` (auto per type) · `top.tie` tie colour |
| `bottom.type` | `none` (stick legs) `pants` `shorts` `skirt` · `bottom.color` · `bottom.long` (ankle-length skirt) |
| `shoes` | `#hex` |
| `acc` | `tie` `bowtie` `pearls` `pote` `earrings` `bindi` `tika` `bangles` `hairbow` `pacifier` `stethoscope` `badge` `bag` `backpack` `cane` `waistcoat` |
| `object` (base object) | `gold` `silver` (talking bar characters; `width`) |

## The cast (35 presets)
bob · man · woman · husband · wife · boy · girl · baby · teenBoy · teenGirl · grandpa · grandma · uncle · aunt ·
businessman · businesswoman · banker · doctor · nurse · police · teacher · student · chef · farmer · nepaliMan ·
nepaliWoman · hijabWoman · sikhMan · fortuneTeller · waiter · delivery · gamer · king · goldBar · silverBar

## Family recipes
```js
const husband = {preset:'husband', top:{type:'shirt', color:'#7FA7C9'}};
const wife    = {preset:'wife', top:{type:'saree', color:'#C2185B', color2:'#F5B700'}};   // or {type:'dress'}
const son     = {preset:'boy'}, daughter = {preset:'girl'}, baby = {preset:'baby'};
const dadi    = {preset:'grandma'}, dada = {preset:'grandpa', head:{wear:'dhakatopi'}, top:{type:'daura', color:'#EFEBE9'}};
// Western: grandma in cardigan, grandpa in sweater; Middle East: hijabWoman / abaya; Punjabi: sikhMan + kurta
```
Keep the hero identical in every scene (store the spec in a const at the top of scenes.js).

## Person options (2nd argument)
`s,e` visible window · `x,y` feet position (ground y≈1185) · `scale` (1.55 default adult; kids/babies are already
smaller by build) · `flip:-1` face left · `side:true` profile view (walking, sitting) or keyed `[[t,true],[t2,false]]` ·
`pose` name/keys · `poseFn(t,lt)` custom · `expr` name/keys · `talk:[[s,e]]` mouth flaps (for on-screen dialogue) ·
`path:[[t,x,y],…]` move · `walk:[[s,e,speed,run]]` walk/run cycle while moving · `hold:{svg,rot,sc}` prop in front
hand (or keys) · `holdBack` prop in back hand · `fn(t,lt)=>({dx,dy,rot,pose,mix})` extra motion (falls, jumps,
shakes) · `extra(t,lt,joints)=>svg` draw anything attached to the body (sweat, jar, tears).

## Expressions (18)
happy grin laugh neutral shock scared sad cry angry smug wink love sleepy strain dizzy worried whistle mystic

## Poses (25+)
idle wave point pointUp holdUp holdFront holdBoth thumbs shrug armsUp headGrab facepalm hips cross namaste
think phone present carry jar hug sit sitEat kneel crawl · plus `walk` (via `walk:`), run (`walk:[[s,e,15,true]]`)
and `dance` (pose name). Add new poses to `POSE` in characters.js: `{b:[upper,lower], f:[upper,lower],
lb:[thigh,knee], lf:[thigh,knee], tilt, head}` (degrees from hanging down; + swings outward in front view).

## Adding new wardrobe
Head-local drawings use a head of radius 62 centred at (0,0): add a `case` to `hairBack`/`hairFront`/`headwear`.
Body details go in `topDetails` (clipped to the body ellipse). Keep `INK` (#1B262E) 5–7 px outlines and flat fills.
