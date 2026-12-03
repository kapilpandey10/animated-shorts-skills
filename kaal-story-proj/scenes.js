// =====================================================================================
// scenes.js — "काल किन अदृश्य हुन्छ?" (Why Kaal Is Invisible) — 16-scene animated Nepali folk tale
// =====================================================================================

const HERO = { preset: 'youngMan' };
const KAAL = { preset: 'kaal' };
const YAM  = { preset: 'yamraj' };
const BATUWA = { preset: 'passerby' };

const SCYTHE = `<g transform="translate(0 -90)"><path d="M0 190 L0 -110" stroke="#4A3222" stroke-width="10" stroke-linecap="round"/><path d="M-4 -105 C 70 -125, 115 -70, 95 -10 C 68 -55, 25 -66, -4 -68 Z" fill="#C9D3DA" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`;
const GADA = `<g transform="translate(0 -70)"><path d="M0 140 L0 -40" stroke="#C98E1C" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="-64" r="34" fill="${GOLD}" stroke="${INK}" stroke-width="6"/><path d="M-24 -64 L24 -64 M0 -98 L0 -30" stroke="${GOLDD}" stroke-width="5"/></g>`;
const HAMMER = `<g transform="translate(0 -20)"><path d="M0 70 L0 -20" stroke="#8B5E3C" stroke-width="10" stroke-linecap="round"/><rect x="-30" y="-44" width="60" height="32" rx="6" fill="#63717F" stroke="${INK}" stroke-width="6"/></g>`;
const LOCK_ICON = (locked=true) => `<g><path d="M-32 -20 L-32 -54 C -32 -90, 32 -90, 32 -54 L32 ${locked?-20:-38}" stroke="#95A5A6" stroke-width="14" fill="none" stroke-linecap="round"/><rect x="-46" y="-22" width="92" height="78" rx="14" fill="${GOLD}" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="12" r="11" fill="${INK}"/><path d="M0 14 L0 36" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>`;

// 1 ---- HOOK: Why can't we see Kaal when death comes?
scene('hook', 0, (g, sc) => {
  G(g, BG.darkMist());
  const tQ = P(1);
  // Ghostly fading Kaal silhouette floating in the mist
  person(g, KAAL, {
    s: sc.s, e: sc.e, x: 540, y: 1150, scale: 1.55,
    pose: [[0, 'idle'], [tQ, 'armsUp']],
    expr: [[0, 'mystic'], [tQ, 'smug']],
    hold: { svg: SCYTHE, rot: -12 },
    fn: (t, lt) => ({
      dy: -16 + Math.sin(lt * 2.4) * 14,
      op: t < tQ ? 0.9 : 0.42 + 0.18 * Math.sin((t - tQ) * 7)
    })
  });
  it(g, { s: 0.3, e: sc.e, x: 240, y: 530, enter: 'pop', loop: 'float', sfx: 'rise', html: S.label('किन अदृश्य?', '#2E3B59', '#FFE07A', 52) });
  it(g, { s: tQ + 0.3, e: sc.e, x: 800, y: 560, enter: 'slam', loop: 'pulse', sfx: 'ding', html: `<circle r="76" fill="${RED}" stroke="${INK}" stroke-width="7"/><text y="32" font-size="96" font-weight="900" fill="#fff" text-anchor="middle">?</text>` });
});

