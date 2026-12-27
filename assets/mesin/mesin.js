// Fungsi murni waktu: gambar(t) selalu menghasilkan frame yang sama untuk t yang sama.
import * as T from 'three';
import {buatTokoh,WAJAH} from './tokoh.js';
import {benda,LATAR,WAKTU} from './dunia.js';
import {acak} from './bahan.js';
const ep=await (await fetch('/episode.json')).json(),wk=await (await fetch('/waktu.json')).json(),Q=new URLSearchParams(location.search);
const W=ep.lebar||1080,H=ep.tinggi||1920,rs=+(Q.get('rs')||.6667);
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(Math.round(W*rs),Math.round(H*rs),false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=ep.eksposur||1.02;
const C=document.createElement('canvas');C.width=W;C.height=H;document.body.append(C);const g=C.getContext('2d');const kecil=document.createElement('canvas');kecil.width=W/8|0;kecil.height=H/8|0;const gk=kecil.getContext('2d');
await document.fonts.load('800 60px Cap');
const cam=new T.PerspectiveCamera(38,W/H,.05,200),rad=Math.PI/180,mulus=x=>x*x*(3-2*x),lerp=T.MathUtils.lerp;
let S=null,si=-1;const cLatar=new Map();
function latar(o){const k=JSON.stringify(o);if(!cLatar.has(k)){if(!LATAR[o.jenis])throw Error('latar tidak dikenal: '+o.jenis);cLatar.set(k,LATAR[o.jenis](o))}return cLatar.get(k)}
const lsh=typeof ep.latar==='string'?{jenis:ep.latar}:ep.latar;
function bangun(i){const s=ep.shot[i],nw=[s.waktu||ep.waktu||'siang'].flat(),w=WAKTU[nw[0]],w2=nw[1]?WAKTU[nw[1]]:null;if(!w||nw[1]&&!w2)throw Error(`shot ${i+1}: waktu tidak dikenal ${s.waktu}`);
 const sc=new T.Scene();sc.fog=new T.Fog(w[1],...w[2]);sc.background=new T.Color(w[1]);
 const lg=new T.Mesh(new T.SphereGeometry(110,24,16),new T.ShaderMaterial({side:T.BackSide,fog:false,depthWrite:false,uniforms:{a:{value:new T.Color(w[0])},b:{value:new T.Color(w[1])}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(0.02,.55,h)),1.);\n#include <colorspace_fragment>\n}'}));sc.add(lg);
 const L0=typeof s.latar==='string'?{jenis:s.latar}:s.latar||lsh,L=latar({...L0,lampu:!!w[9]}),L2=w2?latar({...L0,lampu:!!w2[9]}):null;sc.add(L);L.visible=true;if(L2&&L2!==L)sc.add(L2);
 const bt=new Float32Array(420*3),rb=acak(77);for(let k=0;k<420;k++){const a=rb()*6.283,e=.08+rb()*1.3;bt.set([Math.cos(a)*Math.cos(e)*95,Math.sin(e)*95,Math.sin(a)*Math.cos(e)*95],k*3)}const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(bt,3));const bintang=new T.Points(bg,new T.PointsMaterial({color:'#dfe9ff',size:2,sizeAttenuation:false,transparent:true,opacity:w[9]?.85:0,fog:false,depthWrite:false}));sc.add(bintang);
 const cakram=(c,r)=>{const m=new T.Mesh(new T.CircleGeometry(r,40),new T.MeshBasicMaterial({color:c,fog:false,transparent:true,toneMapped:false}));sc.add(m);return m},mt=w2?cakram('#ffdf8a',5):null,bl=w2?cakram('#eef3ff',3.8):null;
 const dalam=L0.jenis==='rumah',sun=new T.DirectionalLight(w[3],w[4]*(dalam?(w[9]?.6:.8):1));sun.position.set(...w[5]).multiplyScalar(1.6);if(dalam)sun.position.set(2.5,6,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const c=sun.shadow.camera;c.left=c.bottom=-13;c.right=c.top=13;c.far=60;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;const isi=new T.DirectionalLight(w[9]?'#c9d6ff':'#fff1e0',w[9]?1.15:.75);const hemi=new T.HemisphereLight(w[6],w[7],w[8]*1.55);sc.add(sun,hemi,isi,isi.target); // lampu isi menempel di kamera supaya wajah selalu terbaca
 if(dalam){const p=new T.PointLight('#ffb765',w[9]?16:5,11,1.6);p.position.set(0,2.35,-.4);sc.add(p)}
 let teras=null;if((w[9]||w2?.[9])&&!dalam){const p=teras=new T.PointLight('#ffb765',9,9,1.6);p.position.set(0,2.2,-1.6);sc.add(p)}
 (s.cahaya||[]).forEach(l=>{const p=new T.PointLight(l.warna||'#ffb765',l.kuat||8,l.jauh||8,1.6);p.position.set(...l.pos);sc.add(p)});
 const ak={},bn={};(s.aktor||[]).forEach((a,k)=>{const d=ep.tokoh[a.id];if(!d)throw Error(`shot ${i+1}: tokoh ${a.id} belum didefinisikan`);if(a.wajah&&!WAJAH[a.wajah])throw Error(`shot ${i+1}: wajah tidak dikenal ${a.wajah}`);const o=buatTokoh(d,benda);sc.add(o);ak[a.id+(ak[a.id]?k:'')]={o,a,k}});
 (s.benda||[]).forEach((b,k)=>{const o=benda(b);sc.add(o);bn[b.id||b.jenis+(bn[b.jenis]?k:'')]={o,b}});
 let hj=null;if(s.partikel){const n=s.partikel==='hujan'?700:90,r=acak(i+4),q=new Float32Array(n*3);for(let k=0;k<n;k++)q.set([(r()-.5)*18,r()*9,(r()-.5)*18],k*3);const ge=new T.BufferGeometry();if(s.partikel==='hujan'){const l=new Float32Array(n*6);ge.setAttribute('position',new T.BufferAttribute(l,3));hj=new T.LineSegments(ge,new T.LineBasicMaterial({color:'#cfe3ee',transparent:true,opacity:.5}))}else{ge.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));hj=new T.Points(ge,new T.PointsMaterial({color:{kunang:'#ffe27a',daun:'#a6c25a',debu:'#fff2cf',salju:'#ffffff'}[s.partikel]||'#fff',size:s.partikel==='daun'?.075:.06,transparent:true,opacity:.9}))}hj.frustumCulled=false;hj.userData={q,n,j:s.partikel};sc.add(hj)}
 return{s,sc,ak,bn,L,L2,hj,isi,ganti:w2&&{w,w2,lg,sun,hemi,teras,bintang,mt,bl,dalam}}}
// Peralihan waktu dalam satu shot: langit, kabut, matahari, lampu, dan bintang bergerak bersama.
const wA=new T.Color(),wB=new T.Color(),campur=(c,a,b,u)=>c.copy(wA.set(a)).lerp(wB.set(b),u);
function gantiWaktu(p){const G=S.ganti,{w,w2,sun,dalam}=G,u=mulus(Math.min(1,Math.max(0,(p-.08)/.84))),n=lerp(w[9]?1:0,w2[9]?1:0,u);
 campur(G.lg.material.uniforms.a.value,w[0],w2[0],u);campur(G.lg.material.uniforms.b.value,w[1],w2[1],u);campur(S.sc.fog.color,w[1],w2[1],u);S.sc.fog.near=lerp(w[2][0],w2[2][0],u);S.sc.fog.far=lerp(w[2][1],w2[2][1],u);
 const senja=Math.sin(u*Math.PI)*(w[9]||w2[9]?1:0);G.lg.material.uniforms.b.value.lerp(wA.set('#ff9a5a'),senja*.6);
 campur(sun.color,w[3],w2[3],u).lerp(wA.set('#ff9d55'),senja*.6);sun.intensity=lerp(w[4],w2[4],u)*(dalam?.8:1);if(!dalam)sun.position.set(lerp(w[5][0],w2[5][0],u),lerp(w[5][1],w2[5][1],u),lerp(w[5][2],w2[5][2],u)).multiplyScalar(1.6);
 campur(G.hemi.color,w[6],w2[6],u);campur(G.hemi.groundColor,w[7],w2[7],u);G.hemi.intensity=lerp(w[8],w2[8],u)*1.55;S.isi.intensity=lerp(.75,1.15,n);if(G.teras)G.teras.intensity=9*n;G.bintang.material.opacity=.85*n*n;
 if(S.L2!==S.L){S.L.visible=u<.5;S.L2.visible=u>=.5;S.L2.userData.hidup?.(p)}
 const mal=!!w2[9],busur=(m,q)=>{m.position.set(-24+48*q,-8+Math.sin(q*Math.PI)*46,-78);m.lookAt(cam.position)};
 if(!!w[9]===!!w2[9]){G.mt.visible=!w[9];G.bl.visible=!!w[9];busur(w[9]?G.bl:G.mt,.25+.5*u)}else{busur(G.mt,mal?.5+.5*Math.min(1,u*1.5):.5*Math.max(0,u*1.5-.5));busur(G.bl,mal?.5*Math.max(0,u*1.5-.5):.5+.5*Math.min(1,u*1.5))}}
const v3=a=>new T.Vector3(...a);
function gerakObjek(p,t,shot){for(const k in S.ak){const{o,a,k:n}=S.ak[k],q=a.pos||[0,0],e=a.ke,u=e?Math.min(1,p*(a.cepat||1)):0;const y=(q[2]||0)+(e?((e[2]??q[2]??0)-(q[2]||0))*u:0);o.position.set(e?lerp(q[0],e[0],u):q[0],y,e?lerp(q[1],e[1],u):q[1]);
   o.rotation.y=(a.hadap!=null?a.hadap*rad:e?Math.atan2(e[0]-q[0],e[1]-q[1]):0);
   const kata=shot.kata.find(x=>t>=x.a&&t<x.b);const buka=a.bicara&&kata?(Math.floor(t*9)%3):0;o.userData.atur(e&&u>=1&&!a.pose?{...a,pose:'diam'}:a,p,t,buka,n*1.7+1)}
 for(const k in S.bn){const{o,b}=S.bn[k],q=b.pos||[0,0,0],e=b.ke||q,u=mulus(p);o.position.set(lerp(q[0],e[0],u),lerp(q[1],e[1],u),lerp(q[2],e[2],u));const r=b.putar||[0,0,0];o.rotation.set(r[0]*rad,(r[1]+(b.pusing||0)*p)*rad,r[2]*rad+(b.goyang?Math.sin(t*3)*.12*b.goyang:0));
   let s=b.skala??1;if(Array.isArray(s)){const x=Math.min(1,p*1.7),f=x>=1?1:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2);s=lerp(s[0],s[1],b.halus?mulus(p):f)}o.scale.setScalar(Math.max(.001,s));o.userData.hidup?.(t)}
 S.L.userData.hidup?.(t);
 if(S.hj){const{q,n,j}=S.hj.userData,a=S.hj.geometry.attributes.position;for(let i=0;i<n;i++){let x=q[i*3],y=q[i*3+1],z=q[i*3+2];if(j==='hujan'){y=((y-t*11)%9+9)%9;a.setXYZ(i*2,x,y,z);a.setXYZ(i*2+1,x+.02,y+.35,z)}else{const v={daun:.9,salju:.7,debu:-.1,kunang:0}[j]||0;y=((y-t*v)%6+6)%6;a.setXYZ(i,x+Math.sin(t+i)*.5,j==='kunang'?.4+y*.35+Math.sin(t*1.3+i)*.2:y,z+Math.cos(t*.8+i)*.4)}}a.needsUpdate=true}
 S.sc.updateMatrixWorld(true)}
