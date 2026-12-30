/* Athletic track, its fence and floodlights, the solar car park beside it, and the lawn between the track and the COS shops.
   Metres, x east, y north, z up. Plan frame G: origin at the middle of the infield, u across (east), v along the straights (north).
   Sources: satellite view (positions, all outlines); opening panorama of the official 360 tour, tiet360.in/sports (fence, gate, kerb, lane lines, masts, planting);
     aerial clip youtube mo8-_Fhbswo of 2025 (car park, lawn hedges); running clip youtube Cvy_aJiLa4E (goals, kerb).
   Measured: inside edge 71 to 72 m apart, band 11 m, long axis turned 7.7 degrees; a 400 m lap in lane 1 fits these figures. Finish and stagger marks follow the standard 400 m layout.
   Estimated: fence 1.7 m, masts 20 m, car-park roofs 2.7 to 3.3 m, jump-area equipment, the place of the south-west mast. */
(()=>{
const TH=.1342,C0=[-447.5,-16.4],c=Math.cos(TH),s=Math.sin(TH),at=(u,v)=>[C0[0]+u*c-v*s,C0[1]+u*s+v*c],inv=(x,y)=>[(x-C0[0])*c+(y-C0[1])*s,-(x-C0[0])*s+(y-C0[1])*c],P=L=>L.map(q=>at(...q));
const R=35.9,H=43.25,LW=1.33,N=8,RO=R+LW*N,CH=70.7,FR=RO+2.15,PI=Math.PI;
const arc=(r,v,a,b,n)=>[...Array(n+1)].map((_,i)=>{const t=a+(b-a)*i/n;return[Math.cos(t)*r,v+Math.sin(t)*r]}),oval=(r,n=36)=>[...arc(r,H,0,PI,n),...arc(r,-H,PI,2*PI,n)],RX=(a,b,d,e)=>[[a,d],[b,d],[b,e],[a,e]];
/* outline with the sprint straight running out past the north-west bend */
const k0=PI-Math.asin((CH-H)/RO),OUT=[...arc(RO,H,0,k0,34),[-RO,CH],...arc(RO,-H,PI,2*PI,36)];
const GA=-.1535,GW=1.65/FR,a1=PI-Math.asin((73-H)/FR),a2=PI+Math.asin((62-H)/FR);
const FENCE=[[[-55.2,-62],[-55.2,-59]],[[-55.2,-55.6],[-55.2,73],...arc(FR,H,a1,0,44),...arc(FR,-H,0,GA+GW,3)],[...arc(FR,-H,GA-GW,a2-2*PI,44),[-55.2,-62]]];
const SHED=[[-61,-55.6,-61.7,65.3],[-73.4,-68.5,-10.2,63.7],[-73.4,-68.5,-59.4,-19.2]],LANE=[-68.5,-61,-62,66],APRON=RX(-81,-61.4,66,80);
const GATE=[Math.cos(GA)*FR,-H+Math.sin(GA)*FR],CROSS=[[-395.6,-63.4],[-380,-61.4],[-379.7,-58.8],[-395.2,-60.7]];
const WEST=[[-390.4,-3],[-389.9,-9.7],[-386.4,-21.8],[-384.2,-30.5],[-381.6,-44.3],[-379.8,-56.4]];/* edge of the COS paving */
const east=P(arc(FR,-H,0,GA+.03,3)),LAWN_N=[at(FR,20),at(FR,-H),...east.slice(1),[-393.6,-58.2],[-380,-56.6],...WEST.slice().reverse(),[-394,6],[-401,9]],LAWN_S=[[-393.6,-64.6],[-379.6,-62.8],[-374.3,-66.9],[-369.1,-71.2],[-363,-75.4],[-347,-81.2],[-332.7,-80],[-312.2,-77.6],[-312.4,-107.5],[-395,-119],[-430,-117],...P(arc(FR,-H,-1.45,GA-.09,26))];
const FORE=[[-311.9,-76.4],[-303.4,-75.4],[-303.8,-112],[-312.3,-113]];
const step=(a,b,n)=>[...Array(n)].map((_,i)=>[a[0]+(b[0]-a[0])*i/(n-1),a[1]+(b[1]-a[1])*i/(n-1)]);
const BALLS=[...WEST.slice(1).flatMap((p,i)=>i<4?step(p,WEST[i+2],4).slice(0,3).map(q=>[q[0]-1.5,q[1]]):[]),...step([-371,-72.6],[-350,-82.6],6)];
window.SPORTS_PLAN={at,inv,R,H,LW,N,RO,CH,FR,OUT,FENCE,SHED,LANE,APRON,GATE,GA,CROSS,LAWN_N,LAWN_S,FORE,BALLS,arc,oval,RX,
 MAST:[[-57.4,74.6],[50.6,33],[53.1,-56.8],[-50,-67]],PIT:[-52.2,-48.8,-51,-42.5],RUN:[-51.1,-49.8,-42.5,38],
 keep:[],pave:[P(OUT),P(RX(-55.2,-RO,-62,73)),P(RX(-73.6,-55.5,-62,66)),P(APRON),CROSS,FORE,P(oval(FR))],
 clear:[P(oval(FR+3)),P(RX(-74.5,-44,-66,78)),P(APRON),LAWN_N,LAWN_S,FORE],
 trees:[[-381,-78,.85,0],[-383,-88,.8,1],[-367,-85,.95,0],[-358,-84.5,.95,1],[-352,-91,.85,0],[-360,-96,.9,0],[-372,-93,.8,1],[-398,-97,.7,0],[-389,-100,.72,0],[-381,-101,.66,0],[-395,-110,.7,0],[-383,-110,.66,0],[-369,-107,.7,0],[-359,-107,.62,0],[-336,-104,.8,0],[-327.5,-94,.24,0],[-320.7,-93.4,.36,0],[-316.8,-92,.34,0],[-409,-104,.62,0],[-420,-111,.6,0],[-398,14,.55,0],[-403,24,.6,0],
  ...[-4,8,20,33,46,57,-24,-36,-50].map((v,i)=>[...at(-76.6-(i%2)*.8,v),.5+(i%3)*.06,i%4===2?1:0]),...arc(FR+5.5,H,2.35,.35,13).map((q,i)=>[...at(...q),.6+(i%3)*.08,i%3===1?1:0]),...arc(FR+6,-H,-2.55,-1.35,9).map((q,i)=>[...at(...q),.62+(i%3)*.06,i%4===1?1:0])],
 /* clipped rows, [from, to, height, width] */HEDGES:[[[-392.2,-57.4],[-380.6,-55.9],.75,.6],[[-393.2,-65.3],[-380.2,-63.5],.6,.6],[[-312.8,-79],[-313.1,-106],.8,.7],[[-303.2,-79],[-303.5,-106],.8,.6],[[-332,-81.2],[-314,-79],.5,.5],[[-313.6,-108],[-345,-112.6],.7,.6]],
 shrubs:[
  ...arc(FR+1.1,-H,-1.3,GA-.12,20).map(q=>at(...q)),...step([FR+1.1,-40],[FR+1.1,16],17).map(q=>at(...q))],
 patch(C){const a=C.areas.find(a=>a.k==='track'),f=C.areas.find(a=>a.k==='soccer');a.p=P(OUT);a.own=1;f.p=P(oval(R-.5));f.own=1;
  const n=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),has=(x,y)=>C.roads.find(r=>r.p.some(p=>n(p,[x,y])<1)&&r.k==='service'),L=C.roads.find(r=>r.k==='service'&&n(r.p[0],[-524.4,44.6])<1),K=C.roads.find(r=>n(r.p[0],[-529,-47.1])<1&&r.p.length===2);
  L.p=[[-524.4,44.6],at(-64.8,68),at(-64.8,-14.7),at(-64.8,-60),[-504.9,-93.8]];L.w=7.4;L.s='conc';K.p[1]=at(-64.8,-14.7);K.s='conc';K.w=6;
  const x=C.roads.find(r=>r.k==='footway'&&n(r.p[0],[-402,-60])<1);x.redrawn=1;/* paths under the COS paving are part of it */for(const r of C.roads)if(r.k==='footway'&&r.p.every(p=>p[0]>-393&&p[0]<-288&&p[1]>-85&&p[1]<2))r.redrawn=1;x.p=[at(42,-46),at(...GATE),[-379.8,-60.1]];
  C.areas.push({k:'lawn',n:'',p:LAWN_N,own:1},{k:'lawn',n:'',p:LAWN_S,own:1});
  let h=5;const r=()=>(h=(h*137+71)%997)/997;for(const[u0,u1,v0,v1]of SHED)for(let v=v0+1.6;v<v1-1;v+=2.62)if(r()<.62)window.ROADS_PLAN.cars.push([at((u0+u1)/2+(r()-.5)*.4,v),TH+Math.PI/2+(r()<.5?Math.PI:0)]);
  return this}};
})();