// 2 ---- INTRO: The strange story of a man who locked Kaal in a room!
scene('intro', 0, (g, sc) => {
  G(g, BG.villageStreet());
  const tLock = P(3);
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 300, y: 1185, scale: 1.5,
    pose: [[0, 'think'], [tLock, 'point']],
    expr: [[0, 'smug'], [tLock, 'grin']],
    fn: (t, lt) => ({ dy: -Math.abs(Math.sin(lt * 4)) * 6 })
  });
  // Preview cage/door with miniature trapped Kaal inside
  it(g, {
    s: tLock - 0.1, e: sc.e, x: 750, y: 830, enter: 'drop', sfx: 'boom',
    html: `<rect x="-150" y="-210" width="300" height="420" rx="16" fill="#46525C" stroke="${INK}" stroke-width="9"/>
           <rect x="-110" y="-160" width="220" height="160" rx="10" fill="#1E2733" stroke="${INK}" stroke-width="6"/>
           ${[0, 1, 2].map(i => `<rect x="${-66 + i * 58}" y="-160" width="14" height="160" fill="#95A5A6" stroke="${INK}" stroke-width="4"/>`).join('')}
           <g transform="translate(0 100) scale(1.15)">${LOCK_ICON(true)}</g>`
  });
  SHAKES.push([tLock + 0.1, 0.35, 12]);
  it(g, { s: P(2) + 0.3, e: tLock, x: 740, y: 520, enter: 'pop', loop: 'wobble', html: S.label('अनौठो कथा', GOLD, INK, 54) });
  it(g, { s: tLock + 0.8, e: sc.e, x: 750, y: 470, enter: 'slam', sfx: 'ding', html: S.stamp('काल कैद!', RED, 58) });
});

// 3 ---- MAN: Once upon a time a young man was relaxing at home
scene('man', 0, (g, sc) => {
  G(g, BG.nepaliHome());
  const t2 = P(5);
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 740, y: 1170, scale: 1.48,
    pose: [[0, 'idle'], [t2, 'sit']],
    expr: [[0, 'happy'], [t2, 'grin']],
    path: [[sc.s, 420, 1185], [t2 - 0.2, 740, 1170]],
    walk: [[sc.s, t2 - 0.2, 9]],
    side: [[0, true], [t2 - 0.2, false]]
  });
  it(g, { s: sc.s + 0.4, e: t2, x: 300, y: 540, enter: 'pop', loop: 'float', html: S.label('जवान मान्छे', '#3E9E5B', '#fff', 50) });
  // Steaming tea mug + calm music note while relaxing
  it(g, { s: t2 + 0.3, e: sc.e, x: 380, y: 840, enter: 'pop', loop: 'float', sfx: 'ding', html: `<text font-size="84" text-anchor="middle">☕</text>` });
  it(g, { s: t2 + 0.9, e: sc.e, x: 520, y: 660, enter: 'pop', loop: 'bob', sfx: null, html: S.label('आराम...', '#2E86DE', '#fff', 46) });
});

// 4 ---- KAAL ENTERS: Suddenly a terrifying figure appears at the door!
scene('kaal_enter', 0, (g, sc) => {
  G(g, BG.doorway());
  const tWho = P(7), tFear = P(8);
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 300, y: 1185, scale: 1.5,
    pose: [[0, 'idle'], [sc.s + 0.6, 'shrug'], [tFear, 'headGrab']],
    expr: [[0, 'neutral'], [sc.s + 0.5, 'shock'], [tFear, 'scared']],
    fn: (t, lt) => t >= tFear ? { dx: Math.sin(t * 44) * 7, dy: -Math.abs(Math.sin(t * 16)) * 6 } : {}
  });
  person(g, KAAL, {
    s: sc.s + 0.3, e: sc.e, x: 800, y: 1185, scale: 1.58, flip: -1,
    pose: [[0, 'idle'], [tWho, 'armsUp']],
    expr: [[0, 'angry'], [tWho, 'smug']],
    hold: { svg: SCYTHE, rot: 10 },
    path: [[sc.s + 0.3, 1220, 1185], [sc.s + 1.1, 800, 1185]],
    walk: [[sc.s + 0.3, sc.s + 1.1, 8]]
  });
  cue(sc.s + 0.4, 'boom', 0.85);
  SHAKES.push([sc.s + 0.4, 0.45, 18], [tWho + 0.2, 0.35, 12]);
  it(g, { s: tWho + 0.2, e: sc.e, x: 760, y: 460, enter: 'slam', sfx: 'boom', html: S.stamp('स्वयम् काल!', RED, 62) });
  it(g, { s: tFear + 0.2, e: sc.e, x: 240, y: 580, enter: 'pop', loop: 'shake', sfx: 'boing', html: S.sweat() });
});

