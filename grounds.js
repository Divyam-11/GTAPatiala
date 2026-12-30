/* Paths, lake and drive, plus details inside the library and CSED, from nine photos sent by the user on 26 December 2026.
   Metres, x east, y north, z up. Lines of the red cycle track and the lake outline: OpenStreetMap.
   Seen in the photos: red two-way cycle track with white lines; shrub bed on the road side; grass strip with black lamp posts on concrete feet;
     cream walkway; granite bollards at the brick crossings; iron wind pump beside the SBI to Auditorium bend; red hut with maroon awnings,
     white bollards and joint-lined path below the Learning Centre deck; clipped round bushes on the admin drive; lake with stone kerb, reeds,
     grass mound, concrete arch, bench and a tall floating fountain; round slatted pods, planters and drum lamps in the library;
     timber-framed glass gallery, white acoustic boxes with a grille, poster stand and student trolley in CSED.
   Path behind CSED (photo of 26 December 2026, taken near x 543, y 141, looking west): brown paving with pale joints every 5 m, tiled and brick edges,
     red steel lantern pillars 2.85 m high about every 15 m on the CSED side, wire fence, saplings and shrubs on the other side, second path further north.
     CSED seen from there: terracotta north wall with long dark window bands, plain maroon east wall with one large window, pink ground-floor block with white doors.
   Estimated: widths, spacing, where the crossings fall, the hut's exact spot, the blue fence's length. */
(()=>{
const A0=[391,-71],B0=[420.6,-305],TA=Math.atan2(B0[1]-A0[1],B0[0]-A0[0]),TL=Math.hypot(B0[0]-A0[0],B0[1]-A0[1]);
const at=(u,v)=>[A0[0]+u*Math.cos(TA)-v*Math.sin(TA),A0[1]+u*Math.sin(TA)+v*Math.cos(TA)];/* u south from the Learning Centre, v east */
const RX=(a,b,c,d)=>[at(a,c),at(b,c),at(b,d),at(a,d)],CR=[[-3,19],[85,93],[155.5,168],[226,234]],SEG=[[19,85],[93,155.5],[168,226]];/* brick crossings; runs between them */
/* smooth curve through the map's points; sharp corners stay */
function smooth(P){const o=[],n=P.length,d=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),tan=i=>{if(!i||i===n-1)return[0,0];const a=P[i-1],b=P[i],c=P[i+1],l=d(a,b),m=d(b,c),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[(c[0]-b[0])/m,(c[1]-b[1])/m];if(u[0]*v[0]+u[1]*v[1]<.55)return[0,0];const x=u[0]+v[0],y=u[1]+v[1],q=Math.hypot(x,y);return[x/q,y/q]};
 for(let i=0;i<n-1;i++){const a=P[i],b=P[i+1],l=d(a,b),A=tan(i),B=tan(i+1),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],s=A[0]||A[1]?A:e,t=B[0]||B[1]?B:e,k=Math.max(1,Math.ceil(l/2));for(let j=0;j<k;j++){const x=j/k,h1=2*x**3-3*x*x+1,h2=x**3-2*x*x+x,h3=-2*x**3+3*x*x,h4=x**3-x*x;o.push(j?[0,1].map(q=>h1*a[q]+h2*l*s[q]+h3*b[q]+h4*l*t[q]):a)}}o.push(P[n-1]);return o}
/* point and left normal at distance d along a line, moved o to the left */
function along(P){const route=RoadCurves.get(P);if(route)return route;const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const f=(d,o=0)=>{let i=1;while(i<P.length-1&&L[i]<d)i++;const a=P[i-1],b=P[i],l=L[i]-L[i-1]||1,t=(d-L[i-1])/l,x=(b[0]-a[0])/l,y=(b[1]-a[1])/l;return[a[0]+(b[0]-a[0])*t-y*o,a[1]+(b[1]-a[1])*t+x*o,Math.atan2(y,x)]};f.len=L.at(-1);return f}
const S2A=smooth([[411,-231],[416,-232],[423,-236],[433,-240],[442,-242],[448,-243],[457,-242],[465,-243],[468,-246],[478,-255],[484,-260],[485,-264],[488,-283],[486,-286]]),sa=along(S2A);
const DRIVE=smooth([[515,-246],[583,-237],[596,-239],[600,-241],[614,-247],[642,-260]]),dr=along(DRIVE);
const band=(f,a,b,o0,o1)=>{const l=[],r=[];for(let d=a;d<=b;d+=2){l.push(f(d,o0).slice(0,2));r.unshift(f(d,o1).slice(0,2))}return[...l,...r]};
const MD=[65.4,-199.4],MR=12,ring=(c,r,n=24)=>[...Array(n)].map((_,i)=>[c[0]+Math.cos(i/n*6.2832)*r,c[1]+Math.sin(i/n*6.2832)*r]);
const DECK=[[419.5,-31],[418.7,-22],[412.8,22],[407,61]],LAWN=[[409.5,-25],[436,-25],[436,-4],[430,16],[411,20]];
const BK=smooth([[600,141],[540,141],[524,141],[424,140],[352,140],[342,139],[309,134],[299,123],[290,120.9],[281.6,120.2]]),bk=along(BK),BK2=smooth([[519,149],[472,149],[424,149],[375,148],[342,148],[335,146.6],[329.5,142.5],[326.5,136.8]]),b2=along(BK2);
const step=(a,b,s,f)=>{const o=[];for(let d=a;d<b;d+=s)o.push(f(d));return o};
window.GROUNDS_PLAN={BK,bk,BK2,b2,at,TA,TL,CR,SEG,S2A,sa,DRIVE,dr,MD,MR,DECK,smooth,along,
 pave:[band(bk,1,bk.len-1,2.2,-1.8),band(b2,1,b2.len-1,1.9,-1.9),RX(-3,234,4.4,7.7),...CR.map(([a,b])=>RX(a,b,-3.7,9)),band(sa,6,34,3.4,5.6)],keep:[ring(MD,MR-1),...SEG.map(([a,b])=>RX(a,b,-3.7,-2))],
 clear:[[[340,112],[400,113],[520,101],[562,100],[562,146],[522,155],[340,155]],RX(-4,235,-4.3,9),band(sa,0,sa.len,-3.6,9),LAWN,band(dr,60,dr.len,-13,6),ring(MD,MR+2)],
 trees:[...SEG.flatMap(([a,b])=>step(a+4,b-2,11,d=>[...at(d===45?40.5:d===56?62:d,10.4+d%3*.5),.56+d%5*.03,0])/* two trees stand clear of C Block's west end, as in the July 2025 photo */),...step(39,84,23,d=>[...at(d,-2.9),.26,0]),...step(104,150,21,d=>[...at(d,-2.9),.26,0]),
  ...step(5,60,13,d=>[...sa(d,-6.5-d%3).slice(0,2),.5,d%2?0:1]),...step(64,sa.len-4,11,d=>[...sa(d,7.4).slice(0,2),.5,0]),
  [433.5,-24.5,.62,0],[423.5,-25.5,.6,1],[436.5,2,.5,0],...[[425,8],[427.5,1],[429.5,-6],[431.8,-13],[434,-19]].map(p=>[...p,.17,1]),
  ...step(66,dr.len,6.5,d=>[...dr(d,-9.6).slice(0,2),.55,3])],
 shrubs:[...step(83,254,1.3,d=>[...bk(d,-2.3-d*7.3%1.5).slice(0,2),0]),...step(6,170,2.1,d=>[...b2(d,2.5+d*3.7%.8).slice(0,2),0])].concat(SEG.flatMap(([a,b])=>step(a+2,b,3.1,d=>[...at(d,-2.95),0]))),
 patch(C){for(const r of C.roads){const has=(x,y)=>r.p.some(p=>Math.hypot(p[0]-x,p[1]-y)<1.5);if(r.k==='footway'&&(has(309,134)&&has(424,140)||has(472,149)&&has(375,148)&&has(342,148)))r.redrawn=true}const OLD=[[417,-30],[416,-22],[410,22],[404,61]];for(const r of C.roads){r.p=r.p.map(p=>{const i=OLD.findIndex(o=>Math.hypot(o[0]-p[0],o[1]-p[1])<1.2);return i<0?p:DECK[i]});if(r.k==='cycleway'){r.p=smooth(r.p);r.w=3.8}}for(const b of C.buildings)if(/New hostel tower/.test(b.n||''))b.s='towerGrey';return this}};

