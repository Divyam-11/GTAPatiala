/* Anantam Hall (Hostel M): L-shaped towers, raised garden deck, skywalks and pool court.
   Modelled by hand. Plan positions were read off the architects' published podium plan (in its own
   picture units), heights off their section, looks from published photographs and the official 360 tour.
   The plan was fitted to four mapped towers: average error 1.4 m. The south-west tower stands about
   12.7 m further west than drawn, as seen from above. Metres everywhere after I(). */
(()=>{
const S=.169434,I=(x,y)=>[.168153405*x+.0207881327*y-634.947322,-.168153405*y+.0207881327*x-172.320666],AX=.12300;/* AX: direction of the plan's x axis */
const ZD=6.55,ZR=13.1,ZU=11.9,TOP=31.6,FL=3.275;
/* one tower, repeated: corner where the two wings meet on the straight side, then its long and deep directions */
const TW={A:[[817.6,251],[-1,0],[0,-1]],B:[[944.5,513.3],[0,-1],[1,0]],C:[[769.6,815.7],[1,0],[0,-1]],D:[[617,336.5],[-1,0],[0,1]],E:[[280,617.5],[1,0],[0,1]]};
const area=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2,ccw=P=>area(P)<0?P.slice().reverse():P;
const tower=k=>{const[o,U,V]=TW[k],at=(u,v)=>I(o[0]+(u*U[0]+v*V[0])/S,o[1]+(u*U[1]+v*V[1])/S),a=at(0,0),b=at(1,0),c=at(0,1);return{k,at,o:a,A:Math.atan2(b[1]-a[1],b[0]-a[0]),m:Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])),poly:P=>ccw(P.map(p=>at(...p)))}};
const UL=-21.18,UR=29.87,VR=18.04,VJ=29.45,PK=[-9.9,33.38],VL=25.92,NU=-11.2,NV=15.2;
const WING=[[0,0],[UR,0],[UR,VR],[0,VJ]],ALL=[[UL,0],[UR,0],[UR,VR],PK,[UL,VL]],ROOF=[[UL,0],[NU,0],[NU,NV],[0,NV],[0,0],[UR,0],[UR,VR],PK,[UL,VL]];
const T=Object.fromEntries(Object.keys(TW).map(k=>[k,tower(k)]));
/* deck outline as it stands today, and the openings in it */
const DECK=[[530,52.6],[1143.5,52.6],[1143.5,815.7],[946.5,815.7],[946.5,709.4],[769.6,641.9],[711,618.7],[470,617.5],[470,797],[640,797],[640,815.7],[457,815.7],[457,617.5],[155,617.5],[155,603.8],[441.5,603.8],[441.5,505],[420,470],[415,322.8],[558.7,322.8],[531,217.5]];
const HOLES=[[[551.5,59.8],[826.5,59.8],[564.6,158.6],[551.5,158.6]],
 [[548.6,193.7],[643.2,250.8],[643.8,144.3],[817.6,77.2],[865,59.8],[930.7,59.8],[930.7,322.8],[597.4,322.8]],
 [[440.8,336.5],[944.5,336.5],[1051,337],[1118.3,513.3],[1135.7,559],[1135.7,632.6],[944.5,632.6],[944.5,692],[705.3,603.8],[495,602.6],[470.6,456.8],[442.6,443]],
 [[1055,302],[1135.7,302],[1135.7,516]],[[972,753],[1135,753],[1135,806],[972,806]]];
const POOL=I(792,418.7),PR=10.3,SPI=I(413.4,518);
const YARD=[[500,-70],[1240,-70],[1240,-2],[1172,-2],[1172,822],[148,822],[148,598],[380,598],[380,470],[400,318],[500,318]];
/* the road in front: its south lane runs 3 m closer to the fence than the map draws it (satellite view, 360 tour) */
const LANE=[[1330,-41],[1190,-17],[740,-17],[540,-17]],near=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])<.7;
window.HOSTEL_PLAN={T,I,ZD,deck:[DECK,...HOLES].map(P=>P.map(p=>I(...p))),keep:YARD.map(p=>I(...p)),
 trees:[[640,300,.42],[700,292,.5],[770,300,.46],[880,300,.42],[575,120,.4],[600,100,.45],[520,520,.5],[545,480,.42],[590,555,.5],[650,560,.46],[830,540,.42],[860,520,.36],[905,520,.45],[560,650,.5],[610,700,.55],[590,760,.42],[1100,360,.4],[1122,420,.36],[395,440,.6],[375,545,.55],[425,575,.42],[350,470,.62],[335,560,.6],[804,18,.98],[853,16,1.02],[912,19,.98],[975,18,1.05],[1035,14,1.05],[1092,14,.98],[1126,15,.85]].map(([x,y,k],i)=>[...I(x,y),k,i>22?0:i%4===3?2:0]),
 shrubs:[],
 patch(C){{const a=I(1132,-37),b=I(740,-34);for(const r of C.roads){const i=r.p.findIndex(p=>near(p,a)),j=r.p.findIndex(p=>near(p,b));if(i>=0&&j===i+1)r.p.splice(i,2,...LANE.map(p=>I(...p)));else if(j>=0&&r.p.length===2)r.p[j]=I(740,-17)}}
 C.buildings=C.buildings.filter(b=>!/Hostel M/.test(b.n));const V={A:[1060,215,944,170],B:[1012,312,1030,420],C:[1050,722,900,760],D:[872,470,690,430],E:[560,735,430,680]};
  for(const k in T){const[x,y,a,b]=V[k],p=I(x,y),c=I(a,b);C.buildings.push({n:`Anantam Hall (Hostel M) – ${k} Block`,l:9,e:k==='E'?1:0,s:'hostelm',h:[],o:T[k].poly(ALL),spot:{x:p[0],y:p[1],z:'ABC'.includes(k)?ZD:0,yaw:Math.atan2(-(c[0]-p[0]),c[1]-p[1]),c:T[k].at(4,10)}})}
  C.buildings.push({n:'Hostel M extension (under construction)',l:3,e:1,s:'hostelm',h:[],o:[[-600.2,-234.8],[-595.7,-260.6],[-567.6,-256],[-570.9,-230.3]]});return this}};
{const s=window.HOSTEL_PLAN.shrubs,row=(x0,x1,y,z,n)=>{n=Math.round(n*1.7);for(let i=0;i<n;i++)s.push([...I(x0+(x1-x0)*(i+.5)/n,y),z])};
 for(const y of[92,240])for(let i=0;i<4;i++)row(1003+i*34,1029+i*34,y,ZD+.4,5);for(const x of[1038,1096])row(x-7,x+7,158,ZD+.3,3);for(let i=0;i<5;i++)row(975+i*33,998+i*33,732,ZD+.4,4);for(const y of[655,690])row(975,1125,y,ZD+.35,12);
 for(const[a,b,y]of[[600,700,285],[840,910,300],[505,600,520],[570,680,562],[560,625,662],[545,625,735]])row(a,b,y,.35,Math.round((b-a)/6))}

window.HOSTELM=ctx=>{
const {THREE,LC,C,solid,flat,triPoly,tex,canvas,scene,world,rnd,mobile}=ctx,{frame,bx,bs,so,rail,q3,flatP,P3,poly,sign,put,M,flush,flight}=LC.kit;
const G=new THREE.Group();world.add(G);sign.to=G;const std=o=>new THREE.MeshStandardMaterial({roughness:.85,side:2,...o}),W=P=>ccw(P.map(p=>I(...p))),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const inP=(x,y,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const seg=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])),l]};

