/* East side: TSLAS, Venture Lab, the lawns and paths between them, and the joining-up of loose path ends over the whole campus.
   Metres, x east, y north, z up. Local frames: T (TSLAS) u east along the south front, v north; V (Venture Lab) u along the portal, v into the building.
   Sources
     Outlines: OpenStreetMap, checked against the satellite view.
     TSLAS outside: the user's photo of the west end (passage, fin, raking end wall, bridge, kerbs), the wide photo on tslas.thapar.edu/admissions, the user's video still,
       visitors' photos of May 2025, Sep 2022, Nov 2021, Oct 2020, satellite view for widths. The photos without a top floor in the middle are older; the still and the satellite view show it.
     TSLAS rooms: photos on tslas.thapar.edu/life (opened 26 December 2026). Kept only rooms that belong to this building: art studio, gallery, music room, psychology lab, ACT computer lab,
       behavioural economics lab, classroom, Flavours Cafe, multi-purpose hall. Left out: library and lecture hall (Learning Centre), stock pictures and renderings. Which floor each room is on is inferred
       from the leaning columns and the view out of the windows. Pictures on the walls are our own.
     Venture Lab: visitors' photos of Nov and Oct 2026, the contractor's walkthrough video of June 2025 (ground plus four floors, white frame, atrium, black stair, blue brick drum).
     Lawns: the user's three photos of 26 December 2026 (brick road with grey bands, granite bollards, black bollard lights, joint-lined paths, floodlight mast, purple beds).
   Estimated: heights (scaled from the photos, about 5 percent), room layout where no photo exists, north faces, exact bed outlines. */
(()=>{
const mk=(O,A)=>{const c=Math.cos(A),s=Math.sin(A),at=(u,v)=>[O[0]+u*c-v*s,O[1]+u*s+v*c];return{O,A,at,P:L=>L.map(q=>at(...q))}},rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
const {smooth,along}=window.GROUNDS_PLAN,lerp=(T,v)=>{let i=1;while(i<T.length-1&&v>T[i][0])i++;const[a,b]=[T[i-1],T[i]];return a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0])};
const TS=mk([544.4,175.1],.1395),VL=mk([523,146.8],.1798),WS=[[0,0],[22.3,-11.2],[40,-9.4]],ES=[[0,21.24],[20.5,11.55],[40,13.2]],uw=v=>lerp(WS,v),ue=v=>lerp(ES,v);
const VO=[[0,0],[21.24,0],[11.55,20.5],[13.2,40],[-9.4,40],[-11.2,22.3]],DRUM=[[-13.9,28.2],[9.6,42.9]],circ=(c,r,n=20)=>[...Array(n)].map((_,i)=>[c[0]+Math.cos(i/n*6.2832)*r,c[1]+Math.sin(i/n*6.2832)*r]);
/* brick road and the joint-lined paths */
const BR=along(smooth([[597,92.5],[597,108],[598.2,124],[604,136.5],[615,143.6],[630.5,145.2]])),SR=along([[592,94.2],[612.4,95.4],[624.4,96]]),
 PATHS=[[[[517,96.8],[530,103],[549.9,113],[572,121],[594,129.5]],2.2],[[[521,88.2],[540,88.8],[559.4,90.9],[582.8,93.6],[594,94.4]],2.2],[[[613,150.4],[600,149.2],[561.7,149],[546.3,149.2],[545,148.7]],1.3],
  [[[561.7,149],[570.1,162],[577.9,168.2],[592.2,172.6],[603.2,173.3],[614.5,169.5],[618.1,164.9],[619.6,155.8],[619.4,147.5]],1.1],[[[530.7,141],[549.9,113]],1.3]].map(([p,w])=>({f:along(smooth(p)),w})),
 FOOT=[[517.6,83.4],[523.5,84.6],[524.5,99.5],[516,97.9],[516.3,95]],APRON=[[490,175],[499.6,176],[500.6,167.6],[507,165.6],[522.3,146],[519,141.5],[513,146],[504,159.5],[492,166]],TERR=[[519,141.5],[549,141.5],[549,150.5],[545.5,152.5],[522,148]];
const band=(f,a,b,o0,o1)=>{const l=[],r=[];for(let d=a;d<b+1;d+=2){const e=Math.min(d,b);l.push(f(e,o0).slice(0,2));r.unshift(f(e,o1).slice(0,2))}return[...l,...r]},step=(a,b,s,f)=>{const o=[];for(let d=a;d<b;d+=s)o.push(f(d));return o};
const LAWN=[[517,99],[524.5,99.5],[524,85],[560,91],[592,94],[592,128],[600,141],[612,151],[619,157],[614,170],[603,173.5],[585,171],[571,163],[562,150],[549,141.5],[424,139.5],[396,139.5],[396,113.5],[446,107.4],[505,100]],LAWN2=[[601,99],[622,100],[627.5,136],[616,139.6],[606,131],[602.5,120]],SOUTH=[[524,72],[570,79],[612,84.5],[612,91],[560,87.5],[524,83.5]];
const BEDA=[[543.5,121],[552,121.2],[561,124.6],[567.5,128.6],[566,131.6],[556,132.8],[545,131.6]],BEDB=[[571,136.6],[573.5,133.4],[584,130.4],[590.5,131.6],[592,134.4],[581,136.4]];
/* drives through the two open passages of TSLAS and the lane that joins them behind it */
const PSG=[[[17.2,-7.2],[22.6,-5.6],[22.6,28.4],[14.9,28.4],[14.9,1.4],[16.6,1.2]],[[77.6,-12.6],[80.4,-15.2],[82.9,-4],[83.6,1.2],[85.3,1.4],[85.3,28.4],[77.6,28.4]],rect(14.9,85.3,28.4,31.6)];
const HOLD={buildings:[]};
window.EAST_PLAN={PSG,TS,VL,uw,ue,VO,DRUM,circ,BR,SR,PATHS,LAWN,LAWN2,BEDA,BEDB,FOOT,APRON,TERR,rect,band,along,smooth,pads:[],aprons:[],
 keep:[TS.P(rect(-1,101,-1,29)),TS.P(rect(39,55,-7.6,6)),VL.P(VO),...DRUM.map(c=>VL.P(circ(c,4))),VL.P(rect(-1.5,22,-2.4,1)),BEDA,BEDB],
 pave:[band(BR,0,BR.len,-4.2,10.4),band(SR,0,SR.len,-3.3,3.3),...PATHS.map(({f,w})=>band(f,0,f.len,-w-.2,w+.2)),FOOT,APRON,TERR,TS.P(rect(38,56,-.9,2.4)),...PSG.map(q=>TS.P(q))],
 clear:[[[540,141],[643,140],[657,216],[535,208]],LAWN,LAWN2,SOUTH,TS.P(rect(-6,106,-16,34)),VL.P([[-6,-10],[27,-10],[17,21],[19,48],[-20,48],[-20,22]]),APRON],
 trees:[/* small clipped ashoka in front of the east block, as in the video still */...step(87,101,3.9,u=>[...TS.at(u,-3.2-Math.max(0,u-84)*.02),.2,1]),
  /* tall old trees south of the paths to the ramp */...step(527,612,8.3,x=>[x,80.5+(x-527)*.08+x*7%2,x*13%2<1?.8:.72,x*13%2<1?1:0]),...step(531,606,9.7,x=>[x,74.5+(x-527)*.09+x*5%2,.85,x*3%2<1?0:1]),
  /* ashoka rows north of the paths */...step(15,44,4.6,d=>along([[547,139],[540,126],[526,113],[514,105]])(d,2.4)).concat(step(13,44,4.6,d=>along([[547,139],[540,126],[526,113],[514,105]])(d,-2.8))).filter(p=>{const f=PATHS[4].f;return step(0,f.len,1,d=>f(d)).every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>2.6)}).map(p=>[p[0],p[1],.36,1]),
  /* trees north of TSLAS and around the lawns */...step(4,98,9.5,u=>[...TS.at(u,33.5+u%3),.5,0]),[623,108,.6,0],[624.5,120,.55,0],[620,132,.5,0],
  ...[30,60].map(u=>[...TS.at(u,-7.9),.13,3]),...[[24.9,2.5],[28,3.4],[33.5,3],[66.5,3.2],[74.9,2.5]].map(p=>[...TS.at(...p),.1,3])],
 shrubs:[...step(26,38.6,3.1,u=>[...TS.at(u,4.3),0]),...step(57,75,3.1,u=>[...TS.at(u,4.3),0])],
 patch(C){const set=(n,o)=>{const b=C.buildings.find(b=>b.n.startsWith(n));Object.assign(b,o);return b};
  const t=set('TSLAS',{s:'east',l:3,o:[...TS.P([[0,-.4],[16,-.4],[16,5.4],[83.4,5.4],[83.4,-.4],[100.2,-.4],[100.2,28.3],[0,28.3]])],h:[]}),p=TS.at(47,-22);t.spot={x:p[0],y:p[1],z:0,yaw:.1395};
  const v=set('Venture Lab',{s:'east',l:5,o:VL.P(VO),h:[]}),q=VL.at(24,-17),m=VL.at(9,4);v.spot={x:q[0],y:q[1],z:0,yaw:Math.atan2(-(m[0]-q[0]),m[1]-q[1])};
  joinEnds(C,this);return this}};

/* Every path must lead somewhere. Ends that stop in the open are carried on to the next path or the nearest door; where nothing is near, a road gets a turning circle and a footpath a small round sitting place. */
function joinEnds(C,E){
 const seg=(P,x,y,cl)=>{let b=[1e9];for(let i=0;i<P.length-(cl?0:1);i++){const p=P[i],q=P[(i+1)%P.length],dx=q[0]-p[0],dy=q[1]-p[1],t=Math.max(0,Math.min(1,((x-p[0])*dx+(y-p[1])*dy)/(dx*dx+dy*dy||1))),X=p[0]+dx*t,Y=p[1]+dy*t,d=Math.hypot(x-X,y-Y);if(d<b[0])b=[d,X,Y]}return b};
 const inp=(x,y,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
 const plans=['ADMIN_PLAN','HOSTEL_PLAN','HOSTELN_PLAN','BLOCKS_PLAN','LAUNCH_PLAN','GROUNDS_PLAN','HOSTELS_PLAN','LANDMARKS_PLAN','ROADS_PLAN','EAST_PLAN'].filter(k=>window[k]).map(k=>window[k]),pave=plans.flatMap(p=>[...(p.pave||[]),...(p.fore?[p.fore]:[])]).filter(Boolean),near=(P,x,y)=>inp(x,y,P)?[0,x,y]:seg(P,x,y,1);
 const manual=[[578.1,44.8,[[590,46],[601,45.5]]],[488.8,172.1,[[493,170.5],[498,171]]],[623.2,181.9,[[621.3,174.2]]]];
 for(const[x,y,q]of manual)for(const r of C.roads){const a=r.p[0],b=r.p.at(-1);if(Math.hypot(a[0]-x,a[1]-y)<.5)r.p.unshift(...q.slice().reverse());else if(Math.hypot(b[0]-x,b[1]-y)<.5)r.p.push(...q)}
 const ends=[];for(const r of C.roads)if(!r.redrawn&&r.k!=='track')for(const n of[0,1]){const[x,y]=n?r.p.at(-1):r.p[0];if(!inp(x,y,C.boundary)||seg(C.boundary,x,y,1)[0]<6)continue;
  let touch=false,best=[1e9];const hit=(d,m)=>{if(d[0]<=m)touch=true;return d},own=n?r.p.slice(0,-3):r.p.slice(3);if(own.length>1)hit(seg(own,x,y),r.w/2+.5);
  for(const P of pave){const d=hit(near(P,x,y),.4);if(d[0]<best[0])best=[...d,'pave']}for(const P of[C.podium]){const d=hit(near(P,x,y),1.2);if(d[0]<best[0])best=[...d,'wall']}
  for(const a of C.areas)if(!/^(grass|park|construction|fete|water)$/.test(a.k))hit(near(a.p,x,y),1);
  for(const b of C.buildings){const d=hit(near(b.o,x,y),1.3);if(d[0]<best[0])best=[...d,'wall']}
  for(const q of C.roads)if(q!==r){const d=hit(seg(q.p,x,y),q.w/2+.4);if(d[0]-q.w/2<best[0])best=[...d,'road']}
  if(!touch)ends.push([r,n,x,y,best])}
 for(const[r,n,x,y,[d,X,Y,k]]of ends){const foot=r.w<4,lim=foot?12:14,i=n?r.p.length:0;
  if(d<=lim){const s=k==='wall'?Math.max(0,1-.5/d):1,p=[x+(X-x)*s,y+(Y-y)*s];r.p.splice(i,0,p);if(k==='wall'&&!foot)E.pads.push([x+(X-x)*Math.max(0,1-4/d),y+(Y-y)*Math.max(0,1-4/d),4.6,0])}
  else E.pads.push([x,y,foot?2.4:6.2,foot?1:2])}
 for(const[x,y,q]of E.pads)E.pave.push([...Array(20)].map((_,i)=>[x+Math.cos(i*.31416)*(q+.9),y+Math.sin(i*.31416)*(q+.9)]));
 E.joined=ends.map(([r,n,x,y,b])=>({k:r.k,at:[x,y],to:b[3],d:+b[0].toFixed(1)}))}
})();

window.EAST=ctx=>{const{THREE,LC,C,T,solid,flat,triPoly,tex,canvas,world}=ctx,{frame,bx,bs,so,rail,q3,flatP,P3,poly,sign,put,M,flush,flight,cafe}=LC.kit,{strip,cw,fm,speck,bar,cyl,hedgeM,T3,paleT,lamps}=LC.gk,PI=Math.PI,H2=PI/2,E0=window.EAST_PLAN,{rect}=E0;
let seed=211;const hs=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},std=o=>new THREE.MeshStandardMaterial({roughness:.85,side:2,...o});
const box=(F,m,a,b,c,d,z0,z1)=>bx(F,m,(a+b)/2,(c+d)/2,z0,b-a,d-c,z1-z0),block=(F,a,b,c,d,z0,z1)=>solid(poly(F,rect(a,b,c,d)),[],z0,z1,''),W0=frame(0,0,0),pt=(F,u,v,z)=>P3(F.at(u,v),z);
const wallF=(F,a,b)=>[F.sub(a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0])),Math.hypot(b[0]-a[0],b[1]-a[1])];/* wall frame from a to b, outside on the right (v<0) */
/* upright block on any outline; top height may vary */
const prism=(F,m,Q,z0,z1)=>{const f=typeof z1==='function'?z1:()=>z1;for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];q3(m,pt(F,...a,z0),pt(F,...b,z0),pt(F,...b,f(b)),pt(F,...a,f(a)))}flatP(m,poly(F,Q),[],z0,false);if(Q.length===4)q3(m,...Q.map(q=>pt(F,...q,f(q))));else flatP(m,poly(F,Q),[],f(Q[0]))};
const gT=new THREE.Group(),gV=new THREE.Group(),gL=new THREE.Group();gT.name='TSLAS';gV.name='Venture Lab';gL.name='east lawns';world.add(gT,gV,gL);