window.GROUNDS=ctx=>{const{THREE,LC,C,T,solid,flat,triPoly,tex,canvas,world}=ctx,{frame,bx,bs,so,rail,q3,P3,poly,sign,put,M,flush}=LC.kit,PI=Math.PI,H2=PI/2,G=window.GROUNDS_PLAN,V=(x,y,z)=>new THREE.Vector3(x,y,z);
let seed=97;const hs=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},std=o=>new THREE.MeshStandardMaterial({roughness:.85,side:2,...o});
const speck=(s,base,cols,n,m=2.4)=>{const[c,g]=canvas(s);g.fillStyle=base;g.fillRect(0,0,s,s);for(let i=0;i<n;i++){g.globalAlpha=.5;g.fillStyle=cols[hs()*cols.length|0];g.fillRect(hs()*s,hs()*s,1+hs()*m,1+hs()*m)}g.globalAlpha=1;return[c,g]};
const G0=new THREE.Group();G0.name='grounds';world.add(G0);sign.to=G0;
const W0=frame(0,0,0),cyl=(m,x,y,z0,h,r0,r1=r0,n=12)=>{const g=new THREE.CylinderGeometry(r1,r0,h,n);g.translate(x,z0+h/2,-y);put(m,g)};
/* round bar between two points [x,y,z] */
const bar=(m,a,b,r=.03,n=6)=>{const p=V(a[0],a[2],-a[1]),q=V(b[0],b[2],-b[1]),d=q.clone().sub(p),g=new THREE.CylinderGeometry(r,r,d.length(),n);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));g.translate((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2);put(m,g)};
const lampM=std({color:0xfff3d8,emissive:0xffd9a0,emissiveIntensity:0});
Object.assign(M,{ggran:[std({map:tex(speck(256,'#a9a8a4',['#6f6e6b','#d6d5d0','#8b8a86','#c2c0ba'],9000)[0]),roughness:.7}),.8],gblk:[std({color:0x26282b,roughness:.5,metalness:.4}),1],gfoot:[std({color:0x9d9a92}),1],glamp:[lampM,1],gwhite:[std({color:0xecebe6}),1],gyel:[std({color:0xc98a1c,roughness:.6}),1],gred:[std({color:0x8d2f2c}),1],gmar:[std({color:0x5a2630,roughness:.6}),1],
 gleaf:[std({map:tex(speck(256,'#2f4a20',['#4d7030','#1f3315','#5f8439','#273d1a'],7000,5)[0]),roughness:1}),1.2],greed:[std({color:0x5d8033,roughness:1}),1],gplum:[std({color:0x5b3036,roughness:1}),1],gcope:[std({map:tex(speck(256,'#b98478',['#a06d62','#cf9d90','#8f5f56'],3500)[0])}),1.4],gconc:[std({color:0xc9c5ba}),1],gcone:[std({color:0xe0491d,roughness:.6}),1],gblue:[std({color:0x2b6fa8,roughness:.5,metalness:.2}),1],
 gwal:[std({color:0x80604a,roughness:.6}),1.5],gwald:[std({color:0x54402f,roughness:.7}),1],gpot:[std({color:0xb01f1c,roughness:.5}),1],gfern:[std({color:0x467631,roughness:.64,side:THREE.DoubleSide}),1],gdrum:[std({color:0xb9bab8,roughness:.45,metalness:.4}),1],gcream:[std({color:0xe6ddc4,roughness:.6}),1],ggrn:[std({color:0x1f9a3a,roughness:.5}),1],gpur:[std({color:0xa9d3dc,roughness:.35}),1]});

/* ---------- ground layers ---------- */
const fm=(map,o={})=>new THREE.MeshStandardMaterial({map,roughness:.95,...o});
const redT=(()=>{const[c,g]=speck(512,'#c9544f',['#b8453f','#d86a62','#c04c46','#d9736c'],9000,3);g.globalAlpha=.16;g.strokeStyle='#7d2723';for(let i=0;i<5;i++){g.beginPath();g.moveTo(0,i*110+20);g.bezierCurveTo(170,i*110-14,340,i*110+50,512,i*110+20);g.stroke()}g.globalAlpha=1;return tex(c)})();
const creamT=(()=>{const[c,g]=canvas(512);for(let j=0;j<16;j++)for(let i=0;i<8;i++){const k=hs()*22|0,b=j===15;g.fillStyle=b?`rgb(${150+k},${92+k},${74+k})`:`rgb(${196+k},${172+k},${128+k})`;g.fillRect(i*64+(j&1)*32,j*32,62,30);if(j&1&&i===7)g.fillRect(0,j*32,30,30)}return tex(c)})();
const tactT=(()=>{const[c,g]=canvas(256);g.fillStyle='#d3a63c';g.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle='#e8c566';g.beginPath();g.arc(i*32+16,j*32+16,8,0,7);g.fill();g.strokeStyle='#9d7a26';g.lineWidth=1.5;g.stroke()}return tex(c)})();
const slabT=(()=>{const[c,g]=speck(512,'#a0645a',['#8f564d','#b2776c','#97605a','#a86a5f'],7000,3);g.strokeStyle='#7e4a43';g.lineWidth=2;for(let i=0;i<8;i++)g.strokeRect(i*64,-4,64,520);return tex(c)})();
const paleT=(()=>{const[c,g]=canvas(512);for(let j=0;j<16;j++)for(let i=0;i<8;i++){const k=176+hs()*26|0;g.fillStyle=`rgb(${k},${k-8},${k-24})`;g.fillRect(i*64+(j&1)*32,j*32,63,31);if(j&1&&i===7)g.fillRect(0,j*32,31,31)}return tex(c)})();
/* strip between two offsets of a line, from distance a to b */
const strip=(f,a,b,o0,o1,s=1.5)=>{const o=[],S=RoadCurves.cuts(f,a,b,[],s);for(let i=1;i<S.length;i++){const d=S[i-1],e=S[i],p=f(d,o0),q=f(e,o0),r=f(e,o1),t=f(d,o1);o.push(p,q,r,p,r,t)}return o.map(p=>[p[0],p[1]])};
const L={red:[],white:[],brick:[],cream:[],tact:[],soil:[],stone:[],slab:[],pale:[],hole:[]},cw=q=>{for(let i=0;i<q.length;i+=3){const[a,b,c]=[q[i],q[i+1],q[i+2]];if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0){q[i+1]=c;q[i+2]=b}}return q};
// lanes.js owns the complete cycle surface, including the flush crossing pads.
const TF=(d,o=0)=>{const p=G.at(d,o);return[p[0],p[1],G.TA]};
for(const[a,b]of G.CR)L.brick.push(...strip(TF,a,b,-3.97,9,20));
for(const[a,b]of G.SEG){L.cream.push(...strip(TF,a,b,4.7,7.4,20));L.soil.push(...strip(TF,a,b,-3.7,-2,20));for(const u of[a,b-1.2])L.tact.push(...strip(TF,u,u+1.2,4.7,7.4,20))}
// Leave the crossing clear through the full depth of the planted median.
const pumpBeds=[[14,81],[92,G.sa.len-5]].filter(([a,b])=>b>a);
for(const [a,b] of pumpBeds)L.soil.push(...strip(G.sa,a,b,-3.7,-2));
{const f=G.along(G.DECK);L.slab.push(...strip(f,0,f.len,-1.7,1.7));for(let d=3;d<f.len;d+=5)L.white.push(...strip(f,d,d+.09,-1.6,1.6));for(const s of[-1,1])L.stone.push(...strip(f,0,f.len,s*1.78-.1,s*1.78+.1));const h=G.along([[410,22],[432,24],[454,27]]);L.slab.push(...strip(h,1,h.len,-1.2,1.2));
 for(const[x,y,r]of[[424,-15.5,.55],[426.6,-17.5,.5],[421.4,-17,.6],[428.6,-20.4,.45]])for(let i=0;i<14;i++)L.hole.push([x,y],[x+Math.cos(i*.4488)*r,y+Math.sin(i*.4488)*r],[x+Math.cos(i*.4488+.4488)*r,y+Math.sin(i*.4488+.4488)*r])}