/* ---------- materials ---------- */
const NR=25,NC=27,cell=1024/NR,cw=1024/NC;
/* red concrete lattice: level bars with leaning uprights between them, one storey per tile */
const lattice=(g,bar,lit,line)=>{for(let j=0;j<NR;j++){for(let i=-1;i<=NC;i++){const x=i*cw,y=j*cell,d=((i+j)&1?1:-1)*cw*.2;g.fillStyle=bar;g.beginPath();g.moveTo(x+cw*.32+d,y);g.lineTo(x+cw*.68+d,y);g.lineTo(x+cw*.68-d,y+cell);g.lineTo(x+cw*.32-d,y+cell);g.fill()}g.fillStyle=bar;g.fillRect(0,j*cell,1024,cell*.34);if(lit){g.fillStyle=lit;g.fillRect(0,j*cell,1024,cell*.09)}}if(line){g.fillStyle=line;g.fillRect(0,1016,1024,8)}};
const mesh=(()=>{const[c,g]=canvas(1024);g.fillStyle='#3d1511';g.fillRect(0,0,1024,1024);lattice(g,'#a83c2a','#c05741','#6b2219');for(let i=0;i<260;i++){g.globalAlpha=.05;g.fillStyle=rnd()<.5?'#ffb090':'#2a0805';g.fillRect(rnd()*1024,rnd()*1024,20+rnd()*60,60+rnd()*240)}g.globalAlpha=1;return tex(c)})();
const open=(()=>{const[c,g]=canvas(1024);g.clearRect(0,0,1024,1024);lattice(g,'#a83c2a','#c05741');return tex(c)})();
const leafy=(()=>{const[c,g]=canvas(512);g.fillStyle='#22361a';g.fillRect(0,0,512,512);for(let i=0;i<5200;i++){g.fillStyle=['#3d6328','#517b32','#2f4f22','#6a9440'][rnd()*4|0];g.beginPath();g.ellipse(rnd()*512,rnd()*512,3+rnd()*5,2+rnd()*2.5,rnd()*3.1,0,6.3);g.fill()}return tex(c)})();
const glowT=(()=>{const[c,g]=canvas(1024);const l=g.createLinearGradient(0,0,0,1024);l.addColorStop(0,'#ffe2ad');l.addColorStop(1,'#b98a50');g.fillStyle=l;g.fillRect(0,0,1024,1024);lattice(g,'#000');return tex(c)})();
const slabs=(base,tone,n,m,joint)=>{const[c,g]=canvas(512),w=512/n,h=512/m;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const k=(rnd()-.5)*tone;g.fillStyle=`rgb(${base.map(v=>v+k|0).join()})`;g.fillRect(i*w,j*h,w+1,h+1);for(let q=0;q<30;q++){g.globalAlpha=.06*rnd();g.fillStyle=rnd()<.5?'#fff':'#200';g.fillRect(i*w+rnd()*w,j*h+rnd()*h,6+rnd()*40,2+rnd()*5)}g.globalAlpha=1}g.strokeStyle=joint;g.lineWidth=2;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*w,0);g.lineTo(i*w,512);g.stroke()}for(let j=0;j<=m;j++){g.beginPath();g.moveTo(0,j*h);g.lineTo(512,j*h);g.stroke()}return tex(c)};
/* concrete inner elevations with a window, curtain and louvre in each bay */
const bays=(()=>{const[c,g]=canvas(1024);g.fillStyle='#c3bdb0';g.fillRect(0,0,1024,1024);for(let i=0;i<500;i++){g.globalAlpha=.05;g.fillStyle=rnd()<.5?'#fff':'#5a5448';g.fillRect(rnd()*1024,rnd()*1024,10+rnd()*60,30+rnd()*160)}g.globalAlpha=1;for(let i=0;i<3;i++){const x=i*341;g.fillStyle='#22282a';g.fillRect(x+60,190,150,600);g.fillStyle=['#8f9894','#b7a98d','#6f7a7c'][i];g.fillRect(x+66,196,62,588);g.strokeStyle='#e6e2d8';g.lineWidth=7;g.strokeRect(x+60,190,150,600);g.beginPath();g.moveTo(x+135,190);g.lineTo(x+135,790);g.stroke();for(let q=0;q<9;q++){g.fillStyle=q&1?'#77746c':'#ded9ce';g.fillRect(x+222+q*11,190,11,600)}}g.fillStyle='#a7a194';g.fillRect(0,0,1024,60);return tex(c)})();
Object.assign(M,{hmesh:[std({map:mesh}),FL],hopen:[std({map:open,alphaTest:.5}),FL],hfin:[std({color:0x9f3220}),1],hdeck:[std({map:slabs([163,88,70],22,8,2,'#6b3528')}),3.2],hbox:[std({color:0x96402d}),1],hconc:[std({map:M.concrete[0].map,color:0xc69a84}),5],hwater:[new THREE.MeshStandardMaterial({color:0x23423a,roughness:.1,metalness:0,normalMap:M.waterp[0].normalMap,normalScale:new THREE.Vector2(.045,.045),envMapIntensity:.5}),7.3],hcourt:[std({map:bays}),FL],hpave:[std({map:slabs([172,163,149],22,4,8,'#857d70')}),4],
 hnavy:[std({color:0x123744,roughness:.5}),1],hgrey:[std({color:0x4b5157,roughness:.5}),1],hamber:[std({color:0xd98a1c,roughness:.5}),1],hlime:[std({color:0x9dbf2a,roughness:.5}),1],htan:[std({color:0x8b7a5e,roughness:.95}),1],hcream:[std({color:0xd9d2c2,roughness:.95}),1],hblue:[std({color:0x1f5f9e,roughness:.7}),1],hmaroon:[std({color:0x7b1f24}),1],hsoil:[std({color:0x54402e,roughness:1}),1],hmirror:[std({color:0xc9d3d6,roughness:.04,metalness:.95,envMapIntensity:1.2}),1],hhedge:[std({map:leafy,roughness:.95}),1.1],hwood:[std({color:0x5b3a22,roughness:.6}),1],hcon:[std({map:M.concrete[0].map,color:0xd9c6ad}),5],hsteel:[std({color:0x99907f,roughness:.55,metalness:.15}),1],hgran:[std({color:0x26292b,roughness:.35}),1],hslate:[std({color:0x4b4e50,roughness:.8}),1],hslat:[std({color:0xa89c88,roughness:.6}),1],hlamp:[std({color:0xffe08a,emissive:0xffc94a,emissiveIntensity:1.6}),1]});

/* ---------- facades: lattice panels with standing fins ---------- */
const glow={p:[],u:[]};let seed=7;const hs=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const cut=(z0,z1,x,op)=>{let L=[[z0,z1]];for(const[c,w,a,b]of op)if(Math.abs(x-c)<w+.03)L=L.flatMap(([p,q])=>[[p,Math.min(q,a)],[Math.max(p,b),q]].filter(r=>r[1]-r[0]>.2));return L};
function facade(p,q,z0,z1,op=[],o={}){const[E,l]=seg(p,q),step=o.step||.95,n=Math.max(1,Math.round(l/step));for(const[a,b,c,d]of LC.pieces(l,z0,z1,op))if(b-a>.01&&d-c>.01)bx(E,'hmesh',(a+b)/2,.1,c,b-a,.2,d-c);
 for(let i=0;i<=n;i++){const x=clamp(i*l/n,.05,l-.05);let s=z0;if(i&1&&i<n&&z1-z0>4*FL)s=z0+FL*[0,2,3,1][(i>>3)&3];for(const[a,b]of cut(s,z1+.12,x,op))bx(E,'hfin',x,-.2,a,.1,.42,b-a)}
 if(!o.dark)for(let i=0;i<n;i++)for(let z=Math.ceil(z0/FL)*FL;z+FL<z1;z+=FL){const x0=i*l/n+.08,x1=(i+1)*l/n-.08;if(op.some(([c,w,a,b])=>x1>c-w&&x0<c+w&&z+FL>a&&z<b))continue;const run=Math.sin((i>>1)*12.9898+z*78.233+p[0])*43758.5453;if(run-Math.floor(run)>.3)continue;const a=E.at(x0,-.012),b=E.at(x1,-.012),h0=z+.35,h1=z+2.95;for(const[r,h,u]of[[a,h0,x0],[b,h0,x1],[b,h1,x1],[a,h0,x0],[b,h1,x1],[a,h1,x0]]){glow.p.push(r[0],h,-r[1]);glow.u.push(u/FL,h/FL)}}
 return[E,l]}
/* an edge given in tower coordinates, always walked with the outside on its right */
const fac=(t,a,b,z0,z1,op=[],o)=>{let p=t.at(...a),q=t.at(...b);if(t.m<0){const l=Math.hypot(q[0]-p[0],q[1]-p[1]);[p,q]=[q,p];op=op.map(([c,...r])=>[l-c,...r])}return facade(p,q,z0,z1,op,o)};

/* ---------- open concrete stair with half landings; one flight either side of its middle line ---------- */
function dog(E,zs,L,w,{fill,top}={}){for(let i=0;i+1<zs.length;i++){const a=zs[i],b=zs[i+1],m=(a+b)/2;flight(E.sub(1.25,-w/2-.05),L,w,a,m,'concrete',!i&&fill);bs(E,'concrete',1.25+L+.62,0,m-.25,1.25,2*w+.1,.25);flight(E.sub(1.25+L,w/2+.05,Math.PI),L,w,m,b,'concrete',false);if(i+2<zs.length||top)bs(E,'concrete',.62,0,b-.25,1.25,2*w+.1,.25);
  if(b>12)continue;for(const v of[-w-.02])rail(E,[1.25,v],[1.25+L,v],a,m);rail(E,[1.25+L,-w-.02],[2.5+L,-w-.02],m);rail(E,[2.5+L,-w],[2.5+L,w],m);rail(E,[2.5+L,w+.02],[1.25+L,w+.02],m);rail(E,[1.25+L,w+.02],[1.25,w+.02],m,b)}}

