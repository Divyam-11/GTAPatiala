/* G Block outside: seating garden and paved lanes between it and the library, drive to the porch, palm island, car park, west path and west court (December 2026).
   Metres. S frame: u east along the library road from x 275, v north (0 = middle of the lane in front of the library). G frame of G Block (landmarks.js): u east, v north.
   Sources: the user's clips of 28 December 2026
     40 seating garden, red paver lane, gravel tree strip, red track, grey walk (order from south to north; places along the strip from walking time, about 2 m);
     44 drive from the SBI road to the porch, palm island, car park; 43 (26-35 s) palm hedge along the SBI road and the two boards; 37 south court (38 and 39 are in tanwalk.js).
   Drive: camera of clip 44 (4 s) worked out from porch sign, stair tower and the inner corner of the court, about 2 m. The satellite view shows only tree crowns there.
   Estimated: number and rows of parking bays, depth of the garden zones, positions of single shrubs. The green nets, the earth heap and loose conduits are building work and left out. */
(()=>{
const{mk,RC}=window.HOSTELS_PLAN,q=window.LANES_PLAN.q,O=q(275,0),S=mk(O,.121),G=window.LANDMARKS_PLAN.L.gb.T;
const inp=(x,y,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
/* long lens with round ends */const lens=(u0,u1,v,h,n=9)=>{const o=[];for(let i=0;i<=n;i++){const a=-Math.PI/2+Math.PI*i/n;o.push([u1-h+Math.cos(a)*h,v+Math.sin(a)*h])}for(let i=0;i<=n;i++){const a=Math.PI/2+Math.PI*i/n;o.push([u0+h+Math.cos(a)*h,v+Math.sin(a)*h])}return o};
const wall=u=>-23.95+(u+1)*.0125;/* G Block's north wall, seen from the S frame */
window.GFRONT_PLAN={S,G,wall,U0:.4,U1:75,ISLE:lens(79.5,95,11.9,2.8),TRI:lens(74.2,79.4,-16.4,2.4),LOT:RC(79.6,106.4,-24.6,8.8),LINK:RC(69,80,-12.6,8.6),keep:[],pave:[],clear:[],trees:[],shrubs:[],
 patch(C){const n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),R=C.roads,s=P=>P.map(p=>S.at(...p)),g=P=>P.map(p=>G.at(...p));
  /* drive from the SBI road, joined to it by a shared point */
  const sb=window.LANES_PLAN.SB,J=G.at(112.3,20.4);{const i=sb.p.findIndex((p,i)=>i&&(sb.p[i-1][1]-J[1])*(p[1]-J[1])<=0),a=sb.p[i-1],b=sb.p[i],t=(J[1]-a[1])/(b[1]-a[1]);J[0]=a[0]+(b[0]-a[0])*t;sb.p.splice(i,0,[...J])}
  R.push({k:'service',w:5.6,nl:1,p:[[...J],G.at(106,20.2),G.at(97,19.4),G.at(86,18.4),G.at(77,17.2),G.at(67.4,15)]},{k:'service',w:8,nl:1,p:[G.at(100.4,19.6),G.at(100.2,8.2)]});
  this.pave=[s(RC(-.4,75.4,-24,9.5)),s(RC(-47.2,127.8,3,12)),g(this.LOT),g(this.LINK),g(this.ISLE),g(this.TRI),g(RC(72,107,20.6,23.6)),g(RC(33,52.4,16.2,29.3))];
  this.clear=[s(RC(-1,75.2,-24,9.6)),s(RC(-47.5,128,3,11.8)),g(RC(68,110,-26,24)),g([[108.9,16],[104.9,16],[104.9,-44],[108.9,-44]]),g(RC(32,52,16.2,29.3))];
  const mine=(x,y)=>this.clear.some(P=>inp(x,y,P));for(const k in window)if(/_PLAN$/.test(k)&&window[k]!==this)for(const L of[window[k]?.trees,window[k]?.shrubs])if(Array.isArray(L))for(let i=L.length-1;i>=0;i--)if(Array.isArray(L[i])&&typeof L[i][0]==='number'&&mine(L[i][0],L[i][1]))L.splice(i,1);
  const T=[],t=(F,u,v,s,k=0)=>T.push([...F.at(u,v),s,k]);
  /* straight trees along the library and in the gravel strip *//* those along the library stand in the beds of the raised walkway (terrace.js) */const TE=window.TERRACE_PLAN;TE.ROW.forEach((u,i)=>t(S,u,4.7,.7+(i*5%4)*.045,4));
  /* old mangoes over the drive, drawn by tanwalk.js: [u, v, size] */this.MANGO=[[80.4,24.7,1],[89.4,25.3,1.12],[99.5,27,.95],[96,34,.85],[84.4,11.7,.85],[91.6,12,.8]];for(const[u,v]of this.MANGO)this.pave.push(g(RC(u-.6,u+.6,v-.6,v+.6)));this.PIT=[[27.4,1],[34.6,.95],[42.4,1.02],[51.2,.96]];for(const[u,k]of this.PIT)t(S,u,-4.5,k*.8,4);for(const[u,k]of[[4.2,.95],[11.4,1],[18.8,.92],[63.6,1.02],[65.6,.92],[72,.96]])t(S,u,-4.6,k*.76,4);
  /* old trees of the garden, saplings in the beds and along the wall */
  for(const[u,v,s]of[[6.1,-15.1,.62],[18.6,-15.2,.52],[24.4,-14.35,.6],[29.2,-14.45,.64],[35,-15.3,.6],[56,-15.4,.42]])t(S,u,v,s,4);t(S,51.2,-15.6,.5);
  for(const[u,v]of[[8.6,-15.6],[18.7,-21.4],[29.6,-21.3],[40,-15],[47,-15],[49.6,-21.4],[62.8,-14.9],[66,-21.2]])t(S,u,v,.3,4);for(let u=3,i=0;u<61;u+=5.6,i++)t(S,u+(i%3)*.4,wall(u)+1.1,.32+(i%3)*.04,4);
  /* round the car park: old mangoes on bare earth north of the drive, trunks in the palm island, a belt to the south and west */
  for(const[u,v,s,k]of[[88,33.5,.85,4],[95.5,35,.66,1],[103.4,32,.7,1],[76.6,-16.2,.34,0],[84,-27.5,.95,4],[91,-28.5,.74,0],[98,-27.6,1,4],[104.6,-28.4,.9,4],[78,-28,.9,4],[90.4,-3.9,.3,0],[99.6,-3.9,.3,0],[88,-22.9,.34,0],[96,-22.9,.32,0]])t(G,u,v,s,k);
  t(G,42.6,17.9,.6,4);
  /* the big mango between the road and the red track, straight behind the tall gate (clips 41 and 43) */T.push([...window.AVENUE_PLAN.T.at(13.4,-31.6),1.15,4]);
  this.trees=T;
  /* parked: cars [place, angle], two rows back to back and one along the south edge; motorbikes in the west court */
  const car=(u,v,a)=>window.ROADS_PLAN.cars.push([G.at(u,v),G.A+a]),h=(i,k)=>((Math.sin(i*12.9898+k*78.233)*43758.5453)%1+1)%1;
  this.BAY=[];for(let i=0;i<9;i++){const u=82.4+i*2.6;this.BAY.push(u);if(h(i,1)<.72)car(u,-.7,h(i,4)<.5?0:Math.PI);if(h(i,2)<.72)car(u,-7.1,h(i,5)<.5?0:Math.PI);if(h(i,3)<.6)car(u,-18.7,0)}
  car(77.4,9.9,1.45);car(101.3,6.2,.35);
  for(let i=0;i<9;i++)window.GATES_PLAN.bikes.push([G.at(33.6+(i%2)*.15,17.6+i*1.02),G.A+1.57+(h(i,7)-.5)*.3]);for(let i=0;i<7;i++)window.GATES_PLAN.bikes.push([G.at(36.8,18+i*1.1),G.A+1.57+(h(i,8)-.5)*.35]);for(let i=0;i<3;i++)window.GATES_PLAN.bikes.push([G.at(75.6+i*.95,-14.6),G.A+(h(i,9)-.5)*.3]);
  return this}};
})();