const JARAK={wajah:[2.15,0],dekat:[3,-.12],sedang:[4.6,-.42],penuh:[6.4,-.7],lebar:[10,-.4],jauh:[17,.6],detail:[1.5,0]};
function titik(tg){if(Array.isArray(tg))return[v3(tg),0,1];if(S.ak[tg])return[S.ak[tg].o.userData.tinggiKepala(),S.ak[tg].o.rotation.y,S.ak[tg].o.userData.besar];if(S.bn[tg]){const b=new T.Box3().setFromObject(S.bn[tg].o);return[b.getCenter(new T.Vector3()),0,1]}throw Error(`shot ${si+1}: target kamera "${tg}" tidak ada`)}
function kamera(p,t){const k=S.s.kamera||{},u=mulus(p);let q,a;cam.fov=k.fov||38;
 if(k.dari){q=v3(k.dari);a=k.ke?v3(k.ke):titik(k.target)[0];if(k.dari2)q.lerp(v3(k.dari2),u);if(k.ke2)a.lerp(v3(k.ke2),u)}
 else{let tg=k.target??S.s.aktor?.[0]?.id??[0,1,0];const banyak=Array.isArray(tg)&&typeof tg[0]==='string';let P,ry,b;if(banyak){const x=tg.map(titik);P=x.reduce((s,i)=>s.add(i[0]),new T.Vector3()).divideScalar(x.length);ry=0;b=1}else[P,ry,b]=titik(tg);
  const[d0,dy]=JARAK[k.jenis||'sedang']||JARAK.sedang;let d=(k.jarak||d0)*b;if(banyak&&!k.jarak){let m=0;for(const n of tg){const v=titik(n)[0].clone().sub(P);m=Math.max(m,Math.hypot(v.x,v.z)+.55)}d=Math.max(d,m/(Math.tan(cam.fov*rad/2)*W/H)*1.12)}
  let az=(k.arah||0)*rad+(k.dunia?0:ry),el=(k.tinggi??6)*rad;const m=k.gerak||'dorong',n=k.kuat||1;
  if(m==='dorong')d*=1+.07*n-.14*n*u;if(m==='mundur')d*=.9+.2*n*u;if(m==='orbit')az+=(-9+18*u)*n*rad;if(m==='naik')el+=(-5+14*u)*n*rad;
  a=P.clone();a.y+=dy*b+(k.geserY||0);const kn=new T.Vector3(Math.cos(az),0,-Math.sin(az));if(m==='geser')a.addScaledVector(kn,(-.35+.7*u)*n*d*.14);a.addScaledVector(kn,k.geserX||0);
  q=a.clone().add(new T.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(d));if(q.y<.12&&S.s.latar!=='dermaga')q.y=.12}
 const gt=(k.getar||0)*.05*(1-p);q.x+=Math.sin(t*47)*gt;q.y+=Math.cos(t*53)*gt;q.x+=.006*Math.sin(t*.9);q.y+=.006*Math.sin(t*1.2);
 cam.position.copy(q);cam.lookAt(a);if(k.miring)cam.rotateZ(k.miring*rad);cam.updateProjectionMatrix();cam.updateMatrixWorld();S.isi.position.copy(q);S.isi.position.y+=.8;S.isi.target.position.copy(a);S.isi.target.updateMatrixWorld();return a}