// 5 ---- WARNING: "I am Kaal. In exactly one week your death is certain."
scene('warning', 0, (g, sc) => {
  sc.zoom = 1.12; sc.fy = 840;
  G(g, BG.doorway());
  const tIm = P(10), tWeek = P(11);
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 270, y: 1185, scale: 1.48,
    pose: [[0, 'headGrab'], [tWeek, 'kneel']],
    expr: 'scared',
    fn: (t) => ({ dx: Math.sin(t * 36) * 5 })
  });
  person(g, KAAL, {
    s: sc.s, e: sc.e, x: 790, y: 1185, scale: 1.6, flip: -1,
    pose: [[0, 'idle'], [tIm, 'point']],
    expr: 'angry',
    talk: [[tIm, PE(11)]],
    holdBack: { svg: SCYTHE, rot: -10 }
  });
  it(g, { s: tIm, e: tWeek, x: 520, y: 470, enter: 'pop', loop: 'pulse', html: S.bubble('म काल हुँ!', 52, 340, 'right') });
  it(g, {
    s: tWeek + 0.2, e: sc.e, x: 520, y: 580, sc: 0.9, enter: 'slam', sfx: 'boom',
    html: `<rect x="-150" y="-110" width="300" height="220" rx="16" fill="#fff" stroke="${INK}" stroke-width="8"/>
           <rect x="-150" y="-110" width="300" height="72" rx="16" fill="${RED}" stroke="${INK}" stroke-width="8"/>
           <text y="-60" font-size="40" font-weight="900" fill="#fff" text-anchor="middle">अन्तिम म्याद</text>
           <text y="38" font-size="72" font-weight="900" fill="${RED}" text-anchor="middle">७ दिन</text>
           <text y="90" font-size="34" font-weight="800" fill="${INK}" text-anchor="middle">मृत्यु निश्चित</text>`
  });
  SHAKES.push([tWeek + 0.2, 0.35, 14]);
});

// 6 ---- DOUBT: Trembling, the man asks: "Are you really Kaal?"
scene('doubt', 0, (g, sc) => {
  sc.zoom = 1.15; sc.fy = 860;
  G(g, BG.doorway());
  const tAsk = P(13);
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 300, y: 1185, scale: 1.52,
    pose: [[0, 'shrug'], [tAsk, 'point']],
    expr: 'scared',
    talk: [[tAsk, PE(13)]],
    fn: (t) => ({ dx: Math.sin(t * 42) * 8 })
  });
  person(g, KAAL, {
    s: sc.s, e: sc.e, x: 800, y: 1185, scale: 1.56, flip: -1,
    pose: 'cross',
    expr: 'smug',
    holdBack: { svg: SCYTHE, rot: -15 }
  });
  it(g, { s: tAsk, e: sc.e, x: 460, y: 520, enter: 'pop', loop: 'shake', html: S.bubble('साँच्चै काल हो?', 48, 390, 'left') });
});

