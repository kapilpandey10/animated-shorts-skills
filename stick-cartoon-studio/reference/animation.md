# Animation API (engine/stick-engine.html + characters.js + backgrounds.js)

Canvas 1080x1920 SVG, 30 fps. Feet on the ground line y≈1185. Action zone y 330–1200.

## Timing (from timing.json)
`P(i)` phrase i start · `PE(i)` end · `W(i,k)` k-th word of phrase i · `WF(i,'word')` first word containing it ·
`sc.s / sc.e` scene window (auto: a scene starts 0.22 s before its first phrase and ends where the next begins).

## Scenes
```js
scene('crash', 0, (g, sc) => {
  G(g, BG.tvroom());                                           // background (static SVG)
  const bob = person(g, HERO, {s:sc.s, e:sc.e, x:540, y:1190,
     pose:[[0,'holdFront'],[P(5),'idle'],[P(6),'headGrab']], expr:[[0,'happy'],[P(4),'worried'],[P(5),'shock']]});
  it(g, {s:P(4)+0.4, e:sc.e, x:880, y:700, enter:'slam', sfx:'boom', html:S.label('-10%', RED, '#fff', 64)});
  SHAKES.push([P(4)+0.4, 0.35, 14]);                           // camera shake [t, dur, amplitude]
  cue(P(7), 'scratch', 0.9);                                    // extra sound effect
});
```

## Props / labels: `it(g, {...})`
`{s,e,x,y,html, enter:'pop'|'drop'|'slide'|'slam'|'fade'|'grow'|'none', loop:'float'|'pulse'|'shake'|'wobble'|'bob'|'spin',
rot, sc, from (slide distance), sfx:'name'|null, fn:(t,lt)=>({dx,dy,rot,sc,op})}` — `html` is SVG drawn around (0,0).
Live-drawn things (charts, rain, moving pillars): `ITEMS.push({s,e,g:G(g),custom:t=>{ g.innerHTML = ... }})`.

## Drawing kit `S.*` (SVG strings)
`S.bar(w,color,dark)` gold/silver bar · `S.coin(r,c,d,txt)` · `S.label(text,bg,fg,fontSize)` rounded tag ·
`S.bubble(text,fs,width,'left'|'right')` speech bubble · `S.stamp(text,color,fs)` tilted rubber stamp ·
`S.sweat()` · `S.spark(color)` · `S.arrowUp(color,scale)` · `S.arrowDown(color,scale)` · `S.phone(screen,inner)`.
Colours: `INK WHITE GOLD GOLDD SILV SILVD RED GREEN`.

## Comedy toolkit (patterns used in the example)
- **Expectation → crash**: chart line draws up (`custom` path), then drops on the punch word + red `-30%` slam + shake + boom.
- **Character exits**: walks in with `path`+`walk`; faints with `fn:(t)=>({rot:-85*eoc((t-t0)/.4)})`.
- **Callback character**: the uncle from scene 2 crying outside the window in scene 4.
- **Objects as characters**: `goldBar` with shades "never pays for lunch", `silverBar` jumps three steps and tumbles.
- **Stamp punchlines**: `S.stamp('NOT FINANCIAL ADVICE')`, `S.stamp('NOBODY KNOWS')`.
- **Visual irony**: label promises "$6,300 by XMAS? 🎄", rocket sputters and falls on "Today?".
- **End loop**: hero checks the phone again → faints → FOLLOW button.

## Camera
Auto: slow push-in per scene + small zoom punch on every cut. Per scene: `sc.zoom=1.28; sc.fy=1080;` (zoom about y).
Shakes: `SHAKES.push([t,dur,amp])`.

## Easing / helpers
`clamp lerp eoc(ease-out) eob(back) eio(in-out) rnd(i)`; keys `[[t,value],…]` via `keyAt`/`numAt`.
Everything must depend only on `t` (frames render in parallel, out of order). Use `rnd(i)`, never `Math.random()`.
