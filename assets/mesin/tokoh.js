// Tokoh balok orisinal: kepala bulat bertelinga, wajah gambar, tangan terpisah, siku dan lutut menekuk.
import * as T from 'three';
import {bahan,jala,G,grup,kanvas} from './bahan.js';
const TINTA='#2a1c18';
export const WAJAH={ // mata, alis (naik di dalam = sedih, turun = marah), mulut
 datar:['titik',0,'garis'],senyum:['titik',0,'senyum'],tawa:['lengkung',0,'tawa'],kaget:['bulat',2,'o'],sedih:['titik',1,'cemberut'],
 nangis:['tutup',1,'cemberut',1],marah:['titik',-1,'cemberut'],takut:['bulat',1,'gelombang'],licik:['setengah',-1,'miring'],tidur:['tutup',0,'garis'],
 bingung:['titik',3,'miring'],teriak:['bulat',1,'besar'],haru:['lengkung',1,'senyum',1],malas:['setengah',0,'garis']};
const cw=new Map();
function wajah(nama,mulutBuka,kedip,tua){const k=[nama,mulutBuka,kedip,tua].join();if(cw.has(k))return cw.get(k);
 let [mata,alis,mulut,air]=WAJAH[nama]||WAJAH.datar;if(kedip&&mata!=='lengkung')mata='tutup';
 const t=kanvas(256,256,g=>{g.lineCap='round';g.strokeStyle=g.fillStyle=TINTA;
  for(const s of [-1,1]){const x=128+s*46,y=112;g.lineWidth=8;g.beginPath();
   if(mata==='titik'){g.ellipse(x,y,11,17,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+3,y-7,4.5,0,7);g.fill();g.fillStyle=TINTA}
   if(mata==='bulat'){g.fillStyle='#fff';g.arc(x,y,21,0,7);g.fill();g.lineWidth=6;g.stroke();g.fillStyle=TINTA;g.beginPath();g.arc(x,y,7,0,7);g.fill()}
   if(mata==='tutup'){g.arc(x,y-6,15,.35,2.8);g.stroke()} if(mata==='lengkung'){g.arc(x,y+8,15,3.5,5.93);g.stroke()}
   if(mata==='setengah'){g.arc(x,y,14,0,3.1416);g.fill();g.moveTo(x-18,y);g.lineTo(x+18,y);g.stroke()}
   g.lineWidth=tua?11:7;g.strokeStyle=tua?'#e8e4dc':TINTA;const a=alis===3?(s>0?2:0):alis,d=a===1?-9:a===-1?9:0,h=a===2?-10:0;g.beginPath();g.moveTo(x-s*17,y-34+d+h);g.lineTo(x+s*17,y-34-d*.6+h);g.stroke();g.strokeStyle=TINTA;
   g.fillStyle='rgba(225,95,75,.28)';g.beginPath();g.ellipse(x+s*24,152,17,10,0,0,7);g.fill();g.fillStyle=TINTA;
   if(air){g.fillStyle='#8fd3f5';g.beginPath();g.ellipse(x+s*5,146,7,14,0,0,7);g.fill();g.fillStyle=TINTA}}
  g.lineWidth=7;const my=178;g.beginPath();
  if(mulutBuka){g.fillStyle='#7c1f1f';g.ellipse(128,my,mulutBuka>1?18:22,mulutBuka>1?17:9,0,0,7);g.fill();g.stroke()}
  else if(mulut==='garis'){g.moveTo(108,my);g.lineTo(148,my);g.stroke()} else if(mulut==='senyum'){g.arc(128,my-16,24,.45,2.7);g.stroke()}
  else if(mulut==='tawa'){g.fillStyle='#7c1f1f';g.arc(128,my-10,28,0,3.1416);g.closePath();g.fill();g.stroke()} else if(mulut==='o'){g.fillStyle='#7c1f1f';g.ellipse(128,my+4,14,19,0,0,7);g.fill();g.stroke()}
  else if(mulut==='besar'){g.fillStyle='#7c1f1f';g.ellipse(128,my+4,29,30,0,0,7);g.fill();g.stroke()} else if(mulut==='cemberut'){g.arc(128,my+18,24,3.6,5.82);g.stroke()}
  else if(mulut==='miring'){g.moveTo(108,my+5);g.quadraticCurveTo(130,my+6,150,my-8);g.stroke()} else {g.moveTo(102,my);for(let i=0;i<4;i++)g.quadraticCurveTo(108+i*13,my+(i%2?9:-9),115+i*13,my);g.stroke()}
 });t.wrapS=t.wrapT=T.ClampToEdgeWrapping;const m=new T.MeshLambertMaterial({map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2});cw.set(k,m);return m}