// 7 ---- PROOF: Kaal points to a passerby -> collapses -> soul floats up!
scene('proof', 0, (g, sc) => {
  G(g, BG.villageStreet());
  const tPoint = P(15), tFall = P(16), tSoul = P(17), tShock = P(18);
  // Young man watching from the left
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 220, y: 1185, scale: 1.32,
    pose: [[0, 'idle'], [tFall, 'headGrab']],
    expr: [[0, 'worried'], [tFall, 'shock'], [tShock, 'scared']]
  });
  // Kaal standing mid-left pointing at passerby
  person(g, KAAL, {
    s: sc.s, e: sc.e, x: 455, y: 1185, scale: 1.38,
    pose: [[0, 'idle'], [tPoint, 'point']],
    expr: [[0, 'neutral'], [tPoint, 'angry'], [tSoul, 'smug']],
    holdBack: { svg: SCYTHE, rot: -10 }
  });
  // Passerby walking from right and collapsing inward when Kaal points
  person(g, BATUWA, {
    s: sc.s, e: sc.e, x: 760, y: 1185, scale: 1.32, flip: -1,
    side: [[0, true], [tFall, false]],
    path: [[sc.s, 920, 1185], [tFall, 760, 1185]],
    walk: [[sc.s, tFall, 8]],
    pose: [[0, 'idle'], [tFall, 'armsUp']],
    expr: [[0, 'happy'], [tFall, 'shock'], [tSoul, 'dizzy']],
    fn: (t) => {
      if (t < tFall) return {};
      const f = eoc((t - tFall) / 0.45);
      return { rot: -f * 86, dy: f * 6, dx: -f * 20 };
    }
  });
  // Glowing pointing beam + impact
  it(g, { s: tPoint + 0.3, e: tFall + 0.3, x: 630, y: 840, enter: 'pop', sfx: 'rise', html: `<path d="M-100 0 L100 20" stroke="${RED}" stroke-width="10" stroke-dasharray="18 12" stroke-linecap="round"/><circle cx="100" cy="20" r="22" fill="${RED}"/>` });
  cue(tFall + 0.2, 'boom', 0.85);
  SHAKES.push([tFall + 0.2, 0.4, 16]);
  // Floating soul rising up when प्राण गयो!
  it(g, {
    s: tSoul, e: sc.e, x: 720, y: 980, enter: 'fade', sfx: 'whoosh',
    html: `<circle r="44" fill="#BCE8FF" opacity=".88" stroke="#fff" stroke-width="6"/><text y="16" font-size="44" text-anchor="middle">👻</text>`,
    fn: (t, lt) => ({ dy: -lt * 95, dx: Math.sin(lt * 5) * 26, op: clamp(1 - lt / 4.5) })
  });
  it(g, { s: tShock, e: sc.e, x: 300, y: 520, enter: 'slam', sfx: 'scratch', html: S.stamp('होसहवास उड्यो!', RED, 48) });
});

// 8 ---- LEAVES: "Be ready, next week I'll come for you." Kaal vanishes
scene('leaves', 0, (g, sc) => {
  G(g, BG.doorway());
  const tWarn = P(20), tGone = P(22);
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 280, y: 1185, scale: 1.5,
    pose: [[0, 'headGrab'], [tGone, 'think']],
    expr: [[0, 'scared'], [tGone, 'worried']]
  });
  person(g, KAAL, {
    s: sc.s, e: sc.e, x: 800, y: 1185, scale: 1.58, flip: -1,
    pose: [[0, 'point'], [tGone, 'idle']],
    expr: 'angry',
    talk: [[tWarn, PE(21)]],
    holdBack: { svg: SCYTHE, rot: -10 },
    fn: (t) => {
      if (t < tGone) return {};
      const f = clamp((t - tGone) / 1.1);
      return { dx: f * 180, op: 1 - f };
    }
  });
  it(g, { s: tWarn, e: tGone, x: 540, y: 470, enter: 'pop', loop: 'pulse', html: S.bubble('अर्को साता आउँछु!', 48, 430, 'right') });
  cue(tGone, 'whoosh', 0.7);
});