function indeks(t){const s=wk.shot;let i=s.findIndex(x=>t<x.selesai);return i<0?s.length-1:i}
function siap(t){const i=indeks(t);if(i!==si){if(S){S.sc.remove(S.L);if(S.L2)S.sc.remove(S.L2)}S?.sc.traverse(o=>{if(o.isLight)o.dispose?.()});si=i;S=bangun(i)}const x=wk.shot[i],p=Math.min(1,Math.max(0,(t-x.mulai)/(x.selesai-x.mulai)));gerakObjek(p,t,x);return[x,p]}
window.gambar=(t,mutu=.92)=>{const[x,p]=siap(t);kamera(p,t);if(S.ganti)gantiWaktu(p);R.render(S.sc,cam);
 g.filter=S.s.warna==='kenangan'||S.s.waktu==='kenangan'?'sepia(.35) saturate(.9)':'saturate(1.02) contrast(.97) brightness(1.07)';g.drawImage(R.domElement,0,0,W,H);g.filter='none';
 gk.filter='blur(5px) brightness(.9) contrast(1.5)';gk.drawImage(C,0,0,kecil.width,kecil.height);g.globalCompositeOperation='screen';g.globalAlpha=.16;g.drawImage(kecil,0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 const v=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.66);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(8,6,16,.36)');g.fillStyle=v;g.fillRect(0,0,W,H);
 if(S.s.kilat&&p<.25){g.fillStyle=`rgba(255,255,255,${.85*(1-p*4)})`;g.fillRect(0,0,W,H)}
 const D=wk.durasi;if(ep.tutupGelap!==false&&t>D-.5){g.fillStyle=`rgba(0,0,0,${Math.min(1,(t-D+.5)/.45)})`;g.fillRect(0,0,W,H)}
 const k=x.kata.find(q=>t>=q.a&&t<q.tahan);if(k&&ep.caption!==false){const e=Math.min(1,(t-k.a)/.09),z=.82+.18*e;let f=W*.092;g.font=`800 ${f}px Cap`;const lebar=g.measureText(k.tampil).width;if(lebar>W*.84)f*=W*.84/lebar;g.save();g.translate(W/2,H*(ep.captionY||.7));g.scale(z,z);g.font=`800 ${f}px Cap`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=f*.3;g.strokeStyle='#0b0b0f';g.strokeText(k.tampil,0,0);g.fillStyle=(S.s.sorot||[]).includes(k.tampil.toLowerCase())?(ep.warnaSorot||'#ffd84a'):'#fff';g.fillText(k.tampil,0,0);g.restore()}
 return C.toDataURL('image/jpeg',mutu)};
