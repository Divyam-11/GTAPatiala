/* Furniture, machines and fittings (99 models, December 2026), packed into props-h-data.js by data/vlog/boxy/packh.py.
   Any builder may call PH(id,x,y,a,{z,s,sx,sy,sz,h,col,in}) while it runs: x east, y north, a plan angle of the model's own left-to-right axis, so that
   in a frame E the front of the model looks to -v. col repaints its main colour, in:1 marks furniture inside a building (no sun shadow, drawn nearer only).
   PH.at(E,id,u,v,a,o) places in a frame; PROPSH(ctx) at the end draws all of them with one material: a picture stack with colour, relief and roughness. */
(()=>{
const L=[],D=window.PROPH_DATA;
window.PH=(id,x,y,a=0,o={})=>{L.push({id,x,y,a,...o})};
window.PH.at=(E,id,u=0,v=0,a=0,o)=>{const p=E.at(u,v);window.PH(id,p[0],p[1],(E.A||0)+a,o)};
/* inside a building: E frame, u, v, floor, turn */window.PH.in=(E,id,u,v,z,a,o)=>window.PH.at(E,id,u,v,a,{z,in:1,...o});
window.PH.list=L;window.PH.size=id=>D.props[id].bb;
/* unpack while the campus is being built */
const raw=atob(D.bin),z8=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)z8[i]=raw.charCodeAt(i);D.bin=null;
const unzip=new Response(new Blob([z8]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
const pic=src=>src?new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src}):null;
const pics=Promise.all(D.layers.map(l=>Promise.all([pic(l.c),pic(l.r),pic(l.a)])));
window.PROPSH=ctx=>{const{THREE,LC,world,camera,mobile}=ctx,V3=THREE.Vector3,root=new THREE.Group();root.name='furniture';world.add(root);
const bad=new Set(),I=L.filter(p=>D.props[p.id]||(bad.add(p.id),0));if(bad.size)console.warn('furniture: no model for',[...bad].join(' '));
const GLOW={value:0};{const d=LC.day;LC.day=(a,n)=>{d(a,n);GLOW.value=n}}
const api=LC.furniture={list:I,root,ready:null};
api.ready=unzip.then(buf=>{
/* ---------- geometry ---------- */
const geo=(e,pal,glow)=>{const n=e.n,g=new THREE.BufferGeometry(),q=new Uint16Array(buf,e.p,n*3),w=new Uint16Array(buf,e.u,n*2),m=new Int8Array(buf,e.N,n*3),k=new Uint8Array(buf,e.k,n),a=new Uint8Array(buf,e.a,n),P=new Float32Array(n*3),N=new Int8Array(n*4),U=new Float32Array(n*2),C=new Uint8Array(n*4),M=new Uint8Array(n*4);
 const pl=pal?.map(([nm,c,l,me,mk,em],i)=>{const pt=i===main(pal);return[...(pt?[1,1,1]:em?em.map((x,j)=>Math.max(c[j],Math.min(1,x))):c).map(x=>Math.round(Math.sqrt(x)*255)),l,Math.round(me*255),em?(glow?90:200):0,(pt?1:0)+(mk?2:0)]});
 for(let i=0;i<n;i++){for(let j=0;j<3;j++){P[i*3+j]=e.lo[j]+q[i+n*j]/65535*e.sz[j];N[i*4+j]=m[i+n*j]}for(let j=0;j<2;j++)U[i*2+j]=e.ul[j]+w[i+n*j]/65535*e.us[j];if(pl){const p=pl[k[i]];C.set([p[0],p[1],p[2],a[i]],i*4);M.set([p[3],p[4],p[5],p[6]],i*4)}}
 const A=(s,x,z,o)=>g.setAttribute(s,new THREE.BufferAttribute(x,z,o));A('position',P,3);A('normal',N,4,true);if(pl){A('uv',U,2);A('aC',C,4,true);A('aM',M,4)}
 g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf,e.i,e.t*3),1));return g};
const main=pal=>{const i=pal.findIndex(m=>m[0]==='paint');return i<0?0:i};
/* ---------- picture stack ---------- */
const S=mobile?256:512,nL=D.layers.length,stack=(srgb,fill)=>{const d=new Uint8Array(S*S*4*nL);for(let i=0;i<d.length;i+=4){d[i]=fill[0];d[i+1]=fill[1];d[i+2]=fill[2];d[i+3]=255}const t=new THREE.DataArrayTexture(d,S,S,nL);t.format=THREE.RGBAFormat;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=mobile?1:4;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t};
const tC={value:stack(true,[227,227,227])},tR={value:stack(false,[128,128,150])};
pics.then(Q=>{const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d',{willReadFrequently:true}),get=im=>{g.clearRect(0,0,S,S);g.drawImage(im,0,0,S,S);return g.getImageData(0,0,S,S).data};
 Q.forEach(([a,b,m],l)=>{const o=l*S*S*4;if(a)tC.value.image.data.set(get(a),o);if(b)tR.value.image.data.set(get(b),o);if(m){const x=get(m);for(let i=0;i<S*S;i++)tC.value.image.data[o+i*4+3]=x[i*4]}});tC.value.needsUpdate=tR.value.needsUpdate=true;LC.dirty?.()});
/* ---------- one material ---------- */
const mat=LC.sn(new THREE.MeshStandardMaterial({side:2,envMapIntensity:.85}));mat.name='furniture';
mat.onBeforeCompile=s=>{Object.assign(s.uniforms,{tC,tR,hGlow:GLOW});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aC;attribute vec4 aM;varying vec4 hC;flat varying vec4 hM;varying vec2 hU;').replace('#include <begin_vertex>',`#include <begin_vertex>
 hC=vec4(aC.rgb*aC.rgb,aC.a);hM=aM;hU=uv;
#ifdef USE_BATCHING_COLOR
 if(mod(aM.w,2.)>.5)hC.rgb*=getBatchingColor(getIndirectIndex(gl_DrawID)).rgb;
#endif`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nprecision highp sampler2DArray;uniform sampler2DArray tC,tR;uniform float hGlow;varying vec4 hC;flat varying vec4 hM;varying vec2 hU;')
 .replace('#include <map_fragment>','vec4 hT=texture(tC,vec3(hU,hM.x)),hR=texture(tR,vec3(hU,hM.x));if(hM.w>1.5&&hT.a<.5)discard;diffuseColor.rgb*=hT.rgb*hC.rgb*mix(.45,1.,hC.a);')
 .replace('#include <color_fragment>','').replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(hR.z,.06,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=hM.y/255.;')
 .replace('#include <normal_fragment_maps>',`{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(hU),s1=dFdy(hU);vec3 c1=cross(q1,normal),c0=cross(normal,q0),Tn=c1*s0.x+c0*s1.x,Bn=c1*s0.y+c0*s1.y;float dt=max(dot(Tn,Tn),dot(Bn,Bn)),k=dt==0.?0.:inversesqrt(dt);vec2 b=hR.xy*2.-1.;normal=normalize(Tn*b.x*k-Bn*b.y*k+normal*max(.3,sqrt(max(0.,1.-dot(b,b)))));}`)
 .replace('#include <emissivemap_fragment>','if(hM.z>0.)totalEmissiveRadiance+=hC.rgb*(hM.z>150.?1.15:.04+3.*hGlow);')};mat.customProgramCacheKey=()=>'furniture';
const glass=new THREE.MeshStandardMaterial({color:0xaebfc4,roughness:.07,metalness:.1,transparent:true,opacity:.24,depthWrite:false,side:2});glass.name='furniture glass';
/* ---------- placed things ---------- */
const LAMP=new Set(['X02','H37','H36','X06','X08']),X=new THREE.Matrix4(),R=new THREE.Quaternion(),Y=new V3(0,1,0),c=new THREE.Color(),GL=new Set(['H02']);
for(const p of I){const d=D.props[p.id],[lo,hi]=d.bb,w=hi.map((x,i)=>x-lo[i]),s=p.s||1,k=p.h?p.h/w[1]:s;p.S=new V3(p.sx||(p.h?k:s),p.sy||k,p.sz||(p.h?k:s));p.P=new V3(p.x,p.z||0,-p.y);p.r=.5*Math.hypot(w[0]*p.S.x,w[1]*p.S.y,w[2]*p.S.z);
 p.far=p.in?Math.min(mobile?45:80,Math.max(LAMP.has(p.id)?(mobile?40:75):mobile?22:36,p.r*(mobile?45:80))):Math.min(mobile?300:600,Math.max(45,p.r*(mobile?110:190)));p.nr=(d.ld||0)*(p.in?.8:1)*(mobile?.55:1)*p.S.y}
const mk=(name,use,m,G,shadow)=>{if(!use.length)return;const ids=[...new Set(use.map(p=>p.id))],M=new Map();let nv=0,ni=0;for(const id of ids){const g=G(D.props[id],id);M.set(id,g);for(const q of g){nv+=q.attributes.position.count;ni+=q.index.count}}
 const b=new THREE.BatchedMesh(use.length,nv,ni,m);b.name=name;b.castShadow=shadow;b.receiveShadow=true;b.sortObjects=!!m.transparent;const gid=new Map();for(const[id,g]of M){gid.set(id,g.map(q=>b.addGeometry(q)));g.forEach(q=>q.dispose())}
 for(const p of use){const g=gid.get(p.id),n=b.addInstance(g[0]);b.setMatrixAt(n,X.compose(p.P,R.setFromAxisAngle(Y,p.a),p.S));if(m===mat){const pal=D.props[p.id].pal;p.col!==undefined?c.set(p.col):c.setRGB(...pal[main(pal)][1]);b.setColorAt(n,c)}b.setVisibleAt(n,false);(p.g??=[]).push({b,n,g,k:0,on:false})}
 b.computeBoundingSphere();b.computeBoundingBox();root.add(b);return b};
const body=(d,id)=>[geo(d.s,d.pal,GL.has(id)),...(d.l?[geo(d.l,d.pal,GL.has(id))]:[])];
mk('furniture outside',I.filter(p=>!p.in),mat,body,true);mk('furniture inside',I.filter(p=>p.in),mat,body,false);mk('furniture glass',I.filter(p=>D.props[p.id].g),glass,d=>[geo(d.g)],false);
/* detail by distance; only what lies in the map square around the camera is looked at */
const CS=40,cells=new Map(),key=(a,b)=>a*4096+b;for(const p of I){const k=key(Math.floor(p.x/CS)+2048,Math.floor(p.y/CS)+2048);(cells.get(k)||cells.set(k,{x:(Math.floor(p.x/CS)+.5)*CS,y:(Math.floor(p.y/CS)+.5)*CS,L:[],far:0,on:false}).get(k)).L.push(p)}for(const q of cells.values())q.far=Math.max(...q.L.map(p=>p.far))+CS*.75;
const at=new V3(1e9,0,0);api.pick=()=>{if(at.distanceToSquared(camera.position)<(at.x>1e8?0:1.4))return;at.copy(camera.position);for(const q of cells.values()){const near=Math.hypot(q.x-at.x,q.y+at.z)<q.far;if(!near&&!q.on)continue;q.on=near;for(const p of q.L){const d=near?at.distanceTo(p.P)-p.r*.5:1e9,on=d<p.far,k=d>p.nr?1:0;for(const g of p.g||[]){if(g.on!==on){g.on=on;g.b.setVisibleAt(g.n,on)}const j=Math.min(k,g.g.length-1);if(on&&g.k!==j){g.k=j;g.b.setGeometryIdAt(g.n,g.g[j])}}}}};
const tick=LC.tick;LC.tick=t=>{tick(t);api.pick()};api.pick();LC.dirty?.();return api}).catch(e=>console.error('furniture',e))};
})();