// 9 ---- PLAN: Clever idea! Builds thick heavy iron door & huge iron latch upstairs
scene('plan', 0, (g, sc) => {
  G(g, BG.atticForge());
  const tIdea = P(24), tDoor = P(25), tBolt = P(26);
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 340, y: 1185, scale: 1.5,
    pose: [[0, 'hips'], [tIdea, 'pointUp'], [tDoor, 'holdFront']],
    expr: [[0, 'angry'], [tIdea, 'grin'], [tDoor, 'strain']],
    hold: [[0, null], [tDoor, { svg: HAMMER, rot: -20 }]],
    fn: (t, lt) => {
      if (t >= tDoor) return { rot: Math.sin(t * 22) * 8, dx: Math.sin(t * 14) * 12 };
      return {};
    }
  });
  it(g, { s: tIdea, e: tDoor, x: 340, y: 500, enter: 'pop', loop: 'pulse', sfx: 'ding', html: `<text font-size="96" text-anchor="middle">💡</text>` });
  it(g, { s: tIdea + 0.3, e: tDoor, x: 640, y: 460, enter: 'pop', html: S.label('गजबको जुक्ति!', GREEN, '#fff', 50) });
  // Sparks flying as he builds the iron door
  [0, 1, 2].forEach(k => it(g, {
    s: tDoor + 0.4 + k * 0.4, e: sc.e, x: 630 + k * 40, y: 740 + k * 60, enter: 'pop', loop: 'spin', sfx: 'click',
    html: S.spark('#FFC93C')
  }));
  cue(tDoor + 0.6, 'boom', 0.6);
  cue(tDoor + 1.8, 'boom', 0.6);
  // Giant iron latch (आँख्लो) slamming onto the door
  it(g, {
    s: tBolt, e: sc.e, x: 670, y: 810, enter: 'slam', sfx: 'boom',
    html: `<rect x="-120" y="-26" width="240" height="52" rx="12" fill="#2C3E50" stroke="${INK}" stroke-width="8"/>
           <circle cx="-70" cy="0" r="18" fill="#95A5A6" stroke="${INK}" stroke-width="5"/>
           <circle cx="80" cy="0" r="22" fill="#95A5A6" stroke="${INK}" stroke-width="6"/>`
  });
  it(g, { s: tBolt + 0.3, e: sc.e, x: 340, y: 520, enter: 'pop', sfx: 'ding', html: S.label('फलामको आँख्लो!', '#34495E', '#FFC93C', 48) });
  SHAKES.push([tBolt + 0.1, 0.35, 14]);
});

// 10 ---- TRAP IN: One week later Kaal returns; man pretends to be calm & invites him to tour house
scene('trap_in', 0, (g, sc) => {
  G(g, BG.doorway());
  const tCalm = P(28), tInvite = P(29);
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 340, y: 1185, scale: 1.5,
    pose: [[0, 'idle'], [tCalm, 'namaste'], [tInvite, 'present']],
    expr: [[0, 'happy'], [tCalm, 'smug'], [tInvite, 'wink']],
    talk: [[tInvite, PE(29)]]
  });
  person(g, KAAL, {
    s: sc.s + 0.2, e: sc.e, x: 800, y: 1185, scale: 1.56, flip: -1,
    pose: [[0, 'idle'], [tInvite + 0.6, 'think']],
    expr: [[0, 'angry'], [tInvite + 0.6, 'neutral']],
    holdBack: { svg: SCYTHE, rot: -12 },
    path: [[sc.s + 0.2, 1180, 1185], [sc.s + 1.0, 800, 1185]],
    walk: [[sc.s + 0.2, sc.s + 1.0, 8]]
  });
  it(g, { s: sc.s + 0.2, e: tCalm, x: 540, y: 440, enter: 'pop', sfx: 'ding', html: S.label('१ हप्ता पछि...', RED, '#fff', 50) });
  it(g, { s: tInvite, e: sc.e, x: 470, y: 510, enter: 'pop', loop: 'float', html: S.bubble('मेरो घर त हेर्नुहोस्!', 46, 460, 'left') });
});

