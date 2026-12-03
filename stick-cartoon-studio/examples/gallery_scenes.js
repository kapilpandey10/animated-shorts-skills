const names=Object.keys(CAST);
scene('cast',0,(g,sc)=>{G(g,`<rect width="1080" height="1920" fill="#E9E2D3"/><text x="540" y="110" font-size="58" font-weight="900" text-anchor="middle" fill="${INK}">THE CAST (${names.length} presets)</text>`);
  names.forEach((n,i)=>{const c=i%6,r=Math.floor(i/6);const x=92+c*179,y=400+r*285;
    person(g,n,{s:0,e:1.1,x,y,scale:0.5*(['goldBar','silverBar'].includes(n)?0.9:1),pose:['wave','idle','hips','thumbs','point'][i%5],expr:['happy','grin','smug','happy','laugh'][i%5]});
    G(g,`<text x="${x}" y="${y+36}" font-size="24" font-weight="800" text-anchor="middle" fill="${INK}">${n}</text>`)})});
scene('looks',0,(g,sc)=>{G(g,`<rect width="1080" height="1920" fill="#DDE8E4"/><text x="540" y="110" font-size="50" font-weight="900" text-anchor="middle" fill="${INK}">EVERYTHING IS CHANGEABLE</text>`);
  const specs=[
   ['saree',{base:'woman',hair:{style:'braid',color:'#111'},top:{type:'saree',color:'#1E88E5',color2:'#FFCA28'},acc:['bindi','bangles']}],
   ['daura+topi',{preset:'nepaliMan'}],['kurta',{base:'woman',hair:{style:'long',color:'#222'},top:{type:'kurta',color:'#43A047',color2:'#FFEB3B'},bottom:{type:'pants',color:'#FFEB3B'},acc:['tika','pote']}],
   ['hijab',{preset:'hijabWoman',head:{color:'#8E24AA'}}],['turban',{preset:'sikhMan'}],['hoodie stripes',{base:'teenBoy',hair:{style:'afro',color:'#222'},skin:'brown',top:{type:'hoodie',color:'#FF7043',pattern:'stripes',color2:'#FFE0B2'},bottom:{type:'pants',color:'#37474F'}}],
   ['suit',{preset:'businesswoman',skin:'tan'}],['labcoat',{preset:'doctor',skin:'deep'}],['police',{preset:'police',skin:'light'}],['chef',{preset:'chef'}],
   ['farmer',{preset:'farmer'}],['king',{preset:'king'}],['wavy+dots',{base:'woman',hair:{style:'wavy',color:'#B5651D'},top:{type:'dress',color:'#26A69A',pattern:'dots',color2:'#fff'},face:{freckles:true}}],
   ['grad cap',{base:'teenGirl',hair:{style:'long',color:'#3E2723'},head:{wear:'grad'},top:{type:'tshirt',color:'#5C6BC0'},bottom:{type:'skirt',color:'#283593'}}],
   ['santa',{base:'man',build:'wide',head:{wear:'santa'},face:{beard:'full',beardColor:'#fff',mustache:'thick',mustacheColor:'#fff'},top:{type:'robe',color:'#D32F2F',color2:'#fff'}}],
   ['helmet',{base:'man',head:{wear:'helmet'},top:{type:'overalls',color:'#FB8C00',color2:'#455A64'},bottom:{type:'pants',color:'#455A64'}}],
   ['beanie',{base:'girl',hair:{style:'long',color:'#6D4C41'},head:{wear:'beanie',color:'#EC407A'},top:{type:'sweater',color:'#7E57C2'},bottom:{type:'pants',color:'#455A64'}}],
   ['baby bonnet',{base:'baby',head:{wear:'bonnet'},top:{type:'onesie',color:'#F8BBD0'},acc:['pacifier']}],
   ['grandpa topi',{preset:'grandpa',head:{wear:'dhakatopi'},top:{type:'daura',color:'#EFEBE9'}}],['tall slim',{base:'man',build:'tall',hair:{style:'spiky',color:'#F4D03F'},top:{type:'shirt',color:'#E57373'},bottom:{type:'pants',color:'#263238'}}]];
  specs.forEach(([n,s],i)=>{const c=i%5,r=Math.floor(i/5);const x=110+c*215,y=420+r*370;person(g,s,{s:1,e:2.1,x,y,scale:0.62,pose:['idle','namaste','hips','wave','cross'][i%5],expr:['happy','grin','smug','wink','happy'][i%5]});
    G(g,`<text x="${x}" y="${y+40}" font-size="26" font-weight="800" text-anchor="middle" fill="${INK}">${n}</text>`)})});
scene('faces',0,(g,sc)=>{G(g,`<rect width="1080" height="1920" fill="#EFE6D6"/><text x="540" y="110" font-size="50" font-weight="900" text-anchor="middle" fill="${INK}">EXPRESSIONS + POSES</text>`);
  EXPRS.forEach((ex,i)=>{const c=i%6,r=Math.floor(i/6);const x=95+c*178,y=400+r*270;person(g,'bob',{s:2.1,e:3,x,y,scale:0.45,expr:ex});G(g,`<text x="${x}" y="${y+34}" font-size="24" font-weight="800" text-anchor="middle" fill="${INK}">${ex}</text>`)});
  const ps=Object.keys(POSE);ps.forEach((p,i)=>{const c=i%6,r=Math.floor(i/6);const x=95+c*178,y=1250+r*150;person(g,'man',{s:2.1,e:3,x,y,scale:0.32,pose:p,expr:'happy',side:['sit','sitEat','kneel','crawl'].includes(p)});G(g,`<text x="${x}" y="${y+26}" font-size="20" font-weight="800" text-anchor="middle" fill="${INK}">${p}</text>`)})});
