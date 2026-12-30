/* Directorate (admin block) with its curved canopy, forecourt and fountain pool.
   Modelled by hand from public photographs, the official 360 tour and the satellite view.
   Fountain pool (three views sent by the user on 26 December 2026: straight down, high angle, eye level): outline, crescent island, lamps and jets traced
   from the straight-down view and laid over the pool's place, length and direction in the satellite view. Wall height, water level and jet heights are estimated.
   Local frame: origin at the tower's front left corner, u east along the front, v into the building, metres. */
(()=>{
const A0=.11,O0=[537,-213.5],L2W=(u,v)=>[O0[0]+u*Math.cos(A0)-v*Math.sin(A0),O0[1]+u*Math.sin(A0)+v*Math.cos(A0)];
/* satellite picture position to campus metres */
const S=(a,b)=>[588+(a-865)*.106,-194.3-(b-109)*.106];
const smooth=(P,k=6)=>{const o=[],n=P.length;for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];for(let j=0;j<k;j++){const t=j/k,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);o.push([f(0),f(1)])}}return o};
const area=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2;
const off=(P,d)=>P.map((p,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[p[0]+y/l*d,p[1]-x/l*d]});
/* straight-down view of the fountain (pixels) to campus metres; its top is east */
const FC=S(427,445),FA=.157,FP=(x,y)=>{const a=((x-570)*.1395-(y-645)*.99)*.0215,r=((x-570)*.99+(y-645)*.1395)*.0198;return[FC[0]+Math.cos(FA)*a+Math.sin(FA)*r,FC[1]+Math.sin(FA)*a-Math.cos(FA)*r]};
const ccw=P=>area(P)<0?P.reverse():P,trace=(P,k)=>ccw(smooth(P.map(p=>FP(...p)),k)),CW=.5;
/* outer kerb of the stepped fountain after the 2026 satellite view (moved 1.4 m south so that it clears the canopy), each step inward by .65 m */
const oval=P=>ccw(smooth(P,4)),CP=oval([[530,-230.4],[530.4,-227.8],[531.8,-225.9],[534.2,-224.1],[537.4,-222.6],[541,-221.6],[545,-221.2],[549,-221.4],[552.6,-222.1],[555.4,-223.5],[557,-225.3],[557.4,-227.4],[556.6,-229.4],[555,-230.8],[553,-231.5],[550.2,-231.9],[547,-232.2],[544.6,-232.9],[542.2,-234.2],[539.8,-235.4],[537.4,-236],[534.6,-236],[532.2,-234.8],[530.6,-232.8]].map(([x,y])=>[x,y-1.4])),STEP=[[0,.3,.2],[.8,1.05,.55],[1.45,1.7,.67],[2.1,2.4,.8]],pool=off(CP,-2.4);
const BC=[541.4,-230.4],BR=2.75,ring=r=>ccw([...Array(40)].map((_,i)=>[BC[0]+Math.cos(i*Math.PI/20)*r,BC[1]+Math.sin(i*Math.PI/20)*r])),island=ring(BR);
const CC=[6.5,-56.1],RF=48,RB=53.6,arc=(r,s)=>[CC[0]+Math.sin(s)*r,CC[1]+Math.cos(s)*r],TH=14.5/RF;
const eastFront=[[551.2,-209.7],[555,-208.4],[559.2,-208],[565,-208.6],[570.8,-209.7],[576.6,-211.1],[582.4,-212.8]];
const outline=[L2W(-25,1.6),L2W(0,1.6),L2W(0,0),L2W(14,0),...eastFront,[588,-194.3],[578.4,-191.4],[570.1,-190.2],[560.8,-189.5],[560.4,-194.4],L2W(14,17),L2W(-25,16.8)];
const fore=[[285,300],[545,285],[615,350],[700,392],[800,425],[850,470],[700,522],[560,537],[420,548],[300,562],[180,592],[95,604],[55,570],[170,480],[245,395]].map(p=>S(...p));
const lawn=smooth([[555.6,-222.8],[560,-224],[566,-226],[570,-228.4],[571.8,-231.4],[570.4,-233.2],[562,-234.2],[554,-235.4],[549.6,-235.4],[545.6,-234.4],[549,-229]],3);
window.ADMIN_PLAN={pool,CP,island,off,fore,lawn,outline,keep:off(CP,1.9),
 patch(C){const b=C.buildings.find(b=>b.n==='Directorate');b.o=outline;b.s='admin';b.h=[];const p=L2W(3,-28.4);b.spot={x:p[0],y:p[1],yaw:-.02,c:L2W(6,8)};
  const r=C.roads.find(r=>r.p.length===9&&Math.abs(r.p[4][0]-539.7)<.1);if(r)r.p=[r.p[0],[519.4,-235.5],...[-.34,-.22,-.1,.02,.14,.25,.34].map(t=>L2W(...arc(49.2,t))),[567,-224.4],r.p[8]];
  return this}};

/* concrete setts in courses of two heights, tones mixed at random; the picture covers 4 m */
const cobbles=window.COBBLES=(canvas,tex,rnd,cols)=>{const[c,g]=canvas(1024);g.fillStyle='#4a453f';g.fillRect(0,0,1024,1024);let y=0,j=0;while(y<1024){const h=[60,60,28,60,48][j++%5]*1024/1024,H=Math.min(h,1024-y);let x=-rnd()*60;const x0=x;while(x<1024+x0-20){const w=Math.min(56+rnd()*44,1024+x0-x),k=rnd()*22-11,q=cols[rnd()*cols.length|0];for(const d of[0,1024])if(x+d<1024){g.fillStyle=`rgb(${q.map(v=>v+k|0)})`;g.fillRect(x+d+2,y+2,w-4,H-4);for(let i=0;i<9;i++){g.globalAlpha=.09;g.fillStyle=rnd()<.5?'#fff':'#211';g.fillRect(x+d+3+rnd()*(w-14),y+3+rnd()*(H-9),2+rnd()*9,1+rnd()*4)}g.globalAlpha=1}x+=w}y+=h}return tex(c)};
window.ADMIN=ctx=>{
const {THREE,LC,C,solid,tex,canvas,ground,scene,world,flat,triPoly,scanTex,rnd,mergeGeometries,sun,mobile,me}=ctx,{frame,bx,bs,so,rail,q3,flatP,P3,poly,sign,put,M,flush,cafe}=LC.kit;
const G=new THREE.Group();world.add(G);sign.to=G;const F=frame(...O0,A0),at=(u,v)=>F.at(u,v),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const std=o=>new THREE.MeshStandardMaterial({roughness:.85,side:2,...o});

/* ---------- materials ---------- */
const tiles=(base,tone,w,h,n=[4,3],joint='#0004')=>{const[c,g]=canvas(512);const W=512/n[0],H=512/n[1];for(let j=0;j<n[1];j++)for(let i=-1;i<n[0];i++){const k=(rnd()-.5)*tone;g.fillStyle=`rgb(${base.map((v,q)=>v+k*(q?.75:1)|0).join()})`;g.fillRect(i*W+(j%2)*W/2,j*H,W+1,H+1);for(let q=0;q<26;q++){g.fillStyle=rnd()<.5?'#fff':'#300';g.globalAlpha=.05*rnd();g.fillRect(i*W+(j%2)*W/2+rnd()*W,j*H+rnd()*H,8+rnd()*40,2+rnd()*8)}g.globalAlpha=1;g.strokeStyle=joint;g.lineWidth=1.6;g.strokeRect(i*W+(j%2)*W/2,j*H,W,H)}return tex(c)};
const frieze=(()=>{const[c,g]=canvas(512,256);g.fillStyle='#a85f49';g.fillRect(0,0,512,256);for(let i=0;i<6;i++)for(const[o,k]of[[0,'#7a3f2e'],[5,'#c98068']]){g.strokeStyle=k;g.lineWidth=o?3:6;g.beginPath();for(let x=0;x<=512;x+=8){const y=i*42.7+18+o+Math.sin(x/512*12.566+i*.5)*8;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}return tex(c)})();
const slate=(()=>{const[c,g]=canvas(1024);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const k=rnd()*30-15;g.fillStyle=`rgb(${78+k|0},${94+k|0},${92+k|0})`;g.fillRect(i*256,j*256,256,256);for(let q=0;q<60;q++){g.globalAlpha=.08*rnd();g.fillStyle=rnd()<.5?'#b5c2b8':'#10201f';g.fillRect(i*256+rnd()*220,j*256+rnd()*240,10+rnd()*70,1+rnd()*4)}g.globalAlpha=1;g.strokeStyle='#a9aca0';g.lineWidth=2;g.strokeRect(i*256,j*256,256,256)}g.fillStyle='#cfc9ba';for(const k of[0,512]){g.fillRect(k-9,0,18,1024);g.fillRect(0,k-9,1024,18)}g.fillRect(1015,0,9,1024);g.fillRect(0,1015,1024,9);return tex(c)})();
const pane=(()=>{const[c,g]=canvas(512),[e,h]=canvas(512);h.fillStyle='#000';h.fillRect(0,0,512,512);for(let i=0;i<8;i++){const l=g.createLinearGradient(0,0,0,512),d=rnd();l.addColorStop(0,d<.3?'#6d7c80':'#3c474a');l.addColorStop(1,'#1c2224');g.fillStyle=l;g.fillRect(i*64,0,64,512);if(rnd()<.5){g.fillStyle=['#b9ab8e','#8e9a98','#cfc7b2'][rnd()*3|0];g.globalAlpha=.55;g.fillRect(i*64,0,64,120+rnd()*220);g.globalAlpha=1}g.fillStyle='#22201d';g.fillRect(i*64,0,5,512);g.fillRect(i*64,250,64,6);if(rnd()<.55){h.fillStyle='#ffdfae';h.fillRect(i*64+5,0,58,512)}}return[tex(c),tex(e)]})();
const jali=(()=>{const[c,g]=canvas(256);g.fillStyle='#8d3b30';g.fillRect(0,0,256,256);g.globalCompositeOperation='destination-out';const hole=(x,y)=>{g.beginPath();for(let i=0;i<6;i++)g.lineTo(x+Math.cos(i*1.0472)*48,y+Math.sin(i*1.0472)*44);g.fill()};for(const[x,y]of[[64,64],[192,64],[0,128],[128,128],[256,128],[64,192],[192,192],[0,0],[128,0],[256,0],[0,256],[128,256],[256,256]])hole(x,y);g.globalCompositeOperation='source-over';return tex(c)})();
const floral=(()=>{const[c,g]=canvas(512);g.fillStyle='#46591f';g.fillRect(0,0,512,512);for(let i=0;i<9000;i++){g.strokeStyle=['#6f8a33','#8ba447','#31431a','#a3a04e'][rnd()*4|0];const x=rnd()*512,y=rnd()*512,a=rnd()*6.3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*9);g.stroke()}for(let i=0;i<170;i++){g.fillStyle=rnd()<.93?'#c71461':'#e07a2c';g.beginPath();g.arc(rnd()*512,rnd()*512,3+rnd()*4,0,7);g.fill()}return tex(c)})();
Object.assign(M,{
 sst:[std({map:tiles([176,98,76],40,1,1),roughness:.9}),2.9],frieze:[std({map:frieze}),1.6],beige:[std({map:tiles([232,196,158],16,1,1,[3,3],'#0002')}),4.2],
 creamw:[std({color:0xe6d5a2}),1],creami:[std({color:0xefe4c8}),1],finw:[std({color:0xdcdad3}),1],soffit:[std({color:0xeee9dc}),1],canred:[std({color:0xb35a45}),1],pier:[std({map:tiles([139,92,80],20,1,1,[1,4])}),2.4],
 pane:[std({map:pane[0],emissiveMap:pane[1],emissive:0xffffff,emissiveIntensity:0,roughness:.16,envMapIntensity:1.5}),5.2],glassd:[std({color:0x24343a,roughness:.07,metalness:.35,envMapIntensity:1.6}),1],jali:[std({map:jali,alphaTest:.5}),.62],
 slate:[std({map:slate,roughness:.22,envMapIntensity:1.3}),2.6],coping:[std({color:0xc26a56}),1],poolb:[std({color:0x1f86cf,roughness:.6}),1],floral:[std({map:floral}),1.7],
 maroon:[std({color:0x7a2119}),1],sofa:[std({color:0x5d6066,roughness:1}),1],gold:[std({color:0xc79a3c,metalness:.7,roughness:.35}),1],carpet:[std({color:0xb0182a,roughness:1}),1],yel:[new THREE.MeshStandardMaterial({color:0xffd21c,emissive:0xffc400,emissiveIntensity:1.5}),1],tired:[std({color:0xd4141c,roughness:.35}),1],dstone:[std({color:0x3d3836,roughness:.4}),1],orangew:[std({color:0xc4702a}),1],ptred:[std({color:0x9c3a26}),1],ptgreen:[std({color:0x1f6b58,roughness:.5}),1],core:[std({color:0x3f4d18}),1],barkp:[std({color:0x5c4a38}),1]});