window.GFRONT=ctx=>{const P=window.GFRONT_PLAN,{THREE,LC,solid,flat,triPoly,tex,canvas,world}=ctx,U=LC.hk,{B,MT,frame,RC,mkT,pl,label,words}=U,{FL,leaf,pic,S:mat}=LC.pv,PI=Math.PI,H2=PI/2;
const S=frame(...P.S.O,P.S.A),G=frame(...P.G.O,P.G.A),W0=frame(0,0,0),root=new THREE.Group();root.name='G Block front';world.add(root);const b=new B();let seed=191;const hs=()=>(seed=seed*16807%2147483647)/2147483647;
const add=(k,m,s=1)=>{m.name='gf '+k;MT[k]=[m,s]};
/* ---------- surfaces: those of dlane.js and a few more ---------- */
const R=.124,PV={...FL};
const blotch=(g,n,a,c)=>{for(let k=0;k<n;k++){const x=hs()*1024,y=hs()*1024,r=50+hs()*150;for(const d of[-1024,0,1024]){const q=g.createRadialGradient(x+d,y,0,x+d,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x+d-r,y-r,2*r,2*r)}}};
/* red pavers in stack bond, many worn to pink */PV.redp=[mat({map:pic(1024,1024,g=>{g.fillStyle='#5b2c26';g.fillRect(0,0,1024,1024);const Z=1024/13;for(let j=0;j<13;j++)for(let i=0,w=0,m=0;i<13;i++){if(m--<=0){w=hs();m=hs()<.45?1:0}const k=(hs()-.5)*16,c=w<.2?[186,134,122]:w<.34?[165,104,92]:[139,72,60];g.fillStyle=`rgb(${c.map(v=>v+k|0)})`;g.fillRect(i*Z+1.6,j*Z+1.6,Z-3.2,Z-3.2)}blotch(g,26,.16,'222,180,170');blotch(g,14,.12,'60,24,20')},R)}),2.6];
/* small dark aggregate; golden aggregate without slab joints */const ag=(base,dots,n=26000)=>g=>{g.fillStyle=base;g.fillRect(0,0,1024,1024);for(let i=0;i<n;i++){g.fillStyle=dots[i%dots.length];g.globalAlpha=.5+.5*hs();g.beginPath();g.ellipse(hs()*1024,hs()*1024,1.6+hs()*3.2,1.3+hs()*2.4,hs()*3,0,7);g.fill()}g.globalAlpha=1;blotch(g,10,.08,'255,245,225');blotch(g,12,.1,'60,50,40')};
PV.agg=[mat({map:pic(1024,1024,ag('#66696b',['#8b8f91','#55595c','#a8abab','#474b4f','#777a7b']),R)}),2.6];PV.amber=[mat({map:pic(1024,1024,ag('#a98f69',['#c7ad84','#a5895f','#8a704c','#dcc8a2','#6f5b41']),R)}),2.6];
PV.fore=[FL.pale[0].clone(),FL.pale[1]];PV.fore[0].color.set(0xc4b89f);PV.zig=[MT.gzig[0].clone(),MT.gzig[1]];PV.zig[0].color.set(0xcfc8bc);PV.earth=[mat({map:ctx.T.dirt,color:0xccb8a0}),5];PV.court=[mat({map:pic(1024,1024,g=>{g.fillStyle='#4a4642';g.fillRect(0,0,1024,1024);for(let i=0;i<8;i++)for(let j=0;j<16;j++){const k=(hs()-.5)*26,x=i*128+(j&1)*64;g.fillStyle=`rgb(${[124,113,104].map(v=>v+k|0)})`;for(const d of[0,-1024])g.fillRect(x+d+2,j*64+2,124,60)}blotch(g,22,.16,'176,150,122');blotch(g,14,.14,'50,44,40')},R)}),3.2];
LC.gf={PV};/* also used by nirvana.js */PV.tar=[mat({color:0x4f4a45}),4];PV.pud=[mat({color:0x5c5248,roughness:.06,metalness:.85}),1];PV.clawn=[FL.lawn[0].clone(),6];PV.clawn[0].color.setRGB(1.25,1,.72);PV.worn=[mat({map:pic(1024,1024,g=>{g.fillStyle='#6f6963';g.fillRect(0,0,1024,1024);blotch(g,30,.2,'132,124,114');blotch(g,26,.2,'74,68,62');blotch(g,10,.18,'104,84,66');for(let i=0;i<26000;i++){g.globalAlpha=.3*hs();g.fillStyle=['#5f564c','#b5a998','#776c60','#3f3831'][i%4];g.fillRect(hs()*1024,hs()*1024,1+hs()*3,1+hs()*3)}g.globalAlpha=.4;g.strokeStyle='#4a4239';for(let i=0;i<16;i++){g.lineWidth=1+hs()*2.4;let x=hs()*1024,y=hs()*1024;g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){x+=(hs()-.5)*110;y+=(hs()-.5)*110;g.lineTo(x,y)}g.stroke()}g.globalAlpha=1},0)}),8];PV.earth[0].color.setRGB(.74,.72,.74);const ORD=['earth','pav','court','zig','clawn','worn','tar','pud','redp','agg','amber','ochre','gold','red','blue','pale','fore','dark','brick','cem','white','tact','lawn','soil','pebble'],PA={},put=(k,T)=>{const A=PA[k]??=[];for(let i=0;i<T.length;i+=3){const[a,c,d]=[T[i],T[i+1],T[i+2]];(c[0]-a[0])*(d[1]-a[1])-(c[1]-a[1])*(d[0]-a[0])<0?A.push(a,d,c):A.push(a,c,d)}},py=(k,F,L)=>put(k,triPoly(L.map(p=>F.at(...p)),[])),rc=(k,F,...a)=>py(k,F,RC(...a));
/* ---------- parts ---------- */
const stone=(c,n)=>mat({map:pic(512,512,g=>{g.fillStyle=c;g.fillRect(0,0,512,512);for(let k=0;k<30;k++){const x=hs()*512,y=hs()*512,r=30+hs()*110,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,hs()<.5?'rgba(120,48,34,.16)':'rgba(255,214,190,.16)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}for(let i=0;i<n;i++){g.globalAlpha=.1*hs();g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*512,hs()*512,2,2)}g.globalAlpha=1}),roughness:.78});
add('gfred',stone('#b45c42',5000),1.6);add('gfcap',stone('#a84b39',4000),1.6);add('gfstl',mat({color:0x23272d,roughness:.55,metalness:.3}));add('gfrd',mat({color:0xb01f22,roughness:.45}));add('gfwht',mat({color:0xe9e5da}));add('gfblk',mat({color:0x25262a}));add('gfpeb',mat({map:pic(512,512,g=>{g.fillStyle='#6d6456';g.fillRect(0,0,512,512);for(let i=0;i<1500;i++){const k=130+hs()*90;g.fillStyle=`rgb(${k|0},${k*.95|0},${k*.86|0})`;g.beginPath();g.ellipse(hs()*512,hs()*512,6+hs()*7,5+hs()*5,hs()*3,0,7);g.fill()}})}),1.6);add('gfsand',stone('#b5a588',4000),1.6);add('gfgrn',mat({color:0x6f7d76,roughness:.6}));add('gfyel',mat({color:0xd9a93a}));
/* red sandstone block with a thin cap and a shadow gap at the foot */
const block=(F,u0,u1,v0,v1,h=.48)=>{const t=v1-v0>u1-u0,l=t?v1-v0:u1-u0,w=t?u1-u0:v1-v0;PROP.at(F,'B3',(u0+u1)/2,(v0+v1)/2,t?PI/2:0,{sx:l/3,sz:w/.6,h});b.sb(F,u0,u1,v0,v1,0,h)},cube=(u,v)=>{PROP.at(S,'T1b',u,v);b.sb(S,u-.27,u+.27,v-.24,v+.24,0,.47)};
/* long table: thick slab on a narrow base, stools along it */
const table=(u0,u1,v,w,sides)=>{PROP.at(S,'T1',(u0+u1)/2,v,0,{sx:(u1-u0)/6.4,sz:w/1.4});b.sb(S,u0,u1,v-w/2,v+w/2,0,.87);for(const s of sides)for(let u=u0+.55;u<u1-.2;u+=.98)cube(u,v+s*(w/2+.42))};
const edge=(F,u0,u1,v0,v1,w=.12,h=.05)=>{const st=(A,l)=>b.kb(A,'kcc',0,l,0,w,0,h,{step:1});st(F.sub(u0-w,v0-w,0),u1-u0+2*w);st(F.sub(u0-w,v1,0),u1-u0+2*w);st(F.sub(u0,v0,Math.PI/2),v1-v0);st(F.sub(u1+w,v0,Math.PI/2),v1-v0)};
const BL={g:[],y:[],l:[],s:[]},RW={g:[],y:[],l:[],s:[]},ball=(k,F,u,v,z,r)=>BL[k].push([...F.at(u,v).slice(0,2),z,r]),row=(k,F,u0,v0,u1,v1,h,w)=>RW[k].push([F.at(u0,v0).slice(0,2),F.at(u1,v1).slice(0,2),h,w]);
const bed=(F,u0,u1,v0,v1,k,d=.8,h=.32,free=[])=>{rc('soil',F,u0,u1,v0,v1);edge(F,u0,u1,v0,v1);if(k)for(let u=u0+.45;u<u1-.25;u+=d)for(let v=v0+.4;v<v1-.25;v+=d)if(hs()<.86&&!free.some(q=>Math.hypot(q[0]-u,q[1]-v)<.6))ball(k,F,u+(hs()-.5)*.3,v+(hs()-.5)*.3,h*.75,h*(.85+hs()*.5))};
/* agave and yucca: a rosette of stiff blades */
const yucca=(F,u,v,r=.55)=>{const[x,y]=F.at(u,v);for(let i=0;i<15;i++){const K=frame(x,y,i*2.4+hs()*.4),e=.35+.55*(i%5)/4,l=r*(.8+hs()*.35),c=Math.cos(e*1.5)*l,z=Math.sin(e*1.5)*l;for(const s of[1,-1])b.q('gfagv',...(s>0?[[.03,-.04,.04],[.03,.04,.04],[c*.65,.028,z*.75+.05],[c,0,z+.05]]:[[.03,.04,.04],[.03,-.04,.04],[c,0,z+.05],[c*.65,-.028,z*.75+.05]]).map(q=>[...K.at(q[0],q[1]),q[2]]))}};add('gfagv',mat({color:0x7f9a5e,roughness:.6,side:2}));
const lamp=(F,u,v,h=3.9,id='L1')=>{const[x,y]=F.at(u,v);PROP(id,x,y,F.A+(id==='L2'?PI/2:0),{h});b.sb(F,u-.1,u+.1,v-.1,v+.1,0,h);LC.gk.lamps.push([x,y,F.A])};
/* straight slats over a frame, all as one set of thin boxes */
const slats=(F,u0,u1,v0,v1,z,st=.2)=>{for(let u=u0;u<u1;u+=st)b.b(F,'gfstl',u,u+.05,v0,v1,z,z+.09);b.sb(F,u0,u1,v0,v1,z-.15,z+.1)};
const post=(F,u,v,h,w=.065)=>b.bs(F,'gfstl',u-w,u+w,v-w,v+w,0,h);
/* ================================================== lanes in front of the library (from the garden northwards) ================================================== */
const{U0,U1}=P,W0v=-13.45,W1v=-10.1,T1=-6.72,L0=-3.3,L1=3.35;
rc('pav',S,U0,U1,W0v,W1v);for(const[a,c]of[[W0v,W0v+.3],[W1v-.3,W1v]])rc('brick',S,U0,U1,a,c);for(let u=U0+5;u<U1-2;u+=7.4){rc('dark',S,u,u+.8,W0v+.3,W1v-.3);for(const e of[u-.14,u+.8])rc('brick',S,e,e+.14,W0v+.3,W1v-.3)}
rc('red',S,U0,U1,W1v,T1);for(const v of[W1v,T1-.14])rc('white',S,U0,U1,v,v+.14);for(let u=U0+1.2;u<U1-1.5;u+=3.1)rc('white',S,u,u+1.15,(W1v+T1)/2-.06,(W1v+T1)/2+.06);
/* bicycle signs */{const m=mat({map:pic(256,128,g=>{g.clearRect(0,0,256,128);g.strokeStyle='#efe6df';g.lineWidth=9;g.lineCap='round';for(const x of[62,194]){g.beginPath();g.arc(x,72,34,0,7);g.stroke()}g.beginPath();for(const[i,[x,y]]of[[62,72],[108,58],[194,72],[150,36],[108,58],[96,24]].entries())i?g.lineTo(x,y):g.moveTo(x,y);g.moveTo(80,24);g.lineTo(112,24);g.moveTo(150,36);g.lineTo(162,22);g.stroke()}),transparent:true,depthWrite:false});m.name='gf bicycle sign';
 for(const u of[14.6,45.6,68]){const g=new THREE.PlaneGeometry(1.9,.95);g.rotateX(-H2);g.rotateY(P.S.A);const p=S.at(u,-9.2),o=new THREE.Mesh(g,m);o.position.set(p[0],.012,-p[1]);o.name='bicycle sign';root.add(o)}}
/* gravel strip with trees, lamps, hydrants; planted at both ends */
rc('ochre',S,U0,U1,T1,L0);rc('cem',S,U0,U1,L0-.12,L0);
for(const[a,c]of[[1,22.4],[60.8,74.4]]){rc('soil',S,a,c,T1+.12,L0-.14);b.kb(S.sub(a,T1+.1,Math.PI/2),'kcc',0,L0-.22-T1,0,.12,0,.06,{step:1});b.kb(S.sub(c+.12,T1+.1,Math.PI/2),'kcc',0,L0-.22-T1,0,.12,0,.06,{step:1});for(let u=a+.6;u<c-.4;u+=1.15)if(hs()<.8)ball(hs()<.3?'y':'g',S,u,-5.9+(hs()-.5)*.9,.26,.3+hs()*.18);for(let u=a+1.2;u<c-.6;u+=1.5)if(hs()<.6)ball('g',S,u,-3.95,.3,.26+hs()*.16)}
for(const[u]of P.PIT){rc('soil',S,u-.75,u+.75,-5.25,-3.75);for(const s of[-1,1]){b.b(S,'hbrick',u-.87,u+.87,-4.5+s*.81-.06,-4.5+s*.81+.06,0,.07);b.b(S,'hbrick',u+s*.81-.06,u+s*.81+.06,-5.25,-3.75,0,.07)}}
/* clipped round bushes on a short stem */for(const u of[7.8,21.2,24.6,37.6,48.4,58.4,70]){ball('g',S,u,-5.95,.62,.62);ball('g',S,u+.12,-5.85,.98,.5);b.cyl(S,'dfoot',u,-5.95,.05,.05,0,.5,6);b.sb(S,u-.4,u+.4,-6.35,-5.55,0,1.3)}
for(const u of[9.4,23.4,39.6,55,68.4])lamp(S,u,-6.1,6.6,'L2');
/* red hydrant and hose box */for(const u of[25.8,44.4,60]){PROP.at(S,'F2',u,-3.95,-PI/2);PROP.at(S,'F1',u+1.85,-4.36,PI);b.sb(S,u-.1,u+.1,-4.05,-3.85,0,1.05);b.sb(S,u+1.5,u+2.2,-4.5,-4.2,0,1.1)}
/* red paver lane with the yellow line along the library side */
rc('redp',S,U0,U1,L0,L1);rc('tact',S,U0,U1,2.15,2.45);for(let u=U0+3;u<U1-1;u+=6.6)rc('dark',S,u,u+.6,L0,L1);
for(const[u,v]of[[17.6,-1.2],[33,-.4],[49.5,-2],[63.4,-1.8]])b.b(S,'gfsand',u-.4,u+.4,v-.3,v+.3,0,.012);
/* stone forecourt with trees in raised beds of river pebbles, steps up to the terrace drawn as stone lines */
/* stone forecourt: raised, in terrace.js */rc('cem',S,U0,U1,L1,L1+.16);
/* trees, beds, steps and the raised walkway: terrace.js */
/* bicycles leaning in small groups at the edge of the lane */
const cyc=(u,v,a,m)=>{const F=S.sub(u,v,a),tube=(p,q,r,k=m)=>{const d=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...d),nx=-d[1]/l*r,nz=d[0]/l*r,A=(x,z,s)=>[...F.at(x,s),z];for(const s of[-r,r]){const L=[A(p[0]+nx,p[1]+nz,s),A(p[0]-nx,p[1]-nz,s),A(q[0]-nx,q[1]-nz,s),A(q[0]+nx,q[1]+nz,s)];b.q(k,...(s>0?L:L.reverse()))}for(const s of[-1,1]){const L=[A(p[0]+nx*s,p[1]+nz*s,-r),A(p[0]+nx*s,p[1]+nz*s,r),A(q[0]+nx*s,q[1]+nz*s,r),A(q[0]+nx*s,q[1]+nz*s,-r)];b.q(k,...(s>0?L.reverse():L))}};
 {const p=F.at(0,0);PROP('M2',p[0],p[1],F.A+PI/2,{col:{gfb1:'#e8e8e4',gfb2:'#9ecb2a',gfb3:'#39404a',gfrd:'#a3231f'}[m]});b.sb(F,-.8,.8,-.1,.1,0,1);return}for(const x of[-.52,.52])for(let i=0;i<16;i++){const p=t=>[x+Math.cos(t/16*6.2832)*.32,.34+Math.sin(t/16*6.2832)*.32];tube(p(i),p(i+1),.02,'gfblk');if(i%4===0)tube([x,.34],p(i),.005,'dfr')}
 tube([-.52,.34],[-.16,.8],.014);tube([-.52,.34],[-.08,.32],.014);tube([-.08,.32],[-.18,.86],.016);tube([-.08,.32],[.36,.78],.018);tube([-.16,.76],[.36,.84],.016);tube([.33,.95],[.52,.34],.016);b.b(F,'gfblk',-.32,-.06,-.07,.07,.87,.93);b.b(F,'gfblk',.3,.34,-.26,.26,.96,1);b.sb(F,-.8,.8,-.1,.1,0,1)};
LC.gf.cyc=(F,u,v,a,m)=>{const p=F.at(u,v),s=P.S,x=p[0]-s.O[0],y=p[1]-s.O[1];cyc(x*Math.cos(s.A)+y*Math.sin(s.A),-x*Math.sin(s.A)+y*Math.cos(s.A),a,m)};add('gfb1',mat({color:0xe8e8e4,roughness:.4}));add('gfb2',mat({color:0x9ecb2a,roughness:.4}));add('gfb3',mat({color:0x39404a,roughness:.4}));for(const[u,v,a,m]of[[24.2,-2.7,1.2,'gfb1'],[25,-2.7,1.25,'gfb3'],[25.7,-2.65,1.15,'gfb1'],[36.6,-3.7,.3,'gfrd'],[60.6,-2.7,1.1,'gfb2'],[63,-2.7,1.2,'gfb3'],[63.7,-2.65,1.3,'gfb3'],[64.4,-2.7,1.15,'gfb1'],[65.1,-2.7,1.2,'gfb3']])cyc(u,v,a,m);
/* under the curved stair of the west court (clip 38) */for(const[u,v,a,m]of[[33.5,66.6,1.35,'gfb3'],[34.1,66.3,1.5,'gfb1'],[35.3,66.5,1.7,'gfrd'],[35.9,66.2,1.45,'gfb3']])LC.gf.cyc(G,u,v,a,m);
/* granite posts across the lanes at the plaza */{const boll=(u,v)=>{PROP.at(S,'P1',u,v,v*5,{h:.94,s:1.05});b.sb(S,u-.12,u+.12,v-.12,v+.12,0,.94)};const VB=[];for(let v=-12.7;v<3.2;v+=1.16)VB.push(v);const u0=U1-.3;VB.forEach((v,i)=>{boll(u0,v);const w=VB[i+1];if(w===undefined||i%5===2)return;PROP.at(S,'P2c',u0,(v+w)/2,PI/2,{wide:w-v-.2,h:.86});for(let k=0;k<0;k++){const z=t=>.8-.2*(1-(2*t-1)**2),A=v+(w-v)*k/7,B1=v+(w-v)*(k+1)/7,p=(x,d,h)=>[...S.at(u0+d,x),h],y=z(k/7),y1=z((k+1)/7);for(const s of[-1,1]){const L=[p(A,s*.014,y),p(B1,s*.014,y1),p(B1,s*.014,y1+.03),p(A,s*.014,y+.03)];b.q('dfr',...(s>0?L:L.reverse()))}}})}

/* ================================================== seating garden ================================================== */
const V0=-13.6,A0=-16.85,C0=-18.95,D0=-19.9,wl=P.wall;/* north zone V0-A0, panel walk A0-C0, stone spine C0-D0, south zone D0-wall bed */
rc('agg',S,U0,U1,-22.85,V0);py('soil',S,[[U0,-22.85],[U1-13,-22.85],[U1-13,wl(62)+.02],[U0,wl(0)+.02]]);py('agg',S,[[U1-13,-22.85],[U1,-22.85],[U1,wl(75)+.02],[U1-13,wl(62)+.02]]);
rc('blue',S,U0,U1,W0v-.26,W0v);rc('pale',S,U0,U1,D0,C0);rc('blue',S,U0,U1,D0-.2,D0);rc('blue',S,U0,U1,C0,C0+.12);rc('blue',S,U0,U1,A0-.11,A0+.11);b.kb(S,'kcc',U0,U1-13,-22.92,-22.8,0,.06,{step:1});
/* panels of golden and dark aggregate in turn, the same bands running on through both zones */
{let i=0;for(let u=U0;u<U1-.2;u+=2.35,i++){const e=Math.min(U1,u+2.13);if(i%2===0)rc('amber',S,u,e,C0+.12,A0-.11);rc('blue',S,e,Math.min(U1,u+2.35),C0+.12,A0-.11)}for(const[a,c]of[[U0,4.4],[7.9,9.4],[11,13],[33,34],[48.8,50.2],[57.4,59],[70,74.8]])rc('amber',S,a,c,V0-.1,A0+.11);for(const[a,c]of[[1.4,3.8],[7.4,9.2],[12.4,14.6],[33.6,36],[41.6,44],[60.8,63.6]])rc('amber',S,a,c,-22.7,D0-.2);for(const u of[4.4,7.8,9.4,16.8,20.4,33,36.6,45.4,50.2,53.4,59,64]){rc('blue',S,u-.12,u+.12,V0-.1,A0);rc('blue',S,u-.12,u+.12,-22.8,D0)}}
/* beds: road side, then wall side */
bed(S,4.7,7.6,-16.5,-13.95,'g',.85,.24,[[6.1,-15.1]]);bed(S,7.95,9.2,-16.6,-14.4,'l',.5,.24);bed(S,17.2,20.2,-16.5,-13.95,'l',.62,.3,[[18.6,-15.2]]);bed(S,33.6,36.4,-16.5,-13.95,'g',.8,.28,[[35,-15.3]]);bed(S,37.4,40.6,-15.7,-13.95,null);bed(S,45.8,48.6,-15.7,-13.95,null);bed(S,50.4,52,-16.4,-14.8,null);bed(S,53.8,57.2,-16.4,-13.95,'s',.62,.32,[[56,-15.4]]);bed(S,61.2,64.2,-16.2,-13.95,'g',.75,.26,[[62.8,-14.9]]);
bed(S,16.9,20.2,-22.75,-20.2,null);bed(S,28.4,31.6,-22.75,-20.2,null);bed(S,48.4,51,-22.75,-20.2,'g',.8,.26);bed(S,64.4,68.6,-22.6,-20.2,'l',.8,.26);
for(const[u,v]of[[37.9,-14.6],[38.8,-15.1],[39.8,-14.5],[46.3,-14.6],[47.2,-15.1],[48.1,-14.5],[17.5,-20.7],[18.4,-21.6],[19.4,-20.8],[19.7,-22.1],[17.6,-22.3],[29,-20.8],[29.9,-21.7],[30.9,-20.9],[31.1,-22.2],[28.9,-22.3],[64.9,-20.8],[67.8,-21.8]])yucca(S,u,v,.55+hs()*.2);
/* dark hedge along G Block's wall */for(let u=1.2;u<60;u+=1.0)ball(hs()<.2?'s':'g',S,u,wl(u)+.42+(hs()-.5)*.25,.38+hs()*.2,.44+hs()*.14);b.sb(S,U0,60,-23.6,-22.95,0,.8);
/* first pergola: two slatted roofs over sandstone benches, tied across the walk */
{const z=2.72,a=9.8,c=16.4;for(const u of[a,(a+c)/2,c])for(const v of[-14.1,-16.9,-19.95,-22.55])if(!(v<-16&&v>-20&&u===(a+c)/2&&v===-16.9))post(S,u,v,z);for(const v of[-14.1,-16.9,-19.95,-22.55])b.b(S,'gfstl',a-.07,c+.07,v-.06,v+.06,z-.2,z);for(const u of[a,c])b.b(S,'gfstl',u-.06,u+.06,-22.55,-14.1,z-.2,z);slats(S,a+.1,c,-16.85,-14.15,z-.02,.17);slats(S,a+.1,c,-22.5,-20,z-.02,.17);
 block(S,10.3,13,-14.65,-14.15);block(S,13.9,14.6,-14.65,-14.15);block(S,15.2,15.75,-16.4,-14.4);block(S,10.2,10.75,-22.2,-20.4);block(S,11.6,14.2,-22.4,-21.85);block(S,15.2,15.75,-22.2,-20.3)}
/* long tables */table(21.2,32.2,-15.25,1.5,[1,-1]);table(21.2,27.6,-21.4,1.35,[1]);block(S,21.6,27,-22.7,-22.35);table(52.6,60.4,-21.4,1.35,[1]);block(S,53,59.6,-22.7,-22.35);
/* second and third pergola: one row of heavy posts carrying a T-shaped slatted roof, benches between the posts */
const tee=(a,c,v,n)=>{const z=2.95;for(let i=0;i<n;i++){const u=a+(c-a)*i/(n-1);post(S,u,v,z,.12);b.b(S,'gfstl',u-.19,u+.19,v-.19,v+.19,0,.08);b.b(S,'gfstl',u-.17,u+.17,v-.17,v+.17,z-.42,z-.3);b.b(S,'gfstl',u-.06,u+.06,v-1.25,v+1.25,z-.12,z+.02)}b.b(S,'gfstl',a-.9,c+.9,v-.09,v+.09,z-.3,z-.06);slats(S,a-1,c+1,v-1.5,v+1.5,z+.02,.21)};
tee(38.2,48,-16.35,4);block(S,38.7,41,-16.65,-16.1);block(S,45.2,47.6,-16.65,-16.1);tee(65.4,73.8,-15.4,4);
/* stepped platform at the edge of the walk */for(const[a,c,d,e,h]of[[41.4,44.9,-15.3,-13.9,.24],[42.9,44.9,-15.3,-14.2,.52],[43.5,44.9,-15.3,-14.5,.86],[41.4,42.5,-15.3,-14.4,.46],[42.55,43.35,-14.35,-13.9,.42]]){b.b(S,'gfred',a,c,d,e,0,h-.05);b.b(S,'gfcap',a-.02,c+.02,d-.02,e+.02,h-.05,h);b.sb(S,a,c,d,e,0,h)}
for(const[u,v]of[[52.9,-14.4],[52.9,-15.7],[58.2,-14.3],[59.5,-14.3],[60.7,-14.3]])block(S,u-.4,u+.4,v-.3,v+.3,.5);block(S,69.4,73,-21.9,-21.35);
for(const[u,v]of[[20.6,-19.95],[35.2,-19.95],[52,-19.95],[64,-19.95]])lamp(S,u,v,3.3);

/* ================================================== drive, palm island and car park ================================================== */
/* striped kerb round a closed outline */const kerb=(F,L,close=1)=>{let k=0;const n=L.length;for(let i=0;i<n-(close?0:1);i++){const p=L[i],q=L[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]),E=F.sub(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])),m=Math.max(1,Math.round(l/.75));for(let j=0;j<m;j++)b.kb(E,(k++&1)?'kbk':'kwh',j*l/m,(j+1)*l/m,-.09,.09,0,.2)}};
py('court',G,P.LOT);py('court',G,P.LINK);rc('court',G,66.5,79.6,3.2,14.6);py('earth',G,[[79.4,14.3],[95.4,14.3],[96.6,16.7],[86,15.7],[79.4,14.7]]);
/* zigzag strip beside the drive and trodden earth under the old trees */py('earth',G,[[74,21.2],[107,23.4],[107.4,40],[85.4,40],[84.9,36.4],[78.7,36.4],[78.7,25.4],[74,25.4]]);py('zig',G,[[74.4,20.4],[106.8,23],[106.8,24.3],[74.4,21.7]]);
py('soil',G,P.ISLE);kerb(G,P.ISLE);b.so(G,P.ISLE,0,.7);py('earth',G,P.TRI);py('zig',G,RC(73,80.4,-13.8,-12.6));
/* the drive as it is: patched asphalt, bare earth and stones along its edges, puddles, a painted stone line in front of the porch (clip 44) */
{const blob=(k,u,v,a,c,r=0,n=18)=>py(k,G,[...Array(n)].map((_,i)=>{const t=i/n*2*PI,w=.74+hs()*.4,x=Math.cos(t)*a*w,y=Math.sin(t)*c*w;return[u+x*Math.cos(r)-y*Math.sin(r),v+x*Math.sin(r)+y*Math.cos(r)]}));
 {const L=[[108.6,20.4],[106,20.2],[97,19.4],[86,18.4],[77,17.2],[67.4,15]],o=(p,s)=>[p[0]-s*.09,p[1]+s];py('worn',G,[...L.map(p=>o(p,-2.75)),...L.slice().reverse().map(p=>o(p,2.75))])}
 rc('worn',G,61.2,70.5,14.1,29.4);
 for(const[u,v,a,c]of[[105.6,17.6,2.2,.8],[101.6,21.6,3.4,.7],[97,16.7,3,.75],[91,16.2,3.4,.6],[85.4,15.8,3,.7],[80,14.9,2.6,.8],[74.6,18.9,1.8,.6],[73.6,13.8,2.6,.75],[89,21,2.4,.45],[82.6,20.3,2,.4],[76.8,15.6,2.2,.5]])blob('earth',u,v,a,c,.09);
 for(const[u,v,a,c]of[[99.6,19.2,.9,.4],[95.4,18.2,.5,.3],[92.6,18.7,.8,.35],[88.2,17.6,.45,.25],[86.6,18.9,.6,.4],[79.4,17.4,.8,.45],[74.2,16.6,.5,.3],[70.2,15.8,.7,.4]])blob('tar',u,v,a,c,.1,26);
 for(const[u,v,a,c]of[[94.8,25.4,2.4,.6],[88.4,24.4,1.7,.45],[82.6,23.9,1.5,.5],[101.2,24.8,1.3,.35],[78.9,22.7,1.1,.3],[90.2,17.2,.5,.2],[83.9,17.8,.45,.22]])blob('pud',u,v,a,c,.06);
 for(let i=0;i<150;i++){const t=i%3,u=74+hs()*32,v=(t?14.4+(u-74)*.075-hs()*.7:20.5+(u-74)*.06+hs()*.9),w=.025+hs()*.05;b.b(G.sub(u,v,hs()*3),hs()<.3?'gfred':'gfsand',-w,w,-w*.7,w*.7,0,.02+hs()*.03)}
 for(let i=0;i<9;i++)b.b(G.sub(72.6+i*.32,14.2-i*.05,.16+(hs()-.5)*.2),'gfwht',-.15,.15,-.09,.09,0,.05+hs()*.03);
 /* white bark paint on the two trees by the barrier */for(const t of P.trees){const q=G.at(99.5,27),r=G.at(103.4,32);if([q,r].some(p=>Math.hypot(p[0]-t[0],p[1]-t[1])<.1))b.cyl(W0,'gfwht',t[0],t[1],.3*t[2]+.09,.27*t[2]+.07,0,1.45,12,false)}}
/* hedge strips between the rows */for(const v of[-3.9,-22.9]){const L=RC(81,105,v-.62,v+.62);py('soil',G,L);kerb(G,L);b.so(G,L,0,.6);for(let u=81.6;u<104.8;u+=.8)ball(u%2<.5?'y':'g',G,u,v+(hs()-.5)*.3,.42,.34+hs()*.08)}
/* bay marks */for(const u of P.BAY)for(const[a,c]of[[-3.1,1.9],[-9.6,-4.7],[-21.2,-16.2]])rc('cem',G,u-1.34,u-1.26,a,c);
/* border along the SBI road */{const L=RC(105.9,109,-44,8.6);py('soil',G,L);kerb(G,[[109,-44],[109,8.6],[105.9,8.6]],0);b.so(G,L,0,.9);for(let v=-43.4;v<8.2;v+=.85)ball('s',G,108.45+(hs()-.5)*.25,v,.3,.32+hs()*.1)}
/* areca palms: one clump of feathered fronds, instanced */
{const fr=pic(128,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.lineCap='round';for(let i=0;i<56;i++){const y=h-34-i*8.4,l=(w*.5)*Math.sin(Math.min(1,.28+(1-i/56)*1.05)*PI*.62)*(.9+.1*Math.sin(i*3.1));for(const s of[-1,1]){const c=96+hs()*60;g.strokeStyle=`rgb(${c*.62|0},${c|0},${c*.36|0})`;g.lineWidth=4.6;g.beginPath();g.moveTo(w/2,y);g.quadraticCurveTo(w/2+s*l*.6,y-22,w/2+s*(l-5),y-30-i*.3);g.stroke()}}g.strokeStyle='#a3a54a';g.lineWidth=6;g.beginPath();g.moveTo(w/2,h);g.lineTo(w/2,18);g.stroke()});
 const pos=[],nor=[],uv=[],ix=[];let nf=22;for(let f=0;f<nf;f++){const a=f*2.39996,t=.16+.95*(f/nf),L=1.55+.6*hs(),wd=.36+.08*hs(),r0=.09+hs()*.16,K=5,b0=pos.length/3;let r=r0,z=.05,an=PI/2-t*.45;for(let k=0;k<=K;k++){const c=Math.cos(a),s=Math.sin(a),nx=-Math.sin(an),nz=Math.cos(an);for(const e of[-1,1]){pos.push(c*r-s*wd*e,z-.07*(k>0),s*r+c*wd*e);nor.push(c*nx*.4,.9,s*nx*.4);uv.push(e<0?0:1,k/K)}r+=Math.cos(an)*L/K;z+=Math.sin(an)*L/K;an-=(.13+t*.34)}for(let k=0;k<K;k++){const i=b0+k*2;ix.push(i,i+1,i+3,i,i+3,i+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);
 const m=new THREE.MeshLambertMaterial({map:fr,alphaTest:.35,side:2,color:0xb4b894});m.name='areca palm';const L=[],I=P.ISLE,inp=(u,v)=>{let r=false;for(let i=0,j=I.length-1;i<I.length;j=i++){const p=I[i],q=I[j];if((p[1]>v)!==(q[1]>v)&&u<(q[0]-p[0])*(v-p[1])/(q[1]-p[1])+p[0])r=!r}return r};
 for(let u=80.3;u<95;u+=1.35)for(let v=10;v<15.2;v+=1.3){const x=u+(hs()-.5)*.6,y=v+(hs()-.5)*.6;if([[x-.6,y],[x+.6,y],[x,y-.6],[x,y+.6]].every(q=>inp(...q))&&hs()<.9)L.push([x,y,1.05+hs()*.45])}for(let v=-43;v<8.2;v+=1.15)for(const u of[106.7,107.6])if(hs()<.88)L.push([u+(hs()-.5)*.4,v+(hs()-.5)*.4,.75+hs()*.35]);
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),c=new THREE.Color();for(const part of[L.filter(p=>p[0]<100),L.filter(p=>p[0]>100)]){const o=new THREE.InstancedMesh(g,m,part.length);o.name='areca palms';o.castShadow=o.receiveShadow=true;part.forEach(([u,v,k],i)=>{const p=G.at(u,v);o.setMatrixAt(i,M.compose(new THREE.Vector3(p[0],0,-p[1]),Q.setFromAxisAngle(Y,hs()*6.28),new THREE.Vector3(k,k*(1+hs()*.25),k)));const s=.42+hs()*.34;o.setColorAt(i,c.setRGB(s*(.85+hs()*.35),s,s*.85))});o.computeBoundingSphere();root.add(o)}}
/* boards */const board=(F,u,v,a,z,w,h,D,back)=>{const E=F.sub(u,v,a);for(const x of[-w/2+.06,w/2-.06])b.cyl(E,'dfr',x,.03,.025,.025,0,z+h/2,6);b.b(E,'gfwht',-w/2,w/2,0,.03,z-h/2,z+h/2);label(root,E,0,-.012,z,w,h,D);if(back)label(root,E.sub(0,.045,PI),0,0,z,w,h,back);b.sb(E,-w/2,w/2,-.04,.07,0,z+h/2)};
const arrow=(g,x0,x1,y,t)=>{g.strokeStyle=g.fillStyle='#1c46a8';g.lineWidth=t;g.beginPath();g.moveTo(x1,y);g.lineTo(x0+t*2,y);g.stroke();g.beginPath();g.moveTo(x0,y);g.lineTo(x0+t*3,y-t*1.7);g.lineTo(x0+t*3,y+t*1.7);g.fill()},sign=(...L)=>(g,w,h)=>{words('#f6f4ee','#1c46a8',...L)(g,w,h);g.strokeStyle='#e0b02c';g.lineWidth=22;g.strokeRect(11,11,w-22,h-22);arrow(g,w*.3,w*.7,h*.78,h*.045)};
board(G,94.2,14.2,H2+.15,1.35,1.25,.8,sign(['ENTRY',.36,.36]));board(G,107.6,25.6,H2,2.15,1.5,.95,sign(['G-BLOCK',.24,.24],['PARKING',.5,.24]));
/* white barrier frame on wheels */{const E=G.sub(103.6,26.4,H2-.2);for(const x of[-.75,.72])for(const v of[-.22,.2])b.b(E,'gfwht',x,x+.04,v,v+.04,.08,1.05);b.b(E,'gfwht',-.75,.76,-.02,.01,.28,.98);for(const z of[.24,1.02])for(const v of[-.22,.2])b.b(E,'gfwht',-.75,.76,v,v+.04,z,z+.04);b.sb(E,-.8,.8,-.25,.25,0,1.05)}
/* sand buckets on a red stand beside the stair tower */{const E=G.sub(61.55,16.9,H2);PROP.at(E,'F3',.72,-.2);b.sb(E,0,1.4,-.3,.05,0,1.3)}
/* air plant at the end of the east wing: louvred cooler on a ledge with a duct, two outdoor cabinets, power cabinet on posts */
{add('gflv',mat({map:pic(64,256,g=>{for(let i=0;i<20;i++){g.fillStyle='#d5dad4';g.fillRect(0,i*12.8,64,12.8);g.fillStyle='#8b968f';g.fillRect(0,i*12.8+9,64,4)}})}),1.4);const E=G.sub(78.3,26.4,H2);b.b(E,'dgrey',0,4.2,-1.7,0,0,1.15);b.b(E,'gflv',.2,4,-1.6,-.05,1.15,3.5);b.b(E,'gfgrn',.16,.3,-1.64,-.02,1.1,3.54);b.b(E,'gfgrn',3.9,4.04,-1.64,-.02,1.1,3.54);b.cyl(E,'dfr',1.4,-.6,.28,.28,3.5,4.5,12);b.b(E,'dfr',1.1,1.7,-.6,.02,4.3,4.85);b.sb(E,0,4.2,-1.7,0,0,3.5);
 for(const[u,v]of[[81,33.6],[82.7,33.9]])b.bs(G,'gfgrn',u-.65,u+.65,v-.45,v+.45,0,1.75);b.bs(G,'dkerb',84.6,86.1,31.4,32.2,0,.45);b.bs(G,'dac',84.8,85.9,31.55,32.05,.45,2.1);b.b(G,'dhead',85.2,85.4,31.53,31.55,1.55,1.75);for(const u of[84.2,86.6])b.cyl(G,'dfr',u,31.2,.06,.06,0,5.2,8)}
for(const[u,v]of[[80.4,22.9],[107.2,3],[80.2,-13.9]])lamp(G,u,v,4.6);

/* ================================================== south court (the path along the west end and the west court are in tanwalk.js) ================================================== */
/* open court west of the corridor: paving, two rows of clipped bushes, boards on the gallery */
{rc('earth',G,32,39,16.4,29.2);rc('zig',G,38.6,41.6,16.3,29.2);rc('clawn',G,41.6,51.9,16.5,21.6);rc('clawn',G,41.6,51.9,24,29);rc('zig',G,41.6,52.3,21.6,24);for(const v of[21.55,23.95])b.b(G,'hbrick',41.6,52,v,v+.1,0,.09);b.b(G,'hbrick',41.55,41.65,16.5,21.6,0,.09);b.b(G,'hbrick',41.55,41.65,24,29,0,.09);
 for(const v of[20.9,24.8])for(let u=42.6;u<51;u+=1.75){b.cyl(G,'dfoot',u,v,.05,.04,0,.6,6);ball('g',G,u,v,.86,.42);ball('g',G,u+.1,v+.05,1.08,.34);b.sb(G,u-.2,u+.2,v-.2,v+.2,0,1.2)}
 for(let k=0;k<2;k++)b.bs(G,'dgran',51.6+k*.35,52.3,21.7,23.9,k*.15,k*.15+.15);
 const E=G.sub(52.3,29.3,-H2);label(root,E,5.2,-.03,3.35,2.3,.32,words('#1f3f94','#fff',['DEPARTMENT OF CHEMISTRY',.55,.62]));label(root,E,5.2,-.03,2.98,1.9,.3,words('#1f3f94','#fff',['& BIOCHEMISTRY',.55,.62]))}

/* ---------- lay it down ---------- */
for(const k of['tar','pud','clawn','worn','court','earth','zig','amber','redp'])LC.sn(PV[k][0]);
ORD.forEach((k,i)=>{if(PA[k]?.length){PV[k][0].name||='ground '+k;flat(PA[k],PV[k][0],-79.9+i*.004,PV[k][1])}});
leaf(RW.g,BL.g,'G Block shrubs',[.85,1.25,.5]);leaf(RW.l,BL.l,'G Block lime shrubs',[2.1,2.1,.55]);leaf(RW.y,BL.y,'G Block light shrubs',[1.35,1.7,.6]);leaf(RW.s,BL.s,'G Block grey shrubs',[1.05,1.35,.95]);
b.done().put(root,mkT([0,0],0),{n:'G Block front'});
pl('G Block: seating garden',W0,S.at(2,-17.8),S.at(30,-17.8));pl('Library road: red paver lane',W0,S.at(20,0),S.at(60,-1));pl('G Block: drive from the SBI road',W0,G.at(103,19.8),G.at(62,12));pl('G Block: car park',W0,G.at(80.5,5.6),G.at(98,-3));pl('G Block: west court',W0,G.at(34.5,16.8),G.at(50,23.5));LC.shade(root)};
