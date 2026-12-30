/* Campus props: lamps, benches, posts, bins, signs and vehicles, modelled from the clips of 28 December 2026.
   Meshes come from data/vlog/props/models (GLB, metres, front +Z), packed into props-data.js by data/vlog/props/pack.py.
   Any builder may call PROP(id,x,y,a,{z,s,h,sx,sz,col,tint}) while it runs: x east, y north, a plan angle of the model's own left-to-right axis,
   so that in a frame E the front of the prop looks to -v. h stretches it to that height. PROPS(ctx) at the end adds the props that
   had no stand-in before and draws everything as one batch: a coarser mesh far away, nothing where it would be smaller than a few pixels.
   CREDITS (CC BY 4.0, changed for the campus): see the list in index.html, #credits. */
(()=>{
const L=[];
window.PROP=(id,x,y,a=0,o={})=>{L.push({id,x,y,a,...o})};
window.PROP.at=(E,id,u=0,v=0,a=0,o)=>{const p=E.at(u,v);window.PROP(id,p[0],p[1],E.A+a,o)};
window.PROP.list=L;
/* a run of fence panels of about w metres from p to q */
window.PROP.run=(id,p,q,w,h,o={})=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),a=Math.atan2(q[1]-p[1],q[0]-p[0]),k=Math.max(1,Math.round(l/w));for(let i=0;i<k;i++){const t=(i+.5)/k;window.PROP(id,p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,a,{h,wide:l/k,...o})}};
window.PROPS=ctx=>{const{THREE,LC,C,world,solid,camera,mobile}=ctx,D=window.PROPS_DATA,U=LC.hk,PI=Math.PI,H2=PI/2;
const root=new THREE.Group();root.name='props';world.add(root);
/* ---------- props that had no stand-in: places read from the clips, about 1-2 m ---------- */
{const frame=U.frame,f1=window.SPORTSROAD_PLAN,box=(E,u0,u1,v0,v1,h)=>solid([[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(p=>E.at(...p).slice(0,2)),[],0,h,''),fit=(g,t,x,y,px,w,o='')=>{g.font=`${o} ${px}px Archivo,Arial,sans-serif`;g.fillText(t,x,y,w)};
 const crest=(g,w,h,y)=>{g.fillStyle='#b8322f';g.fillRect(w*.08,y,w*.05,h*.025);g.fillStyle='#4a4d54';g.textAlign='left';fit(g,'THAPAR INSTITUTE',w*.16,y+h*.012,h*.018,w*.5,'600');fit(g,'OF ENGINEERING & TECHNOLOGY',w*.16,y+h*.033,h*.014,w*.6)};
 /* clip 43, 2 s: panel beside the red track, seen on the way south from the plaza */
 {const E=frame(397.9,-97.3,PI+.145);PROP.at(E,'N1');box(E,-.55,.55,-.08,.08,2.4);U.label(root,E,0,-.066,1.2,1.08,2.38,(g,w,h)=>{g.fillStyle='#e6e8ea';g.fillRect(0,0,w,h);g.fillStyle='#c23a34';g.fillRect(0,h*.52,w,h*.48);g.textBaseline='middle';crest(g,w,h,h*.05);g.strokeStyle='#c23a34';g.lineWidth=w*.014;g.beginPath();g.moveTo(w*.8,h*.36);g.lineTo(w*.8,h*.2);g.moveTo(w*.73,h*.235);g.lineTo(w*.8,h*.2);g.lineTo(w*.87,h*.235);g.stroke();
   g.fillStyle='#3a3d44';fit(g,'WAY TO',w*.06,h*.4,h*.036,w*.5);fit(g,'MAIN AUDITORIUM',w*.06,h*.445,h*.043,w*.88,'700');g.fillStyle='#f6dcd8';fit(g,'Seeking Excellence Together',w*.06,h*.6,h*.028,w*.7,'italic');g.fillRect(w*.38,h*.8,w*.2,h*.2);g.fillStyle='#c23a34';g.fillRect(w*.42,h*.83,w*.12,h*.17);g.fillStyle='#f6dcd8';for(let i=0;i<9;i++)g.fillRect(w*(.55+.045*i),h*(.8-.035*(i%4)-.01*i),w*.022,h*.009)})}
 /* clip 43, 26 s: low board between the track and the road */
 {const E=frame(391.5,-93.9,PI+.145);PROP.at(E,'N4');box(E,-.35,.35,-.05,.05,.9);U.label(root,E,0,-.03,.61,.66,.56,(g,w,h)=>{g.fillStyle='#ece9e2';g.fillRect(0,0,w,h);g.fillStyle='#8a1f2c';g.fillRect(0,h*.27,w,h*.73);g.fillStyle='#b8322f';g.fillRect(w*.47,h*.07,w*.06,h*.12);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';fit(g,'ONLY',w/2,h*.47,h*.25,w*.8,'800');fit(g,'BICYCLE',w/2,h*.76,h*.25,w*.86,'800')})}
 /* clip 21, 67 s: cable notice on the grass before the court fence */
 {const p=f1.f1(f1.X(-20),3.4),d=Math.atan2(80-p[1],-40-p[0]),E=frame(p[0]+Math.cos(d)*6+Math.sin(d)*2.2,p[1]+Math.sin(d)*6-Math.cos(d)*2.2,d-H2);PROP.at(E,'N3');box(E,-.1,.1,-.1,.1,1.8);U.label(root,E,0,-.03,1.58,.39,.43,(g,w,h)=>{g.fillStyle='#e6a91c';g.fillRect(0,0,w,h);g.strokeStyle=g.fillStyle='#2a2005';g.lineWidth=w*.015;g.strokeRect(w*.03,h*.03,w*.94,h*.94);g.beginPath();g.moveTo(w/2,h*.07);g.lineTo(w*.63,h*.27);g.lineTo(w*.37,h*.27);g.closePath();g.stroke();g.textAlign='center';g.textBaseline='middle';fit(g,'!',w/2,h*.205,h*.13,w,'800');['11 KV CABLE','SS-3 TO SS-4','ROAD CROSSING','DO NOT DIG'].forEach((t,i)=>fit(g,t,w/2,h*(.38+.16*i),h*.12,w*.88,'700'))})}
 /* clip 21, 39 s: camera pole and cabinet at the corner of the forest road */PROP('U4',26.7,124.6,.1);solid([[26.6,124.5],[26.8,124.5],[26.8,124.7],[26.6,124.7]],[],0,4,'');{const E=frame(28.1,124.9,H2);PROP.at(E,'U1');box(E,-.4,.4,-.25,.25,1.7)}
 /* clip 17, 10 s: fire buckets beside the column between CSED and the lecture theatres */{const q=C.parts[0],a=Math.atan2(q[2][1]-q[1][1],q[2][0]-q[1][0]),p=frame(...q[1],a).at(54.2,-13.75),E=frame(p[0],p[1],a+H2);PROP.at(E,'F3');box(E,-.4,.4,-.18,.18,1.6)}
 /* clip 27, 3 s: bottle cage on the paving by the shops */{const E=frame(-374.3,-60.9,.65);PROP.at(E,'W3');box(E,-.9,.9,-.6,.6,1.8)}
 /* clip 9, 14 s: three-seater on the lawn behind the first lamps of the path to the ramp */{const E=frame(532.4,110,.5);PROP.at(E,'S2');box(E,-.83,.83,-.3,.3,.8)}
 /* clip 17, 55 s: two stone benches in front of the planted court by the round stair (camera solved from stair and memorial, about 2 m) */for(const[x,y]of[[279.3,83.55],[283.7,84.1]]){const E=frame(x,y,.12);PROP.at(E,'S5');box(E,-.9,.9,-.3,.3,.45)}
 /* clip 11, 4 s: white chair by the first glass door of the planted court */{const D0=window.DEANS_PLAN,p=D0.W(10.7,17.95),E=frame(p[0],p[1],D0.A+H2-.25);PROP.at(E,'S3');box(E,-.24,.24,-.26,.26,.8)}
 /* clip 45, 10 s: cart and barrier on the road beside the G Block car park; clip 53, 1 s: cart by the covered walk (bin and bench: adminwalk.js) */
 {const E=frame(343.8,-155.9,PI+.05);PROP.at(E,'M7');box(E,-.5,.5,-1.3,1.3,1.1);const G=frame(347.6,-164.4,.5);PROP.at(G,'P5',0,0,0,{sx:1.45,sz:1.15,h:1});box(G,-.75,.75,-.3,.3,1)}}
const raw=atob(D.bin),buf=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)buf[i]=raw.charCodeAt(i);D.bin=null;
const h2=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
/* ---------- geometry ---------- */
const geo=(e,pal)=>{const g=new THREE.BufferGeometry(),n=e.n,q=new Uint16Array(buf.buffer,e.p,n*3),m=new Int8Array(buf.buffer,e.N,n*3),P=new Float32Array(n*3),N=new Float32Array(n*3);
 for(let i=0;i<n*3;i++){P[i]=e.lo[i%3]+q[i]/65535*e.sz[i%3];N[i]=m[i]/127}g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));
 if(e.u!==undefined)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(buf.buffer.slice(e.u,e.u+n*8)),2));
 if(pal){const k=new Uint8Array(buf.buffer,e.k,n),C=new Float32Array(n*3),M=new Float32Array(n*4);for(let i=0;i<n;i++){const[nm,c,r,me]=pal[k[i]],pt=nm==='paint';C.set(pt?[1,1,1]:c,i*3);M.set([r,me,nm==='light'?1:0,pt?1:0],i*4)}g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setAttribute('aM',new THREE.BufferAttribute(M,4))}
 g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf.buffer,e.i,e.t*3),1));return g};