L.pale.push(...strip(G.dr,0,G.dr.len,-2.9,2.9));
const lay=(k,m,o,s)=>{m.name='g_'+k;flat(cw(L[k]),m,o,s)};
lay('pale',fm(paleT),-80.95,3.2);lay('soil',fm(T.dirt,{color:0x8a7260}),-80.45,3);lay('stone',fm(paleT,{color:0xd9d6cf}),-80.44,2);lay('red',fm(redT,{roughness:.8}),-80.4,4);lay('slab',fm(slabT),-80.38,4.8);lay('hole',new THREE.MeshStandardMaterial({color:0x4d8a72,roughness:.7}),-80.37,1);lay('white',new THREE.MeshStandardMaterial({color:0xefe9da,roughness:.9}),-80.35,1);
lay('brick',fm(T.paver,{color:0xb98f80}),-80.3,2.4);lay('cream',fm(creamT),-80.3,3.2);lay('tact',fm(tactT),-80.28,1.2);

/* loose hedge of leaf cards along a line */
const leafT=new THREE.TextureLoader().load('tex/spray.webp');leafT.flipY=false;leafT.colorSpace=THREE.SRGBColorSpace;const hedgeM=new THREE.MeshLambertMaterial({map:leafT,alphaTest:.34,side:2,color:0xa8c47c});hedgeM.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};const HG={p:[],n:[],u:[],rows:[]};
function hedge(f,a,b,o,h,w){for(let d=a;d<b-.1;d+=1){const p=f(d,o),q=f(Math.min(b,d+1),o);if(Math.hypot((p[0]+q[0])/2-391.3,(p[1]+q[1])/2+92.4)>2)HG.rows.push([p.slice(0,2),q.slice(0,2),(.35+h*.75)*(1+.08*Math.sin(d*.9)*Math.sin(d*.37)),2*w+.25])}for(let d=a;d<b;d+=.105){const c=f(d,o+(hs()-.5)*2*w),z=.2+Math.pow(hs(),.8)*h*(.75+.35*Math.sin(d*.9)*Math.sin(d*.37)),s=.2+hs()*.16,t=hs()*6.28,k=(hs()-.5)*1.5,X=[Math.cos(t)*s,0,Math.sin(t)*s],Y=[-Math.sin(t)*Math.sin(k)*s,Math.cos(k)*s,Math.cos(t)*Math.sin(k)*s],q=(i,j)=>[c[0]+X[0]*i+Y[0]*j,z+Y[1]*j,-c[1]+X[2]*i+Y[2]*j],P=[q(-1,-1),q(1,-1),q(1,1),q(-1,1)],U=[[0,0],[.5,0],[.5,.5],[0,.5]],e=[hs()<.5?0:.5,hs()<.5?0:.5];/* gap in front of the ONLY BICYCLE board (props.js) */if(Math.hypot(c[0]-391.3,c[1]+92.4)<2)continue;for(const i of[0,1,2,0,2,3]){HG.p.push(...P[i]);HG.n.push(X[0],.9,X[2]);HG.u.push(U[i][0]+e[0],U[i][1]+e[1])}}}

/* ---------- SBI to Learning Centre: bollards, lamp posts, bed, fence ---------- */
const lamps=[],bollard=(x,y,m='ggran',h=.92,r=.15)=>{PROP('P1',x,y,x*7,{h,s:1.1});so(W0,x,y,r*2,r*2,0,h)};
const post=(x,y,a)=>{const F=frame(x,y,a);PROP('L1',x,y,a,{h:4.05});so(F,0,0,.55,.55,0,4);lamps.push([x,y,a])};
for(const[a,b]of G.SEG){for(const[e,s]of[[a+.4,1],[b-.4,-1]]){for(const v of[-1.95,0,1.95])bollard(...G.at(e-s*.6,v));for(let k=0;k<4;k++)for(const v of[4.5,7.6])bollard(...G.at(e-s*.6+s*k*1.7,v))}
 for(let d=a+5;d<b-3;d+=9.5)post(...G.at(d,3.2),G.TA);
 for(let d=a+.4;d<b;d+=.16){const[x,y]=G.at(d,-2.15-hs()*.45);for(let j=0;j<2;j++){const t=hs()*6.28,h=.22+hs()*.16,w=.035,e=.1+hs()*.1;q3('gplum',[x-Math.sin(t)*.01,.09,-y-Math.cos(t)*.01],[x+Math.cos(t)*e*.5+Math.sin(t)*w,h*.8,-y-Math.sin(t)*e*.5+Math.cos(t)*w],[x+Math.cos(t)*e,h,-y-Math.sin(t)*e],[x+Math.cos(t)*e*.5-Math.sin(t)*w,h*.8,-y-Math.sin(t)*e*.5-Math.cos(t)*w])}}
 hedge(TF,a+.6,b-.6,-2.95,.95,.42)}
for(const [a,b] of pumpBeds)hedge(G.sa,a+1,b-1,-2.9,.8,.4);hedge(G.dr,66,G.dr.len-4,-4.1,.55,.6);hedge(G.dr,78,G.dr.len-6,4.2,.55,.5);
/* blue sheets round the guest house site: gone, the building is shown finished */