/* ---------- materials ---------- */
const stripes=(()=>{const[c,g]=canvas(512,64);let x=0;while(x<512){const w=6+hs()*22;g.fillStyle=['#8d8f90','#d9752b','#e2b13a','#efe6cf','#f4f3ef','#8d8f90','#c25a24'][hs()*7|0];g.fillRect(x,0,w,64);x+=w}return tex(c)})();
const ptile=(a,b,n,s=512)=>{const[c,g]=canvas(s);g.fillStyle=a;g.fillRect(0,0,s,s);g.strokeStyle=b;g.lineWidth=2;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*s/n,0);g.lineTo(i*s/n,s);g.moveTo(0,i*s/n);g.lineTo(s,i*s/n);g.stroke()}return tex(c)};
const screenT=(()=>{const[c,g]=canvas(512);g.fillStyle='#c9cdd0';g.fillRect(0,0,512,512);for(let j=0;j<32;j++)for(let i=0;i<16;i++){const x=i*32+(j&1)*16;g.fillStyle=hs()<.5?'#d9dcde':'#d2d6d9';g.fillRect(x+1,j*16+1,30,14);g.fillStyle='#8e959a';for(let k=0;k<4;k++){g.beginPath();g.ellipse(x+5+k*7.4,j*16+8,2.1,3.4,0,0,7);g.fill()}}return tex(c)})();
const drumT=(()=>{const[c,g]=canvas(512);g.fillStyle='#e8edf0';g.fillRect(0,0,512,512);for(let i=0;i<16;i++)for(let j=-1;j<5;j++){const l=30+hs()*13;g.fillStyle=`hsl(${212+hs()*8} ${58+hs()*14}% ${l}%)`;g.fillRect(i*32+2,j*120+(i&1)*60+2,28,116);g.globalAlpha=.25;g.fillStyle='#cfe4ff';g.fillRect(i*32+7,j*120+(i&1)*60+8,4,100);g.globalAlpha=1}return tex(c)})();
const kerbT=(()=>{const[c,g]=canvas(128,16);g.fillStyle='#f0efe9';g.fillRect(0,0,64,16);g.fillStyle='#1c1d1f';g.fillRect(64,0,64,16);return tex(c)})();
const glassy=(c,o,r=.05)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:.85,transparent:true,opacity:o,side:2,depthWrite:false});
Object.assign(M,{tred:[std({color:0xb04a34,roughness:.8}),1],tredd:[std({color:0x8f3526,roughness:.85}),1],tgl:[glassy(0x9fbcc8,.62),1],tgld:[glassy(0x46575a,.8,.04),1],tmul:[std({color:0xc3d2d4,roughness:.4,metalness:.4}),1],troof:[std({color:0x9b9a96,roughness:.95}),1],tsof:[std({color:0xe9e5dc}),1],tblind:[std({color:0x59646a}),1],tpv:[std({color:0x15233c,roughness:.2,metalness:.4}),1],twall:[std({color:0xf1efea,emissive:0x2a2926}),1],
 tfloor:[std({map:ptile('#b9bbba','#9a9d9d',2),roughness:.3}),1.2],tceil:[std({map:ptile('#f3f3f0','#cfcfca',2),emissive:0x4a4a47}),1.2],tstr:[std({map:stripes}),2],tgran:[std({color:0x2a2c2f,roughness:.35}),1],tblk:[std({color:0x1f2123,roughness:.5,metalness:.3}),1],twood:[std({color:0x6a4128,roughness:.6}),1],torange:[std({color:0xd8692a}),1],tgrey:[std({color:0x7d8286}),1],tyel:[std({color:0xe0ac36}),1],tpurp:[std({color:0xcfc6e4,roughness:.5}),1],tmat:[std({color:0x2c7a44,roughness:1}),1],tagave:[std({color:0x7f9d84}),1],tflow:[std({color:0xe8b820}),1],tkerb:[std({map:kerbT}),1.6],
 vwh:[std({color:0xf2f2f0,roughness:.6}),1],vscr:[std({map:screenT,roughness:.55,metalness:.15}),1.7],vscr2:[std({map:screenT,color:0xe4e8ea,roughness:.55,metalness:.15}),1.7],vgl:[glassy(0x8fa6b0,.5),1],vspan:[std({color:0x3c4247,roughness:.35,metalness:.3}),1],vfr:[std({color:0x1b1d1f,roughness:.5,metalness:.4}),1],vfl:[std({color:0xe9e7e2,roughness:.18}),1],vint:[std({color:0xf5f5f3,emissive:0x34332f}),1],vtim:[std({color:0xb98754,roughness:.55}),1],vceil:[std({color:0x26282a,roughness:.9}),1],vlt:[std({color:0xf0f0ee,roughness:.5}),1],vcorr:[std({color:0xe3e6e8,roughness:.4,metalness:.3}),1],vconc:[std({color:0xb4b3ae}),1],vnavy:[std({color:0x1f2f63}),1]});
const gl=[],glow=(F,a,b,v,z0,z1,v1=v)=>{for(const[u,w,z]of[[a,v,z0],[b,v,z0],[b,v1,z1],[a,v,z0],[b,v1,z1],[a,v1,z1]])gl.push(...pt(F,u,w,z))};

/* =====================================================  TSLAS  ===================================================== */
sign.to=gT;{
const F=frame(...E0.TS.O,E0.TS.A),Z=[.6,4.2,7.9],HT=[3.6,7.25,10.8],U0=16.6,U1=83.6,WD=100.2,SF=1.5,NF=27.2,C0=13,C1=15.4,HU=[43.2,48.4],HV=[17.2,21.8];
const X=(s,u)=>s?WD-u:u,mb=(s,m,a,b,...r)=>s?box(F,m,WD-b,WD-a,...r):box(F,m,a,b,...r),mk=(s,a,b,...r)=>s?block(F,WD-b,WD-a,...r):block(F,a,b,...r);
Object.assign(M,{tart:[std({map:(()=>{/* our own abstract pictures, eight on one sheet */const[c,g]=canvas(1024,512),R=(a,b)=>a+hs()*(b-a);for(let i=0;i<8;i++){const x=i%4*256,y=(i>>2)*256;g.save();g.beginPath();g.rect(x,y,256,256);g.clip();g.translate(x,y);const P=[['#f08a24','#c8322b','#f6cf52','#3a2230'],['#2f6fb0','#e2b13a','#f3efe4','#c8372d'],['#3f8f4f','#e7dcc2','#7d4a9b','#f0a8b8'],['#f4f2ea','#2b2b30','#8a8d92','#d9752b']][i%4];g.fillStyle=P[0];g.fillRect(0,0,256,256);if(i%3===0){for(let k=0;k<7;k++){g.fillStyle=P[k%4];g.fillRect(0,36*k+R(-8,8),256,40)}g.fillStyle=P[2];g.beginPath();g.arc(128,96,46,0,7);g.fill()}else if(i%3===1)for(let k=0;k<16;k++){g.fillStyle=P[k%4];g.beginPath();g.moveTo(R(0,256),R(0,256));g.lineTo(R(0,256),R(0,256));g.lineTo(R(0,256),R(0,256));g.fill()}else for(let k=9;k>0;k--){g.fillStyle=P[k%4];g.beginPath();g.arc(128,128,k*15,0,7);g.fill()}g.restore()}return tex(c)})(),roughness:.7}),0],
 tstrA:[std({map:(()=>{const[c,g]=canvas(512,16),K=['#8fbf3c','#b8283c','#8fbf3c','#e8b43c','#2f63b8','#8fbf3c','#b8283c','#2f63b8','#e8b43c','#b8283c'];let x=0,i=0;while(x<512){const w=[62,40,48,30,52,58,34,46,28,50][i%10];g.fillStyle=K[i++%10];g.fillRect(x,0,w,16);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,0,2,16);x+=w}return tex(c)})()}),4.2],
 tstrB:[std({map:(()=>{const[c,g]=canvas(512,16),K=['#8f9a35','#8d8c92','#3568c0','#77767c','#8f9a35','#3568c0','#8d8c92'];let x=0,i=0;while(x<512){const w=[70,58,92,44,66,84,60][i%7];g.fillStyle=K[i++%7];g.fillRect(x,0,w,16);x+=w}return tex(c)})()}),4.6],
 tcorr:[std({map:(()=>{const[c,g]=canvas(64,8);const q=g.createLinearGradient(0,0,64,0);q.addColorStop(0,'#1d3562');q.addColorStop(.5,'#3a5f9e');q.addColorStop(1,'#1d3562');g.fillStyle=q;g.fillRect(0,0,64,8);return tex(c)})(),roughness:.5}),.16],
 tblue:[std({color:0x2f62b8}),1],tlime:[std({color:0x93bf3a}),1],tdark:[std({color:0x34363a}),1],tpod:[std({color:0x4a4e54,roughness:1}),1],toakl:[std({color:0xcaa67c,roughness:.6}),1],tjute:[std({color:0xb58e5c,roughness:1}),1],trug:[std({color:0x5c2f3a,roughness:1}),1],tcream:[std({color:0xefe3cf,emissive:0x2a251c}),1],
 ttyre:[std({color:0x141516,roughness:1}),1],dyel:[std({color:0xe3bd2c}),1],dora:[std({color:0xe8683a}),1],dred:[std({color:0xcf3038}),1],dnav:[std({color:0x2b3566}),1],dsag:[std({color:0x7d9f8c}),1],tins:[std({color:0x6b2a14,roughness:.35}),1],tscrn:[std({color:0x2d4a78,emissive:0x1c3a68,roughness:.3}),1]});
/* a run of window: glass, uprights, one low rail; outside is v<0 */
const ribbon=(E,l,z0,z1,m='tgl',st=.92,v=.22)=>{box(E,m,0,l,v,v+.03,z0,z1);const n=Math.max(1,Math.round(l/st));for(let i=0;i<=n;i++)bx(E,'tmul',l*i/n,v-.03,z0,.05,.09,z1-z0);for(const z of[z0+.02,z0+.42,z1-.06])box(E,'tmul',0,l,v-.06,v+.02,z,z+.05)};

/* ---------- end blocks: 13 m wide, glass wraps the corners, thin flat roof reaching 1.9 m out, carried by thick pillars at the outer corners ---------- */
for(const s of[0,1]){const a=s?85.3:1.7,b=s?98.5:14.9,c=1.5,d=26.4,Q=[[a,c],[b,c],[b,d],[a,d]];solid(poly(F,Q),[],0,12.1,'');box(F,'tblind',a+1,b-1,c+1,d-1,.3,11.6);
 for(let i=0;i<4;i++){const[E,l]=wallF(F,Q[i],Q[(i+1)%4]);
  for(const[z0,z1]of[[0,1],[3.3,5],[7.15,8.75],[10.8,11.8]]){box(E,'tred',0,l,0,.4,z0,z1);if(z0){box(E,'tredd',-.05,l+.05,-.05,0,z0,z0+.07);box(E,'tredd',-.05,l+.05,-.05,0,z1-.06,z1)}}
  for(const[z0,z1]of[[1,3.3],[5,7.15],[8.75,10.8]]){ribbon(E,l,z0,z1);if(hs()<.8)glow(E,.6,l-.6,.5,z0+.1,z1-.1)}}
 for(const v of[[-.3,1.6],[26.3,28.2]]){mb(s,'tred',0,1.8,...v,0,11.8);mk(s,0,1.8,...v,0,11.8)}
 mb(s,'tredd',-.2,16,-.4,28.3,11.8,12.1);mb(s,'tred',-.22,16.02,-.42,28.32,11.88,12.06);mb(s,'troof',.1,15.7,-.1,28,12.1,12.13);
 /* door on to the bridge */mb(s,'twood',14.9,14.98,C0+.5,C1-.5,4.2,6.6)}

/* ---------- middle: two floors of glass that lean out, front and back; both ends lean out over an open passage ---------- */
const ur=z=>22.3-.56*z,vS=z=>6.3-(z-.6)*.36,vN=z=>22.4+(z-.6)*.36,sideV=(n,z,o)=>n?vN(z)+o:vS(z)-o;
/* panel on a leaning front; a or b = null means "runs to the leaning end" */
const rk=(m,n,a,b,z0,z1,o=0)=>{const L=z=>a??ur(z),R=z=>b??WD-ur(z);q3(m,pt(F,L(z0),sideV(n,z0,o),z0),pt(F,R(z0),sideV(n,z0,o),z0),pt(F,R(z1),sideV(n,z1,o),z1),pt(F,L(z1),sideV(n,z1,o),z1),R(z0)-L(z0),z1-z0)};
const band=(n,a,b,z0,z1)=>{rk('tgld',n,a,b,z0,z1);const L=a??ur(z1),R=b??WD-ur(z1),N=Math.round((R-L)/1.05);for(let i=0;i<=N;i++){const u=L+(R-L)*i/N,m=Math.min(u,WD-u),lo=a===null||b===null?Math.max(z0,(22.3-m)/.56):z0;if(z1-lo>.08)rk('tmul',n,u-.03,u+.03,lo,z1,.05)}for(const z of[z0,z0+.43,z1-.06])rk('tmul',n,a,b,z,z+.06,.07);glow(F,(a??ur(z0))+.4,(b??WD-ur(z0))-.4,sideV(n,z0+.1,-.12),z0+.1,z1-.1,sideV(n,z1-.1,-.12))};
const EN=[41,53];
for(const n of[0,1]){for(const[a,b]of n?[[null,null]]:[[null,EN[0]],[EN[1],null]]){rk('tred',n,a,b,0,1.3,.1);rk('twall',n,a,b,.6,1.3,-.1);band(n,a,b,1.3,3.4)}
 rk('tred',n,null,null,3.4,4.95,.1);rk('tredd',n,null,null,3.4,3.5,.16);rk('twall',n,null,null,4.2,4.95,-.1);band(n,null,null,4.95,7.2);
 for(let z=0;z<7.2;z+=.9){const zm=z+.45,a=ur(zm),b=WD-a,v=sideV(n,zm,0),q=z<3.6&&!n?[[a,EN[0]],[EN[1],b]]:[[a,b]];for(const[c,d]of q)block(F,c,d,n?v-.35:v-.15,n?v+.15:v+.35,z,z+.9)}}