window.SPORTS=ctx=>{const{THREE,LC,world,flat,triPoly,tex,canvas,T}=ctx,U=LC.hk,{B,frame,RC,mkT,pl}=U,P=window.SPORTS_PLAN,{at,R,H,LW,N,RO,CH,FR,arc,oval,RX}=P,PI=Math.PI,G=mkT(at(0,0),.1342),F=frame(0,0,0),root=new THREE.Group();root.name='athletic track';world.add(root);
const S=o=>new THREE.MeshStandardMaterial({roughness:.9,...o}),W=L=>L.map(q=>at(...q)),paint=(L,m,o,s=5)=>flat(L,m,o,s),tri=(L,Q=[])=>triPoly(W(L),Q.map(W));
const seg=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])),l]};
const strip=(L,w,shut)=>{const o=[],n=L.length;for(let i=0;i<n-(shut?0:1);i++){const a=L[i],b=L[(i+1)%n],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(a[1]-b[1])/d*w/2,y=(b[0]-a[0])/d*w/2,q=W([[a[0]-x,a[1]-y],[b[0]-x,b[1]-y],[b[0]+x,b[1]+y],[a[0]+x,a[1]+y]]);o.push(q[0],q[1],q[2],q[0],q[2],q[3])}return o};
/* ---------- painted ground, in order ---------- */
const lawn=S({map:T.lawn}),red=S({map:T.court,color:0xb5463c}),pale=S({map:T.court,color:0xd9c7ab}),conc=S({map:T.court,color:0xc9bd9f}),worn=S({map:T.court,color:0x8f7f73}),white=S({color:0xf1e6dd});
paint([...triPoly(P.LAWN_N),...triPoly(P.LAWN_S)],lawn,-88,6);
paint(tri(RX(-55.4,-40,-62,73)),worn,-87,5);
paint([...tri(P.APRON),...tri(RX(-73.6,-55.5,-62,66)),...triPoly(P.FORE),...triPoly([[-303.6,-75.4],[-290,-73.8],[-287.6,-104.5],[-303.8,-107.6]])],conc,-79.6,5);
paint([...tri(oval(FR),[oval(RO-.5)]),...tri(RX(-49.5,-RO+.3,-62,-2)),...tri(RX(-55.2,-44,-62,-52)),...triPoly(P.CROSS)],pale,-85.5,2.4);
paint(tri(P.OUT,[oval(R)]),red,-84,5);paint(tri(RX(...P.RUN)),red,-84,5);
paint(tri(oval(R)),S({map:T.lawn,color:0xe0f0b8}),-83,6);
{const v=54,a=Math.asin((v-H)/(R-.5));paint(tri([...arc(R-.5,H,a,PI-a,30)]),worn,-82.5,5)}
paint(tri(RX(...P.PIT)),S({map:T.dirt,color:0xffe9c0}),-82,3);
paint([...strip(oval(R-.2),.3,1)],S({color:0x3b3833}),-81.5,1);paint([...strip(oval(R-.48),.26,1)],S({map:T.court,color:0xd8d2c4}),-81.4,2);
/* lanes: eight, with finish, 100 m, 110 m and staggered 400 m marks */
{const L=[];for(let i=1;i<=N;i++){const r=R+LW*i-(i===N?.06:0);L.push(...strip([...arc(r,H,0,PI,40)],.07),...strip([[r,-H],[r,H]],.07),...strip([...arc(r,-H,PI,2*PI,40)],.07),...strip([[-r,-H],[-r,CH]],.07))}L.push(...strip([[-R-.03,-H],[-R-.03,CH]],.07),...strip([[-RO,CH-.05],[-R,CH-.05]],.08));
 for(const[v,w]of[[-H,.1],[100-H,.08],[110-H,.08]])L.push(...strip([[-RO,v],[-R,v]],w));
 for(let i=0;i<N;i++){const r=R+LW*i+.3,mark=(d,w)=>{const t=PI+d/r;L.push(...strip([[Math.cos(t)*(r-.3),-H+Math.sin(t)*(r-.3)],[Math.cos(t)*(r-.3+LW),-H+Math.sin(t)*(r-.3+LW)]],w))};mark(2*PI*LW*i,.08);
  for(const t of[.55,PI/2,2.5])L.push(...strip([[Math.cos(t)*(R+LW*(i+.35)),H+Math.sin(t)*(R+LW*(i+.35))],[Math.cos(t)*(R+LW*(i+.65)),H+Math.sin(t)*(R+LW*(i+.65))]],.06));for(const v of[-20,0,20])for(const g of[-1,1])L.push(...strip([[g*(R+LW*(i+.35)),v],[g*(R+LW*(i+.65)),v]],.06))}
 /* football pitch: goal lines 96 m apart, worn chalk */paint(L.splice(0),white,-80,1);const w=30,q=48;const row=(p,h=.1,shut)=>L.push(...strip(p,h,shut));row([[-w,-q],[w,-q],[w,q],[-w,q]],.1,1);row([[-w,0],[w,0]]);row([...Array(32)].map((_,i)=>[Math.cos(i/16*PI)*9.15,Math.sin(i/16*PI)*9.15]),.1,1);for(const g of[-1,1]){row([[-20.16,g*q],[-20.16,g*(q-16.5)],[20.16,g*(q-16.5)],[20.16,g*q]]);row([[-9.16,g*q],[-9.16,g*(q-5.5)],[9.16,g*(q-5.5)],[9.16,g*q]])}
 row(RX(9,15,57,74),.07,1);row([...Array(20)].map((_,i)=>[-12+Math.cos(i/10*PI)*1.07,62+Math.sin(i/10*PI)*1.07]),.07,1);paint(L,S({color:0xe8ecd8,transparent:true,opacity:.38,depthWrite:false}),-79.5,1)}
{const[cv,g]=canvas(512,64);g.fillStyle='#f4ebe2';g.font='bold 58px sans-serif';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<8;i++)g.fillText(i+1,i*64+32,34);const p=[],u=[],n=[];for(const v of[100-H-1.6,-H+1.6])for(let i=0;i<8;i++){const a=-(R+LW*(i+.5)),q=[[a+.36,v+.55],[a-.36,v+.55],[a-.36,v-.55],[a+.36,v-.55]].map(q=>at(...q)),t=[[(i+1)/8,1],[i/8,1],[i/8,0],[(i+1)/8,0]];for(const j of[0,2,1,0,3,2]){p.push(q[j][0],0,-q[j][1]);n.push(0,1,0);u.push(...t[j])}}
 const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(p,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));o.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));const m=new THREE.Mesh(o,S({map:tex(cv),transparent:true,depthWrite:false,side:2,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}));m.name='lane numbers';m.position.y=.012;m.receiveShadow=true;root.add(m)}