const day=LC.day;LC.day=(d,n)=>{day(d,n);M.pane[0].emissiveIntensity=n*.7;LC.dayK=d};

/* ---------- wings ---------- */
const H=9.2,ends=[];
const wall=(E,l,Z,m='creamw',v=.15,d=.3)=>{for(const[a,b]of Z)bx(E,m,l/2,v,a,l+.02,d,b-a)};
const seg=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])),l]};
const wing=(p,q,east,fins=true)=>{const[E,l]=seg(p,q);
 if(east){wall(E,l,[[0,1.1],[6.8,H]]);wall(E,l,[[2.6,4.6]],'creamw',.34,.2);for(const[a,b]of[[1.1,2.6],[4.6,6.8]])bx(E,'pane',l/2,.42,a,l,.06,b-a);if(fins){const n=Math.max(1,Math.round(l/.66));for(let i=0;i<n;i++)bx(E,'creamw',(i+.5)*l/n,.02,1.1,.11,.62,5.7)}for(const z of[1,6.8])bx(E,'creamw',l/2,-.12,z,l+.1,.5,.13)}
 else{wall(E,l,[[0,1],[2.9,4.9],[6.8,H]]);for(const[a,b]of[[1,2.9],[4.9,6.8]]){bx(E,'pane',l/2,.34,a,l,.06,b-a);if(fins){const n=Math.max(1,Math.round(l/.72));for(let i=0;i<=n;i++)bx(E,'creamw',clamp(i*l/n,.08,l-.08),.02,a,.12,.6,b-a)}for(const z of[a-.12,b])bx(E,'creamw',l/2,-.14,z,l,.5,.12)}}
 bx(E,'canred',l/2,.12,H,l+.06,.42,.12)};
const blank=(p,q,z0=0,z1=H,m='creamw')=>{const[E,l]=seg(p,q);bx(E,m,l/2,.15,z0,l,.3,z1-z0);bx(E,'canred',l/2,.12,z1,l+.06,.42,.12)};
wing(at(-25,1.6),at(-1.2,1.6),false);blank(at(-1.2,1.6),at(0,1.6));blank(at(-25,16.8),at(-25,1.6));wing(at(0,16.8),at(-25,16.8),false);
{const P=eastFront,n=P.length;for(let i=0;i<n-2;i++)wing(P[i],P[i+1],true);const a=P[n-2],b=P[n-1],m=[a[0]+(b[0]-a[0])*.12,a[1]+(b[1]-a[1])*.12];wing(a,m,true);blank(m,b);
 blank(b,[588,-194.3]);const Q=[[588,-194.3],[578.4,-191.4],[570.1,-190.2],[560.8,-189.5]];for(let i=0;i<3;i++)wing(Q[i],Q[i+1],false);blank(Q[3],[560.4,-194.4]);blank([560.4,-194.4],at(14,17))}
const west=[at(-25,1.6),at(0,1.6),at(0,16.8),at(-25,16.8)],east=[at(14,0),...eastFront,[588,-194.3],[578.4,-191.4],[570.1,-190.2],[560.8,-189.5],[560.4,-194.4],at(14,17)];
for(const P of[west,east]){flatP('concrete',P,[],H-.25);solid(P,[],0,H,'Directorate',{l:2,note:'Admin block'})}
/* dishes on the east roof, as in the photographs */
for(const[x,y,r]of[[563,-203.5,1.15],[572,-204.5,1.6],[556,-201,.9]]){const g=new THREE.SphereGeometry(r,20,8,0,6.2832,0,1);g.rotateX(.95);g.translate(x,H+.5+r*.2,-y);put('finw',g);bx(frame(x,y,0),'rail',0,0,H-.2,.12,.12,1.1)}

/* ---------- entrance tower ---------- */
const T1=13.7,T2=14.9,D=17;
/* wall made of an outer and an inner skin with openings [centre, half width, sill, head] */
const skin=(E,l,z0,z1,open,mo,mi,hi=11)=>{for(const[a,b,c,d]of LC.pieces(l,z0,z1,open)){bx(E,mo,(a+b)/2,.12,c,b-a,.24,d-c);so(E,(a+b)/2,.2,b-a,.4,c,d);if(mi&&c<hi)bx(E,mi,(a+b)/2,.32,c,b-a,.16,Math.min(d,hi)-c)}};
skin(F,8.3,0,T1-1.2,[[4.6,3.1,0,3.05],[5.55,2.75,4.75,10.4]],'sst','creami');bx(F,'frieze',4.15,.12,T1-1.2,8.3,.24,1.2);
{const E=F.sub(0,D,-Math.PI/2);bx(E,'sst',D/2,.12,0,D,.24,T1-1.2);bx(E,'frieze',D/2,.12,T1-1.2,D,.24,1.2)}
for(const[a,b,c,d]of LC.pieces(8.3,0,T1,[[5.63,.65,0,2.42]]))bx(F,'sst',(a+b)/2,D-.12,c,b-a,.24,d-c);flatP('concrete',poly(F,[[0,0],[8.3,0],[8.3,D],[0,D]]),[],T1-.3);for(const[u,v,a,b]of[[4.15,.1,8.4,.36],[4.15,D-.1,8.4,.36],[.1,D/2,.36,D]])bx(F,'canred',u,v,T1,a,b,.12);
/* tall window: three panes in a projecting cream frame */
{const u0=2.8,u1=8.3,z0=4.75,z1=10.4;for(const u of[u0+.14,4.72,6.5,u1-.14])bx(F,'beige',u,-.06,z0,.3,.62,z1-z0);for(const z of[z0-.05,z1-.28])bx(F,'beige',(u0+u1)/2,-.08,z,u1-u0,.66,.32);bx(F,'glass',(u0+u1)/2,.14,z0,u1-u0,.05,z1-z0);for(let z=z0+1.1;z<z1-.4;z+=1.12)bx(F,'dark',(u0+u1)/2,.14,z,u1-u0,.09,.06)}
/* white blade */
{const g=new THREE.BufferGeometry(),P=[[-1.25,3.4],[-1.25,16.7],[6.5,14.3],[6.5,3.4]],q=u=>P.map(p=>P3(at(u,p[0]),p[1])),a=q(8.3),b=q(9.1);q3('finw',...a);q3('finw',b[3],b[2],b[1],b[0]);for(let i=0;i<4;i++)q3('finw',a[i],b[i],b[(i+1)%4],a[(i+1)%4]);so(F,8.7,-.5,.8,1.4,3.4,16);bx(F,'dark',8.7,-1.5,16.35,.3,.5,.22);for(let i=0;i<4;i++)bx(F,'dark',8.1,2.2,14.1+i*.45,.5,.5,.14);bx(F,'rail',8.7,2.6,15.6,.05,.05,3.2)}
/* stair tower: beige slab and glass strip inside a red frame */
bx(F,'sst',11.55,.05,T2-.75,4.9,.6,.75);bx(F,'sst',13.55,.05,0,.9,.6,T2-.75);bx(F,'beige',10.6,.2,0,3,.3,T2-.75);bx(F,'glassd',12.6,.3,0,1,.1,T2-.75);bx(F,'finw',12.6,.24,8.6,1,.1,1);for(let z=1.1;z<T2-1;z+=1.18)bx(F,'dark',12.6,.24,z,1,.08,.07);for(const u of[12.12,12.6,13.08])bx(F,'dark',u,.24,0,.06,.08,T2-.75);
bx(F,'sst',13.88,D/2,0,.24,D,T2);bx(F,'sst',11.55,D-.12,0,4.9,.24,T2);bx(F,'sst',9.22,D/2+.2,T1-.4,.24,D-.4,T2-T1+.4);flatP('concrete',poly(F,[[9.1,0],[14,0],[14,D],[9.1,D]]),[],T2-.25);
so(F,11.55,.2,4.9,.5,0,T2);

