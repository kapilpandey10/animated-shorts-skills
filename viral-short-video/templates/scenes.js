// =====================================================================================
// scenes.js — the ONLY file written per video. Example: "website banaye pachi 5 kaam" (Nepali).
// Every time comes from the narration:  at('words in the script')  /  at('…','e')  /  atWord('word', after)
// Canvas 1080x1920. Illustration zone y 300..1250. Captions own y ~1330..1700. HUD y 60..260.
// Full API: reference/animation-api.md
// =====================================================================================
function buildScenes(){
  const END = CONFIG.duration;
  // ---- sections: [intro, point1..pointN, outro]
  const S = [0, at('नम्बर एक'), at('नम्बर दुई'), at('नम्बर तीन'), at('नम्बर चार'), at('नम्बर पाँच'), at('त्यसैले')];
  const nx = i => (S[i+1] ?? END) - 0.12;               // end of section i
  const B  = i => S[i] + 2.6;                            // end of the number badge in section i
  const titles = ['', 'GOOGLE SEARCH CONSOLE', 'SITEMAP 🗺️', 'LLMS.TXT 🤖', 'OPEN GRAPH TAGS', 'BING WEBMASTER'];
  const chips  = ['', '#1 Search Console', '#2 Sitemap', '#3 llms.txt', '#4 Open Graph', '#5 Bing', ''];

  // ---- the host character (talks with the voice; expressions & poses keyed to words)
  const host = {skin:'#E8B48F', hair:'short', hairColor:'#1d1410', shirt:'#FF4D8D', pants:'#2b2f45', acc:'glasses'};

  // ================= HOOK
  const tWait = at('तर पख्नुस्');
  character({...host, s:0, e:tWait-0.1, x:260, y:1000, scale:0.9, expr:[[0,'happy'],[at('करोडपति'),'excited']], pose:[[0,'wave'],[1.6,'present'],[at('करोडपति'),'celebrate']]});
  browser(0.2, tWait-0.1, 690, 560, 'my-ai-website.com', '✨ Made with AI', {enter:'slideLeft'});
  sticker(at('बधाई'), at('अब रातारात')-0.1, 700, 300, 'बधाई छ! 🎉', 'green');
  particles(at('बधाई'), 1.6, {kind:'confetti', x:700, y:600});
  sticker(at('अब रातारात'), tWait-0.1, 700, 300, 'करोडपति 🤑', '', {loop:'pulse'});
  particles(at('अब रातारात'), 3, {kind:'money', mode:'rain', count:30});
  // record-scratch stop
  sfx(tWait-0.05, 'scratch', 1); shake(tWait, 0.4, 22);
  emoji(tWait, at('प्रतिशत')-0.05, 540, 680, '✋', 380, {enter:'slam', loop:'shake'});
  title(tWait+0.1, at('प्रतिशत')-0.05, 540, 1050, 'रोक्नुस्!', {anim:'slam', size:150, color:'#FF3B5C'});
  // 90% counter + character shocked
  const t90 = at('प्रतिशत');
  counter(t90, at('अनि के हुन्छ')-0.1, 540, 470, 0, 90, {suffix:'%', color:'#FF3B5C'});
  character({...host, s:t90+0.2, e:at('अनि के हुन्छ')-0.1, x:540, y:1020, scale:0.75, expr:'shocked', pose:'facepalm', enter:'slideUp'});
  camera(t90, {zoom:1}); camera(t90+3, {zoom:1.08, y:-40}); camera(at('अनि के हुन्छ'), {zoom:1});
  searchBar(at('अनि के हुन्छ'), at('ठ्याक्कै')-0.1, 540, 450, 'my-ai-website.com', at('अनि के हुन्छ')+0.3);
  item({s:at('तपाईंको वेबसाइट गुगलमा'), e:at('ठ्याक्कै')-0.1, x:540, y:830, enter:'pop', z:3,
        html:`<div class="card" style="width:860px;padding:50px;text-align:center">${emo('😶',180)}<div style="font-size:60px;margin-top:16px">0 results</div></div>`});
  emoji(at('तपाईंको वेबसाइट गुगलमा')+0.6, at('ठ्याक्कै')-0.1, 880, 1080, '🦗', 120, {loop:'hop'});
  sfx(at('तपाईंको वेबसाइट गुगलमा')+0.6, 'buzz', 0.4);
  chat(at('ठ्याक्कै'), nx(0), 540, 760, '😍 Crush 💘', [[at('ठ्याक्कै')+0.2,'me','Hi 👋 के छ?'],[at('ठ्याक्कै')+0.9,'me','रिप्लाई त गर न 🥺']],
       {status:[[at('ठ्याक्कै')+1.0,'Delivered ✓'],[atWord('म्यासेज', at('ठ्याक्कै')),'Not seen… ever 💀','#FF3B5C']]});
  emoji(atWord('म्यासेज', at('ठ्याक्कै')), nx(0), 840, 330, '💔', 220, {loop:'pulse'});

  // ================= POINTS (badge + 2-3 beats each)
  for (let i=1;i<=5;i++) badge(i, S[i], B(i), titles[i]);

  // #1 Search Console — shouting website, then shop in the jungle
  emoji(B(1), at('जङ्गलको')-0.1, 540, 820, '🌍', 440, {loop:'spin'});
  say(at('ओइ'), at('भनेर खबरै')-0.1, 540, 400, 'ओइ! म पनि छु है! 📢', {loop:'shake'});
  character({...host, s:at('भनेर खबरै'), e:at('जङ्गलको')-0.1, x:300, y:1010, scale:0.75, expr:'confused', pose:'shrug', look:-1});
  say(at('भनेर खबरै')+0.4, at('जङ्गलको')-0.1, 680, 460, 'सपना देखेर? 😴', {think:true});
  [[120,520,'🌳',220],[930,560,'🌲',240],[230,900,'🌴',230],[880,960,'🌳',260],[360,420,'🌲',160],[720,410,'🌳',170]]
    .forEach((t,k)=>emoji(at('जङ्गलको')+k*0.08, nx(1), t[0], t[1], t[2], t[3], {enter:'grow', loop:'sway'}));
  emoji(at('जङ्गलको')+0.3, nx(1), 540, 760, '🏪', 300, {loop:'none'});
  character({...host, s:at('जङ्गलको')+0.9, e:nx(1), x:800, y:1060, scale:0.6, expr:'sad', pose:'facepalm', talking:false, z:5});
  sticker(atWord('नजोड्नु', at('जङ्गलको')), nx(1), 540, 1150, '✅ Search Console जोड्नुस्', 'green', {loop:'pulse'});

  // #2 Sitemap — robot tour guide, then traffic jam
  draw(B(2), at('साइटम्याप हाल्नुभएन')-0.1, 540, 700, 'M150 20 L40 140 M150 20 L260 140 M40 140 L40 260 M260 140 L260 260', {w:700, h:700, color:'#fff', width:8, dur:0.9, z:1});
  [[540,430,'🏠 Home'],[250,720,'📄 About'],[830,720,'📝 Blog'],[250,1000,'🛒 Shop'],[830,1000,'📞 Contact']]
    .forEach((n,k)=>item({s:B(2)+0.2+k*0.15, e:at('साइटम्याप हाल्नुभएन')-0.1, x:n[0], y:n[1], enter:'pop', z:2, html:`<div class="node">${n[2]}</div>`}));
  const bot = emoji(B(2)+0.4, at('साइटम्याप हाल्नुभएन')-0.1, 540, 330, '🤖', 150, {loop:'none', z:5});
  updaters.push(t=>{const path=[[540,330],[250,610],[250,890],[830,610],[830,890]];const p=clamp((t-B(2)-0.6)/3)*(path.length-1);const k=Math.min(path.length-2,Math.floor(p)),f=eoc(p-k);bot.x=lerp(path[k][0],path[k+1][0],f);bot.y=lerp(path[k][1],path[k+1][1],f)-Math.abs(Math.sin(t*9))*20});
  sticker(at('टुरिस्ट'), at('साइटम्याप हाल्नुभएन')-0.1, 540, 1200, '🧭 Tour Guide', 'blue');
  const tJam = at('साइटम्याप हाल्नुभएन'), lanes=[560,760,960,1160];
  lanes.forEach((ly,li)=>{for(let c=0;c<6;c++){const car=item({s:tJam+li*0.1, e:nx(2), x:0, y:ly, enter:'fade', z:2, sfx:null, html:`<div class="emo" style="font-size:140px;transform:scaleX(${li%2?1:-1})">${['🚗','🚕','🚌','🚙','🛻','🚐','🏍️','🚚'][(li*3+c)%8]}</div>`});
    updaters.push(t=>{const dir=li%2?-1:1;car.x=((c*200+li*70+(t-tJam)*12*dir)%1200+1200)%1200-60})}});
  sticker(tJam+0.3, nx(2), 540, 400, '📍 कोटेश्वर चोक', 'green', {enter:'drop', loop:'none'});
  const tK = atWord('कोटेश्वर', tJam);
  const bot2 = emoji(tK-1.2, nx(2), 540, 860, '🤖', 190, {loop:'none', z:4});
  emoji(tK, at('अनि वाक्क'), 640, 760, '😵‍💫', 110, {loop:'wobble', z:5});
  sticker(tK+0.6, at('अनि वाक्क')-0.1, 300, 470, '📢 पीं पीं!', 'red', {loop:'shake'});
  updaters.push(t=>{const r=clamp((t-at('अनि वाक्क'))/1.2);bot2.x=540+eoc(r)*900});
  sticker(at('अनि वाक्क'), nx(2), 540, 1230, 'वाक्क! 🏃💨', 'red', {loop:'shake'}); sfx(at('अनि वाक्क'),'boing',0.8);

  // #3 llms.txt — danger, file, Google vs AI, chatbots don't know you
  burst(atWord('खतरनाक'), B(3)+0.6, 540, 1120, 'DANGER!', {size:460, font:90});
  item({s:at('एल-एल'), e:at('आजभोलि')-0.1, x:540, y:720, enter:'flip', loop:'float', html:`<div class="file"><div class="tab">📄 llms.txt</div><span id="ftxt"></span></div>`});
  typeText('ftxt', '# My AI Website\n> हामी के गर्छौं...\n\n## Pages\n- /about\n- /contact', at('एल-एल')+0.4, 1.6);
  bars(at('आजभोलि'), at('यो फाइल हाल्नुभएन')-0.1, 540, 720, [['🔍 Google',45],['🤖 AI',96]], {title:'मान्छे कहाँ सोध्छन्? 🤔', suffix:'%'});
  item({s:at('यो फाइल हाल्नुभएन'), e:at('एआई बाटै')-0.1, x:540, y:520, enter:'slideLeft', html:`<div class="box" style="font-size:50px;text-align:left">💬 ChatGPT:<br><span style="font-family:var(--fb)">"यो वेबसाइट? 🤷 चिन्दिनँ"</span></div>`});
  item({s:at('यो फाइल हाल्नुभएन')+1.4, e:at('एआई बाटै')-0.1, x:540, y:860, enter:'slideRight', html:`<div class="box" style="font-size:50px;text-align:left">✨ Gemini:<br><span style="font-family:var(--fb)">"कहिल्यै सुनिनँ! 🤔"</span></div>`});
  character({...host, s:at('एआई बाटै'), e:nx(3), x:540, y:1000, scale:0.8, expr:[[0,'smirk'],[at('सुहाएन'),'cool']], pose:[[0,'point'],[at('सुहाएन'),'thumbsup']]});
  say(at('अनि एआई लाई'), nx(3), 600, 430, 'AI लाई नै थाहा छैन? 🤦', {tail:'25%'});

  // #4 Open Graph — ugly link, scam look, then the pro preview card
  chat(B(4), nx(4), 540, 760, '👥 Family Group', [[at('फेसबुक')+0.3,'me','https://my-site.com/p?id=8f3k2x&ref=0'],[at('ठ्याक्कै ह्याकरले')+0.5,'them','🤨 ह्याक भयो कि क्या हो?'],[at('ठ्याक्कै ह्याकरले')+1.5,'them','Block गर्दिन्छु है 😤']]);
  sticker(at('न फोटो'), at('ठ्याक्कै ह्याकरले')-0.1, 300, 1160, '📷 फोटो छैन ❌', 'red');
  sticker(at('न राम्रो'), at('ठ्याक्कै ह्याकरले')-0.1, 760, 1260, '🏷️ टाइटल छैन ❌', 'red');
  emoji(at('ठ्याक्कै ह्याकरले'), at('हो,')-0.1, 860, 330, '☠️', 200, {loop:'pulse', z:6});
  burst(atWord('भाइरसको', at('ठ्याक्कै ह्याकरले')), at('हो,')-0.1, 300, 1180, 'VIRUS?!', {size:420, font:80, color:'#FF3B5C'});
  item({s:at('हो,'), e:nx(4), x:560, y:760, enter:'flip', z:7, html:`<div class="mine" style="width:500px;border-radius:34px;overflow:hidden;padding:0;box-shadow:0 30px 80px rgba(0,0,0,.5)"><div style="height:280px;background:linear-gradient(120deg,var(--a1),var(--a2));display:flex;align-items:center;justify-content:center">${emo('🚀',130)}</div><div style="padding:22px 28px;background:#1d4fb8;color:#fff"><div style="font-size:42px">My AI Website</div><div style="font-family:var(--fb);font-size:28px;opacity:.85">तपाईंको व्यवसाय, अब अनलाइन ✨</div></div></div>`});
  sticker(at('हो,')+0.8, nx(4), 540, 1230, '✅ OG Tags = इज्जत 😎', 'green', {loop:'pulse'}); sfx(at('हो,')+0.8,'success',0.7);

  // #5 Bing — eye-roll, data flow, quiet kid
  character({...host, s:B(5), e:at('मान्छेले नचलाए')-0.1, x:540, y:1000, scale:0.85, expr:[[0,'smirk'],[at('हेप्ने'),'angry']], pose:[[0,'shrug'],[at('हेप्ने'),'point']]});
  say(at('बिङ त कसले'), at('हेप्ने')-0.1, 540, 420, 'बिङ? कसले चलाउँछ र? 🤭', {think:true});
  sticker(at('हेप्ने'), at('मान्छेले नचलाए')-0.1, 540, 420, '☝️ हेप्ने होइन!', 'red', {enter:'slam', loop:'shake'});
  const tD = at('मान्छेले नचलाए');
  item({s:tD, e:at('क्लासमा')-0.1, x:540, y:470, enter:'drop', z:3, html:`<div class="box" style="font-size:66px">🔎 Bing</div>`});
  item({s:tD+1.2, e:at('क्लासमा')-0.1, x:270, y:960, enter:'pop', z:3, html:`<div class="box">💬 ChatGPT</div>`});
  item({s:tD+1.8, e:at('क्लासमा')-0.1, x:800, y:960, enter:'pop', z:3, html:`<div class="box">🪟 Microsoft AI</div>`});
  draw(tD+1.2, at('क्लासमा')-0.1, 400, 720, 'arrow', {rot:110, color:'#fff', width:12, w:260, h:260});
  draw(tD+1.8, at('क्लासमा')-0.1, 690, 720, 'arrow', {rot:70, color:'#fff', width:12, w:260, h:260});
  const tC = at('क्लासमा');
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const quiet=r===2&&c===3;emoji(tC+(r*4+c)*0.05, nx(5), 160+c*253, 520+r*250, quiet?'🤫':['😂','🗣️','🤪','😆','🙌','😜'][(r*4+c)%6], 140, {loop:quiet?'none':'chatter'})}
  emoji(tC+1.3, nx(5), 920, 900, '👑', 120, {enter:'drop', loop:'float', z:6});
  draw(tC+1.1, nx(5), 920, 1020, 'circle', {w:260, h:260, color:'var(--hl)', width:10});
  sticker(tC+1.6, nx(5), 540, 1230, 'चुपचाप = खतरनाक 😎', '', {loop:'pulse'});

  // ================= OUTRO / CTA
  const tO = S[6];
  item({s:tO, e:at('नत्र')-0.1, x:540, y:700, enter:'pop', loop:'pulse', html:`<div class="btn" style="background:var(--hl);color:#111">🔖 SAVE</div>`});
  emoji(tO+0.4, at('नत्र')-0.1, 700, 850, '👆', 200, {loop:'hop', z:5}); sfx(tO+0.6,'click',1);
  counter(at('नत्र'), at('यस्तै तितो')-0.1, 540, 520, 0, 2, {prefix:'👀 ', dur:3, size:200});
  character({...host, s:at('नत्र')+0.3, e:at('यस्तै तितो')-0.1, x:330, y:1020, scale:0.7, expr:'sad', pose:'shrug', talking:false});
  character({s:atWord('ममी', at('नत्र'))-0.3, e:at('यस्तै तितो')-0.1, x:760, y:1020, scale:0.7, gender:'f', hair:'bun', hairColor:'#3a2a20', shirt:'#2EE59D', skin:'#E8B48F', expr:'happy', pose:'wave', talking:false});
  sticker(atWord('ममी', at('नत्र')), at('यस्तै तितो')-0.1, 760, 640, 'ममी ❤️', 'white');
  const tF = at('यस्तै तितो');
  item({s:tF, e:END+1, x:540, y:700, enter:'pop', html:`<div class="btn" id="fbtn" style="background:#FF3B5C;color:#fff">➕ FOLLOW</div>`});
  emoji(tF+0.4, END+1, 720, 860, '👆', 200, {loop:'none', z:5});
  updaters.push(t=>{const b=$('fbtn');if(!b)return;const done=t>tF+1.2;b.textContent=done?'✓ FOLLOWING':'➕ FOLLOW';b.style.background=done?'#2EE59D':'#FF3B5C';b.style.color=done?'#063':'#fff'});
  sfx(tF+1.2,'success',0.8); particles(tF+1.2, 1.5, {kind:'stars', x:540, y:700});
  emoji(tF+0.6, END+1, 870, 560, '🔔', 150, {loop:'ring', z:6});

  return { sections:S, chips, badgeEnds:S.map((s,i)=>i>=1&&i<=5?B(i):0), points:5 };
}
