/* Open-air theatre behind CSED, west of Venture Lab (new in 2026).
   Metres, x east, y north, z up.
   Sources
     Place and size: 2026 satellite view (horseshoe of fresh earth, inner radius 28.7 m, open to the south) and the OpenStreetMap ring path, radius 48 m.
     Finished state: drone clip of about October 2026 (youtube.com/watch?v=p1uBrK8L1sM, 26-28.5 s): red ring walk, pale band with planted openings about every 6 m,
       lawn, pale half-round seat, inner lawn with small white lamps, pale stage with white-edged steps on its slanted sides, small trees along the walk, a few pale benches outside.
     Finished ring: vlog of 17 November 2026 (youtube.com/watch?v=ivIk1yfwM2o, 11 to 14.5 s), filmed from the lawn at (479,168); that position was worked out from the corners of CSED, the lecture theatres and the library.
       Red lantern piers about 4.2 m apart on a ring of 44.3 m, a dark steel beam on top with splice plates, cross bars on it from about 14 degrees onwards, the red walk just inside the piers,
       then a dark stone wall that rises out of the ground to about 1.1 m with a thin railing and a raised lawn behind it; tall grasses, shrubs and yellow hedges. It replaces the earlier outer walk and planters.
   Estimated: the half of the ring that the clip does not show (mirrored), length of the cross bars, height of the raised lawn, lamp shape. */
(()=>{
const c=[423.5,150.4],PI=Math.PI,pol=(r,t)=>[c[0]+Math.cos(t*PI/180)*r,c[1]+Math.sin(t*PI/180)*r];
/* part of a ring between two radii and two angles */
const ann=(r0,r1,t0,t1,s=3)=>{const n=Math.max(1,Math.ceil((t1-t0)/s)),o=[],i=[];for(let k=0;k<=n;k++){const t=t0+(t1-t0)*k/n;o.push(pol(r1,t));i.unshift(pol(r0,t))}return[...o,...i]};
const Y0=152.4,Y1=161.7,stage=k=>[[407+k*.42,Y0],[441-k*.42,Y0],[435-k*.42,Y1],[413+k*.42,Y1]];/* k-th step in from the slanted sides */
const R={seat:[28.6,30.9],walk:[40.2,43.6],wall:[39.5,39.9],pier:44.3},rise=t=>{const k=Math.max(0,Math.min(1,(Math.min(t,180-t)-4.5)/11));return k*k*(3-2*k)},bank=(r,t)=>rise(t)*(.42+.68*Math.max(0,Math.min(1,(r-30.9)/8.6))),half=(r)=>{const o=[];for(let t=0;t<=180;t+=3)o.push(pol(r,t));return o},PITS=[];for(let i=0;i<=32;i++)PITS.push(3.4+i*173.2/32);
const edge=r=>Math.asin(Math.min(1,(151.4-c[1])/r))*180/PI;/* angle at which a circle meets the walk */
window.ARENA_PLAN={rise,bank,c,pol,ann,stage,R,Y0,Y1,PITS,edge,half,BENCH:[[96,52.2],[109,52.2],[122,52.4],[135,52.6],[148,52.6]],LAMPS:[14,36,58,122,144,166].map(t=>pol(25.4,t)).concat([pol(20,75),pol(20,105)]),
 keep:[stage(-1),ann(28,31,1,179)],pave:[ann(R.walk[0]-.3,R.walk[1]+.3,-1.5,181.5),[[400,150],[447,150],[447,152.5],[400,152.5]]],
 clear:[ann(0.01,51.2,-3,183),[[404,150],[444,150],[438,164],[410,164]],...[96,109,122,135,148].map(t=>ann(50,54,t-3,t+3))],
 trees:[...[389,394.4,399.6,403.4,444.4,448,453.6,458.4].map((x,i)=>[x,153.2+(i%2)*.5,.17+(i%3)*.025,i%4===1?1:0]),...PITS.filter((t,i)=>i%4===1).map((t,i)=>[...pol(47.4,t),.15+(i%3)*.02,0]),[362,178,.62,0],[371,192,.56,2],[482,186,.6,0],[474,197,.52,0],[396,206,.6,0],[448,207,.58,2]],shrubs:[],
 patch(C){const n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),r=C.roads.find(r=>r.k==='footway'&&r.p.some(p=>n(p,[428.7,198.9])<1.5)&&r.p.some(p=>n(p,[383.5,178.3])<1.5));
  if(r){const a=r.p[0],z=r.p.at(-1),m=[];for(let t=177;t>=3;t-=6)m.push(pol(41.9,t));if(a[0]>z[0])m.reverse();r.p=[a,...m,z];Object.assign(r,{own:1,nl:1,w:3.2})}else console.warn('ring path not found');
  const s=C.areas.find(q=>q.k==='park'&&q.p.some(p=>n(p,[468.6,152.4])<1.5)&&q.p.some(p=>n(p,[378.3,151])<3));if(s)Object.assign(s,{own:1,n:'Open-air theatre behind CSED',np:1});else console.warn('half-moon lawn not found');return this}};
})();