/* ends: raking pillar at each corner, then the leaning end wall with glass at both levels */
for(const s of[0,1]){const e=(m,f,g,z0,z1,o=0)=>q3(m,pt(F,X(s,ur(z0)+o),f(z0),z0),pt(F,X(s,ur(z0)+o),g(z0),z0),pt(F,X(s,ur(z1)+o),g(z1),z1),pt(F,X(s,ur(z1)+o),f(z1),z1),1,1);
 for(const n of[0,1]){const f=z=>sideV(n,z,.32),g=z=>sideV(n,z,-1.3),T0=1.05,T1=7.25,fq=(k)=>q3('tred',pt(F,X(s,ur(T0)-.2),k(T0),T0),pt(F,X(s,ur(T0)+.42),k(T0),T0),pt(F,X(s,ur(T1)+.42),k(T1),T1),pt(F,X(s,ur(T1)-.2),k(T1),T1));fq(f);fq(g);e('tred',f,g,T0,T1,-.2);e('twall',f,g,T0,T1,.44);const G=z=>g(z)+(n?-.012:.012);q3('twall',pt(F,X(s,ur(T0)+.3),G(T0),T0),pt(F,X(s,ur(T0)+.44),G(T0),T0),pt(F,X(s,ur(T1)+.44),G(T1),T1),pt(F,X(s,ur(T1)+.3),G(T1),T1))}
 const f=z=>vS(z)+.9,g=z=>vN(z)-.9;for(const[z0,z1]of[[0,1.3],[3.4,4.2],[7,7.25]])e('tred',f,g,z0,z1,.2);
 for(const[z0,z1]of[[.6,1.3],[3.4,3.56],[7,7.24]])for(const[a,b]of z0<1?[[f,()=>C0],[()=>C1,g]]:[[f,g]])e('twall',a,b,z0,z1,.36);for(const[a,b]of[[f,()=>C0+.15],[()=>C1-.15,g]])e('twall',a,b,4.2,4.95,.36);
 for(const[z0,z1]of[[1.3,3.4],[4.95,7]])for(const[a,b]of[[f,()=>C0-.35],[()=>C1+.35,g]]){e('tgld',a,b,z0,z1,.3);for(let v=7;v<22;v+=1.05)if(v<C0-.4&&v>6.4||v>C1+.4&&v<22)e('tmul',()=>v-.03,()=>v+.03,z0,z1,.25);for(const z of[z0,z1-.08])e('tmul',a,b,z,z+.08,.22)}
 for(const[a,b]of[[f,()=>C0+.15],[()=>C1-.15,g]])e('tred',a,b,4.2,4.95,.2);
 for(const[a,b]of[[C0-.35,C0+.15],[C1-.15,C1+.35]])for(const[z0,z1]of[[1.3,3.4],[4.95,7]])e('tred',()=>a,()=>b,z0,z1,.18);e('tred',()=>C0,()=>C1,2.95,3.4,.18);e('tred',()=>C0,()=>C1,6.5,7,.18);
 mb(s,'tred',ur(.6)-.08,ur(0)+.35,vS(.6)-.35,vN(.6)+.35,0,.62);
 for(let z=0;z<7.2;z+=.9){const u=ur(z+.45),k=z>=.6&&z<2.7||z>=4.5&&z<6.3||z===3.6;for(const[c,d]of z<.6?[[vS(z)-.2,C0],[C1,vN(z)+.2]]:k?[[vS(z)-.3,C0+.1],[C1-.1,vN(z)+.3]]:[[vS(z)-.3,vN(z)+.3]])mk(s,u-.2,u+.45,c,d,z,z+.9)}
 /* steps up from the passage */for(const[i,z]of[[0,.4],[1,.2]]){mb(s,'tgran',21.6-i*.35,22.4,C0+.1,C1-.1,0,z);mk(s,21.6-i*.35,22.4,C0+.1,C1-.1,0,z)}
 /* tall fin at the outer edge of the passage, front and back, under the roof slab */
 for(const[c,d]of[[SF,5.6],[23.1,NF]]){mb(s,'tred',U0,U0+.9,c,d,0,7.3);mk(s,U0,U0+.9,c,d,0,7.3);for(const z of[2.45,4.9])mb(s,'tredd',U0-.004,U0+.904,c-.004,d+.004,z,z+.025)}
 /* bridge from the end block to the first-floor corridor */
 mb(s,'tred',14.9,20.2,C0-.4,C1+.4,3.72,4.18);mb(s,'tfloor',14.9,20.2,C0-.38,C1+.38,4.18,4.2);mk(s,14.9,20.2,C0-.4,C1+.4,3.72,4.2);for(const v of[C0-.33,C1+.33])rail(F,[X(s,14.95),v],[X(s,19.7),v],4.2);
 /* two-wheelers parked along the end block */
 for(let i=0;i<9;i++){const v=6.6+i*.86+(i>5?3.6:0),S=F.sub(X(s,15.98),v,(s?PI:0)+(hs()-.5)*.16),c=['tblk','tredd','tblk','tgrey','tblue','tblk'][(i*5+s)%6],w=x=>{const g=new THREE.CylinderGeometry(.29,.29,.075,18),p=S.at(x,0);g.rotateX(H2);g.rotateY(S.A);g.translate(p[0],.29,-p[1]);put('ttyre',g);const h=new THREE.CylinderGeometry(.13,.13,.085,10);h.rotateX(H2);h.rotateY(S.A);h.translate(p[0],.29,-p[1]);put('tgrey',h)};w(-.62);w(.62);bx(S,'tgrey',-.02,0,.3,.55,.24,.3);bx(S,c,.18,0,.68,.5,.26,.2);bx(S,'tblk',-.38,0,.74,.72,.24,.1);bx(S,c,-.62,0,.6,.3,.16,.12);bar('tgrey',[...S.at(.64,0),.3],[...S.at(.46,0),1],.03,6);bx(S,'tblk',.46,0,.98,.05,.62,.04);bx(S,'light',.62,0,.82,.05,.13,.12);so(S,0,0,1.8,.55,0,.95)}}
for(const u of[41,45,49,53]){const w=.24,q=(o,p)=>[pt(F,u-w,vS(3.9)-o,3.9),pt(F,u+w,vS(3.9)-o,3.9),pt(F,u+w,vS(7.25)-o,7.25),pt(F,u-w,vS(7.25)-o,7.25)],a=q(.3),b=q(0);q3('tred',...a);for(const[i,j]of[[0,3],[1,2]])q3('tred',a[i],b[i],b[j],a[j])}

/* roof slab over the two floors, 2.4 m past the glass; its edge is the terrace with the railing seen in the older photos */
const around=(m,a,b,c,d,z0,z1)=>{for(const q of[[a,HU[0],c,d],[HU[1],b,c,d],[...HU,c,HV[0]],[...HU,HV[1],d]])box(F,m,...q,z0,z1)};
around('tred',U0,U1,SF,NF,7.26,7.88);around('troof',U0,U1,SF+.02,NF-.02,7.88,7.895);solid(poly(F,rect(U0,U1,SF,NF)),[poly(F,rect(...HU,...HV))],7.26,7.9,'');
for(const v of[SF+.1,NF-.1]){for(let u=U0+.1;u<U1;u+=.24)bx(F,'tblk',u,v,7.9,.02,.02,.95);box(F,'tblk',U0,U1,v-.025,v+.025,8.83,8.88);box(F,'tblk',U0,U1,v-.02,v+.02,7.98,8.01)}
/* newer top floor: upright glass set back behind that railing, thick roof edge */
for(const n of[0,1]){const S=n?F.sub(U1-.4,25.2,PI):F.sub(U0+.4,3.6,0),l=U1-U0-.8;box(S,'tred',0,l,0,.25,7.9,8.35);ribbon(S,l,8.35,10.8,'tgl',1.05,.1);box(S,'twall',0,l,.25,.27,7.9,8.7);glow(S,.5,l-.5,.4,8.5,10.6);block(S,0,l,-.05,.3,7.9,10.8)}
for(const s of[0,1]){mb(s,'tred',U0+.3,U0+.6,3.6,25.2,7.9,10.8);mk(s,U0+.3,U0+.6,3.6,25.2,7.9,10.8)}
box(F,'tred',U0-.3,U1+.3,1.7,27,10.8,11.6);box(F,'troof',U0,U1,2,26.7,11.6,11.62);solid(poly(F,rect(U0,U1,1.6,27)),[],10.8,11.62,'');
/* roof: stair head with an overhanging cap, rows of solar panels */
box(F,'tred',62,71,8.5,13,11.6,13.6);box(F,'tredd',64.5,72.6,7.4,14,13.6,13.85);box(F,'tgld',71,71.05,9,12.5,12.1,13.4);
for(let v=14.6;v<25;v+=2.7)for(let u=20;u<80;u+=2.15){q3('tpv',pt(F,u,v,11.85),pt(F,u+2,v,11.85),pt(F,u+2,v+1.8,12.6),pt(F,u,v+1.8,12.6));if((u*10|0)%3===0)bx(F,'tmul',u,v+1.7,11.6,.05,.05,.95)}
/* entrance: long thin canopy over the drive, piers, dark steps, glazed doors */
box(F,'tred',40,54,-7.2,5.2,3.62,4.1);box(F,'tsof',40.15,53.85,-7.05,5.1,3.6,3.63);solid(poly(F,rect(40,54,-7.2,5)),[],3.6,4.1,'');for(let v=-5.5;v<5;v+=2.1)for(const u of[43,47,51])bx(F,'light',u,v,3.585,.3,.3,.02);
for(const u of[40.9,44.9,49.1,53.1]){bs(F,'tred',u,2.3,0,.85,.6,3.62)}for(const u of[41,53])bs(F,'tred',u,-6.6,0,.9,.55,3.62);
for(const[a,b,z]of[[2.6,6.4,.6],[2.25,2.6,.45],[1.9,2.25,.3],[1.55,1.9,.15]]){box(F,'tgran',41.35,52.65,a,b,0,z);block(F,41.35,52.65,a,b,0,z)}
box(F,'tmat',45.7,48.3,3.2,5.2,.6,.615);for(const[a,b]of[[41,45.8],[48.2,53]]){box(F,'tgl',a,b,5.5,5.53,.6,3.55);for(let u=a;u<=b+.01;u+=1.2)bx(F,'tblk',u,5.5,.6,.07,.12,2.95);box(F,'tblk',a,b,5.44,5.56,1.5,1.56);block(F,a,b,5.4,5.65,.6,4.2)}box(F,'tblk',41,53,5.42,5.58,2.85,2.95);box(F,'tgl',45.8,48.2,5.5,5.53,2.95,3.55);block(F,45.8,48.2,5.4,5.65,2.85,4.2);
for(const k of[-1,1]){const L=F.sub(47+k*1.2,5.6,k>0?H2+.15:H2-.15);box(L,'tgl',.04,1.12,-.01,.02,.65,2.82);for(const x of[.04,1.12])bx(L,'tblk',x,0,.62,.06,.06,2.2)}
const logo=(E,u,v,z,w,h)=>{const[c,g]=canvas(1024,Math.round(1024*h/w));const H=c.height;g.fillStyle='#fbfaf6';g.fillRect(0,0,1024,H);g.textBaseline='middle';g.textAlign='left';g.font=`700 ${H*.56}px Archivo,sans-serif`;let x=60;[...'tslas'].forEach((s,i)=>{g.fillStyle=['#c8372d','#e08a28','#3f8f4f','#2f6fb0','#7d4a9b'][i];g.fillText(s,x,H*.42);x+=g.measureText(s).width});g.fillStyle='#33302c';g.font=`600 ${H*.13}px Archivo,sans-serif`;g.fillText('THAPAR SCHOOL OF',x+40,H*.3);g.fillText('LIBERAL ARTS & SCIENCES',x+40,H*.48);g.fillText('The school of new india',66,H*.84);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex(c),emissive:0x55534d,roughness:.6})),p=E.at(u,v);m.position.set(p[0],z,-p[1]);m.rotation.y=E.A;m.name='tslas sign';gT.add(m)};
box(F,'tblk',44.6,49.4,5.12,5.4,2.72,3.58);logo(F,47,5.1,3.15,4.7,.8);
{/* board on the lawn, right of the entrance in the video still */const B=F.sub(66,-10.2,.05);for(const x of[-1.3,1.3])bx(B,'tblk',x,0,0,.08,.08,1);bs(B,'tyel',0,0,.75,3.3,.1,1.35);logo(B,0,-.07,1.43,3.1,1.15)}