/* ---------- the five towers ---------- */
const endU=25.5,solidsOf={};
for(const k in T){const t=T[k],F=frame(t.o[0],t.o[1],t.A),m=t.m,tb=(mat,u,v,z,a,b,h)=>bx(F,mat,u,m*v,z,a,b,h),ts=(u,v,a,b,z0,z1)=>so(F,u,m*v,a,b,z0,z1),name=`Anantam Hall (Hostel M) – ${k} Block`,wing=solidsOf[k]=t.poly(WING),hall=k==='D';
 const L1=UR-UL,s0=-UL;
 /* straight side: full height on one wing, starting two storeys above the deck on the other, with the tall opening into its court */
 fac(t,[0,0],[UR,0],0,TOP);fac(t,[UL,0],[0,0],ZR,TOP,[[(-11.2-.7)/2-UL+.2,5,ZR+FL,29.3]]);
 /* narrow end: two-storey porch at deck level */
 fac(t,[UR,0],[UR,VR],0,TOP,[[11.8,5.6,ZD,ZR],...(hall?[[10.5,2.4,0,3.1]]:[])]);
 {const jl=Math.hypot(UR,VJ-VR);fac(t,[UR,VR],[0,VJ],0,TOP)}
 fac(t,[0,VJ],PK,ZR,TOP);fac(t,PK,[UL,VL],ZR,TOP);fac(t,[UL,VL],[UL,0],ZR,TOP);
 /* exposed concrete rim and soffit of the raised wing */
 const R=[[0,0],[UL,0],[UL,VL],PK,[0,VJ]];for(let i=0;i<4;i++){const[E,l]=seg(t.at(...R[i]),t.at(...R[i+1]));bx(E,'concrete',l/2,0,ZU,l+.3,.7,ZR-ZU)}
 flatP('hconc',t.poly([[UL,0],[0,0],[0,VJ],PK,[UL,VL]]),[],ZU,false);flatP('concrete',t.poly([[NU,0],[0,0],[0,NV],[NU,NV]]),[],ZR+.02);
 /* wall under the raised wing */
 tb('hconc',.12,VJ/2,0,.24,VJ,ZU);for(const v of[2.5,12,18])for(const z of[0,FL,ZD,3*FL])if(hall&&!(z===0&&v===18)){tb('dark',-.02,v,z+.05,.08,1.1,2.3);tb('metal',-.05,v+.4,z+1.05,.05,.05,.2)}
 /* what that wall shows in the other blocks (360 tour, 2025 video): window grid, then a screen of pale slats with the door in it, then bare concrete */
 if(!hall){tb('glassd',-.04,5.4,.35,.06,9.6,ZU-.7);for(let i=0;i<=8;i++)tb('concrete',-.12,.6+i*1.2,.02,.3,i%4?.13:.24,ZU-.02);for(let i=0;i<4;i++){const z=i*FL;tb('concrete',-.12,5.4,z,.3,9.7,i?.42:.36);tb('concrete',-.1,5.4,z+2.35,.2,9.7,.12);for(let j=0;j<8;j++)if((j*5+i*3)%4<2)tb(['htan','hcream','hmaroon'][(i+j)%3],-.075,1.2+j*1.2,z+.42,.02,.6,1.92)}
  tb('dark',-.03,14.2,.02,.05,7.4,ZU-.04);for(let i=0;i<=26;i++){const v=10.7+i*.27,o=Math.abs(v-16.8)<.7;tb('hslat',-.2,v,o?2.95:.02,.16,.07,o?ZU-2.95:ZU-.04)}for(const z of[2.95,FL*2-.1,FL*3-.1])tb('hslat',-.2,14.2,z,.2,7.3,.14);
  tb('hwood',-.04,16.8,.42,.06,1.3,2.3);tb('hsteel',-.12,16.8,2.72,.16,1.5,.1);for(const v of[16.1,17.5])tb('hsteel',-.12,v,.42,.16,.1,2.3);tb('light',-.08,16.8,2.6,.03,1,.05);tb('hsteel',-.1,16.8,.42,.05,.05,2.3);for(const v of[16.68,16.92])tb('metal',-.13,v,1.3,.04,.04,.55)}
 /* court cut into the raised wing */
 for(const[u,v,a,b]of[[NU-.1,NV/2+.3,.2,NV-.4],[0,NV/2+.3,.2,NV-.4],[NU/2,NV+.1,-NU,.2]])tb('hcourt',u,v,ZR,a,b,29.6-ZR);
 /* roof */
 flatP('concrete',t.poly(ROOF),[],29.6);tb('hmesh',3.2,17.8,29.6,5.6,5,3.5);tb('concrete',3.2,17.8,33.1,5.8,5.2,.15);tb('hmesh',-16,9,29.6,3.6,6,2.9);tb('glassd',19.2,10.8,29.6,7.4,5.2,.7);
 for(let i=0;i<9;i++)tb('metal',8+i*2.3,2+(i%2)*1.1,29.6,1,.45,.85);for(let i=0;i<5;i++)tb('white',-18.5+i*1.6,20+i*.7,29.6,1.2,1.2,1.3);
 /* piers and the open stair between the first two */
 for(const v of[3,9.6,15.4,21.6,28.2]){tb('hconc',-14.15,v,0,5.7,.8,ZU);ts(-14.15,v,5.7,.8,0,ZU)}
 {const a=t.at(-12.1,3.45),b=t.at(-12.1,9.15);dog(seg(a,b)[0],[0,FL,2*FL,3*FL,4*FL],3.15,1.5,{fill:true})}
 /* what you bump into */
 solid(t.poly(ALL),[],0,TOP,name,{ghost:true,l:9,e:k==='E'?1:0,note:'9 floors'+(k==='E'?' (position from satellite)':'')});
 solid(t.poly([[UL,0],[NU,0],[NU,NV],[0,NV],[0,VJ],PK,[UL,VL]]),[],ZU,TOP,'');solid(t.poly([[NU,0],[0,0],[0,NV],[NU,NV]]),[],ZU,ZR+.02,'');ts((NU)/2,.1,-NU,.3,ZR,TOP);solid(wing,[],ZR,TOP,'');
 /* porch */
 const cutV=VR+(UR-endU)*(VJ-VR)/UR;flatP('hdeck',t.poly([[endU,6.2],[UR,6.2],[UR,17.4],[endU,17.4]]),[],ZD+.005);flatP('concrete',t.poly([[endU,6.2],[UR,6.2],[UR,17.4],[endU,17.4]]),[],ZR-.02,false);tb('concrete',(endU+UR)/2,6.1,ZD,UR-endU,.2,FL*2);tb('concrete',(endU+UR)/2,17.5,ZD,UR-endU,.2,FL*2);
 for(const v of[6.3,17.3])tb('concrete',UR-.1,v,ZD,.6,.3,FL*2);tb('concrete',UR-.1,11.8,ZR-.35,.6,11.2,.35);tb('concrete',UR-.4,13.6,ZD,.6,.6,FL*2);ts(UR-.4,13.6,.6,.6,ZD,ZR);
 ts((endU+UR)/2,3.1,UR-endU,6.2,ZD,ZR);solid(t.poly([[endU,17.4],[UR,17.4],[UR,VR],[endU,cutV]]),[],ZD,ZR,'');
 if(!hall){solid(wing,[],0,ZD,'');solid(t.poly([[0,0],[endU,0],[endU,cutV],[0,VJ]]),[],ZD,ZR,'');tb('glassd',endU-.05,11.8,ZD,.1,11.2,FL*2);for(let v=6.3;v<17.5;v+=1.38)tb('dark',endU+.03,v,ZD,.1,.07,FL*2);for(const z of[ZD+.02,ZD+2.4,ZD+FL-.2,ZD+FL+2.4])tb('dark',endU+.03,11.8,z,.1,11.2,z===ZD+FL-.2?.4:.07)}
 for(const v of[8.5,12.5])tb('light',(endU+UR)/2,v,ZR-.12,1.6,.12,.08)}