window.ARENA=ctx=>{const P=window.ARENA_PLAN,{THREE,LC,T,flat,triPoly,tex,canvas,world}=ctx,U=LC.hk,{B,MT,frame,RC,mkT,pl}=U,{pol,ann,stage,R,Y0,Y1}=P,PI=Math.PI,F0=frame(0,0,0),W0=mkT([0,0],0),b=new B();
const root=new THREE.Group();root.name='open-air theatre behind CSED';world.add(root);let seed=77;const hs=()=>(seed=seed*16807%2147483647)/2147483647,S=o=>new THREE.MeshStandardMaterial({roughness:.88,...o});
const pic=(w,h,f)=>{const[c,g]=canvas(w,h);f(g,w,h);const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t},grit=(g,w,h,k,a)=>{for(let i=0;i<k;i++){g.globalAlpha=a*hs();g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*w,hs()*h,1+hs()*2,1+hs()*2)}g.globalAlpha=1};
const slabs=(base,j,nx,ny,d,gap=2)=>pic(512,512,g=>{g.fillStyle=j;g.fillRect(0,0,512,512);const w=512/nx,h=512/ny;for(let r=0;r<ny;r++)for(let i=-1;i<nx;i++){const k=(hs()-.5)*d,x=(i+(r&1)*.5)*w;g.fillStyle=`rgb(${base.map(v=>v+k|0)})`;g.fillRect(x+gap,r*h+gap,w-2*gap,h-2*gap);if(i<0&&r&1)g.fillRect(x+512+gap,r*h+gap,w-2*gap,h-2*gap)}grit(g,512,512,9000,.12)});
const add=(k,m,s=1)=>{m.name='ar '+k;MT[k]=[m,s]};add('apale',S({map:slabs([206,204,197],'#a7a59d',3,6,12)}),2.4);add('anose',S({color:0xeeece4}));add('ared',S({map:slabs([160,84,66],'#7b4335',4,14,18)}),1.2);add('akerb',S({color:0xc9c5b9}));add('asoil',S({map:T.dirt,color:0x8a6f56}),3);
const glow=new THREE.MeshStandardMaterial({color:0xf6f4ee,emissive:0xffe6bd,emissiveIntensity:.04,roughness:.4});add('aglow',glow);{const d=LC.day;LC.day=(a,n)=>{d(a,n);glow.emissiveIntensity=.04+2.6*n}}
const fm=(name,map,color=0xffffff)=>Object.assign(S({map,color,roughness:.95}),{name});
/* ---------- ground: lawns, red ring walk, pale band ---------- */
const lawn=[pol(40.2,P.edge(40.2)),...P.half(40.2).filter(p=>p[1]>151.6),pol(40.2,180-P.edge(40.2))];flat(triPoly(lawn),fm('theatre lawn',T.lawn||T.grass,0xe6f4c8),-80.46,6);
flat(triPoly(ann(R.walk[0],R.walk[1],-1.2,181.2)),fm('theatre ring walk',slabs([176,112,96],'#8f6a5e',4,8,24)),-80.36,2.4);
/* raised lawn between wall and seat */
{const g={p:[],n:[],u:[]},v=(r,t)=>{const p=pol(r,t),d=.02,x=(P.bank(r+d,t)-P.bank(r-d,t))/(2*d),a=t*PI/180,l=Math.hypot(1,x);return[[p[0],P.bank(r,t)+.015,-p[1]],[-Math.cos(a)*x/l,1/l,Math.sin(a)*x/l],[p[0]/6,p[1]/6]]},T0=4.5,N=57;
 for(let i=0;i<N;i++)for(let j=0;j<5;j++){const a=T0+i*(180-2*T0)/N,e=T0+(i+1)*(180-2*T0)/N,r=30.9+j*8.65/5,q=r+8.65/5,A=v(r,a),D=v(q,a),E=v(q,e),H=v(r,e);for(const k of[A,D,E,A,E,H]){g.p.push(...k[0]);g.n.push(...k[1]);g.u.push(...k[2])}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(g.p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(g.n,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(g.u,2));const m=new THREE.Mesh(G,fm('theatre raised lawn',T.lawn||T.grass,0xe6f4c8));m.receiveShadow=true;root.add(m);
 for(let t=T0;t<180-T0-.1;t+=4.5)b.so(F0,ann(30.9,39.6,t,Math.min(180-T0,t+4.5),4.5),0,0,{yf:(x,y)=>{const X=x-P.c[0],Y=y-P.c[1];return P.bank(Math.hypot(X,Y),Math.atan2(Y,X)*180/PI)},t:9})}
flat(triPoly([[405.6,150.9],[442.4,150.9],[442.4,Y0+.1],[405.6,Y0+.1]]),fm('theatre stage edge',slabs([168,82,64],'#7f4133',6,16,24)),-80.34,1.6);
/* solid ring: top, both faces, ends; one collision piece every few degrees */
const ring=(m,r0,r1,z0,z1,t0,t1,o={})=>{const n=Math.ceil((t1-t0)/(o.s||2)),d=(t1-t0)/n,p=(r,t,z)=>[...pol(r,t),z];for(let i=0;i<n;i++){const a=t0+i*d,e=a+d;b.q(m,p(r0,a,z1),p(r1,a,z1),p(r1,e,z1),p(r0,e,z1));b.q(o.face||m,p(r0,e,z0),p(r0,a,z0),p(r0,a,z1),p(r0,e,z1));b.q(o.face||m,p(r1,a,z0),p(r1,e,z0),p(r1,e,z1),p(r1,a,z1));if(!i)b.q(m,p(r0,a,z0),p(r1,a,z0),p(r1,a,z1),p(r0,a,z1));if(i===n-1)b.q(m,p(r1,e,z0),p(r0,e,z0),p(r0,e,z1),p(r1,e,z1))}
 if(o.solid!==0)for(let a=t0;a<t1-.01;a+=6)b.so(F0,ann(r0,r1,a,Math.min(t1,a+6),6),0,z1,{})};
/* thin kerbs beside walk and band */for(const[r,w]of[[R.walk[0],.14],[R.walk[1]-.14,.14]]){const a=P.edge(r)+.3,e=179.7-P.edge(r),n=Math.max(2,Math.round((e-a)/3));for(let i=0;i<n;i++){const p=pol(r+w,a+(e-a)*i/n),q=pol(r+w,a+(e-a)*(i+1)/n);b.kb(frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])),'akerb',0,Math.hypot(q[0]-p[0],q[1]-p[1]),0,w,0,.05)}}
/* ---------- half-round seat with a low step in front ---------- */
{const e=P.edge(29)+1.2,[r0,r1]=R.seat;ring('apale',r0-.55,r0,0,.2,e,180-e);ring('apale',r0,r1,0,.36,e,180-e);ring('anose',r0-.05,r1+.04,.36,.44,e-.05,180-e+.05,{solid:0});for(let a=e;a<179.9-e;a+=6)b.so(F0,ann(r0-.05,r1+.04,a,Math.min(180-e,a+6),6),.3,.44,{});}
/* ---------- dark stone wall with a thin railing; it comes out of the ground at both ends ---------- */
const balls=[],rows=[];add('awall',S({map:slabs([92,90,86],'#5a5853',2,7,26,3)}),2.4);add('asteel',S({color:0x34373a,roughness:.75}));add('arail',S({color:0x4a3228,roughness:.6}));
{const[r0,r1]=R.wall,p=(r,t,z)=>[...pol(r,t),z],H=t=>P.rise(t)*1.16+.02;for(let t=4.6;t<175.3;t+=2){const e=Math.min(175.4,t+2),a=H(t),c=H(e);b.q('awall',p(r1,t,0),p(r1,e,0),p(r1,e,c),p(r1,t,a));b.q('awall',p(r0,e,0),p(r0,t,0),p(r0,t,a),p(r0,e,c));b.q('awall',p(r0,t,a),p(r1,t,a),p(r1,e,c),p(r0,e,c));
  if(a>.3||c>.3){for(const z of[.42,.86]){const s=.02,q=(r,k,h)=>p(r,k,h+z);b.q('arail',q(r1-.16,t,a),q(r1-.16,e,c),q(r1-.16,e,c+s*2),q(r1-.16,t,a+s*2));b.q('arail',q(r1-.2,e,c),q(r1-.2,t,a),q(r1-.2,t,a+s*2),q(r1-.2,e,c+s*2));b.q('arail',q(r1-.2,t,a+s*2),q(r1-.16,t,a+s*2),q(r1-.16,e,c+s*2),q(r1-.2,e,c+s*2))}const o=pol(r1-.18,t);b.cyl(F0,'arail',o[0],o[1],.02,.02,a,a+.9,6);b.so(F0,ann(r0,r1,t,e,2),0,Math.max(a,c)+.88,{})}}}
