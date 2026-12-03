# Animation API (engine.html) — everything you can call inside `buildScenes()`

Canvas 1080x1920, origin top-left, `x,y` = **centre** of the element. 30 fps. All functions return the item
object (`o.x`, `o.y` can be changed from an updater to move it).

## Timing helpers
| call | returns |
|---|---|
| `at('text')` | start (s) of the first caption phrase containing `text` (quotes ignored) |
| `at('text','e')` | end of that phrase |
| `at('text','s',2)` | 3rd phrase containing it |
| `atWord('word', after=0)` | start of the first word containing `word` at or after `after` |
| `CONFIG.duration` | voice length |
Phrases are split at `, . ? ! । … ؟ 。` and `<break>` tags. Throws a clear error if text isn't found.

## Generic item
```js
item({s, e, x, y, html, enter:'pop', loop:'float', z:1, rot:0, scale:1, sfx:'pop'|null})
```
- **enter**: `pop` `zoom` `slam` `slideUp` `slideLeft` `slideRight` `drop` `fade` `grow` `flip` `spinIn` `draw`
- **loop**: `float` `pulse` `shake` `wobble` `spin` `bounce` `hop` `sway` `flash` `chatter` `ring` `beat` `talk` `none`
- exits automatically (shrink + fade) at `e`. Each enter plays its default sound (`sfx:null` to mute).
- `emo('🔥', 200)` returns emoji HTML for use inside `html`.

## Ready-made pieces
```js
badge(i, s, e, 'TITLE', {label:'#1'})           // big number card that opens a point (+ding)
sticker(s, e, x, y, 'text 🎉', 'red|green|blue|dark|white|', {loop, enter, rot})
emoji(s, e, x, y, '🤖', size=200, {enter, loop, z})
say(s, e, x, y, 'text', {think:true, tail:'30%'})  // speech bubble / thought bubble
title(s, e, x, y, 'BIG TEXT', {anim:'words'|'letters'|'slam'|'wave', size:120, color})  // kinetic typography
counter(s, e, x, y, 0, 90, {suffix:'%', prefix:'', dur:1.4, size:280, color})          // counts up with ticks
particles(s, dur, {kind:'confetti'|'money'|'hearts'|'fire'|'stars'|'sad'|'tech', chars:['🍕'], mode:'burst'|'rain'|'rise', x, y, count})
chat(s, e, x, y, 'Title', [[t,'me'|'them','text'], ...], {status:[[t,'Delivered ✓'],[t2,'Seen','#f00']]})
checklist(s, e, x, y, [[t,'item',true|false], ...], {title})   // ✅/❌ tick in on time (+success/buzz)
bars(s, e, x, y, [['Google',45],['AI',96,'#f33']], {title, suffix:'%'})   // animated bar chart
vs(s, e, x, y, 'leftHtml', 'rightHtml', {lc, rc})                         // before/after, myth/fact
browser(s, e, x, y, 'site.com', 'hero text', {enter})
searchBar(s, e, x, y, 'query typed', typeStart)
typeText(elementId, 'text', s, dur)     // types into any element with that id
draw(s, e, x, y, 'arrow'|'circle'|'underline'|'check'|'cross'|'star'|'heart'|'bulb'|'burst'|'<svg path d>', {w,h,color,width,dur,rot,fill})
burst(s, e, x, y, 'POW!', {size:520, font:110, color})   // comic starburst
```

## The 2D character (host)
```js
character({s, e, x:540, y:900, scale:1,
  gender:'m'|'f', skin:'#E8B48F', hair:'short'|'long'|'bun'|'spiky'|'bald', hairColor, shirt, pants,
  acc:'none'|'glasses'|'cap'|'headset', capColor, logo:'🤖',
  expr:'happy'  or [[t,'happy'],[t2,'shocked']],
  pose:'idle'   or [[t,'point'],[t2,'shrug']],
  look:0 (-1 left … 1 right, or keyed), talking:true (or keyed [[t,false]]), flip:false, enter:'slideUp'})
```
- **expressions**: neutral happy excited shocked sad angry cool(sunglasses) smirk confused sleepy
- **poses**: idle point pointLeft wave shrug facepalm think celebrate present cross thumbsup
- Mouth opens with the voice loudness (lip-sync), body bobs, head tilts, eyes blink. Use `talking:false` for
  side characters (mom, customer, friend) and give them their own `expr`/`pose` keys.
- Size: scale 0.6–0.9 next to other things, 1.0+ when the character is the shot. Its feet are ~380 px below `y`.
- Spread pose changes 1–3 s apart; switch expression on the emotional word (`atWord('खतरनाक')`).

## Camera & transitions
```js
camera(t, {zoom:1, x:0, y:0, rot:0})      // keyframes, eased between them (x/y in px; zoom 1.1 = push in)
shake(t, dur=0.4, amp=18)                  // impact shake (pair with sfx 'boom')
```
Section transitions happen automatically at every `sections[i]` using the style's default or
`config.transition`; per-section override: return `transitions:[null,'wipe','circle',...]` from `buildScenes`.
Types: `flash wipe circle slice zoom whip glitch none`. A short zoom punch also hits on each section start.

## Sound
`sfx(t, name, vol=1)` — `pop boom whoosh swoosh ding click tick typing cash buzz success scratch boing rise camera`.
Entrances, transitions, counters, chats, checklists already add their own; add accents on punchlines.

## Custom motion
```js
const car = emoji(t0, t1, 0, 800, '🚗', 150, {loop:'none'});
updaters.push(t => { car.x = lerp(-100, 1180, clamp((t - t0) / 3)); });
```
Updaters must depend **only on `t`** (frames render out of order, in parallel). Use `rnd(i)` for
deterministic randomness, never `Math.random()`. Helpers: `clamp lerp eoc(ease-out) eob(back) eio(in-out) $(id)`.

## Return value of buildScenes()
```js
return { sections:[0, p1, p2, …, outro], chips:['', '#1 …', …, ''], badgeEnds:[0, b1, …], points:N,
         transitions:[null, 'wipe', …] /*optional*/ };
```
`chips[i]` shows in the HUD during section i after `badgeEnds[i]`. `points` = number of HUD dots.

## Ready-made CSS classes for `html`
`.card .sticker(.red .green .blue .dark .white) .box .btn .speech .think .big .badge .browser .search .phone .bub(.mine .theirs)
.file(.tab) .node .vs .chk .bars .emo` — colours follow the active style through CSS variables
`--a1 --a2 --hl --ink --card --cardInk --line` (use `var(--a1)` in your own html to stay on-theme).