/* ---------- lobby, from the 360 tour ---------- */
const N=13,Z=3.45,E1=8.3;LC.adminBox=poly(F,[[0,0],[14,0],[14,N],[0,N]]);
flatP('slate',poly(F,[[.2,.1],[13.8,.1],[13.8,N],[.2,N]]),[],.03);
bx(F,'creami',.32,N/2+.15,0,.16,N-.3,10.9);so(F,.2,N/2,.4,N,0,T1);/* a passage at the back leads on to B Block, position from the link's outline (inside look is an estimate) */
const PA=4.98,PB=6.28,PH=2.42,DX=17.1;for(const[a,b,c,d]of LC.pieces(8.4,0,Z,[[(PA+PB)/2,(PB-PA)/2,0,PH]]))bx(F,'creami',(a+b)/2,N+.05,c,b-a,.2,d-c);
for(const[a,b,z0]of[[0,PA,0],[PB,14,0],[PA,PB,PH]])solid(poly(F,[[a,N],[b,N],[b,z0?DX+.9:DX],[a,z0?DX+.9:DX]]),[],z0,T1,z0?'':'Directorate',{l:2,note:'Admin block'});
for(const u of[PA,PB])bx(F,'creami',u,(N+DX)/2+.45,0,.06,DX-N+1,PH);bx(F,'creami',(PA+PB)/2,(N+DX)/2+.45,PH,PB-PA,DX-N+1,.08);flatP('slate',poly(F,[[PA,N],[PB,N],[PB,DX+.9],[PA,DX+.9]]),[],.031);bx(F,'light',(PA+PB)/2,15,PH-.04,.14,1.2,.05);for(const u of[PA-.45,PB+.45])so(F,u,DX+.45,.9,.95,0,PH);
/* west side of the hall opens to the lift and to the waiting area */
{const E=F.sub(E1,0,Math.PI/2);for(const[a,b,c,d]of LC.pieces(N,0,10.9,[[4.4,1.55,0,2.9],[8.55,1.05,0,2.9],[11.65,1.2,0,2.9],[3.6,1.3,5.2,7.6]])){const q=Math.max(a,.26);bs(E,'creami',(q+b)/2,-.3,c,b-q,.6,d-c)};bx(E,'orangew',3.6,-1.4,5.2,2.8,.1,2.6);for(const v of[6.6,10.05])bx(E,'beige',v,-.3,0,v>9?.86:1.36,.72,2.9)}
bx(F,'creami',4.2,9,Z,8.2,8,.35);so(F,4.2,9,8.2,8,Z,Z+.35);bx(F,'creami',4.2,5.1,Z+.35,7.8,.2,10.9-Z-.35);bx(F,'soffit',4.2,2.7,10.8,7.8,4.8,.2);bx(F,'light',4.2,4.9,Z-.02,7,.08,.06);
for(const[u,v]of[[2.4,7],[5.8,7],[2.4,10.6],[5.8,10.6]]){bx(F,'yel',u,v,Z-.03,1.15,.8,.05);bx(F,'finw',u,v,Z-.02,1.35,1,.03)}
/* doors under the big window */
for(const u of[1.7,3.5,5.7,7.55])bs(F,'dstone',u,.15,0,u===3.5||u===5.7?.24:.4,.5,3.05);for(const[a,b]of[[1.9,3.38],[5.82,7.35]]){bs(F,'glass',(a+b)/2,.15,0,b-a,.05,3);bx(F,'dark',(a+b)/2,.15,0,.07,.09,3)}for(const u of[3.62,5.58])bx(F,'glass',u,.95,.05,.05,1,2.6),bx(F,'dark',u,1.45,.05,.07,.06,2.6);bx(F,'dstone',4.6,.15,2.75,2,.4,.3);
/* directorate door, red carpet, notice boards, sofas */
const W=F.sub(.4,0,-Math.PI/2);/* faces into the hall: u runs south */
const wd=(v,w,h,m='maroon')=>{bx(F,m,.45,v,0,.1,w+.3,h+.15);for(const e of[-1,1]){bx(F,'oak',.52,v+e*w/4,.02,.08,w/2-.03,h);for(const z of[.55,1.45])bx(F,'glassd',.57,v+e*w/4,z,.02,w/2-.42,.62)}};wd(7.4,1.9,2.4);bx(F,'carpet',1.2,7.4,.03,1.3,2.5,.03);
const lab=(E,t,u,v,z,w,h,turn,bg,fg)=>sign(E,t,u,v,z,w,h,turn,bg,fg);lab(F,'DIRECTORATE',.5,7.4,2.86,1.9,.24,Math.PI/2,'#efe4c8','#54575a');
for(let i=0;i<4;i++){bx(F,'metal',.43,3+i*.95,1.25,.06,.86,.62);bx(F,'dark',.47,3+i*.95,1.3,.02,.76,.52)}bx(F,'dark',.45,1.8,1.7,.08,.9,.52);
const sofa=(u,v,a,l=1.9)=>{const S=F.sub(u,v,a);so(S,0,0,l,.8,.08,.44);window.PH.in(S,'H11',0,0,0,0,{sx:l/1.9,col:M.sofa[0].color})};sofa(1.1,2,Math.PI/2);sofa(2.3,3.9,0,1.7);
const pot=(u,v,h=.75,m='finw')=>{void h;void m;window.PH.in(F,'H43',u,v,.02,u*3+v)},plants=[];
pot(.95,5.4);pot(7.75,10.05);pot(7.75,6.6);pot(4.4,12.5);pot(6.6,12.5);pot(.95,9.6);
/* reception desk, blinds, portrait frames and the red ti */
so(F,1.9,10.9,2.6,.7,0,1.02);window.PH.in(F,'H13',1.9,10.9,0,0,{sx:2.6/3.6,sz:.9});for(let i=0;i<3;i++){bx(F,'batten',1.2+i*.82,12.86,.9,.7,.06,2.2);bx(F,'oak',.8+i*.82,12.84,.85,.1,.12,2.3)}
for(const[u,v,a]of[[.47,9.6,1],[3.8,12.88,0]]){bx(F,'gold',u,v,1.35,a?.07:.8,a?.8:.07,1);bx(F,'dstone',a?u+.04:u,a?v:v-.04,1.45,a?.02:.62,a?.62:.02,.8);bx(F,'dark',u,v,1.15,a?.2:.9,a?.9:.2,.08)}
for(const u of[PA-.09,PB+.09])bx(F,'maroon',u,12.9,0,.18,.12,2.6);bx(F,'maroon',(PA+PB)/2,12.9,PH,PB-PA,.12,.18);bx(F,'oak',PA-.6,12.86,.02,1.1,.07,2.3);bx(F,'glassd',PA-.6,12.81,.5,.6,.02,1.5);lab(F,'TO B BLOCK',(PA+PB)/2,12.83,2.72,1.2,.2,0,'#7a2119','#fff');
{const S=F.sub(3.1,9.3,0);bs(S,'metal',0,0,.03,.95,.45,.12);bx(S,'metal',0,0,.45,.95,.45,.05);for(const u of[-.45,.45])for(const v of[-.2,.2])bx(S,'metal',u,v,.1,.04,.04,1.35);
 const r=(u,z,w,h)=>bx(S,'tired',u,0,z,w,.16,h);r(-.2,.55,.15,.78);r(-.17,1.05,.38,.13);r(-.08,.55,.24,.13);r(.22,.55,.15,.5);const g=new THREE.CylinderGeometry(.09,.09,.16,20);g.rotateX(Math.PI/2);const p=S.at(.22,0);g.rotateY(A0);g.translate(p[0],1.2,-p[1]);put('tired',g)}
/* waiting area and glass lift */
bx(F,'creami',13.7,N/2,0,.12,N,3.1);bx(F,'soffit',11.4,N/2,2.95,4.8,N,.12);so(F,13.8,N/2,.4,N,0,T2);bs(F,'creami',11.4,6.7,0,4.8,.2,2.95);bx(F,'creami',11.4,N-.02,0,4.8,.1,2.95);bs(F,'creami',11.4,2.7,0,4.8,.2,2.95);
bx(F,'maroon',10.2,12.9,0,.95,.08,2.15);bx(F,'maroon',13.6,9.2,0,.1,1.75,2.5);bx(F,'glassd',13.53,9.2,.1,.03,1.4,2.2);bx(F,'orangew',13.62,10.4,.02,.04,5,.8);bx(F,'light',11.4,9.6,2.9,1.1,1.1,.05);sofa(10.4,11.9,0,2);sofa(12.6,11.2,-Math.PI/2,2);sofa(11,8.1,Math.PI,2);
lab(F,'DEPUTY DIRECTOR',13.52,9.2,2.72,1.7,.2,-Math.PI/2,'#24407c','#fff');lab(F,'REGISTRAR',10.2,12.84,2.3,1,.18,0,'#24407c','#fff');
bx(F,'metal',12.6,4.7,0,.08,1.9,2.6);bx(F,'glassd',12.5,4.7,.1,.06,1.7,2.35);bx(F,'metal',12.45,4.7,.1,.05,.05,2.35);for(const v of[3.75,5.65])bx(F,'metal',11.9,v,0,1.4,.06,2.6);bx(F,'light',11,4.6,2.9,.7,.7,.05);pot(9.6,3.2,.6);pot(10.2,6.2,.6);
LC.lights.push({adm:1,p:[[2.6,3],[6.2,3.4],[2.4,8.4],[5.8,10.4],[11.4,10],[11,4.6]].map(p=>at(...p))});