/* ---------- inside: floors, stairs, walls ---------- */
const HO=rect(...HU,...HV),endS=z=>ur(z)+.45,flr=(k,o)=>{const a=k<2?endS(Z[k]):17.2,z=Z[k];return poly(F,rect(a+o,WD-a-o,k<1?6.22:k<2?vS(z):3.75,k<1?22.4:k<2?vN(z):25.05))};
flatP('tfloor',flr(0,0),[],Z[0]+.004);flatP('tfloor',poly(F,rect(41,53,5.2,6.22)),[],Z[0]+.004);solid(poly(F,rect(40.6,53.4,5.2,6.4)),[],0,Z[0],'');solid(flr(0,-.3),[],0,Z[0],'');
flatP('tfloor',flr(1,-.4),[poly(F,HO)],Z[1]+.004);solid(flr(1,-.4),[poly(F,HO)],3.72,Z[1],'');flatP('tfloor',flr(2,0),[poly(F,HO)],Z[2]+.006);
flatP('tceil',poly(F,rect(ur(3.56)+.3,WD-ur(3.56)-.3,vS(3.56),vN(3.56))),[poly(F,HO)],3.56,false);flatP('tceil',poly(F,rect(ur(7.2)+.3,WD-ur(7.2)-.3,vS(7.2),vN(7.2))),[poly(F,HO)],7.22,false);flatP('tceil',flr(2,0),[],10.76,false);
for(const[z0,z1]of[[3.56,4.2],[7.22,7.9]])for(const[a,b,c,d]of[[HU[0],HU[1],HV[0]-.05,HV[0]],[HU[0],HU[1],HV[1],HV[1]+.05],[HU[0]-.05,HU[0],...HV],[HU[1],HU[1]+.05,...HV]])box(F,'twall',a,b,c,d,z0,z1);
/* walls with plaster on both sides; o = openings [middle, half width, bottom, top] */
const wall=(E,l,z0,z1,o=[],m='twall')=>{for(const[a,b,c,d]of LC.pieces(l,z0,z1,o))if(b-a>.02&&d-c>.02){box(E,m,a,b,-.08,.08,c,d);if(c<z0+.05)box(E,'tgrey',a,b,-.095,.095,z0,z0+.1);block(E,a,b,-.1,.1,c,d)}for(const[x,w,z,t]of o)if(w<.8){for(const e of[-1,1])box(E,'toakl',x+e*w-.04,x+e*w+.04,-.1,.1,z,t);box(E,'toakl',x-w,x+w,-.1,.1,t-.06,t)}};
const tri3=(m,a,b,c)=>q3(m,a,b,c,c,1,1),D1=.58,DH=2.3;
const doorL=(E,x,z,s)=>{const L=E.sub(x-D1,0,s*1.45);box(L,'toakl',.02,1.12,-.025,.025,z+.02,z+DH-.08);bx(L,'tgrey',1,0,z+1,.05,.12,.03)},doorC=(E,x,z,s)=>{box(E,'toakl',x-.6,x+.6,s*.08,s*.1,z,z+2.3);box(E,'twood',x-.5,x+.5,s*.1,s*.125,z+.03,z+2.2);box(E,'tgrey',x+.32,x+.38,s*.125,s*.17,z+.95,z+1.25)};
/* corridor wall along u; a = 0 / b = 0 mean the leaning ends */
const cw_=(k,v,a,b,ds=[],cl=[],m='twall')=>{const z=Z[k],t=HT[k],l=k<2?endS(z):17.2,p=a||l,q=b||WD-l,E=F.sub(p,v,0),out=v===C0?1:-1;wall(E,q-p,z,t,ds.map(d=>[d-p,D1,z,z+DH]),m);for(const d of ds)doorL(E,d-p,z,-out);for(const d of cl)doorC(E,d-p,z,out);if(k<2)for(const s of[0,1])if(!(s?b:a))tri3(m,pt(F,X(s,l),v,z),pt(F,X(s,ur(t)+.2),v,t),pt(F,X(s,l),v,t))};
/* cross wall from a leaning front to the corridor */
const xw=(k,u,n,ds=[],m='twall')=>{const z=Z[k],t=HT[k],v=k<2?sideV(n,z,-.1):n?25:3.8,E=n?F.sub(u,C1,H2):F.sub(u,v,H2);wall(E,n?v-C1:C0-v,z,t,ds.map(d=>[n?d-C1:d-v,D1,z,z+DH]),m);if(k<2)tri3(m,pt(F,u,v,z),pt(F,u,sideV(n,t,-.05),t),pt(F,u,v,t))};
/* leaning columns just inside the glass, painted room by room */
const lc=(n,k,m,...us)=>{const z=Z[k],t=HT[k]-.03;for(const u of us){const f=(a,o)=>[pt(F,a,sideV(n,z,-o),z),pt(F,a,sideV(n,t,-o),t)],[A,B]=f(u-.26,.12),[c,d]=f(u+.26,.12),[g,h]=f(u-.26,.68),[i,j]=f(u+.26,.68);q3(m,A,g,h,B);q3(m,c,i,j,d);q3(m,g,i,j,h);so(F,u,sideV(n,z,-.4),.5,.6,z,z+2)}};
cw_(0,C0,0,40,[36.5]);cw_(0,C1,0,40,[37.5]);cw_(0,C0,54,0,[56.5],[72,75.5]);cw_(0,C1,54,55.94);cw_(0,C1,57.66,0);box(F,'twall',55.94,57.66,C1-.08,C1+.08,3.05,3.6);
cw_(1,C0,0,40,[26,38]);cw_(1,C1,0,40,[29.8],[33.5,37.5]);cw_(1,C0,54,0,[56,78]);cw_(1,C1,54,0,[56],[69,73,77]);
cw_(2,C1,17.2,40,[],[21,28,36]);cw_(2,C0,17.2,40,[],[22,30,37]);cw_(2,C1,54,83,[],[58,64,70,76]);for(const v of[C0,C1])if(v===C1)xw(2,54,1);xw(2,40,0);xw(2,40,1);{const E=F.sub(40,C0,H2);wall(E,C1-C0,Z[2],HT[2]);doorC(E,1.2,Z[2],-1)}
for(const k of[0,1])for(const u of[40,54])for(const n of[0,1])xw(k,u,n);xw(1,27.5,0);xw(1,31.5,1);xw(1,66,1);xw(0,70,0,[],'tpurp');
/* stair: two flights to each floor in one well */
for(const k of[0,1]){const m=[2.4,6.05][k],a=HU[0];flight(F.sub(a,18.1,0),3.4,1.75,Z[k],m,'tgran',!k);flight(F.sub(46.6,20.9,PI),3.4,1.75,m,Z[k+1],'tgran',false);box(F,'tgran',46.6,48.4,...HV,m-.25,m);block(F,46.6,48.4,...HV,k?m-.25:0,m);rail(F,[a,19.05],[46.6,19.05],Z[k],m);rail(F,[46.6,19.9],[a,19.9],m,Z[k+1]);if(k){rail(F,[a,17.12],[46.6,17.12],Z[1],m);rail(F,[46.6,17.12],[48.4,17.12],m);rail(F,[48.45,17.2],[48.45,21.8],m)}rail(F,[a,17.05],[48.5,17.05],Z[k+1]);rail(F,[48.55,17.1],[48.55,21.9],Z[k+1]);rail(F,[a,21.9],[48.5,21.9],Z[k+1])}
rail(F,[43.1,17.1],[43.1,19.9],Z[2]);box(F,'twall',43.25,46.6,19.95,21.8,.6,2);block(F,43.25,46.6,19.95,21.8,.6,2);

/* ---------- furniture ---------- */
const cm=k=>M[k][0].color;/* models of props-h.js */
const seat=(E,u,v,z,a,m='tblk',h=.45)=>{void h;m==='tblk'?window.PH.in(E,'H14',u,v,z,a+H2):window.PH.in(E,'H15',u,v,z,a+H2,{col:cm(m)})};
const stool=(E,u,v,z,m='tblk',h=.68)=>{window.PH.in(E,'H26',u,v,z,u,{h:h+.05,sx:1,sz:1,col:cm(m)})};
const table=(E,u,v,z,a,L=1.5,W=.75,m='twall',h=.73,b=1)=>{const S=E.sub(u,v,a);window.PH.in(S,'H16',0,0,z,0,{sx:L/1.8,sz:W/.8,h,col:cm(m)});if(b)so(S,0,0,L,W,z,z+h)};
const screen=(E,u,v,z,a)=>{window.PH.in(E,'H33',u,v,z,a+H2)};
const plant=(E,u,v,z,m='tred',k=1)=>{for(let i=0;i<26;i++)hs();k<.5?window.PH.in(E,'H45',u,v,z,u*3+v,{s:k*2.6,col:cm(m)}):window.PH.at(E,m==='twall'?'H09':'H03',u,v,u*3+v,{z,s:k*(m==='twall'?1.15:.95),in:LC.gk&&z>.1&&k!==1?1:0})};
const sofa=(E,u,v,z,a,m)=>{const S=E.sub(u,v,a);so(S,0,0,1.9,.8,z,z+.42);window.PH.in(S,'H11',0,0,z,0,{col:cm(m)})};
/* framed picture on a wall frame; shows on the v<0 side */
let pi_=0;const pict=(E,x,z,w,h,o={})=>{const v=o.v??-.1,i=o.i??pi_++%8;box(E,o.f||'tblk',x-w/2-.05,x+w/2+.05,v-.03,v,z-.05,z+h+.05);if(o.m)return box(E,o.m,x-w/2,x+w/2,v-.036,v-.03,z,z+h);const g=new THREE.PlaneGeometry(w,h),u=g.attributes.uv,p=E.at(x,v-.036);for(let j=0;j<4;j++)u.setXY(j,(i%4+.02+u.getX(j)*.96)/4,(i>3?0:.5)+(.02+u.getY(j)*.96)/2);g.rotateY(E.A);g.translate(p[0],z+h/2,-p[1]);put('tart',g)};
const NW=(u,v)=>F.sub(u,v,0),SW=(u,v)=>F.sub(u,v,PI),lab=(t,k,u,n,w=1.5)=>sign(F,t,u,n?C1-.13:C0+.13,Z[k]+2.55,w,.26,n?0:PI,'#e9e5db','#8f3526');
/* lobby and landings */
for(const k of[0,1,2])for(const u of[44.6,49.4]){const h=HT[k]-Z[k]-.04;bx(F,'tstr',u,11.5,Z[k],.66,.66,h);so(F,u,11.5,.62,.62,Z[k],Z[k]+h)}
for(const k of[0,1,2]){for(let u=42;u<54;u+=3.3)for(const v of[7.5,11.6,14.4])window.PH.in(F,'X02',u,v,HT[k]-.07);for(let i=0;i<34;i++)box(F,['torange','tyel','tgrey','twall'][i%4],43.4+i*.21,43.55+i*.21,7.6,12.8,HT[k]-.2,HT[k]-.1);for(const[a,b]of[[24,39],[56,k?79:77]])for(let u=a;u<b;u+=3.6)bx(F,'light',u,14.2,HT[k]-.07,.9,.3,.03)}
sofa(F,51.8,10.2,.6,-H2,'torange');sofa(F,42.2,10,.6,H2,'tgrey');so(F,51,18.2,3,.7,.6,1.65);window.PH.in(F,'H13',51,18.3,.6,0,{sx:3/3.6,sz:.9,sy:.94});sign(F,'TSLAS   Reception',51,17.83,1.25,2.4,.32,0,'#f4f2ec','#8f3526');for(const[u,v]of[[41,7.4],[53,7.4],[41,16.4],[53,16.4]])for(const k of[0,1])plant(F,u,v,Z[k],'twall',1.3);
for(const k of[0,1])for(const[u,a]of[[40.02,H2],[53.98,-H2]]){const E=a>0?F.sub(u,7,H2):F.sub(u,12.6,-H2);for(let i=0;i<3;i++)pict(E,1+i*1.75,Z[k]+1.35,.9,.7)}sofa(F,42,8.6,4.2,H2,'torange');sofa(F,52,8.6,4.2,-H2,'tgrey');

/* ART STUDIO, ground floor south-west: blue leaning columns, tilting draft tables, stools, portrait row, easel */
{const z=.6;lc(0,0,'tblue',24,28,32,36);lab('ART STUDIO',0,38.4,0);for(const[v,o]of[[7.7,0],[11.1,.5]])for(let u=24.6+o;u<35;u+=2.5){const S=F.sub(u,v,0);bx(S,'twall',0,0,z+.84,1.25,.78,.035);for(const x of[-.5,.5]){bx(S,'tblk',x,0,z+.05,.06,.06,.8);bx(S,'tblk',x,0,z,.07,.7,.05)}so(S,0,0,1.25,.78,z,z+.86);stool(F,u,v+(v<9?.75:-.75),z);pict(S.sub(0,0,0),0,z+3,.01,.01);bx(S,['torange','tyel','tblue','tred'][(u|0)%4],-.2,.05,z+.876,.42,.3,.004);for(let i=0;i<3;i++)cyl(['tyel','tred','tlime'][i],...S.at(.3+i*.1,.2),z+.876,.07,.035,.035,8)}
 {const E=SW(35,C0-.09);for(let i=0;i<12;i++)pict(E,.5+i*.92,z+1.62,.5,.66,{v:0,m:['tgrey','tpod','tgrey'][i%3]})}
 for(const[u,v,a,i]of[[23.4,9.6,-.6,1],[38.6,8,2.3,4]]){const S=F.sub(u,v,a);for(const x of[-.35,.35])bar('toakl',[...S.at(x,0),z],[...S.at(x*.15,.12),z+1.9],.022,5);bar('toakl',[...S.at(0,.7),z],[...S.at(0,.14),z+1.8],.022,5);bx(S,'toakl',0,-.02,z+.85,.8,.1,.04);pict(S,0,z+.95,.7,.85,{v:-.02,i,f:'twall'});so(S,0,.2,.7,.8,z,z+1.6)}
 {const E=F.sub(39.9,7,H2);box(E,'tblk',1.6,3.4,-.0,.05,z+1.1,z+2.1)}for(const u of[25,29.6,33.4])pict(NW(u,6.95),0,z+.12,.8,.55,{v:0})}
/* ART GALLERY, ground floor north-west: windowless, warm walls, track lights, pictures on walls and piers */
{const z=.6,a=22.6;box(F,'tcream',a,39.9,21.85,21.95,z,3.6);block(F,a,39.9,21.8,22,z,3.6);box(F,'tcream',a,a+.1,15.5,21.9,z,3.6);block(F,a-.1,a+.1,15.5,21.9,z,3.6);lab('ART GALLERY',0,35.6,1,1.6);
 {const E=NW(23.4,21.85);for(let i=0;i<11;i++)pict(E,.6+i*1.48,z+1.15+(i%3)*.12,[.7,1,.55,.8][i%4],[.9,.75,.6,1][(i*3)%4],{v:0})}{const E=SW(35.8,C1+.09);for(let i=0;i<8;i++)pict(E,.8+i*1.5,z+1.2,.8+(i%2)*.3,.8,{v:0,i:(i*3+2)%8})}{const E=F.sub(a+.1,15.6,H2).sub(0,0,0);pict(F.sub(a+.1,20.8,-H2),2.3,z+1.15,1.2,.9,{v:0,i:0})}
 for(const u of[27,31.5,36]){bs(F,'tcream',u,18.7,z,.7,.7,2.96);pict(NW(u,18.35),0,z+1.55,.5,.62,{v:0});pict(SW(u,19.05),0,z+1.45,.5,.7,{v:0});bs(F,'tdark',u+.1,17.9,z,.8,.6,.75);pict(F.sub(u+.1,17.9,0),0,z+.8,.55,.42,{v:0})}
 for(const v of[17.2,20.3]){box(F,'tblk',24,38.5,v-.02,v+.02,3.4,3.43);for(let u=25;u<38;u+=2.2){window.PH.in(F,'X06',u,v,3.1,v>19?PI:0)}}}