/* ---------- metal kerb on the inside edge ---------- */
const own={fgreen:[S({color:0x0f4a36,roughness:.55}),1],fmesh:[(()=>{const[cv,g]=canvas(128,128);g.strokeStyle='#fff';g.lineWidth=5;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32,128);g.stroke()}g.lineWidth=7;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(0,i*32);g.lineTo(128,i*32);g.stroke()}return S({map:tex(cv),color:0x155a42,transparent:true,side:2,depthWrite:false,roughness:.6})})(),0],fkerb:[S({color:0xd9d8d4,roughness:.35,metalness:.4}),1],fnet:[(()=>{const[cv,g]=canvas(128,128);g.strokeStyle='#fff';g.lineWidth=5;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*16,0);g.lineTo(i*16,128);g.moveTo(0,i*16);g.lineTo(128,i*16);g.stroke()}return S({map:tex(cv),color:0xffffff,transparent:true,opacity:.6,side:2,depthWrite:false})})(),0],flamp:[S({color:0xf4f4ee,emissive:0xf2f6ff,emissiveIntensity:0,roughness:.3}),1]};
for(const k in own){own[k][0].name=k;U.MT[k]=own[k]}
const b=new B(),done=(x,n)=>{const g=x.done().put(root,G,{n});g.traverse(m=>{if(m.isMesh&&['fmesh','fnet'].includes(m.material.name)){m.castShadow=false;m.renderOrder=4}})};
{const L=oval(R,30);L.forEach((p,i)=>{const q=L[(i+1)%L.length],[E,l]=seg(p,q);if(l>.05)b.kb(E,'fkerb',0,l,-.03,.03,0,.05)})}
/* ---------- green mesh fence on a stone edge ---------- */
const HT=1.7,panel=(E,l,z=.2)=>{b.w(E,'fmesh',0,l,z,HT,0,[0,0,l/.4,(HT-z)/.4]);for(const y of[z,.92,HT-.05])b.b(E,'fgreen',0,l,-.02,.02,y,y+.045)};
for(const L of P.FENCE){for(let i=0;i<L.length-1;i++){const[E0,l0]=seg(L[i],L[i+1]);if(l0<.05)continue;const n=Math.max(1,Math.round(l0/2.5));b.sb(E0,0,l0,-.09,.09,0,HT);for(let k=0;k<n;k++){const E=frame(...E0.at(k*l0/n,0),E0.A),l=l0/n;panel(E,l);b.b(E,'fgreen',-.05,.05,-.05,.05,0,HT+.05);b.b(E,'fgreen',l/2-.02,l/2+.02,-.02,.02,.2,HT);b.kb(E,'hstone',.04,l-.04,-.13,.13,0,.17,{r:.045})}}const e=L.at(-1);b.b(frame(e[0],e[1],0),'fgreen',-.05,.05,-.05,.05,0,HT+.05)}
/* gate to the COS side: one leaf shut, one folded back; second small gate at the car park */
{const t=P.GA,w=1.65/FR,p=k=>[Math.cos(k)*FR,-H+Math.sin(k)*FR],A=p(t-w),C=p(t+w),leaf=(o,a,l)=>{const E=frame(...o,a);panel(E,l,.12);for(const u of[0,l-.05])b.b(E,'fgreen',u,u+.05,-.025,.025,.08,HT);b.sb(E,0,l,-.05,.05,0,HT)},[E,l]=seg(A,C);for(const q of[A,C])b.bs(frame(q[0],q[1],E.A),'fgreen',-.08,.08,-.08,.08,0,HT+.12);leaf(A,E.A-1.75,l/2);leaf(C,E.A+PI,l/2-.03);
 const s=frame(...E.at(-1.9,-.12),E.A);b.b(s,'hblk',.2,1.6,-.04,.0,.35,1.62);b.w(s,'hchw',.26,1.54,.42,1.56,-.05);b.w(frame(...s.at(1.8,.01),s.A+PI),'hchw',.26,1.54,.42,1.56);leaf([-55.2,-59],PI-.25,1.6)}