/* ---------- curved canopy ---------- */
{const n=40,z0=3.85,z1=4.58,rm=51.2,zm=3.5,q=(r,t,z)=>P3(at(...arc(r,t)),z);for(let i=0;i<n;i++){const a=-TH+2*TH*i/n,b=-TH+2*TH*(i+1)/n;
  q3('canred',q(RF,a,z0),q(RF,b,z0),q(RF,b,z1),q(RF,a,z1));q3('canred',q(RB,b,z0),q(RB,a,z0),q(RB,a,z1),q(RB,b,z1));q3('beige',q(RF,a,z1),q(RF,b,z1),q(RB,b,z1),q(RB,a,z1));if(i%3===1){const p=at(...arc((RF+RB)/2,a));bx(frame(p[0],p[1],A0-a),'beige',0,0,z1,.22,RB-RF-.2,.1)}
  const k=i%4<2?1:0;q3('soffit',q(RF,b,z0),q(RF,a,z0),q(rm,a,zm+(i%2?.16:0)),q(rm,b,zm+(i%2?0:.16)));q3('soffit',q(rm,b,zm+(i%2?0:.16)),q(rm,a,zm+(i%2?.16:0)),q(RB,a,z0),q(RB,b,z0))}
 for(const t of[-TH,TH])q3('canred',q(RF,t,z0),q(RB,t,z0),q(RB,t,z1),q(RF,t,z1)),q3('soffit',q(RF,t,z0),q(rm,t,zm),q(RB,t,z0),q(RB,t,z0));
 const R=[];for(let i=0;i<=20;i++)R.push(at(...arc(RF,-TH+2*TH*i/20)));for(let i=20;i>=0;i--)R.push(at(...arc(RB,-TH+2*TH*i/20)));solid(R,[],3.5,4.6,'');
 bx(F,'soffit',5,-1.9,3.62,6.6,3.9,.18);bx(F,'canred',5,-1.9,3.8,6.7,4,.7);
 const s=[-14,-9.6,-5.3,4.3,7.6,10.8,14].map(v=>v/rm),fr=t=>{const p=at(...arc(rm,t));return frame(p[0],p[1],A0-t)};
 for(const t of s)bs(fr(t),'pier',0,0,0,.55,.95,3.62);
 for(const[a,b]of[[0,1],[1,2],[4,5],[5,6]]){const t=(s[a]+s[b])/2,E=fr(t),l=(s[b]-s[a])*rm-.55;bs(E,'jali',0,0,.25,l,.1,2.75);bx(E,'pier',0,0,0,l,.3,.25);bx(E,'pier',0,0,3,l,.2,.5);for(let i=0;i<Math.floor(l/.42);i++){const p=E.at(-l/2+.25+i*.42,-.55),g=new THREE.CylinderGeometry(.14,.1,.24,10);g.translate(p[0],.12,-p[1]);put('ptred',g);plants.push([...p,.22,.2])}}
 for(const u of[1.2,8.4]){const p=at(u,-4.3),g=new THREE.CylinderGeometry(.42,.28,.75,20);g.translate(p[0],.375,-p[1]);put('finw',g);plants.push([...p,.72,.6])}
 bx(F,'carpet',4.6,-1.4,.02,1.9,2.8,.02);
 /* raised metal letters following the curve */
 const[c,g]=canvas(4096,128),txt='THAPAR INSTITUTE OF ENGINEERING & TECHNOLOGY';g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='center';g.font='600 104px "Times New Roman",Times,serif';const w=g.measureText(txt).width;g.save();g.translate(2048,68);g.scale(4050/w,1);g.fillText(txt,0,0);g.restore();
 const t0=-7.2/RF,t1=10.8/RF,pos=[],uv=[];for(let k=0;k<4;k++){const r=RF-.015-k*.018;for(let i=0;i<48;i++){const a=i/48,b=(i+1)/48,p=(x,z)=>P3(at(...arc(r,t0+(t1-t0)*x)),z),A=p(a,3.99),B=p(b,3.99),E=p(b,4.47),K=p(a,4.47);pos.push(...A,...B,...E,...A,...E,...K);uv.push(a,0,b,0,b,1,a,0,b,1,a,1)}}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));lg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));lg.computeVertexNormals();const t=tex(c),m=new THREE.MeshStandardMaterial({color:0xe9edf0,map:t,alphaTest:.45,roughness:.3,metalness:.45,side:2});m.name='letters';G.add(new THREE.Mesh(lg,m))}

/* ---------- forecourt ---------- */
const drive=ground('#bbb7ae',['#a9a59c','#c9c6be','#98948b'],15000,4,g=>{g.strokeStyle='#918d85';g.lineWidth=1.5;for(let y=0;y<10;y++){g.beginPath();g.moveTo(0,y*51.2);g.lineTo(512,y*51.2);g.stroke();for(let x=0;x<6;x++){const X=x*85.33+(y&1)*42;g.beginPath();g.moveTo(X,y*51.2);g.lineTo(X,y*51.2+51.2);g.stroke()}}g.fillStyle='#4e4b48';for(let i=0;i<5;i++)g.fillRect(0,i*102.4,512,9)});
const gmat=(o,name)=>{const m=new THREE.MeshStandardMaterial({roughness:.95,...o});if(name)m.name=name;return m};
flat(triPoly(fore),gmat({map:drive,color:0xffffff}),-80.6,6);flat(triPoly(lawn),gmat({map:ctx.T.lawn}),-80.4,6);flat(triPoly(off(CP,1.6),[CP]),gmat({map:ctx.T.lawn,color:0xc9c08c}),-80.3,4);
/* grey stone paving round the fountain, a red brick line where it meets the drive */
{const t=LC.cobT=cobbles(canvas,tex,rnd,[[104,97,89],[120,112,103],[92,86,80],[132,125,115],[112,103,93],[168,165,157],[146,140,131]]),a=[];for(let i=0;i<=40;i++)a.push(at(...arc(48.9,-.68+i/40*1.2)));
 flat(triPoly([...a,...fore.slice(4,14)]),gmat({map:t,roughness:.8},'fountain paving'),-80.55,4);const r=[];for(let i=0;i<60;i++){const u=-.7+i/60*1.24,v=u+1.24/60,q=(R,x)=>at(...arc(R,x));r.push(q(48.9,u),q(49.2,v),q(49.2,u),q(48.9,u),q(48.9,v),q(49.2,v))}flat(r,gmat({color:0x8f8b83},'brick line'),-80.5,1);
 const e=off(CP,1.6),f=off(CP,1.72);flat(triPoly(f,[e]),gmat({color:0xb5b0a6},'grass edge'),-80.28,1)}
{const e=off(lawn,.14),R=off(CP,1.5),inR=(x,y)=>{let r=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};for(let i=0;i<lawn.length;i++){if(inR(...e[i]))continue;const[E,l]=seg(e[i],e[(i+1)%e.length]);bx(E,'finw',l/2,0,0,l+.03,.16,.14)}}