// 11 ---- TRAP LOCK: Kaal goes in -> man zips out -> SLAMS iron door -> bolts latch -> Kaal trapped!
scene('trap_lock', 0, (g, sc) => {
  G(g, BG.ironRoom());
  const tZip = P(31), tSlam = P(32), tBolt = P(33), tTry = P(34), tPrisoner = P(36);
  // Kaal enters room then gets trapped visibly behind the barred window of the iron door!
  person(g, KAAL, {
    s: sc.s, e: sc.e, x: 540, y: 1060, scale: 1.38,
    pose: [[0, 'idle'], [tSlam, 'armsUp']],
    expr: [[0, 'neutral'], [tSlam, 'shock'], [tTry, 'angry'], [tPrisoner, 'scared']],
    path: [[sc.s, 200, 1185], [tZip, 540, 1060]],
    walk: [[sc.s, tZip, 8]],
    fn: (t) => t >= tTry && t < tPrisoner ? { dx: Math.sin(t * 40) * 12 } : {}
  });
  // Heavy closed iron door panel with a true cutout window (fill-rule="evenodd") so Kaal shows through the bars!
  it(g, {
    s: tSlam, e: sc.e, x: 540, y: 790, enter: 'slide', from: -700, sfx: 'boom',
    html: `<path d="M-210 -390 H210 V390 H-210 Z M-150 -310 V-40 H150 V-310 Z" fill="#46525C" fill-rule="evenodd" stroke="${INK}" stroke-width="10"/>
           <rect x="-150" y="-310" width="300" height="270" rx="4" fill="rgba(20,28,38,0.18)" stroke="${INK}" stroke-width="8"/>
           ${[0, 1, 2, 3].map(i => `<rect x="${-105 + i * 64}" y="-310" width="16" height="270" fill="#95A5A6" stroke="${INK}" stroke-width="4"/>`).join('')}
           <rect x="-180" y="-10" width="360" height="170" rx="8" fill="#5A6875" stroke="${INK}" stroke-width="6"/>
           <rect x="-180" y="190" width="360" height="170" rx="8" fill="#5A6875" stroke="${INK}" stroke-width="6"/>`
  });
  SHAKES.push([tSlam + 0.1, 0.45, 22], [tTry + 0.5, 0.35, 14]);
  // Giant bolt + padlock sliding shut on tBolt
  it(g, {
    s: tBolt, e: sc.e, x: 710, y: 840, enter: 'slam', sfx: 'boom',
    html: `<rect x="-110" y="-24" width="220" height="48" rx="10" fill="#2C3E50" stroke="${INK}" stroke-width="7"/>
           <g transform="translate(80 44) scale(.75)">${LOCK_ICON(true)}</g>`
  });
  // Young man zipping out at lightning speed on tZip and cheering!
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 860, y: 1185, scale: 1.45, flip: -1,
    pose: [[0, 'present'], [tZip, 'idle'], [tBolt + 0.3, 'thumbs'], [tPrisoner, 'dance']],
    expr: [[0, 'happy'], [tZip, 'grin'], [tPrisoner, 'laugh']],
    path: [[sc.s, 420, 1185], [tZip, 420, 1185], [tZip + 0.45, 860, 1185]],
    walk: [[tZip, tZip + 0.45, 16, true]],
    side: [[tZip, true], [tZip + 0.45, false]]
  });
  it(g, { s: tSlam, e: tBolt + 0.4, x: 540, y: 405, sc: 0.88, enter: 'slam', sfx: null, html: S.stamp('ढ्याम्म!!', RED, 68) });
  it(g, { s: tPrisoner, e: sc.e, x: 540, y: 405, sc: 0.88, enter: 'slam', sfx: 'success', html: S.stamp('काल कैदी बन्यो!', GOLD, 54) });
});

// 12 ---- YEARS: Years passed, not a single creature died on Earth!
scene('years', 0, (g, sc) => {
  G(g, BG.park());
  const tZero = P(39);
  // Happy grandpa & passerby dancing alive on Earth
  person(g, 'grandpa', { s: sc.s, e: sc.e, x: 260, y: 1185, scale: 1.42, pose: 'dance', expr: 'laugh' });
  person(g, HERO, { s: sc.s, e: sc.e, x: 540, y: 1185, scale: 1.48, pose: 'armsUp', expr: 'grin', fn: (t, lt) => ({ dy: -Math.abs(Math.sin(lt * 6)) * 18 }) });
  person(g, BATUWA, { s: sc.s, e: sc.e, x: 820, y: 1185, scale: 1.42, flip: -1, pose: 'dance', expr: 'happy' });
  // Spinning calendar card
  it(g, {
    s: sc.s + 0.2, e: tZero, x: 540, y: 480, enter: 'pop', loop: 'pulse', sfx: 'tick',
    html: `<rect x="-170" y="-110" width="340" height="220" rx="18" fill="#fff" stroke="${INK}" stroke-width="8"/>
           <rect x="-170" y="-110" width="340" height="68" rx="18" fill="#2E86DE" stroke="${INK}" stroke-width="8"/>
           <text y="-64" font-size="38" font-weight="900" fill="#fff" text-anchor="middle">समय बित्यो</text>
           <text y="55" font-size="68" font-weight="900" fill="${INK}" text-anchor="middle">वर्षौँ...</text>`
  });
  it(g, { s: tZero, e: sc.e, x: 540, y: 490, enter: 'slam', sfx: 'ding', loop: 'pulse', html: S.label('पृथ्वीमा मृत्यु: ०', GREEN, '#fff', 56) });
});