/* ---------- what is placed ---------- */
const bad=new Set(),I=L.filter(p=>D.props[p.id]||(bad.add(p.id),0));if(bad.size)console.warn('props: no model for',[...bad].join(' '));
const V3=THREE.Vector3,X=new THREE.Matrix4(),Q=new THREE.Quaternion(),Y=new V3(0,1,0);
for(const p of I){const d=D.props[p.id],w=d.bb[1][0]-d.bb[0][0],s=p.s||1,sx=p.sx||(p.wide?p.wide/w:s),sy=p.h?p.h/d.h:p.sy||s;p.S=new V3(sx,sy,p.sz||s);p.P=new V3(p.x,(p.z||0),-p.y);p.r=.5*Math.hypot(w*sx,d.h*sy,(d.bb[1][2]-d.bb[0][2])*p.S.z);p.far=Math.min(mobile?380:700,Math.max(45,p.r*2*(mobile?55:95)))}
/* ---------- batches ---------- */
const mk=(name,mat,key,shadow)=>{const use=I.filter(p=>key(D.props[p.id]).length);if(!use.length)return;const ids=[...new Set(use.map(p=>p.id))],G=new Map();let nv=0,ni=0;for(const id of ids){const g=key(D.props[id],1).map(f=>f());G.set(id,g);for(const q of g){nv+=q.attributes.position.count;ni+=q.index.count}}
 const b=new THREE.BatchedMesh(use.length,nv,ni,mat);b.name=name;b.castShadow=shadow;b.receiveShadow=true;b.sortObjects=!!mat.transparent;const gid=new Map();for(const[id,g]of G){gid.set(id,g.map(q=>b.addGeometry(q)));g.forEach(q=>q.dispose())}
 for(const p of use){const g=gid.get(p.id),n=b.addInstance(g[0]);b.setMatrixAt(n,X.compose(p.P,Q.setFromAxisAngle(Y,p.a),p.S));b.setVisibleAt(n,false);(p.in??=[]).push({b,n,g,k:0})}
 b.computeBoundingSphere();b.computeBoundingBox();root.add(b);return b};
