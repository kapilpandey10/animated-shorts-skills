// =====================================================================================
// backgrounds.js — flat, muted, cartoon locations. Each returns an SVG string for a 1080x1920 frame.
// Ground line is y≈1180 (feet go there); the band y 1250-1450 is left calm for subtitles.
// =====================================================================================
const BG={
 street:()=>`<rect width="1080" height="1920" fill="#9CC9C3"/><circle cx="820" cy="420" r="90" fill="#F3E3B5"/>
  <g fill="#6FA5A0" stroke="${INK}" stroke-width="5"><rect x="-10" y="560" width="230" height="660"/><rect x="250" y="680" width="190" height="540"/><rect x="640" y="600" width="210" height="620"/><rect x="880" y="700" width="220" height="520"/></g>
  <g fill="#BFE0DB">${Array.from({length:24},(_,i)=>{const bx=[20,280,670,910][i%4],by=[600,720,640,740][i%4]+Math.floor(i/4)*90;return `<rect x="${bx+(i%2)*90}" y="${by}" width="60" height="56"/>`}).join('')}</g>
  <rect x="0" y="1180" width="1080" height="740" fill="#4E7F7C"/><rect x="0" y="1180" width="1080" height="18" fill="${INK}"/><rect x="0" y="1300" width="1080" height="620" fill="#3F6B68"/>`,
 shop:()=>`<rect width="1080" height="1920" fill="#EFE3C8"/><rect x="0" y="0" width="1080" height="330" fill="#E3D2AE"/>
  <rect x="70" y="440" width="420" height="300" rx="8" fill="#B98A56" stroke="${INK}" stroke-width="6"/><path d="M70 590 L490 590" stroke="${INK}" stroke-width="6"/>
  ${[0,1,2].map(i=>`<g transform="translate(${150+i*130} 560) scale(.6)">${S.bar()}</g><g transform="translate(${150+i*130} 710) scale(.6)">${S.bar()}</g>`).join('')}
  <rect x="300" y="330" width="480" height="90" rx="14" fill="${INK}"/><text x="540" y="392" font-size="56" font-weight="900" fill="${GOLD}" text-anchor="middle" letter-spacing="6">GOLD SHOP</text>
  <rect x="0" y="1010" width="1080" height="910" fill="#8E6A45"/><rect x="0" y="1000" width="1080" height="40" fill="#A77D50" stroke="${INK}" stroke-width="6"/>`,
 tvroom:()=>`<rect width="1080" height="1920" fill="#D8C7A8"/><rect x="90" y="360" width="900" height="560" rx="26" fill="${INK}"/><rect x="118" y="388" width="844" height="504" rx="12" fill="#1F3440"/>
  <g stroke="#2E4A57" stroke-width="3">${[0,1,2,3].map(i=>`<path d="M118 ${450+i*110} L962 ${450+i*110}"/>`).join('')}</g>
  <rect x="490" y="920" width="100" height="70" fill="${INK}"/><rect x="0" y="1180" width="1080" height="740" fill="#9C7650"/><rect x="0" y="1170" width="1080" height="20" fill="${INK}"/>`,
 dining:()=>`<rect width="1080" height="1920" fill="#E8D5B5"/><rect x="0" y="0" width="1080" height="80" fill="#D7BF97"/>
  <rect x="700" y="400" width="300" height="380" rx="10" fill="#5D7C8C" stroke="${INK}" stroke-width="8"/><path d="M850 400 L850 780 M700 590 L1000 590" stroke="${INK}" stroke-width="8"/>
  <g stroke="#9DB8C4" stroke-width="5" stroke-linecap="round" id="rain"></g>
  <circle cx="300" cy="470" r="70" fill="#F2E8D2" stroke="${INK}" stroke-width="6"/><path d="M300 470 L300 425 M300 470 L330 480" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#A0805C"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 office:()=>`<rect width="1080" height="1920" fill="#C9D6D8"/><rect x="0" y="1180" width="1080" height="740" fill="#5E6F78"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>
  <rect x="90" y="360" width="900" height="640" rx="16" fill="#F5F2E9" stroke="${INK}" stroke-width="8"/><path d="M140 940 L940 940 M140 420 L140 940" stroke="#B8C3C7" stroke-width="6"/>`,
 diner:()=>`<rect width="1080" height="1920" fill="#E9D3C0"/><rect x="0" y="700" width="1080" height="500" fill="#D9BDA4"/>${Array.from({length:12},(_,i)=>`<rect x="${i*90}" y="700" width="45" height="500" fill="#E3C8AF"/>`).join('')}
  <rect x="640" y="330" width="360" height="230" rx="14" fill="${INK}"/><rect x="660" y="350" width="320" height="190" rx="8" fill="#2D4652"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#7C5C49"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 bank:()=>`<rect width="1080" height="1920" fill="#A9CFE0"/><circle cx="160" cy="420" r="70" fill="#F7EBC4"/>
  <path d="M120 640 L540 430 L960 640 Z" fill="#E9E2D0" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><rect x="140" y="640" width="800" height="60" fill="#E9E2D0" stroke="${INK}" stroke-width="8"/>
  ${[0,1,2,3,4].map(i=>`<rect x="${190+i*160}" y="700" width="70" height="420" fill="#F4EEDF" stroke="${INK}" stroke-width="7"/>`).join('')}
  <rect x="110" y="1110" width="860" height="50" fill="#E9E2D0" stroke="${INK}" stroke-width="8"/><text x="540" y="618" font-size="46" font-weight="900" fill="${INK}" text-anchor="middle" letter-spacing="5">CENTRAL BANK</text>
  <rect x="0" y="1180" width="1080" height="740" fill="#8E9C9F"/><rect x="0" y="1160" width="1080" height="20" fill="${INK}"/>`,
 stairs:()=>{let s=`<rect width="1080" height="1920" fill="#D6E4D4"/><rect x="0" y="1180" width="1080" height="740" fill="#8BA58A"/>`;for(let i=0;i<6;i++){s+=`<rect x="${260+i*120}" y="${1180-(i+1)*95}" width="${1080}" height="${(i+1)*95}" fill="${i%2?'#B9CDB7':'#C7D9C5'}" stroke="${INK}" stroke-width="6"/>`}return s+`<rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`},
 tent:()=>`<rect width="1080" height="1920" fill="#5B4B6B"/>${Array.from({length:9},(_,i)=>`<path d="M${i*135} 0 L${i*135+67} 0 L540 -200 Z" fill="#6E5C80"/><rect x="${i*135}" y="0" width="67" height="1180" fill="#6A5A7C"/>`).join('')}
  ${Array.from({length:30},(_,i)=>`<circle cx="${rnd(i)*1080}" cy="${300+rnd(i+40)*700}" r="${3+rnd(i+9)*4}" fill="#F7E7B0" opacity=".7"/>`).join('')}
  <rect x="0" y="1180" width="1080" height="740" fill="#3E3249"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 kitchen:()=>`<rect width="1080" height="1920" fill="#CFE3DF"/>${Array.from({length:40},(_,i)=>`<rect x="${(i%8)*135}" y="${560+Math.floor(i/8)*80}" width="133" height="78" fill="${(i+Math.floor(i/8))%2?'#BFD8D3':'#D9EAE6'}"/>`).join('')}
  <rect x="60" y="300" width="400" height="200" rx="10" fill="#9BBFB9" stroke="${INK}" stroke-width="6"/><rect x="620" y="300" width="400" height="200" rx="10" fill="#9BBFB9" stroke="${INK}" stroke-width="6"/>
  <rect x="0" y="1000" width="1080" height="920" fill="#7FA39C"/><rect x="0" y="990" width="1080" height="34" fill="#E8E2D2" stroke="${INK}" stroke-width="6"/>`,
 subway:()=>`<rect width="1080" height="1920" fill="#7FA9A6"/><path d="M0 280 Q540 140 1080 280 L1080 0 L0 0 Z" fill="#5F8986"/>
  <rect x="-20" y="560" width="1120" height="420" rx="30" fill="#3F7B7A" stroke="${INK}" stroke-width="7"/>${[0,1,2,3].map(i=>`<rect x="${40+i*270}" y="630" width="190" height="150" rx="14" fill="#A8CFCB" stroke="${INK}" stroke-width="6"/>`).join('')}
  <rect x="-20" y="860" width="1120" height="30" fill="#2F6262"/><rect x="0" y="980" width="1080" height="940" fill="#B5CCC8"/><rect x="0" y="980" width="1080" height="24" fill="#E8D36A"/><rect x="0" y="1004" width="1080" height="10" fill="${INK}"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#9DB7B3"/>`,
};


