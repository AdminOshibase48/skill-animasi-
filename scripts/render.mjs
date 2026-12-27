#!/usr/bin/env node
// node render.mjs episode.json --periksa            daftar masalah kamera
// node render.mjs episode.json --lembar lembar.jpg  satu gambar per shot
// node render.mjs episode.json --keluar video.mp4 [--audio mix.wav] [--fps 24] [--mutu hemat|biasa|penuh]
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {spawn,execFileSync} from 'node:child_process';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const akar=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),A=process.argv.slice(2),ep=path.resolve(A[0]),op=n=>{const i=A.indexOf('--'+n);return i<0?null:A[i+1]},ada=n=>A.includes('--'+n);
const wk=path.join(path.dirname(ep),'waktu.json'),W=JSON.parse(fs.readFileSync(wk)),E=JSON.parse(fs.readFileSync(ep));
if(W.shot.length!==E.shot.length){console.error('waktu.json tidak cocok dengan episode. Jalankan waktu.py lagi.');process.exit(1)}
const rq=createRequire(import.meta.url);let pw;for(const m of ['playwright','playwright-core',...(()=>{try{const g=execFileSync('npm',['root','-g']).toString().trim();return[g+'/playwright',g+'/playwright-core']}catch{return[]}})()])try{pw=rq(m);break}catch{}
if(!pw){console.error('Playwright belum ada. Jalankan: npm i playwright && npx playwright install chromium');process.exit(1)}
const jenis={'.js':'text/javascript','.html':'text/html','.json':'application/json','.woff2':'font/woff2'};
const sv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);let f=u==='/episode.json'?ep:u==='/waktu.json'?wk:u.startsWith('/mesin/')?path.join(akar,'assets',u):u.startsWith('/node_modules/')?path.join(akar,u):null;if(!f||!path.resolve(f).startsWith(akar)&&f!==ep&&f!==wk||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':jenis[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
await new Promise(r=>sv.listen(0,'127.0.0.1',r));
const arg=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];let br;for(const o of [{args:arg},{args:arg,channel:'chrome'},{args:arg,executablePath:'/usr/bin/chromium'}])try{br=await pw.chromium.launch(o);break}catch(e){var salah=e}
if(!br){console.error('Browser gagal dibuka: '+salah.message.split('\n')[0]);process.exit(1)}
const rs={hemat:.45,biasa:.6667,penuh:1}[op('mutu')||'biasa'],hal=await br.newPage();let galat=[];hal.on('pageerror',e=>galat.push(e.message));hal.on('console',m=>{if(m.type()==='error')galat.push(m.text())});
await hal.goto(`http://127.0.0.1:${sv.address().port}/mesin/index.html?rs=${ada('lembar')?.45:rs}`);
try{await hal.waitForFunction('window.siap',null,{timeout:60000})}catch{console.error('Mesin gagal mulai:\n'+galat.join('\n'));process.exit(1)}
const jepret=async t=>Buffer.from((await hal.evaluate(t=>window.gambar(t),t)).split(',')[1],'base64');
const ff=a=>spawn('ffmpeg',['-y','-v','error',...a],{stdio:['pipe','inherit','inherit']}),tulis=(p,b)=>p.stdin.write(b)?null:new Promise(r=>p.stdin.once('drain',r)),usai=p=>new Promise((r,x)=>{p.on('close',c=>c?x(Error('ffmpeg gagal')):r());p.stdin.end()});
try{
if(ada('periksa')){const m=await hal.evaluate(()=>window.periksa());console.log(m.length?m.join('\n'):'Semua shot aman.')}
if(ada('lembar')){const n=W.shot.length,k=Math.min(6,n),f=ff(['-f','image2pipe','-framerate','1','-c:v','mjpeg','-i','-','-vf',`scale=300:-2,tile=${k}x${Math.ceil(n/k)}:padding=6`,'-frames:v','1','-q:v','3',op('lembar')]);for(const s of W.shot)await tulis(f,await jepret(s.mulai+(s.selesai-s.mulai)*.6));await usai(f);console.log('lembar: '+op('lembar'))}
if(ada('keluar')){const fps=+(op('fps')||24),N=Math.round(W.durasi*fps),au=op('audio'),mulai=Date.now();const f=ff(['-f','image2pipe','-framerate',''+fps,'-c:v','mjpeg','-i','-',...(au?['-i',au]:[]),'-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-color_range','tv','-vf','scale=out_range=tv',...(au?['-c:a','aac','-b:a','192k','-shortest']:[]),'-movflags','+faststart',op('keluar')]);
 for(let i=0;i<N;i++){await tulis(f,await jepret((i+.5)/fps));if(i%60===59){const d=(Date.now()-mulai)/1000;console.log(`${i+1}/${N} frame, sisa ±${Math.round(d/(i+1)*(N-i-1))} dtk`)}}await usai(f);console.log('jadi: '+op('keluar'))}
}catch(e){console.error(e.message.split('\n')[0],galat.join('\n'));process.exitCode=1}
await br.close();sv.close();