const LITE={M2:'M2l',M3:'M3l',M4:'M4l',M5:'M5l'},GLOW={value:0};
const body=LC.sn(new THREE.MeshStandardMaterial({vertexColors:true,side:2,envMapIntensity:.8}));body.name='prop body';
body.onBeforeCompile=s=>{s.uniforms.glow=GLOW;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aM;varying vec4 vM;').replace('#include <color_vertex>',`vM=aM;vColor=vec4(color,1.);
#ifdef USE_BATCHING_COLOR
 vColor.rgb*=mix(vec3(1.),getBatchingColor(getIndirectIndex(gl_DrawID)).rgb,aM.w);
#endif`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vM;uniform float glow;').replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vM.x,.08,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vM.y;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vM.z*vec3(1.,.82,.56)*(.05+glow);')};body.customProgramCacheKey=()=>'prop body';
{const d=LC.day;LC.day=(a,n)=>{d(a,n);GLOW.value=5*n}}
const B=mk('props',body,(d,go)=>{if(!d.s)return[];if(!go)return[1];const id=Object.keys(D.props).find(k=>D.props[k]===d),l=LITE[id]&&D.props[LITE[id]];const r=[()=>geo(d.s,d.pal)];if(d.l)r.push(()=>geo(d.l,d.pal));else if(l)r.push(()=>geo(l.s,l.pal));return r},true);
/* paint: white, grey and dark cars, dark two-wheelers, mixed bicycles; everything else keeps the colour of its model */
const COL={M5:['#eceae4','#eceae4','#dcdcd8','#b9bdbf','#868c91','#4b5055','#7c1f1b','#22364f','#1d1f22'],M3:['#17181a','#23262b','#5a1613','#1d2c4c','#2e3033'],M4:['#d9d8d2','#6d7276','#1b1c1e','#7a2420','#2b3d66','#a5a9ab'],M2:['#9ecb2a','#d8d8d4','#2d3238','#a3231f','#1f4f8f','#30343a']},c=new THREE.Color();
for(const p of I)for(const q of p.in||[])if(q.b===B){const d=D.props[p.id],pt=d.pal.find(m=>m[0]==='paint'),K=COL[p.id];if(p.col)c.set(p.col);else if(K)c.set(K[h2(p.x*1.7,p.y*3.1)*K.length|0]);else c.setRGB(...(pt?pt[1]:[1,1,1]));B.setColorAt(q.n,c)}
/* clear and tinted glass, then the textured parts: meshes, granite, bottles */
const glass=new THREE.MeshStandardMaterial({color:0x9fb0b5,roughness:.08,metalness:.1,transparent:true,opacity:.32,depthWrite:false});glass.name='prop glass';mk('prop glass',glass,(d,go)=>d.g?[()=>{const g=geo(d.g);return g}]:[],false);
/* limestone greyer than its picture, as in clips 11 and 17 */const TINT={S5:[.9,1.11,1.24]};
const pics={},pic=(src,srgb)=>{const im=new Image(),tx=new THREE.Texture(im);im.onload=()=>{tx.needsUpdate=true};im.src=src;if(srgb)tx.colorSpace=THREE.SRGBColorSpace;tx.flipY=false;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.anisotropy=4;return tx};
/* D.srf: relief picture and roughness that belong to a colour picture (stone and brick seats) */
for(const t in D.tex){const tx=pic(D.tex[t],1),[nm,ro]=D.srf?.[t]||[],rel=nm?{normalMap:pics[nm]??=pic(D.nrm[nm]),normalScale:new THREE.Vector2(1,-1)}:{};
 for(const al of['OPAQUE','MASK','BLEND']){const f=d=>(d.x||[]).filter(e=>e[0]===t&&e[1]===al);if(!Object.values(D.props).some(d=>f(d).length))continue;
  const m=LC.sn(new THREE.MeshStandardMaterial({map:tx,...rel,roughness:ro??.75,side:2,...(al==='OPAQUE'?{}:{transparent:true,depthWrite:al==='MASK',alphaTest:.06})}));m.name='prop '+t+al;
  /* several parts of one prop may share a picture: join them */const bm=mk(m.name,m,(d,go)=>{const e=f(d);return e.length?[()=>e.length===1?geo(e[0][2]):join(e.map(q=>geo(q[2])))]:[]},al==='OPAQUE');/* tint: [r,g,b] factor on the picture */for(const p of I){const k=p.tint||TINT[p.id];if(k)for(const q of p.in||[])if(q.b===bm)bm.setColorAt(q.n,c.setRGB(...k))}}}
function join(G){const g=new THREE.BufferGeometry(),n=G.reduce((s,q)=>s+q.attributes.position.count,0);for(const k of['position','normal','uv']){const z=k==='uv'?2:3,A=new Float32Array(n*z);let o=0;for(const q of G){A.set(q.attributes[k].array,o);o+=q.attributes[k].array.length}g.setAttribute(k,new THREE.BufferAttribute(A,z))}const ix=[];let o=0;for(const q of G){for(const i of q.index.array)ix.push(i+o);o+=q.attributes.position.count}g.setIndex(ix);return g}
/* ---------- choose detail by distance, when the camera has moved ---------- */
const NEAR=mobile?{M5:15,M2:10,M3:10,M4:10}:{M5:28,M2:18,M3:18,M4:18},at=new V3(1e9,0,0);for(const p of I)p.nr=NEAR[p.id]||(D.props[p.id].ld||0)*(mobile?.6:1)*p.S.y;
const pick=()=>{if(at.distanceToSquared(camera.position)<(at.x>1e8?0:2.2))return;at.copy(camera.position);for(const p of I){const d=at.distanceTo(p.P)-p.r*.5,on=d<p.far,k=d>p.nr?1:0;for(const q of p.in||[]){if(q.on!==on){q.on=on;q.b.setVisibleAt(q.n,on)}const g=Math.min(k,q.g.length-1);if(on&&q.k!==g){q.k=g;q.b.setGeometryIdAt(q.n,q.g[g])}}}};
const tick=LC.tick;LC.tick=t=>{tick(t);pick()};pick();LC.outdoor={list:I,root,pick,at}};
})();