/* ---------- pool shell ---------- */
const KT=.8,WL=.33,kerbs=(P,q,m,z0,z1)=>{for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];q3(m,P3(a,z0),P3(b,z0),P3(b,z1),P3(a,z1))}},WARM={value:new THREE.Color(0,0,0)};
/* tall dark tiles streaked with lime, grey granite on top */
const limeT=(()=>{const[c,g]=canvas(1024);for(let i=0;i<8;i++)for(let j=0;j<2;j++){const k=rnd()*16|0;g.fillStyle=`rgb(${56+k},${60+k},${66+k})`;g.fillRect(i*128,j*512,128,512);g.fillStyle='#24272b';g.fillRect(i*128,j*512,4,512);g.fillRect(i*128,j*512,128,3)}for(let i=0;i<230;i++){const x=rnd()*1024,w=3+rnd()*20,a=.03+rnd()*.13;for(const y of[0,512]){const h=120+rnd()*390,q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,`rgba(188,192,190,${a})`);q.addColorStop(1,'rgba(202,204,200,0)');g.fillStyle=q;g.fillRect(x,y,w,h)}}return tex(c)})();
M.ptile=[std({map:limeT,roughness:.45,emissive:0xff9a30,emissiveIntensity:0}),2];M.pcop=[std({map:tiles([78,82,87],20,1,1,[2,2],'#0006'),roughness:.55,emissive:0xff8a28,emissiveIntensity:0}),1.1];M.pslab=[std({color:0x747a7e,roughness:.55}),1];M.pwet=[std({color:0x5d6461,roughness:.12,metalness:.2}),1];M.pblk=[std({map:tiles([24,26,29],10,1,1,[4,1],'#000a'),roughness:.18}),.9];
M.flamp=[std({color:0xfff0cc,emissive:0xffb648,emissiveIntensity:0}),1];M.turf=[std({map:ctx.T.lawn,color:0x8fc060,roughness:1}),3];M.pred=[std({color:0xc0301c,roughness:.45}),1];
/* outer kerb, dry gutter with a pipe, three walls each a little higher than the one outside it, shallow water between them */
STEP.forEach(([p,q,z],i)=>{const A=off(CP,.03-p),B=off(CP,-q),w=i?'ptile':'pcop';kerbs(off(CP,-p),0,w,0,z-.05);kerbs(A,0,'pcop',z-.05,z);flatP('pcop',A,[B],z);kerbs(B,0,i===3?'ptile':'pcop',i===3?0:z-.35,z);flatP('pcop',A,[off(CP,-p)],z-.05,false);const n=STEP[i+1];if(n){flatP(i?'pwet':'ptile',B,[off(CP,-n[0])],i?z-.16:.03);solid(off(CP,-p),[off(CP,-n[0])],0,z,i?'':'Main fountain',i?{}:{l:1,note:'In front of the Directorate. Stepped walls and round basin as in the clip of 28 December 2026'})}else solid(off(CP,-p),[pool],0,z,'')});
solid(pool,[island],0,.24,'');
{const P=off(CP,-.62);for(let i=0;i<P.length;i++){const[E,l]=seg(P[i],P[(i+1)%P.length]);bx(E,'slate',l/2,0,.04,l+.04,.14,.14)}}
/* round basin: lime-washed foot, band of black tiles, granite rim, still water */
kerbs(island,0,'concrete',0,.5);kerbs(ring(BR+.03),0,'pblk',.5,KT-.05);kerbs(ring(BR+.06),0,'pcop',KT-.05,KT);flatP('pcop',ring(BR+.06),[ring(BR-.32)],KT);kerbs(ring(BR-.32),0,'pblk',KT-.2,KT);flatP('pwet',ring(BR-.32),[],KT-.12);solid(island,[],0,KT,'');
/* spouts: evenly spaced points with the direction the water falls; lamps at their feet */
const walk=(P,s,o=0)=>{const r=[];let l=o;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],d=Math.hypot(b[0]-a[0],b[1]-a[1]);for(;l<d;l+=s)r.push([a[0]+(b[0]-a[0])*l/d,a[1]+(b[1]-a[1])*l/d,(b[1]-a[1])/d,-(b[0]-a[0])/d]);l-=d}return r};
const down=(d,z0,z1,s=.55)=>walk(off(CP,.05-d),s).map(p=>[...p,z1,z0]),spOut=[...down(.8,.55,.05),...down(1.45,.67,.41),...down(2.1,.8,.53)],spW=spOut.filter((p,i)=>i%2),spIn=[],spIs=walk(ring(BR+.06),.62).map(p=>[...p,WL,KT]);
/* grey slabs that throw the water, on all three walls */for(const[x,y,nx,ny,,z]of spOut){const E=frame(x-nx*.1,y-ny*.1,Math.atan2(ny,nx)-Math.PI/2);bx(E,'pslab',0,0,z-.005,.27,.34,.035)}
const lampW=walk(off(pool,-.06),2.3,.3),lampG=[];for(const[x,y,nx,ny]of lampW){const g=new THREE.CylinderGeometry(.13,.13,.05,18);g.rotateX(Math.PI/2);g.rotateY(Math.atan2(nx,-ny));g.translate(x,.6,-y);put('flamp',g)}
/* white swans beside the basin, two rows of four; each throws a small jet: place, height */
const SW=[];for(let j=0;j<2;j++)for(let i=0;i<4;i++){const a=2.72+i*.23+j*.05,r=BR+.62+j*.5;SW.push([BC[0]+Math.cos(a)*r,BC[1]+Math.sin(a)*r,a])}
const JETS=SW.map(([x,y,a])=>[x+Math.cos(a)*.17,y+Math.sin(a)*.17,.75]);
M.pswan=[std({color:0xf2f1ec,roughness:.4}),1];for(const[x,y,a]of SW){const E=frame(x,y,a),q=(u,z,r,sx,sz)=>{const g=new THREE.SphereGeometry(r,12,9);g.scale(sx,sz,1);g.rotateY(a);const p=E.at(u,0);g.translate(p[0],z,-p[1]);put('pswan',g)};q(0,WL+.09,.12,1.5,.85);q(-.14,WL+.16,.06,1.5,.8);for(let k=0;k<6;k++){const t=k/5;q(.13+.05*Math.sin(t*4.2),WL+.14+t*.24,.042-.008*t,1,1.25)}q(.17,WL+.4,.05,1.25,.95);q(.24,WL+.385,.022,2,.7)}
for(const[x,y]of lampG){const a=new THREE.CylinderGeometry(.045,.055,.2,10),b=new THREE.CylinderGeometry(.05,.05,.07,10);a.translate(x,.1,-y);b.translate(x,.235,-y);put('dstone',a);put('flamp',b)}

/* ---------- planting: clipped hedge, cloud topiary, pots ---------- */
const leafG=(n,ball)=>{const g=[];for(let i=0;i<n;i++){const s=.17+rnd()*.1,q=new THREE.PlaneGeometry(s*1.3,s*1.3),y=rnd()*2-1,a=rnd()*6.283,r=Math.sqrt(1-y*y),d=new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r);const u=q.attributes.uv,bx=(rnd()*2|0)/2,by=(rnd()*2|0)/2;for(let j=0;j<4;j++)u.setXY(j,bx+u.getX(j)/2,by+u.getY(j)/2);q.rotateX(rnd()*.9-.45);q.rotateY(rnd()*.9-.45);q.lookAt(d);q.translate(d.x*.5,d.y*.5,d.z*.5);const N=q.attributes.normal;for(let j=0;j<4;j++)N.setXYZ(j,d.x*.7,d.y*.7+.45,d.z*.7);const c=new Float32Array(12).fill(.55+.45*(d.y*.5+.5));q.setAttribute('color',new THREE.BufferAttribute(c,3));g.push(q)}const e=new THREE.IcosahedronGeometry(.4,2);return[mergeGeometries(g),e]};
const leafM=new THREE.MeshLambertMaterial({map:scanTex('spray.webp'),alphaTest:.34,side:2,vertexColors:true});leafM.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};
const [cards,coreG]=leafG(mobile?56:120),balls=[];
const ball=(x,y,z,sx,sz,c)=>balls.push([x,y,z,sx,sz,c]);
{ const topi=(x,y,k,a)=>{const trunk=(p,q,r)=>{const A=new THREE.Vector3(p[0],p[2],-p[1]),B=new THREE.Vector3(q[0],q[2],-q[1]),d=B.clone().sub(A),g=new THREE.CylinderGeometry(r*.7,r,d.length(),7);g.translate(0,d.length()/2,0);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()));g.translate(A.x,A.y,A.z);put('barkp',g)},c=[1.95,1.9,.62];
  trunk([x,y,0],[x,y,1.9*k],.06);ball(x,y,2.15*k,1.15*k,.85*k,c);for(const[o,z,r]of[[0,1.5,.95],[2.2,1.3,.85],[4.1,1.65,.8],[3.2,.95,.8]]){const X=x+Math.cos(a+o)*.55*k,Y=y+Math.sin(a+o)*.55*k;trunk([x,y,(z-.45)*k],[X,Y,z*k],.035);ball(X,Y,z*k,r*k,r*.75*k,c)}};
 M.fan=[std({color:0x5f9632,roughness:.6}),1];
 /* red pots with feathery palms on the island */
 const palm=(x,y,z,s)=>{const p=new THREE.CylinderGeometry(.3*s,.21*s,.42*s,18);p.translate(x,z+.21*s,-y);put('pred',p);const r=new THREE.CylinderGeometry(.33*s,.33*s,.07*s,18);r.translate(x,z+.42*s,-y);put('pred',r);z+=.44*s;for(let i=0;i<15;i++){const a=i*2.4+rnd()*.3,up=1.95-(i%5)*.27,l=(.9+rnd()*.25)*s,pt=t=>[x+Math.cos(a)*l*t*(1.05-.36*up),z+l*(up*t-.72*t*t),-y-Math.sin(a)*l*t*(1.05-.36*up)],sd=[Math.sin(a),0,Math.cos(a)];
   for(let j=0;j<5;j++){const A=pt(j/5),B=pt((j+1)/5),w=.011*s;q3('fan',[A[0]-sd[0]*w,A[1],A[2]-sd[2]*w],[A[0]+sd[0]*w,A[1],A[2]+sd[2]*w],[B[0]+sd[0]*w,B[1],B[2]+sd[2]*w],[B[0]-sd[0]*w,B[1],B[2]-sd[2]*w])}
   for(let j=2;j<=11;j++){const t=j/11,b=pt(t),k=.36*s*Math.sin(Math.PI*(.2+.7*t));for(const e of[-1,1]){const d=[Math.cos(a)*.65+sd[0]*e*.8,-.28,-Math.sin(a)*.65+sd[2]*e*.8],m=[b[0]+d[0]*k*.45,b[1]+d[1]*k*.2,b[2]+d[2]*k*.45],q=[Math.cos(a)*.024*s,0,-Math.sin(a)*.024*s];q3('fan',b,[m[0]+q[0],m[1],m[2]+q[2]],[b[0]+d[0]*k,b[1]+d[1]*k,b[2]+d[2]*k],[m[0]-q[0],m[1],m[2]-q[2]])}}}};
 /* broad-leaved planting round the pool */
 {const pos=[],col=[],L=16;for(let i=0;i<L;i++){const a=i*2.4,e=i/L,l=.34+.12*rnd(),up=1.5-e*1.15,wd=.045,sd=[-Math.sin(a),Math.cos(a)],pt=t=>{const r=l*t*(1.25-.45*up),y=l*(up*t-.62*t*t)+.02;return[Math.cos(a)*r,y,Math.sin(a)*r]},w=t=>wd*Math.sin(Math.PI*(.12+.86*t))**.8,E=(t,s)=>{const p=pt(t),q=w(t)*s;return[p[0]+sd[0]*q,p[1]-(s?.0:.012),p[2]+sd[1]*q]};for(let j=0;j<3;j++){const t=j/3,u=(j+1)/3;for(const s of[-1,1]){const A=E(t,0),B=E(u,0),D=E(u,s),K=E(t,s);for(const[p,q]of[[A,t],[B,u],[D,u],[A,t],[D,u],[K,t]]){pos.push(...p);const v=.42+.58*q;col.push(v*(.92+.16*(s>0)),v,v*.9)}}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const nn=g.attributes.normal;for(let i=0;i<nn.count;i++)if(nn.getY(i)<0)nn.setXYZ(i,-nn.getX(i),-nn.getY(i),-nn.getZ(i));
  const m=new THREE.MeshStandardMaterial({color:0x5c8f2c,vertexColors:true,side:2,roughness:.5,emissive:0x6b5a10,emissiveIntensity:0});m.name='fountain plants';LC.adPlant=m;const P=[];for(const[d,s]of [[.45,2.3],[1.05,1.9]])for(const p of walk(off(CP,d),s,rnd()*.3))P.push(p);
  const o=new THREE.InstancedMesh(g,m,P.length),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),c=new THREE.Color();P.forEach(([x,y],i)=>{const k=(mobile?1.45:1.12)+rnd()*.35;m4.compose(new THREE.Vector3(x+rnd()*.12-.06,0,-y+rnd()*.12-.06),q.setFromAxisAngle(up,rnd()*6.28),new THREE.Vector3(k,k*(.95+rnd()*.25),k));o.setMatrixAt(i,m4);o.setColorAt(i,c.setHSL(.24+rnd()*.05,.3,.72+rnd()*.28))});o.name='fountain plants';o.castShadow=o.receiveShadow=true;o.computeBoundingSphere();G.add(o)}
 for(const[x,y,z,s]of plants)ball(x,y,z+s*.32,s,s*.9,[1.2,1.75,.8]);
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),A=new THREE.InstancedMesh(cards,leafM,balls.length),B=new THREE.InstancedMesh(coreG,M.core[0],balls.length),c=new THREE.Color();
 balls.forEach(([x,y,z,sx,sz,k],i)=>{m4.compose(new THREE.Vector3(x,z,-y),q.setFromAxisAngle(up,rnd()*6.28),new THREE.Vector3(sx,sz,sx));A.setMatrixAt(i,m4);A.setColorAt(i,c.setRGB(...k));B.setMatrixAt(i,m4)});for(const o of[A,B]){o.castShadow=o.receiveShadow=true;o.computeBoundingSphere();G.add(o)}}