/* STUDY HALL and offices, ground floor south-east */
{lc(0,0,'tlime',56.5,60.5,64.5,68.5,74);for(const u of[57.4,60.6,63.8,67])for(const v of[8,11])cafe(F,u,v,.6,H2);lab('STUDY HALL',0,58.7,0);for(let u=56;u<77;u+=3.4)for(const v of[8,11])window.PH.in(F,'X02',u,v,3.53);for(const u of[25,29,33,37])for(const v of[8,11,17.8,20.6])if(v<13)window.PH.in(F,'X02',u,v,3.53);for(const u of[71.6,74.6])for(const v of[8.2])table(F,u+.4,v,.6,0),seat(F,u+.4,v+.75,.6,-H2),screen(F,u+.4,v,.6+.73,H2)}
/* FLAVOURS CAFE, ground floor north-east: dark ceiling with hanging discs, charcoal piers, ribbed navy panelling, open kitchen counter */
{const z=.6,E=F,a=54.1,b=77.4;flatP('tdark',poly(F,rect(a,78.4,C1+.09,vN(3.5))),[],3.5,false);lc(1,0,'twall',58,63,68,73);
 for(const[p,q]of[[a,55.9],[57.7,b]])box(F,'tcorr',p,q,C1+.08,C1+.13,z,z+1.15);box(F,'tcorr',a-.02,a+.05,C1+.1,21.8,z,z+1.15);
 for(const u of[59.5,65.5,71.5]){bs(F,'tdark',u,18.6,z,.7,.7,2.9);box(F,'tcorr',u-.38,u+.38,18.22,18.98,z,z+1.15)}
 for(let i=0;i<46;i++){const u=55+hs()*21.5,v=16.2+hs()*6,r=.38+hs()*.42,h=2.62+hs()*.5+z*.3;if([59.5,65.5,71.5].some(c=>Math.hypot(u-c,v-18.6)<r+.6))continue;const p=F.at(u,v);cyl(['dyel','dora','dred','dnav','dsag','dyel','dora'][i%7],...p,h,.07,r,r,22);for(const d of[-.2,.2])bar('tblk',[...F.at(u+d,v),h+.07],[...F.at(u+d*.3,v),3.5],.006,3)}
 /* counter along the windows at the east end */box(F,'tcorr',69,77.2,19.95,20.02,z,z+1);bs(F,'dnav',73.1,20.3,z,8.2,.55,1);box(F,'toakl',68.9,77.3,19.88,20.62,z+1,z+1.06);box(F,'dnav',68.5,b,19.9,20,z+2.35,3.5);
 bs(F,'tmul',71.4,20.3,z+1.06,1.5,.5,.1);box(F,'tgl',70.65,72.15,20.05,20.55,z+1.16,z+1.66);for(let i=0;i<12;i++)cyl(['dora','dyel','dred','tlime'][i%4],...F.at(73+i*.13,20.2+(i%2)*.14),z+1.06,.24,.035,.03,8);bs(F,'tblk',74.6,21.7,z,.7,.6,1.9);box(F,'tscrn',74.3,74.9,21.36,21.4,z+.2,z+1.6);so(F,69.2,21.6,.9,.45,z,z+1.6);window.PH.in(F,'X13',69.2,21.6,z,0,{sx:.9,sy:1.25});
 {const[c,g]=canvas(512,320);g.fillStyle='#e2362a';g.beginPath();g.ellipse(256,160,250,150,-.08,0,7);g.fill();g.fillStyle='#f5a623';g.beginPath();g.arc(400,70,34,0,7);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='italic 700 118px Archivo,sans-serif';g.fillText('Flavours',256,168);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.94),new THREE.MeshStandardMaterial({map:tex(c),transparent:true,emissive:0x442018,side:2})),p=F.at(70.4,19.86);m.position.set(p[0],z+2.35,-p[1]);m.rotation.y=F.A;gT.add(m)}
 const K=['dora','tblue','twall','dora','tblue'];for(const[u,v]of[[62.4,17.1],[68.5,17.1],[74.6,17.1],[62.4,20.8],[66,21]]){table(F,u,v,z,0,1,.8);let i=u|0;for(const e of[-1,1])for(const x of[-.28,.28])seat(F,u+x,v+e*.68,z,-e*H2,K[i++%5])}
 for(const u of[56.2]){table(F,u,20,z,H2,2.6,.55,'toakl',1.02);for(const y of[-.85,0,.85])for(const e of[-1,1])stool(F,u+e*.55,20+y,z,'twall',.72)}
 /* glazed door in a steel frame */for(const x of[55.94,57.66])box(F,'tmul',x-.05,x+.05,C1-.12,C1+.12,z,z+2.45);box(F,'tmul',55.9,57.7,C1-.12,C1+.12,z+2.4,z+2.47);for(const[u,a]of[[56,1.35],[57.6,PI-1.35]]){const L=F.sub(u,C1+.05,a);box(L,'tgl',.05,.78,-.012,.012,z+.05,z+2.36);for(const x of[.03,.79])box(L,'tmul',x-.03,x+.03,-.03,.03,z+.02,z+2.4);bx(L,'tmul',.66,-.06,z+.8,.03,.03,.7)}lab('FLAVOURS CAFE',0,58.9,1,1.8)}
/* MUSIC ROOM, first-floor corner: jute floor, rug, instruments, plants on the sills */
{const z=4.2;lab('MUSIC ROOM',1,24.4,0);flatP('tjute',poly(F,rect(20.4,27.4,vS(4.2)+.1,C0-.1)),[],z+.012);box(F,'trug',22,25.6,7.2,9.6,z+.012,z+.03);for(let i=0;i<9;i++)box(F,'tjute',22.15+i*.38,22.33+i*.38,7.3,9.5,z+.03,z+.033);
 const harm=(u,v,a)=>{const S=F.sub(u,v,a);so(S,0,0,.62,.34,z+.03,z+.29);window.PH.in(S,'H53a',0,0,z+.03)},drum=(id,u,v,a)=>window.PH.in(F,id,u,v,z+.03,a),
 sitar=(u,v,a,up)=>{window.PH.in(F,up?'H51t':'H51',u,v,z+.02,a)};
 harm(23,10.6,.2);harm(24.6,10.9,-.1);harm(26.6,9,1.5);drum('H52a',21.6,9.35,H2);drum('H52b',21.8,10.4,1.2);sitar(26,6.15,2.9,0);sitar(26.9,6.2,2.2,1);
 for(const[u,v,a,m]of[[21.7,6.2,.5,'tyel'],[27.2,11.6,2.9,'tins']]){void m;window.PH.in(F,'H54',u,v,z+.02,a)}
 {const S=F.sub(26.4,11.3,-1.2);so(S,0,0,1.25,.32,z+.72,z+.82);window.PH.in(S,'H53b',0,0,z)}
 for(let u=21.6;u<27;u+=1.3)plant(F,u,vS(4.95)+.42,4.95,'twall',.42);for(const v of[7,8.6,10.2])plant(F,ur(4.95)+.75,v,4.95,'twall',.42);rk('twall',0,20.2,27.4,4.9,4.95,-.7);for(let u=22;u<27;u+=2.4)for(const v of[7,10.4])window.PH.in(F,'X02',u,v,7.19)}
/* PSYCHOLOGY AND COGNITIVE SCIENCE LAB, first floor south */
{const z=4.2;lab('PSYCHOLOGY LAB',1,36.2,0,1.9);lc(0,1,'tlime',30,34,38);box(F,'tlime',27.58,27.62,8.6,12.9,z+.95,z+2.4);box(F,'tstrA',39.86,39.92,7,12.9,z+.95,z+2.4);for(const[v,o]of[[7.6,0],[9.5,0],[11.3,0]])for(const u of[30,31.9,33.8]){table(F,u,v,z,0,1.85,.62);for(const x of[-.45,.45])seat(F,u+x,v+.55,z,-H2);if((u*3+v|0)%2)bx(F,'tgrey',u-.3,v,z+.73,.32,.22,.02)}
 for(let u=28.4;u<39;u+=1.02)if(![30,34,38].some(c=>Math.abs(u-c)<.75)){bs(F,'twall',u,vS(4.2)+.55,z,.98,.42,1.55);box(F,'tgld',u-.44,u+.44,vS(4.2)+.77,vS(4.2)+.78,z+.7,z+1.48)}
 {const E=F.sub(27.62,12.6,-H2);box(E,'tblk',1.1,2.9,-.05,0,z+1.15,z+2.15);box(E,'tscrn',1.16,2.84,-.055,-.05,z+1.2,z+2.1)}{const E=F.sub(39.86,8,H2);box(E,'twall',1,3.2,0,.03,z+1.2,z+2.2);box(E,'tblue',1,3.2,0,.035,z+2.05,z+2.2)}
 {/* dark booth marked testing room */const E=F.sub(36.6,9.2,0);box(E,'tdark',0,3.2,0,.1,z,z+2.7);block(E,0,3.2,0,.1,z,z+2.7);box(E,'tdark',0,.1,0,1.9,z,z+2.7);block(E,0,.1,0,1.9,z,z+2.7);doorC(E,1.6,z,-1);sign(E,'TESTING ROOM',1.6,-.03,z+2.45,.9,.18,0,'#fff','#b8283c')}
 for(let u=29;u<39;u+=2.4)for(const v of[7,10.6])window.PH.in(F,'X02',u,v,7.19)}
/* CLASSROOM, first floor north-west: tables in a U, striped felt walls, screen on a timber wall */
{const z=4.2;lab('CLASSROOM',1,28,1);lc(1,1,'twall',22,26,30);box(F,'tstrB',21.3,29.1,C1+.08,C1+.12,z+.95,z+2.75);box(F,'tstrB',31.36,31.42,C1+.1,21.8,z+.95,z+2.75);box(F,'twall',21.12,21.2,C1+.08,22.2,z,HT[1]);block(F,21.05,21.25,C1,22.4,z,HT[1]);
 {const E=F.sub(21.25,21.8,-H2);for(const[a,b]of[[.3,1.6],[4.6,6]])box(E,'toakl',a,b,-.05,.0,z,z+2.8);box(E,'twall',1.6,4.6,-.05,0,z+.9,z+2.3);box(E,'tblk',2.2,3.9,-.1,-.05,z+1.25,z+2.2);box(E,'toakl',0,6.2,0,.05,z,z+.95)}
 for(const v of[17.1,21.2])for(let u=23.6;u<(v<19?28:29.4);u+=1.9){table(F,u,v,z,0,1.88,.65,'toakl');box(F,'toakl',u-.93,u+.93,v+(v<19?.3:-.33),v+(v<19?.33:-.3),z+.2,z+.7);for(const x of[-.45,.45])seat(F,u+x,v+(v<19?-.62:.62),z,v<19?H2:-H2)}table(F,30.1,19.2,z,H2,1.6,.65,'toakl');for(const u of[24.6,26.8])for(const v of[17.1,21.2])plant(F,u,v,z+.73,'twall',.4);
 for(let u=22.5;u<31;u+=2.7)for(const v of[17.2,20.4])window.PH.in(F,'X02',u,v,7.19)}
/* BEHAVIOURAL ECONOMICS LAB, first floor south-east: rows of grey booths either side of an aisle */
{const z=4.2;lab('BEHAVIOURAL ECONOMICS LAB',1,59,0,2.8);lc(0,1,'tlime',57,61,65,69,73,77);box(F,'tstrA',57.2,77.2,C0-.13,C0-.08,z+1.1,z+2.35);box(F,'tstrA',54.08,54.13,6.5,12.8,z+1.1,z+2.35);
 for(let u=58.6;u<76.5;u+=1.95)for(const[c,d]of[[6.3,8.4],[9.9,12]]){block(F,u-.05,u+.05,c,d,z,z+1.38);for(const v of[c+.525,d-.525])window.PH.in(F,'H35',u-.36,v,z,-H2,{sx:1.05/1.2,sy:1.38/1.3});so(F,u-.4,(c+d)/2,.75,d-c,z,z+1.2);for(const v of[c+.52,d-.52]){screen(F,u-.2,v,z+.735,PI);seat(F,u-1.05,v,z,0)}}
 box(F,'twall',80,80.05,8,11,z+1.1,z+2.6);for(let u=57;u<79;u+=3)for(const v of[7.2,11])window.PH.in(F,'X02',u,v,7.19);for(let u=60;u<78;u+=6)for(const v of[7.2,11])box(F,'tgrey',u-.42,u+.42,v+1-.42,v+1+.42,7.16,7.21)}
/* ACT CENTRE computer lab, first floor north-east */
{const z=4.2;lab('ACT CENTRE   COMPUTER LAB',1,59,1,2.6);lc(1,1,'tlime',57,61,65);box(F,'tstrA',57.3,65.9,C1+.08,C1+.12,z+1.05,z+2.4);box(F,'tstrA',65.86,65.92,C1+.1,22,z+1.05,z+2.4);for(const v of[17.4,20.4])for(let u=58.2;u<64.5;u+=1.65){table(F,u,v,z,0,1.62,1.2);for(const e of[-1,1]){screen(F,u,v+e*.22,z+.73,e*H2);seat(F,u,v+e*.95,z,-e*H2)}}for(let u=56;u<66;u+=2.7)for(const v of[17.4,20.6])window.PH.in(F,'X02',u,v,7.19)}
/* MULTI-PURPOSE HALL, top floor: upright windows with blinds, white tables, coloured slats, timber slat ceiling */
{const z=7.9;for(let u=54.6;u<61;u+=.62)box(F,['torange','tyel','tgrey','twall','tyel'][(u*10|0)%5],u,u+.16,C1-.3,C1-.08,z,HT[2]);for(const u of[61.5,69,76.5])for(const v of[C0]){bs(F,'twall',u,v,z,.6,.6,2.86)}box(F,'tlime',65,68,C1-.1,C1-.08,z,z+2.5);box(F,'tlime',72,75,C1-.1,C1-.08,z,z+2.5);
 for(let u=57;u<81;u+=3.1)for(const v of[6,9.6]){const S=F.sub(u,v,H2*.0);window.PH.in(S,'H16',0,0,z,0,{sx:1.5/1.8,sz:.94});so(S,0,0,1.5,.75,z,z+.75);for(const x of[-.38,.38])seat(F,u+x,v+(v<8?.68:-.68),z,v<8?-H2:H2,v<8?'tblk':'twall')}
 for(let u=62;u<77;u+=.24)box(F,['toakl','torange','tlime','tcream'][(u*4|0)%4],u,u+.12,10.4,12.6,10.6,10.7);for(let u=56;u<82;u+=3.1)for(const v of[5.4,8.6])bx(F,'light',u,v,10.73,1.1,.4,.03);for(let u=20;u<82;u+=6)bx(F,'light',u,14.2,10.73,.9,.3,.03);
 for(let i=0;i<8;i++)box(F,'twall',82.7,82.78,4.6+i*1.05,5.55+i*1.05,z,z+2.7);for(let u=55;u<82;u+=2.1)box(F,'tcream',u,u+1.9,3.95,3.97,10-(u*7%3)*.25,10.75);sign(F,'MULTI-PURPOSE HALL',57.6,C1-.34,z+2.55,2.4,.26,0,'#e9e5db','#8f3526')}