/* ---------- red flat-bar railings ---------- */
const bars=[];
function hrail(p,q,z0,z1=z0){const[E,l]=seg(p,q);if(l<.15)return;const n=Math.max(1,Math.round(l/.14));for(let i=0;i<=n;i++){const a=E.at(i*l/n,0);bars.push([a[0],z0+(z1-z0)*i/n+.53,a[1],E.A])}
 for(const[h,w,d]of[[1.08,.12,.05],[.04,.08,.05]]){const g=new THREE.BoxGeometry(Math.hypot(l,z1-z0),d,w);g.rotateZ(Math.atan2(z1-z0,l));g.rotateY(E.A);const c=E.at(l/2,0);g.translate(c[0],(z0+z1)/2+h,-c[1]);put('hfin',g)}
 const y=(x,yy)=>z0+(z1-z0)*clamp(E.inv(x,yy)[0]/l,0,1);solid(poly(E,[[0,-.06],[l,-.06],[l,.06],[0,.06]]),[],z0-.5,z0+1.1,'',z0===z1?{}:{yf:(x,yy)=>y(x,yy)+1.1,bf:(x,yy)=>y(x,yy)-.5})}

/* ---------- raised garden deck and skywalks ---------- */
const outer=W(DECK),holes=HOLES.map(W);LC.hmDeck=outer;flatP('hdeck',outer,holes,ZD);flatP('hconc',outer,holes,ZD-.4,false);solid(outer,holes,ZD-.45,ZD,'');
const GAPS=[[...I(1020.5,52.6),1.72],[...I(441.5,525),1.15]];
const wallAt=(x,y)=>Object.values(solidsOf).some(P=>inP(x,y,P));
[[outer,1],...holes.map(h=>[h,-1])].forEach(([P,sd])=>{P.forEach((p,i)=>{const q=P[(i+1)%P.length],[E,l]=seg(p,q);bx(E,'hconc',l/2,sd*.2,ZD-.95,l,.4,.93);bx(E,'hfin',l/2,-sd*.02,ZD-.3,l,.06,.29);
  let a=null;const n=Math.ceil(l/.2);for(let j=0;j<=n;j++){const x=j*l/n,c=E.at(x,-sd*.45),d=E.at(x,0),ok=j<n&&!wallAt(...c)&&!GAPS.some(g=>Math.hypot(d[0]-g[0],d[1]-g[1])<g[2]);if(ok&&a===null)a=x;if(!ok&&a!==null){hrail(E.at(a,sd*.1),E.at(x,sd*.1),ZD);a=null}}})});
/* round columns */
const taken=[];const colm=(x,y,h=ZD-.4,r=.38)=>{const c=I(x,y);if(Object.values(solidsOf).some(P=>[[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]].some(([a,b])=>inP(c[0]+a,c[1]+b,P)))||taken.some(p=>Math.hypot(p[0]-c[0],p[1]-c[1])<2.4)||Math.hypot(c[0]-POOL[0],c[1]-POOL[1])<PR-.2)return;taken.push(c);const g=new THREE.CylinderGeometry(r,r,h,18);g.translate(c[0],h/2,-c[1]);put(x>1008&&x<1128&&y>68&&y<186?'concrete':'hconc',g);solid([...Array(8)].map((_,i)=>[c[0]+Math.cos(i*.7854)*r,c[1]+Math.sin(i*.7854)*r]),[],0,h,'')};
const line=(x0,y0,x1,y1,s=43)=>{const n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/s));for(let i=0;i<=n;i++)colm(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n)};
line(425,329.7,937,329.7);line(715,614,938,697);line(165,610.6,700,610.6);line(453,480,466,590,55);line(590,160,812,72);line(541,62,541,205);line(556,235,575,312);line(560,56.2,791,56.2,46);line(463,640,463,790);line(500,806,630,806);line(755,349,936,503);line(872,667,938,690);
for(const x of[960,1003,1046,1089,1132])for(const y of[...(x<1010?[]:[62]),105,148,191,234,277,316])colm(x,y);for(const x of[960,1003,1046,1089,1132])for(const y of[645,688,731,810])colm(x,y);line(1088,330,1139,470);line(1139.6,520,1139.6,620);

/* ---------- open red beams over the court ---------- */
function pergola(P,ax,step=1.05){const Q=P.map(p=>I(...p)),B=frame(...I(0,0),AX+(ax==='y'?-Math.PI/2:0)),L=Q.map(p=>B.inv(...p)),vs=L.map(p=>p[1]);for(let v=Math.min(...vs)+.5;v<Math.max(...vs);v+=step){const x=[];L.forEach((a,i)=>{const b=L[(i+1)%L.length];if((a[1]>v)!==(b[1]>v))x.push(a[0]+(b[0]-a[0])*(v-a[1])/(b[1]-a[1]))});x.sort((a,b)=>a-b);for(let i=0;i+1<x.length;i+=2)bx(B,'hfin',(x[i]+x[i+1])/2,v,ZD-.42,x[i+1]-x[i],.13,.32)}
 Q.forEach((p,i)=>{const[E,l]=seg(p,Q[(i+1)%Q.length]);bx(E,'hfin',l/2,0,ZD-.62,l,.2,.56)})}
pergola([[743.5,338],[943,338],[943,511]],'x');pergola([[864,661],[943,634],[943,689]],'x');pergola([[471,619],[520,619],[520,796],[471,796]],'x');pergola([[973,754],[1134,754],[1134,805],[973,805]],'y');

/* ---------- stairs from the road up to the deck ---------- */
{const E=frame(...I(1140,41.6),AX+Math.PI),L=18.6,w=3.3;flight(E,L,w,0,ZD,'hbox',true);const X=L+2.05;bs(E,'hdeck',X,0,ZD-.4,4.1,w,.4);so(E,X,0,4.1,w,0,ZD);
 for(const v of[-w/2-.06,w/2+.06]){q3('hmesh',P3(E.at(0,v),0),P3(E.at(L,v),0),P3(E.at(L,v),ZD),P3(E.at(0,v),.05));q3('hmesh',P3(E.at(L,v),0),P3(E.at(L+4.1,v),0),P3(E.at(L+4.1,v),ZD),P3(E.at(L,v),ZD));for(let x=1;x<L+4.1;x+=.95)bx(E,'hfin',x,v*1.06,0,.1,.3,Math.min(ZD,x/L*ZD))}
 for(const v of[-w/2,w/2])hrail(E.at(0,v),E.at(L,v),0,ZD);/* the deck lies on the stair's left */hrail(E.at(L,-w/2),E.at(L+4.1,-w/2),ZD);hrail(E.at(L+4.1,-w/2),E.at(L+4.1,w/2),ZD);
 LC.hmStair={foot:E.at(-1.5,0),top:E.at(L+2,0)}}
/* spiral stair from the garden to the skywalk */
{const r0=2.35,r1=4.5,cx=SPI[0],cy=SPI[1],A0=AX,flatA=.5,span=4.95,pt=(a,r)=>[cx+Math.cos(A0-a)*r,cy+Math.sin(A0-a)*r],ang=(x,y)=>{let a=(A0-Math.atan2(y-cy,x-cx))%6.28319;if(a<0)a+=6.28319;return a>5.8?a-6.28319:a},zz=(x,y)=>ZD*(1-clamp((ang(x,y)-flatA)/span,0,1));
 const N=40;for(let i=-1;i<N;i++){const a=i<0?-.25:flatA+span*i/N,b=i<0?flatA:flatA+span*(i+1)/N,z=i<0?ZD:ZD*(1-(i+1)/N)+ZD/N,n=i<0?6:1,lo=Math.max(0,z-(i<0?.35:.38));for(let j=0;j<n;j++){const x=a+(b-a)*j/n,y=a+(b-a)*(j+1)/n,p=[pt(x,r0),pt(y,r0),pt(y,r1),pt(x,r1)];q3('hbox',...p.map(q=>P3(q,z)));q3('concrete',...p.slice().reverse().map(q=>P3(q,lo)));for(const[u,v]of[[0,1],[2,3],[1,2],[3,0]])q3('hbox',P3(p[u],lo),P3(p[v],lo),P3(p[v],z),P3(p[u],z))}}
 const K=18;for(let i=-1;i<K;i++){const a=i<0?-.25:flatA+span*i/K,b=i<0?flatA:flatA+span*(i+1)/K,P=ccw([pt(a,r0),pt((a+b)/2,r0),pt(b,r0),pt(b,r1),pt((a+b)/2,r1*1.004),pt(a,r1)]);solid(P,[],0,ZD,'',{yf:zz,bf:(x,y)=>Math.max(-.1,zz(x,y)-.4)});
  const sub=i<0?3:2;for(let j=0;j<sub;j++){const x=a+(b-a)*j/sub,y=a+(b-a)*(j+1)/sub,h=q=>i<0?ZD:ZD*(1-(q-flatA)/span);hrail(pt(x,r0+.08),pt(y,r0+.08),h(x),h(y));if(i>=0)hrail(pt(x,r1-.08),pt(y,r1-.08),h(x),h(y))}}
 hrail(pt(-.25,r0),pt(-.25,r1),ZD);const g=new THREE.CylinderGeometry(.3,.3,.01,8);g.translate(cx,-.02,-cy);put('concrete',g);for(const a of[1.6,3.2,4.4]){const p=pt(a,(r0+r1)/2),h=ZD*(1-(a-flatA)/span)-.35,c=new THREE.CylinderGeometry(.2,.2,h,12);c.translate(p[0],h/2,-p[1]);put('concrete',c)}
 LC.hmSpiral={pt,flatA,span,r:(r0+r1)/2}}