flush(G);

/* ================= water =================
   Surface: the shallow water wave equation on a 13 cm grid, reflecting off the real kerb and island.
   Jet: every drop is a body with gravity, air drag and wind; where it lands it pushes the surface. */
const g0=9.81,X0=Math.min(...pool.map(p=>p[0]))-.3,X1=Math.max(...pool.map(p=>p[0]))+.3,Y0=Math.min(...pool.map(p=>p[1]))-.3,Y1=Math.max(...pool.map(p=>p[1]))+.3,dx=mobile?.2:.13,NX=Math.ceil((X1-X0)/dx),NY=Math.ceil((Y1-Y0)/dx),WX=NX*dx,WY=NY*dx;
const inP=(x,y,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r},wet=(x,y)=>inP(x,y,pool)&&!inP(x,y,island);
const n=NX*NY,h=new Float32Array(n),vz=new Float32Array(n),foam=new Float32Array(n),mask=new Uint8Array(n),cells=[];
for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)if(wet(X0+(i+.5)*dx,Y0+(j+.5)*dx))mask[j*NX+i]=1;
for(let j=1;j<NY-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;if(mask[k])cells.push(k,mask[k-1]?k-1:k,mask[k+1]?k+1:k,mask[k-NX]?k-NX:k,mask[k+NX]?k+NX:k)}
const CL=Int32Array.from(cells),count=CL.length/5;
const fl=!!renderer().extensions.get('OES_texture_float_linear'),data=fl?new Float32Array(n*4):new Uint16Array(n*4),hTex=new THREE.DataTexture(data,NX,NY,THREE.RGBAFormat,fl?THREE.FloatType:THREE.HalfFloatType);hTex.magFilter=hTex.minFilter=THREE.LinearFilter;hTex.needsUpdate=true;
function renderer(){return ctx.renderer}
/* push the surface: a dent with a raised rim, so no water is created or lost */
const poke=(x,y,amp,r)=>{const R=Math.ceil(r*2.2/dx),ci=(x-X0)/dx-.5,cj=(y-Y0)/dx-.5;let s=0,m=0;const L=[];for(let j=Math.max(1,Math.floor(cj-R));j<=Math.min(NY-2,cj+R+1);j++)for(let i=Math.max(1,Math.floor(ci-R));i<=Math.min(NX-2,ci+R+1);i++){const k=j*NX+i;if(!mask[k])continue;const d=((i-ci)**2+(j-cj)**2)*dx*dx/(r*r),w=Math.exp(-d);L.push(k,w);s+=w;m++}if(!m)return;s/=m;for(let q=0;q<L.length;q+=2)vz[L[q]]-=amp*(L[q+1]-s)};
const DT=1/60,K=g0*WL/(dx*dx)*DT;let acc=0;
const waves=()=>{let mv=0,mh=0;for(let p=0;p<CL.length;p+=5){mv+=vz[CL[p]];mh+=h[CL[p]]}mv/=count;mh/=count;for(let p=0;p<CL.length;p+=5){vz[CL[p]]-=mv;h[CL[p]]-=mh}
 for(let q=0,p=0;q<count;q++,p+=5){const k=CL[p];vz[k]=(vz[k]+K*(h[CL[p+1]]+h[CL[p+2]]+h[CL[p+3]]+h[CL[p+4]]-4*h[k]))*.9955}for(let q=0,p=0;q<count;q++,p+=5){const k=CL[p];h[k]=clamp(h[k]+vz[k]*DT,-.16,.2);foam[k]*=.965}};
const upload=()=>{const f=fl?x=>x:THREE.DataUtils.toHalfFloat;for(let p=0;p<CL.length;p+=5){const k=CL[p],o=k*4;data[o]=f(h[k]);data[o+1]=f((h[CL[p+2]]-h[CL[p+1]])/(2*dx));data[o+2]=f((h[CL[p+4]]-h[CL[p+3]])/(2*dx));data[o+3]=f(Math.min(1,foam[k]))}hTex.needsUpdate=true};

const U={tH:{value:hTex},grid:{value:new THREE.Vector4(X0,Y0,WX,WY)},tM:{value:null},mM:{value:new THREE.Matrix4()},time:{value:0},sunV:{value:new THREE.Vector3(0,1,0)},sunC:{value:new THREE.Color()},amb:{value:new THREE.Color()},mir:{value:0},sky:{value:new THREE.Color()}};
const RIP=`vec2 rip(vec2 p,float t){vec2 g=vec2(0.);float a=.0068;vec2 d=vec2(.8,.6);float f=5.;for(int i=0;i<5;i++){float w=dot(p,d)*f+t*sqrt(9.81*f);g+=d*a*cos(w);d=mat2(.36,.93,-.93,.36)*d;f*=1.43;a*=.86;}return g;}`;
/* painted concrete floor seen through moving water: refraction and focused sunlight */
{const[c,g]=canvas(1024);g.fillStyle='#43524f';g.fillRect(0,0,1024,1024);for(let i=0;i<420;i++){g.globalAlpha=.05+.09*rnd();g.fillStyle=['#36453f','#566a64','#65716a','#3f4f4a','#303e39'][rnd()*5|0];g.beginPath();g.ellipse(rnd()*1024,rnd()*1024,12+rnd()*90,8+rnd()*40,rnd()*3,0,7);g.fill()}g.globalAlpha=.7;g.strokeStyle='#2b393d';g.lineWidth=2;for(const k of[0,256,512,768]){g.beginPath();g.moveTo(k,0);for(let y=0;y<=1024;y+=64)g.lineTo(k+(y%1024?rnd()*5-2:0),y);g.stroke();g.beginPath();g.moveTo(0,k);for(let x=0;x<=1024;x+=64)g.lineTo(x,k+(x%1024?rnd()*5-2:0));g.stroke()}g.globalAlpha=1;
 const m=new THREE.MeshStandardMaterial({map:tex(c),roughness:1});m.name='poolfloor';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tH:U.tH,grid:U.grid,time:U.time,sunV:U.sunV});s.vertexShader='varying vec3 wF;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwF=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 wF;uniform sampler2D tH;uniform vec4 grid;uniform float time;uniform vec3 sunV;\n'+RIP+`
  vec2 gu(vec2 p){return(vec2(p.x,-p.y)-grid.xy)/grid.zw;}
  vec2 slope(vec2 p){vec2 s=texture2D(tH,gu(p)).yz;return vec2(s.x,-s.y)+rip(p,time)*1.4;}
`+s.fragmentShader.replace('#include <map_fragment>',`
  vec3 Vv=normalize(cameraPosition-wF);vec2 top=wF.xz+Vv.xz/max(Vv.y,.2)*${WL.toFixed(2)}*.7;vec2 sl=slope(top);vec2 fp=wF.xz-sl*.16;
  diffuseColor*=texture2D(map,vec2(fp.x,-fp.y)/8.);
  /* light bends at the surface: where slopes converge the floor brightens */
  vec2 lp=fp+sunV.xz/max(sunV.y,.3)*${WL.toFixed(2)}*.75;float e=.07;float lap=(slope(lp+vec2(e,0.)).x-slope(lp-vec2(e,0.)).x+slope(lp+vec2(0.,e)).y-slope(lp-vec2(0.,e)).y)/(2.*e);
  float ca=1./max(.38,1.+lap*1.9);diffuseColor.rgb*=vec3(.8,.88,.84)*mix(1.,clamp(ca,.6,2.4),.75*smoothstep(0.,.25,sunV.y));`)};
 const T=triPoly(pool),gm=new THREE.BufferGeometry(),p=[],u=[],nn=[];for(const[x,y]of T){p.push(x,.025,-y);u.push(x/8,y/8);nn.push(0,1,0)}gm.setAttribute('position',new THREE.Float32BufferAttribute(p,3));gm.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));gm.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));m.side=2;const o=new THREE.Mesh(gm,m);o.receiveShadow=true;G.add(o)}