/* ---------- forecourt ---------- */
Object.assign(M,KERB.mats(ctx));const kerb=(L)=>{for(let i=1;i<L.length;i++){const[E,l]=wallF(F,L[i-1],L[i]);const n=Math.max(1,Math.round(l/.8));for(let k=0;k<n;k++)put((i+k)&1?'kbk':'kwh',KERB.geo(THREE,E,k*l/n,(k+1)*l/n,-.09,.09,0,.17,{uv:2}))}};kerb([[22.7,3.6],[22.7,-.2],[38.4,-.2]]);kerb([[55.6,-.2],[77.5,-.2],[77.5,3.6]]);kerb([[23.4,-6.2],[39.9,-6.3]]);kerb([[54.1,-6.7],[60,-6.9],[66,-9],[71,-11.3]]);
const ball=(E,u,v,r,h=1)=>{const p=E.at(u,v),g=new THREE.IcosahedronGeometry(r,2),q=g.attributes.position;for(let i=0;i<q.count;i++){const k=1+.08*Math.sin(q.getX(i)*31+q.getZ(i)*17+q.getY(i)*23);q.setXYZ(i,q.getX(i)*k,q.getY(i)*.95*h*k,q.getZ(i)*k)}g.computeVertexNormals();g.translate(p[0],r*.85*h,-p[1]);put('gleaf',g);so(E,u,v,r*1.3,r*1.3,0,r*1.6*h)};
const run=(L,d,f)=>{let c=0;for(let i=1;i<L.length;i++){const[E,l]=wallF(F,L[i-1],L[i]);for(let x=d/2;x<l;x+=d)f(E,x,c++)}};
/* kerb that bends from the front of each end block into its passage, clipped balls and low dark plants behind it */
for(const s of[0,1]){let L=[[3,-2.2],[9,-1.9],[13.6,-1],[16.2,.9]];if(s)L=L.map(([u,v])=>[WD-u,v]).reverse();kerb(L);run(L,1.75,(E,x)=>ball(E,x,.75,.36,1.25));run(L,.42,(E,x)=>{const p=E.at(x,.36+hs()*.2);for(let i=0;i<5;i++)bx(W0,'gmaroon',p[0]+(hs()-.5)*.3,p[1]+(hs()-.5)*.3,.02,.09,.09,.16+hs()*.14)});for(const u of[6,11.5])ball(F,X(s,u),.7,.3)}
for(let v=.6;v<3.4;v+=1.1)for(const s of[0,1])ball(F,X(s,23.5),v,.36,1.25);for(let u=24.6;u<38;u+=1.75){ball(F,u,.75,.34,1.3);ball(F,WD-u,.75,.34,1.3)}ball(F,55.7,-7.3,.8);box(F,'gleaf',25,35.4,-8.4,-7.5,0,.8);block(F,25,35.4,-8.4,-7.5,0,.8);
/* red planters beside the steps */
for(const[a,b]of[[38.6,41],[53.2,55.6]]){box(F,'tred',a,b,.4,1.9,0,.8);box(F,'tredd',a-.05,b+.05,.35,1.95,.8,.86);block(F,a,b,.4,1.9,0,.86);for(const x of[.6,1.2,1.8])plant(F,a+x,1.15,.5,'tredd',1.1)}
for(const[a,b]of[[36.6,40.2]])for(const[i,o]of[[0,0],[1,.8]]){box(F,'tred',a+o,b-o,-8.7+o*.6,-6.7-o*.5,0,.45+i*.4);if(!i)block(F,a,b,-8.7,-6.7,0,.85)}for(let i=0;i<6;i++){const p=F.at(37.7+i*.28,-7.9+(i&1)*.4);for(let k=0;k<10;k++){const a=k*.63+i,q=(d,w,y)=>[p[0]+Math.cos(a)*d-Math.sin(a)*w,.85+y,-(p[1]+Math.sin(a)*d+Math.cos(a)*w)];q3('tagave',q(.03,-.05,0),q(.03,.05,0),q(.3,.04,.42),q(.42,0,.5))}}
for(const u of[41.4,43.6,50.4,52.6])plant(F,u,3.4,.6,'tred',1.15);for(let u=26;u<75;u+=3.3)if(u<38||u>56.4){const p=F.at(u,.2);cyl('tred',...p,0,.32,.15,.2);for(let i=0;i<16;i++){const a=hs()*6.28,r=hs()*.24;bx(W0,i%3?'gfern':'tflow',p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r,.32+hs()*.22,.07,.07,.07)}}
solid(C.buildings.find(b=>b.n.startsWith('TSLAS')).o,[],0,12,'TSLAS (School of Liberal Arts & Sciences)',{ghost:true,l:3,e:2,note:'Rebuilt from photos of 2020 to 2026'});
E0.T=F;E0.TZ=Z;E0.ur=ur}
flush(gT);

/* ==================================================  Venture Lab  ================================================== */
sign.to=gV;{
const F=frame(...E0.VL.O,E0.VL.A),{uw,ue}=E0,Z=[.45,4,7.4,10.8,14.2],SO=17.9,VC=3,VG=11.5;/* floors, underside of the frame, glass line, gallery edge */
const hv=[[0,18.6],[3,18.6],[12,16.9],[22,16.9],[40,20.6]],h=v=>{let i=1;while(i<hv.length-1&&v>hv[i][0])i++;const[a,b]=[hv[i-1],hv[i]];return a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0])};
/* the big white frame on the south */
const pw=[[0,0],[1,0],[uw(VC)+1,VC],[uw(VC),VC]],pe=[[20.24,0],[21.24,0],[ue(VC),VC],[ue(VC)-1,VC]],top=p=>18.9+(p[0]+1)*.04;
for(const Q of[pw,pe]){prism(F,'vwh',Q,0,SO);solid(poly(F,Q),[],0,SO,'')}prism(F,'vwh',[[0,0],[21.24,0],[ue(VC),VC],[uw(VC),VC]],SO,top);
for(let u=1.6;u<20;u+=2.2)for(const v of[.8,2.1])bx(F,'light',u+(v>1?-.4:0),v,SO-.03,.16,.16,.04);
/* side walls: strips of perforated screen, alternately set forward, over a plinth or tall windows */
const side=(a,b,low)=>{const[E,l]=wallF(F,a,b),n=Math.round(l/2.15),w=l/n,vv=t=>a[1]+(b[1]-a[1])*t/l;for(let i=0;i<n;i++){const s=i*w,e=s+w,o=i%2?-.16:-.04,m=i%3===1?'vscr2':'vscr',lo=low(vv((s+e)/2))+(i%4===2?-.35:0),q=(t,y,z)=>pt(E,t,y,z);
  q3(m,q(s+.03,o,lo),q(e-.03,o,lo),q(e-.03,o,h(vv(e))),q(s+.03,o,h(vv(s))),w,h(vv(s))-lo);for(const t of[s+.03,e-.03])q3('vspan',q(t,o,lo),q(t,.25,lo),q(t,.25,h(vv(t))),q(t,o,h(vv(t))));q3('vspan',q(s,.02,lo),q(e,.02,lo),q(e,.02,h(vv(e))-.1),q(s,.02,h(vv(s))-.1))}
 q3('vwh',pt(E,0,-.22,h(a[1])),pt(E,l,-.22,h(b[1])),pt(E,l,-.22,h(b[1])+.35),pt(E,0,-.22,h(a[1])+.35));q3('vwh',pt(E,0,-.22,h(a[1])+.35),pt(E,l,-.22,h(b[1])+.35),pt(E,l,.3,h(b[1])+.35),pt(E,0,.3,h(a[1])+.35));q3('vwh',pt(E,l,.3,h(b[1])-.6),pt(E,0,.3,h(a[1])-.6),pt(E,0,.3,h(a[1])+.35),pt(E,l,.3,h(b[1])+.35));
 return[E,l,vv]};
const bays=(E,a,b,z0,z1,m)=>{box(E,'tgran',a,b,-.05,.25,0,z0);box(E,m,a,b,.1,.13,z0,z1);const n=Math.max(1,Math.round((b-a)/1.7));for(let i=0;i<=n;i++)bx(E,'vfr',a+(b-a)*i/n,.08,z0,.08,.14,z1-z0);for(const z of[z0+.04,z0+(z1-z0)*.7,z1-.08])box(E,'vfr',a,b,.02,.14,z,z+.07);glow(E,a+.1,b-.1,.3,z0+.1,z1-.1)};
{const lowW=v=>v<22?4.1:2.9,A=[uw(VC),VC],B=[-11.2,22.3],Cn=[-9.4,40],Dn=[13.2,40],Ec=[11.55,20.5],Fe=[ue(VC),VC];
 let[E,l]=side(B,A,lowW);bays(E,.2,l-.1,.45,4.1,'vgl');[E,l]=side(Cn,B,lowW);bays(E,.2,7.5,.5,2.9,'vgl');box(E,'vconc',7.5,l,0,.25,0,2.9);
 [E,l]=side(Dn,Cn,()=>2.9);box(E,'vconc',0,l,0,.25,0,2.9);for(const u of[7,16.5]){box(E,'vfr',u-.95,u+.95,-.06,0,0,2.4);box(E,'vgl',u-.85,u+.85,-.09,-.06,.1,2.3)}
 [E,l]=side(Ec,Dn,()=>2.9);box(E,'vconc',0,l,0,.25,0,2.9);for(const f of[1,2,3,4]){/* small balconies on the north corner */box(E,'vwh',14.2,18.6,-1.5,0,Z[f]-.25,Z[f]);box(E,'vspan',14.4,18.4,-.2,-.17,Z[f],Z[f]+2.4);for(let x=14.25;x<18.6;x+=.14)bx(E,'vfr',x,-1.45,Z[f],.02,.02,1.05);for(const x of[14.25,18.55])box(E,'vfr',x-.02,x+.02,-1.45,0,Z[f]+1,Z[f]+1.05);box(E,'vfr',14.2,18.6,-1.48,-1.42,Z[f]+1.02,Z[f]+1.07)}
 [E,l]=side(Fe,Ec,()=>2.9);bays(E,.1,7.8,.45,2.9,'vgl');box(E,'vconc',7.8,l,0,.25,0,2.9)}
/* roof: flat behind the frame, then a rising white corrugated slope with a raised rooflight */
{const R=(m,a,b)=>q3(m,pt(F,uw(a),a,h(a)-.25),pt(F,ue(a),a,h(a)-.25),pt(F,ue(b),b,h(b)-.25),pt(F,uw(b),b,h(b)-.25));R('troof',VC,12);R('troof',12,20.5);R('troof',20.5,22.3);R('vcorr',22.3,40);
 for(let i=0;i<=46;i++){const t=i/46,a=[uw(22.3)+(ue(22.3)-uw(22.3))*t,22.4],b=[uw(40)+(ue(40)-uw(40))*t,39.8];bar('vcorr',[...F.at(...a),h(a[1])-.22],[...F.at(...b),h(b[1])-.22],.05,4)}
 const a=26,b=35,l=-3.5,r=7.5,z=v=>h(v)-.2,s=(u,v,y)=>pt(F,u,v,z(v)+y);q3('vgl',s(l,a,0),s(r,a,0),s(r,a,1.9),s(l,a,1.9));q3('vcorr',s(l,a,1.9),s(r,a,1.9),s(r,b,.25),s(l,b,.25));for(const u of[l,r])q3('vwh',s(u,a,0),s(u,b,0),s(u,b,.25),s(u,a,1.9));for(let u=l;u<=r+.01;u+=1.1)bx(F,'vfr',u,a-.03,z(a),.06,.08,1.9);glow(F,l+.1,r-.1,a+.05,z(a)+.1,z(a)+1.8);
 q3('vint',pt(F,uw(VC),VC,16.6),pt(F,ue(VC),VC,16.6),pt(F,ue(14.5),14.5,16.6),pt(F,uw(14.5),14.5,16.6))}
/* curved escape stairs wrapped in upright white fins */
E0.DRUM.forEach(([cu,cv],k)=>{const c=F.at(cu,cv),r=3.35,H=k?18.4:17.2,n=46;cyl('vconc',...c,0,H-.6,1.05,1.05,20);for(let i=0;i<n;i++){const a=i/n*6.2832,p=[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r];bx(frame(p[0],p[1],a),'vwh',0,0,2.7,.42,.07,H-2.7+.5*Math.sin(a*2))}
 cyl('vwh',...c,H-.7,.25,r+.1,r+.1,36);for(const z of Z.slice(1)){cyl('vconc',...c,z-.2,.2,r-.25,r-.25,28)}for(let i=0;i<92;i++){const a=i/23*6.2832,z=.3+i/92*13.8,q=(d,w,y)=>[c[0]+Math.cos(w)*d,z+y,-(c[1]+Math.sin(w)*d)];q3('vconc',q(1,a,0),q(3,a,0),q(3,a+.3,.15),q(1,a+.3,.15))}
 solid(E0.circ(c,3.4,16),[],0,H,'');const u=k?[cu-1.4,cu+1.4,39.7,cv]:[cu,-10.2,cv-1.4,cv+1.4];for(const z of Z.slice(1)){box(F,'vconc',...u,z-.22,z)}});
/* granite plinth and steps across the front */
for(const[a,b,z]of[[-1.3,0,.45],[-1.7,-1.3,.3],[-2.1,-1.7,.15]]){box(F,'tgran',-.4,21.6,a,b,0,z);block(F,-.4,21.6,a,b,0,z)}
{const G=[[0,0],[21.24,0],[ue(14.5),14.5],[uw(14.5),14.5]];flatP('vfl',poly(F,G),[],Z[0]+.004);solid(poly(F,G),[],0,Z[0],'');flatP('tgran',poly(F,rect(-.2,21.3,0,VC)),[],Z[0]+.008)}
/* front glass: five rows of uneven black-framed panes, three pairs of doors */
{const u0=uw(VC)+1,u1=ue(VC)-1,DR=[4.2,9.6,15],rows=[.45,2.95,5.9,9,12.1,15.2,SO];
 for(let j=0;j<6;j++){const[z0,z1]=[rows[j],rows[j+1]],m=j===5?'vspan':'vgl';box(F,'vfr',u0,u1,VC-.05,VC+.1,z1-.06,z1+.06);
  for(const[a,b]of j?[[u0,u1]]:[[u0,3.25],[5.15,8.65],[10.55,14.05],[15.95,u1]]){box(F,m,a,b,VC,VC+.03,z0,z1);let u=a;while(u<b-.02){bx(F,'vfr',u,VC,z0,.08,.16,z1-z0);if(hs()<.35&&j){const w=Math.min(b,u+1.2);box(F,'vfr',u,w,VC-.03,VC+.05,(z0+z1)/2-.03,(z0+z1)/2+.03)}u+=[1.05,1.5,2.1,1.3][hs()*4|0]}bx(F,'vfr',b,VC,z0,.08,.16,z1-z0);if(!j)block(F,a,b,VC-.08,VC+.1,0,SO)}}
 for(const d of DR){block(F,d-.95,d+.95,VC-.08,VC+.1,2.95,SO);for(const k of[-1,1]){bx(F,'vfr',d+k*.95,VC,.45,.1,.2,2.5);const L=F.sub(d+k*.92,VC+.1,k>0?H2+.12:H2-.12);box(L,'vgl',.03,.9,-.01,.02,.5,2.78);for(const x of[.03,.9])bx(L,'vfr',x,0,.47,.07,.06,2.35);for(const z of[.47,1.45,2.76])box(L,'vfr',.03,.9,-.03,.03,z,z+.06)}}
 for(let j=0;j<5;j++)glow(F,u0+.2,u1-.2,VC+.4,rows[j]+.2,rows[j+1]-.15)}
/* name on the inner side of the east upright */
{const[E,l]=wallF(F,[ue(VC)-1,VC],[20.24,0]),[c,g]=canvas(1024,430);g.fillStyle='#f2f2f0';g.fillRect(0,0,1024,430);g.fillStyle='#1f2f63';g.lineWidth=30;g.strokeStyle='#1f2f63';g.beginPath();g.moveTo(60,60);g.lineTo(150,230);g.lineTo(240,60);g.stroke();g.beginPath();g.arc(150,70,22,0,7);g.fill();g.font='700 148px Archivo,sans-serif';g.textBaseline='middle';g.fillText('Venture',300,120);g.fillText('Lab',300,262);g.font='600 60px Archivo,sans-serif';g.fillText('TIET, PATIALA',300,380);const m=new THREE.Mesh(new THREE.PlaneGeometry(2.5,1.05),new THREE.MeshStandardMaterial({map:tex(c),roughness:.6})),p=E.at(l/2,-.03);m.position.set(p[0],3.6,-p[1]);m.rotation.y=E.A;m.name='venture sign';gV.add(m)}