/* ---------- ribbed screens round the foot of the deck ---------- */
const foot=(x0,y0,x1,y1)=>{let p=I(x0,y0),q=I(x1,y1);const[E,l]=facade(p,q,0,ZD-.35,[],{dark:1,step:1.05});so(E,l/2,.1,l,.3,0,ZD-.35)};
foot(1143.5,404,1143.5,200);foot(1143.5,560,1143.5,430);foot(1143.5,785,1143.5,592);foot(912,52.6,873.6,52.6);foot(831,52.6,650,52.6);facade(I(873.6,52.6),I(831,52.6),5.3,ZD-.35,[],{dark:1,step:1.75});foot(950,815.7,1040,815.7);foot(1064,815.7,1143.5,815.7);foot(457,815.7,520,815.7);foot(546,815.7,640,815.7);

/* ---------- court: paving, pool, seats ---------- */
{const paveM=new THREE.MeshStandardMaterial({map:M.hpave[0].map,roughness:.9});const Y=[[441.5,52.6],[1143.5,52.6],[1143.5,815.7],[155,815.7],[155,603.8],[441.5,603.8],[441.5,560],[470,500],[441.5,440]];flat(triPoly(W(Y),[]),paveM,-80.6,4);/* block-paved way in, the lane down the east side, and the paved strip with striped kerbs between the two lanes of the road */
 const blk=(col,p,ord,k)=>flat(triPoly(W(p),[]),new THREE.MeshStandardMaterial({map:M.hpave[0].map,color:col,roughness:.95}),ord,k);
 blk(0xd8d2c6,[[831,-3],[871,-3],[871,29],[892,29],[892,52.6],[831,52.6]],-80.5,1.5);blk(0xcfc8ba,[[1146,-3],[1170,-3],[1170,822],[1143.5,822],[1143.5,27],[1146,27]],-80.5,2.6);blk(0xcfc8ba,[[1118,27],[1146,27],[1146,52.6],[1118,52.6]],-80.4,2.6);
 Object.assign(M,KERB.mats(ctx));for(const[a,b]of[[540,722],[758,1190]]){blk(0xb9b2a6,[[a,-67],[b,-67],[b,-33],[a,-33]],-80.3,1.1);for(const y of[-42,-61])blk(0xc9806c,[[a,y-3],[b,y-3],[b,y+3],[a,y+3]],-80.2,1.1);for(const y of[-33,-67]){const[E,l]=seg(I(a,y),I(b,y)),n=Math.round(l/1.1);for(let i=0;i<n;i++)put(i&1?'kbk':'kwh',KERB.geo(THREE,E,i*l/n,(i+1)*l/n,-.11,.11,0,.11,{uv:2}))}}
 const cir=(r,n=72)=>[...Array(n)].map((_,i)=>[POOL[0]+Math.cos(i/n*6.28318)*r,POOL[1]+Math.sin(i/n*6.28318)*r]);flatP('concrete',cir(PR),[cir(PR-.62)],.48);flatP('hwater',cir(PR-.6),[],.36);for(const[r,s]of[[PR,1],[PR-.62,-1]]){const P=cir(r);P.forEach((p,i)=>{const q=P[(i+1)%P.length],a=s>0?p:q,b=s>0?q:p;q3('granite',P3(a,0),P3(b,0),P3(b,.48),P3(a,.48))})}solid(cir(PR,32),[],0,.72,'');
 for(let i=0;i<7;i++){const a=i/6*6.283,r=i<6?1.5:0,h=i<6?.9:1.9,g=new THREE.CylinderGeometry(.02,.09,h,8,1,true);g.translate(POOL[0]+Math.cos(a)*r,.36+h/2,-(POOL[1]+Math.sin(a)*r));put('jet',g)}
 /* long low concrete seats and planted beds */
 const seat=(x,y,l,a=0,d=1.1)=>{const E=frame(...I(x,y),AX+a);bs(E,'concrete',0,0,0,l,d,.46)};for(const[x,y,l,a]of[[650,300,7,0],[730,276,6,0],[800,284,6,0],[880,276,6,0],[600,265,5,0],[575,540,7,0],[640,576,7,0],[540,500,5,0],[610,520,5,0],[830,560,5.5,0],[855,590,5.5,0],[800,600,5,0],[905,470,4.5,1.57],[590,680,7,0],[570,712,6,0],[610,750,6,0],[590,85,5,0]])seat(x,y,l,a);
 const bed=(x0,x1,y)=>{const E=frame(...I((x0+x1)/2,y),AX),l=(x1-x0)*S;bx(E,'concrete',0,0,0,l,1.9,.3);bx(E,'hsoil',0,0,.3,l-.3,1.6,.04);so(E,0,0,l,1.9,0,1.2)};for(const[a,b,y]of[[600,700,285],[840,910,300],[505,600,520],[570,680,562],[560,625,662],[545,625,735]])bed(a,b,y)}
/* planters and benches on the deck */
{const box=(x,y,l,d,h,soil)=>{const E=frame(...I(x,y),AX);bs(E,'hbox',0,0,ZD,l,d,h);if(soil)bx(E,'hsoil',0,0,ZD+h,l-.24,d-.24,.03)};for(const y of[92,240])for(let i=0;i<4;i++)box(1016+i*34,y,5,1.7,.5,1);for(const x of[1038,1096])box(x,158,3.2,6,.4,1);for(const x of[1012,1067,1122])for(const y of[126,150,174,198])box(x,y,2.4,.6,.45);for(let i=0;i<5;i++)box(986+i*33,732,4.6,1.7,.5,1);for(const y of[655,690])box(1050,y,26.4,1.3,.42,1);for(const x of[1000,1050,1100])box(x,711,2.6,.6,.45)}

/* ---------- pavilions at court level ---------- */
/* walls: 'c' concrete, 'g' glass; doors as [side, centre, half width]. Sides 0 south, 1 east, 2 north, 3 west */
function pavilion(x0,y0,x1,y1,h,walls,doors,floor,roof=true){const F=frame(...I(x0,y1),AX),w=(x1-x0)*S,d=(y1-y0)*S,cs=[[0,0],[w,0],[w,d],[0,d]];flatP(floor,poly(F,cs),[],.03);
 cs.forEach((c,i)=>{const q=cs[(i+1)%4],[E,l]=seg(F.at(...c),F.at(...q)),D=doors.filter(e=>e[0]===i).map(e=>[e[1],e[2],0,2.6]);for(const[a,b,z0,z1]of LC.pieces(l,0,h,D)){if(walls[i]==='c')bx(E,'concrete',(a+b)/2,.12,z0,b-a,.24,z1-z0);else bx(E,'glass',(a+b)/2,.1,z0,b-a,.04,z1-z0);so(E,(a+b)/2,.12,b-a,.24,z0,z1)}
  if(walls[i]!=='c'){const n=Math.round(l/1.5);for(let j=0;j<=n;j++){const x=j*l/n;if(!D.some(e=>Math.abs(x-e[0])<e[1]-.05))bx(E,'white',x,.1,0,.07,.12,h)}for(const z of[.02,2.6,h-.12])for(const[a,b]of z<1?LC.pieces(l,0,1,D).map(p=>[p[0],p[1]]):[[0,l]])bx(E,'white',(a+b)/2,.1,z,b-a,.12,.08)}for(const e of D){for(const s of[-1,1]){bx(E,'white',e[0]+s*e[1],.1,0,.09,.16,2.65);bx(E.sub(e[0]+s*e[1],.1,s>0?Math.PI/2+.1:Math.PI/2-.1),'glass',.45,0,.05,.86,.04,2.45)}}});
 if(roof){bx(F,'concrete',w/2,d/2,h,w+.7,d+.7,.45);so(F,w/2,d/2,w+.7,d+.7,h,h+.45)}else bx(F,'white',w/2,d/2,h-.05,w-.3,d-.3,.06);
 return{F,w,d,P:poly(F,cs)}}