/* ---------- goals, jump pit, mats ---------- */
for(const g of[-1,1]){const E=frame(0,g*48,g>0?0:PI),r=.06;for(const u of[-3.66,3.66])b.sb(E,u-r,u+r,-r,r,0,2.44);b.prop('X16',E,0,.98,0,0)}
{const[a,c,d,e]=P.PIT;b.kb(F.sub(a,d,Math.PI/2),'hstone',0,e-d,0,.12,0,.09);b.kb(F.sub(c+.12,d,Math.PI/2),'hstone',0,e-d,0,.12,0,.09);b.kb(F,'hstone',a-.12,c+.12,d-.12,d,0,.09);b.bs(F,'hblue',2,7,66,69,0,.62);b.b(F,'hchw',2,7,65.98,66,.24,.3);for(const u of[2.4,6.6])b.b(F,'hfr',u-.03,u+.03,65.4,65.46,0,2.1);b.b(F,'hchr',2.4,6.6,65.41,65.45,1.5,1.53);b.b(F,'hstone',-13.2,-10.8,63.3,63.42,0,.1)}
/* benches along the home straight */for(const v of[-34,-22,-10]){b.bs(F,'hslab',-48.6,-48.2,v,v+1.8,.0,.45)}
done(b,'track fence and fittings');
/* ---------- floodlight masts: 20 m pole, two rows of lamps on a small platform ---------- */
{const m=new B();for(const[u,v]of P.MAST){const E=frame(u,v,Math.atan2(-v,-u)-PI/2);m.bs(E,'hslab',-.75,.75,-.75,.75,0,.55);m.cyl(E,'hsteel',0,0,.23,.12,.55,20,12);m.bs(E,'hslate',-1.7,-1,-.3,.3,.35,1.6);m.b(E,'hsteel',-1.6,-1.5,-.05,.05,0,.35);
  for(const z of[18.2,19.2,20])m.b(E,'hsteel',-1.7,1.7,.0,.08,z,z+.08);for(const x of[-1.6,-.05,1.5])m.b(E,'hsteel',x,x+.08,0,.08,18.2,20.05);m.b(E,'hsteel',-1.7,1.7,-.75,.05,18.1,18.16);for(const z of[19.25,20.08])for(let i=0;i<5;i++){const x=-1.55+i*.72;m.b(E,'hdark',x,x+.46,.08,.3,z,z+.36);m.w(frame(...E.at(x+.46,.31),E.A+PI),'flamp',.04,.42,z+.04,z+.32)}}
 done(m,'floodlight masts');const d=LC.day;LC.day=(a,n)=>{d(a,n);own.flamp[0].emissiveIntensity=n*3}}