function rambut(gaya,warna,tutup){const m=bahan(warna,'polos'),g=grup();const topi=(h=.2,y=.3)=>g.add(jala(G.bulat(.62,h,.58,.09),m,[0,y,-.02]));
 if(gaya==='botak')return g;
 if(gaya==='jilbab'){g.add(jala(G.bulat(.66,.34,.6,.16),m,[0,.27,-.02]),jala(G.bulat(.67,.72,.42,.18),m,[0,.02,-.14]));for(const s of [-1,1])g.add(jala(G.bulat(.12,.6,.42,.058),m,[s*.285,-.02,.07],[0,0,s*.06]));const d=jala(G.bola(.36),m,[0,-.36,.02]);d.scale.set(1.02,.42,.8);g.add(d,jala(G.bulat(.44,.3,.1,.05),m,[0,-.46,.2],[.12,0,0]));return g}
 if(!tutup)topi();g.add(jala(G.bulat(.6,.42,.14,.06),m,[0,.1,-.27]));
 for(const s of [-1,1])g.add(jala(G.bulat(.08,.2,.36,.035),m,[s*.3,.17,-.08]));
 if(!tutup&&gaya==='poni'||gaya==='panjang'||gaya==='kepang')g.add(jala(G.bulat(.56,.13,.09,.04),m,[0,.235,.26]));
 if(!tutup&&gaya==='jambul')[-.17,0,.17].forEach((x,i)=>g.add(jala(G.bulat(.19,.2,.24,.07),m,[x,.4+(i==1?.04:0),.14],[.45,0,-x])));
 if(!tutup&&gaya==='belah')for(const s of [-1,1])g.add(jala(G.bulat(.3,.12,.1,.045),m,[s*.16,.25,.26],[0,0,-s*.35]));
 if(!tutup&&gaya==='ikal')for(let i=0;i<16;i++){const a=i*2.4,r=.12+.02*i;g.add(jala(G.bola(.105),m,[Math.cos(a)*Math.min(r,.29),.38-.01*i,Math.sin(a)*Math.min(r,.27)-.02]))}
 if(gaya==='panjang')g.add(jala(G.bulat(.6,.75,.14,.06),m,[0,-.2,-.27]));
 if(gaya==='kepang')for(const s of [-1,1])for(let i=0;i<4;i++)g.add(jala(G.bola(.085-.008*i),m,[s*.33,-.02-i*.13,.02]));
 if(gaya==='sanggul')g.add(jala(G.bola(.17),m,[0,.22,-.4]));return g}
function topi(j){if(!j)return null;
 if(j==='peci')return jala(G.bulat(.6,.2,.56,.05),bahan('#1c1c22','polos'),[0,.4,-.01]);
 if(j==='caping')return jala(G.tabung(.03,.62,.32,24),bahan('#d3ae66','anyam',{ulang:[6,2]}),[0,.47,0]);
 if(j==='helm')return grup(jala(G.bulat(.7,.4,.68,.19),bahan('#c8402f','polos'),[0,.27,-.03]),jala(G.bulat(.62,.05,.2,.02),bahan('#8f2a20','polos'),[0,.16,.34],[.15,0,0]),...[-1,1].map(s=>jala(G.bulat(.06,.42,.34,.03),bahan('#c8402f','polos'),[s*.335,.06,-.08])))}