// 13 ---- YAMLOK: Yamraj panics in Yamlok & descends to Earth
scene('yamlok', 0, (g, sc) => {
  G(g, BG.yamlok());
  const tWhere = P(41), tDescend = P(42);
  person(g, YAM, {
    s: sc.s, e: sc.e, x: 540, y: 1185, scale: 1.62,
    pose: [[0, 'headGrab'], [tWhere, 'shrug'], [tDescend, 'armsUp']],
    expr: [[0, 'shock'], [tWhere, 'worried'], [tDescend, 'angry']],
    hold: [[0, null], [tDescend, { svg: GADA, rot: 12 }]],
    fn: (t) => t >= tDescend ? { dy: eoc((t - tDescend) / 1.2) * 320 } : { dx: Math.sin(t * 28) * 8 }
  });
  it(g, { s: sc.s + 0.2, e: tDescend, x: 540, y: 460, enter: 'slam', sfx: 'boom', loop: 'shake', html: S.label('यमलोकमा खैलाबैला!', RED, '#fff', 52) });
  it(g, { s: tWhere, e: tDescend, x: 820, y: 670, enter: 'pop', sfx: 'boing', html: S.bubble('काल कहाँ हरायो?!', 44, 380, 'right') });
  cue(tDescend + 0.2, 'whoosh', 0.8);
  SHAKES.push([sc.s + 0.2, 0.35, 14]);
});

// 14 ---- RESCUE: Yamraj finds the house, opens the iron door, frees traumatized Kaal
scene('rescue', 0, (g, sc) => {
  G(g, BG.atticForge());
  const tOpen = P(44), tTrauma = P(45);
  // Yamraj walks up and opens the door
  person(g, YAM, {
    s: sc.s, e: sc.e, x: 320, y: 1185, scale: 1.56,
    pose: [[0, 'point'], [tOpen, 'armsUp'], [tTrauma, 'worried']],
    expr: [[0, 'angry'], [tOpen, 'shock'], [tTrauma, 'worried']],
    holdBack: { svg: GADA, rot: -15 },
    path: [[sc.s, 140, 1185], [sc.s + 0.9, 320, 1185]],
    walk: [[sc.s, sc.s + 0.9, 8]]
  });
  // Swinging open door panel when Yamraj opens it
  it(g, {
    s: sc.s, e: tOpen, x: 800, y: 795, enter: 'none', sfx: null,
    html: `<rect x="-185" y="-385" width="370" height="770" rx="8" fill="#46525C" stroke="${INK}" stroke-width="10"/>
           <g transform="translate(-120 40)">${LOCK_ICON(true)}</g>`
  });
  cue(tOpen, 'boom', 0.85);
  SHAKES.push([tOpen, 0.4, 18]);
  // Kaal emerges humiliated, trembling & traumatized!
  person(g, KAAL, {
    s: tOpen + 0.2, e: sc.e, x: 760, y: 1185, scale: 1.48, flip: -1,
    pose: [[0, 'kneel'], [tTrauma, 'headGrab']],
    expr: [[0, 'cry'], [tTrauma, 'scared']],
    fn: (t) => ({ dx: Math.sin(t * 38) * 6 })
  });
  it(g, { s: tTrauma, e: sc.e, x: 760, y: 520, enter: 'pop', loop: 'shake', sfx: 'boing', html: S.label('अपमान र पीडा 😢', '#5B4B6B', '#fff', 48) });
});