const rec=pavilion(719,511.5,782,573,3.9,'cggc',[[2,5.4,1]],'tile'),com=pavilion(880,560,942,637,3.9,'gggg',[[3,6.6,1]],'tile'),gym=pavilion(1008,68,1128,186,5.2,'cgcg',[[3,9.8,1.1]],'hblue',false);
{/* reception: slatted counter, dark top, shelves and three arched maroon panels behind it */
 const{F,w,d}=rec;bs(F,'slat',5.2,3.1,0,7,.7,1.02);bx(F,'granite',5.2,3.15,1.02,7.2,.9,.06);for(const u of[4.2,6.4])window.PH.in(F,'H33',u,2.95,1.08);
 for(let i=0;i<3;i++){const u=2.9+i*2.3;bx(F,'hmaroon',u,.3,.5,1.5,.08,1.75);const g=new THREE.CircleGeometry(.75,28,0,Math.PI);g.rotateY(F.A+Math.PI);const c=F.at(u,.341);g.translate(c[0],2.25,-c[1]);put('hmaroon',g)}for(const z of[.5,1.1,1.7])bx(F,'pale',9.6,.45,z,1.4,.4,.05);bx(F,'books',9.6,.45,.55,1.2,.3,.3);bx(F,'white',w/2,d/2,3.84,w-.4,d-.4,.05);for(const u of[2.5,5.2,7.9])for(const v of[2,5,8])bx(F,'light',u,v,3.8,.22,.22,.04);
 sign(F,'RECEPTION',5.2,2.72,.55,2.2,.3,Math.PI,'#b87840','#fff');sign(F,'Reception',5.4,d+.03,3.05,2.4,.4,Math.PI,'#7c2519')}
const sofa=(F,u,v,z,a,m='htan',l=2.3)=>{const E=F.sub(u,v,a);window.PH.in(E,'H18',0,0,z,0,{sx:l/2.3,col:M[m][0].color});so(E,0,0,l,.9,z,z+.9)};
{const{F,w,d}=com;for(const[u,v]of[[2.4,3],[5.2,3],[8,3],[2.4,10],[5.2,10],[8,10]]){window.PH.in(F,'H16',u,v,0,0,{sx:1.2/1.8});so(F,u,v,1.2,.8,0,.8);for(const e of[-1,1])window.PH.in(F,'H15',u,v+e*.75,0,e>0?0:Math.PI,{col:M.hamber[0].color})}for(const u of[3,7])for(const v of[3,6.5,10])bx(F,'light',u,v,3.78,1.2,.12,.05)}
{/* gym: blue floor, white frames, treadmills, mirror wall, yellow line lights */
 const{F,w,d}=gym;bx(F,'hmirror',w/2,d-.28,.4,w-2,.03,2.4);for(let i=0;i<6;i++){const u=2.6+i*3;/* treadmills facing the east glass */const E=F.sub(w-2.6,2.4+i*2.6,0);window.PH.in(E,'H46',0,0,.03,-Math.PI/2);so(E,0,0,1.9,.85,0,1.2)}
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){const E=F.sub(4+i*3.6,4+j*12.4,0);window.PH.in(E,'H47',0,0,.03,-Math.PI/2);so(E,0,0,1.4,1.8,0,2)}
 for(let i=0;i<8;i++)bx(F,'dark',2+i*2,d-1,.03,1.6,.5,.75);so(F,w/2,d-1,17,.6,0,.8);for(let u=2;u<w-1;u+=3.2)bx(F,'hlamp',u,d/2,4.95,.1,d-3,.06);sign(F.sub(0,9.8,-Math.PI/2),'Gymnasium',0,-.03,3,2.6,.42,0,'#7c2519')}

/* ---------- D Block: the double-height social hall, four walkable levels ---------- */
const F=frame(T.D.o[0],T.D.o[1],T.D.A),vf=u=>23.03-.3816*u,H0=5.5,H1=endU,HALL=[[H0,6],[H1,6],[H1,vf(H1)],[H0,vf(H0)]],TRAP=[[15.7,7.8],[23.2,7.8],[23.2,12.3],[15.7,14.9]],LNG=[[7.4,8],[14.4,8],[14.4,15.2],[7.4,15.2]],LV=[0,FL,2*FL,3*FL];LC.hmHall=poly(F,HALL.concat([]).map(p=>p));LC.hmF=F;
{const vs=u=>VJ-u*(VJ-VR)/UR,block=(P,z0=0,z1=ZR)=>solid(poly(F,P),[],z0,z1,'');
 block([[.2,.2],[H1,.2],[H1,6],[.2,6]]);block([[.2,6],[H0,6],[H0,15.4],[.2,15.4]]);block([[.2,19.05],[H0,19.05],[H0,vs(H0)],[.2,VJ]]);block([[H0,vf(H0)],[H1,vf(H1)],[H1,vs(H1)],[H0,vs(H0)]]);block([[0,15.4],[.25,15.4],[.25,19.05],[0,19.05]]);
 /* ground porch */
 block([[H1,.2],[UR-.1,.2],[UR-.1,8.1],[H1,8.1]],0,ZD);block([[H1,12.9],[UR-.1,12.9],[UR-.1,VR],[H1,vs(H1)]],0,ZD);block([[H1,8.1],[UR,8.1],[UR,12.9],[H1,12.9]],3.1,ZD);for(const v of[8,13])bx(F,'concrete',(H1+UR)/2,v,0,UR-H1,.2,3.1);flatP('concrete',poly(F,[[H1,8],[UR,8],[UR,13],[H1,13]]),[],3.1,false);
 /* floors */
 flatP('tile',poly(F,[[H0,6],[UR,6],[UR,13],[H1,13.3],[H0,vf(H0)]]),[],.03);
 LV.forEach((z,i)=>{if(!i)return;const hs=i===3?[TRAP,LNG]:[TRAP],P=poly(F,HALL),h=hs.map(q=>poly(F,q));flatP('tile',P,h,z);flatP('concrete',P,h,z-.32,false);solid(P,h,z-.32,z,'');for(const q of hs)q.forEach((a,j)=>{const b=q[(j+1)%4];rail(F,a,b,z);const[E,l]=seg(F.at(...a),F.at(...b));bx(E,'concrete',l/2,-.08,z-.5,l+.2,.16,.52)})});
 so(F,(H1+UR)/2,11.8,UR-H1,11.4,ZD-.4,ZD);
 flatP('concrete',poly(F,[[0,6],[H1,6],[H1,20],[0,29]]),[],ZR-.05,false);for(let u=6.6;u<H1;u+=1.7)bx(F,'concrete',u,(6+vf(u))/2,ZR-.55,.26,vf(u)-6,.5);
 /* stair */
 const E=frame(...F.at(H0,17.22),F.A+Math.PI);dog(E,LV,2.7,1.72,{fill:true,top:true});for(const v of[15.45,19])bx(F,'plaster',H0/2,v,0,H0,.08,ZR);bx(F,'plaster',.28,17.2,0,.08,3.6,ZR);so(F,H0/2,15.4,H0,.12,0,ZR);so(F,H0/2,19.06,H0,.12,0,ZR);
 /* walls with their coloured doors */
 const run=(a,b,z,k)=>{const[E,l]=seg(F.at(...a),F.at(...b)),h=z>9?FL:FL-.32;bx(E,'plaster',l/2,.06,z,l,.12,h);bx(E,'dark',l/2,-.01,z,l,.02,.1);const pat=[['hnavy',.95,1],['hamber',.8,0],['hgrey',.95,1],['slat',2.2,2]];let x=.7,i=k;while(x<l-1){const[m,w,t]=pat[i%4];if(x+w>l-.3)break;if(t===2)bx(E,'batten',x+w/2,-.02,z+.1,w,.05,h-.15);else{const mm=m==='hnavy'&&(i%12)===8?'hlime':m;bx(E,'dark',x+w/2,-.005,z,w+.12,.03,t?2.78:2.16);bx(E,mm,x+w/2,-.03,z+.02,w,.05,2.1);if(t)bx(E,'glassd',x+w/2,-.03,z+2.18,w,.03,.55);bx(E,'metal',x+w-.12,-.08,z+1,.12,.06,.03)}x+=w+(t===2?.6:.5);i++;if(i%3===0)bx(E,'light',x-.25,-.07,z+2.3,.1,.1,.16)}};
 LV.forEach((z,i)=>{run([H1,6],[H0,6],z,i);run([H0,6],[H0,15.4],z,i+1);run([H0,19.05],[H0,vf(H0)],z,0);run([H0,vf(H0)],[H1,vf(H1)],z,i+2)});
 /* end wall: glazing towards the porch */
 {const l=vf(H1)-6;for(const[i,z]of LV.entries()){const E=frame(...F.at(H1,6),F.A+Math.PI/2),D=i===0||i===2?[[4.4,1,0,2.5]]:[],h=FL-.3;if(i===1){bs(E,'plaster',l/2,0,z,l,.16,h);continue}for(const[a,b,c,d]of LC.pieces(l,0,h,D)){bx(E,'glass',(a+b)/2,0,z+c,b-a,.03,d-c);so(E,(a+b)/2,0,b-a,.16,z+c,z+d)}for(let x=0;x<=l+.01;x+=l/6)if(!D.some(e=>Math.abs(x-e[0])<.95))bx(E,'dark',x,0,z,.07,.12,h);for(const e of[2.5,h-.08])bx(E,'dark',l/2,0,z+e,l,.12,.08);for(const e of D)for(const s of[-1,1])bx(E,'dark',e[0]+s*1,0,z,.08,.14,2.5)}
  /* porch glazing beyond the hall is wall */bs(F,'concrete',H1+.05,(vf(H1)+17.4)/2,ZD,.2,17.4-vf(H1),FL*2)}
 /* furniture: angled high-backed sofas, tables, a games table, hanging lamps */
 sofa(F,8.6,10,ZD,Math.PI*.9);sofa(F,10.8,9.6,ZD,Math.PI);sofa(F,12.9,10.3,ZD,-Math.PI*.88);sofa(F,9,16,ZD,.25,'hcream');sofa(F,11.4,15.6,ZD,-.1);window.PH.in(F,'H28',10.8,12.6,ZD,0,{sx:1.1/.9,sz:1.1/.56});so(F,10.8,12.6,1.1,1.1,ZD,ZD+.45);
 for(const z of[0,FL]){sofa(F,9,9.6,z,Math.PI);sofa(F,11.5,9.8,z,Math.PI*.94,'hcream')}so(F,10.6,14.4,2.74,1.52,FL+.72,FL+.77);window.PH.in(F,'H50',10.6,14.4,FL,Math.PI/2);sofa(F,20,vf(20)-.8,3*FL,-.36);
 for(const[u,v]of[[9,10],[12.6,10],[9,13.4],[12.6,13.4],[17.5,9.5],[21,9.5],[17.5,12.6]]){bx(F,'dark',u,v,ZR-1.6,.02,.02,1.1);const c=F.at(u,v),g=new THREE.CylinderGeometry(.09,.09,.38,14);g.translate(c[0],ZR-1.75,-c[1]);put('light',g)}for(const z of LV)for(const[u,v]of[[24.4,8],[24.4,11.6],[15,7],[6.4,11],[15,16.4]])bx(F,'light',u,v,z+FL-.36,.18,.18,.04);
 LC.lights.push({hm:1,h:2.5,p:[[9,9],[13,12],[24.3,10],[19,7],[8,17],[18,15.4]].map(p=>F.at(...p))})}
