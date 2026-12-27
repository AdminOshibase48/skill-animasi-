// Tekstur prosedural dan bantuan bentuk. Semua digambar sendiri, tanpa aset luar.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const acak=(s=1)=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const cache=new Map();
const memo=(k,f)=>{if(!cache.has(k))cache.set(k,f());return cache.get(k)};
export function kanvas(w,h,gambar){const c=document.createElement('canvas');c.width=w;c.height=h;gambar(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
const gelap=(c,f)=>'#'+new T.Color(c).multiplyScalar(f).getHexString();
const pola={
 polos(g,w,h,c){g.fillStyle=c;g.fillRect(0,0,w,h);const r=acak(3);for(let i=0;i<900;i++){g.fillStyle=`rgba(${r()<.5?'0,0,0':'255,255,255'},.035)`;g.fillRect(r()*w,r()*h,3,3)}},
 kayu(g,w,h,c){const r=acak(7);for(let i=0;i<4;i++){g.fillStyle=gelap(c,.8+r()*.3);g.fillRect(0,i*h/4,w,h/4);for(let k=0;k<16;k++){g.strokeStyle=`rgba(0,0,0,${.05+r()*.13})`;g.lineWidth=1+r()*1.5;const y=i*h/4+r()*h/4;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+r()*8-4,w*.6,y+r()*8-4,w,y);g.stroke()}g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,i*h/4,w,2.5)}},
 genteng(g,w,h,c){const r=acak(5);for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=gelap(c,.78+r()*.35);g.fillRect(x*w/8,y*h/8,w/8,h/8);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x*w/8,(y+1)*h/8-4,w/8,4);g.fillRect(x*w/8,y*h/8,2,h/8)}},
 rumput(g,w,h,c){g.fillStyle=c;g.fillRect(0,0,w,h);const r=acak(9);for(let i=0;i<2600;i++){g.fillStyle=gelap(c,.72+r()*.55);g.globalAlpha=.5;g.fillRect(r()*w,r()*h,2,3+r()*6)}g.globalAlpha=1},
 tanah(g,w,h,c){g.fillStyle=c;g.fillRect(0,0,w,h);const r=acak(4);for(let i=0;i<700;i++){g.fillStyle=gelap(c,.75+r()*.45);g.globalAlpha=.45;g.beginPath();g.arc(r()*w,r()*h,1+r()*4,0,7);g.fill()}g.globalAlpha=1},
 garis(g,w,h,c,d){pola.polos(g,w,h,c);g.fillStyle=d;for(let i=0;i<4;i++)g.fillRect(0,(i+.5)*h/4,w,h/9)},
 lurik(g,w,h,c,d){pola.polos(g,w,h,c);g.fillStyle=d;for(let i=0;i<10;i++)g.fillRect(i*w/10,0,i%3?4:9,h)},
 kotak(g,w,h,c,d){pola.polos(g,w,h,c);g.fillStyle=d;g.globalAlpha=.5;for(let i=0;i<4;i++){g.fillRect(i*w/4,0,w/9,h);g.fillRect(0,i*h/4,w,h/9)}g.globalAlpha=1},
 bunga(g,w,h,c,d){pola.polos(g,w,h,c);const r=acak(8);for(let i=0;i<22;i++){const x=(i%5+.5+(i%2)*.2)*w/5,y=(Math.floor(i/5)+.5)*h/5;g.fillStyle=d;for(let k=0;k<5;k++){g.beginPath();g.arc(x+Math.cos(k*1.257)*9,y+Math.sin(k*1.257)*9,6,0,7);g.fill()}g.fillStyle=c;g.beginPath();g.arc(x,y,4,0,7);g.fill()}},
 batik(g,w,h,c,d){pola.polos(g,w,h,c);g.strokeStyle=d;g.lineWidth=5;for(let y=-1;y<5;y++)for(let x=-1;x<5;x++){g.beginPath();g.ellipse(x*w/4+(y%2?w/8:0)+w/8,y*h/4+h/8,w/11,h/20,.8,0,7);g.stroke();g.fillStyle=d;g.beginPath();g.arc(x*w/4+(y%2?w/8:0)+w/8,y*h/4+h/8,4,0,7);g.fill()}},
 anyam(g,w,h,c,d){for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?c:(d||gelap(c,.78));g.fillRect(x*w/8,y*h/8,w/8,h/8);g.fillStyle='rgba(0,0,0,.14)';g.fillRect(x*w/8,y*h/8,w/8,2)}},
};
export const daftarPola=Object.keys(pola);
export function bahan(warna='#999',jenis='polos',o={}){return memo(['b',warna,jenis,JSON.stringify(o)].join('|'),()=>{
 const m={};if(jenis==='datar'){m.color=warna}else{const t=kanvas(256,256,(g,w,h)=>(pola[jenis]||pola.polos)(g,w,h,warna,o.warna2||'#ffffff'));t.repeat.set(...(o.ulang||[1,1]));m.map=t}
 if(o.nyala){m.emissive=new T.Color(warna);m.emissiveIntensity=o.nyala}
 if(o.tembus!=null){m.transparent=true;m.opacity=o.tembus;m.depthWrite=o.tembus>.6}
 if(o.dua)m.side=T.DoubleSide;return new T.MeshLambertMaterial(m)})}
export function jala(geo,mat,p=[0,0,0],r=[0,0,0]){const m=new T.Mesh(geo,mat);m.position.set(...p);m.rotation.set(...r);m.castShadow=!mat.transparent;m.receiveShadow=true;return m}
export const G={
 kotak:(x,y,z)=>memo(`k${x},${y},${z}`,()=>new T.BoxGeometry(x,y,z)),
 bulat:(x,y,z,r=.06)=>memo(`r${x},${y},${z},${r}`,()=>new RoundedBoxGeometry(x,y,z,3,Math.min(r,x/2.01,y/2.01,z/2.01))),
 bola:(r)=>memo(`o${r}`,()=>new T.SphereGeometry(r,20,14)),
 gumpal:(r)=>memo(`g${r}`,()=>new T.IcosahedronGeometry(r,1)),
 tabung:(a,b,h,n=14)=>memo(`t${a},${b},${h},${n}`,()=>new T.CylinderGeometry(a,b,h,n)),
 cincin:(r,t,b=6.2832)=>memo(`c${r},${t},${b}`,()=>new T.TorusGeometry(r,t,8,28,b)),
};
export const grup=(...a)=>{const g=new T.Group();a.flat().forEach(x=>x&&g.add(x));return g};