/* ---------- inside: atrium, galleries, corridor ---------- */
const CO=[.8,3.2],BK=14.5,wl=(E,l,z0,z1,o=[],m='vint')=>{for(const[a,b,c,d]of LC.pieces(l,z0,z1,o))if(b-a>.02&&d-c>.02){box(E,m,a,b,0,.12,c,d);block(E,a,b,0,.2,c,d)}};/* room side is v<0 */
const tdoor=(E,x,z,n)=>{box(E,'vfr',x-.56,x+.56,-.04,0,z,z+2.36);box(E,'vtim',x-.5,x+.5,-.07,-.03,z+.02,z+2.3);box(E,'vgl',x+.12,x+.34,-.08,-.07,z+.9,z+2.05);bx(E,'tmul',x-.38,-.11,z+.85,.03,.05,.5);const p=E.at(x+.85,-.03),q=(a,r)=>[p[0]+Math.cos(E.A)*Math.cos(a)*r,z+1.7+Math.sin(a)*r,-(p[1]+Math.sin(E.A)*Math.cos(a)*r)];for(let i=0;i<6;i++){const a=i*PI/3+PI/6;q3('gpot',[p[0],z+1.7,-p[1]],q(a,.17),q(a+PI/3,.17),q(a+PI/3,.17))}if(n)sign(E,n,x+.85,-.035,z+1.42,.62,.13,0,'#f5f5f3','#a31b19')};
/* side walls of the atrium */
for(const[a,b]of[[[ue(VC),VC],[ue(BK),BK]],[[uw(BK),BK],[uw(VC),VC]]]){const[E,l]=wallF(F,a,b),w=a[0]<0;/* room lies on the inner side */
 for(const[z0,z1]of w?[[4.05,16.7]]:[[2.95,16.7]])q3('vint',pt(E,0,.32,z0),pt(E,l,.32,z0),pt(E,l,.32,z1),pt(E,0,.32,z1));block(E,0,l,0,.35,0,SO)}
/* back walls, corridor and rooms on the two floors that can be walked */
const back=F.sub(0,BK,0),L0=uw(BK),R0=ue(BK);
for(let f=0;f<5;f++){const z=Z[f],H=(f<4?Z[f+1]:16.6)-z-(f<4?.5:0);const open=f===0?[[(CO[0]+CO[1])/2-L0,(CO[1]-CO[0])/2,z,z+2.7]]:f===1?[[(CO[1]-6.4)/2-L0,(CO[1]+6.4)/2,z,z+2.9]]:[];const E=back.sub(L0,0,0);wl(E,R0-L0,z,z+H+(f<4?.3:0),open);
 if(f!==1)tdoor(E,2.6,z,f===2?'INCUBATOR ROOM 7':'');tdoor(E,R0-L0-3.4,z,f<2?(f?'INCUBATOR ROOM 4':'VENTURE LAB OFFICE'):'');if(f===2)tdoor(E,7.2,z,'');
 if(f){const Q=[[uw(VG),VG],[ue(VG),VG],[ue(BK),BK],[uw(BK),BK]];flatP('vfl',poly(F,Q),[],z);flatP('vceil',poly(F,Q),[],z-.45,false);box(F,'vwh',uw(VG),ue(VG),VG-.05,VG+.1,z-.5,z+.02);solid(poly(F,Q),[],z-.5,z,'');
  const gap=f===1?[[5.25,6.95]]:[];let u=uw(VG)+.3;const e=ue(VG)-.3,runs=[];for(const[a,b]of gap){runs.push([u,a]);u=b}runs.push([u,e]);for(const[a,b]of runs){for(let x=a;x<=b;x+=.12)bx(F,'vfr',x,VG+.06,z,.018,.018,1.05);box(F,'vfr',a,b,VG+.02,VG+.1,z+1.03,z+1.09);block(F,a,b,VG,VG+.12,z,z+1.15)}
  /* black raking struts along the gallery */if(f<4)for(let i=0;i<5;i++){const a=uw(VG)+1+i*3.4;bar('vfr',[...F.at(a,VG-.1),z-.1],[...F.at(a+3.4,VG-.1),Z[f+1]-.35],.07,8)}}
 for(let u=L0+1.4;u<R0-1;u+=2.6)bx(F,'light',u,13,z+H-.06+(f===4?0:0),1.3,.1,.04)}
const corr=(f,v0,vE,uL)=>{const z=Z[f],H=2.95;flatP('vfl',poly(F,rect(CO[0],CO[1],BK,vE)),[],z);flatP('vceil',poly(F,rect(CO[0],CO[1],BK,vE)),[],z+H,false);solid(poly(F,rect(f?-7:CO[0]-.1,CO[1]+.1,BK-.1,vE)),[],z-.5,z,'');
 const Ea=F.sub(CO[1],vE,-H2),Wb=F.sub(CO[0],v0,H2);wl(Ea,vE-BK,z,z+H);wl(Wb,vE-v0,z,z+H);wl(F.sub(CO[0],vE,0),CO[1]-CO[0],z,z+H);for(let i=0;i<4;i++){tdoor(Ea,3+i*5.4,z,!i?(f?'INCUBATOR ROOM 5':'MAKER SPACE'):'');if(v0+3+i*5.4<vE-1.5)tdoor(Wb,3+i*5.4,z,!i?(f?'INCUBATOR ROOM 6':'MENTOR ROOM'):'')}
 for(let v=BK+1.2;v<vE;v+=2.6)bx(F,'light',2,v,z+H-.04,.1,1.5,.04);bar('tmul',[...F.at(1.2,BK),z+H-.25],[...F.at(1.2,vE),z+H-.25],.12,10)};
corr(0,BK,37,0);corr(1,21,37,0);
/* first floor: open bay with the round room of blue glazed bricks */
{const z=Z[1],a=-6.4,H=2.95;flatP('vfl',poly(F,rect(a,CO[0],BK,21)),[],z);flatP('vceil',poly(F,rect(a,CO[0],BK,21)),[],z+H,false);wl(F.sub(a,21,0),CO[0]-a,z,z+H);wl(F.sub(a,BK,H2),6.5,z,z+H);
 const DG=[],c=F.at(-3.1,17.9),R=2.25,n=40,g=(k,r,y)=>[c[0]+Math.cos(k/n*6.2832)*r,z+y,-(c[1]+Math.sin(k/n*6.2832)*r)];for(let i=0;i<n;i++){const A=g(i,R,0),B=g(i+1,R,0),w=6.2832*R/n;const q=new THREE.BufferGeometry(),D2=g(i+1,R,H),E2=g(i,R,H),nn=k=>[Math.cos(k/n*6.2832),0,-Math.sin(k/n*6.2832)],a0=nn(i),a1=nn(i+1),u0=i*w/2.2,u1=(i+1)*w/2.2,v1=H/2.2;q.setAttribute('position',new THREE.Float32BufferAttribute([...A,...B,...D2,...A,...D2,...E2],3));q.setAttribute('normal',new THREE.Float32BufferAttribute([...a0,...a1,...a1,...a0,...a1,...a0],3));q.setAttribute('uv',new THREE.Float32BufferAttribute([u0,0,u1,0,u1,v1,u0,0,u1,v1,u0,v1],2));DG.push(q)}{const o=new THREE.Mesh(ctx.mergeGeometries(DG),std({map:drumT,roughness:.18}));o.name='blue brick drum';o.castShadow=o.receiveShadow=true;gV.add(o)}solid(E0.circ(c,R+.05,18),[],z,z+H,'')}
/* black rail with upright bars, same collision as the kit's rail */
const brail=(E,a,b,z0,z1)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),G=E.sub(a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0])),n=Math.max(1,Math.round(l/.13)),y=t=>z0+(z1-z0)*t;for(let i=0;i<=n;i++)bx(G,'vfr',l*i/n,0,y(i/n)-.12,.018,.018,1.15);for(const k of[1.04,-.1])bar('vfr',[...G.at(0,0),z0+k],[...G.at(l,0),z1+k],k>0?.032:.05,6);const f=(x,yy)=>y(Math.max(0,Math.min(1,G.inv(x,yy)[0]/l)));solid(poly(G,rect(0,l,-.06,.06)),[],z0-.5,z0+1.05,'',z0===z1?{}:{yf:(x,yy)=>f(x,yy)+1.05,bf:(x,yy)=>f(x,yy)-.6})};
/* black steel stair hanging in the atrium */
{const m=(Z[0]+Z[1])/2,a=F.sub(10.9,6.1,PI),b=F.sub(6.1,7.2,H2);flight(a,3.9,1.6,Z[0],m,'vspan',false);box(F,'vspan',5.2,7,5.2,7.2,m-.2,m);block(F,5.2,7,5.2,7.2,m-.4,m);flight(b,4.35,1.6,m,Z[1],'vspan',false);
 const rl=(p,q,z0,z1=z0)=>brail(F,p,q,z0,z1);rl([10.9,5.25],[7,5.25],Z[0],m);rl([10.9,6.95],[7,6.95],Z[0],m);rl([5.25,5.25],[5.25,7.2],m);rl([5.2,5.25],[7,5.25],m);rl([5.25,7.2],[5.25,VG],m,Z[1]);rl([6.95,7.2],[6.95,VG],m,Z[1]);for(const[u,v]of[[5.3,5.3],[6.9,5.3]])bar('vfr',[...F.at(u,v),m-.2],[...F.at(u,v),16.6],.02,6);
 /* closed under the low part of both flights */block(F,5.3,6.9,7.3,9,Z[0],m-.35);box(F,'vtim',5.4,6.8,7.4,8.9,Z[0],Z[0]+.5)}
/* meeting box pushed out over the atrium on the second floor */
{const z=Z[2],a=[-3.3,3.5,8.4,VG];box(F,'vfr',a[0],a[1],a[2],a[3],z-.4,z);box(F,'vfr',a[0],a[1],a[2],a[3],z+2.7,z+3);for(let u=a[0];u<=a[1]+.01;u+=1.133)bx(F,'vfr',u,a[2]+.05,z,.09,.09,2.7);box(F,'vgl',a[0],a[1],a[2]+.04,a[2]+.07,z,z+2.7);for(const u of[a[0]+.05,a[1]-.05]){box(F,'vgl',u-.02,u+.02,a[2],a[3],z,z+2.7);for(const v of[8.45,10,11.4])bx(F,'vtim',u,v,z,.1,.12,2.7)}bx(F,'vtim',.1,9.9,z+.7,3.6,1.1,.06);bx(F,'light',.1,9.9,z+2.66,3.2,.12,.04)}
/* lobby furniture: long timber tables with white chairs, grey lounge chairs, cubes, desk */
const chr=(u,v,a)=>{const G=F.sub(u,v,a);bx(G,'vlt',0,0,.88,.44,.44,.05);bx(G,'vlt',0,-.2,.95,.42,.04,.42);for(const x of[-.18,.18])for(const y of[-.18,.18])bx(G,'tmul',x,y,.45,.03,.03,.44)};
for(const[u,v,l]of[[1.4,6,3.8],[1.4,9.4,3.8],[14.9,9.3,3]]){bx(F,'vtim',u,v,1.17,l,.95,.06);for(const x of[-.42,.42])box(F,'vfr',u+x*l-.04,u+x*l+.04,v-.4,v+.4,.45,1.17);so(F,u,v,l,.95,.45,1.25);for(let x=-l/2+.5;x<l/2;x+=.75){chr(u+x,v-.8,PI);chr(u+x,v+.8,0)}}
for(const[u,v,a]of[[-3.6,7,H2],[-3.8,9,H2],[17,6.3,-H2],[17,4.7,-H2]]){const G=F.sub(u,v,a);bs(G,'tgrey',0,0,.45,.8,.75,.4);bx(G,'tgrey',0,.33,.85,.8,.14,.42)}for(const[u,v,m]of[[-4.6,12.4,'tyel'],[-4,13.2,'tgrey'],[-5.1,13.4,'tgrey']])bs(F,m,u,v,.45,.45,.45,.45);
bs(F,'vtim',11.4,13,.45,2.6,.6,1.05);sign(F,'VENTURE LAB',11.4,12.67,1.05,1.9,.3,0,'#b98754','#ffffff');for(const[u,v]of[[-.2,3.8],[18,3.8],[13.6,13.6]]){window.PH.in(F,'H43',u,v,.45,u*2.3,{h:1.45});so(F,u,v,.5,.5,.45,1.3)}
/* rooms behind the walls are closed */
solid(poly(F,[[-11.1,22.3],[uw(BK),BK+.2],[CO[0]-.12,BK+.2],[CO[0]-.12,39.9],[-9.3,39.9]]),[],0,3.5,'');solid(poly(F,[[CO[1]+.12,BK+.2],[ue(BK),BK+.2],[11.5,20.5],[13.1,39.9],[CO[1]+.12,39.9]]),[],0,16.6,'');solid(poly(F,[[-11.1,22.3],[-6.6,21.2],[CO[0]-.12,21.2],[CO[0]-.12,39.9],[-9.3,39.9]]),[],3.5,16.6,'');solid(poly(F,[[-11.1,22.3],[uw(BK),BK],[-6.6,BK],[-6.6,21.2]]),[],3.5,16.6,'');solid(poly(F,rect(CO[0]-.2,CO[1]+.2,37.1,39.9)),[],0,16.6,'');solid(poly(F,rect(-6.6,CO[1]+.2,BK+.2,37.2)),[],7,16.6,'');solid(poly(F,[[0,0],[21.24,0],[ue(BK),BK],[uw(BK),BK]]),[],16.6,19,'');
solid(C.buildings.find(b=>b.n==='Venture Lab').o,[],0,20,'Venture Lab',{ghost:true,l:5,e:2,note:'Rebuilt from photos of October and November 2026'});
/* red potted palms on the terrace, black and white kerb along the drive side */
for(const[k,u]of[-1.6,2.2,7,12.3,17.4,22.8].entries()){window.PH.at(F,'H03',u,-2.9,k*2.1,{h:1.32+.07*(k%3)});so(F,u,-2.9,.6,.6,0,1.2)}
E0.V=F;E0.VZ=Z}
flush(gV);

