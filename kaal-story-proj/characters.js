// =====================================================================================
// characters.js — 2D stick-cartoon character system (rig + wardrobe + cast).
// Every character is a plain JSON "spec", so an AI model can design new people by writing JSON:
//   person(parent, 'grandma', {s,e,x,y, pose, expr, ...})                // preset from CAST
//   person(parent, {base:'woman', hair:{style:'ponytail',color:'#3B2A20'}, top:{type:'saree',color:'#C2185B',color2:'#FFC107'}}, {...})
//   person(parent, {preset:'wife', top:{type:'dress',color:'#2E86DE'}}, {...})  // preset + overrides
// Full schema: reference/characters.md
// =====================================================================================
const SKIN={classic:'#F7F5EF',fair:'#F6DCC4',light:'#EDC3A0',tan:'#D49A72',brown:'#A86B45',deep:'#6E4128'};
const BUILD={ // proportions: head radius, body ellipse, leg + arm segment lengths, default scale
 average:{hr:62,brx:46,bry:64,th:66,sh:64,ua:58,fa:56,scale:1.55},
 slim:{hr:60,brx:37,bry:66,th:68,sh:66,ua:58,fa:56,scale:1.55},
 wide:{hr:62,brx:60,bry:66,th:62,sh:60,ua:58,fa:56,scale:1.55},
 tall:{hr:62,brx:44,bry:70,th:76,sh:74,ua:62,fa:60,scale:1.55},
 teen:{hr:58,brx:39,bry:56,th:58,sh:56,ua:50,fa:48,scale:1.55},
 kid:{hr:56,brx:35,bry:44,th:40,sh:38,ua:38,fa:36,scale:1.55},
 baby:{hr:54,brx:36,bry:34,th:22,sh:20,ua:28,fa:26,scale:1.55},
 bar:{hr:0,brx:95,bry:78,th:66,sh:64,ua:58,fa:56,scale:1.2},
};
// ---------------------------------------------------------------- the cast (edit / extend freely)
const CAST={
 bob:{base:'man',hair:{style:'cowlick'}},
 man:{base:'man',hair:{style:'short',color:'#2B2B2B'},top:{type:'tshirt',color:'#4A90C2'},bottom:{type:'pants',color:'#2F3E4A'}},
 woman:{base:'woman',hair:{style:'long',color:'#5A3A2A'},top:{type:'dress',color:'#E07A8B'}},
 husband:{base:'man',hair:{style:'side',color:'#2B2B2B'},top:{type:'shirt',color:'#7FA7C9'},bottom:{type:'pants',color:'#3A3F4A'},face:{mustache:'classic'}},
 wife:{base:'woman',hair:{style:'bun',color:'#2B1D16'},top:{type:'saree',color:'#C2185B',color2:'#F5B700'},acc:['bindi','earrings','bangles']},
 boy:{base:'boy',hair:{style:'spiky',color:'#2B2B2B'},top:{type:'tshirt',color:'#F0A030'},bottom:{type:'shorts',color:'#3C6E91'}},
 girl:{base:'girl',hair:{style:'pigtails',color:'#3B2A20'},top:{type:'dress',color:'#9B59B6'},acc:['hairbow']},
 baby:{base:'baby',hair:{style:'babytuft'},top:{type:'onesie',color:'#9AD0EC'},acc:['pacifier']},
 teenBoy:{base:'teenBoy',hair:{style:'curly',color:'#2B1D16'},top:{type:'hoodie',color:'#2E4057'},bottom:{type:'pants',color:'#5B6770'}},
 teenGirl:{base:'teenGirl',hair:{style:'ponytail',color:'#4A2E1E'},top:{type:'tshirt',color:'#F7D04D'},bottom:{type:'skirt',color:'#2E86DE'}},
 grandpa:{base:'grandpa',hair:{style:'bald'},face:{mustache:'thick',glasses:'round',mustacheColor:'#D8D8D8'},top:{type:'sweater',color:'#8E6E53'},bottom:{type:'pants',color:'#5A4A3A'},acc:['cane']},
 grandma:{base:'grandma',hair:{style:'bun',color:'#D9D9D9'},face:{glasses:'round'},top:{type:'shawl',color:'#7D5BA6',color2:'#C9A0DC'},bottom:{type:'skirt',color:'#5D4E75',long:true},acc:['cane','pearls']},
 uncle:{base:'man',build:'wide',hair:{style:'short',color:'#3A2A20'},head:{wear:'flatcap',color:'#8A6A4A'},face:{mustache:'classic',mustacheColor:'#5A3F2C'}},
 aunt:{base:'woman',build:'wide',hair:{style:'curly',color:'#3A2418'},top:{type:'dress',color:'#2BAE8E'},acc:['earrings','pearls']},
 businessman:{base:'man',hair:{style:'side',color:'#222'},top:{type:'suit',color:'#2F3E50'},bottom:{type:'pants',color:'#2F3E50'},acc:['tie']},
 businesswoman:{base:'woman',hair:{style:'bobcut',color:'#3A2A20'},top:{type:'suit',color:'#5C4B8A'},bottom:{type:'skirt',color:'#5C4B8A'}},
 banker:{base:'man',hair:{style:'side',color:'#555'},face:{glasses:'square'},top:{type:'suit',color:'#33475B'},bottom:{type:'pants',color:'#33475B'},acc:['tie']},
 doctor:{base:'woman',hair:{style:'ponytail',color:'#2B1D16'},top:{type:'labcoat',color:'#FFFFFF',color2:'#7FB3D5'},acc:['stethoscope']},
 nurse:{base:'woman',hair:{style:'bun',color:'#3B2A20'},head:{wear:'nursecap'},top:{type:'scrubs',color:'#76C7C0'},bottom:{type:'pants',color:'#76C7C0'}},
 police:{base:'man',hair:{style:'short',color:'#222'},head:{wear:'policecap',color:'#1F3A5F'},top:{type:'uniform',color:'#2C4F7C'},bottom:{type:'pants',color:'#1F3A5F'},acc:['badge']},
 teacher:{base:'woman',hair:{style:'bobcut',color:'#4A3426'},face:{glasses:'square'},top:{type:'cardigan',color:'#C0392B',color2:'#F4E9D8'},bottom:{type:'skirt',color:'#34495E'}},
 student:{base:'teenBoy',hair:{style:'side',color:'#222'},top:{type:'schooluniform',color:'#FFFFFF',color2:'#1F4E79'},bottom:{type:'pants',color:'#1F4E79'},acc:['backpack']},
 chef:{base:'man',hair:{style:'short',color:'#222'},head:{wear:'chef'},top:{type:'chefcoat',color:'#FFFFFF'},bottom:{type:'pants',color:'#333'},face:{mustache:'classic'}},
 farmer:{base:'man',hair:{style:'short',color:'#3A2A20'},head:{wear:'strawhat'},top:{type:'overalls',color:'#3B6EA5',color2:'#C0392B'},bottom:{type:'pants',color:'#3B6EA5'}},
 nepaliMan:{base:'man',hair:{style:'short',color:'#1E1E1E'},head:{wear:'dhakatopi'},top:{type:'daura',color:'#F1EAD8'},bottom:{type:'pants',color:'#F1EAD8'},acc:['waistcoat'],face:{mustache:'classic'}},
 nepaliWoman:{base:'woman',hair:{style:'braid',color:'#151515'},top:{type:'kurta',color:'#D81B60',color2:'#FFD54F'},bottom:{type:'pants',color:'#FFD54F'},acc:['tika','pote','earrings']},
 hijabWoman:{base:'woman',head:{wear:'hijab',color:'#2E7D6B'},top:{type:'abaya',color:'#37474F'}},
 sikhMan:{base:'man',head:{wear:'turban',color:'#E67E22'},face:{beard:'full',beardColor:'#2B2B2B'},top:{type:'kurta',color:'#ECF0F1'},bottom:{type:'pants',color:'#ECF0F1'}},
 fortuneTeller:{base:'woman',head:{wear:'scarf',color:'#9B4D9E'},top:{type:'dress',color:'#C77DBA'},acc:['earrings','bangles']},
 waiter:{base:'man',hair:{style:'side',color:'#222'},top:{type:'vest',color:'#222',color2:'#fff'},bottom:{type:'pants',color:'#222'},acc:['bowtie']},
 delivery:{base:'man',hair:{style:'short',color:'#222'},head:{wear:'cap',color:'#E74C3C'},top:{type:'tshirt',color:'#E74C3C'},bottom:{type:'pants',color:'#2F3E4A'},acc:['bag']},
 gamer:{base:'teenBoy',hair:{style:'curly',color:'#222'},head:{wear:'headset'},top:{type:'hoodie',color:'#6C3483'},bottom:{type:'pants',color:'#2C3E50'}},
 king:{base:'man',build:'wide',hair:{style:'short',color:'#8B5A2B'},head:{wear:'crown'},face:{beard:'full',beardColor:'#8B5A2B'},top:{type:'robe',color:'#8E1B1B',color2:'#F2C14E'}},
 goldBar:{base:'object',object:'gold',face:{glasses:'shades'}},
 silverBar:{base:'object',object:'silver',head:{wear:'cap',color:'#D9473F'}},
 youngMan:{base:'man',skin:'light',hair:{style:'short',color:'#1E1E1E'},head:{wear:'dhakatopi'},top:{type:'daura',color:'#EFE7D3'},bottom:{type:'pants',color:'#D5CCB8'},acc:['waistcoat'],shoes:'#3A2A20'},
 kaal:{base:'man',build:'tall',skin:'#DCE3EA',hair:{style:'none'},head:{wear:'kaalhood',color:'#1B202C'},top:{type:'robe',color:'#1F2433',color2:'#B0302E'},bottom:{type:'pants',color:'#151822'},shoes:'#151822'},
 passerby:{base:'man',skin:'tan',hair:{style:'short',color:'#2B2B2B'},head:{wear:'flatcap',color:'#7D6346'},top:{type:'shirt',color:'#5D8AA8'},bottom:{type:'pants',color:'#3A4A5A'},face:{mustache:'classic'}},
 yamraj:{base:'man',build:'wide',skin:'#D49A72',hair:{style:'long',color:'#1A1A1A'},head:{wear:'yamcrown',color:'#F2C14E'},face:{mustache:'thick',mustacheColor:'#1A1A1A'},top:{type:'robe',color:'#8C1D24',color2:'#F2C14E'},bottom:{type:'pants',color:'#5A1419'},acc:['pearls']},
};
const BASES={man:{build:'average'},woman:{build:'average',lashes:true},boy:{build:'kid'},girl:{build:'kid',lashes:true},baby:{build:'baby'},teenBoy:{build:'teen'},teenGirl:{build:'teen',lashes:true},
 grandpa:{build:'average',stoop:7,wrinkles:true},grandma:{build:'average',stoop:7,wrinkles:true,lashes:true},object:{build:'bar'}};