/* ---------- solar car park ---------- */
{const m=new B();for(const[u0,u1,v0,v1]of P.SHED){const l=v1-v0,out=u0<-65,E=frame(u0,v0,0),za=out?3.3:2.75,zb=out?2.75:3.3,w=u1-u0,k=Math.round(l/5.2),p=(u,v)=>[...E.at(u,v),za+(zb-za)*u/w];
  for(let i=0;i<k;i++){const a=i*l/k,c=(i+1)*l/k-.05;m.q('hsolar',p(0,a),p(w,a),p(w,c),p(0,c),[0,0,(c-a)/1.1,w/2]);m.q('hsheet',...[p(0,c),p(w,c),p(w,a),p(0,a)].map(q=>[q[0],q[1],q[2]-.05]))}
  for(let i=0;i<=k;i++){const v=Math.min(l-.1,i*l/k),x=out?.5:w-.5;m.bs(E,'hsteel',x-.08,x+.08,v,v+.12,0,out?3.1:3.1);m.q('hsteel',...[[0,v],[w,v],[w,v+.1],[0,v+.1]].map(q=>{const r=p(...q);return[r[0],r[1],r[2]-.08]}));const f=out?w-.6:.6,y=p(f,v)[2];m.b(E,'hsteel',f-.05,f+.05,v,v+.1,0,y-.08)}}
 {const E=frame(-61.4,66.2,0);m.bs(E,'hwarm',0,5.6,0,4.6,0,2.7);m.b(E,'hterra',-.2,5.8,-.2,4.8,2.7,2.85);m.pic(frame(...E.at(0,4.6),-PI/2),'brown',0,1.8,2.7,.05,2.05,-.02)}
 done(m,'solar car park')}
