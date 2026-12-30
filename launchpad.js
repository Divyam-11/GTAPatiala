/* The Launchpad - Careers & More: home of the Centre for Industry Liaison & Placement, on the site of the old Street Cafe (Streat).
   Metres; local frame U: u runs east along the south face, v north, z up.
   Sources: five photos in the institute's LinkedIn post of 17 December 2026 (opened 15 December 2026):
     outside from the south-east corner, the three-storey atrium, the plaque wall, the reception shelves, the door.
   Size and opening positions were worked out from the perspective of the outside photo (floors about 3.7 m); no plan or newer satellite view found.
   Not photographed, so assumed: north and west faces (repeat of south and east), the stair, room layout and everything behind the glass. */
(()=>{
const CX=464.5,CY=-206,A=.129,W=31,D=32,c=Math.cos(A),s=Math.sin(A),O=[CX-W/2*c+D/2*s,CY-W/2*s-D/2*c],at=(u,v)=>[O[0]+u*c-v*s,O[1]+u*s+v*c],P=L=>L.map(q=>at(...q)),rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
const HT=12.9,Z=[.45,4.2,7.8],RT=11.3;/* wall top, floors, roof slab */
/* paved ring: wide on the south and east, rounded at the photographed corner, with a path to the service road */
const RING=[[-3,-7],[31,-7],[34.6,-6.2],[37.2,-3.8],[38,0],[38,35],[-3,35]],PATH=[[29.5,-6.9],[34,-6.4],[34.6,-15],[30,-15]],EARTH=[[-6,-19],[12,-22],[29.6,-19.5],[29.6,-7],[34.8,-6.3],[37.3,-3.8],[38,0],[38,33],[47,30],[52,14],[50,-6],[42,-17],[34.6,-17],[34.6,-15],[30,-15],[30,-7],[-3,-7],[-3,30],[-7,20]];
window.LAUNCH_PLAN={at,O,A,W,D,Z,HT,
 keep:[P(rect(-3,38,-7,35)),P(PATH)],pave:[P(PATH),P(rect(31.6,38,-7,35)),P(rect(-3,38,-7,-.6))],
 trees:[[35.6,21.5,.42,0],[19.6,-7.4,.42,4],[-5.5,-9.4,.44,4],[8.6,-13.6,.34,4],[27.4,-14.2,.42,4],[31.6,-17,.46,4],[23,-15.2,.3,4],[48,17,.9,0],[45,27,.75,0],[14,40,.45,1],[20,40.6,.45,1],[26,41.2,.45,1]].map(([u,v,k,o])=>[...at(u,v),k,o]),
 patch(C){const b=C.buildings.find(b=>b.n==='Streat');Object.assign(b,{n:'The Launchpad (CILP)',s:'launch',l:3,o:P(rect(0,W,0,D)),h:[]});C.areas=C.areas.filter(a=>a.k!=='jaggi');
  const p=at(50,-20),q=at(24,7);b.spot={x:p[0],y:p[1],z:0,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1])};return this}};