export function buatTokoh(d,PROP){
 const kulit=bahan(d.kulit||'#c98f63','polos'),baju=bahan(d.baju?.warna||'#4d7ea8',d.baju?.pola||'polos',{warna2:d.baju?.warna2||'#f2ead9'}),bawah=bahan(d.bawahan?.warna||'#3a4256',d.bawahan?.pola||'polos',{warna2:d.bawahan?.warna2||'#ddd'});
 const akar=new T.Group(),badan=new T.Group();akar.add(badan);
 const L=.5,rok=d.bawahan?.jenis==='sarung'||d.bawahan?.jenis==='rok';
 const pinggul=new T.Group();pinggul.position.y=L+.06;badan.add(pinggul);
 const torso=new T.Group();pinggul.add(torso);
 torso.add(jala(G.bulat(.56,.6,.34,.09),baju,[0,.3,0]),jala(G.bulat(.2,.1,.2,.04),kulit,[0,.62,0]));
 pinggul.add(jala(G.bulat(.54,.16,.33,.05),bawah,[0,.02,0]));
 if(d.syal)torso.add(jala(G.cincin(.17,.065),bahan(d.syal,'polos'),[0,.62,0],[1.57,0,0]));
 const kaki=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.135,0,0);pinggul.add(a);a.add(jala(G.bulat(.24,.3,.28,.06),bawah,[0,-.13,0]));
  const b=new T.Group();b.position.y=-.27;a.add(b);b.add(jala(G.bulat(.21,.25,.24,.05),d.bawahan?.pendek?kulit:bawah,[0,-.1,0]),jala(G.bulat(.23,.09,.34,.04),bahan(d.alas||'#6b4a34','polos'),[0,-.245,.04]));
  return[a,b]});
 const kain=rok?grup(jala(G.bulat(.57,.3,.37,.08),bawah,[0,-.12,0]),jala(G.bulat(.61,.26,.4,.08),bawah,[0,-.31,0])):null;if(kain)pinggul.add(kain);
 const tangan=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.355,.54,0);torso.add(a);a.add(jala(G.bulat(.19,.33,.22,.07),baju,[0,-.12,0]));
  const b=new T.Group();b.position.y=-.27;a.add(b);b.add(jala(G.bulat(.165,.24,.19,.06),d.lenganPendek?kulit:baju,[0,-.08,0]),jala(G.bulat(.17,.15,.19,.065),kulit,[0,-.25,0]));return[a,b]});
 const kepala=new T.Group();kepala.position.y=.95;torso.add(kepala);
 kepala.add(jala(G.bulat(.58,.6,.52,.19),kulit),jala(G.bola(.075),kulit,[-.3,-.03,0]),jala(G.bola(.075),kulit,[.3,-.03,0]),jala(G.bola(.043),kulit,[0,-.045,.275]));
 const bidang=jala(new T.PlaneGeometry(.52,.52),wajah('datar'),[0,-.02,.264]);bidang.castShadow=false;kepala.add(bidang);
 kepala.add(rambut(d.rambut?.gaya||'poni',d.rambut?.warna||'#3a2a22',!!d.topi));const tp=topi(d.topi);if(tp)kepala.add(tp);
 if(d.kumis)for(const s of [-1,1])kepala.add(jala(G.bulat(.15,.055,.05,.025),bahan(d.kumis,'polos'),[s*.075,-.115,.275],[0,0,-s*.25]));
 if(d.janggut)kepala.add(jala(G.bulat(.24,.2,.12,.05),bahan(d.janggut,'polos'),[0,-.31,.21]));
 if(d.kacamata)for(const s of [-1,1])kepala.add(jala(G.cincin(.085,.014),bahan('#222','datar'),[s*.095,.01,.285]));
 const besar=d.tinggi||1;akar.scale.setScalar(besar);let pegangan=null;
 akar.userData={
  tinggiKepala:()=>{const v=new T.Vector3();if(akar.userData.stabil){akar.getWorldPosition(v);v.y+=1.51*besar;return v} // kamera tidak ikut terpental
   kepala.getWorldPosition(v);return v},besar,
  atur(a,p,t,bicaraBuka,benih){ // p: 0..1 dalam shot, t: detik global
   const pose=a.pose||(a.ke?'jalan':'diam'),[k1,k2]=kaki,[t1,t2]=tangan,o=x=>x.rotation.set(0,0,0);
   [k1,k2,t1,t2].flat().forEach(o);o(torso);o(kepala);o(badan);badan.position.set(0,0,0);pinggul.position.y=L+.06;
   if(kain){kain.visible=!['duduk','bersila','jongkok','lari','loncat','salto'].includes(pose);kain.rotation.x=pose==='jalan'?.06*Math.sin(t*8):0}
   akar.userData.stabil=/^(loncat|salto|joget)/.test(pose);
   const n=Math.sin(t*2.1+benih),z=(m,v)=>m.rotation.z=v,x=(m,v)=>m.rotation.x=v;torso.scale.y=1+.008*n;
   z(t1[0],-.1);z(t2[0],.1);kepala.rotation.z=.03*Math.sin(t*1.1+benih);
   if(pose==='jalan'||pose==='lari'){const c=pose==='lari'?13:8,A=pose==='lari'?1:.6,s=Math.sin(t*c+benih);x(k1[0],s*A);x(k2[0],-s*A);x(k1[1],Math.max(0,-Math.cos(t*c+benih))*A*1.1);x(k2[1],Math.max(0,Math.cos(t*c+benih))*A*1.1);x(t1[0],-s*A);x(t2[0],s*A);if(pose==='lari'){x(t1[1],-1.3);x(t2[1],-1.3);x(torso,.2)}badan.position.y=Math.abs(Math.cos(t*c+benih))*.06*A}
   else if(pose==='duduk'){pinggul.position.y=.1;x(k1[0],-1.5);x(k2[0],-1.5);x(k1[1],1.45);x(k2[1],1.45);x(t1[0],-.6);x(t2[0],-.6);x(t1[1],-.5);x(t2[1],-.5)}
   else if(pose==='bersila'){pinggul.position.y=.12;k1[0].rotation.set(-1.45,.75,0);k2[0].rotation.set(-1.45,-.75,0);x(k1[1],1.9);x(k2[1],1.9);x(t1[0],-.5);x(t2[0],-.5);x(t1[1],-.4);x(t2[1],-.4)}
   else if(pose==='jongkok'){pinggul.position.y=.26;x(k1[0],-1.9);x(k2[0],-1.9);x(k1[1],2.2);x(k2[1],2.2);x(torso,.3);x(t1[0],-1.1);x(t2[0],-1.1)}
   else if(pose==='tidur'){badan.rotation.x=-1.5708;badan.position.set(0,.2,0)}
   else if(pose==='tunjuk'){x(t2[0],-1.55*T.MathUtils.smoothstep(p,0,.25));x(kepala,-.05)}
   else if(pose==='tunjukAtas'){x(t2[0],-2.35*T.MathUtils.smoothstep(p,0,.25));x(kepala,-.3)}
   else if(pose==='angkat'){x(t1[0],-2.9);x(t2[0],-2.9);z(t1[0],-.15+.12*Math.sin(t*9));z(t2[0],.15+.12*Math.sin(t*9));badan.position.y=Math.abs(Math.sin(t*7))*.07}
   else if(pose==='lambai'){x(t2[0],-.2);z(t2[0],2.6);t2[1].rotation.z=.45*Math.sin(t*9)}
   else if(pose==='takut'){x(t1[0],-1.2);x(t2[0],-1.2);x(t1[1],-1.7);x(t2[1],-1.7);x(torso,-.1);badan.position.x=.012*Math.sin(t*45)}
   else if(pose==='sedih'){x(kepala,.35);x(torso,.1);x(t1[0],-.12);x(t2[0],-.12)}
   else if(pose==='pikir'){x(t2[0],-1);x(t2[1],-1.9);kepala.rotation.z=.12}
   else if(pose==='pegang'){x(t1[0],-.75);x(t2[0],-.75);x(t1[1],-.75);x(t2[1],-.75);t1[0].rotation.z=.12;t2[0].rotation.z=-.12}
   else if(pose==='pinggang'){z(t1[0],-.75);z(t2[0],.75);t1[1].rotation.z=1.3;t2[1].rotation.z=-1.3}
   else if(pose==='loncat'||pose==='salto'){ // jongkok, melayang, mendarat; satu loncatan per 0,8 detik (salto: sekali per shot)
    const u=pose==='salto'?p:(t/.8+benih*.13)%1,turun=u<.2?Math.sin(u/.2*Math.PI/2):u<.28?1-(u-.2)/.08:u>.85?Math.sin((u-.85)/.15*Math.PI)*.8:0,v=T.MathUtils.clamp((u-.24)/.61,0,1),up=4*v*(1-v),q=turun*.75+up*.35;
    pinggul.position.y=L+.06-turun*.13;x(k1[0],-q);x(k2[0],-q);x(k1[1],q*1.9);x(k2[1],q*1.9);x(torso,turun*.3);badan.position.y=up*(a.tinggiLoncat||(pose==='salto'?1.15:.6));
    const l=-.3+turun*1.1-up*2.6;x(t1[0],l);x(t2[0],l);z(t1[0],-.25*up-.1);z(t2[0],.25*up+.1);
    if(pose==='salto'){const e=v*v*(3-2*v)*6.2832,c=.9;badan.rotation.x=-e;badan.position.y+=c-Math.cos(e)*c;badan.position.z=Math.sin(e)*c}}
   else if(pose.startsWith('joget')){const b=t*(a.bpm||120)/60*Math.PI+(a.beda?benih:0),s=Math.sin(b),c=Math.abs(Math.cos(b));
    const tekuk=.22+.3*c;pinggul.position.y=L+.06-.1*c;x(k1[0],-tekuk*.6);x(k2[0],-tekuk*.6);x(k1[1],tekuk*1.2);x(k2[1],tekuk*1.2);
    if(pose==='joget2'){x(t1[0],-2.5+.45*s);x(t2[0],-2.5-.45*s);t1[1].rotation.x=-.5-.4*s;t2[1].rotation.x=-.5+.4*s;z(torso,.16*s);kepala.rotation.z=-.2*s;badan.position.x=.12*s}
    else if(pose==='joget3'){badan.rotation.y=b/2;z(t1[0],-1.35-.25*s);z(t2[0],1.35-.25*s);t1[1].rotation.z=-.35*s;t2[1].rotation.z=-.35*s;badan.position.y=.1*c;x(kepala,-.1)}
    else{x(t1[0],-1.05-.75*s);x(t2[0],-1.05+.75*s);x(t1[1],-1.25);x(t2[1],-1.25);torso.rotation.y=.4*s;z(torso,.1*s);kepala.rotation.z=-.16*s;kepala.rotation.y=-.3*s;badan.position.x=.09*s;if(s>.2)x(k1[0],-tekuk*.6-.55*s);else if(s<-.2)x(k2[0],-tekuk*.6+.55*s)}}
   else {x(t1[0],.04*n);x(t2[0],-.04*n)}
   if(a.tengok)kepala.rotation.y=a.tengok*Math.PI/180*T.MathUtils.smoothstep(p,.1,.4);if(a.tunduk)x(kepala,a.tunduk*Math.PI/180);
   if(a.kaget)badan.position.y+=Math.max(0,Math.sin(Math.min(1,p*4)*Math.PI))*.16;
   bidang.material=wajah(a.wajah2&&p>.5?a.wajah2:a.wajah||'datar',bicaraBuka,(t+benih)%3.3<.12,!!d.tua);
   if(a.pegang&&!pegangan){pegangan=PROP({jenis:a.pegang,...(a.pegangOpsi||{})});t2[1].add(pegangan);pegangan.position.set(0,-.3,.1)}
   if(pegangan)pegangan.rotation.x=-(t2[0].rotation.x+t2[1].rotation.x+torso.rotation.x);
  }};
 return akar}