/* ---------- COS side, in campus coordinates: stems under the clipped bushes, lamp posts, bollards, pale bands in the paving ---------- */
{const m=new B(),W0=mkT([0,0],0);for(const p of P.BALLS)m.cyl(F,'hwal',p[0],p[1],.05,.04,0,.85,6);for(const[x,y]of[[-385.6,-28],[-381.4,-50],[-362.6,-73.6],[-338.6,-78.6],[-357,-50.6],[-343.5,-58.4]]){m.b(F,'hslab',x-.2,x+.2,y-.2,y+.2,0,.3);m.cyl(F,'hblk',x,y,.06,.045,.3,4.1,8);m.cyl(F,'hblk',x,y,.05,.24,4.1,4.25,8);m.cyl(F,'hlamp',x,y,.17,.13,4.25,4.55,8);m.cyl(F,'hblk',x,y,.26,.05,4.55,4.7,8)}
 for(let i=0;i<5;i++)m.bs(F,'hgran',-311.2+i*1.75,-310.95+i*1.75,-77.4,-77.15,0,.8);
 const V=[[-376.6,-30.5],[-369.2,-30.4],[-369.4,-36],[-367.8,-41.7],[-363.9,-49.5],[-358.7,-59.1],[-352.6,-65.1],[-346.5,-69]].slice(1);for(const o of[0,2.6])for(let i=0;i<V.length-1;i++){const[E,l]=seg(V[i],V[i+1]);m.f(E,'hslab',RC(0,l+.1,-o-.17,-o+.17),.058)}
 m.done().put(root,W0,{n:'COS lawn fittings'})}