function resolveSpec(spec){
  if(typeof spec==='string'){if(!CAST[spec])throw new Error('unknown character preset: '+spec);spec=CAST[spec]}
  if(spec.preset){const b=resolveSpec(spec.preset);spec=deepMerge(b,spec)}
  const base=BASES[spec.base||'man']||BASES.man;
  return deepMerge({build:base.build,skin:'classic',hair:{style:'none'},face:{},head:{wear:'none'},top:{type:'plain',color:null},bottom:{type:'none'},shoes:'#1B262E',acc:[],_base:base},spec);
}
function deepMerge(a,b){const o=Array.isArray(a)?[...a]:{...a};for(const k in b){if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]==='object')o[k]=deepMerge(a[k],b[k]);else o[k]=b[k]}return o}

// ---------------------------------------------------------------- poses (angles in degrees from "hanging down")
// front view: +angle swings the screen-right limb right and the screen-left limb left (mirrored); side view: + = forward
const POSE={
 idle:{b:[10,8],f:[10,8],lb:[3,0],lf:[3,0]},
 wave:{b:[10,8],f:[150,25]}, point:{b:[10,8],f:[88,0]}, pointUp:{b:[10,8],f:[170,0]},
 holdUp:{b:[10,8],f:[160,10]}, holdFront:{b:[10,8],f:[55,75]}, holdBoth:{b:[50,70],f:[50,70]},
 thumbs:{b:[10,8],f:[50,115]}, shrug:{b:[45,100],f:[45,100]}, armsUp:{b:[155,10],f:[155,10]},
 headGrab:{b:[150,115],f:[150,115]}, facepalm:{b:[10,8],f:[160,135]}, hips:{b:[40,-95],f:[40,-95]},
 cross:{b:[28,118],f:[28,118]}, namaste:{b:[38,112],f:[38,112]}, think:{b:[28,118],f:[45,135]}, phone:{b:[10,8],f:[150,160]},
 present:{b:[10,8],f:[120,-20]}, carry:{b:[60,80],f:[60,80]}, jar:{b:[45,95],f:[45,95]}, hug:{b:[80,40],f:[80,40]},
 sit:{b:[30,50],f:[30,50],lb:[85,-85],lf:[85,-85]}, sitEat:{b:[30,50],f:[60,60],lb:[85,-85],lf:[85,-85]},
 kneel:{lb:[10,-100],lf:[85,-85]}, crawl:{b:[85,0],f:[95,0],lb:[80,-80],lf:[95,-90],tilt:75},
};
function walkPose(ph,amp=1,run=false){const a=(run?38:26)*amp,s=Math.sin(ph);return {lb:[-a*s,-Math.max(0,-Math.cos(ph))*(run?60:32)*amp],lf:[a*s,-Math.max(0,Math.cos(ph))*(run?60:32)*amp],b:[(run?30:20)*s,run?70:14],f:[-(run?30:20)*s,run?70:14],dy:-Math.abs(Math.cos(ph))*(run?12:7)*amp}}
function dancePose(t){const s=Math.sin(t*8);return {b:[120+s*30,40],f:[120-s*30,40],lb:[10+s*12,-10],lf:[10-s*12,-10],tilt:s*8,dy:-Math.abs(s)*14}}
function mixPose(a,b,f){const o={};for(const k of ['b','f','lb','lf']){const A=a[k]||POSE.idle[k],B=b[k]||POSE.idle[k];o[k]=[lerp(A[0],B[0],f),lerp(A[1],B[1],f)]}for(const k of ['tilt','head','dy'])o[k]=lerp(a[k]||0,b[k]||0,f);return o}
const full=p=>mixPose(POSE.idle,p,1);