LC.lights.push({hr:1,h:2.6,p:[[2,6],[5,7],[8,5],[3,2],[7,2],[5,9]].map(p=>rec.F.at(...p))},{hg:1,h:3.4,p:[[4,5],[10,5],[16,5],[4,15],[10,15],[16,15]].map(p=>gym.F.at(...p))});

/* ---------- roadside fence, the entrance and its guard cabin ----------
   Read off the official 360 tour's opening view: the camera was placed from three corners of A Block (it lands at plan 864,-40,
   square to the fence) and every angle turned into metres from there. Brought up to date with a walk-through video of 2025:
   stone name board beside the vehicle gate, cabin, hedge, plaque, Block A door and ramp. No gate at the west end in either. */
{const fb=[],BH=1.38,barAt=(E,u,v,z,h=BH)=>{const c=E.at(u,v);fb.push([c[0],z+h/2,c[1],E.A,h])};
 const fence=(a,b)=>{const[E,l]=seg(I(...a),I(...b));bx(E,'hbox',l/2,0,0,l,.24,.66);bx(E,'hfin',l/2,0,2.03,l,.1,.05);const n=Math.max(1,Math.round(l/.17));for(let i=0;i<=n;i++)barAt(E,i*l/n,0,.66);so(E,l/2,0,l,.26,0,2.08)};
 const leaf=(E,l)=>{for(const z of[.07,2.0])bx(E,'hfin',l/2,0,z,l,.07,.07);const n=Math.round(l/.16);for(let i=0;i<=n;i++)barAt(E,i*l/n,0,.1,1.93);so(E,l/2,0,l,.12,0,2.08)};
 const post=(x,y)=>{const E=frame(...I(x,y),AX);bs(E,'hfin',0,0,0,.14,.14,2.1)};
 fence([505,3],[831.5,3]);fence([849,3],[861,3]);fence([870,3],[1146,3]);fence([1146,3],[1146,27]);fence([1170,3],[1170,820]);for(const x of[831.5,849,861,870,1146,1170])post(x,3);
 /* vehicle gate shut, walk-in gate folded back on its west post, corner gate folded back along the east fence */
 {const[E,l]=seg(I(832.2,3),I(848.4,3));leaf(E,l);const q=I(861,3.6);leaf(frame(q[0],q[1],AX-Math.PI/2-.16),1.35);const r=I(1168.6,4);leaf(frame(r[0],r[1],AX-Math.PI/2),3.9)}
 LC.hmFence=fb;
 /* cabin: pale steel frame, dark panels to the sill, glass above, flat roof reaching over the walk-in gate */
 const N=(x,y)=>frame(...I(x,y),AX+Math.PI),c=N(878.9,17),w=2.75,d=2.6;so(c,0,0,w,d,0,2.95);bx(c,'hgrey',0,0,.02,w-.06,d-.06,.98);bx(c,'glass',0,0,1,w-.1,d-.1,1.72);for(const u of[-w/2,0,w/2])for(const v of[-d/2,d/2])bx(c,'hsteel',u,v,0,u?.16:.06,.16,2.75);for(const v of[-d/2,d/2])for(const z of[.98,2.62])bx(c,'hsteel',0,v,z,w,.12,.1);for(const u of[-w/2,w/2]){for(const z of[.98,2.62])bx(c,'hsteel',u,0,z,.12,d,.1);bx(c,'hsteel',u,0,1,.08,.08,1.7)}
 bx(c,'hsteel',0,0,2.72,w+.24,d+.24,.24);bx(c,'dark',0,0,2.96,w+.1,d+.1,.05);bx(c,'hsteel',w/2+.6,-.35,2.6,.98,1.7,.24);bx(c,'dark',w/2+.6,-.35,2.58,.7,1.35,.03);bx(c,'granite',w/2+.2,0,1.02,.34,1.9,.05);bx(c,'hcream',-.3,.4,.5,1.5,.6,.55);for(const[u,z]of[[-.75,1.55],[-.35,1.6],[.1,1.5]])bx(c.sub(w/2+.05,u*1,Math.PI/2),'white',0,0,z,.24,.01,.33);
 /* dark stone name board on its granite foot */
 const n=N(824,-1.2);bs(n,'hgran',0,0,0,2.35,.5,.76);bs(n,'hslate',0,.02,.76,2.1,.14,1.12);bx(n,'gold',0,-.045,.74,2.13,.012,1.155);
 const bg='#4b4e50';sign(n,' ',0,-.055,1.32,2.1,1.12,0,bg);sign(n,'ਅਨੰਤਮ ਹਾਲ',.02,-.06,1.6,1.35,.34,0,bg,'#f4f1ea');sign(n,'Anantam Hall',0,-.06,1.23,1.85,.36,0,bg,'#f8f6f0');sign(n,'अनन्तम',-.68,-.06,.94,.46,.16,0,bg,'#f4f1ea');sign(n,'The Infinite Cosmic Realm',.32,-.06,.93,1.3,.14,0,bg,'#e8a05c');
 /* clipped hedge between the walk-in path and the vehicle way, founders' stone, guards' desk */
 {const[E,l]=seg(I(851,24),I(850,50));bx(E,'hhedge',l/2,0,0,l,1.05,.78);so(E,l/2,0,l,1.05,0,.8)}
 const s=N(882,43);bs(s,'hcon',0,0,0,.85,.3,1.35);bx(s,'dark',0,-.15,.62,.6,.02,.42);const t=N(866.5,66);bx(t,'timber',0,0,.7,1.1,.55,.05);for(const u of[-.48,.48])for(const v of[-.2,.2])bx(t,'timber',u,v,0,.06,.06,.7);so(t,0,0,1.1,.55,0,.75);for(const u of[-.3,.35]){bx(t,'dark',u,.62,.42,.42,.42,.05);bx(t,'dark',u,.82,.47,.42,.04,.45)}
 /* the way in: a tall opening through the ribbed screen, red cheeks, one concrete column */
 for(const x of[830.4,874.1]){const E=frame(...I(x,57.2),AX);bs(E,'hbox',0,0,0,.2,1.7,5.35)}{const E=frame(...I(852.2,57.2),AX);bx(E,'hconc',0,0,5.3,7.4,1.7,.3)}
 {const E=frame(...I(848,57.5),AX);bs(E,'hcon',0,0,0,.5,.5,5.4)}for(const x of[946,996]){const E=frame(...I(x,57.5),AX);bs(E,'hcon',0,0,0,1.35,.8,ZD-.4)}}