/* ---------- SBI to Auditorium: lamps with a disc head, wind pump ---------- */
const disc=(x,y)=>{PROP('L1',x,y,x,{h:3.85});so(W0,x,y,.3,.3,0,3.7);lamps.push([x,y,0])};
for(let d=16;d<G.sa.len-6;d+=13)disc(...G.sa(d,d>88?-3.35:-4.3));
{const[x,y]=G.sa(17,8.6),F=frame(x,y,-.35),p=(u,v,z)=>[...F.at(u,v),z],H=3.1,k=z=>.75*(1-z/H)+.13*(z/H);for(const a of[-1,1])for(const b of[-1,1])bar('gblk',p(a*k(0),b*k(0),0),p(a*k(H),b*k(H),H),.035);
 for(const[z,w]of[[.45,1.5],[1.5,2.4],[2.4,3]]){const q=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];bar('gblk',p(a[0]*k(z),a[1]*k(z),z),p(b[0]*k(z),b[1]*k(z),z),.022);bar('gblk',p(a[0]*k(z),a[1]*k(z),z),p(b[0]*k(w),b[1]*k(w),w),.016)}}
 bar('gblk',p(0,0,H),p(0,0,H+.55),.05);bar('gblk',p(-.7,0,H+.5),p(1.1,0,H+.5),.03);bx(F,'gyel',1.75,0,H+.1,1.5,.03,.8);bar('gblk',p(1,.03,H+.86),p(2.5,.03,H+.14),.018);
 for(let i=0;i<12;i++){const a=i/12*2*PI,c=Math.cos(a),s=Math.sin(a),C1=Math.cos(a+.2),S1=Math.sin(a+.2);q3('gyel',...[p(-.72,c*.35,H+.5+s*.35),p(-.66,C1*.35,H+.5+S1*.35),p(-.66,C1*1.05,H+.5+S1*1.05),p(-.74,c*1.05,H+.5+s*1.05)].map(P=>[P[0],P[2],-P[1]]))}for(const r of[.4,.95])for(let i=0;i<16;i++){const a=i*PI/8,b=a+PI/8;bar('gblk',p(-.7,Math.cos(a)*r,H+.5+Math.sin(a)*r),p(-.7,Math.cos(b)*r,H+.5+Math.sin(b)*r),.014,4)}so(F,0,0,1.4,1.4,0,3)}

/* ---------- lawn below the Learning Centre deck ---------- */
for(let i=0;i<14;i++){const t=i/16;cyl('ggran',426+12*t,12-40*t,0,.62,.2);so(W0,426+12*t,12-40*t,.4,.4,0,.62)}
for(const d of[14,28,42])disc(...G.along(G.DECK)(d,2.5));
{const F=frame(437.6,-15.6,.1);bs(F,'gred',3.4,4,0,6.8,8,3.1);bx(F,'gwhite',3.4,4,3.1,7.1,8.3,.16);bx(F,'gred',4.4,5.6,3.1,4.6,4.4,1.1);bx(F,'gwhite',4.4,5.6,4.2,4.9,4.7,.14);
 const aw=(E,x)=>{bx(E,'gwhite',x,-.03,1,1,.06,1.25);bx(E,'gblk',x,-.06,1.08,.84,.04,1.08);for(let i=0;i<5;i++){const a=i/5*H2,b=(i+1)/5*H2,q=(X,t)=>P3(E.at(X,-Math.sin(t)*.75),2.15+Math.cos(t)*.55);q3('gmar',q(x-.7,a),q(x+.7,a),q(x+.7,b),q(x-.7,b))}};for(const x of[2.1,4.1])aw(F.sub(0,8,-H2),x);aw(F.sub(0,0,0),2);aw(F.sub(0,0,0),4.4);
 const S=frame(432.4,-19.6,2.3);for(const u of[-.4,.4])bx(S,'gwhite',u,0,0,.05,.05,1.25);bx(S,'gwhite',0,0,.85,.95,.05,.5)}

/* ---------- admin drive: clipped bushes, cones ---------- */
const ball=(x,y,r)=>{const g=new THREE.SphereGeometry(r,20,14),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),k=1+.05*Math.sin(a*9+b*7)*Math.cos(c*8+b*5);p.setXYZ(i,a*k,b*k*.92,c*k)}g.computeVertexNormals();g.translate(x,r*.8,-y);put('gleaf',g);so(W0,x,y,r*1.5,r*1.5,0,r*1.6)};
for(let d=70,i=0;d<G.dr.len-4;d+=6.6,i++){ball(...G.dr(d,-4.7).slice(0,2),.95+hs()*.25);if(i%2&&d+3<G.dr.len-6)ball(...G.dr(d+3,4.9).slice(0,2),1+hs()*.3)}
for(const d of[72,91,110,G.dr.len-3]){const[x,y,a]=G.dr(d,6.4),F=frame(x,y,a);PROP('L3',x,y,a-Math.PI/2,{h:7.2});so(F,0,0,.45,.45,0,7);lamps.push([x,y,a])}
for(const o of[-1.8,-.6,.6,1.8]){const[x,y]=G.dr(62,o);cyl('gcone',x,y,.03,.62,.15,.03);bx(W0,'gcone',x,y,0,.36,.36,.035);cyl('gwhite',x,y,.3,.12,.095,.075)}

/* the lake and everything round it: park.js */

/* ---------- library: pods, timber, planters, lamps, desks, blue skylight ---------- */
const F=LC.lib,Z1=8.5,st=(s,t)=>F.inv(...F.sub(41.6,22.9,-.27).at(s,t));
const pod=(E,u,v,z,h,face)=>{const r=2.3,n=34;for(let i=0;i<n;i++){const a=face+.42+i/(n-1)*(2*PI-.84),B=E.sub(u+Math.cos(a)*r,v+Math.sin(a)*r,a);bx(B,'gwal',0,0,z,.22,.07,h);if(i<n-1&&i%2===0){const b=a+(2*PI-.84)/(n-1)*2,q=(t,w)=>P3(E.at(u+Math.cos(t)*(r-.06),v+Math.sin(t)*(r-.06)),w);q3('gpur',q(a,z+.9),q(b,z+.9),q(b,z+h-.5),q(a,z+h-.5));q3('gwald',q(a,z),q(b,z),q(b,z+.9),q(a,z+.9))}}
 for(let i=0;i<24;i++){const a=i/24*2*PI,b=a+PI/12,q=(R,t,w)=>P3(E.at(u+Math.cos(t)*R,v+Math.sin(t)*R),w);q3('gwal',q(r+.16,a,z+h),q(r+.16,b,z+h),q(r+.16,b,z+h+.32),q(r+.16,a,z+h+.32));q3('gwald',q(0,a,z+h+.32),q(r+.16,a,z+h+.32),q(r+.16,b,z+h+.32),q(0,b,z+h+.32));q3('gwald',q(0,a,z+h),q(r+.16,a,z+h),q(r+.16,b,z+h),q(0,b,z+h))}
 const D=E.sub(u+Math.cos(face)*(r-.05),v+Math.sin(face)*(r-.05),face+H2);bx(D,'oak',0,0,z,1.05,.07,2.25);bx(D,'gblue',0,-.05,z+1.5,.5,.02,.2);bx(D,'gwal',0,0,z+2.25,1.7,.1,h-2.25);for(const s of[-1,1])bx(D,'gpur',s*.68,0,z,.28,.05,2.25);
 solid([...Array(12)].map((_,i)=>E.at(u+Math.cos(i*PI/6)*(r+.1),v+Math.sin(i*PI/6)*(r+.1))),[],z,z+h+.3,'')};