/* surface mesh */
const WG=new THREE.Group();scene.add(WG);
{const st=mobile?2:2,pos=[],ix=[],id=new Map(),v=(i,j)=>{const k=j*4096+i;if(!id.has(k)){id.set(k,pos.length/3);pos.push(X0+i*dx,WL,-(Y0+j*dx))}return id.get(k)};for(let j=0;j<NY;j+=st)for(let i=0;i<NX;i+=st){let w=0;for(let b=0;b<=st;b++)for(let a=0;a<=st;a++)w|=mask[Math.min(NY-1,j+b)*NX+Math.min(NX-1,i+a)];if(!w)continue;const a=v(i,j),b=v(i+st,j),c=v(i+st,j+st),d=v(i,j+st);ix.push(a,b,c,a,c,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(ix);
 const m=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:2,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,toneMapped:false,
  vertexShader:`uniform sampler2D tH;uniform vec4 grid;uniform mat4 mM;varying vec3 w;varying vec4 q;void main(){vec3 p=position;p.y+=texture2D(tH,(vec2(p.x,-p.z)-grid.xy)/grid.zw).x;w=p;q=mM*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform sampler2D tH,tM;uniform vec4 grid;uniform float time,mir;uniform vec3 sunV,sunC,amb,sky;varying vec3 w;varying vec4 q;\n${RIP}
  void main(){vec4 H=texture2D(tH,(vec2(w.x,-w.z)-grid.xy)/grid.zw);float dist=length(cameraPosition-w);vec2 s=vec2(H.y,-H.z)+rip(w.xz,time)*(1.6/(1.+dist*.03));
   vec3 N=normalize(vec3(-s.x,1.,-s.y)),V=normalize(cameraPosition-w);float c=max(dot(N,V),.02),F=.02+.98*pow(1.-c,5.);
   vec2 uv=q.xy/q.w+N.xz*vec2(.32,.5)*min(1.,6./dist+.12);vec3 R=mir>.5?min(texture2D(tM,clamp(uv,.002,.998)).rgb,vec3(6.)):sky;
   vec3 L=reflect(-V,N);float sp=pow(max(dot(L,sunV),0.),900.)*90.+pow(max(dot(L,sunV),0.),120.)*1.2;
   vec3 body=vec3(.014,.05,.056)*amb;float a=.2,fo=smoothstep(.05,.9,H.w)*.75;
   vec3 col=R*F+sunC*sp*F*step(0.,sunV.y)+body*(1.-F)*a*2.;float A=1.-(1.-F)*(1.-a);col=mix(col,amb*.55+sunC*.1,fo);A=mix(A,1.,fo);gl_FragColor=vec4(col,A);}`});
 const o=new THREE.Mesh(g,m);o.renderOrder=3;o.frustumCulled=false;WG.add(o)}

/* drops: ballistic flight, quadratic drag, wind */
const NP=mobile?1800:8000,px=new Float32Array(NP*3),pv=new Float32Array(NP*3),pa=new Float32Array(NP*2),life=new Float32Array(NP),kind=new Uint8Array(NP);
const JET=[535.6,-231.4],JH=2.9,VJ=H=>Math.sqrt(2*g0*H)*1.08,V0=VJ(JH);/* 2.9 m plume, a little extra speed against drag */
const pg=new THREE.InstancedBufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));pg.setIndex([0,1,2,0,2,3]);const aP=new THREE.InstancedBufferAttribute(px,3),aV=new THREE.InstancedBufferAttribute(pv,3),aA=new THREE.InstancedBufferAttribute(pa,2);for(const a of[aP,aV,aA])a.setUsage(THREE.DynamicDrawUsage);pg.setAttribute('ip',aP);pg.setAttribute('iv',aV);pg.setAttribute('ia',aA);pg.instanceCount=NP;
const dropM=new THREE.ShaderMaterial({uniforms:{amb:U.amb,sunC:U.sunC,sunV:U.sunV,warm:WARM},transparent:true,depthWrite:false,toneMapped:false,
 vertexShader:`attribute vec3 ip,iv;attribute vec2 ia;varying vec2 c;varying float al;varying float glow,hi;uniform vec3 sunV;void main(){c=position.xy;hi=ip.y;al=ia.y;vec4 m=viewMatrix*vec4(ip,1.);vec3 v=(viewMatrix*vec4(iv,0.)).xyz;float sp=length(v.xy);vec2 d=sp>.05?v.xy/sp:vec2(0.,1.),e=vec2(d.y,-d.x);float r=max(ia.x,-m.z*.0006),k=ia.x>.2?0.:sp*.017;al*=min(1.,ia.x/r+.15);m.xy+=e*position.x*r+d*position.y*(r+k);glow=pow(max(dot(normalize(ip-cameraPosition),sunV),0.),6.);gl_Position=projectionMatrix*m;}`,
 fragmentShader:`varying vec2 c;varying float al,glow,hi;uniform vec3 amb,sunC,warm;void main(){float d=dot(c,c);if(d>1.)discard;gl_FragColor=vec4(amb*.8+sunC*(.12+.8*glow)+warm*(.5+1.1*exp(-max(hi-.33,0.)*1.1)),al*(1.-d)*(1.-d*.4));}`});
const drops=new THREE.Mesh(pg,dropM);drops.frustumCulled=false;drops.renderOrder=6;WG.add(drops);
let cur=0;const wind=[0,0],emit=(x,y,z,a,b,c,r,al,k,l=6)=>{const i=cur;cur=(cur+1)%NP;px[i*3]=x;px[i*3+1]=z;px[i*3+2]=-y;pv[i*3]=a;pv[i*3+1]=c;pv[i*3+2]=-b;pa[i*2]=r;pa[i*2+1]=al;life[i]=l;kind[i]=k};
const gauss=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.15;
let owed=0,clock=0,pebble=null;const splash=(x,y,m,s)=>{for(let i=0;i<m;i++){const a=Math.random()*6.283,q=(.3+Math.random()*.9)*s;emit(x,y,WL+.03,Math.cos(a)*q*.55,Math.sin(a)*q*.55,q*1.9,.006+Math.random()*.008,.75,2,2)}};
const RATE=NP/1.55,IMP=mobile?3.4:1.5,FO=mobile?.22:.12;
/* water cells under the inner and island spouts */
const feet=[...spIn,...spIs].map(p=>((p[1]+p[3]*.24-Y0)/dx|0)*NX+((p[0]+p[2]*.24-X0)/dx|0)).filter(q=>mask[q]);
function drip(dt){clock+=dt;wind[0]=.55*Math.sin(clock*.31)+.35*Math.sin(clock*.83+1);wind[1]=.4*Math.sin(clock*.23+2)+.25*Math.sin(clock*.71);
 owed=Math.min(owed+RATE*.8*dt,NP*.1);const pump=1+.035*Math.sin(clock*5.1)+.025*Math.sin(clock*11.7);
 while(owed>=1){owed--;const t=Math.random()*dt,big=Math.random()<.58,J=big?JET:JETS[Math.random()*JETS.length|0],mist=Math.random()<(big?.035:.008),v=(big?V0:VJ(J[2]))*pump*(mist?.75:.9+Math.random()*.12),s=mist?.06:big?.08:.022,a=gauss()*s,b=gauss()*s;emit(J[0]+a*.3,J[1]+b*.3,WL+.1+v*t,a*v,b*v,v,mist?.2+Math.random()*.25:.005+Math.random()*.01,mist?.035:.4+Math.random()*.4,mist?1:0,mist?2.4:5)}
 for(let i=0;i<7;i++){const q=feet[Math.random()*feet.length|0];vz[q]-=.42;for(const a of[q-1,q+1,q-NX,q+NX])vz[mask[a]?a:q]+=.105;foam[q]=Math.max(foam[q],.4)}
 for(let i=0;i<NP;i++){if(life[i]<=0)continue;life[i]-=dt;if(life[i]<=0){pa[i*2+1]=0;continue}const o=i*3,m=kind[i],rx=pv[o]-wind[0],ry=pv[o+1],rz=pv[o+2]+wind[1],sp=Math.sqrt(rx*rx+ry*ry+rz*rz),
   /* terminal speed grows with drop size; the solid core of the jet barely feels the air while it rises */
   vt=m===1?1.1:5.2+pa[i*2]*290,shield=m===0&&pv[o+1]>0?.22:1,d=g0*sp/(vt*vt)*shield*dt,k=1/(1+d);
  pv[o]=wind[0]+rx*k;pv[o+1]=ry*k-g0*dt;pv[o+2]=-wind[1]+rz*k;px[o]+=pv[o]*dt;px[o+1]+=pv[o+1]*dt;px[o+2]+=pv[o+2]*dt;if(m===1)pa[i*2+1]*=.992;
  if(pv[o+1]<0&&px[o+1]<=WL){const x=px[o],y=-px[o+2],gi=(x-X0)/dx|0,gj=(y-Y0)/dx|0,q=gj*NX+gi;if(gi>0&&gj>0&&gi<NX&&gj<NY&&mask[q]){if(m!==1){const e=pa[i*2]*-pv[o+1];const j=e*IMP;vz[q]-=j;for(const a of[q-1,q+1,q-NX,q+NX])if(mask[a])vz[a]+=j*.25;else vz[q]+=j*.25;/* crater and rim */foam[q]=Math.min(1,foam[q]+FO);if(m===0&&Math.random()<.22){pv[o]*=.4;pv[o+2]*=.4;pv[o+1]=.7+Math.random()*1.5;px[o+1]=WL+.02;pa[i*2]*=.6;kind[i]=2;life[i]=1.2;continue}}life[i]=0;pa[i*2+1]=0}else if(px[o+1]<=.02){life[i]=0;pa[i*2+1]=0}}}
 for(const a of[aP,aV,aA])a.needsUpdate=true}