// Pemeriksaan tiap shot: subjek harus terlihat, tidak terhalang, dan kamera tidak menembus benda.
window.periksa=()=>{const out=[];wk.shot.forEach((x,i)=>{for(const p of [.1,.9]){const t=x.mulai+(x.selesai-x.mulai)*p;siap(t);kamera(p,t);const k=S.s.kamera||{};let tg=k.target??(k.dari?k.fokus:S.s.aktor?.[0]?.id);if(k.dari&&!k.fokus&&!k.target){const ad=[...Object.keys(S.ak),...Object.keys(S.bn)];if(ad.length&&!ad.some(n=>{const v=titik(n)[0].clone().project(cam);return Math.abs(v.x)<.9&&Math.abs(v.y)<.9&&v.z<1}))out.push(`shot ${i+1} p=${p}: tidak ada tokoh atau benda di layar`)}const nm=(Array.isArray(tg)&&typeof tg[0]==='string'?tg:[tg]).filter(n=>S.ak[n]||S.bn[n]);
  const semua=[];S.sc.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.geometry.type!=='SphereGeometry'||o.isMesh&&o.geometry.parameters?.radius<50)if(!o.material.transparent)semua.push(o)});
  for(const n of nm){const ob=(S.ak[n]||S.bn[n]).o,[P]=titik(n),nd=P.clone().project(cam);if(Math.abs(nd.x)>.92||Math.abs(nd.y)>.92||nd.z>1)out.push(`shot ${i+1} p=${p}: "${n}" keluar layar`);const ar=P.clone().sub(cam.position),d=ar.length(),rc=new T.Raycaster(cam.position,ar.normalize(),.02,d);const kena=rc.intersectObjects(semua,false).find(h=>{let q=h.object;while(q){if(q===ob)return false;q=q.parent}return h.distance<d-.15});if(kena)out.push(`shot ${i+1} p=${p}: "${n}" terhalang objek berjarak ${kena.distance.toFixed(1)} dari kamera`);if(S.ak[n]&&nd.y>-.55&&nd.y<-.25&&Math.abs(nd.x)<.45)out.push(`shot ${i+1} p=${p}: wajah "${n}" tertutup caption`)}}});return[...new Set(out)]};
window.siap=true;