// ---------------------------------------------------------------- face (drawn for head radius 62, scaled)
const EXPRS=['happy','grin','neutral','shock','sad','cry','angry','smug','strain','dizzy','worried','whistle','mystic','love','sleepy','wink','laugh','scared'];
function face(ex,cx,cy,side,talk,o={}){
  const ox=side?14:0;const e1=cx-22+ox,e2=cx+22+ox,ey=cy-6,my=cy+34,mx=cx+ox;let s='';
  const brow=(dy1,dy2,tilt=0)=>`<path d="M${e1-14} ${ey-26+dy1+tilt} L${e1+12} ${ey-26+dy1-tilt}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${e2-12} ${ey-26+dy2-tilt} L${e2+14} ${ey-26+dy2+tilt}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  const dots=(r=7)=>`<ellipse cx="${e1}" cy="${ey}" rx="${r}" ry="${r*1.25}" fill="${INK}"/><ellipse cx="${e2}" cy="${ey}" rx="${r}" ry="${r*1.25}" fill="${INK}"/>`+(o.lashes?`<path d="M${e1-8} ${ey-9} l-7 -5 M${e2+8} ${ey-9} l7 -5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:'');
  const mouthOpen=v=>`<ellipse cx="${mx}" cy="${my+4}" rx="${14+v*4}" ry="${4+v*16}" fill="${INK}"/>`;
  const smile=(w=22,d=12)=>`<path d="M${mx-w} ${my} Q${mx} ${my+d} ${mx+w} ${my}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const frown=(w=20,d=10)=>`<path d="M${mx-w} ${my+6} Q${mx} ${my-d} ${mx+w} ${my+6}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const line=(x)=>`<path d="M${x-11} ${ey} L${x+11} ${ey}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  const arcEye=(x,up=true)=>`<path d="M${x-12} ${ey+(up?2:-2)} Q${x} ${ey+(up?-10:10)} ${x+12} ${ey+(up?2:-2)}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  switch(ex){
   case 'happy': s=dots()+brow(-2,-2)+(talk?mouthOpen(talk):smile());break;
   case 'grin': s=dots()+brow(-6,-6)+`<path d="M${mx-26} ${my-4} Q${mx} ${my+34} ${mx+26} ${my-4} Z" fill="${INK}"/><path d="M${mx-16} ${my+12} Q${mx} ${my+24} ${mx+16} ${my+12}" fill="#E76F6F"/>`;break;
   case 'laugh': s=arcEye(e1)+arcEye(e2)+brow(-8,-8)+`<path d="M${mx-28} ${my-6} Q${mx} ${my+40} ${mx+28} ${my-6} Z" fill="${INK}"/><path d="M${mx-16} ${my+12} Q${mx} ${my+26} ${mx+16} ${my+12}" fill="#E76F6F"/>`;break;
   case 'neutral': s=dots()+brow(0,0)+(talk?mouthOpen(talk):`<path d="M${mx-14} ${my+4} L${mx+14} ${my+4}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`);break;
   case 'shock': case 'scared': s=`<circle cx="${e1}" cy="${ey}" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${e2}" cy="${ey}" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${e1}" cy="${ey}" r="5" fill="${INK}"/><circle cx="${e2}" cy="${ey}" r="5" fill="${INK}"/>`+brow(-14,-14,ex==='scared'?-6:0)+(ex==='scared'?`<path d="M${mx-22} ${my+8} q 7 -10 11 0 t 11 0 t 11 0 t 11 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`:`<ellipse cx="${mx}" cy="${my+8}" rx="15" ry="22" fill="${INK}"/>`);break;
   case 'sad': s=dots()+brow(2,2,-7)+(talk?mouthOpen(talk):frown());break;
   case 'cry': s=arcEye(e1,false)+arcEye(e2,false)+brow(0,0,-8)+`<path d="M${e1} ${ey+8} L${e1-2} ${ey+60}" stroke="#7CC8EE" stroke-width="10" stroke-linecap="round"/><path d="M${e2} ${ey+8} L${e2+2} ${ey+60}" stroke="#7CC8EE" stroke-width="10" stroke-linecap="round"/><path d="M${mx-20} ${my+14} Q${mx} ${my-6} ${mx+20} ${my+14} Z" fill="${INK}"/>`;break;
   case 'angry': s=dots()+brow(4,4,8)+frown(18,6)+`<path d="M${e2+26} ${ey-40} l10 -6 m-6 12 l12 -2" stroke="${'#D9473F'}" stroke-width="5" stroke-linecap="round"/>`;break;
   case 'smug': s=line(e1)+line(e2)+brow(-4,-12)+`<path d="M${mx-16} ${my+4} Q${mx+6} ${my+12} ${mx+22} ${my-6}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;break;
   case 'wink': s=`<ellipse cx="${e1}" cy="${ey}" rx="7" ry="9" fill="${INK}"/>`+arcEye(e2)+brow(-4,-8)+smile(24,16);break;
   case 'love': s=[e1,e2].map(x=>`<path d="M${x} ${ey+10} C ${x-22} ${ey-4}, ${x-12} ${ey-22}, ${x} ${ey-10} C ${x+12} ${ey-22}, ${x+22} ${ey-4}, ${x} ${ey+10} Z" fill="#E74C3C"/>`).join('')+smile(24,16);break;
   case 'sleepy': s=arcEye(e1,false)+arcEye(e2,false)+`<ellipse cx="${mx}" cy="${my+6}" rx="9" ry="7" fill="${INK}"/><text x="${cx+60}" y="${cy-60}" font-size="34" font-weight="900" fill="${INK}">z</text>`;break;
   case 'strain': s=`<path d="M${e1-12} ${ey-8} L${e1+8} ${ey} L${e1-12} ${ey+8}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e2+12} ${ey-8} L${e2-8} ${ey} L${e2+12} ${ey+8}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`+brow(4,4,6)+`<rect x="${mx-24}" y="${my-6}" width="48" height="22" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M${mx-24} ${my+5} L${mx+24} ${my+5} M${mx-8} ${my-6} L${mx-8} ${my+16} M${mx+8} ${my-6} L${mx+8} ${my+16}" stroke="${INK}" stroke-width="3"/>`;break;
   case 'dizzy': s=`<path d="M${e1-10} ${ey-10} L${e1+10} ${ey+10} M${e1+10} ${ey-10} L${e1-10} ${ey+10} M${e2-10} ${ey-10} L${e2+10} ${ey+10} M${e2+10} ${ey-10} L${e2-10} ${ey+10}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M${mx-22} ${my+6} q 7 -10 14 0 t 14 0 t 14 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;break;
   case 'worried': s=dots()+brow(-4,-4,-6)+`<path d="M${mx-22} ${my+6} q 7 -8 11 0 t 11 0 t 11 0 t 11 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;break;
   case 'whistle': s=line(e1)+line(e2)+brow(-8,-8)+`<circle cx="${mx+10}" cy="${my+4}" r="9" fill="none" stroke="${INK}" stroke-width="6"/>`;break;
   case 'mystic': s=arcEye(e1,false)+arcEye(e2,false)+brow(-10,-10)+(talk?mouthOpen(talk):smile(14,8));break;
   default: s=dots()+smile();
  }
  if(o.blush)s+=`<ellipse cx="${e1-14}" cy="${ey+26}" rx="12" ry="7" fill="#F4A6A6" opacity=".7"/><ellipse cx="${e2+14}" cy="${ey+26}" rx="12" ry="7" fill="#F4A6A6" opacity=".7"/>`;
  if(o.freckles)s+=[[-12,18],[-4,22],[-16,26],[28,18],[36,22],[24,26]].map(([dx,dy])=>`<circle cx="${(dx<10?e1:e2-26)+dx}" cy="${ey+dy}" r="2.5" fill="${INK}" opacity=".7"/>`).join('');
  if(o.wrinkles)s+=`<path d="M${e1-18} ${ey-44} q 12 -6 24 0 M${e2-6} ${ey-44} q 12 -6 24 0" stroke="${INK}" stroke-width="3" fill="none" opacity=".5"/>`;
  return s;
}

// ---------------------------------------------------------------- wardrobe pieces (head-local coords: center 0,0, r=62)
function hairBack(h){const c=h.color||'#2B2B2B';switch(h.style){
  case 'long': return `<path d="M-66 -10 C -74 -86, 74 -86, 66 -10 L 72 96 C 40 108, -40 108, -72 96 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  case 'wavy': return `<path d="M-66 -10 C -74 -86, 74 -86, 66 -10 C 80 30, 60 60, 78 100 C 40 112, -40 112, -78 100 C -60 60, -80 30, -66 -10 Z" fill="${c}" stroke="${INK}" stroke-width="6"/>`;
  case 'afro': return `<circle cx="0" cy="-18" r="88" fill="${c}" stroke="${INK}" stroke-width="6"/>`;
  case 'ponytail': return `<path d="M50 -50 C 110 -60, 120 40, 84 90 C 90 30, 70 -10, 40 -30 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  case 'pigtails': return `<ellipse cx="-80" cy="-6" rx="24" ry="40" fill="${c}" stroke="${INK}" stroke-width="6"/><ellipse cx="80" cy="-6" rx="24" ry="40" fill="${c}" stroke="${INK}" stroke-width="6"/>`;
  case 'braid': return `<g fill="${c}" stroke="${INK}" stroke-width="5">${[0,1,2,3].map(i=>`<ellipse cx="${-58+i*2}" cy="${20+i*30}" rx="16" ry="20"/>`).join('')}</g>`;
  case 'bun': return `<circle cx="0" cy="-72" r="27" fill="${c}" stroke="${INK}" stroke-width="6"/>`;
  case 'bobcut': return `<path d="M-68 -6 C -76 -86, 76 -86, 68 -6 L 70 40 C 50 50, 40 30, 40 10 L -40 10 C -40 30, -50 50, -70 40 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  default: return ''}}
function hairFront(h){const c=h.color||'#2B2B2B';const cap=`<path d="M-62 -6 C -66 -74, 66 -74, 62 -6 C 50 -36, 20 -44, -10 -40 C -40 -38, -56 -24, -62 -6 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  switch(h.style){
  case 'cowlick': return `<path d="M-8 -60 C -4 -86, 22 -90, 26 -74 C 28 -64, 14 -62, 12 -72" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  case 'babytuft': return `<path d="M0 -60 C 4 -80, 24 -78, 18 -66" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  case 'short': case 'long': case 'wavy': case 'ponytail': case 'pigtails': case 'braid': case 'bun': return cap;
  case 'side': return `<path d="M-62 -4 C -64 -72, 64 -78, 63 -8 C 40 -52, -20 -34, -62 -4 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  case 'spiky': return `<path d="M-60 -16 L-58 -58 L-36 -46 L-26 -80 L-6 -54 L10 -86 L22 -54 L44 -78 L44 -44 L64 -50 L60 -16 C 40 -40, -40 -40, -60 -16 Z" fill="${c}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  case 'curly': return `<g fill="${c}" stroke="${INK}" stroke-width="5">${[-52,-30,-8,14,36,54].map((x,i)=>`<circle cx="${x}" cy="${-46-Math.cos(x/40)*14}" r="20"/>`).join('')}</g>`;
  case 'afro': return '';
  case 'bobcut': return `<path d="M-62 -6 C -60 -70, 62 -70, 62 -6 L 60 -14 C 30 -44, -30 -44, -60 -14 Z" fill="${c}"/>`;
  case 'bald': return `<path d="M-30 -48 Q-10 -60 10 -56" stroke="#fff" stroke-width="6" fill="none" opacity=".8" stroke-linecap="round"/>`;
  default: return ''}}