/* spouts: thin sheets of water that arc off the coping */
{const pos=[],uv=[],sd=[],N=6;for(const[x,y,nx,ny,z1,z0]of[...spW,...spIs]){const k=Math.random(),w=.105+k*.03,f=t=>{const d=.01+.2*t,z=z0-.015-(z0-.015-z1)*t*t,q=w*(1-.18*t);return[[x+nx*d-ny*q,z,-(y+ny*d+nx*q)],[x+nx*d+ny*q,z,-(y+ny*d-nx*q)]]};for(let i=0;i<N;i++){const t=i/N,u=(i+1)/N,[a,b]=f(t),[c,d]=f(u);for(const[p,U1,V1]of[[a,0,t],[b,1,t],[d,1,u],[a,0,t],[d,1,u],[c,0,u]]){pos.push(...p);uv.push(U1,V1);sd.push(k)}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('sd',new THREE.Float32BufferAttribute(sd,1));
 const m=new THREE.ShaderMaterial({uniforms:{amb:U.amb,sunC:U.sunC,time:U.time,warm:WARM},transparent:true,depthWrite:false,side:2,toneMapped:false,vertexShader:'attribute float sd;varying vec2 v;varying float k;void main(){v=uv;k=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;varying float k;uniform vec3 amb,sunC,warm;uniform float time;void main(){float s=.6+.4*sin(v.x*26.+k*40.+sin(v.y*5.-time*8.+k*9.));s*=.72+.28*sin(v.y*15.-time*17.+k*30.+v.x*5.);float e=smoothstep(0.,.14,v.x)*smoothstep(1.,.86,v.x);gl_FragColor=vec4(amb*.72+sunC*.09+warm*(.35+.75*v.y),e*(.2+.55*s)*mix(.75,1.,v.y));}`});m.name='spouts';const o=new THREE.Mesh(g,m);o.renderOrder=5;o.name='spouts';G.add(o)}
/* lamps after dark: a halo round each lamp and a pool of light on the water, plants and paving */
const glows=[];{const mk=(L,flat,par,ro)=>{const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('ip',new THREE.InstancedBufferAttribute(new Float32Array(L.flatMap(l=>[l[0],l[2],-l[1],l[3]])),4));g.instanceCount=L.length;
  const m=new THREE.ShaderMaterial({uniforms:{warm:WARM},transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending,toneMapped:false,vertexShader:'attribute vec4 ip;varying vec2 c;void main(){c=position.xy;'+(flat?'vec4 m=viewMatrix*vec4(ip.xyz+vec3(position.x,0.,position.y)*ip.w,1.);':'vec4 m=viewMatrix*vec4(ip.xyz,1.);m.xy+=position.xy*ip.w;m.z+=.06;')+'gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec2 c;uniform vec3 warm;void main(){float d=length(c);if(d>1.)discard;float f=(1.-d)*(1.-d);'+(flat?'gl_FragColor=vec4(warm*f*.42,1.);':'gl_FragColor=vec4(warm*(f*f*.5+3.*smoothstep(.2,.06,d)),1.);')+'}'});
  const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=ro;o.visible=false;o.name='fountain lamps';par.add(o);glows.push(o)};
 mk([...lampW.map(p=>[p[0]-p[2]*.06,p[1]-p[3]*.06,.6,.3]),...lampG.map(p=>[p[0],p[1],.24,.34])],0,G,7);mk([...lampW.map(p=>[p[0]-p[2]*.45,p[1]-p[3]*.45,WL+.03,.95]),[JET[0],JET[1],WL+.03,2.1],...JETS.map(p=>[p[0],p[1],WL+.03,.75]),...lampG.map(p=>[p[0]+p[2]*.35,p[1]+p[3]*.35,.03,1.7])],1,WG,4)}
/* a pebble thrown by the visitor */
const stone=new THREE.Mesh(new THREE.IcosahedronGeometry(.05,1),new THREE.MeshStandardMaterial({color:0x6b625a}));stone.visible=false;WG.add(stone);
LC.throwPebble=()=>{const c=Math.cos(me.pitch),v=8.5;pebble={p:[me.x,me.y,me.z+1.55],v:[-Math.sin(me.yaw)*c*v,Math.cos(me.yaw)*c*v,Math.sin(me.pitch)*v+2.4]};stone.visible=true};
const fly=dt=>{const o=pebble;o.v[2]-=g0*dt;for(let i=0;i<3;i++)o.p[i]+=o.v[i]*dt;stone.position.set(o.p[0],o.p[2],-o.p[1]);if(o.p[2]<WL&&wet(o.p[0],o.p[1])){poke(o.p[0],o.p[1],2.1,.2);splash(o.p[0],o.p[1],mobile?30:80,1.35);pebble=null;stone.visible=false}else if(o.p[2]<.03||(o.p[2]<KT&&!wet(o.p[0],o.p[1])&&inP(o.p[0],o.p[1],CP))){pebble=null}};
let lx=0,ly=0,walked=0;const wade=dt=>{const s=Math.hypot(me.x-lx,me.y-ly);lx=me.x;ly=me.y;if(me.z>.25||me.fly||s>2||!wet(me.x,me.y))return;walked+=s;if(s>.002)poke(me.x,me.y,Math.min(.5,s/dt*.07),.26);if(walked>.55){walked=0;splash(me.x,me.y,14,.75);poke(me.x,me.y,.55,.2)}};

const PC=[543,-229.6],near=()=>Math.hypot(me.x-PC[0],me.y-PC[1]);
const run=dt=>{acc=Math.min(acc+dt,DT*3);while(acc>=DT){acc-=DT;drip(DT);if(pebble)fly(DT);/* light breeze keeps the surface alive */if(Math.random()<.25){const q=CL[(Math.random()*count|0)*5];poke(X0+(q%NX)*dx,Y0+(q/NX|0)*dx,.022,.45)}waves()}upload()};
let warm=0;LC.water={h,vz,mask,NX,NY,dx,X0,Y0,poke,run,px,life,WL,JET,wet,energy:()=>{let e=0;for(let p=0;p<CL.length;p+=5)e+=h[CL[p]]**2;return Math.sqrt(e/count)},mean:()=>{let e=0;for(let p=0;p<CL.length;p+=5)e+=h[CL[p]];return e/count}};
LC.adminTick=(dt,t,calm,sunDir,night)=>{/* settle the water a little per frame from the title screen on, and draw it once there, so arriving never stalls */if(warm<260){for(let i=0;i<8;i++){drip(DT);waves()}warm+=8;if(warm>=260)upload()}const d=near(),on=(d<(me.fly?240:150)||warm===24)&&!me.room;WG.visible=on;if(!on)return;
 {const d=LC.base?.d??1,w=clamp((.8-d)*2.2,0,1);WARM.value.setRGB(1.7,.74,.1).multiplyScalar(w);for(const o of glows)o.visible=w>.01;M.ptile[0].emissiveIntensity=.035*w;M.pcop[0].emissiveIntensity=.03*w;M.flamp[0].emissiveIntensity=4*w;LC.adPlant.emissiveIntensity=.3*w}
 U.sunV.value.copy(sunDir);U.sunC.value.copy(sun.color).multiplyScalar(sun.intensity*(night>.5?.25:1));const k=LC.dayK??1;U.amb.value.setRGB(.95,1.05,1.12).multiplyScalar(.08+.95*k);U.sky.value.setRGB(.55,.72,.95).multiplyScalar(.05+k);
 if(!calm){U.time.value=t;wade(dt);run(dt)}};

/* ---------- mirror image of the building, sky and trees in the water ---------- */
G.traverse(o=>o.layers.enable(3));
const rt=new THREE.WebGLRenderTarget(mobile?384:960,mobile?256:600,{type:THREE.HalfFloatType,samples:0}),vc=new THREE.PerspectiveCamera(),pl=new THREE.Plane(),cp=new THREE.Vector4(),qv=new THREE.Vector4(),e=new THREE.Vector3(),look=new THREE.Vector3(),fr=new THREE.Frustum(),pm=new THREE.Matrix4(),box=new THREE.Box3(new THREE.Vector3(X0,0,-Y1),new THREE.Vector3(X1,1,-Y0));
vc.layers.set(3);vc.matrixAutoUpdate=true;U.tM.value=rt.texture;
LC.mirror=camera=>{U.mir.value=0;if(!WG.visible||camera.position.y<WL+.05||near()>110)return;fr.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse.copy(camera.matrixWorld).invert()));if(!fr.intersectsBox(box))return;
 const R=ctx.renderer;e.setFromMatrixPosition(camera.matrixWorld);look.set(0,0,-1).transformDirection(camera.matrixWorld);vc.position.set(e.x,2*WL-e.y,e.z);const up=new THREE.Vector3(0,1,0).transformDirection(camera.matrixWorld);vc.up.set(-up.x,up.y,-up.z).negate();vc.up.set(up.x,-up.y,up.z).negate();
 vc.lookAt(vc.position.x+look.x,vc.position.y-look.y,vc.position.z+look.z);vc.near=camera.near;vc.far=camera.far;vc.updateMatrixWorld();vc.matrixWorldInverse.copy(vc.matrixWorld).invert();vc.projectionMatrix.copy(camera.projectionMatrix);
 U.mM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
 /* cut away everything below the water line */
 pl.setFromNormalAndCoplanarPoint(new THREE.Vector3(0,1,0),new THREE.Vector3(0,WL-.02,0)).applyMatrix4(vc.matrixWorldInverse);cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const P=vc.projectionMatrix.elements;qv.set((Math.sign(cp.x)+P[8])/P[0],(Math.sign(cp.y)+P[9])/P[5],-1,(1+P[10])/P[14]);cp.multiplyScalar(2/cp.dot(qv));P[2]=cp.x;P[6]=cp.y;P[10]=cp.z+1;P[14]=cp.w;vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert();
 const au=R.shadowMap.autoUpdate,old=R.getRenderTarget();R.shadowMap.autoUpdate=false;WG.visible=false;R.setRenderTarget(rt);R.clear();R.render(scene,vc);R.setRenderTarget(old);WG.visible=true;R.shadowMap.autoUpdate=au;U.mir.value=1};

/* ---------- places ---------- */
{const pt=(n,u,v,tu,tv,o={})=>{const a=at(u,v),b=at(tu,tv);LC.places.push({n,x:a[0],y:a[1],z:0,yaw:Math.atan2(-(b[0]-a[0]),b[1]-a[1]),...o})};
 LC.places.push({n:'Main fountain (admin block)',x:524.6,y:-240.2,z:0,yaw:-1.05,c:PC});pt('Directorate: entrance lobby',4.6,1.8,4.2,12,{in:1,tour:'adminblock'})}
LC.portals??=[];LC.fountain={x:PC[0],y:PC[1],z:0,r:19,label:'Throw a pebble',do:LC.throwPebble};
};
})();