/* ---------- lantern piers with the steel ring beam and its cross bars ---------- */
{const n=P.PITS.length,zb=2.84;P.PITS.forEach((t,i)=>{const p=pol(R.pier,t);LC.gk.pillar(p[0],p[1],(t+90)*PI/180);if(i===n-1)return;const q=pol(R.pier,P.PITS[i+1]),l=Math.hypot(q[0]-p[0],q[1]-p[1]),E=frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0]));
  b.b(E,'asteel',-.03,l+.03,-.03,.03,zb,zb+.3);for(const z of[zb,zb+.27])b.b(E,'asteel',-.04,l+.04,-.1,.1,z,z+.03);b.b(E,'asteel',l*.34-.03,l*.34+.03,-.12,.12,zb-.02,zb+.34);
  for(let k=0;k<12;k++){const a=t+(P.PITS[i+1]-t)*(k+.5)/12;if(a<13.5||a>166.5)continue;const o=pol(R.pier,a),X=frame(o[0],o[1],a*PI/180);b.b(X,'asteel',-2.2,.55,-.03,.03,zb+.3,zb+.42)}
  const m=(t+P.PITS[i+1])/2;if(i%3===0)rows.push([pol(45.6,m-1.9),pol(45.6,m+1.9),.85,1.1]);else for(let k=0;k<5;k++){const o=pol(45.2+hs()*.7,m-1.7+k*.85);balls.push([o[0],o[1],.3+hs()*.2,.32+hs()*.16])}});LC.kit.flush(root)}