LC.podAt={g:[62.5,13.4],f:[33,14.2]};pod(F,...LC.podAt.g,0,3.3,2.6);pod(F,...LC.podAt.f,Z1,3.1,.5);
{const W=F.sub(11,.62,0),l=57.6;bx(W,'gwald',l/2,.02,0,l,.06,7.3);for(let x=.15;x<l;x+=.3)bx(W,'gwal',x,.08,.05,.13,.08,7.2);so(W,l/2,.04,l,.2,0,7.3);
 const pot=(u,v,z)=>{const p=F.at(u,v);cyl('gpot',p[0],p[1],z,.42,.15,.21,28);
 cyl('gwald',p[0],p[1],z+.419,.005,.192,.192,28);
 const rim=new THREE.TorusGeometry(.202,.011,6,28);
 put('gpot',rim.rotateX(Math.PI/2).translate(p[0],z+.423,-p[1]));for(let i=0;i<13;i++){const a=i*2.4,h=.45+hs()*.5,r=.12+hs()*.2,q=(d,w,y)=>[p[0]+Math.cos(a)*d-Math.sin(a)*w,z+y,-(p[1]+Math.sin(a)*d+Math.cos(a)*w)];const leaf=(t,k)=>q(.025+r*1.24*t*t,k*.077*Math.sin(Math.PI*t)**.72,.39+h*(1.6*t-.94*t*t)+Math.abs(k)*.023*Math.sin(Math.PI*t));
 for(let j=0;j<7;j++)for(const k of [-1,0])q3('gfern',leaf(j/7,k),leaf(j/7,k+1),leaf((j+1)/7,k+1),leaf((j+1)/7,k))}};
 for(let s=3;s<27;s+=3.4)pot(...st(s,-2.95),Z1);
 /* drum lamps hung under the first-floor edge */for(let s=2;s<28;s+=5.2)for(const t of[-3.4,5.3]){const p=F.at(...st(s,t));cyl('gblk',p[0],p[1],6.6,.9,.012,.012,4);const a=F.at(...st(s,.8)),d=Math.hypot(a[0]-p[0],a[1]-p[1]),k=.32/d,g=[p[0]+(a[0]-p[0])*k,p[1]+(a[1]-p[1])*k,6.05];bar('gdrum',[p[0],p[1],6.55],g,.2,14);bar('light',g,[g[0]+(a[0]-p[0])*k*.06,g[1]+(a[1]-p[1])*k*.06,6.02],.17,14)}
 /* carrels with a lit shelf, screen, notice, extinguisher */
 for(const u of[17,22.5,28]){bs(F,'gwald',u,16.6,0,4.6,.7,.74);bx(F,'gwald',u,16.88,.74,4.6,.08,.55);bx(F,'gwald',u,16.75,1.26,4.6,.34,.04);bx(F,'light',u,16.72,1.22,4.4,.05,.03)}
 bx(F,'dark',44,.86,3.2,1.5,.08,.88);bx(F,'screen',44,.91,3.24,1.4,.02,.8);for(const u of[28.5,48.4]){bx(F,'gpot',u+.55,8.2,Z1+.6,.16,.16,.5);bx(F,'gyel',u+.36,8.1,Z1+1.5,.03,.6,.7)}}
const tint=new THREE.MeshBasicMaterial({color:0x2fa3bf,transparent:true,opacity:.26,side:2,depthWrite:false});tint.name='blue skylight';
{const v=[st(0,-8),st(29,-8),st(29,4.5),st(0,4.5)],c=[0,1].map(k=>v.reduce((a,p)=>a+p[k]/4,0)),b=v.map(p=>[c[0]+(p[0]-c[0])*.86,c[1]+(p[1]-c[1])*.74]),P=[];for(let i=0;i<4;i++){const j=(i+1)%4,q=(p,z)=>{const k=[c[0]+(p[0]-c[0])*.985,c[1]+(p[1]-c[1])*.985],w=F.at(...k);return[w[0],z,-w[1]]},A=q(v[i],23),B=q(v[j],23),D=q(b[j],30.5),E=q(b[i],30.5);P.push(...A,...B,...D,...A,...D,...E)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const o=new THREE.Mesh(g,tint);o.renderOrder=4;G0.add(o)}

/* ---------- CSED: glazed gallery, acoustic boxes, open-day stand ---------- */
{const K=LC.cs,Z=8.5,a=15,b=48,n=24,w=(b-a)/n,v=-11.78;bx(K,'timber',(a+b)/2,v,Z-.22,b-a+.2,.2,.26);bx(K,'timber',(a+b)/2,v,12.02,b-a+.2,.16,.16);for(let i=0;i<=n;i++)bx(K,'timber',a+i*w,v,Z,.1,.16,3.55);bx(K,'glass',(a+b)/2,v+.03,Z+.04,b-a,.02,3.95);so(K,(a+b)/2,v,b-a,.12,Z,12.1);
 const ac=(()=>{const[c,g]=canvas(512);g.fillStyle='#e9e8e4';g.fillRect(0,0,512,512);g.fillStyle='#77787a';for(let j=0;j<32;j++)for(let i=0;i<32;i++)if(hs()<.8){g.beginPath();g.ellipse(i*16+8+(j&1)*8,j*16+8,4.6,1.8,(hs()-.5)*.6,0,7);g.fill()}return tex(c)})();M.gacou=[std({map:ac}),1.6];
 for(const[p,q]of[[15.1,22.5],[24,31.4],[35.6,40],[41.6,48]]){bx(K,'gacou',(p+q)/2,-9.55,4.15,q-p,2,1.75);const l=(q-p)*.82,m=p+l/2+.02;bx(K,'gblk',m,-10.56,4.8,l,.03,.44);for(let i=0;i<6;i++)bx(K,'metal',m,-10.585,4.84+i*.066,l,.03,.018);bx(K,'light',(p+q)/2,-10.2,4.12,2.2,.12,.03);so(K,(p+q)/2,-9.55,q-p,2,4.15,5.9)}
 const pt=(()=>{const[c,g]=canvas(512,1100);g.fillStyle='#eef2f8';g.fillRect(0,0,512,1100);g.fillStyle='#2b3f78';g.fillRect(0,0,512,26);g.fillStyle='#b3261e';g.font='bold 34px Arial';g.textAlign='center';g.fillText('Capstone Project',256,72);g.strokeStyle='#7a869c';g.lineWidth=3;const B=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x-w/2,y-h/2,w,h);g.fillStyle='#333';g.globalAlpha=.5;for(let k=-1;k<2;k++)g.fillRect(x-w*.35,y+k*h*.25-2,w*.7,3);g.globalAlpha=1};const l=(x,y,X,Y)=>{g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};l(256,110,256,640);for(const y of[190,300,410,520])for(const s of[-1,1])l(256,y,256+s*130,y);B(256,130,80,50,'#f0b04a');for(const[y,f]of[[190,'#d8743c'],[300,'#5a8fd0'],[410,'#e6964a'],[520,'#5fae7a']]){B(256,y,90,46,f);for(const s of[-1,1])B(256+s*140,y,84,46,'#c9d6ec')}for(const y of[720,820])for(let i=0;i<4;i++)B(80+i*117,y,86,56,'#f2cf5b');for(let i=0;i<6;i++)B(110+i%3*146,930+(i/3|0)*70,60,44,['#8a63b8','#3f9bd8','#d85a5a'][i%3]);return tex(c)})();
 const E=K.sub(27,-13.6,.08);bx(E,'gdrum',0,0,0,1.1,.26,.1);const p=(x,z)=>P3(E.at(x,-.02),z),po=new THREE.Mesh(new THREE.PlaneGeometry(1,2.05),new THREE.MeshStandardMaterial({map:pt,roughness:.6,side:2}));const w0=E.at(0,-.03);po.position.set(w0[0],1.12,-w0[1]);po.rotation.y=E.A;po.name='poster';po.castShadow=true;G0.add(po);bx(E,'gdrum',0,0,2.13,1.02,.05,.05);so(E,0,0,1.1,.26,0,2.1);
 const R=K.sub(30,-13.9,-.1),r=(x,y,z)=>[...R.at(x,y),z];for(const y of[-.3,.3]){bar('gcream',r(-.75,y,.95),r(.75,y,.95),.03);bar('gcream',r(-.6,y,.45),r(.6,y,.45),.03);for(const x of[-.6,.6])bar('gcream',r(x,y,.28),r(x,y,.95),.03)}for(const x of[-.75,.75])bar('gcream',r(x,-.3,.95),r(x,.3,.95),.03);bx(R,'gcream',0,0,.96,1.5,.62,.03);
 for(const[x,m]of[[-.6,'ggrn'],[.6,'gpot']])for(const s of[-1,1]){const o=r(x,s*.36,.28);bar('gblk',r(x,s*.34,.28),r(x,s*.41,.28),.28,20);bar(m,r(x,s*.335,.28),r(x,s*.42,.28),.22,20);bar('gblk',r(x,s*.33,.28),r(x,s*.43,.28),.05,8)}
 bx(R,'gdrum',.05,0,.99,.36,.3,.3);bx(R,'gblue',.05,0,1.29,.4,.34,.06);bx(R,'gwhite',-.45,.05,.99,.25,.2,.12);bx(R,'gblk',.5,0,.99,.3,.22,.08);so(R,0,0,1.6,.85,0,1.3);
 const X=K.sub(32.3,-13.8,.05);bx(X,'white',0,0,.74,1.7,.75,.05);for(const x of[-.7,.7])for(const y of[-.28,.28])bx(X,'oak',x,y,0,.06,.06,.74);for(let i=0;i<9;i++)bx(X,['gblk','gblue','gdrum','gpot'][i%4],-.6+i*.15,(i%3-1)*.17,.79,.1,.12,.05+hs()*.1);so(X,0,0,1.7,.75,0,.9)}