window.LAUNCH=ctx=>{const{THREE,LC,C,T,solid,flat,triPoly,tex,canvas,world}=ctx,{frame,bx,bs,so,rail,q3,flatP,P3,poly,sign,put,M,flush,flight}=LC.kit,PI=Math.PI,H2=PI/2;
const G0=new THREE.Group();G0.name='The Launchpad';world.add(G0);sign.to=G0;
const U=frame(O[0],O[1],A),box=(G,m,a,b,c,d,z0,z1)=>bx(G,m,(a+b)/2,(c+d)/2,z0,b-a,d-c,z1-z0),block=(a,b,c,d,z0,z1)=>solid(poly(U,rect(a,b,c,d)),[],z0,z1,'');
let seed=61;const hs=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const std=o=>new THREE.MeshStandardMaterial({roughness:.85,side:2,...o});

/* ---------- materials ---------- */
/* red sandstone cladding: big slabs of mixed width in regular courses, each a slightly different pink */
const stone=(()=>{const[c,g]=canvas(1024);const col=[[186,131,118],[178,124,112],[193,140,126],[172,120,110],[184,135,124],[190,132,116]];for(let j=0;j<8;j++){let x=0,x0=hs()*90;while(x<1024){const w=Math.min(1024-x,110+hs()*150),b=col[hs()*6|0],k=(hs()-.5)*10;g.fillStyle=`rgb(${b.map(v=>v+k|0)})`;g.fillRect(x,j*128,w,128);for(let i=0;i<14;i++){g.globalAlpha=.05*hs();g.fillStyle=hs()<.5?'#fff':'#4a1f18';g.fillRect(x+hs()*w,j*128+hs()*110,20+hs()*70,2+hs()*14)}g.globalAlpha=.5;g.fillStyle='#74403a';g.fillRect(x,j*128,2,128);g.globalAlpha=1;x+=w}g.globalAlpha=.5;g.fillStyle='#74403a';g.fillRect(0,j*128,1024,2);g.globalAlpha=1}return tex(c)})();
const spk=(a,l)=>{const[c,g]=canvas(512);g.fillStyle=a;g.fillRect(0,0,512,512);for(let i=0;i<6000;i++){g.globalAlpha=.55;g.fillStyle=l[hs()*l.length|0];g.fillRect(hs()*512,hs()*512,1+hs()*2.6,1+hs()*2.6)}g.globalAlpha=1;return[c,g]};
const terr=(()=>{const[c,g]=spk('#dcd6c8',['#b3a996','#f3efe6','#8f8674','#c9bfab']);g.strokeStyle='#bdb5a4';g.lineWidth=2;g.strokeRect(0,0,512,512);return tex(c)})();
const woodT=(()=>{const[c,g]=canvas(512);g.fillStyle='#e0ccac';g.fillRect(0,0,512,512);for(let i=0;i<420;i++){g.globalAlpha=.05+hs()*.1;g.fillStyle=hs()<.5?'#b99b72':'#ead6b6';g.fillRect(hs()*512,hs()*512,1+hs()*3,120+hs()*300)}g.globalAlpha=1;return tex(c)})();
const pavT=(()=>{const[c,g]=canvas(512);for(let j=0;j<8;j++)for(let i=0;i<4;i++){const k=150+hs()*22|0;g.fillStyle=`rgb(${k},${k-2},${k-8})`;g.fillRect((i*128+(j&1)*64)%512,j*64,128,64);if(j&1&&i===3)g.fillRect(0,j*64,64,64)}g.strokeStyle='#83817a';g.lineWidth=2;for(let j=0;j<8;j++){g.strokeRect(0,j*64,512,64);for(let i=0;i<4;i++){const x=(i*128+(j&1)*64);g.beginPath();g.moveTo(x,j*64);g.lineTo(x,j*64+64);g.stroke()}}return tex(c)})();
Object.assign(M,{lstone:[std({map:stone}),7.2],lwood:[std({map:woodT,roughness:.55}),2.2],lwoodd:[std({color:0x9c7c52,roughness:.6}),1],lterr:[std({map:terr,roughness:.3}),1.2],lwhite:[std({color:0xffffff,emissive:0x55534e}),1],lmet:[std({color:0x34393d,roughness:.45,metalness:.3}),1],lroof:[std({color:0x5d656b,roughness:.55,metalness:.25}),1],lband:[std({color:0xc9ccce,roughness:.5}),1],
 lgl:[std({color:0x8fa5ad,roughness:.06,metalness:.85}),1],lglo:[std({color:0x3a474d,roughness:.1,metalness:.3}),1],lsky:[std({color:0xeaf4fa,emissive:0xdfeaf2,emissiveIntensity:.8}),1],lgran:[std({color:0x26282b,roughness:.35}),1],lred:[std({color:0xc4201f,roughness:.6}),1],lpurp:[std({color:0x33234f,roughness:.6}),1],lpot:[std({color:0xb3352a,roughness:.6}),1],lleaf:[std({color:0x40682f}),1],lsofa:[std({color:0x5b6f86,roughness:1}),1],lgold:[std({color:0xc9a24a,roughness:.35,metalness:.6}),1],lcurt:[std({color:0x34507e,roughness:1}),1],lwp:[std({color:0xe9e7e1,roughness:.6}),1]});
const gl=[],glow=(E,a,b,v,z0,z1)=>{const p=E.at(a,v),q=E.at(b,v);for(const[r,h]of[[p,z0],[q,z0],[q,z1],[p,z0],[q,z1],[p,z1]])gl.push(r[0],h,-r[1])},lamps=[];
const plant=(E,x,v,z,m='lpot',k=1)=>{for(let i=0;i<22;i++)hs();window.PH.at(E,m==='lwp'?'H09':'H03',x,v,x*3+v,{z,s:k*.92,in:x>9&&x<24&&v>9&&v<21?1:0})};

/* ---------- outside walls ---------- */
const HD=10.3,T0=.95;/* head of the tall openings, depth of the glass */
const mull=(E,a,b,z0,z1,n,m='lgl')=>{box(E,m,a,b,T0,T0+.04,z0,z1);for(let i=0;i<=n;i++)bx(E,'lmet',a+(b-a)*i/n,T0-.03,z0,.06,.12,z1-z0)};
function face(l,E,wins,ent,slits,door){const op=[...wins.map(([a,b])=>[(a+b)/2,(b-a)/2,.45,HD]),...slits.map(([a,b])=>[(a+b)/2,(b-a)/2,.45,HD]),[(ent[0]+ent[1])/2,(ent[1]-ent[0])/2,door?0:.45,HD]];
 for(const[a,b,z0,z1]of LC.pieces(l,0,HT,op))if(b-a>.02)box(E,'lstone',a,b,0,1.05,z0,z1);
 for(const[a,b]of wins){mull(E,a,b,.45,HD,4);for(const z of[Z[1],Z[2]])for(const k of[-.6,.05])box(E,'lmet',a,b,T0-.05,T0+.06,z+k-.04,z+k+.04);for(const z of Z){box(E,'lmet',a,b,T0-.04,T0+.05,z+2.35,z+2.41);if(hs()<.7)glow(E,a+.1,b-.1,T0-.02,z+.1,z+2.3)}for(const q of[.28,.72])plant(E,a+(b-a)*q,.4,.45,'lwp',1.25)}
 for(const[a,b]of slits){mull(E,a,b,.45,HD,1);for(const z of[Z[1],Z[2]])box(E,'lmet',a,b,.02,T0,z-.55,z+.1);for(const z of Z)if(hs()<.6)glow(E,a+.05,b-.05,T0-.02,z+.15,z+2.4);plant(E,(a+b)/2,.45,.45,'lwp')}
 {const[a,b]=ent,m=(a+b)/2;mull(E,a,b,Z[1]-.1,HD,5);for(const z of[Z[2]-.6,Z[2]+.05,Z[1]+2.4])box(E,'lmet',a,b,T0-.05,T0+.06,z-.04,z+.04);glow(E,a+.1,b-.1,T0-.02,Z[1]+.1,Z[2]-.7);glow(E,a+.1,b-.1,T0-.02,Z[2]+.1,HD-.1);
  if(!door)mull(E,a,b,.45,Z[1]-.1,5);
  else{/* canopy, glazed doors, three dark steps */box(E,'lmet',a-.7,b+.7,-1.7,T0,3.82,4.12);box(E,'lroof',a-.75,b+.75,-1.78,-1.66,3.78,4.18);box(E,'lwhite',a,b,-1.4,T0,3.79,3.82);for(let i=0;i<4;i++)bx(E,'light',a+.8+i*(b-a-1.6)/3,-.4,3.76,.18,.18,.04);
   box(E,'lmet',a,b,T0-.02,T0+.1,3.2,3.82);for(const[p,q]of[[a,m-1],[m+1,b]]){box(E,'glass',p,q,T0+.02,T0+.05,.45,3.2);for(const x of[p,(p+q)/2,q])bx(E,'lmet',x,T0+.03,.45,.07,.12,2.75)}box(E,'lmet',m-1,m+1,T0,T0+.07,2.75,2.83);box(E,'glass',m-1,m+1,T0+.02,T0+.05,2.83,3.2);
   for(const k of[-1,1]){const L=E.sub(m+k*1,T0+.05,k>0?H2+.2:H2-.2);box(L,'glass',.02,.96,-.02,.02,.5,2.72);for(const x of[.03,.95])bx(L,'lmet',x,0,.47,.05,.06,2.28);bx(L,'steelb',.86,-.06,1.1,.03,.05,.9)}
   box(E,'lgran',a-.7,b+.7,-1.7,.02,0,.45);box(E,'lterr',a,b,0,1.05,.3,.452);for(const[v,z]of[[-2.05,.3],[-2.4,.15]])box(E,'lgran',a-.7,b+.7,v,-1.6,0,z);glow(E,a+.1,b-.1,T0+.08,.5,3.1);
   solid(poly(E,rect(a-.7,b+.7,-1.7,.1)),[],0,.45,'');solid(poly(E,rect(a-.7,b+.7,-2.05,-1.7)),[],0,.3,'');solid(poly(E,rect(a-.7,b+.7,-2.4,-2.05)),[],0,.15,'');for(const[p,q]of[[a,m-1],[m+1,b]])solid(poly(E,rect(p,q,T0-.05,T0+.1)),[],0,3.8,'');solid(poly(E,rect(m-1,m+1,T0,T0+.1)),[],2.8,3.8,'');solid(poly(E,rect(a-.7,b+.7,-1.7,0)),[],3.8,4.12,'');for(const k of[-1,1])for(const j of[.5,1.25])plant(E,m+k*(1.9+j),-1.1,.45,'lwp',1.2);lamps.push([...E.at(m,-3.4),0])}}}
M.steelb=[std({color:0xb9bdc0,roughness:.3,metalness:.7}),1];
const FS=U.sub(0,0,0),FE=U.sub(W,0,H2),FN=U.sub(W,D,PI),FW=U.sub(0,D,-H2),win2=[[4.8,8.9],[23.1,27.2]],sl2=[[5.6,7.3],[23.7,25.4]];
face(W,FS,[],[12.6,18.4],sl2,1);face(D,FE,win2,[13.2,18.8],[],1);face(W,FN,[],[12.6,18.4],sl2,0);face(D,FW,win2,[13.2,18.8],[],0);
for(const x of[1.1,2.2]){bx(FE,'lwp',x-.4,-.1,4.6,.1,.2,.1)}
/* roof: pale band, dark soffit sloping out to a thin edge, flat deck with a raised skylight */
{const R=(o,z)=>[[-o,-o],[W+o,-o],[W+o,D+o],[-o,D+o]].map(p=>P3(U.at(...p),z)),a=R(.16,HT),b=R(.16,HT+.22),d=R(1.35,HT+.86),e=R(1.35,HT+1),w0=R(0,HT);for(let i=0;i<4;i++){const j=(i+1)%4;q3('lband',w0[i],w0[j],a[j],a[i]);q3('lband',a[i],a[j],b[j],b[i]);q3('lroof',b[i],b[j],d[j],d[i]);q3('lband',d[i],d[j],e[j],e[i])}
 const AH=poly(U,rect(11,20,11,21));flatP('lroof',poly(U,[[-1.35,-1.35],[W+1.35,-1.35],[W+1.35,D+1.35],[-1.35,D+1.35]]),[AH],HT+1);solid(poly(U,rect(-1.3,W+1.3,-1.3,D+1.3)),[],HT+.2,HT+1,'');
 for(const[p,q,r,t]of[[10.85,11,10.85,21.15],[20,20.15,10.85,21.15],[11,20,10.85,11],[11,20,21,21.15]])box(U,'lwhite',p,q,r,t,Z[2]+2.8,HT+1.5);
 flatP('lsky',AH,[],HT+1.42,false);flatP('lgl',poly(U,rect(10.8,20.2,10.8,21.2)),[],HT+1.52);for(let i=0;i<=6;i++){box(U,'lmet',11+i*1.5-.04,11.04+i*1.5,11,21,HT+1.25,HT+1.56)}for(let i=0;i<=4;i++)box(U,'lmet',11,20,10.96+i*2.5,11.04+i*2.5,HT+1.25,HT+1.56)}

/* ---------- inside: floors ---------- */
const X0=8,X1=22.6,Y0=8.4,Y1=23.6,ring=poly(U,rect(X0,X1,Y0,Y1)),hole=[poly(U,rect(11,20,11,21))],SV=[13,16.6];/* corridor ring, atrium, stair */
solid(poly(U,rect(0,W,0,D)),[],0,Z[0],'');
for(const R of[rect(X0,X1,Y0,Y1),rect(9,22,1.04,Y0),rect(X1,W-1.04,12.5,19.5),rect(2,X0,...SV)])flatP('lterr',poly(U,R),[],Z[0]+.003);
for(const z of[Z[1],Z[2]]){flatP('lterr',ring,hole,z);solid(ring,hole,z-.3,z,'');flatP('lwhite',ring,hole,z-.95,false)}
for(const R of[rect(9,22,1.04,Y0),rect(X1,W-1.04,12.5,19.5)])flatP('lwhite',poly(U,R),[],3.25,false);
flatP('lwhite',ring,hole,Z[2]+2.8,false);flatP('lwhite',poly(U,rect(2,X0,...SV)),[],Z[2]+2.8,false);solid(ring,hole,RT,HT,'');
/* closed rooms and the solid parts of the plan */
for(const[a,b,c,d,z0]of[[0,9,0,Y0,0],[22,W,0,Y0,0],[9,12.6,0,1.05,0],[18.4,22,0,1.05,0],[9,22,0,Y0,3.25],[X1,W,Y0,12.5,0],[X1,W,19.5,Y1,0],[W-1.05,W,12.5,13.2,0],[W-1.05,W,18.8,19.5,0],[X1,W,12.5,19.5,3.25],[0,W,Y1,D,0],[0,X0,Y0,SV[0],0],[0,X0,SV[1],Y1,0],[0,2,...SV,0]])block(a,b,c,d,z0,HT);

/* ---------- inside: walls ---------- */
/* light oak panels with raised joints on a stone skirting; the room side is v<0 */
function wood(E,l,z0,z1,H=[],o={}){for(const[a,b,c,d]of LC.pieces(l,z0,z1,H))if(b-a>.02&&d-c>.02){box(E,'lwood',a,b,0,o.t||.12,c,d);if(c<z0+.01)box(E,'lterr',a,b,-.03,0,z0,z0+.12)}const n=Math.max(1,Math.round(l/1.25));for(let i=0;i<=n;i++){const x=Math.min(l-.03,Math.max(.03,l*i/n));if(H.some(h=>Math.abs(h[0]-x)<h[1]+.02))continue;box(E,'lwood',x-.03,x+.03,-.035,0,z0+.12,z1);if(o.both)box(E,'lwood',x-.03,x+.03,o.t,o.t+.035,z0,z1)}
 for(let z=z0+2.9;z<z1-.6;z+=3.6)for(const[a,b]of LC.pieces(l,z,z+.06,H).map(q=>[q[0],q[1]]))if(b-a>.1)box(E,'lwood',a,b,-.035,0,z,z+.06)}
const door=(E,x,z)=>{box(E,'lmet',x-.55,x+.55,-.05,0,z,z+2.35);box(E,'lwoodd',x-.49,x+.49,-.075,-.05,z+.02,z+2.29);box(E,'lglo',x+.12,x+.32,-.085,-.07,z+.9,z+2);bx(E,'steelb',x-.38,-.12,z+.85,.03,.05,.5)};
/* glazed office front with blue curtains, as seen behind the first-floor rail */
const office=(E,a,b,z,h)=>{const n=Math.round((b-a)/1.3),w=(b-a)/n;box(E,'lglo',a,b,-.02,0,z+.12,z+h);for(let i=0;i<=n;i++)bx(E,'lmet',a+i*w,-.05,z,.06,.1,h);for(const q of[.06,h-.05,2.2])box(E,'lmet',a,b,-.09,0,z+q-.04,z+q+.04);for(let i=0;i<n;i++)if(hs()<.55)for(let k=0;k<4;k++)bx(E,'lcurt',a+i*w+.16+k*.12,-.035,z+.15,.09,.03,h-.25);glow(E,a+.1,b-.1,-.03,z+.15,z+h-.1)};
const wN=U.sub(X0,Y1,0),wS=U.sub(X1,Y0,PI),wE=U.sub(X1,Y1,-H2),wW=U.sub(X0,Y0,H2),lu=X1-X0,lv=Y1-Y0;
Z.forEach((z,j)=>{const h=j<2?Z[j+1]-.95-z:2.8;
 if(j){for(const E of[wN,wS]){wood(E,lu,z,z+h);office(E,3,lu-3,z,h-.02);door(E,1.4,z);door(E,lu-1.4,z)}wood(wE,lv,z,z+h);for(const x of[3,7.6,12.2])door(wE,x,z)}
 else{wood(wN,lu,z,z+h);door(wN,1.6,z);door(wN,lu-1.6,z);wood(wS,lu,z,z+h,[[(X1-9+X1-22)/2,6.5,z,z+h]]);wood(wE,lv,z,z+h,[[(Y1-12.5+Y1-19.5)/2,3.5,z,z+h]]);
  const a=U.sub(9,1.05,H2),b=U.sub(22,Y0,-H2),e1=U.sub(X1,19.5,0),e2=U.sub(W-1.05,12.5,PI);for(const[E,l]of[[a,Y0-1.05],[b,Y0-1.05],[e1,W-1.05-X1],[e2,W-1.05-X1]])wood(E,l,z,z+h);
  for(const[E,l]of[[U.sub(12.6,1.1,PI),3.6],[U.sub(22,1.1,PI),3.6],[U.sub(W-1.1,12.5,H2),.7],[U.sub(W-1.1,18.8,H2),.7]])wood(E,l,z,z+h)}
 wood(wW,lv,z,z+h,[[(SV[0]+SV[1])/2-Y0,1.8,z,z+h]]);if(j!==0)door(wW,2,z);door(wW,12.6,z);
 /* downlights in the corridor ceilings */const q=[];for(const u of[9.4,12.2,15.5,18.8,21.4])for(const v of[9.7,22.3])q.push([u,v]);for(const v of[13,16,19])for(const u of[9.4,21.4])q.push([u,v]);for(const[u,v]of q)bx(U,'light',u,v,z+h-.03,.2,.2,.03);if(!j)for(const[u,v]of[[11,3],[15.5,3],[20,3],[11,6.4],[15.5,6.4],[20,6.4],[25,14.5],[25,17.5],[28,14.5],[28,17.5]])bx(U,'light',u,v,z+h-.03,.2,.2,.03)});
/* atrium: tall panelled side walls, two galleries with panelled fronts and steel rails */
for(const[E,u0,u1]of[[U.sub(11,11,H2),10.85,11],[U.sub(20,21,-H2),20,20.15]]){wood(E,10,Z[0],Z[2]+2.8,[[5,1.8,Z[0],Z[0]+2.75]],{t:.15,both:1});for(const[a,b,z0,z1]of[[11,14.2,0,RT],[17.8,21,0,RT],[14.2,17.8,3.2,RT]])block(u0,u1,a,b,z0,z1);for(const x of[3.2,6.8])box(E,'lmet',x-.04,x+.04,-.04,.19,Z[0],Z[0]+2.75);box(E,'lmet',3.2,6.8,-.04,.19,Z[0]+2.71,Z[0]+2.79)}
for(const z of[Z[1],Z[2]])for(const[E,v]of[[U.sub(11,21,0),21.07],[U.sub(20,11,PI),10.93]]){box(E,'lwood',0,9,-.05,.12,z-.95,z+.12);for(let i=0;i<=7;i++)box(E,'lwood',Math.max(0,i*9/7-.03),Math.min(9,i*9/7+.03),-.085,-.05,z-.95,z+.12);for(const q of[z-.95,z+.08])box(E,'lwood',0,9,-.085,-.05,q,q+.05);rail(U,[11,v],[20,v],z+.1);block(11,20,v-.06,v+.06,z,z+1.15)}
/* stair: two flights a floor with a half landing */
{for(let j=0;j<2;j++){const a=Z[j],b=Z[j+1],m=(a+b)/2;flight(U.sub(X0,13.9,PI),3.6,1.6,a,m,'lterr',!j);flight(U.sub(4.4,15.7,0),3.6,1.6,m,b,'lterr',false);box(U,'lterr',2,4.4,...SV,m-.25,m);block(2,4.4,...SV,j?m-.25:0,m);if(!j){/* closed store under the second flight */block(4.4,X0,14.85,SV[1],0,m);wood(U.sub(X0-.02,14.9,H2),SV[1]-14.9,Z[0],Z[0]+2.8);door(U.sub(X0-.02,14.9,H2),.85,Z[0])}rail(U,[X0,14.75],[4.4,14.75],a,m);rail(U,[4.4,14.88],[X0,14.88],m,b);box(U,'lwoodd',7.9,X0+.02,14.7,14.95,a,a+1.05)}
 rail(U,[X0+.02,13.05],[X0+.02,14.8],Z[2]);for(const[E,l]of[[U.sub(2,SV[0],H2),3.6],[U.sub(2,SV[1],0),6],[U.sub(X0,SV[0],PI),6]])box(E,'lwhite',0,l,0,.08,Z[0],Z[2]+2.8);for(const z of[Z[0]+3,Z[1]+3.4])bx(U,'light',2.1,14.8,z,.06,1.2,.12)}

/* ---------- inside: furniture from the photos ---------- */
{const z=Z[0];/* open shelves with frames, books and mugs, low cupboards under */
 const S=U.sub(9.05,2.2,H2);box(S,'lwood',0,5,-.42,0,z,z+.85);box(S,'lwood',0,5,-.42,-.38,z+.85,z+.9);box(S,'lwood',0,5,-.05,0,z+.85,z+2.35);box(S,'lwood',-.04,5.04,-.44,0,z+2.35,z+2.43);for(let i=0;i<=5;i++)box(S,'lwood',i-.03,i+.03,-.42,0,z+.85,z+2.35);for(let i=0;i<10;i++)box(S,'lwoodd',i*.5+.49,i*.5+.5,-.425,-.41,z+.05,z+.82);
 for(let i=0;i<5;i++)for(const q of i&1?[1.35,1.85]:[1.55]){box(S,'lwoodd',i+.03,i+.97,-.4,0,z+q-.02,z+q+.02);for(const[x,y]of[[.32,q+.02],[.68,.9]]){const k=hs();if(k<.55){bx(S,'lgran',i+x,-.16,z+y,.3,.04,.36);bx(S,k<.2?'lgold':'lwp',i+x,-.185,z+y+.04,.24,.02,.28)}else if(k<.8)bx(S,'books',i+x,-.18,z+y,.3,.2,.26);else for(const o of[-.1,.08])bx(S,'lwp',i+x+o,-.2,z+y,.09,.09,.1)}}
 for(const x of[.6,2,4.2]){bx(S,x===2?'lpurp':'lred',x,-.2,z+2.43,.24,.03,.32)}so(S,2.5,-.21,5,.44,z,z+2.4);bx(S,'lwp',2.9,-.15,z+2.5,1.05,.24,.28);
 /* plaque, screen and red standee on the opposite wall */
 const Q=U.sub(21.95,7.6,-H2);bx(Q,'lgold',3.1,-.03,z+1.13,2.06,.04,1.24);sign(Q,'THE LAUNCH PAD',3.1,-.06,z+2,1.96,.4,0,'#111214','#d9b866');sign(Q,'CAREERS & MORE',3.1,-.06,z+1.66,1.96,.27,0,'#111214','#d9b866');sign(Q,'December 15, 2026',3.1,-.06,z+1.34,1.96,.36,0,'#111214','#c7a65a');bx(Q,'lgran',1.1,-.05,z+1.15,1.45,.07,.85);bx(Q,'screen',1.1,-.09,z+1.18,1.38,.01,.78);
 box(Q,'lred',5.05,5.95,-.5,-.47,z+.08,z+2.1);bs(Q,'lgran',5.5,-.48,z,1,.3,.08);sign(Q,'Launch Pad',5.5,-.52,z+1.75,.8,.2,0,'#a31b19','#ffffff');sign(Q,'Careers and More',5.5,-.52,z+1.5,.8,.13,0,'#a31b19','#ffffff');bx(Q,'lwp',3.1,-.15,z+2.45,1.05,.24,.28);
 /* reception desk facing the south door */so(U,15.5,21.6,4.2,.65,z,z+1.08);window.PH.in(U,'H13',15.5,21.7,z,0,{sx:4.2/3.6,sz:.9});sign(U.sub(X0,Y1,0),'The Launchpad   Careers & More',7.5,-.07,z+2.35,4.6,.42,0,'#d3b994','#8f1d1c');sign(U,'THAPAR INSTITUTE',15.5,21.26,z+.62,2.4,.26,0,'#d3b994','#8f1d1c');
 /* seating in the atrium */for(const[u,v,a]of[[13.2,15,H2],[17.8,17,-H2]]){const E=U.sub(u,v,a);so(E,0,0,2.2,.8,z,z+.42);window.PH.in(E,'H11',0,0,z,0,{sx:2.2/1.9,col:M.lsofa[0].color});so(E,0,-1,1,.55,z,z+.38);window.PH.in(E,'H12',0,-1,z,0,{sx:1/.9})}
 for(const[u,v]of[[11.5,11.6],[19.5,11.6],[11.5,20.4],[19.5,20.4],[23.2,13],[23.2,19]]){plant(U,u,v,z,'lwp',1.7);so(U,u,v,.6,.6,z,z+1.2)}
 for(const[j,q]of[[1,[[13,23],[18,23]]],[2,[[15.5,9]]]])for(const[u,v]of q){so(U,u,v,1.6,.55,Z[j],Z[j]+.42);window.PH.in(U,'H25',u,v,Z[j],0,{sx:1.6/1.8})}}
LC.lights.push(...Z.map((z,j)=>({['lp'+j]:1,h:z+2.6,p:(j?[[9.4,9.8],[21.4,9.8],[21.4,22.2],[9.4,22.2],[15.5,12.5],[15.5,19.5]]:[[15.5,3],[15.5,7],[13.3,14],[17.7,18],[15.5,21],[26,16]]).map(p=>U.at(...p))})));

/* ---------- paving, bare earth, lamp posts, red pots ---------- */
const gm=new THREE.MeshStandardMaterial({map:pavT,roughness:.9});gm.name='lpave';for(const P of[RING,PATH])flat(triPoly(poly(U,P),[]),gm,-80.6,2.4);if(T.dirt)flat(triPoly(poly(U,EARTH),[]),new THREE.MeshStandardMaterial({map:T.dirt,roughness:1}),-80.9,6);
{const edge=[[37.2,1],[37.7,34]];let k=0,d=1;for(let i=0;i<edge.length-1;i++){const[a,b]=[edge[i],edge[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(;d<l;d+=2.1,k++){const u=a[0]+(b[0]-a[0])*d/l,v=a[1]+(b[1]-a[1])*d/l;if(u>28.8&&u<35&&v<-5.4||u>12.4&&u<18.6&&v<-6||u>37&&v>13&&v<19)continue;plant(U,u,v,0,'lwp',1.2);if(k%3===0){window.PH.at(U,'H10',u+.1,v+1)}}d-=l}
 for(const[u,v]of[[5.4,-12.6],[25.4,-13.6],[36.6,8.5],[36.6,24]]){bx(U,'lmet',u,v,0,.1,.1,4.1);bx(U,'lmet',u,v,4.05,.5,.16,.07);bx(U,'light',u,v,4.02,.4,.12,.03);so(U,u,v,.2,.2,0,4.1);lamps.push([...U.at(u,v),0])}}

/* ---------- finish, names, places ---------- */
{const b=C.buildings.find(b=>b.s==='launch');solid(b.o,[],0,HT,b.n,{ghost:true,l:3,e:b.e,note:'Placement centre, opened December 2026'})}
flush(G0);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(gl,3));const wm=new THREE.MeshBasicMaterial({color:0,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:2}),gw=new THREE.Mesh(g,wm);gw.name='launchpad window light';gw.visible=false;G0.add(gw);
const day=LC.day;LC.day=(d,n)=>{day(d,n);gw.visible=n>.02;wm.color.setRGB(.5*n,.42*n,.28*n);M.lsky[0].emissiveIntensity=.05+.85*d};LC.lpLamps=lamps;
const inr=(p,a,b,c,d)=>p[0]>a&&p[0]<b&&p[1]>c&&p[1]<d,hI=LC.hmIn,hW=LC.hmWhere,inside=(x,y,z)=>{const p=U.inv(x,y);if(!inr(p,.9,W-.9,.95,D-.9)||z<.3||z>11)return;const j=z<Z[1]-.3?0:z<Z[2]-.3?1:2;return inr(p,2,X1,Y0,Y1)||!j?j:undefined};
LC.hmIn=(x,y,z)=>{const j=inside(x,y,z);return j===undefined?hI(x,y,z):'lp'+j};
LC.hmWhere=(x,y,z)=>{const j=inside(x,y,z);if(j===undefined)return hW(x,y,z);const p=U.inv(x,y);return['The Launchpad: '+(p[0]<X0?'stairs':j?'gallery':p[1]<Y0?'entrance lobby':'atrium'),['Ground floor','First floor','Second floor'][j],0]};
const pl=(n,a,b,z,o={})=>{const p=U.at(...a),q=U.at(...b);LC.places.push({n,x:p[0],y:p[1],z,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),...o})};
pl('The Launchpad: atrium',[15.5,11.8],[15.5,21],Z[0],{in:1});pl('The Launchpad: entrance lobby',[17.2,7.6],[10.5,3],Z[0],{in:1});pl('The Launchpad: second-floor gallery',[15.5,9.8],[15.5,21],Z[2],{in:1});pl('The Launchpad: east door',[41,16],[31,16],0);
LC.launch={U,group:G0,Z};
};
})();