// ---------------------------------------------------------------- more locations (all 1080x1920, ground line y≈1180)
Object.assign(BG,{
 park:()=>`<rect width="1080" height="1920" fill="#BFE3F0"/><circle cx="860" cy="420" r="80" fill="#FFE8A3"/>
  <ellipse cx="250" cy="1000" rx="420" ry="200" fill="#8CC08A"/><ellipse cx="900" cy="1040" rx="400" ry="180" fill="#7DB37B"/>
  ${[[160,820],[920,860]].map(([x,y])=>`<rect x="${x-18}" y="${y}" width="36" height="200" fill="#8B5E3C" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${y-30}" r="110" fill="#5E9E5B" stroke="${INK}" stroke-width="6"/>`).join('')}
  <rect x="380" y="1060" width="320" height="22" rx="6" fill="#A0522D" stroke="${INK}" stroke-width="6"/><rect x="400" y="1082" width="16" height="98" fill="${INK}"/><rect x="664" y="1082" width="16" height="98" fill="${INK}"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#6FA36C"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 classroom:()=>`<rect width="1080" height="1920" fill="#F1E6CF"/><rect x="120" y="360" width="840" height="420" rx="10" fill="#2F5D50" stroke="#8B5E3C" stroke-width="18"/>
  <text x="200" y="470" font-size="54" font-weight="800" fill="#EDEDED">2 + 2 = ?</text><path d="M200 520 q 60 -30 120 0 t 120 0" stroke="#EDEDED" stroke-width="5" fill="none"/>
  <circle cx="900" cy="300" r="50" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M900 300 L900 270 M900 300 L922 310" stroke="${INK}" stroke-width="5"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#B58B5B"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 hospital:()=>`<rect width="1080" height="1920" fill="#E3F1F1"/><rect x="0" y="760" width="1080" height="420" fill="#CDE6E5"/>
  <rect x="640" y="360" width="260" height="260" rx="20" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M770 420 L770 560 M700 490 L840 490" stroke="#D9473F" stroke-width="34"/>
  <rect x="80" y="900" width="420" height="60" rx="14" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="80" y="840" width="110" height="70" rx="20" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="100" y="960" width="16" height="220" fill="${INK}"/><rect x="464" y="960" width="16" height="220" fill="${INK}"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#A9C9C7"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 bedroom:()=>`<rect width="1080" height="1920" fill="#D7D2EA"/><rect x="620" y="360" width="320" height="300" rx="10" fill="#2C3E66" stroke="${INK}" stroke-width="8"/><circle cx="860" cy="430" r="36" fill="#F7EBC4"/>${Array.from({length:8},(_,i)=>`<circle cx="${650+rnd(i)*260}" cy="${380+rnd(i+20)*250}" r="4" fill="#fff"/>`).join('')}
  <rect x="60" y="900" width="560" height="140" rx="20" fill="#7E6BB0" stroke="${INK}" stroke-width="7"/><rect x="60" y="820" width="130" height="220" rx="16" fill="#5F4E8C" stroke="${INK}" stroke-width="7"/><rect x="190" y="870" width="140" height="60" rx="24" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#9C8FB8"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 livingroom:()=>`<rect width="1080" height="1920" fill="#EADCC2"/><rect x="380" y="380" width="320" height="220" rx="10" fill="#C9A57A" stroke="${INK}" stroke-width="7"/><path d="M400 560 L480 470 L540 530 L600 450 L680 560 Z" fill="#7FA9A6" stroke="${INK}" stroke-width="5"/>
  <rect x="140" y="880" width="800" height="200" rx="40" fill="#D07A55" stroke="${INK}" stroke-width="8"/><rect x="100" y="840" width="120" height="260" rx="40" fill="#C46A45" stroke="${INK}" stroke-width="8"/><rect x="860" y="840" width="120" height="260" rx="40" fill="#C46A45" stroke="${INK}" stroke-width="8"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#A98463"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 beach:()=>`<rect width="1080" height="1920" fill="#9ED8F0"/><circle cx="820" cy="420" r="90" fill="#FFE07A"/><rect x="0" y="820" width="1080" height="360" fill="#3FA7C9"/><path d="M0 820 q 90 -24 180 0 t 180 0 t 180 0 t 180 0 t 180 0 t 180 0" fill="#7CCDE6"/>
  <path d="M150 1180 C 170 1000, 140 860, 200 760" stroke="#8B5E3C" stroke-width="26" fill="none"/><path d="M200 760 q -120 -10 -170 60 M200 760 q 120 -30 170 40 M200 760 q -40 -90 -120 -110 M200 760 q 60 -80 140 -80" stroke="#4E9A4B" stroke-width="30" fill="none" stroke-linecap="round"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#EED9A4"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 mountains:()=>`<rect width="1080" height="1920" fill="#BBD8EA"/><circle cx="200" cy="380" r="70" fill="#FFF1C1"/>
  <path d="M-100 1000 L260 460 L480 760 L700 380 L1180 1000 Z" fill="#7E95A8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M700 380 L610 520 L660 500 L700 540 L740 500 L790 520 Z M260 460 L200 550 L250 530 L300 560 Z" fill="#fff"/>
  <path d="M-50 1180 L-50 980 Q 300 880 540 1000 T 1130 960 L1130 1180 Z" fill="#6E9E6A" stroke="${INK}" stroke-width="7"/>
  <g>${[0,1,2,3,4].map(i=>`<path d="M${120+i*200} 300 l60 30" stroke="${['#D9473F','#F2C14E','#3E9E5B','#2E86DE','#fff'][i]}" stroke-width="22"/>`).join('')}<path d="M80 290 L1000 320" stroke="${INK}" stroke-width="3"/></g>
  <rect x="0" y="1180" width="1080" height="740" fill="#5E8A5A"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 temple:()=>`<rect width="1080" height="1920" fill="#F6D9A8"/><circle cx="540" cy="420" r="160" fill="#FBE7C0"/>
  <path d="M300 1060 Q 540 760 780 1060 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/><rect x="460" y="620" width="160" height="150" fill="#F2C14E" stroke="${INK}" stroke-width="7"/>
  <path d="M470 680 q 25 -16 50 0 M560 680 q 25 -16 50 0" stroke="${INK}" stroke-width="7" fill="none"/><path d="M540 700 q -8 14 4 22" stroke="${INK}" stroke-width="6" fill="none"/>
  <path d="M470 620 L540 400 L610 620 Z" fill="#F2C14E" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M540 400 L540 340" stroke="${INK}" stroke-width="7"/>
  ${[0,1,2,3,4,5].map(i=>`<path d="M540 380 L${80+i*190} 820" stroke="${INK}" stroke-width="2"/><rect x="${60+i*190}" y="${560+Math.abs(2.5-i)*60}" width="34" height="44" fill="${['#2E86DE','#fff','#D9473F','#3E9E5B','#F2C14E','#2E86DE'][i]}"/>`).join('')}
  <rect x="200" y="1060" width="680" height="120" fill="#E8E0D0" stroke="${INK}" stroke-width="7"/><rect x="0" y="1180" width="1080" height="740" fill="#C9A77E"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 market:()=>`<rect width="1080" height="1920" fill="#F3E1C6"/>${[0,1,2].map(i=>`<g transform="translate(${60+i*340} 560)"><path d="M0 0 L300 0 L280 -110 L20 -110 Z" fill="${['#D9473F','#2E86DE','#3E9E5B'][i]}" stroke="${INK}" stroke-width="6"/>${[0,1,2,3,4].map(j=>`<rect x="${20+j*56}" y="-110" width="28" height="110" fill="#fff" opacity=".5"/>`).join('')}<rect x="10" y="0" width="280" height="360" fill="#E0C49A" stroke="${INK}" stroke-width="6"/><rect x="0" y="300" width="300" height="60" fill="#B98A56" stroke="${INK}" stroke-width="6"/>${[0,1,2,3].map(j=>`<circle cx="${50+j*66}" cy="290" r="26" fill="${['#F2994A','#EB5757','#F2C94C','#6FCF97'][j]}" stroke="${INK}" stroke-width="4"/>`).join('')}</g>`).join('')}
  <rect x="0" y="1180" width="1080" height="740" fill="#B9946A"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 night:()=>`<rect width="1080" height="1920" fill="#1E2A44"/><circle cx="820" cy="380" r="70" fill="#F7EBC4"/>${Array.from({length:40},(_,i)=>`<circle cx="${rnd(i)*1080}" cy="${rnd(i+77)*700+200}" r="${2+rnd(i+5)*3}" fill="#fff" opacity=".8"/>`).join('')}
  <g fill="#2E3D5C" stroke="${INK}" stroke-width="5"><rect x="0" y="700" width="240" height="500"/><rect x="260" y="820" width="200" height="380"/><rect x="620" y="760" width="220" height="440"/><rect x="860" y="860" width="220" height="340"/></g>
  <g fill="#F7D774">${Array.from({length:22},(_,i)=>rnd(i)>0.35?`<rect x="${[30,290,650,890][i%4]+(Math.floor(i/4)%2)*90}" y="${[740,860,800,900][i%4]+Math.floor(i/8)*90}" width="50" height="46"/>`:'').join('')}</g>
  <rect x="0" y="1180" width="1080" height="740" fill="#2A3550"/><rect x="0" y="1172" width="1080" height="16" fill="#0E1420"/>`,
 studio:(c1='#FFD166',c2='#EF476F')=>`<rect width="1080" height="1920" fill="${c1}"/><circle cx="540" cy="760" r="600" fill="${c2}" opacity=".25"/><rect x="0" y="1180" width="1080" height="740" fill="${c2}"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 darkMist:()=>`<rect width="1080" height="1920" fill="#182034"/><circle cx="540" cy="540" r="260" fill="#2A3658"/><circle cx="540" cy="540" r="140" fill="#F2E2B6" opacity=".9"/>
  ${Array.from({length:36},(_,i)=>`<circle cx="${rnd(i)*1080}" cy="${240+rnd(i+50)*660}" r="${2+rnd(i+9)*3}" fill="#fff" opacity=".75"/>`).join('')}
  <path d="M-40 1180 L-40 940 L180 820 L380 960 L720 800 L1120 980 L1120 1180 Z" fill="#222B45" stroke="${INK}" stroke-width="6"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#121828"/><rect x="0" y="1172" width="1080" height="16" fill="#0B0F1A"/>`,
 nepaliHome:()=>`<rect width="1080" height="1920" fill="#F0DFC2"/><rect x="0" y="0" width="1080" height="320" fill="#E3CCA6"/>
  <rect x="110" y="420" width="280" height="300" rx="12" fill="#9ED0E6" stroke="${INK}" stroke-width="8"/><path d="M250 420 L250 720 M110 570 L390 570" stroke="${INK}" stroke-width="7"/>
  <path d="M120 710 L210 560 L290 660 L380 580 L380 710 Z" fill="#6F9A75"/>
  <rect x="520" y="880" width="460" height="180" rx="28" fill="#B95D42" stroke="${INK}" stroke-width="7"/><rect x="550" y="830" width="140" height="80" rx="22" fill="#E39D4F" stroke="${INK}" stroke-width="6"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#B98E62"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 doorway:()=>`<rect width="1080" height="1920" fill="#E4D0B0"/><rect x="640" y="380" width="380" height="800" fill="#222C42" stroke="${INK}" stroke-width="10"/>
  <circle cx="880" cy="520" r="90" fill="#46587A" opacity=".5"/>
  <path d="M640 380 L550 350 L550 1150 L640 1180 Z" fill="#8C5D3C" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <rect x="100" y="460" width="260" height="200" rx="10" fill="#C9A57A" stroke="${INK}" stroke-width="7"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#9D7751"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 villageStreet:()=>`<rect width="1080" height="1920" fill="#BBD6DF"/><circle cx="220" cy="400" r="76" fill="#FBE5A8"/>
  <path d="M-60 980 L240 620 L480 860 L780 540 L1140 980 Z" fill="#7D98A4" stroke="${INK}" stroke-width="6"/>
  <rect x="40" y="760" width="280" height="420" fill="#E5C69B" stroke="${INK}" stroke-width="7"/><path d="M10 760 L180 620 L350 760 Z" fill="#B95C42" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <rect x="130" y="920" width="100" height="260" fill="#6F4A30" stroke="${INK}" stroke-width="6"/>
  <rect x="780" y="810" width="260" height="370" fill="#DEC096" stroke="${INK}" stroke-width="7"/><path d="M750 810 L910 680 L1070 810 Z" fill="#9E4E3B" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#8E8B7A"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 atticForge:()=>`<rect width="1080" height="1920" fill="#D4C7B4"/>
  <path d="M0 320 L540 160 L1080 320 L1080 360 L0 360 Z" fill="#7D563A" stroke="${INK}" stroke-width="7"/>
  <rect x="100" y="420" width="240" height="220" rx="8" fill="#8DB3C7" stroke="${INK}" stroke-width="7"/><path d="M220 420 L220 640 M100 530 L340 530" stroke="${INK}" stroke-width="6"/>
  <rect x="610" y="410" width="380" height="770" rx="10" fill="#505C68" stroke="${INK}" stroke-width="10"/>
  ${[0,1,2,3].map(i=>`<rect x="636" y="${440+i*180}" width="328" height="140" rx="6" fill="#63717F" stroke="${INK}" stroke-width="6"/>`).join('')}
  ${[0,1,2,3,4].map(i=>`<circle cx="656" cy="${460+i*165}" r="9" fill="#95A5A6" stroke="${INK}" stroke-width="4"/><circle cx="944" cy="${460+i*165}" r="9" fill="#95A5A6" stroke="${INK}" stroke-width="4"/>`).join('')}
  <rect x="0" y="1180" width="1080" height="740" fill="#8C6D4F"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 ironRoom:()=>`<rect width="1080" height="1920" fill="#9AA6B0"/>
  <rect x="330" y="400" width="420" height="780" rx="10" fill="#46525C" stroke="${INK}" stroke-width="10"/>
  ${[0,1,2].map(i=>`<rect x="360" y="${440+i*240}" width="360" height="190" rx="8" fill="#5A6875" stroke="${INK}" stroke-width="6"/>`).join('')}
  <rect x="400" y="460" width="280" height="140" rx="8" fill="#1E2733" stroke="${INK}" stroke-width="8"/>
  ${[0,1,2,3].map(i=>`<rect x="${440+i*58}" y="460" width="14" height="140" fill="#95A5A6" stroke="${INK}" stroke-width="4"/>`).join('')}
  <rect x="0" y="1180" width="1080" height="740" fill="#6A737C"/><rect x="0" y="1172" width="1080" height="16" fill="${INK}"/>`,
 yamlok:()=>`<rect width="1080" height="1920" fill="#4A1721"/>
  <circle cx="540" cy="540" r="320" fill="#7D242E"/><circle cx="540" cy="540" r="200" fill="#C9732C" opacity=".45"/>
  ${[0,1].map(i=>`<rect x="${90+i*810}" y="400" width="90" height="780" fill="#8E2A32" stroke="${INK}" stroke-width="7"/><rect x="${70+i*810}" y="380" width="130" height="44" rx="8" fill="${GOLD}" stroke="${INK}" stroke-width="6"/>`).join('')}
  <rect x="340" y="950" width="400" height="230" fill="#6A1922" stroke="${INK}" stroke-width="7"/><rect x="320" y="930" width="440" height="34" rx="8" fill="${GOLD}" stroke="${INK}" stroke-width="6"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#321017"/><rect x="0" y="1172" width="1080" height="16" fill="${GOLD}"/>`,
 boonSky:()=>`<rect width="1080" height="1920" fill="#3B234A"/>
  <circle cx="540" cy="560" r="360" fill="#F2C14E" opacity=".18"/><circle cx="540" cy="560" r="220" fill="#F2C14E" opacity=".28"/>
  ${Array.from({length:26},(_,i)=>`<circle cx="${rnd(i)*1080}" cy="${240+rnd(i+60)*700}" r="${3+rnd(i+12)*4}" fill="#FFE7A0" opacity=".8"/>`).join('')}
  <path d="M-40 1180 Q 180 1060 360 1160 T 760 1140 T 1120 1180 L1120 1240 L-40 1240 Z" fill="#5D4273" stroke="${INK}" stroke-width="6"/>
  <rect x="0" y="1180" width="1080" height="740" fill="#271633"/><rect x="0" y="1172" width="1080" height="16" fill="#170B20"/>`,
});
const BG_LIST=Object.keys(BG);