/* ---------- sunset colours: blue overhead, lilac, pink, orange at the horizon; only while the sun is low ---------- */
const dusk=new THREE.Mesh(new THREE.SphereGeometry(3000,32,24),new THREE.ShaderMaterial({side:THREE.BackSide,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,depthTest:false,depthWrite:false,fog:false,uniforms:{w:{value:0}},vertexShader:'varying vec3 q;void main(){q=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float w;varying vec3 q;void main(){float h=normalize(q).y;vec3 c=mix(vec3(.95,.36,.12),vec3(.9,.38,.3),smoothstep(0.,.13,h));c=mix(c,vec3(.62,.36,.56),smoothstep(.1,.28,h));c=mix(c,vec3(.2,.24,.62),smoothstep(.24,.5,h));c=mix(c,vec3(.1,.15,.46),smoothstep(.5,1.,h));gl_FragColor=vec4(c,w*mix(.86,.62,smoothstep(.2,.7,h)));}'}));dusk.name='sunset sky';dusk.renderOrder=-99;dusk.frustumCulled=false;dusk.visible=false;world.add(dusk);

/* ---------- path behind CSED ---------- */
const lantM=(()=>{const[c,g]=canvas(128,160),[d,e]=canvas(128,160);for(const q of[g,e]){q.fillStyle='#1d0f08';q.fillRect(0,0,128,160)}for(let j=0;j<6;j++)for(let i=0;i<14;i++){const k=hs(),y=j*26+4,w=9.2,h=22,f=q=>{q.beginPath();q.moveTo(i*w+hs()*2,y);q.lineTo(i*w+w-1,y);q.lineTo(i*w+w-1-hs()*3,y+h);q.lineTo(i*w+1,y+h);q.fill()};g.fillStyle=`hsl(${14+k*16} 72% ${42+k*14}%)`;f(g);e.fillStyle=`hsl(${3+k*20+j*3} 100% ${38+k*13+j*1.5}%)`;f(e)}return std({map:tex(c),emissiveMap:tex(d),emissive:0xffffff,emissiveIntensity:0,roughness:.5})})();
Object.assign(M,{glant:[lantM,1],gcort:[std({color:0x7c4030,roughness:.75}),1],gcortd:[std({color:0x4b241b,roughness:.8}),1],gterra:[std({color:0xa65a48,roughness:.9}),1],gmaroon:[std({color:0x5e2b29,roughness:.85}),1],gmaroonl:[std({color:0x743733,roughness:.88}),1],gband:[std({color:0x2a1a1c,roughness:.35,metalness:.1}),1],gdglass:[std({color:0x33424c,roughness:.12,metalness:.35}),1],gochre:[std({color:0xb98a2c}),1],gdoor:[std({color:0xd9d8d3,roughness:.6}),1]});
{const f=G.bk,h=G.b2,agg=[],joint=(q,a,b,w)=>{for(let d=a;d<b;d+=5)L2.push(...strip(q,d,d+.12,-w,w))},L2=[],tile=[],br=[];
 agg.push(...strip(f,0,f.len,-1.2,1.2),...strip(h,-0,h.len,-1.5,1.5));{const k=G.along([[524,141],[519,149]]);agg.push(...strip(k,0,k.len,-1.5,1.5))}
 joint(f,3,f.len,1.2);joint(h,2,h.len,1.5);tile.push(...strip(f,0,f.len,1.2,1.75));br.push(...strip(f,0,f.len,1.75,2.15),...strip(f,0,73.5,-1.7,-1.2),...strip(f,78.5,f.len,-1.7,-1.2),...strip(h,2,h.len,1.5,1.95),...strip(h,0,h.len,-1.95,-1.5));
 const T3=tex(speck(512,'#75605b',['#5d4a47','#8f7a73','#695350','#a08c84'],16000,2.2)[0]),add=(q,m,o,s,n)=>{m.name='g_'+n;flat(cw(q),m,o,s)};
 add(tile,fm(paleT,{color:0xe8ddd0}),-80.395,1.6,'edge tile');add(br,fm(T.paver,{color:0xe3b9a4}),-80.394,1.6,'edge brick');add(agg,fm(T3,{roughness:.9}),-80.39,2.4,'aggregate');add(L2,new THREE.MeshStandardMaterial({color:0xd8cfc6,roughness:.9}),-80.34,1,'joints');
 /* lantern pillars, from the user's two photos of 28 December 2026: pink sandstone, 2.9 m high, .57 m square; raised corner strips beside sunk panels in three stones,
    carved lattice of six rows, dark inside, lit from within at night, flat cap in two layers */
 const lat=(()=>{const[c,g]=canvas(256,400);g.fillStyle='#c4714f';g.fillRect(0,0,256,400);for(let i=0;i<1500;i++){g.globalAlpha=.1;g.fillStyle=i&1?'#7d3f31':'#e0a48c';g.fillRect(i*37%256,i*91%400,3,2)}g.globalAlpha=1;g.globalCompositeOperation='destination-out';
   for(let j=0;j<6;j++){const y=12+j*63.5,h=55;for(let i=0;i<7;i++){const x=9+i*34.4,l=(i+j)&1?0:8,r=(i+j)&1?8:0;g.beginPath();g.moveTo(x+l,y);g.lineTo(x+31-l,y);g.lineTo(x+31-r,y+h);g.lineTo(x+r,y+h);g.fill()}}
  const[d,q]=canvas(64,100),k=q.createLinearGradient(0,0,0,100);k.addColorStop(0,'#3d1a10');k.addColorStop(.7,'#6b3423');k.addColorStop(1,'#8a4a34');q.fillStyle=k;q.fillRect(0,0,64,100);const[f,p]=canvas(64,100),z=p.createLinearGradient(0,0,0,100);z.addColorStop(0,'#a8481a');z.addColorStop(1,'#ffc060');p.fillStyle=z;p.fillRect(0,0,64,100);
  return[std({map:tex(c),alphaTest:.5}),std({map:tex(d),emissiveMap:tex(f),emissive:0xffffff,emissiveIntensity:0})]})();
 const sandT=tex(speck(256,'#cb7857',['#bd6c4c','#d88b6a','#c57351','#d28362'],7000,2.4)[0]);
 Object.assign(M,{glat:[lat[0],0],glati:[lat[1],0],gsand:[std({map:sandT,roughness:.85}),1],gsandd:[std({map:sandT,color:0xb59a92,roughness:.9}),1]});
 const pillar=(x,y,a)=>{const F=frame(x,y,a),S=.285,D=2.05;const z1=2.75;void S;void D;window.PH('H02',x,y,a,{h:2.83});so(F,0,0,.57,.57,0,z1+.08);lamps.push([x,y,a])};
 for(let d=62.6-45.3;d<235;d+=15.1){const p=f(d,2.12);if([378,392,342].every(x=>Math.abs(p[0]-x)>1.8))pillar(...p)}
 for(let d=28;d<h.len-3;d+=30){const p=h(d,-2.5);pillar(...p)}
 /* wire fence with rusty posts */
 for(const[x0,x1]of[[519,425.6],[422.2,395],[389,381],[375,345]]){const a=600-x0,b=600-x1,n=Math.round((b-a)/5.1),P=[...Array(n+1)].map((_,i)=>f(a+(b-a)*i/n,2.75));P.forEach((p,i)=>{bx(frame(p[0],p[1],p[2]),'gcortd',0,0,0,.06,.06,1.02);if(!i)return;const q=P[i-1];for(const z of[.25,.5,.75,.95])bar('gdrum',[q[0],q[1],z],[p[0],p[1],z],.006,3);const l=Math.hypot(p[0]-q[0],p[1]-q[1]),E=frame(q[0],q[1],Math.atan2(p[1]-q[1],p[0]-q[0]));so(E,l/2,0,l,.08,0,1)})}
 bx(W0,'gconc',526.4,137,0,1.1,1,.07);
 /* young trees: a thin stem that forks into long bare branches with a tuft of feathery leaves */
 const leaflet=(m,b,d,s,w)=>{const e=[b[0]+d[0]*s,b[1]+d[1]*s,b[2]+d[2]*s],k=[-d[1]*w,d[0]*w,0],mid=[b[0]+d[0]*s*.5,b[1]+d[1]*s*.5,b[2]+d[2]*s*.5+.01],p=v=>[v[0],v[2],-v[1]];q3(m,p(b),p([mid[0]+k[0],mid[1]+k[1],mid[2]]),p(e),p([mid[0]-k[0],mid[1]-k[1],mid[2]]))};
 const tuft=(c,r)=>{const n=6;for(let i=0;i<n;i++){const a=i/n*6.283+hs(),up=.35+hs()*.35,l=r*(.75+hs()*.4),pt=t=>[c[0]+Math.cos(a)*l*t,c[1]+Math.sin(a)*l*t,c[2]+l*(up*t-.75*t*t)];for(let j=0;j<4;j++)bar('gfern',pt(j/4),pt((j+1)/4),.006,3);for(let j=1;j<=8;j++){const t=j/8.2,b=pt(t),s=r*.3*Math.sin(Math.PI*(.18+.76*t));for(const e of[-1,1]){const w=a+e*1.25;leaflet('gfern',b,[Math.cos(w),Math.sin(w),-.22],s,s*.17)}}}};
 const sapling=(x,y,h,s)=>{let p=[x,y,0];const z=h*(.42+hs()*.12);let q=[x+(hs()-.5)*.25,y+(hs()-.5)*.25,z];bar('gwald',p,q,.03,6);so(W0,x,y,.12,.12,0,z);const n=1+(hs()*2.4|0);if(hs()<.6)tuft(q,.55);for(let i=0;i<n;i++){const a=hs()*6.283,o=.5+hs()*.9;let b=q;for(let j=1;j<=4;j++){const t=j/4,c=[q[0]+Math.cos(a)*o*t**1.3,q[1]+Math.sin(a)*o*t**1.3,z+(h-z)*t*(i?.8:1)];bar('gwald',b,c,.02-.0035*j,5);b=c}if(hs()<s)tuft(b,.75+hs()*.35)}};
 sapling(515.6,144.3,5.8,.4);for(let d=92;d<252;d+=7.4)sapling(...f(d,-3-hs()*.7).slice(0,2),4.2+hs()*1.8,.85);for(let d=20;d<172;d+=11)sapling(...h(d,3+hs()*.6).slice(0,2),4+hs()*1.6,.85);for(const[x,y]of[[560,145.2],[569,144.8],[578,145.4]])sapling(x,y,4.6,.9);
 LC.gk={strip,cw,fm,speck,bar,cyl,pillar,sapling,tuft,hedgeM,T3,paleT,lamps}}