/* ==================================================  lawns and paths  ================================================== */
{const{BR,SR,PATHS,LAWN,LAWN2,BEDA,BEDB,FOOT,APRON,TERR}=E0,add=(q,m,o,s,n)=>{m.name='e_'+n;flat(cw(q),m,o,s)},tp=P=>triPoly(P,[]);
 const agg=()=>tex(speck(512,'#8a5f58',['#6f4a45','#a27a72','#7c544e','#b18c84'],16000,2.2)[0]);
 const grass=()=>new THREE.MeshStandardMaterial({map:T.lawn,color:0xe2ffc0,roughness:1});flat(tp(LAWN),grass(),-87.6,6);flat(tp(LAWN2),grass(),-87.6,6);
 /* slab paths: speckled red-brown concrete, a pale joint every 5 m, pale kerb */
 const red=[],jt=[],kb=[];for(const{f,w}of PATHS){red.push(...strip(f,0,f.len,-w,w));for(let d=3;d<f.len-.5;d+=5)jt.push(...strip(f,d,d+.1,-w,w));for(const s of[-1,1])kb.push(...strip(f,0,f.len,s*(w+.09)-.09,s*(w+.09)+.09))}
 kb.push(...strip(BR,0,BR.len-13,10,10.3));red.push(...strip(BR,0,BR.len-13,4,10),...tp(FOOT),...tp([[586,138.9],[601,138.9],[606.5,144],[604,150.4],[599,150.4],[594,143.1],[586,143.1]]));
 for(let d=2;d<BR.len-13;d+=4.6){const a=BR(d,4),b=BR(d+2.3,10),x=(b[0]-a[0])/6.6,y=(b[1]-a[1])/6.6,h=.07;jt.push([a[0]-y*h,a[1]+x*h],[b[0]-y*h,b[1]+x*h],[b[0]+y*h,b[1]-x*h],[a[0]-y*h,a[1]+x*h],[b[0]+y*h,b[1]-x*h],[a[0]+y*h,a[1]-x*h])}
 add(kb,fm(paleT,{color:0xf0e6d8}),-80.272,1.6,'kerb');add(red,fm(agg()),-80.27,2.4,'red paving');add(jt,new THREE.MeshStandardMaterial({color:0xddd6cc,roughness:.9}),-80.262,1,'joints');
 /* brick road with grey bands */
 add([...strip(SR,0,SR.len,-3.1,3.1),...strip(BR,0,BR.len,-4,4)],fm(T.paver,{color:0xe08e78}),-80.255,1.9,'brick road');
 {const g=[];for(const[a,b]of[[-4.1,-3.1],[-1.35,-.75],[.75,1.35],[3.1,4.1]])g.push(...strip(BR,0,BR.len,a,b));for(const[a,b]of[[-3.3,-2.7],[2.7,3.3]])g.push(...strip(SR,0,SR.len,a,b));add(g,fm(paleT,{color:0xb9bdc2}),-80.25,1.7,'grey bands')}
 /* Venture Lab terrace: pale aggregate with grey strips */
 add([...tp(APRON),...tp(TERR)],fm(tex(speck(512,'#c2a79c',['#a88c82','#d8c2b8','#b4978d','#e3d2c9'],15000,2.3)[0])),-80.268,2.4,'terrace');{const V=E0.V,g=[];for(let u=-2;u<24;u+=4.4)g.push(...cw(tp(poly(V,rect(u,u+.35,-6.5,-2.1)))));add(g,fm(paleT,{color:0xaeb1b4}),-80.258,1.6,'terrace strips')}
 /* drive in front of TSLAS keeps its asphalt; paving up to the steps */
 add(tp(poly(E0.T,rect(39.5,54.5,-1,1.6))),fm(paleT,{color:0xd4d2cc}),-80.266,1.8,'entrance paving');
 for(const[i,q]of E0.PSG.entries())add(tp(poly(E0.T,q)),fm(paleT,{color:0xcdbcb0}),-80.262+i*.0005,1.4,'passage paving '+i);
 add([...tp(BEDA),...tp(BEDB)],new THREE.MeshStandardMaterial({map:T.dirt,color:0xcbb090,roughness:1}),-80.45,4,'beds');
 /* round island in the drive */const RC=[558.6,166.05];add(E0.circ(RC,4.9,28).flatMap((p,i,a)=>[RC,p,a[(i+1)%28]]),grass(),-80.24,6,'island');for(let i=0;i<20;i++){const a=i/20*6.283,p=[RC[0]+Math.cos(a)*4.4,RC[1]+Math.sin(a)*4.4];cyl('gleaf',...p,0,.5,.42,.36,8)}solid(E0.circ(RC,4.7,16),[],0,.7,'');
 /* turning circles and sitting places at the ends that had nothing near */
 const as=[],kp=[],ft=[],dk=(q,x,y,r)=>{for(let i=0;i<28;i++)q.push([x,y],[x+Math.cos(i*.2244)*r,y+Math.sin(i*.2244)*r],[x+Math.cos((i+1)*.2244)*r,y+Math.sin((i+1)*.2244)*r])};
 for(const[x,y,r,k]of E0.pads){if(k===1){dk(ft,x,y,r);for(const a of[.8,2.9]){const B=W0.sub(x,y,a);bs(B,'gconc',0,r-.5,0,1.5,.42,.44)}}else{dk(kp,x,y,r+.8);dk(as,x,y,r);if(k===2){for(let i=0;i<10;i++){const a=i*.628;cyl('gleaf',x+Math.cos(a)*1.25,y+Math.sin(a)*1.25,0,.55,.42,.34,8)}solid(E0.circ([x,y],1.6,12),[],0,.7,'')}}}
 /* unnamed, so they get the same scanned surface as the roads */const as1=(q,map,c,o,s)=>flat(cw(q),new THREE.MeshStandardMaterial({map,color:c,roughness:1}),o,s);as1(kp,T.paver,0xd6cdbf,-86.02,2);as1(as,T.asphalt,0xffffff,-81.01,4);as1(ft,T.paver,0xe0c9b4,-85.02,2);

 /* granite bollards between the brick and the red paving, one reddish, some black */
 let i=0;for(let d=1.5;d<BR.len-13;d+=1.62,i++){const[x,y]=BR(d,4.35),m=i>18&&(i%7===3||i%7===4)?'#4a4d52':i===24?'#a4584c':undefined;window.PH('H01',x,y,i*1.7,{sy:.56/.62,sx:.95,sz:.95,col:m});so(W0,x,y,.34,.34,0,.8)}
 /* black bollard lights with white heads along the lawn */
 for(let d=5;d<37;d+=3.9){const[x,y,a]=BR(d,-4.55);cyl('gfoot',x,y,0,.03,.17);cyl('gblk',x,y,.03,.86,.075,.075,14);cyl('glamp',x,y,.89,.13,.07,.07,14);cyl('gblk',x,y,1.02,.025,.08,.08,14);so(W0,x,y,.18,.18,0,1.05);if((d-5)%7.8<.1)lamps.push([x,y,a])}
 /* second row of lantern pillars, north side */for(const d of[9.7,24.8,40]){const[x,y,a]=GROUNDS_PLAN.bk(d,-2.3);LC.gk.pillar(x,y,a)}
 /* thin lamp posts along the path to the ramp */
 {const f=PATHS[0].f;for(let d=5;d<f.len-10;d+=8){const[x,y,a]=f(d,2.75);cyl('gfoot',x,y,0,.14,.16);cyl('gblk',x,y,.14,3.2,.045,.038,8);bx(W0.sub(x,y,a),'gblk',0,0,3.34,.3,.3,.06);cyl('glamp',x,y,3.3,.04,.1);so(W0,x,y,.18,.18,0,3.3);lamps.push([x,y,a])}}
 /* floodlight mast */
 {const[x,y]=[548.4,107.2];cyl('gfoot',x,y,0,.25,.45);cyl('gdrum',x,y,.25,15.6,.17,.08,12);cyl('gdrum',x,y,15.4,.07,.95,.95,20);bar('gdrum',[x,y,15.8],[x,y,16.9],.02,5);for(let k=0;k<8;k++){const a=k*.785,E=W0.sub(x+Math.cos(a)*.95,y+Math.sin(a)*.95,a);bar('gblk',[x+Math.cos(a)*.9,y+Math.sin(a)*.9,15.45],[x+Math.cos(a)*1.05,y+Math.sin(a)*1.05,15.8],.03,5);bx(E,'gblk',.18,0,15.72,.16,.46,.4);bx(E,'glamp',.27,0,15.76,.03,.4,.32)}so(W0,x,y,.6,.6,0,16)}
 /* beds of dark purple plants */
 {const P=[],N=[],K=[];for(let k=0;k<34;k++){const a=k*2.399,r=.02+.13*Math.sqrt(k/34),z=.06+.72*((k*7)%34)/34,l=.1+.07*((k*5)%7)/7,w=.026,c=Math.cos(a),s=Math.sin(a),q=(d,o,y)=>[c*d-s*o,z+y,-(s*d+c*o)],A=q(r,0,0),B=q(r+l*.5,w,.07),D=q(r+l,0,.05),E=q(r+l*.5,-w,.07);P.push(...A,...B,...D,...A,...D,...E);const t=.75+.5*z;for(let j=0;j<6;j++){N.push(c*.4,.85,-s*.4);K.push(.085*t,.022*t,.05*t)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));
  const pts=[],ins=(x,y,Q)=>{let r=false;for(let i=0,j=Q.length-1;i<Q.length;j=i++){const a=Q[i],b=Q[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};for(const[B,dn]of[[BEDA,.3],[BEDB,.36]]){const xs=B.map(p=>p[0]),ys=B.map(p=>p[1]);for(let x=Math.min(...xs);x<Math.max(...xs);x+=dn)for(let y=Math.min(...ys);y<Math.max(...ys);y+=dn){const X=x+hs()*.25,Y=y+hs()*.25;if(ins(X,Y,B)&&hs()<(B===BEDA?.96:.72))pts.push([X,Y])}}
  const m=new THREE.MeshLambertMaterial({vertexColors:true,side:2}),o=new THREE.InstancedMesh(g,m,pts.length),X=new THREE.Matrix4(),Q=new THREE.Quaternion(),U=new THREE.Vector3(0,1,0);m.name='purple plants';o.name='purple beds';pts.forEach(([x,y],i)=>{const s=.8+hs()*.45;o.setMatrixAt(i,X.compose(new THREE.Vector3(x,0,-y),Q.setFromAxisAngle(U,hs()*6.28),new THREE.Vector3(s,s*(.85+hs()*.35),s)))});o.computeBoundingSphere();o.receiveShadow=true;gL.add(o)}
 /* young staked trees on the lawns */
 for(const[x,y,h]of[[575,153,4.6],[588,153.5,5],[601,154,4.4],[567,156,4.2],[611,160,4.8],[599,163.5,5.2],[584,161.5,4.6],[593,158,4.4],[553,144.9,4.6],[587,145.6,4.8],[569,137.8,4.4],[578,138.2,4.7],[559,138,4.5],[606,108,4.5],[611,118,4.8],[612,129,4.6]])LC.gk.sapling(x,y,h,.9);
 flush(gL)}

/* ==================================================  light, names, places  ================================================== */
{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(gl,3));const wm=new THREE.MeshBasicMaterial({color:0,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:2}),o=new THREE.Mesh(g,wm);o.name='east window light';o.visible=false;world.add(o);const day=LC.day;LC.day=(d,n)=>{day(d,n);o.visible=n>.02;wm.color.setRGB(.42*n,.36*n,.25*n)}}
const F=E0.T,V=E0.V,Z=E0.TZ,Y=E0.VZ,hI=LC.hmIn,hW=LC.hmWhere;
const ti=(x,y,z)=>{const p=F.inv(x,y);const e=Math.min(p[0],100.2-p[0]);if(z<.3||z>10.6||p[1]<(z<3.7?5.4:z<7.5?4.3:3.8)||p[1]>(z<3.7?22.6:z<7.5?24:25)||e<(z<7.5?E0.ur(z<3.7?.6:4.2):17.2))return;return z<3.7?0:z<7.5?1:2},vi=(x,y,z)=>{const p=V.inv(x,y);if(p[1]<3.05||p[1]>37.2||p[0]<E0.uw(Math.min(40,p[1]))||p[0]>E0.ue(Math.min(40,p[1]))||z<.3||z>6.5)return;return z<3.7?0:1};
LC.lights.push(...[[[47,9],[31,9.5],[31,18.5],[62,9.5],[60.5,18.6],[72,18.6]],[[47,10],[24,8.5],[33,9],[25.6,19.2],[64,9.2],[61,19]],[[47,9],[47,15.5],[58,8],[65,8],[72,8],[79,8]]].map((p,j)=>({['ts'+j]:1,h:Z[j]+2.55,p:p.map(p=>F.at(...p))})),...[0,1].map(j=>({['vl'+j]:1,h:Y[j]+2.5,p:(j?[[-3,13],[4,13],[10,13],[-1,16],[2,24],[2,32]]:[[1,6],[9,6],[16,6],[2,13],[10,13],[2,24]]).map(p=>V.at(...p))})));
LC.hmIn=(x,y,z)=>{let j=ti(x,y,z);if(j!==undefined)return'ts'+j;j=vi(x,y,z);return j!==undefined?'vl'+j:hI(x,y,z)};
LC.hmWhere=(x,y,z)=>{let j=ti(x,y,z);const L=['Ground floor','First floor'];if(j!==undefined){const p=F.inv(x,y);const[u,v]=p,S=v<13,cor=v>=13&&v<=15.4;return['TSLAS: '+(u>40&&u<54?(j?'landing':'entrance lobby'):cor&&j<2?'corridor':j>1?(u<40?'corridor':'multi-purpose hall'):u<40?(S?(j?(u<27.5?'music room':'psychology and cognitive science lab'):'art studio'):j?'classroom':'art gallery'):S?(j?'behavioural economics lab':'study hall'):j?'ACT Centre computer lab':'Flavours Café'),['Ground floor','First floor','Top floor'][j],0]}j=vi(x,y,z);if(j!==undefined){const p=V.inv(x,y);return['Venture Lab: '+(p[1]>21?'corridor':j?(p[1]>14.5?'blue brick room':'gallery'):p[1]>14.5?'corridor':'atrium'),L[j],0]}return hW(x,y,z)};
const pl=(n,p,q,z=0,o={})=>LC.places.push({n,x:p[0],y:p[1],z,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),...o});
pl('TSLAS: front from the lawn',[561,111],[604,186]);pl('TSLAS: entrance lobby',F.at(47,8),F.at(47,20),Z[0],{in:1});pl('TSLAS: drive-through passage',F.at(27,-9.5),F.at(16,6));pl('TSLAS: art studio',F.at(37,9.4),F.at(24,9.2),Z[0],{in:1});pl('TSLAS: art gallery',F.at(38.4,20.6),F.at(26,19.6),Z[0],{in:1});pl('TSLAS: Flavours Café',F.at(60.6,16.2),F.at(72,20.6),Z[0],{in:1});pl('TSLAS: music room',F.at(25.2,12.2),F.at(21,5.6),Z[1],{in:1});pl('TSLAS: psychology lab',F.at(35.6,12.2),F.at(30,7),Z[1],{in:1});pl('TSLAS: classroom',F.at(29.2,19.2),F.at(21,19),Z[1],{in:1});pl('TSLAS: behavioural economics lab',F.at(55.4,9.15),F.at(75,9.1),Z[1],{in:1});pl('TSLAS: ACT Centre computer lab',F.at(55.4,19),F.at(65,18),Z[1],{in:1});pl('TSLAS: multi-purpose hall',F.at(55.4,8),F.at(75,7.6),Z[2],{in:1});
pl('Venture Lab: atrium',V.at(9.6,3.9),V.at(3,12),Y[0],{in:1});pl('Venture Lab: first-floor gallery',V.at(13,13),V.at(-2,10),Y[1],{in:1});pl('Venture Lab: blue brick room',V.at(2,13.4),V.at(-3.5,18),Y[1],{in:1});
pl('East lawns: path to the Learning Centre ramp',[607,116],[520,92]);pl('East lawns: brick road at dusk',BRp(47,-1.5),[540,112]);
function BRp(d,o){return E0.BR(d,o).slice(0,2)}
};
