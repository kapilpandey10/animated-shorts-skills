// usage: node render.js <proj> stills t1 t2 ...         -> proj/preview/f_<t>.jpg  (+ proj/preview/sheet.jpg if ffmpeg)
//        node render.js <proj> seg <startFrame> <endFrame> <out.mp4>
//        node render.js <proj> cues                       -> proj/cues.json (sound-effect timeline)
// proj contains: engine.html, scenes.js, timing.json, config.json
const path=require('path'),fs=require('fs');const {spawn,spawnSync}=require('child_process');
let pw;try{pw=require('playwright')}catch(e){pw=require('playwright-core')}
const dir=path.resolve(process.argv[2]),mode=process.argv[3];
const timing=JSON.parse(fs.readFileSync(path.join(dir,'timing.json'),'utf8'));
const cfg=JSON.parse(fs.readFileSync(path.join(dir,'config.json'),'utf8'));
cfg.duration=cfg.duration||timing.duration;const FPS=cfg.fps||30;
(async()=>{
 const opts={args:['--allow-file-access-from-files','--font-render-hinting=none','--disable-lcd-text']};
 if(process.env.CHROME_PATH)opts.executablePath=process.env.CHROME_PATH;
 const browser=await pw.chromium.launch(opts);
 const page=await browser.newPage({viewport:{width:1080,height:1920}});
 page.on('pageerror',e=>{console.error('PAGE ERROR:',e.message);process.exitCode=1});
 await page.goto('file://'+path.join(dir,'engine.html'));
 // fonts: config.fonts = {display, body, caption, latin} absolute .ttf paths (legacy: bold/medium)
 const f=cfg.fonts||{};const fonts={display:f.display||f.bold,body:f.body||f.medium||f.display||f.bold,caption:f.caption||f.display||f.bold,latin:f.latin};
 await page.evaluate(fonts=>{let css='';const stack=r=>`${fonts[r]?`"F-${r}",`:''}${fonts.latin?'"F-latin",':''}"Noto Color Emoji","Apple Color Emoji",sans-serif`;
   for(const [r,p] of Object.entries(fonts))if(p)css+=`@font-face{font-family:"F-${r}";src:url("file://${p}")}`;
   css+=`:root{--fd:${stack('display')};--fb:${stack('body')};--fc:${stack('caption')}}`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)},fonts);
 await page.evaluate(async()=>{for(const r of ['display','body','caption','latin'])try{await document.fonts.load('80px "F-'+r+'"')}catch(e){};await document.fonts.ready});
 await page.evaluate(([d,c])=>init(d,c),[timing,cfg]);
 if(mode==='cues'){fs.writeFileSync(path.join(dir,'cues.json'),JSON.stringify(await page.evaluate(()=>getCues()),null,0));console.log('cues.json written')}
 else if(mode==='stills'){
  const pv=path.join(dir,'preview');fs.mkdirSync(pv,{recursive:true});const ts=process.argv.slice(4).map(Number);const files=[];
  for(const t of ts){await page.evaluate(t=>render(t),t);const p=path.join(pv,`f_${t}.jpg`);await page.screenshot({path:p,type:'jpeg',quality:85});files.push(p)}
  if(files.length>1){const cols=Math.min(files.length,6);const args=[];files.forEach(p=>args.push('-i',p));
   spawnSync('ffmpeg',['-y','-loglevel','error',...args,'-filter_complex',files.map((_,i)=>`[${i}]scale=360:640[v${i}]`).join(';')+';'+files.map((_,i)=>`[v${i}]`).join('')+`xstack=inputs=${files.length}:layout=`+files.map((_,i)=>`${(i%cols)*360}_${Math.floor(i/cols)*640}`).join('|')+':fill=black',path.join(pv,'sheet.jpg')]);
   console.log('preview/sheet.jpg')}
 } else {
  const [s,e,out]=[+process.argv[4],+process.argv[5],process.argv[6]];const tmp=out.replace(/\.mp4$/,'.tmp.mp4');
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf',String(cfg.crf||20),'-pix_fmt','yuv420p','-r',String(FPS),tmp]);
  for(let fr=s;fr<e;fr++){await page.evaluate(t=>render(t),fr/FPS);const b=await page.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(b))await new Promise(r=>ff.stdin.once('drain',r));if((fr-s)%150===0)console.error(`[${path.basename(out)}] ${fr-s}/${e-s}`)}
  ff.stdin.end();await new Promise(r=>ff.on('close',c=>{if(c===0)fs.renameSync(tmp,out);else{console.error('ffmpeg failed');process.exitCode=1}r()}));
 }
 await browser.close();
})();