/* ---------- CSED from behind ---------- */
{const near=(P,x,y)=>P.reduce((m,p)=>Math.hypot(p[0]-x,p[1]-y)<Math.hypot(m[0]-x,m[1]-y)?p:m),Q=C.parts[0],nw=near(Q,293.7,96.1),ne=near(Q,367.8,106.5),se=near(Q,371.9,76.8),pc=near(C.podium,394,110),pe=near(C.podium,516,95),pd=near(C.podium,368,107),
 wall=(a,b)=>[frame(a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0])),Math.hypot(b[0]-a[0],b[1]-a[1])];/* outside is -v */
 const doors=i=>LC.doors[0].filter(d=>d[0]===i).map(d=>[d[1],d[2]+.35,d[3],d[4]+1.6]),face=(F,m,t0,t1,z0,z1,v0,v1,D=[])=>{for(const[a,b,c,d]of LC.pieces(t1,z0,z1,D)){const s=Math.max(a,t0);if(b-s>.03)bx(F,m,(s+b)/2,(v0+v1)/2,c,b-s,Math.abs(v1-v0),d-c)}};
 const band=(F,t0,t1,z0,z1,D,st=1.5)=>{face(F,'gband',t0,t1,z0,z1,-.05,.0,D);const hit=(t,z)=>D.some(d=>Math.abs(t-d[0])<d[1]&&z<d[3]);for(let t=t0;t<=t1+.01;t+=st)if(!hit(t,z0))bx(F,'gblk',t,-.08,z0,.05,.06,z1-z0);face(F,'gblk',t0,t1,z0+(z1-z0)*.52,z0+(z1-z0)*.52+.08,-.12,-.05,D)};
 /* north wall */
 const[N,l]=wall(ne,nw),Dn=doors(4),B=[...[...LC.csBands].reverse(),[5.4,8.1]];/* one row per floor, first to fifth; plain wall above, as in the user's photo */let z=33.12;for(const[a,b]of B){face(N,'gterra',0,l,b,z,-.3,0,Dn);z=a;face(N,'gterra',0,.5,a,b,-.3,0,Dn);face(N,'gterra',l-.6,l,a,b,-.3,0,Dn);const ps=a>9?(a<20&&a>12?[l-6]:[]):[28];let s=.5;for(const p of[...ps,null]){const e=p??l-.6;band(N,s,e,a,b,Dn);if(p!==null){face(N,'gterra',p,p+1.1,a,b,-.3,0,Dn);s=p+1.1}}}
 face(N,'gterra',0,l,4.2,z,-.3,0,Dn);face(N,'gterra',0,l,0,.5,-.3,0,Dn);band(N,0,l,.5,4.2,Dn,1.25);for(let t=.2;t<l;t+=5)if(!Dn.some(d=>Math.abs(t-d[0])<d[1]+.2))bx(N,'gterra',t,-.2,0,.4,.4,4.2);
 /* east wall, above the deck */
 const[E,le]=wall(se,ne),De=[...doors(3),[le-16.7,1.8,12.4,17.3],[le-10,.55,15.5,16.8]];face(E,'gmaroon',0,le+.3,17.5,33.12,-.22,0,De);face(E,'gmaroonl',0,le+.3,9.5,17.5,-.22,0,De);face(E,'gmaroonl',0,le+.3,8.5,9.5,-.2,0,De);for(let k=18.93;k<32;k+=1.532)face(E,'gband',0,le,k,k+.035,-.235,-.2);
 bx(E,'gdglass',le-16.7,-.04,12.4,3.6,.06,4.9);for(const k of[12.4,13.6,14.8,16,17.24])bx(E,'gblk',le-16.7,-.09,k,3.6,.05,.06);bx(E,'gband',le-10,-.04,15.5,1.1,.06,1.3);bx(E,'glamp',le+.05,-.35,32.7,.5,.3,.25);
 /* ground block under the deck: side towards CSED, then the front along the ramp */
 const top=x=>{const P=window.DEANS_PLAN;return P.deck((x-P.O[0])*Math.cos(P.A)+(110.1-(x-393.7)*.1241-P.O[1])*Math.sin(P.A))+1},O=.32,[S,ls]=wall(pc,pd),open=[[7.65,6.65,0,7.3]]/* open over the whole passage: the user's clip 10, 28 December 2026 */;for(const[a,b,c,d]of LC.pieces(ls+.3,0,9.5,[...open,[21.2,6.1,.5,4.2],[21.2,6.1,5.6,8.3]])){bx(S,'gterra',(a+b)/2,-O/2,c,b-a,O,d-c);if(c<3)so(S,(a+b)/2,-O/2,b-a,O,c,d)}
 band(S,15.1,27,5.6,8.3,[]);band(S,15.1,27,.5,4.2,[],1.25);so(S,21,-.1,12,.2,0,8.3);
 const[R0,lr]=wall(pe,pc),xs=t=>R0.at(t,0)[0],t0=lr-62;for(let t=t0;t<lr;t+=2){const e=Math.min(lr,t+2),z0=top(xs(t)),z1=top(xs(e)),q=(u,v,w)=>P3(R0.at(u,v),w);q3('gterra',q(t,-O,3.3),q(e,-O,3.3),q(e,-O,z1),q(t,-O,z0));q3('gterra',q(t,-O,z0),q(e,-O,z1),q(e,0,z1),q(t,0,z0))}
 const H=[];for(let t=lr-9;t>t0+4;t-=10.6)H.push([t,1.05,0,3.3],[t-2.9,.85,.12,3.3]);for(const[a,b,c,d]of LC.pieces(lr,0,3.3,H)){const s=Math.max(a,t0);if(b-s>.02)bx(R0,'gterra',(s+b)/2,-O/2,c,b-s,O,d-c)}so(R0,(t0+lr)/2,-O/2,lr-t0,O,0,3.3);bx(R0,'gterra',lr+O/2,-O/2,0,O,O,9.5);
 for(const[t,w,k]of H){if(k){bx(R0,'gdglass',t,-.1,.12,w*2,.05,3.18);bx(R0,'gblk',t,-.14,.12,.06,.05,3.18);bx(R0,'gblk',t,-.14,2.3,w*2,.05,.06)}else{bx(R0,'gdoor',t,-.1,0,w*2,.06,2.6);bx(R0,'gblk',t,-.14,0,.03,.02,2.6);bx(R0,'gband',t,-.1,2.6,w*2,.06,.7)}}}