// 15 ---- BOON: Kaal folds hands ("I can't do this"); Yamraj grants invisibility power!
scene('boon', 0, (g, sc) => {
  G(g, BG.boonSky());
  const tPray = P(47), tYam = P(48), tPower = P(50), tInvis = P(51);
  // Kaal with folded hands (namaste) -> becomes translucent/invisible at tInvis!
  person(g, KAAL, {
    s: sc.s, e: sc.e, x: 760, y: 1185, scale: 1.5, flip: -1,
    pose: [[0, 'namaste'], [tPower, 'idle']],
    expr: [[0, 'cry'], [tYam, 'sad'], [tPower, 'shock'], [tInvis, 'mystic']],
    talk: [[tPray, PE(47)]],
    fn: (t) => {
      if (t >= tInvis) {
        const f = clamp((t - tInvis) / 0.8);
        return { op: lerp(1, 0.28, f) };
      }
      return {};
    }
  });
  // Yamraj blessing Kaal
  person(g, YAM, {
    s: sc.s, e: sc.e, x: 300, y: 1185, scale: 1.6,
    pose: [[0, 'idle'], [tYam, 'point'], [tPower, 'holdUp']],
    expr: [[0, 'worried'], [tYam, 'happy'], [tPower, 'mystic']],
    talk: [[P(49), PE(51)]],
    holdBack: { svg: GADA, rot: -12 }
  });
  it(g, { s: tPray, e: tYam, x: 640, y: 500, enter: 'pop', loop: 'shake', html: S.bubble('अब म सक्दिनँ प्रभु!', 44, 430, 'right') });
  // Golden blessing beam & sparkles when Yamraj grants invisibility
  it(g, {
    s: tPower, e: sc.e, x: 540, y: 740, enter: 'grow', sfx: 'success',
    html: `<path d="M-160 0 L180 -60 L180 120 Z" fill="#FFE7A0" opacity=".32"/>`,
    fn: (t, lt) => ({ op: 0.6 + 0.4 * Math.sin(lt * 8) })
  });
  [0, 1, 2, 3].forEach(k => it(g, {
    s: tPower + 0.2 + k * 0.15, e: sc.e, x: 680 + (k % 2) * 140, y: 660 + Math.floor(k / 2) * 140, enter: 'pop', loop: 'spin', sfx: k ? null : 'ding',
    html: S.spark('#FFE7A0')
  }));
  it(g, { s: tInvis + 0.2, e: sc.e, x: 540, y: 440, enter: 'slam', sfx: 'ding', html: S.stamp('अदृश्य शक्ति!', GOLD, 60) });
});

// 16 ---- OUTRO: Since that day Kaal became invisible — nobody can see him!
scene('outro', 0, (g, sc) => {
  G(g, BG.street());
  const tNow = P(53);
  // Ordinary person walking happily, unaware invisible Kaal is right behind them!
  person(g, HERO, {
    s: sc.s, e: sc.e, x: 660, y: 1185, scale: 1.48,
    pose: 'wave',
    expr: 'happy',
    fn: (t, lt) => ({ dy: -Math.abs(Math.sin(lt * 5)) * 8 })
  });
  // Invisible ghostly Kaal standing right next to them!
  person(g, KAAL, {
    s: sc.s, e: sc.e, x: 330, y: 1185, scale: 1.54,
    pose: [[0, 'idle'], [tNow, 'point']],
    expr: 'mystic',
    hold: { svg: SCYTHE, rot: 10 },
    fn: (t, lt) => ({
      dy: -10 + Math.sin(lt * 2.5) * 10,
      op: 0.34 + 0.12 * Math.sin(lt * 5)
    })
  });
  it(g, { s: sc.s + 0.3, e: sc.e, x: 330, y: 540, enter: 'pop', loop: 'float', sfx: 'whoosh', html: S.label('अदृश्य काल 👻', '#2E3B59', '#FFE07A', 46) });
  it(g, {
    s: PE(54) - 1.5, e: sc.e + 2, x: 540, y: 440, enter: 'pop', loop: 'pulse', sfx: 'ding',
    html: `<rect x="-250" y="-65" width="500" height="130" rx="65" fill="${RED}" stroke="${INK}" stroke-width="8"/>
           <text y="22" font-size="56" font-weight="900" fill="#fff" text-anchor="middle">+ FOLLOW गर्नुहोस्</text>`
  });
});