/* clipped foliage from leaf cards: rows and round heads */
LC.leafy=(rows,balls,name)=>{const NP=!!window.PLANTS_DATA,F={rows,balls};/* drawn by plants.js from these lists */if(NP)rows=balls=[];const p=[],n=[],u=[];let h=11;const r=()=>(h=(h*16807)%2147483647)/2147483647,card=(x,y,z,nx,ny,nz,s)=>{const t=r()*6.28,k=(r()-.5)*1.7,X=[Math.cos(t)*s,0,Math.sin(t)*s],Y=[-Math.sin(t)*Math.sin(k)*s,Math.cos(k)*s,Math.cos(t)*Math.sin(k)*s],q=(i,j)=>[x+X[0]*i+Y[0]*j,Math.max(.01,z+Y[1]*j),-y+X[2]*i+Y[2]*j],Q=[q(-1,-1),q(1,-1),q(1,1),q(-1,1)],U=[[0,0],[.5,0],[.5,.5],[0,.5]],e=[r()<.5?0:.5,r()<.5?0:.5];for(const i of[0,1,2,0,2,3]){p.push(...Q[i]);n.push(nx,nz+.35,-ny);u.push(U[i][0]+e[0],U[i][1]+e[1])}};
 for(const[a,b,H1,w]of rows){const[E,l]=seg(a,b),N1=Math.round(l*34*(H1+w));for(let i=0;i<N1;i++){const d=r()*l,g=r()*(2*H1+w);let v,z,m;if(g<H1){v=-w/2;z=g;m=[0,-1,0]}else if(g<H1+w){v=g-H1-w/2;z=H1;m=[0,0,1]}else{v=w/2;z=g-H1-w;m=[0,1,0]}const c=E.at(d,v*(.85+r()*.25)),o=E.at(0,0),e=E.at(0,m[1]);card(c[0],c[1],z*(.92+r()*.12)+.04,e[0]-o[0],e[1]-o[1],m[2],.13+r()*.07)}}
 for(const[x,y,z,R1]of balls){const N1=Math.round(330*R1*R1+40);for(let i=0;i<N1;i++){const c=1-2*(i+.5)/N1,t=i*2.39996,q=Math.sqrt(1-c*c),a=Math.cos(t)*q,d=Math.sin(t)*q,k=R1*(.84+r()*.2);card(x+a*k,y+d*k,z+c*k,a,d,c,.13+r()*.06)}}
 const o=new THREE.BufferGeometry();for(const[k,a,m]of[['position',p,3],['normal',n,3],['uv',u,2]])o.setAttribute(k,new THREE.Float32BufferAttribute(a,m));const m=new THREE.Mesh(o,LC.gk.hedgeM);m.name=name;m.castShadow=m.receiveShadow=true;if(NP)m.userData.foliage=F;world.add(m)};
LC.leafy(P.HEDGES,P.BALLS.map(p=>[...p,1.05,.5]),'COS hedges');for(const[a,b,h1]of P.HEDGES){const[E,l]=seg(a,b);ctx.solid(RC(0,l,-.28,.28).map(q=>E.at(...q)),[],0,h1,'',{})}
const w=mkT([0,0],0);pl('Athletic track: finish line',G,[-41,-50],[-41,20]);pl('Athletic track: gate to COS',G,[40,-48],[58,-52]);pl('Football ground',G,[0,-52],[0,20]);pl('Solar car park',G,[-64.8,-52],[-64.8,20]);pl('COS lawn',w,[-388,-60.4],[-352,-40]);
};