/* ---------- finish ---------- */
{const g=new THREE.BufferGeometry();for(const[k,a,n]of[['position',HG.p,3],['normal',HG.n,3],['uv',HG.u,2]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,n));const o=new THREE.Mesh(g,hedgeM);o.name='hedges';o.castShadow=o.receiveShadow=true;if(window.PLANTS_DATA)o.userData.foliage={rows:HG.rows};G0.add(o)}
flush(G0);const day=LC.day;LC.day=(d,n)=>{day(d,n);{const w=Math.max(0,Math.min(1,(.8-d)*2.2))*(1-n);dusk.material.uniforms.w.value=w;dusk.visible=w>.01}lantM.emissiveIntensity=1.35*Math.max(0,Math.min(1,(.8-d)*2.2));M.glati[0].emissiveIntensity=1.5*Math.max(0,Math.min(1,(.8-d)*2.2));lampM.emissiveIntensity=2.6*n;tint.opacity=.1+.18*d};LC.grLamps=lamps;
const pl=(n,p,q,z=0,o={})=>LC.places.push({n,x:p[0],y:p[1],z,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),...o});
pl('SBI to Learning Centre road',G.at(161,3.2),G.at(120,2.6));pl('SBI to Learning Centre: red track',G.at(98,0),G.at(150,0));pl('SBI to Auditorium: red track',G.sa(4,0),G.sa(30,1));pl('Skywalk: view to Mechanical',[404.7,17.5],[434,-14],8.5);pl('Lantern path behind CSED',[543.4,140.7],[424,140.2]);pl('Main admin road',G.dr(G.dr.len-3,2),G.dr(60,1));
};
})();
