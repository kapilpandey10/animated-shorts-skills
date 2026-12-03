// =====================================================================================
// scenes.js — EXAMPLE VIDEO: "Gold & Silver: what's next?" (58 s funny Reel, English).
// Rewrite this file for every new video. Times come from the narration:
//   P(i) start of phrase i, PE(i) its end, W(i,k) k-th word of phrase i, WF(i,'word') first word containing 'word'.
// scene('<scene id from phrases.json>', 0, (g, sc) => { ...background, people, props... })
// people: person(g, 'presetName' | {spec}, {s,e,x,y,pose,expr,...})  (fig(g,{spec,...}) also works)
// =====================================================================================
// 1 ---- THIS IS BOB
scene('bob',0,(g,sc)=>{G(g,BG.street());
  fig(g,{s:sc.s,e:sc.e,x:520,y:1185,spec:'bob',pose:[[0,'wave']],expr:'happy',fn:(t,lt)=>({dy:-Math.abs(Math.sin(lt*7))*10})});
  it(g,{s:0.3,e:sc.e,x:840,y:700,enter:'pop',loop:'wobble',html:`${S.label('BOB',GOLD,INK,72)}<path d="M-40 70 C -80 140, -120 160, -170 170" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-170 170 L-130 140 M-170 170 L-128 192" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`});
});
// 2 ---- BUYS GOLD, UNCLE
scene('buy',0,(g,sc)=>{G(g,BG.shop());
  // calendar
  it(g,{s:sc.s,e:sc.e,x:880,y:560,enter:'none',sfx:null,html:`<rect x="-90" y="-110" width="180" height="220" rx="12" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="-90" y="-110" width="180" height="70" rx="12" fill="${RED}" stroke="${INK}" stroke-width="6"/><text y="-60" font-size="44" font-weight="900" fill="#fff" text-anchor="middle">JAN</text><text y="40" font-size="80" font-weight="900" fill="${INK}" text-anchor="middle">29</text><text y="90" font-size="30" font-weight="800" fill="${INK}" text-anchor="middle">2026</text>`});
  const tU=P(2);
  fig(g,{s:sc.s,e:sc.e,x:360,y:1190,spec:'bob',pose:[[0,'holdUp']],expr:[[0,'grin'],[tU,'happy']],hold:{svg:`<g transform="rotate(-10) translate(0 -20)">${S.bar(170)}</g>`},
     fn:(t,lt)=>({dy:t<tU?-Math.abs(Math.sin(lt*6))*14:0,rot:t>=P(3)?Math.sin(t*9)*2:0})});
  [[-90,-80],[100,-130],[20,-200]].forEach((p,k)=>it(g,{s:sc.s+0.3+k*0.15,e:tU,x:360+p[0]+90,y:540+p[1],enter:'pop',loop:'spin',sfx:k?null:'ding',html:S.spark()}));
  it(g,{s:WF(1,'$5,600'),e:P(2)+0.1,x:760,y:860,enter:'slam',loop:'pulse',html:S.label('$5,600 /oz',GOLD,INK,66)});
  fig(g,{s:tU-0.1,e:sc.e,x:820,y:1190,flip:-1,spec:'uncle',expr:[[0,'smug'],[P(3),'grin']],pose:[[0,'thumbs'],[P(3),'point']],talk:[[P(3),PE(3)]],
     path:[[tU-0.1,1200,1190],[tU+0.5,820,1190]],walk:[[tU-0.1,tU+0.5,11]],side:[[0,true],[tU+0.5,false]]});
  it(g,{s:P(3),e:sc.e,x:740,y:760,enter:'pop',loop:'shake',sfx:'boing',html:S.bubble('IT ONLY GOES UP!',50,560,'right')});
  it(g,{s:P(3)+0.2,e:sc.e,x:600,y:500,enter:'pop',loop:'float',sfx:null,html:S.arrowUp(GREEN,0.7)});
});
// 3 ---- CRASH
scene('crash',0,(g,sc)=>{G(g,BG.tvroom());
  const chart=G(g);const tG=P(4),tS=P(5),tO=P(6),t80=P(7);
  // two lines on the TV: gold (top) and silver (bottom)
  function line(t,y0,drop,start,col,lab){const N=40;let d='';for(let i=0;i<=N;i++){const f=i/N;const x=140+f*800;const vis=f<=clamp((t-sc.s)/1.2*0.75+ (t>start?clamp((t-start)/0.6)*0.25:0));if(!vis)break;let y=y0-f*120+Math.sin(i*1.7)*10;if(f>0.75&&t>start)y+=clamp((f-0.75)/0.25)*drop*eoc((t-start)/0.6);d+=(d?'L':'M')+x.toFixed(0)+' '+y.toFixed(0)+' '}
    return `<path d="${d}" stroke="${col}" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/><text x="150" y="${y0-150}" font-size="40" font-weight="900" fill="${col}">${lab}</text>`}
  ITEMS.push({s:sc.s,e:sc.e,g:chart,custom:t=>{chart.innerHTML=line(t,640,150,tG,GOLD,'GOLD')+line(t,860,300,tS,SILV,'SILVER')}});
  it(g,{s:tG+0.4,e:sc.e,x:880,y:700,enter:'slam',sfx:'boom',html:S.label('-10%',RED,'#fff',64)});
  it(g,{s:tS+0.4,e:sc.e,x:880,y:960,enter:'slam',sfx:'boom',html:S.label('-30%',RED,'#fff',72)});
  SHAKES.push([tG+0.4,0.35,14],[tS+0.4,0.5,24]);
  it(g,{s:tO,e:t80,x:540,y:500,enter:'slam',sfx:'boom',html:S.stamp('IN ONE DAY')});
  it(g,{s:t80,e:sc.e,x:540,y:520,enter:'slam',sfx:'scratch',html:S.stamp('WORST SINCE 1980',RED,64)});
  it(g,{s:t80+0.3,e:sc.e,x:880,y:330,enter:'drop',loop:'spin',sfx:null,html:`<line x1="0" y1="-200" x2="0" y2="-60" stroke="${INK}" stroke-width="5"/><circle r="62" fill="#C9D3DA" stroke="${INK}" stroke-width="6"/>${Array.from({length:10},(_,i)=>`<rect x="${-60+(i%5)*24}" y="${-50+Math.floor(i/5)*48}" width="20" height="20" fill="#fff" opacity=".6"/>`).join('')}`});
  const bob=fig(g,{s:sc.s,e:sc.e,x:540,y:1190,spec:'bob',
    pose:[[0,'holdFront'],[tG,'holdFront'],[tS,'idle'],[tO,'headGrab']],expr:[[0,'happy'],[tG,'worried'],[tS,'shock'],[t80,'dizzy']],
    hold:[[0,{svg:`<g transform="translate(10 -10) scale(.8)">${S.bar(160)}</g>`}],[tS,null]],
    fn:(t,lt)=>{const f=eoc((t-t80-0.4)/0.5);return {rot:t>t80+0.4?-f*80:(t>tO&&t<t80?Math.sin(t*40)*3:0),dx:t>t80+0.4?f*170:0}}});
  // dropped bar falling + cracking
  it(g,{s:tS,e:sc.e,x:610,y:900,enter:'none',sfx:null,html:`<g>${S.bar(140)}</g><path d="M-10 -28 L6 -4 L-8 10 L8 30" stroke="${INK}" stroke-width="5" fill="none"/>`,fn:(t,lt)=>({dy:eoc(lt/0.4)*250,rot:eoc(lt/0.4)*30})});
  cue(tS+0.4,'boom',0.6);
  [0,1,2].forEach(k=>it(g,{s:t80+0.6,e:sc.e,x:460+k*50,y:850,enter:'pop',sfx:null,html:S.spark('#FFE07A'),fn:(t,lt)=>({dx:Math.cos(lt*4+k*2.1)*70,dy:Math.sin(lt*4+k*2.1)*22})}));
});
// 4 ---- DINNER
scene('dinner',0,(g,sc)=>{G(g,BG.dining());const t0=sc.s;
  const rain=g.querySelector('#rain');ITEMS.push({s:sc.s,e:sc.e,g:G(g),custom:t=>{let s='';for(let i=0;i<14;i++){const x=710+((i*53)%280),y=410+((i*97+t*700)%360);s+=`<path d="M${x} ${y} l-6 26"/>`}rain.innerHTML=s}});
  // uncle at the window (crying), drawn behind table
  fig(g,{s:sc.s,e:sc.e,x:930,y:900,scale:1.1,spec:'uncle',expr:'cry',pose:'facepalm',fn:(t,lt)=>({dy:Math.sin(lt*3)*4})});
  G(g,`<g transform="translate(850 590)"><rect x="-150" y="-190" width="300" height="380" fill="none" stroke="${INK}" stroke-width="8"/></g>`);
  // family sitting
  fig(g,{s:sc.s,e:sc.e,x:170,y:1150,scale:1.25,spec:'wife',expr:'happy',pose:'sitEat',side:true});
  fig(g,{s:sc.s,e:sc.e,x:560,y:1150,scale:1.25,spec:'bob',expr:[[0,'smug']],pose:'sitEat',side:true,flip:-1,talk:[]});
  fig(g,{s:sc.s,e:sc.e,x:370,y:1150,spec:'boy',expr:'grin',pose:'armsUp',fn:(t,lt)=>({dy:-Math.abs(Math.sin(lt*6))*10})});
  // table
  G(g,`<rect x="40" y="960" width="680" height="40" rx="10" fill="#7A5232" stroke="${INK}" stroke-width="7"/><rect x="80" y="1000" width="26" height="180" fill="#7A5232" stroke="${INK}" stroke-width="6"/><rect x="650" y="1000" width="26" height="180" fill="#7A5232" stroke="${INK}" stroke-width="6"/>
   <ellipse cx="380" cy="930" rx="110" ry="40" fill="#D98B4A" stroke="${INK}" stroke-width="6"/><ellipse cx="200" cy="955" rx="60" ry="14" fill="#fff" stroke="${INK}" stroke-width="5"/><ellipse cx="560" cy="955" rx="60" ry="14" fill="#fff" stroke="${INK}" stroke-width="5"/>`);
  it(g,{s:t0+0.4,e:sc.e,x:500,y:600,enter:'drop',loop:'wobble',sfx:'whoosh',html:`<rect x="-170" y="-60" width="340" height="120" rx="10" fill="#fff" stroke="${INK}" stroke-width="7"/><text y="18" font-size="50" font-weight="900" fill="${RED}" text-anchor="middle">NO UNCLES</text><path d="M-150 50 L150 -50" stroke="${RED}" stroke-width="8" opacity="0"/>`});
});
// 5 ---- BIG BANKS 6300 -> 3600
scene('banks',0,(g,sc)=>{G(g,BG.office());const t1=sc.s,tT=P(10),t36=P(11),tSv=P(12);
  const ch=G(g);ITEMS.push({s:sc.s,e:sc.e,g:ch,custom:t=>{const up=eoc((t-t1-0.3)/1.6),dn=eoc((t-t36)/0.8);const N=30;let d='';
    for(let i=0;i<=N;i++){const f=i/N;if(f>up)break;const x=160+f*740;let y=880-f*f*420-Math.sin(i*1.3)*14;if(t>t36&&f>0.5)y+=dn*(f-0.5)/0.5*560;d+=(d?'L':'M')+x.toFixed(0)+' '+y.toFixed(0)+' '}
    ch.innerHTML=`<path d="${d}" stroke="${t>t36?RED:GREEN}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}});
  // rocket with target
  const rk=it(g,{s:t1+0.6,e:sc.e,x:860,y:470,enter:'pop',sfx:'whoosh',html:`<g transform="rotate(40)"><path d="M0 -70 C 30 -40, 30 30, 20 50 L-20 50 C -30 30, -30 -40, 0 -70 Z" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cy="-10" r="12" fill="#8FD3F4" stroke="${INK}" stroke-width="5"/><path d="M-20 40 L-36 66 L-14 54 Z M20 40 L36 66 L14 54 Z" fill="${RED}" stroke="${INK}" stroke-width="5"/><path class="fl" d="M-12 54 L0 90 L12 54 Z" fill="#F7A23B" stroke="${INK}" stroke-width="4"/></g>`,
    fn:(t,lt)=>t<tT?{dy:Math.sin(lt*20)*3}:t<t36?{dx:Math.sin(t*50)*6,rot:Math.sin(t*30)*4}:{dy:eoc((t-t36)/0.9)*560,dx:-eoc((t-t36)/0.9)*120,rot:(t-t36)*260}});
  it(g,{s:t1+0.8,e:t36,x:440,y:460,enter:'pop',loop:'pulse',html:S.label('$6,300 by XMAS? 🎄',GREEN,'#fff',50)});
  cue(tT,'scratch',0.9);
  it(g,{s:t36,e:sc.e,x:470,y:460,enter:'slam',sfx:'boom',html:S.label('TODAY: $3,600',RED,'#fff',62)});SHAKES.push([t36+0.1,0.4,18]);
  fig(g,{s:sc.s,e:sc.e,x:250,y:1190,spec:'banker',
     pose:[[0,'present'],[tT,'idle'],[t36,'headGrab']],expr:[[0,'grin'],[tT,'worried'],[t36,'shock']],talk:[],
     extra:(t)=>t>tT?`<g transform="translate(60 -380)">${S.sweat()}</g>`:''});
  // silver coin, crying, -65%
  it(g,{s:tSv,e:sc.e,x:820,y:1090,enter:'none',sfx:'boing',html:`${S.coin(80,SILV,SILVD,'')}<path d="M-30 -14 Q-20 -6 -10 -14 M10 -14 Q20 -6 30 -14" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-22 30 Q0 10 22 30" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-20 -8 L-22 40 M20 -8 L22 40" stroke="#7CC8EE" stroke-width="8" stroke-linecap="round"/>`,
     fn:(t,lt)=>({dx:(1-eoc(lt/0.8))*400,rot:-(1-eoc(lt/0.8))*360})});
  it(g,{s:tSv+0.6,e:sc.e,x:820,y:900,enter:'slam',sfx:'boom',html:S.label('SILVER -65%',RED,'#fff',54)});
});
// 6 ---- RATES UP, GOLD NEVER PAYS FOR LUNCH
scene('lunch',0,(g,sc)=>{G(g,BG.diner());const tZ=P(14),tL=P(15);
  it(g,{s:sc.s+0.2,e:sc.e,x:820,y:445,enter:'pop',sfx:'ding',html:`<text x="-130" y="-26" font-size="34" font-weight="900" fill="#fff">INTEREST</text><text x="-130" y="22" font-size="34" font-weight="900" fill="#fff">RATES</text><g transform="translate(90 0) scale(.55)">${S.arrowUp(GREEN)}</g>`,loop:'pulse'});
  // table
  G(g,`<rect x="180" y="960" width="720" height="40" rx="10" fill="#B5462F" stroke="${INK}" stroke-width="7"/><rect x="520" y="1000" width="40" height="180" fill="#B5462F" stroke="${INK}" stroke-width="6"/>
    <ellipse cx="330" cy="950" rx="70" ry="16" fill="#fff" stroke="${INK}" stroke-width="5"/><ellipse cx="760" cy="950" rx="70" ry="16" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M300 940 q30 -40 60 0" fill="#E0A05A" stroke="${INK}" stroke-width="5"/>`);
  fig(g,{s:sc.s,e:sc.e,x:230,y:1150,scale:1.35,spec:'bob',side:true,pose:[[0,'sitEat'],[tL+0.9,'sit']],expr:[[0,'happy'],[tL+0.7,'sad']],
     hold:[[0,null],[tL+1.0,{svg:`<rect x="-30" y="-20" width="60" height="40" rx="6" fill="#7A5A3A" stroke="${INK}" stroke-width="5"/><circle cx="20" cy="-30" r="8" fill="#C9C2A8" stroke="${INK}" stroke-width="3"/>`}]]});
  const goldy=fig(g,{s:sc.s,e:sc.e,x:850,y:1150,scale:1.35,flip:-1,spec:'goldBar',side:false,pose:[[0,'hips'],[tL+0.6,'thumbs']],expr:[[0,'smug'],[tL+0.6,'whistle']],
     fn:(t,lt)=>({dy:0})});
  it(g,{s:tZ,e:tL,x:850,y:620,enter:'slam',sfx:'buzz',html:S.label('0% INTEREST',RED,'#fff',54)});
  // the bill
  it(g,{s:tL+0.3,e:sc.e,x:560,y:900,enter:'drop',sfx:'cash',html:`<rect x="-60" y="-80" width="120" height="160" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M-36 -40 L36 -40 M-36 -10 L36 -10 M-36 20 L10 20" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><text y="66" font-size="30" font-weight="900" text-anchor="middle" fill="${RED}">$$$</text>`,
     fn:(t,lt)=>({dx:-eoc((lt-1.0)/0.5)*170})});
  it(g,{s:tL+0.6,e:sc.e,x:930,y:560,enter:'pop',loop:'float',sfx:null,html:`<text font-size="80" text-anchor="middle">🎵</text>`});
  it(g,{s:tL+1.2,e:sc.e,x:300,y:640,enter:'pop',sfx:'boing',html:`${S.label('AGAIN?!',INK,'#fff',52)}`,loop:'shake'});
});
// 7 ---- CENTRAL BANKS BLACK FRIDAY
scene('central',0,(g,sc)=>{G(g,BG.bank());const t0=sc.s;
  it(g,{s:t0+0.2,e:sc.e,x:540,y:395,sc:0.85,enter:'drop',loop:'wobble',sfx:'whoosh',html:`<rect x="-330" y="-70" width="660" height="140" rx="14" fill="${INK}" stroke="${GOLD}" stroke-width="8"/><text y="-8" font-size="56" font-weight="900" fill="#fff" text-anchor="middle">BLACK FRIDAY</text><text y="50" font-size="44" font-weight="900" fill="${GOLD}" text-anchor="middle">GOLD SALE!!!</text>`});
  const runners=[[0,'#33475B',RED],[0.45,'#4A5B3A','#E3B23C'],[0.9,'#5B3A4A','#3E9E5B'],[1.35,'#33475B','#7E57C2'],[1.8,'#4A5B3A',RED]];
  runners.forEach(([d,suit,tie],k)=>{const s=t0+0.3+d;fig(g,{s,e:sc.e,y:1190,x:0,scale:1.15,spec:{preset:'businessman',top:{color:suit,tie},bottom:{color:suit},face:{glasses:k%2===0?'round':'none'}},side:true,expr:'grin',
     path:[[s,-150],[s+2.6,1250]].map(p=>[p[0],p[1],1190]),walk:[[s,s+3,15,true]],
     hold:{svg:`<g transform="translate(10 -40) rotate(-10)">${[0,1,2].map(j=>`<g transform="translate(0 ${-j*34}) scale(.55)">${S.bar(150)}</g>`).join('')}</g>`}});cue(s,'whoosh',0.4)});
  it(g,{s:t0+1.2,e:sc.e,x:850,y:820,enter:'pop',loop:'pulse',html:S.label('🛒 BUY BUY BUY',GOLD,INK,46)});
});
// 8 ---- STAIRS: gold one step, silver three then falls
scene('stairs',0,(g,sc)=>{sc.zoom=1.28;sc.fy=1080;G(g,BG.stairs());const t1=P(18),t3=P(19),tF=P(20);
  const stepX=i=>390+i*115, stepY=i=>1180-i*95;
  fig(g,{s:sc.s,e:sc.e,x:0,y:0,scale:1.0,spec:{preset:'goldBar',width:200},expr:'smug',pose:'hips',side:true,
     path:[[sc.s,stepX(0)-120,stepY(0)],[t1,stepX(0)-120,stepY(0)],[t1+0.6,stepX(1)-40,stepY(1)]],walk:[[t1,t1+0.6,8]]});
  it(g,{s:t1,e:t3,x:stepX(1)-40,y:stepY(1)-330,enter:'pop',sfx:null,html:S.label('1 step',GOLD,INK,44)});
  fig(g,{s:sc.s,e:sc.e,x:0,y:0,scale:0.8,spec:{preset:'silverBar',width:170},side:false,
     expr:[[0,'grin'],[tF,'shock'],[tF+1.0,'dizzy']],pose:[[0,'armsUp'],[tF,'headGrab']],
     fn:(t,lt)=>{ // hyper bounce, jump 3 steps, then tumble to the bottom
       const baseX=stepX(0)+60,baseY=stepY(0);
       if(t<t3)return {dx:baseX,dy:baseY-Math.abs(Math.sin(lt*11))*60};
       if(t<tF){const f=clamp((t-t3)/0.7);const x=lerp(baseX,stepX(3)+40,f),y=lerp(baseY,stepY(3),f)-Math.sin(f*Math.PI)*260;return {dx:x,dy:y,pose:POSE.armsUp}}
       const f=clamp((t-tF)/1.2);const x=lerp(stepX(3)+40,stepX(0)+30,f),y=lerp(stepY(3),baseY,f)-Math.abs(Math.sin(f*Math.PI*3))*90*(1-f);return {dx:x,dy:y,rot:f<1?f*720:0}}});
  it(g,{s:t3+0.2,e:tF,x:stepX(3)+40,y:stepY(3)-300,enter:'pop',sfx:'boing',html:S.label('3 steps!!',SILV,INK,44)});
  it(g,{s:tF+1.1,e:sc.e,x:stepX(0)+30,y:stepY(0)-300,enter:'pop',loop:'spin',sfx:null,html:S.spark('#FFE07A')});
  cue(tF+0.3,'boom',0.5);cue(tF+0.7,'boom',0.5);cue(tF+1.1,'boom',0.6);
  it(g,{s:sc.s+0.3,e:t1,x:600,y:610,enter:'pop',loop:'shake',html:S.label('Ag = hyper little bro',SILV,INK,40)});
});
// 9 ---- FORTUNE TELLER
scene('future',0,(g,sc)=>{G(g,BG.tent());const t27=P(22),tN=P(23);
  fig(g,{s:sc.s,e:sc.e,x:740,y:1060,scale:1.35,flip:-1,spec:'fortuneTeller',expr:[[0,'mystic'],[tN,'worried']],pose:[[0,'holdBoth'],[tN,'shrug']],talk:[]});
  fig(g,{s:sc.s,e:sc.e,x:230,y:1150,scale:1.3,spec:'bob',side:true,pose:[[0,'sit'],[tN+0.3,'shrug']],expr:[[0,'happy'],[t27,'grin'],[tN,'neutral']]});
  G(g,`<path d="M330 930 L960 930 L1000 1180 L290 1180 Z" fill="#7B3F6E" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M330 930 L960 930" stroke="${GOLD}" stroke-width="10"/>`);
  const ball=G(g);ITEMS.push({s:sc.s,e:sc.e,g:ball,custom:t=>{const glow=0.5+0.5*Math.sin(t*5);let inner='';
     if(t>=t27&&t<tN){const f=eoc((t-t27)/1.0);let d='';for(let i=0;i<=20;i++){if(i/20>f)break;d+=(i?'L':'M')+(-70+i*7)+' '+(30-i*2.6+Math.sin(i)*6)+' '}inner=`<path d="${d}" stroke="${GREEN}" stroke-width="8" fill="none" stroke-linecap="round"/><text y="-42" font-size="34" font-weight="900" text-anchor="middle" fill="#fff">2027</text>`}
     if(t>=tN)inner=`<text y="34" font-size="110" font-weight="900" text-anchor="middle" fill="#fff">?</text>`;
     ball.innerHTML=`<g transform="translate(620 830)"><circle r="${130+glow*20}" fill="#B7E3F5" opacity=".25"/><circle r="105" fill="#9FD3EA" stroke="${INK}" stroke-width="7"/><circle cx="-40" cy="-40" r="20" fill="#fff" opacity=".6"/>${inner}<path d="M-80 100 L80 100 L60 130 L-60 130 Z" fill="${GOLDD}" stroke="${INK}" stroke-width="6"/></g>`}});
  cue(sc.s+0.2,'rise',0.4);cue(t27,'ding',0.6);cue(tN,'buzz',0.5);
  it(g,{s:tN+0.2,e:sc.e,x:540,y:380,enter:'slam',sfx:'boom',html:S.stamp('NOBODY KNOWS',INK,58)});
});
// 10 ---- NOT FINANCIAL ADVICE + PICKLE JAR
scene('jar',0,(g,sc)=>{G(g,BG.kitchen());const tJ=P(25);
  it(g,{s:sc.s+0.1,e:sc.e,x:540,y:420,enter:'slam',sfx:'boom',html:S.stamp('NOT FINANCIAL ADVICE',RED,56)});
  fig(g,{s:sc.s,e:sc.e,x:540,y:1190,spec:'bob',pose:'jar',expr:[[0,'neutral'],[tJ,'strain']],
     extra:(t,lt,h)=>`<g transform="translate(0 -150) scale(.72)"><g transform="rotate(${t>tJ?Math.sin(t*40)*6:0})"><rect x="-62" y="-90" width="124" height="150" rx="26" fill="#B8E0C2" opacity=".85" stroke="${INK}" stroke-width="6"/><rect x="-66" y="-112" width="132" height="34" rx="8" fill="${RED}" stroke="${INK}" stroke-width="6"/>${[0,1,2].map(i=>`<rect x="${-40+i*28}" y="${-60+(i%2)*20}" width="22" height="80" rx="11" fill="#5E9E4A" stroke="${INK}" stroke-width="4"/>`).join('')}</g></g>`+(t>tJ?`<g transform="translate(80 -400)">${S.sweat()}</g><g transform="translate(-90 -380) scale(.8)">${S.sweat()}</g>`:''),
     fn:(t,lt)=>({dx:t>tJ?Math.sin(t*50)*4:0})});
  it(g,{s:tJ+0.3,e:sc.e,x:820,y:760,enter:'pop',sfx:'buzz',loop:'shake',html:S.label('0/10 strength',INK,'#fff',42)});
});
// 11 ---- FOLLOW (subway walk, checks price)
scene('follow',0,(g,sc)=>{G(g,BG.subway());const t0=sc.s,tC=WF(26,'checks');
  const bob=fig(g,{s:sc.s,e:sc.e,y:1190,x:0,spec:'bob',side:true,expr:[[0,'happy'],[tC+0.2,'shock']],
     path:[[t0,120,1190],[tC+0.2,520,1190]],walk:[[t0,tC+0.2,9]],pose:[[0,'holdFront'],[tC+0.2,'holdFront']],
     hold:{svg:`<g transform="translate(10 -26) rotate(-15) scale(.62)">${S.phone()}</g>`},
     fn:(t,lt)=>t>tC+0.9?{rot:-eoc((t-tC-0.9)/0.4)*85,dx:eoc((t-tC-0.9)/0.4)*170}:{}});
  it(g,{s:tC+0.2,e:sc.e,x:780,y:660,enter:'pop',sfx:'buzz',html:`<rect x="-150" y="-90" width="300" height="180" rx="20" fill="#fff" stroke="${INK}" stroke-width="7"/><text y="-20" font-size="40" font-weight="900" text-anchor="middle" fill="${INK}">GOLD</text><g transform="translate(0 40) scale(.4)">${S.arrowDown(RED)}</g>`});
  // foreground pillars (like a real camera passing)
  const pil=G(g);ITEMS.push({s:sc.s,e:sc.e,g:pil,custom:t=>{const x=900-(t-t0)*260;const x2=1250-(t-t0)*520;pil.innerHTML=`<rect x="${x2}" y="0" width="70" height="1920" fill="#22313A"/>`}});
  it(g,{s:PE(26)-1.2,e:sc.e+2,x:540,y:440,enter:'pop',loop:'pulse',sfx:'ding',html:`<rect x="-250" y="-70" width="500" height="140" rx="70" fill="${RED}" stroke="${INK}" stroke-width="8"/><text y="24" font-size="66" font-weight="900" fill="#fff" text-anchor="middle">+ FOLLOW</text>`});
});