/* ---------- Block A door: sloping path up to it, grey bar rails, board and block sign ---------- */
{const E=frame(...I(817.6,251),AX+Math.PI/2),w=1.75,h=.42,a=15.2,b=18.4,e=25.2,v=-w/2-.12;
 bs(E,'hcon',(a+b)/2,v,0,b-a,w,h);const y=(x,yy)=>h*clamp((e-E.inv(x,yy)[0])/(e-b),0,1);solid(poly(E,[[b,v-w/2],[e,v-w/2],[e,v+w/2],[b,v+w/2]]),[],0,h,'',{yf:y});
 const R=[[b,v-w/2],[e,v-w/2],[e,v+w/2],[b,v+w/2]].map(p=>E.at(...p));q3('hcon',P3(R[0],h),P3(R[1],.012),P3(R[2],.012),P3(R[3],h));bx(E,'hcon',(a+e)/2,v-w/2-.09,0,e-a+.1,.16,h+.1);
 rail(E,[a,v-w/2-.09],[b,v-w/2-.09],h);rail(E,[b,v-w/2-.09],[e,v-w/2-.09],h,0);rail(E,[a,v-w/2],[a,-.2],h);
 sign(E,' ',(a+e)/2+1.2,-.02,.42,e-a-2.4,.8,0,'#6d1a20');sign(E,'BLOCK A',19.4,-.03,2.35,.75,.62,0,'#d2325a');sign(E,'NOTICE',21.6,-.03,2.75,1.5,.24,0,'#7b1f24');sign(E,' ',21.6,-.028,2.04,1.5,1.18,0,'#7b1f24');for(let i=0;i<8;i++)bx(E,'hcream',21.6-(i%3)*.05,-.035,2.5-i*.13,1.2-(i%3)*.1,.01,.035);
 /* low stone benches in the passage */for(const[x,yy]of[[876,112],[876,176]]){const B=frame(...I(x,yy),AX);bs(B,'hcon',0,0,0,3,.62,.42)}}

/* ---------- the extension beside it: bare slabs and columns, as the satellite view shows a site at work ---------- */
{const P=C.buildings.find(b=>/extension/.test(b.n)).o,O=ccw(P),[E,l]=seg(O[0],O[1]),q=O.map(p=>E.inv(...p)),d=Math.min(q[2][1],q[3][1]);for(const z of[3.4,6.9,10.4]){flatP('concrete',O,[],z);flatP('hconc',O,[],z-.3,false);O.forEach((p,i)=>{const b=O[(i+1)%4];q3('concrete',P3(p,z-.3),P3(b,z-.3),P3(b,z),P3(p,z))});solid(O,[],z-.3,z,'')}
 for(let i=0;i<5;i++)for(let j=0;j<5;j++){const u=1+(l-2)*i/4,v=1+(d-2)*j/4;bs(E,'hconc',u,v,0,.5,.5,11.6)}solid(O,[],0,10.4,C.buildings.find(b=>/extension/.test(b.n)).n,{ghost:true,l:3,e:1,note:'Unfinished, height estimated'})}
/* lamps under the deck and by the pavilions */
LC.hmLamps=[];for(const[x,y]of[[720,329.7],[860,329.7],[640,329.7],[600,611],[690,611],[790,650],[900,690],[453,520],[455,640],[590,180],[700,130],[750,500],[870,600],[1000,330],[1100,215],[980,110],[1000,700],[1100,760],[930,200]]){const c=I(x,y);LC.hmLamps.push([...c,0]);if(inP(...c,outer)&&!holes.some(h=>inP(...c,h)))bx(frame(...c,AX),'light',0,0,ZD-.47,.5,.5,.05)}
/* ---------- put it together ---------- */
{const o=new THREE.InstancedMesh(new THREE.BoxGeometry(.018,1.04,.06),M.hfin[0],bars.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),y=new THREE.Vector3(0,1,0),one=new THREE.Vector3(1,1,1);bars.forEach(([a,b,c,r],i)=>o.setMatrixAt(i,m.compose(new THREE.Vector3(a,b,-c),q.setFromAxisAngle(y,r),one)));o.castShadow=o.receiveShadow=true;o.computeBoundingSphere();G.add(o);LC.hmBars=bars.length;
 const f=new THREE.InstancedMesh(new THREE.BoxGeometry(.045,1,.1),M.hfin[0],LC.hmFence.length);LC.hmFence.forEach(([a,b,c,r,h],i)=>f.setMatrixAt(i,m.compose(new THREE.Vector3(a,b,-c),q.setFromAxisAngle(y,r),new THREE.Vector3(1,h,1))));f.castShadow=f.receiveShadow=true;f.computeBoundingSphere();G.add(f)}
flush(G);
const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(glow.p,3));gg.setAttribute('uv',new THREE.Float32BufferAttribute(glow.u,2));const gm=new THREE.MeshBasicMaterial({map:glowT,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:2}),gl=new THREE.Mesh(gg,gm);gl.name='hostel window light';gl.visible=false;G.add(gl);
const day=LC.day;LC.day=(d,n)=>{day(d,n);gl.visible=n>.02;gm.color.setScalar(.75*n)};

/* ---------- names, places ---------- */
const at=(P,x,y)=>inP(x,y,P),podium=W([[530,52.6],[1143.5,52.6],[1143.5,815.7],[155,815.7],[155,603.8],[400,603.8],[400,322.8],[530,322.8]]);
LC.hmIn=(x,y,z)=>z<12.5&&at(LC.hmHall,x,y)?'hall':z<5&&at(rec.P,x,y)?'rec':z<5&&at(gym.P,x,y)?'gym':null;
LC.hmWhere=(x,y,z)=>{const i=LC.hmIn(x,y,z);if(i==='hall')return['Hostel M: social hall',['Ground floor','First floor','Second floor (deck level)','Third floor'][clamp(Math.round(z/FL),0,3)]];if(i)return[i==='rec'?'Hostel M: reception':'Hostel M: gymnasium','Rebuilt from the 360° tour'];if(!at(podium,x,y))return null;if(z>ZD-.5&&z<ZD+1){const p=HP(x,y);return[p[0]>950&&(p[1]<322||p[1]>635)?'Hostel M: podium garden':'Hostel M: skywalk','6.5 m above the court']}return z<3?['Hostel M: fountain court','Anantam Hall']:null};
const HP=(x,y)=>{const f=frame(...I(0,0),AX),p=f.inv(x,y);return[p[0]/S,-p[1]/S]};
const pl=(n,a,b,z,o={})=>{const p=I(...a),q=I(...b);LC.places.push({n,x:p[0],y:p[1],z,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),tour:'hostelm',...o})},ph=(n,a,b,z)=>{const p=F.at(...a),q=F.at(...b);LC.places.push({n,x:p[0],y:p[1],z,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),tour:'hostelm',in:1})};
pl('Hostel M: skywalk',[938,329.7],[700,329.7],ZD);pl('Hostel M: skywalk past C Block',[936,697],[720,614],ZD);pl('Hostel M: fountain court',[868,505],[730,400],0);pl('Hostel M: podium garden',[1080,212],[900,180],ZD);pl('Hostel M: main gate',[866,-40],[856,60],0);pl('Hostel M: Block A door',[862,104],[818,152],0);pl('Hostel M: stairs to the skywalk',[1158,-8],[1080,62],0);
{const p=rec.F.at(5.4,8.2),q=rec.F.at(5.4,0);LC.places.push({n:'Hostel M: reception',x:p[0],y:p[1],z:0,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),in:1})}{const p=gym.F.at(1.4,9.8),q=gym.F.at(14,11);LC.places.push({n:'Hostel M: gymnasium',x:p[0],y:p[1],z:0,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),in:1})}
ph('Hostel M: social hall',[24.3,9.6],[9,12.5],ZD);
{const p=F.at(20,vf(20)-.9);LC.hmDoor={x:p[0],y:p[1],z:ZD,r:1.7}}
LC.hm={T,F,rec,gym,com,ZD,FL,LV,I};
};
})();