/* ---------- stage ---------- */
for(let k=0;k<4;k++){const Q=stage(k),z=(k+1)*.15;b.f(F0,k<3?'anose':'apale',Q,z);for(let i=0;i<4;i++){const p=Q[i],q=Q[(i+1)%4];b.q(i===0?'ared':'apale',[...p,z-.15],[...q,z-.15],[...q,z],[...p,z])}b.so(F0,Q,0,z,{})}
/* white nosing round the top */{const Q=stage(3),I=[[Q[0][0]+.34,Q[0][1]+.22],[Q[1][0]-.34,Q[1][1]+.22],[Q[2][0]-.2,Q[2][1]-.22],[Q[3][0]+.2,Q[3][1]-.22]];for(let i=0;i<4;i++){const j=(i+1)%4;b.f(F0,'anose',[Q[i],Q[j],I[j],I[i]],.606)}}
/* ---------- lamps, benches, plants by the walk ---------- */
for(const[x,y]of P.LAMPS){b.cyl(F0,'anose',x,y,.09,.08,0,.72,10);b.cyl(F0,'aglow',x,y,.12,.12,.72,.9,12);b.cyl(F0,'anose',x,y,.13,.05,.9,.96,12);b.sb(F0,x-.12,x+.12,y-.12,y+.12,0,.96)}
for(const[t,r]of P.BENCH){const p=pol(r,t),E=frame(p[0],p[1],(t-90)*PI/180);b.b(E,'apale',-1.2,1.2,-.26,.26,0,.36);b.b(E,'anose',-1.26,1.26,-.31,.31,.36,.45);b.sb(E,-1.26,1.26,-.31,.31,0,.45)}
for(const[a,e]of[[385.4,405.4],[442.6,461.6]])for(let x=a;x<e;x+=1.25)if(Math.abs(x-401)>1&&Math.abs(x-461)>1&&Math.abs(x-393.6)>2&&Math.abs(x-453.4)>2)balls.push([x+hs()*.3,152.1+hs()*.35,.2,.3+hs()*.1]);LC.leafy(rows,balls,'theatre shrubs');
/* yellow hedges between the two paths */{const Y=[];for(const[x0,x1]of[[352,374.5],[381,390],[394.5,421.5],[427,450],[454,480],[484,517]])for(let x=x0;x<x1-.5;x+=3)Y.push([[x,145.6],[Math.min(x1,x+3.05),145.6],.5,.7]);LC.leafy(Y,[],'yellow hedges');const m=world.children.at(-1),o=m.material,q=new THREE.MeshLambertMaterial({map:o.map,alphaTest:.34,side:2});q.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.3,.55,.15))*vec3(3.3,2.75,.35),.8);').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};q.name='yellow leaves';m.material=q}
b.done().put(root,W0,{n:'open-air theatre'});
pl('New open-air theatre behind CSED',W0,[424,186.5],[424,156]);pl('Open-air theatre: on the stage',W0,[424,155.6],[424,182],.6);pl('Open-air theatre: pier ring and pergola',W0,[479,168],[455,150]);pl('Open-air theatre: walk under the pergola',W0,pol(41.9,20),pol(41.9,48));pl('Open-air theatre from the CSED path',W0,[447.5,141.4],[424,166]);
};