function headwear(h,side){const c=h.color;switch(h.wear){
  case 'cap': return `<path d="M-64 -14 C -62 -84, 64 -84, 64 -14 Z" fill="${c||'#D9473F'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M${side?40:-10} -18 L${side?112:90} -14 L${side?50:-4} -4 Z" fill="${c||'#D9473F'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  case 'flatcap': return `<path d="M-66 -18 C -60 -78, 66 -80, 70 -22 L 92 -14 C 60 -2, -40 -6, -66 -18 Z" fill="${c||'#8A6A4A'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  case 'hat': return `<path d="M-100 -30 C -60 -40, 60 -40, 100 -30 C 60 -20, -60 -20, -100 -30 Z" fill="${c||'#3A3A3A'}" stroke="${INK}" stroke-width="6"/><path d="M-50 -32 L-44 -96 C -10 -84, 10 -84, 44 -96 L 50 -32 Z" fill="${c||'#3A3A3A'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-48 -42 L48 -42" stroke="#C0392B" stroke-width="10"/>`;
  case 'strawhat': return `<ellipse cx="0" cy="-34" rx="110" ry="20" fill="${c||'#E8C46A'}" stroke="${INK}" stroke-width="6"/><path d="M-50 -36 C -46 -96, 46 -96, 50 -36 Z" fill="${c||'#E8C46A'}" stroke="${INK}" stroke-width="6"/><path d="M-50 -46 L50 -46" stroke="#C0392B" stroke-width="8"/>`;
  case 'dhakatopi': return `<path d="M-56 -36 L-44 -104 L 50 -96 L 58 -36 Z" fill="${c||'#C0392B'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><g stroke="${INK}" stroke-width="3">${[0,1,2,3,4,5].map(i=>`<path d="M${-48+i*18} -44 l6 -10 l6 10 l6 -10" fill="none" stroke="${['#F2C14E','#2E86DE','#27AE60','#fff','#F2C14E','#2E86DE'][i]}" stroke-width="4"/>`).join('')}${[0,1,2,3,4].map(i=>`<path d="M${-40+i*18} -70 l6 -10 l6 10" fill="none" stroke="${['#fff','#27AE60','#F2C14E','#2E86DE','#fff'][i]}" stroke-width="4"/>`).join('')}</g>`;
  case 'turban': return `<path d="M-66 -10 C -80 -100, 80 -100, 66 -10 C 40 -30, -40 -30, -66 -10 Z" fill="${c||'#E67E22'}" stroke="${INK}" stroke-width="6"/><path d="M-60 -30 C -20 -70, 30 -70, 60 -40 M-50 -50 C -10 -84, 30 -80, 50 -62" stroke="${INK}" stroke-width="4" fill="none" opacity=".6"/>`;
  case 'hijab': return `<path d="M-78 10 C -90 -100, 90 -100, 78 10 L 86 110 C 40 130, -40 130, -86 110 Z M-48 -6 C -50 -46, 50 -46, 48 -6 C 48 40, 20 60, 0 60 C -20 60, -48 40, -48 -6 Z" fill="${c||'#2E7D6B'}" fill-rule="evenodd" stroke="${INK}" stroke-width="6"/>`;
  case 'scarf': return `<path d="M-70 6 C -74 -74, 74 -74, 70 6 L 76 56 C 60 36, 50 6, 0 6 C -50 6, -60 36, -76 56 Z" fill="${c||'#9B4D9E'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  case 'crown': return `<path d="M-50 -46 L-56 -104 L-26 -74 L0 -112 L26 -74 L56 -104 L50 -46 Z" fill="${c||'#F2C14E'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="-64" r="8" fill="#D9473F"/>`;
  case 'helmet': return `<path d="M-70 -4 C -74 -96, 74 -96, 70 -4 Z" fill="${c||'#F1C40F'}" stroke="${INK}" stroke-width="6"/><path d="M-80 -4 L80 -4" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  case 'chef': return `<rect x="-46" y="-80" width="92" height="44" fill="#fff" stroke="${INK}" stroke-width="6"/><g fill="#fff" stroke="${INK}" stroke-width="6"><circle cx="-34" cy="-104" r="30"/><circle cx="0" cy="-120" r="34"/><circle cx="34" cy="-104" r="30"/></g><rect x="-44" y="-96" width="88" height="40" fill="#fff"/>`;
  case 'grad': return `<path d="M-90 -66 L0 -100 L90 -66 L0 -34 Z" fill="${INK}"/><path d="M-46 -50 L-46 -20 C -20 -8, 20 -8, 46 -20 L46 -50" fill="${INK}"/><path d="M60 -60 L66 -10" stroke="#F2C14E" stroke-width="6"/>`;
  case 'bonnet': return `<path d="M-70 10 C -80 -90, 80 -90, 70 10 C 50 -40, -50 -40, -70 10 Z" fill="${c||'#F8BBD0'}" stroke="${INK}" stroke-width="6"/><path d="M-60 20 L-30 70 M60 20 L30 70" stroke="${c||'#F8BBD0'}" stroke-width="8"/>`;
  case 'beanie': return `<path d="M-64 -14 C -64 -96, 64 -96, 64 -14 Z" fill="${c||'#2E86DE'}" stroke="${INK}" stroke-width="6"/><rect x="-66" y="-24" width="132" height="22" rx="10" fill="${c||'#2E86DE'}" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="-96" r="14" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  case 'headband': return `<path d="M-62 -22 C -40 -46, 40 -46, 62 -22" stroke="${c||'#E74C3C'}" stroke-width="14" fill="none"/>`;
  case 'headset': return `<path d="M-70 0 C -76 -96, 76 -96, 70 0" stroke="#222" stroke-width="12" fill="none"/><rect x="-86" y="-18" width="26" height="48" rx="10" fill="#222"/><rect x="60" y="-18" width="26" height="48" rx="10" fill="#222"/><path d="M-74 26 C -64 56, -30 60, -12 54" stroke="#222" stroke-width="6" fill="none"/>`;
  case 'policecap': return `<path d="M-70 -24 C -80 -90, 80 -90, 70 -24 Z" fill="${c||'#1F3A5F'}" stroke="${INK}" stroke-width="6"/><path d="M-70 -24 L70 -24 L60 -8 L-60 -8 Z" fill="#111" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-50" r="10" fill="#F2C14E" stroke="${INK}" stroke-width="3"/>`;
  case 'nursecap': return `<path d="M-40 -56 L40 -56 L30 -86 L-30 -86 Z" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-6 -78 L6 -78 M0 -84 L0 -72" stroke="#D9473F" stroke-width="5"/>`;
  case 'santa': return `<path d="M-64 -16 C -50 -90, 50 -100, 90 -40 L 100 -20 C 60 -60, 0 -40, 64 -16 Z" fill="#D9473F" stroke="${INK}" stroke-width="6"/><rect x="-70" y="-28" width="140" height="22" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="100" cy="-20" r="14" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  case 'kaalhood': return `<path d="M-76 20 C -92 -95, 92 -95, 76 20 L 82 64 C 66 28, 56 -32, 0 -36 C -56 -32, -66 28, -82 64 Z" fill="${c||'#1B202C'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-46 -32 L-56 -72 L-22 -44 M46 -32 L56 -72 L22 -44" fill="#2A3042" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-66 -18 C -40 -66, 40 -66, 66 -18" stroke="#D9473F" stroke-width="5" fill="none" opacity=".8"/>`;
  case 'yamcrown': return `<circle cx="0" cy="-12" r="92" fill="#FFE07A" opacity=".28"/><path d="M-56 -38 L-64 -102 L-30 -72 L0 -126 L30 -72 L64 -102 L56 -38 Z" fill="${c||'#F2C14E'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-58" y="-44" width="116" height="16" rx="6" fill="#D9473F" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-76" r="10" fill="#D9473F" stroke="${INK}" stroke-width="3"/><circle cx="-32" cy="-58" r="7" fill="#2ECC71" stroke="${INK}" stroke-width="3"/><circle cx="32" cy="-58" r="7" fill="#2ECC71" stroke="${INK}" stroke-width="3"/>`;
  default: return ''}}
function facialHair(f,side){const ox=side?14:0;let s='';const mc=f.mustacheColor||f.beardColor||'#3A2A20',bc=f.beardColor||mc;
  if(f.beard==='full')s+=`<path d="M${-58+ox/2} 0 C -56 70, 56 70, ${58+ox/2} 0 C 40 40, 20 30, ${ox} 30 C -20 30, -40 40, ${-58+ox/2} 0 Z" fill="${bc}" stroke="${INK}" stroke-width="5"/>`;
  if(f.beard==='goatee')s+=`<path d="M${ox-14} 48 L${ox+14} 48 L${ox} 74 Z" fill="${bc}" stroke="${INK}" stroke-width="4"/>`;
  if(f.beard==='stubble')s+=Array.from({length:14},(_,i)=>`<circle cx="${ox-30+(i%7)*10}" cy="${44+Math.floor(i/7)*10}" r="2.2" fill="${INK}" opacity=".5"/>`).join('');
  if(f.mustache==='classic')s+=`<path d="M${ox-30} 28 C ${ox-14} 14, ${ox-4} 20, ${ox} 24 C ${ox+4} 20, ${ox+14} 14, ${ox+30} 28 C ${ox+14} 34, ${ox-14} 34, ${ox-30} 28 Z" fill="${mc}" stroke="${INK}" stroke-width="4"/>`;
  if(f.mustache==='thick')s+=`<path d="M${ox-38} 34 C ${ox-24} 10, ${ox-6} 16, ${ox} 22 C ${ox+6} 16, ${ox+24} 10, ${ox+38} 34 C ${ox+20} 30, ${ox+10} 36, ${ox} 32 C ${ox-10} 36, ${ox-20} 30, ${ox-38} 34 Z" fill="${mc}" stroke="${INK}" stroke-width="4"/>`;
  return s}
function eyewear(f,side){const ox=side?14:0;switch(f.glasses){
  case 'round': return `<g fill="rgba(255,255,255,.25)" stroke="${INK}" stroke-width="5"><circle cx="${ox-22}" cy="-6" r="17"/><circle cx="${ox+22}" cy="-6" r="17"/><path d="M${ox-5} -6 L${ox+5} -6"/></g>`;
  case 'square': return `<g fill="rgba(255,255,255,.25)" stroke="${INK}" stroke-width="5"><rect x="${ox-40}" y="-20" width="34" height="26" rx="5"/><rect x="${ox+6}" y="-20" width="34" height="26" rx="5"/><path d="M${ox-6} -8 L${ox+6} -8"/></g>`;
  case 'shades': return `<path d="M${ox-52} -18 L${ox+52} -18 L${ox+48} -6 C ${ox+42} 14, ${ox+10} 14, ${ox+4} -6 L ${ox-4} -6 C ${ox-10} 14, ${ox-42} 14, ${ox-48} -6 Z" fill="${INK}"/><path d="M${ox-36} -12 L${ox-22} -12" stroke="#fff" stroke-width="4" opacity=".6"/>`;
  default: return ''}}

// ---------------------------------------------------------------- the rig
const FIGS=[];let FIGN=0;
// o: {s,e,x,y,scale,flip(1|-1|keys),side(bool|keys),pose(name|obj|keys),poseFn(t,lt),expr(name|keys),talk:[[s,e]],
//     path:[[t,x,y]], walk:[[s,e,speed,run]], hold:{svg,rot,sc}|keys, holdBack, fn(t,lt)->{dx,dy,rot,pose,mix}, extra(t,lt,joints)->svg}
function person(parent,spec,o){o.spec=resolveSpec(spec);o.id=FIGN++;o.g=G(parent);const B=BUILD[o.spec.build]||BUILD.average;o.B=B;o.scale=o.scale||B.scale;o.flip=o.flip||1;o.x=o.x??540;o.y=o.y??1185;FIGS.push(o);return o}
const fig=(parent,o)=>person(parent,o.spec||'bob',o); // backward compatible
function limb(base,a1,a2,L1,L2,m){const s=m?-1:1;const k=[base[0]+s*Math.sin(a1*R)*L1,base[1]+Math.cos(a1*R)*L1];const e=[k[0]+s*Math.sin((a1+a2)*R)*L2,k[1]+Math.cos((a1+a2)*R)*L2];return [k,e]}
const PL=(b,k,e,w=13,c=INK)=>`<path d="M${b[0].toFixed(1)} ${b[1].toFixed(1)} L${k[0].toFixed(1)} ${k[1].toFixed(1)} L${e[0].toFixed(1)} ${e[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const SEG=(a,b,w,c)=>`<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${INK}" stroke-width="${w+9}" stroke-linecap="round"/><path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const SLEEVES={tshirt:'short',shirt:'long',suit:'long',hoodie:'long',dress:'short',saree:'short',kurta:'long',daura:'long',labcoat:'long',uniform:'short',schooluniform:'short',scrubs:'short',sweater:'long',cardigan:'long',chefcoat:'long',robe:'long',abaya:'long',shawl:'long',vest:'none',overalls:'short',onesie:'long',plain:'none'};
function updFig(o,t){
  if(t<o.s||t>=o.e){o.g.setAttribute('display','none');return}o.g.removeAttribute('display');const lt=t-o.s;
  const sp=o.spec,B=o.B,side=keyAt(o.side||false,t),obj=sp.base==='object';
  let x=o.x,y=o.y,rot=0,flip=keyAt(o.flip,t),op=o.op??1;
  if(o.path){const p=numAt(o.path.map(k=>[k[0],[k[1],k[2]]]),t,o.pathEase||(z=>z));x=p[0];y=p[1]}
  let pose;const w=o.walk&&o.walk.find(w=>t>=w[0]&&t<w[1]);
  if(w)pose=full(walkPose((t-w[0])*(w[2]||9),1,w[3]));else if(o.poseFn)pose=full(o.poseFn(t,lt));
  else{const keys=Array.isArray(o.pose)?o.pose:[[0,o.pose||'idle']];let prev=keys[0][1],cur=keys[0][1],st=-9;for(const [kt,v] of keys)if(t>=kt){prev=cur;cur=v;st=kt}
    if(cur==='dance')pose=full(dancePose(t));else pose=mixPose(full(typeof prev==='string'?POSE[prev]||POSE.idle:prev),full(typeof cur==='string'?POSE[cur]||POSE.idle:cur),eoc((t-st)/0.22))}
  pose.b[0]+=Math.sin(lt*2.1+o.id)*3;pose.f[0]+=Math.sin(lt*2.1+1+o.id)*3;
  if(o.fn){const r=o.fn(t,lt)||{};x+=r.dx||0;y+=r.dy||0;rot+=r.rot||0;if(r.flip)flip=r.flip;if(r.op!==undefined)op=r.op;if(r.pose)pose=mixPose(pose,full(r.pose),r.mix??1)}
  const ex=keyAt(o.expr||'happy',t);let talk=0;if(o.talk&&o.talk.some(([a,b])=>t>=a&&t<b))talk=0.3+0.7*Math.abs(Math.sin(t*17))*Math.abs(Math.sin(t*5.3+1));
  // geometry from build
  const hipY=-(B.th+B.sh), bcy=hipY-B.bry+14, btop=bcy-B.bry, shY=obj?hipY-70:btop+28, hcy=btop-10-B.hr;
  const hipB=side?[0,hipY]:[-B.brx*0.4,hipY],hipF=side?[0,hipY]:[B.brx*0.4,hipY];
  const shB=side?[2,shY]:[-(B.brx-(obj?4:9)),shY],shF=side?[8,shY]:[(B.brx-(obj?4:9)),shY];
  const [kb,fb]=limb(hipB,pose.lb[0],pose.lb[1],B.th,B.sh,!side),[kf,ff]=limb(hipF,pose.lf[0],pose.lf[1],B.th,B.sh,false);
  const [eb,hb]=limb(shB,pose.b[0],pose.b[1],B.ua,B.fa,!side),[ef,hf]=limb(shF,pose.f[0],pose.f[1],B.ua,B.fa,false);
  const skin=SKIN[sp.skin]||sp.skin||SKIN.classic, top=sp.top||{}, bot=sp.bottom||{}, acc=sp.acc||[];
  const topC=top.color||(obj?null:skin), sleeve=top.sleeve||SLEEVES[top.type]||'none';
  let s=`<ellipse cx="0" cy="0" rx="${obj?95:B.brx*1.5}" ry="13" fill="rgba(0,0,0,.18)"/>`;
  // ---- legs
  const legW=Math.max(9,B.th/5);
  const leg=(h,k,f,sgn)=>{let r='';const pc=bot.color;
    if(bot.type==='pants'||sp.top.type==='onesie'){r+=SEG(h,k,legW+6,pc||top.color)+SEG(k,f,legW+4,pc||top.color)}
    else if(bot.type==='shorts'){r+=PL(h,k,f,legW)+SEG(h,[lerp(h[0],k[0],.75),lerp(h[1],k[1],.75)],legW+8,pc)}
    else r+=PL(h,k,f,legW);
    r+=`<path d="M${f[0].toFixed(1)} ${f[1].toFixed(1)} l${side?16:sgn*10} 0" stroke="${sp.shoes||INK}" stroke-width="${legW+3}" stroke-linecap="round"/>`;return r};
  s+=leg(hipB,kb,fb,-1)+leg(hipF,kf,ff,1);
  // ---- skirt / long garments (drawn over legs, under body)
  const hemY=bot.long||['saree','abaya','robe'].includes(top.type)?-14:['kurta','labcoat'].includes(top.type)?hipY+B.th*0.85:hipY+B.th*0.6;
  if(bot.type==='skirt'||['dress','saree','kurta','labcoat','abaya','robe'].includes(top.type)){
    const sc=['dress','saree','abaya','robe','kurta','labcoat'].includes(top.type)?(top.type==='saree'?top.color:topC):bot.color;const wTop=B.brx*0.9,wBot=B.brx*(top.type==='kurta'||top.type==='labcoat'?1.1:1.35);
    s+=`<path d="M${-wTop} ${hipY-24} L${wTop} ${hipY-24} L${wBot} ${hemY} L${-wBot} ${hemY} Z" fill="${sc}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    if(top.type==='saree')s+=`<path d="M${-wBot} ${hemY-16} L${wBot} ${hemY-16}" stroke="${top.color2||'#F5B700'}" stroke-width="12"/>`;}
  // ---- upper body (rotates with tilt/stoop)
  const tilt=(pose.tilt||0)+(sp._base.stoop||0)*(side?1:0);let up='';
  const arm=(sh,e,h,isF)=>{let r='';if(sleeve==='long')r+=SEG(sh,e,B.ua/3.4,topC)+SEG(e,h,B.fa/3.8,topC)+`<circle cx="${h[0].toFixed(1)}" cy="${h[1].toFixed(1)}" r="${B.fa/7}" fill="${skin}" stroke="${INK}" stroke-width="4"/>`;
    else if(sleeve==='short')r+=PL(sh,e,h,12)+SEG(sh,[lerp(sh[0],e[0],.55),lerp(sh[1],e[1],.55)],B.ua/3.2,topC);else r+=PL(sh,e,h,12);
    if(acc.includes('bangles')&&isF)r+=`<circle cx="${lerp(e[0],h[0],.8).toFixed(1)}" cy="${lerp(e[1],h[1],.8).toFixed(1)}" r="8" fill="none" stroke="${'#F2C14E'}" stroke-width="5"/>`;return r};
  const armB=arm(shB,eb,hb,false),armF=arm(shF,ef,hf,true);
  if(acc.includes('cane'))up+=`<path d="M${hb[0]} ${hb[1]} L${hb[0]-6} ${-4}" stroke="#7A5232" stroke-width="10" stroke-linecap="round"/><path d="M${hb[0]} ${hb[1]} q 0 -24 22 -20" stroke="#7A5232" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  up+=armB;
  if(obj){const c=sp.object==='silver'?SILV:GOLD,d=sp.object==='silver'?SILVD:GOLDD,wd=sp.width||190;
    up+=`<path d="M${-wd/2} ${hipY+16} L${-wd/2+30} ${hipY-140} L${wd/2-30} ${hipY-140} L${wd/2} ${hipY+16} Z" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M${-wd/2+40} ${hipY-120} L${wd/2-60} ${hipY-120}" stroke="#fff" stroke-width="8" opacity=".6" stroke-linecap="round"/><path d="M${-wd/2+4} ${hipY+10} L${wd/2-4} ${hipY+10}" stroke="${d}" stroke-width="12"/><text x="${side?18:0}" y="${hipY-12}" font-size="26" font-weight="900" fill="${d}" text-anchor="middle">${sp.object==='silver'?'Ag':'Au'}</text>`;
    const fy=hipY-80;up+=`<g transform="translate(${side?8:0} ${fy})">${face(ex,0,0,side,talk)}${eyewear(sp.face||{},side)}<g transform="translate(0 -40) scale(.9)">${headwear(sp.head||{},side)}</g></g>`;
  } else {
    if(top.type==='hoodie')up+=`<path d="M${-B.brx*0.7} ${btop+12} C ${-B.brx*0.9} ${btop-26}, ${B.brx*0.9} ${btop-26}, ${B.brx*0.7} ${btop+12} Z" fill="${topC}" stroke="${INK}" stroke-width="6"/>`;
    up+=`<path d="M0 ${btop+6} L0 ${btop-14}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
    if(acc.includes('backpack')&&side)up+=`<rect x="${-B.brx-34}" y="${bcy-50}" width="44" height="90" rx="14" fill="#D35400" stroke="${INK}" stroke-width="6"/>`;
    const cp='cp'+o.id;
    up+=`<clipPath id="${cp}"><ellipse cx="0" cy="${bcy}" rx="${B.brx}" ry="${B.bry}"/></clipPath><ellipse cx="0" cy="${bcy}" rx="${B.brx}" ry="${B.bry}" fill="${topC}" stroke="${INK}" stroke-width="6"/>`;
    up+=`<g clip-path="url(#${cp})">${topDetails(top,B,bcy,btop,side,acc)}</g><ellipse cx="0" cy="${bcy}" rx="${B.brx}" ry="${B.bry}" fill="none" stroke="${INK}" stroke-width="6"/>`;
    up+=accBody(acc,B,bcy,btop,side,top);
    // head
    const k=B.hr/62;const H=sp.hair||{};let hd='';
    hd+=hairBack(H);if((sp.head||{}).wear==='hijab')hd+=headwear(sp.head,side);
    hd+=`<circle cx="0" cy="0" r="62" fill="${skin}" stroke="${INK}" stroke-width="6"/>`;
    if((sp.head||{}).wear!=='hijab'&&(sp.head||{}).wear!=='turban'&&(sp.head||{}).wear!=='scarf')hd+=hairFront(H);
    hd+=face(ex,0,0,side,talk,{lashes:sp._base.lashes,blush:(sp.face||{}).blush??['baby','girl','teenGirl'].includes(sp.base),freckles:(sp.face||{}).freckles,wrinkles:sp._base.wrinkles});
    hd+=facialHair(sp.face||{},side)+eyewear(sp.face||{},side);
    if(acc.includes('tika'))hd+=`<ellipse cx="${side?14:0}" cy="-34" rx="6" ry="11" fill="#D9473F"/>`;
    if(acc.includes('bindi'))hd+=`<circle cx="${side?14:0}" cy="-30" r="5" fill="#C0392B"/>`;
    if(acc.includes('earrings'))hd+=`<circle cx="${side?-18:-60}" cy="34" r="9" fill="none" stroke="#F2C14E" stroke-width="5"/>`+(side?'':`<circle cx="60" cy="34" r="9" fill="none" stroke="#F2C14E" stroke-width="5"/>`);
    if(acc.includes('hairbow'))hd+=`<path d="M30 -62 l26 -14 l0 28 Z M30 -62 l-26 -14 l0 28 Z" fill="#E74C3C" stroke="${INK}" stroke-width="4"/>`;
    if(acc.includes('pacifier'))hd+=`<circle cx="${side?20:0}" cy="38" r="13" fill="#7FB3D5" stroke="${INK}" stroke-width="4"/><ellipse cx="${side?20:0}" cy="38" rx="22" ry="8" fill="#F8BBD0" stroke="${INK}" stroke-width="4"/>`;
    if((sp.head||{}).wear&&(sp.head||{}).wear!=='hijab')hd+=headwear(sp.head,side);
    up+=`<g transform="translate(0 ${hcy}) rotate(${pose.head||0} 0 ${B.hr}) scale(${k})">${hd}</g>`;
  }
  up+=armF;
  if(o.hold){const h=keyAt(o.hold,t);if(h)up+=`<g transform="translate(${hf[0].toFixed(1)} ${hf[1].toFixed(1)}) rotate(${h.rot||0}) scale(${h.sc||1})">${h.svg}</g>`}
  if(o.holdBack){const h=keyAt(o.holdBack,t);if(h)up+=`<g transform="translate(${hb[0].toFixed(1)} ${hb[1].toFixed(1)}) rotate(${h.rot||0}) scale(${h.sc||1})">${h.svg}</g>`}
  if(o.extra)up+=o.extra(t,lt,{hf,hb,ef,eb,hcy,bcy,hipY})||'';
  s+=`<g transform="rotate(${tilt} 0 ${hipY})">${up}</g>`;
  o.g.innerHTML=s;
  o.g.setAttribute('transform',`translate(${x.toFixed(1)} ${(y+(pose.dy||0)).toFixed(1)}) rotate(${rot}) scale(${o.scale*flip} ${o.scale})`);
  o.g.setAttribute('opacity',op);
}
function topDetails(top,B,cy,bt,side,acc){const c2=top.color2||'#fff',W=B.brx,Hh=B.bry;let s='';
  if(top.pattern==='stripes')s+=Array.from({length:8},(_,i)=>`<rect x="${-W}" y="${bt+10+i*20}" width="${W*2}" height="9" fill="${c2}" opacity=".8"/>`).join('');
  if(top.pattern==='dots')s+=Array.from({length:18},(_,i)=>`<circle cx="${-W+12+(i%6)*W*0.36}" cy="${bt+18+Math.floor(i/6)*36}" r="6" fill="${c2}"/>`).join('');
  switch(top.type){
   case 'shirt': s+=`<path d="M-16 ${bt+2} L0 ${bt+30} L16 ${bt+2}" fill="#fff" stroke="${INK}" stroke-width="4"/>`+[0,1,2].map(i=>`<circle cx="${side?10:0}" cy="${bt+44+i*22}" r="4" fill="${INK}"/>`).join('');break;
   case 'suit': s+=`<path d="M-18 ${bt} L0 ${bt+48} L18 ${bt} Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-18 ${bt} L-6 ${bt+60} M18 ${bt} L6 ${bt+60}" stroke="${INK}" stroke-width="4"/>`;break;
   case 'hoodie': s+=`<rect x="${-W*0.55}" y="${cy+12}" width="${W*1.1}" height="28" rx="10" fill="none" stroke="${INK}" stroke-width="4"/><path d="M-10 ${bt+4} L-12 ${bt+40} M10 ${bt+4} L12 ${bt+40}" stroke="#fff" stroke-width="4"/>`;break;
   case 'saree': s+=`<path d="M${-W} ${cy+Hh} L${W*0.9} ${bt-4} L${W} ${bt+30} L${-W*0.5} ${cy+Hh+10} Z" fill="${c2}" stroke="${INK}" stroke-width="4" opacity=".95"/>`;break;
   case 'kurta': case 'daura': s+=`<path d="M0 ${bt} L0 ${bt+46}" stroke="${INK}" stroke-width="4"/><path d="M-12 ${bt} L0 ${bt+14} L12 ${bt}" fill="none" stroke="${c2}" stroke-width="5"/>`+(top.type==='daura'?`<path d="M-18 ${bt+4} L 20 ${cy+30} M 8 ${bt+30} l6 0 M 2 ${cy} l6 0" stroke="${INK}" stroke-width="4"/>`:'');break;
   case 'labcoat': s+=`<rect x="-22" y="${bt}" width="44" height="${Hh}" fill="${c2}"/><path d="M-22 ${bt} L-6 ${bt+70} M22 ${bt} L6 ${bt+70}" stroke="${INK}" stroke-width="4"/><rect x="${W*0.2}" y="${cy-6}" width="18" height="16" fill="none" stroke="${INK}" stroke-width="3"/>`;break;
   case 'uniform': s+=`<path d="M-14 ${bt} L0 ${bt+20} L14 ${bt}" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="${-W*0.6}" y="${cy-8}" width="18" height="14" fill="none" stroke="${INK}" stroke-width="3"/>`;break;
   case 'schooluniform': s+=`<path d="M-14 ${bt} L0 ${bt+20} L14 ${bt}" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M0 ${bt+14} L-7 ${bt+24} L0 ${bt+70} L7 ${bt+24} Z" fill="${c2}" stroke="${INK}" stroke-width="3"/>`;break;
   case 'sweater': s+=Array.from({length:3},(_,i)=>`<path d="M${-W} ${cy+i*22-6} L${W} ${cy+i*22-6}" stroke="rgba(0,0,0,.18)" stroke-width="6"/>`).join('');break;
   case 'cardigan': s+=`<rect x="-14" y="${bt}" width="28" height="${Hh*2}" fill="${c2}"/><path d="M-14 ${bt} L-14 ${cy+Hh} M14 ${bt} L14 ${cy+Hh}" stroke="${INK}" stroke-width="4"/>`;break;
   case 'chefcoat': s+=[0,1,2].map(i=>`<circle cx="-12" cy="${bt+30+i*24}" r="4" fill="${INK}"/><circle cx="12" cy="${bt+30+i*24}" r="4" fill="${INK}"/>`).join('');break;
   case 'overalls': s+=`<rect x="${-W*0.55}" y="${cy-10}" width="${W*1.1}" height="${Hh+20}" fill="${top.color}" stroke="${INK}" stroke-width="4"/><path d="M${-W*0.4} ${cy-10} L${-W*0.3} ${bt} M${W*0.4} ${cy-10} L${W*0.3} ${bt}" stroke="${top.color}" stroke-width="10"/>`;break;
   case 'vest': s+=`<path d="M${-W} ${bt} L-12 ${bt} L0 ${cy+10} L12 ${bt} L${W} ${bt} L${W} ${cy+Hh} L${-W} ${cy+Hh} Z" fill="${top.color}"/><rect x="-12" y="${bt}" width="24" height="${cy-bt+10}" fill="${c2}"/>`;break;
   case 'shawl': s+=`<path d="M${-W} ${bt+6} C ${-W*0.3} ${cy+10}, ${W*0.3} ${cy+10}, ${W} ${bt+6} L ${W} ${bt+40} C ${W*0.3} ${cy+40}, ${-W*0.3} ${cy+40}, ${-W} ${bt+40} Z" fill="${c2}" stroke="${INK}" stroke-width="4"/>`;break;
   case 'robe': s+=`<rect x="-14" y="${bt}" width="28" height="${Hh*2}" fill="${c2}"/>`;break;
   case 'onesie': s+=[0,1].map(i=>`<circle cx="0" cy="${cy+i*18}" r="4" fill="#fff" stroke="${INK}" stroke-width="2"/>`).join('');break;
   case 'scrubs': s+=`<path d="M-16 ${bt} L0 ${bt+26} L16 ${bt}" fill="none" stroke="${INK}" stroke-width="4"/>`;break;
  }
  if(acc.includes('waistcoat'))s+=`<path d="M${-W} ${bt} L-14 ${bt} L-2 ${cy+Hh} L${-W} ${cy+Hh} Z M${W} ${bt} L14 ${bt} L2 ${cy+Hh} L${W} ${cy+Hh} Z" fill="#2F3E4A"/>`;
  return s}
function accBody(acc,B,cy,bt,side,top){let s='';const ox=side?10:0;
  if(acc.includes('tie'))s+=`<path d="M${ox} ${bt+4} L${ox-9} ${bt+14} L${ox} ${bt+70} L${ox+9} ${bt+14} Z" fill="${top.tie||'#D9473F'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  if(acc.includes('bowtie'))s+=`<path d="M${ox} ${bt+8} l-18 -10 l0 20 Z M${ox} ${bt+8} l18 -10 l0 20 Z" fill="#D9473F" stroke="${INK}" stroke-width="4"/>`;
  if(acc.includes('pearls'))s+=Array.from({length:9},(_,i)=>{const a=(i/8)*Math.PI;return `<circle cx="${ox+Math.cos(a)*24}" cy="${bt+4+Math.sin(a)*18}" r="5" fill="#fff" stroke="${INK}" stroke-width="2"/>`}).join('');
  if(acc.includes('pote'))s+=`<path d="M${ox-26} ${bt+2} Q${ox} ${bt+40} ${ox+26} ${bt+2}" stroke="#2E9E4F" stroke-width="7" fill="none" stroke-dasharray="4 4"/>`;
  if(acc.includes('stethoscope'))s+=`<path d="M${ox-20} ${bt} C ${ox-26} ${bt+50}, ${ox+26} ${bt+50}, ${ox+20} ${bt}" stroke="#333" stroke-width="5" fill="none"/><circle cx="${ox}" cy="${bt+44}" r="9" fill="#BDC3C7" stroke="${INK}" stroke-width="3"/>`;
  if(acc.includes('badge'))s+=`<path d="M${-B.brx*0.45} ${cy-14} l10 -10 l10 10 l-10 14 Z" fill="#F2C14E" stroke="${INK}" stroke-width="3"/>`;
  if(acc.includes('bag'))s+=`<path d="M${-B.brx*0.6} ${bt+6} L${B.brx*0.7} ${cy+B.bry*0.7}" stroke="#7A5232" stroke-width="7"/><rect x="${B.brx*0.4}" y="${cy+B.bry*0.5}" width="46" height="38" rx="8" fill="#A0522D" stroke="${INK}" stroke-width="5"/>`;
  return s}
