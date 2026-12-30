/* Ananta Hall (Hostel N), the architects' "Student Residence Two": a courtyard block of ground + 6 floors.
   Modelled by hand. Outline from the mapped footprint (65 x 49 m); floor heights scaled from the published
   photographs (5.3 m to the first floor, then 3.2 m each); looks from those photographs, the official 360 tour
   and the satellite view. No plan is published, so room sizes and stair positions are estimates.
   F: origin at the south-west corner, u east along the long side, v north. The east end is the west end turned
   half round, as the photographs show, so both ends are built by one function. Metres. */
(()=>{
const O=[137.4,-29.1],A=Math.atan2(8.7,64.4),L=65,W=49.2,D=12.6,E0=10,Z1=5.3,FL=3.2,TOP=24.5,lev=i=>Z1+FL*(i-1);
const at=(u,v)=>[O[0]+u*Math.cos(A)-v*Math.sin(A),O[1]+u*Math.sin(A)+v*Math.cos(A)],P=q=>q.map(p=>at(...p));
/* planted circles in the court: u, v, radius, bench round it */
const BEDS=[[49.5,17.8,1.9,1],[49,31.4,1.9,0],[41.2,18.4,1.7,0],[41.5,32,1.6,1],[31,18.6,1.8,1],[29.4,31.9,1.7,0],[20.4,19,1.7,0],[19.8,31.2,1.8,1]];
window.HOSTELN_PLAN={at,A,lev,
 keep:P([[-9.5,16],[0,16],[0,0],[L,0],[L,16],[69,16],[69,33],[L,33],[L,W],[0,W],[0,33],[-9.5,33]]),
 trees:[...BEDS.flatMap(([u,v,r],i)=>i%3===0?[[...at(u,v),.42,0]]:[[...at(u-.5,v+.3),.5,3],[...at(u+.6,v-.4),.4,3]]),[...at(12,-4),.6,0],[...at(27,-3.6),.5,0],[...at(58,-3.8),.55,0]],
 shrubs:[...BEDS.flatMap(([u,v,r])=>[...Array(9)].map((_,i)=>[...at(u+Math.cos(i*.7)*r*.6,v+Math.sin(i*.7)*r*.6),.25])),...[17,32].flatMap(v=>[-1.5,-3,-4.5].map(u=>[...at(u,v),0])),...[[3,20],[3,22.5],[3,26],[3,28.8],[62,20.4],[62,23.2],[62,26.7],[62,29.2]].map(([u,v])=>[...at(u,v),lev(6)+.4])],
 patch(C){const b=C.buildings.find(b=>/Hostel N/.test(b.n)),p=at(-6.5,24.6),q=at(5,24.6);Object.assign(b,{l:7,e:0,s:'hosteln',o:P([[0,0],[L,0],[L,W],[0,W]]),h:[P([[E0,D],[L-E0,D],[L-E0,W-D],[E0,W-D]])],spot:{x:p[0],y:p[1],z:0,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1])}});return this}};

window.HOSTELN=ctx=>{
const {THREE,LC,C,solid,flat,triPoly,tex,canvas,scene,world,rnd}=ctx,{frame,bx,bs,so,rail,q3,flatP,P3,poly,sign,put,M,flush,flight,cafe}=LC.kit;
const G0=new THREE.Group();world.add(G0);sign.to=G0;const std=o=>new THREE.MeshStandardMaterial({roughness:.85,side:2,...o}),F=frame(O[0],O[1],A),R=F.sub(L,W,Math.PI);
const block=(G,a,b,c,d,z0,z1,x)=>solid(poly(G,[[a,c],[b,c],[b,d],[a,d]]),[],z0,z1,'',x),box=(G,m,a,b,c,d,z0,z1)=>bx(G,m,(a+b)/2,(c+d)/2,z0,b-a,d-c,z1-z0),rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];

/* ---------- materials: grey concrete lattice of square holes, window wall, paving ---------- */
const NC=24,cw=1024/NC,shift=t=>{t.offset.y=-(Z1/FL%1);return t};
const holes=(g,big,small,fill)=>{for(let j=0;j<NC;j++)for(let i=0;i<NC;i++){const s=((i+j)&1?small:big)*cw,x=(i+.5)*cw-s/2,y=(j+.5)*cw-s/2;if(fill){g.fillStyle=fill;g.fillRect(x,y,s,s)}else g.clearRect(x,y,s,s)}};
const jali=(big,small,fill,edge=true)=>{const[c,g]=canvas(1024);g.fillStyle='#b0a593';g.fillRect(0,0,1024,1024);for(let i=0;i<500;i++){g.globalAlpha=.06;g.fillStyle=rnd()<.5?'#fff':'#4c4a44';g.fillRect(rnd()*1024,rnd()*1024,10+rnd()*50,40+rnd()*220)}g.globalAlpha=1;if(fill&&edge)holes(g,big+.09,small+.09,'#cfc5b3');holes(g,big,small,fill);for(let i=0;i<=3;i++){g.fillStyle='#c6bca9';g.fillRect(i*1024/3-5,0,10,1024);g.fillStyle='#55534d';g.fillRect(i*1024/3-1,0,2,1024)}return shift(tex(c))};
const winT=lit=>{const[c,g]=canvas(1024);g.fillStyle=lit?'#000':'#f0e2cd';g.fillRect(0,0,1024,1024);if(!lit)for(let i=0;i<200;i++){g.globalAlpha=.03;g.fillStyle=rnd()<.6?'#8d8674':'#fff';g.fillRect(rnd()*1024,rnd()*1024,6+rnd()*30,60+rnd()*300)}g.globalAlpha=1;
 /* one wide window, one narrow, per bay of 3.2 m; sill .9 m, head 2.6 m */
 for(const[x,w,n]of[[60,600,3],[770,170,1]]){const y=1024*(1-2.6/FL),h=1024*1.7/FL;g.fillStyle=lit?'#ffdca6':'#2b3236';g.fillRect(x,y,w,h);if(!lit){g.fillStyle='#6d5d52';g.fillRect(x+12,y+12,w*.24,h-24);g.fillStyle='#46525a';g.fillRect(x+w*.5,y+12,w*.42,h*.45)}g.strokeStyle=lit?'#000':'#4b4a46';g.lineWidth=14;g.strokeRect(x,y,w,h);for(let i=1;i<n;i++){g.beginPath();g.moveTo(x+w*i/n,y);g.lineTo(x+w*i/n,y+h);g.stroke()}g.beginPath();g.moveTo(x,y+h*.28);g.lineTo(x+w,y+h*.28);g.stroke()}return shift(tex(c))};
const pave=(cols,n,m,joint)=>{const[c,g]=canvas(512),w=512/n,h=512/m;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const b=cols[rnd()*cols.length|0],k=(rnd()-.5)*18,x=((i+(j&1)*.5)*w)%512;g.fillStyle=`rgb(${b.map(v=>v+k|0).join()})`;g.fillRect(x,j*h,w,h);g.fillRect(x-512,j*h,w,h);g.strokeStyle=joint;g.lineWidth=2;g.strokeRect(x,j*h,w,h);g.strokeRect(x-512,j*h,w,h)}return tex(c)};
Object.assign(M,{njali:[std({map:jali(.7,.42,'#23272a')}),FL],njalf:[std({map:jali(.46,.32,'#33373a')}),FL],nopen:[std({map:jali(.7,.42),alphaTest:.5}),FL],nwin:[std({map:winT(false)}),FL],nglass:[new THREE.MeshStandardMaterial({color:0x5f7478,transparent:true,opacity:.2,roughness:.06,metalness:.1,envMapIntensity:.8,depthWrite:false,side:2}),1],nwhite:[std({color:0xf2e3cd,roughness:.8}),1],nledge:[std({map:M.concrete[0].map,color:0xd9c8b0}),5],nframe:[std({color:0x8b8d8c,roughness:.5,metalness:.4}),1],norange:[std({color:0xc4571b,roughness:.6}),1],nred:[std({color:0x9c3a26,roughness:.6}),1],nteal:[std({color:0x2c5a63,roughness:.6}),1],nmarble:[std({map:pave([[226,221,209],[214,207,193]],3,5,'#b3aa98')}),3],nwater:[new THREE.MeshStandardMaterial({color:0x1a2624,roughness:.08,normalMap:M.waterp[0].normalMap,normalScale:new THREE.Vector2(.035,.035),envMapIntensity:.6}),7.3],nsteel:[std({color:0xb9bfc2,roughness:.3,metalness:.85}),1],nmir:[std({color:0x9aa5a6,roughness:.22,metalness:.25,envMapIntensity:.35}),1],nstone:[std({map:pave([[118,114,110],[104,100,97]],3,3,'#5c5956')}),1.8],nbed:[std({color:0xe3c6a0,roughness:.95}),1],ngrey:[std({color:0x5e555c,roughness:.95}),1],nfence:[std({color:0x9b9a96,roughness:.6}),1]});

/* ---------- night light: glow seen through the lattice, and plain lit glass ---------- */
const g1={p:[],u:[]},g2={p:[],u:[]};const glowQ=(g,E,x0,x1,v,z0,z1)=>{const a=E.at(x0,v),b=E.at(x1,v);for(const[q,h,x]of[[a,z0,x0],[b,z0,x1],[b,z1,x1],[a,z0,x0],[b,z1,x1],[a,z1,x0]]){g.p.push(q[0],h,-q[1]);g.u.push(x/FL,(h-Z1)/FL)}};
let seed=11;const hs=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};

/* ---------- outer faces. E runs along the wall with the outside at v<0 ---------- */
function outer(E,l,voids=[],o={}){
 bx(E,'nledge',l/2,.35,3.5,l,.7,1.6);
 for(let i=1;i<=6;i++){const z=lev(i),h=FL-.2;let x=0,k=(i*5)%4;while(x<l-.01){let w=Math.min([8.53,12.8,6.4,10.67][k++%4],l-x);if(l-x-w<3)w=l-x;const fine=hs()<.55,back=(k&1)*.3,V=voids.filter(q=>q[0]===i&&q[1]<x+w-.01&&q[2]>x+.01);let s=[[x,x+w]];for(const q of V)s=s.flatMap(([a,b])=>[[a,Math.min(b,q[1])],[Math.max(a,q[2]),b]].filter(r=>r[1]-r[0]>.05));
   for(const[a,b]of s){bx(E,fine?'njalf':'njali',(a+b)/2,back+.06,z,b-a,.12,h);if(!fine||hs()<.35){const g0=hs();for(let c=a;c<b-.5;c+=1.0667)if(hs()<(fine?.3:.34+g0*.4))glowQ(g1,E,c+.04,Math.min(b,c+1.03),back-.012,z+.08,z+h-.1)}}
   if(back)for(const e of[x,x+w])if(e>.1&&e<l-.1)bx(E,'nledge',e,.16,z,.12,.32,h);x+=w}
  for(const[lv,a,b,t]of voids)if(lv===i){if(t==='room')bx(E,'nopen',(a+b)/2,.06,z,b-a,.04,h);else if(t==='glass'){bx(E,'glassd',(a+b)/2,.12,z+.9,b-a,.05,h-.9);bx(E,'nledge',(a+b)/2,.1,z,b-a,.2,.9);for(let x=a;x<=b+.01;x+=(b-a)/4)bx(E,'nframe',x,.1,z+.9,.07,.1,h-.9)}
   else if(t==='balcony'){box(E,'dark',a,b,1.4,1.5,z,z+h);for(const e of[a,b])box(E,'nledge',e-.06,e+.06,0,1.4,z,z+h);box(E,'tile',a,b,0,1.4,z,z+.02);rail(E,[a,.1],[b,.1],z);for(let x=a+.5;x<b-.4;x+=.55)bx(E,['nred','hblue','nwhite','norange','hlime','nteal'][hs()*6|0],x,.55,z+.75,.4,.03,.65);bx(E,'metal',(a+b)/2,.55,z+1.42,b-a,.02,.02);glowQ(g2,E,a,b,1.38,z+.1,z+h-.2)}}
  /* thin concrete shelf at every floor */bx(E,'nledge',l/2,-.02,z-.2,l+(o.over??1.1),1.1,.2)}
 bx(E,'nledge',l/2,-.02,TOP-.2,l+1.1,1.1,.22);bx(E,'nledge',l/2,.15,TOP,l,.3,.9)}
const ROOM=[22.4,25.9];
outer(F,L,[[5,0,4.2,'glass'],[2,43,52,'balcony'],[4,20,28,'balcony'],[6,55,61,'balcony']]);
outer(F.sub(L,0,Math.PI/2),W,[[3,33,40,'balcony'],[6,18.4,30.6,'open']]);
outer(R,L,[[3,14,22,'balcony'],[5,40,48,'balcony'],[2,55,60,'balcony']]);
outer(F.sub(0,W,-Math.PI/2),W,[[1,W-ROOM[1]-2.5,W-ROOM[0],'room'],[6,W-30.6,W-18.4,'open'],[4,4,10,'balcony'],[5,W-4.2,W,'glass']]);

/* ---------- ground-floor wall: white piers, tall glazing ---------- */
function bays(E,l,real,doors=[],H=3.6,mat='nwhite'){const n=Math.max(1,Math.round(l/4.6)),w=l/n;for(let i=0;i<n;i++){const a=i*w,b=a+w,p=1.15;box(E,mat,a,a+p/2,0,.4,0,H);box(E,mat,b-p/2,b,0,.4,0,H);const x0=a+p/2,x1=b-p/2,dr=doors.includes(i),c=(x0+x1)/2,dw=.95;
  for(const[s,e,z0,z1]of dr?[[x0,c-dw,0,H],[c+dw,x1,0,H],[c-dw,c+dw,2.5,H]]:[[x0,x1,0,H]]){box(E,real?'nglass':'glassd',s,e,.17,.21,z0,z1);if(real)block(E,s,e,.08,.3,z0,z1)}
  for(let k=0;k<=3;k++){const x=x0+(x1-x0)*k/3;if(!dr||Math.abs(x-c)>dw-.02)bx(E,'nframe',x,.19,0,.07,.12,H)}if(dr)for(const s of[-1,1]){bx(E,'nframe',c+s*dw,.19,0,.08,.14,2.5);bx(E.sub(c+s*dw,.19,s>0?Math.PI/2+.12:Math.PI/2-.12),'nglass',.45,0,.05,.86,.04,2.4)}bx(E,'nframe',c,.19,2.5,x1-x0,.1,.07);bx(E,'nframe',c,.19,H-.08,x1-x0,.1,.08);
  if(real)for(const[s,e]of[[a,x0],[x1,b]])block(E,s,e,0,.4,0,H);if(!real||hs()<.9)glowQ(g2,E,x0+.05,x1-.05,real?.24:.16,.1,H-.15)}}
const zig=(G,a,b,c,d,z=3.95,step=6.2)=>{let k=0;for(let u=a;u<b-1;u+=step,k++){const e=Math.min(b,u+step),p=G.at(u,k&1?d:c),q=G.at(e,k&1?c:d),l=Math.hypot(q[0]-p[0],q[1]-p[1]);bx(frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])),'concrete',l/2,0,z,l,.6,.66)}for(const v of[c+.3,d-.3])box(G,'concrete',a,b,v-.3,v+.3,z,z+.66)};

/* ---------- a glass-fronted room pushed out over the court. E: court at v<0 ---------- */
function pod(E,a,b,p,z,walk,ribs){const h=2.75;box(E,'nwhite',a,b,-p,0,z-.5,z-.02);box(E,'nwhite',a,b,-p,0,z+h,z+h+.55);for(const x of[a,b-.25])box(E,'nwhite',x,x+.25,-p,0,z-.02,z+h);box(E,'tile',a+.25,b-.25,-p+.1,.05,z-.02,z);box(E,'nglass',a+.25,b-.25,-p+.18,-p+.22,z,z+h);const n=Math.round((b-a)/1.15);for(let i=0;i<=n;i++)bx(E,'nframe',a+.25+(b-a-.5)*i/n,-p+.2,z,.06,.14,h);bx(E,'nframe',(a+b)/2,-p+.2,z+.95,b-a-.5,.06,.05);for(const y of[z,z+h-.1])bx(E,'nframe',(a+b)/2,-p+.18,y,b-a-.5,.16,.1);
 if(ribs)for(let x=a+.7;x<b-.4;x+=1.25)box(E,'concrete',x-.12,x+.12,-p+.2,0,z-1,z-.5);
 glowQ(g2,E,a+.3,b-.3,-p+.26,z+.05,z+h-.12);bx(E,'light',(a+b)/2,-p/2,z+h-.05,1.2,.14,.05);
 if(walk){block(E,a,b,-p,.02,z-.5,z);block(E,a,a+.25,-p,0,z,z+h);block(E,b-.25,b,-p,0,z,z+h);block(E,a,b,-p,-p+.3,z,z+h)}else{block(E,a,b,-p,0,z-.5,z+h+.55);box(E,'plaster',a+.25,b-.25,-.12,-.06,z,z+h);const s=E.sub((a+b)/2,-1.1,Math.PI);bx(s,'htan',0,0,z+.05,2.4,.85,.42);bx(s,'htan',0,-.36,z+.45,2.4,.18,.45);bx(E,'nwhite',(a+b)/2+2.6,-1.6,z+.7,1.4,.8,.05)}}

/* ---------- the two long wings, court side ---------- */
function long(E,l,odd,even){const a=E.at(0,.02),b=E.at(l,.02);bx(E,'nwin',l/2,.1,Z1,l,.2,TOP-Z1);bx(E,'nwhite',l/2,.12,3.6,l,.34,1.75);bx(E,'nwhite',l/2,.15,TOP,l,.3,.9);
 for(let i=1;i<=6;i++){const z=lev(i),c=i&1?odd:even,o=i&1?even:odd;pod(E,c-4.6,c+4.6+(i%3?0:.8),4.4+(i*7%5)*.28,z);const w=[8.5,3.6,3,4,3.4,3.2][i-1],s=[0,1.5,5,-1,4,0][i-1];box(E,'nwhite',o+s-w,o+s+w,-1.3,0,z-.5,z-.3);box(E,'nwhite',o+s-w,o+s+w,-1.3,-1.14,z-.5,z+.95);for(const e of[-1,1])box(E,'nwhite',o+s+e*w-.08,o+s+e*w+.08,-1.3,0,z-.5,z+.95);
  for(let x=1;x<l-2;x+=3.2)if(hs()<.42&&Math.abs(x+1-c)>4.8)glowQ(g2,E,x,x+1.9,-.012,z+.98,z+2.5)}}
const S=F.sub(L-E0,D,Math.PI),N=F.sub(E0,W-D,0),cl=L-2*E0;/* S faces north into the court, N faces south */
long(S,cl,L-E0-26,L-E0-42.5);long(N,cl,23-E0+2,41-E0);

/* ---------- the two ends: open entrance below, galleries with coloured doors above, roof terrace ---------- */
const colours=['norange','nred','nteal','hgrey'],HOLE=[[3.2,20.9,1],[5.2,24.4,1.5],[3.4,27.9,1.1],[7.8,21.6,.9],[8,27.4,1.05]];
function end(G,west){const E=G.sub(E0,D,Math.PI/2),l=W-2*D;/* E: along the court face, court at v<0 */
 const PODS={1:[11.6,18.4,3.4],3:[5.5,18.4,3.8],5:[11.8,18.4,3.4]};
 /* entrance: soffit, piers with a slim column between */
 flatP('concrete',poly(G,rect(.2,E0,D,W-D)),[],4.62,false);zig(G,.6,E0-.2,17.8,31.4,3.95,4.6);box(G,'nledge',E0-.5,E0,D,W-D,3.6,Z1-.03);
 for(const v of[19.8,29.4]){box(G,'concrete',.35,6.2,v-.42,v+.42,0,4);block(G,.35,6.2,v-.42,v+.42,0,4)}for(const u of[.75,E0-.6]){bs(G,'concrete',u,24.6,0,.5,.5,4)}
 for(const[u,v,a]of[[1.8,21.3,0],[4.6,21.3,0],[1.8,27.9,0],[4.6,27.9,0],[7.4,23,0],[7.4,26.4,0]])bs(G,'nwhite',u,v,0,1.9,.6,.45);
 /* glazed room beside the entrance (seen, not entered) */
 block(G,.7,E0-.2,D,17.6,0,4.7);bays(G.sub(E0-.3,17.6,Math.PI),E0-1.2,false,[],3.95);bays(G.sub(E0-.2,D,Math.PI/2),5,false,[],3.6);bays(G.sub(.7,17.6,-Math.PI/2),5,false,[],3.6);
 /* lobby with the way up */
 {const a=.9,b=E0-.2,c=31.6,d=36.6;flatP('tile',poly(G,rect(a,b,c,d+.1)),[],.03);bays(G.sub(a,c,0),b-a,true,[1],3.95);bays(G.sub(b,c,Math.PI/2),d-c,true,[],3.6);bays(G.sub(a,d,-Math.PI/2),d-c,true,[],3.6);box(G,'concrete',a,6.8,d-.15,d,0,4.6);
  bs(G,'slat',3.4,34.6,0,3.2,.7,1.02);bx(G,'granite',3.4,34.6,1.02,3.4,.9,.05);bx(G,'dark',3.8,34.6,1.07,.5,.06,.34);bx(G,'light',3.4,33.4,4.5,1.2,.14,.06);bx(G,'light',7.6,34,4.5,1.2,.14,.06);sign(G,west?'RECEPTION':'ANANTA HALL',3.4,d-.18,2.6,2.6,.4,0,'#8b3a1e');sign(G,'Stairs to all floors',8.3,d-.02,3.1,2.4,.3,0,'#231815')}
 /* stair shaft: two straight flights a storey, a wall between them */
 const a=6.85,b=9.9,v0=36.6,v1=40.85,v2=42.2;for(let i=0;i<6;i++){const p=i?lev(i):0,q=lev(i+1),m=(p+q)/2;flight(G.sub(9.14,v0+.05,Math.PI/2),v1-v0-.05,1.44,p,m,'tile',!i);box(G,'tile',a,b,v1,v2,m-.22,m);block(G,a,b,v1,v2,m-.25,m);flight(G.sub(7.6,v1,-Math.PI/2),v1-v0-.05,1.44,m,q,'tile',false);bx(G,'light',8.4,v2-.1,m+2.2,1,.1,.08)}
 flatP('tile',poly(G,rect(a,b,v0,v2)),[],.03);bs(G,'plaster',7.6,v0+.1,0,1.5,.12,4.6);
 bs(G,'plaster',8.37,(v0+.25+v1)/2,0,.08,v1-v0-.25,TOP-.1);box(G,'plaster',a-.1,a,v0,v2,0,TOP);box(G,'plaster',b,b+.08,v0,v2,0,TOP);box(G,'plaster',a,b,v2,v2+.08,0,TOP);
 /* corners */
 block(G,0,E0,0,D,0,TOP);block(G,0,a,v0,W,0,TOP);block(G,a,E0,v2,W,0,TOP);block(G,b,E0,v0,v2,0,TOP);
 for(const[p,q]of[[0,D],[W-D,W]])flatP('concrete',poly(G,rect(0,E0,p,q)),[],TOP);
 /* floors */
 for(let i=1;i<=6;i++){const z=lev(i),h=FL-.4,T=i===6;flatP(T?'nmarble':'tile',poly(G,rect(T?0:.1,E0,D,W-D)),[],z);flatP('plaster',poly(G,rect(.1,E0,D,W-D)),[],z-.4,false);block(G,0,E0,D,W-D,z-.4,z);
  const segs=T?[[D,18.4],[30.6,W-D]]:[[D,W-D]];
  /* wall of doors */
  for(const[p,q]of segs){const k=G.sub(7.2,p,Math.PI/2),n=q-p,O=west&&i===1?[[ROOM[0]-p+1.75,.47,0,2.12],[ROOM[1]+1.35-p,.42,0,2.12]]:[];for(const[s,e,y0,y1]of LC.pieces(n,0,h,O))if(e-s>.01)bx(k,'plaster',(s+e)/2,.05,z+y0,e-s,.1,y1-y0);let c=i;for(let x=.8;x<n-.9;x+=1.72,c++){if(O.some(o=>Math.abs(o[0]-x)<1.25))continue;const m=i>4&&c%4===3?'hlime':colours[(c*7+i)%4];bx(k,'dark',x,-.01,z,1,.03,2.74);bx(k,m,x,-.03,z+.02,.88,.04,2.08);bx(k,'glassd',x,-.03,z+2.16,.88,.03,.5);bx(k,'metal',x+.34,-.08,z+1,.12,.05,.03)}
   if(O.length){const f=z+.02;for(const[x,m]of[[O[0][0],'norange'],[O[1][0],'nwhite']]){const w=x===O[0][0]?.47:.42;for(const s of[-1,1])bx(k,'dark',x+s*w,.05,z,.06,.16,2.14);bx(k.sub(x-w,.1,Math.PI/2-.08),m,w,0,f,w*2-.06,.04,2.05)}sign(k,'2-seater room',O[0][0],-.03,z+2.4,1.1,.2,0,'#8b3a1e');sign(k,'Restroom',O[1][0],-.03,z+2.4,.8,.2,0,'#231815')}}
  /* what blocks the way */
  const cuts=T?[[D,18.4],[30.6,W-D]]:west&&i===1?[[D,ROOM[0]],[28.45,W-D]]:[[D,W-D]];for(const[p,q]of cuts)block(G,0,7.2,p,q,z,z+FL);
  if(T)for(const[v,s]of[[18.4,1],[30.6,-1]])box(G,'nwhite',0,7.2,v-.05,v+.05,z,TOP);
  /* court side: white band, glazing, and the rooms pushed out */
  const D1=PODS[i],op=D1?[[(D1[0]+D1[1])/2,(D1[1]-D1[0])/2-.25,0,h]]:[],rng=T?[[0,18.4-D],[30.6-D,l]]:[[0,l]];
  bx(E,'nwhite',l/2,.05,z-.55,l+.0,.24,.55);for(const[p,q]of rng)for(const[s,e,y0,y1]of LC.pieces(q-p,0,h+.02,op)){const s1=s+p,e1=e+p;if(e-s<.02||y1-y0<.1)continue;if(y0<.3)box(E,'nwhite',s1,e1,-.07,.17,z,z+.38);box(E,'nglass',s1,e1,.03,.07,z+.38,z+h);for(let x=s1;x<=e1+.01;x+=(e1-s1)/Math.max(1,Math.round((e1-s1)/1.5)))bx(E,'nframe',x,.05,z+.38,.06,.1,h-.38);bx(E,'nframe',(s1+e1)/2,.05,z+1.05,e1-s1,.05,.05);block(E,s1,e1,-.1,.2,z,z+h);glowQ(g2,E,s1,e1,.12,z+.42,z+h)}
  if(D1)pod(E,D1[0],D1[1],D1[2],z,true,i>1);else for(const[s,w]of i===2?[[4,5]]:i===4?[[8,6]]:[])box(E,'nwhite',s,s+w,-1.1,-.07,z-.55,z+.38);
  if(T){rail(E,[18.4-D,.05],[30.6-D,.05],z);bx(E,'nwhite',12,.05,z,12.2,.2,.12);const o=G.sub(.2,30.6,-Math.PI/2);box(o,'nledge',0,12.2,-.1,.1,z,z+1.1);block(o,0,12.2,-.1,.1,z,z+1.1);for(const[u,v,x]of[[3,21.3,5],[3,27.4,5]]){bs(G,'nwhite',u,v,z,1.5,x,.45)}bs(G,'nwhite',6.4,24.5,z,.6,3,.45)}
  for(const v of[14.5,20,25.5,31,35.4])if(!T||v<18||v>31)bx(G,'light',8.6,v,z+h-.04,.5,.14,.04)}
 /* roof over the terrace, with round openings */
 const H=HOLE.map(([u,v,r])=>poly(G,[...Array(28)].map((_,i)=>[u+Math.cos(i/28*6.2832)*r,v+Math.sin(i/28*6.2832)*r]))),Q=poly(G,rect(0,E0,D,W-D));flatP('concrete',Q,H,TOP);flatP('concrete',Q,H,TOP-.35,false);for(const h of H)h.forEach((p,i)=>{const q=h[(i+1)%28];q3('concrete',P3(p,TOP-.35),P3(q,TOP-.35),P3(q,TOP),P3(p,TOP))});solid(Q,H,TOP-.35,TOP,'');
 bx(E,'concrete',l/2,.05,TOP-.45,l,.3,.5);for(const[p,q]of[[0,18.4-D],[30.6-D,l]])box(E,'nwhite',p,q,-.07,.17,TOP-.4,TOP+.9)}
end(F,true);end(R,false);

/* ---------- 2-seater room and restroom off the first-floor gallery ---------- */
{const z=lev(1),[a,b]=ROOM,h=FL-.4,m=(a+b)/2;box(F,'concrete',1.45,7.15,a-.1,a,z,z+h);box(F,'concrete',1.45,7.15,b,b+.1,z,z+h);block(F,0,7.2,a-.12,a,z,z+FL);block(F,0,7.2,b,b+.12,z,z+FL);box(F,'norange',7.04,7.1,a,a+1.26,z,z+h);box(F,'norange',7.04,7.1,a+2.24,b,z,z+h);box(F,'norange',7.04,7.1,a+1.26,a+2.24,z+2.14,z+h);block(F,7.05,7.2,a,a+1.26,z,z+FL);block(F,7.05,7.2,a+2.24,b,z,z+FL);
 for(const s of[0,1]){const v=s?b-.5:a+.5,w=s?b-.04:a+.04;so(F,6,v,2.05,.95,z,z+.36);window.PH.in(F,'H30',6,v,z,-Math.PI/2);bx(F,'slat',5.55,w,z+.36,3,.05,1);bx(F,'pale',5.55,s?b-.1:a+.1,z+1.36,3,.2,.06);bx(F,'light',6,s?b-.1:a+.1,z+1.33,2,.05,.03);bs(F,'slat',4.4,s?b-.3:a+.3,z,.95,.6,2.35);for(const x of[.5,.95])bx(F,'pale',4.93,s?b-.3:a+.3,z+x,.1,.6,.04);
  window.PH.in(F,'H31',2.9,s?b-.32:a+.32,z,s?0:Math.PI,{sx:1.3/1.2});so(F,2.9,s?b-.32:a+.32,1.3,.6,z,z+.77);window.PH.in(F,'H14',2.9,s?b-1:a+1,z,s?Math.PI:0);so(F,2.9,s?b-1:a+1,.46,.5,z,z+.7);for(let i=0;i<5;i++)bx(F,'ngrey',1.72+(i&1)*.06,s?b-.1-i*.12:a+.1+i*.12,z+.05,.05,.12,h-.15)}
 /* sliding window with the lattice beyond a narrow balcony */
 for(const[c,d]of[[a,m-.1]]){box(F,'nglass',1.5,1.54,c,d,z,z+h)}for(const v of[a,m-.1,b-.03])bx(F,'nframe',1.52,v+.03,z,.08,.07,h);for(const y of[0,h-.08])box(F,'nframe',1.48,1.56,a,b,z+y,z+y+.06);block(F,1.45,1.58,a,m-.1,z,z+h);block(F,0,.2,a,b,z,z+h);rail(F,[.32,a],[.32,b],z);
 /* restroom: grey stone tiles, basin, mirror, cubicle */
 const c=b+.12,d=28.4;box(F,'nstone',3.9,4,c,d,z,z+h);box(F,'nstone',4,7.15,c,c+.03,z,z+h);box(F,'nstone',4,7.15,d-.03,d,z,z+h);box(F,'nstone',4,7.15,c,d,z,z+.015);block(F,0,4,c,d,z,z+FL);block(F,0,7.2,d,d+.1,z,z+FL);box(F,'nwhite',7.03,7.1,c,b+.9,z,z+h);box(F,'nwhite',7.03,7.1,b+1.8,d,z,z+h);block(F,7.05,7.2,c,b+.9,z,z+FL);block(F,7.05,7.2,b+1.8,d,z,z+FL);
 so(F,6.1,d-.28,.62,.5,z+.72,z+.88);window.PH.in(F,'X07',6.1,d-.3,z+.7);bx(F,'nmir',6.1,d-.05,z+1.15,.75,.02,1.1);bx(F,'light',6.1,d-.08,z+2.3,.7,.06,.06);bs(F,'nwhite',5.2,(c+d)/2+.35,z,.05,d-c-.7,2.1);bs(F,'nwhite',4.35,d-.6,z,.65,.38,.42);bx(F,'nwhite',4.08,d-.6,z+.42,.14,.38,.4)}

/* ---------- mess, south wing ---------- */
const MU=[10.4,50],MV=[.9,D-.35];
{const[a,b]=MU,[c,d]=MV;flatP('tile',poly(F,rect(a,b,c,d+.1)),[],.03);flatP('concrete',poly(F,rect(a,b,0,D)),[],4.62,false);zig(F,a,b,c,d);bays(F.sub(a,c,0),b-a,true,[],3.6);bays(F.sub(L-E0,D,Math.PI),cl,true,[3,7],3.6);block(F,b,L-E0,.7,D,0,4.7);block(F,a-.4,a,.7,D,0,4.7);box(F,'concrete',a-.4,a,.7,D,0,4.6);box(F,'nwhite',b,b+.2,c,d,0,4.6);bays(F.sub(b,.9,0),L-E0-b,false,[],3.6);
 for(const u of[17.2,25.2,33.2,41.2])bs(F,'concrete',u,6.7,0,.5,3.6,4);
 for(const u of[13.6,21.2,29.2,37.2])for(const v of[3,6.6,10.2])if(!((u===21.2||u===37.2)&&v>9))cafe(F,u,v,0,0);cafe(F,17.2,3,0,0);cafe(F,33.2,3,0,0);
 /* serving line: steel counter, glass guard, dishes; notice boards on white tile */
 bs(F,'nsteel',47,6.4,0,.95,6.6,.92);for(let v=3.8;v<9.4;v+=1){bx(F,'dark',47,v,.93,.7,.84,.02);bx(F,'nsteel',47,v,.95,.62,.76,.05)}for(const v of[3.2,5.4,7.6,9.6])bx(F,'nsteel',46.7,v,.92,.04,.04,.45);bx(F,'nglass',46.62,6.4,1.36,.5,6.6,.02);bx(F,'pale',46.3,6.4,.86,.3,6.6,.05);
 for(const[v,w,z,h,m]of[[3.4,1.1,1.5,1.5,'nteal'],[5.4,1.6,1.9,.95,'nwhite'],[7.3,1.3,1.6,.7,'hblue'],[9,1,1.4,1.7,'nteal']]){bx(F,m,b-.04,v,z,.04,w,h);bx(F,'nwhite',b-.07,v,z+.08,.03,w-.16,h-.16)}sign(F.sub(b-.1,5.4,-Math.PI/2),'HOSTEL N  MENU BOARD',0,0,3.1,1.7,.24,0,'#7c2519');
 bs(F,'dark',45,11.2,0,1.2,.5,1.7);bs(F,'nwhite',43.2,11.3,0,.8,.6,1);for(let u=13;u<b-2;u+=5.6)for(const v of[4.6,8.6])bx(F,'light',u,v,4.52,.36,.36,.08);LC.lights.push({nmess:1,h:3.3,p:[[14,5],[21,9],[29,5],[37,9],[44,5],[47.5,7]].map(p=>F.at(...p))})}

/* ---------- covered bay and gym, north wing ---------- */
const GU=[26,50],GV=[W-D+.35,W-.9];
{const[a,b]=GU,[c,d]=GV,x=16.4;flatP('concrete',poly(F,rect(E0,L-E0,W-D,W)),[],4.62,false);zig(F,x,b,c,d);block(F,E0,x,W-D,W-.7,0,4.7);block(F,b,L-E0,W-D,W-.7,0,4.7);box(F,'concrete',x-.2,x,W-D,W-.9,0,4.6);bx(F,'dark',x+.03,42,0,.05,1.1,2.2);
 /* outside wall: false glazing by the stores, real by the bay and the gym */
 bays(F.sub(x,d,Math.PI),x-E0,false,[],3.6);bays(F.sub(L-E0,d,Math.PI),L-E0-b,false,[],3.6);bays(F.sub(b,d,Math.PI),b-a,true,[],3.6);bays(F.sub(a,d,Math.PI),a-x,true,[],3.6);
 bays(F.sub(E0,W-D,0),x-E0,false,[],3.6);bays(F.sub(b,W-D,0),L-E0-b,false,[],3.6);bays(F.sub(a,W-D,0),b-a,true,[],3.6);for(const u of[x+.4,a-.4])bs(F,'nwhite',u,W-D+.3,0,.8,.6,3.6);
 {const E=F.sub(a,d,-Math.PI/2),l=d-c;bays(E,l,true,[1],3.95)}
 flatP('hblue',poly(F,rect(a,b,c-.15,d+.1)),[],.03);const ln=(p,q,r,s)=>box(F,'nwhite',Math.min(p,q)-.03,Math.max(p,q)+.03,Math.min(r,s)-.03,Math.max(r,s)+.03,.03,.036);ln(27.6,32.6,c+3,c+3);ln(27.6,32.6,c+8,c+8);ln(27.6,27.6,c+3,c+8);ln(32.6,32.6,c+3,c+8);ln(30.1,30.1,c+3,c+8);bx(F,'hlime',a+1.3,c+5.6,.03,2,3,.02);
 bs(F,'concrete',34.4,c+4,0,.4,4.4,4);bx(F,'nmir',34.63,c+4,.35,.03,4.1,2.1);bs(F,'concrete',42.5,c+7.6,0,.6,.6,4);
 for(const u of[28.2,32.8,37.4,42,46.6]){bs(F,'nwhite',u+.05,d-.45,0,1.05,.7,2.9);bx(F,'nframe',u+.05,d-.82,.2,.85,.04,1.3);bx(F,'dark',u+.05,d-.82,2,.85,.04,.7)}
 const frm=(u,v,t)=>{const E=F.sub(u,v,t);window.PH.in(E,'H49',0,0,.03,Math.PI);so(E,0,0,1.1,1.4,0,1.9)};for(const u of[37,40.2,44.8,48])frm(u,c+8.6,Math.PI);for(const u of[38.4,41.4,47])frm(u,c+5,0);
 const bike=(u,v,t)=>{const E=F.sub(u,v,t);window.PH.in(E,'H48',0,0,.03);so(E,0,0,.5,1.1,0,1)};for(const v of[c+2,c+3.4,c+4.8])bike(36.1,v,Math.PI/2);for(const u of[39.5,41.6,43.7,45.8])bike(u,c+1.5,0);
 for(let u=28;u<b-1;u+=5)for(const v of[c+2.6,c+8])bx(F,'light',u,v,4.52,.36,.36,.08);sign(F.sub(a,(c+d)/2,-Math.PI/2),'Gymnasium',0,-.12,3.3,2.6,.4,0,'#8b3a1e');LC.lights.push({ngym:1,h:3.3,p:[[29,40],[29,46],[37,40],[38,46],[45,40],[46,46]].map(p=>F.at(...p))})}

/* ---------- court: red sandstone with pale stone circles, raised round terraces, pool, planted beds ---------- */
const disc=(u,v,r,n=48)=>poly(F,[...Array(n)].map((_,i)=>[u+Math.cos(i/n*6.28318)*r,v+Math.sin(i/n*6.28318)*r]));
{const red=new THREE.MeshStandardMaterial({map:pave([[172,118,100],[160,106,90],[182,132,112]],2,4,'#8f8378'),roughness:.9}),pale=new THREE.MeshStandardMaterial({map:M.nmarble[0].map,roughness:.8}),grey=new THREE.MeshStandardMaterial({map:pave([[172,170,158],[160,158,146]],5,10,'#8d8a7e'),roughness:.9});
 flat(triPoly(poly(F,[[-9.3,17.4],[.2,17.4],[.2,12.2],[E0,12.2],[L-.2,12.2],[L-.2,17.4],[68.6,17.4],[68.6,31.8],[L-.2,31.8],[L-.2,W-D+.4],[26,W-D+.4],[26,W-.6],[16.4,W-.6],[16.4,W-D+.4],[.2,W-D+.4],[.2,31.8],[-9.3,31.8]]),[]),red,-80.6,3.2);flat(triPoly(poly(F,rect(-9.3,.5,24.1,25.1)),[]),grey,-80.4,3);
 const C1=[[13.5,24.6,2.6],[17,21.6,1.9],[17.2,28,2.2],[21,24.5,2.5],[25.6,20.6,2.3],[24.8,29,2.2],[33.8,29.8,2.4],[35.6,19.6,2.6],[42.8,24.8,2.9],[45.6,29.6,2.1],[46,18.4,2],[52.4,24.4,2.4],[14,17,1.8],[13.6,33,2],[38,33.4,1.9],[21,40,2.4],[20.5,44.6,1.9],[59,24.6,2.5],[5,24.6,2.4]];C1.forEach(([u,v,r],i)=>{flat(triPoly(disc(u,v,r),[]),i%3===1?grey:pale,-80.3+i*.002,2.6);if(i%3===0)flat(triPoly(disc(u,v,r*.55),[]),grey,-80.2,2.6)});
 const drum=(m,u,v,r,z0,z1,inn=0)=>{const P=disc(u,v,r);P.forEach((p,i)=>{const q=P[(i+1)%P.length];q3(m,P3(p,z0),P3(q,z0),P3(q,z1),P3(p,z1))});const h=inn?[disc(u,v,inn)]:[];flatP(m,P,h,z1);for(const Q of h)Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length];q3(m,P3(q,z0),P3(p,z0),P3(p,z1),P3(q,z1))})};
 for(const[u,v,r]of[[47.6,24.6,0],[27.6,25,2.7],[52,28.6,1.7]])if(r){drum('nmarble',u,v,r,0,.42);solid(disc(u,v,r,20),[],0,.42,'')}
 drum('nmarble',36.4,25.2,3.1,0,.45,2.65);flatP('nwater',disc(36.4,25.2,2.7),[],.28);solid(disc(36.4,25.2,3.1,24),[],0,.75,'');
 for(const[u,v]of[[33.2,32.6],[34.6,33.6],[35.4,32.2],[45,32.6],[46.4,33.6],[25.4,17],[26.6,16.2]]){drum('nmarble',u,v,.55,0,.44);solid(disc(u,v,.55,10),[],0,.44,'')}
 for(const[u,v,r,b]of BEDS){drum('concrete',u,v,r,0,.18,r-.14);flatP('hsoil',disc(u,v,r-.1),[],.12);solid(disc(u,v,r*.86,12),[],0,.95,'');if(b){const n=16;for(let i=0;i<n;i++){const p=.4+i*.17,E=F.sub(u+Math.cos(p)*(r+.45),v+Math.sin(p)*(r+.45),p+Math.PI/2);bx(E,'nmarble',0,0,0,(r+.72)*.172,.55,.44)}solid(poly(F,[...Array(9)].map((_,i)=>.4+i*.32).flatMap((p,i,a)=>[[u+Math.cos(p)*(r+.72),v+Math.sin(p)*(r+.72)]]).concat([...Array(9)].map((_,i)=>.4+(8-i)*.32).map(p=>[u+Math.cos(p)*(r+.18),v+Math.sin(p)*(r+.18)]))),[],0,.44,'')}}}

/* ---------- roof ---------- */
for(const[a,b]of[[0,D],[W-D,W]])flatP('concrete',poly(F,rect(E0,L-E0,a,b)),[],TOP);solid(poly(F,rect(E0,L-E0,.7,D)),[],4.7,TOP,'');solid(poly(F,rect(E0,L-E0,W-D,W-.7)),[],4.7,TOP,'');
for(const[u,v]of[[17,6],[45,43]]){box(F,'nwhite',u-3,u+3,v-2.6,v+2.6,TOP,TOP+2.6)}for(const[u,v]of[[23,3.5],[42,46]]){for(const s of[-1,1]){box(F,'nwhite',u-2.6,u+2.6,v+s*2.4-.15,v+s*2.4+.15,TOP,TOP+1.2);box(F,'nwhite',u+s*2.5-.15,u+s*2.5+.15,v-2.4,v+2.4,TOP,TOP+1.2)}box(F,'glassd',u-2.4,u+2.4,v-2.3,v+2.3,TOP+.5,TOP+.55)}for(let i=0;i<9;i++)for(const v of[4,45.2])bx(F,'metal',12+i*5.1,v+(i%2)*2,TOP,1,.5,.8);

/* lamps */
LC.hnLamps=[];for(const[u,v]of[[5,22.2],[5,27],[60,22.2],[60,27],[15,15],[29,15],[43,15],[15,34.4],[33,34.4],[46,34.4],[21,42]]){LC.hnLamps.push([...F.at(u,v),0])}for(const G of[F,R])for(const v of[22.2,27])bx(G,'light',5,v,4.5,.4,.4,.1);bx(F,'light',21,42,4.5,.4,.4,.1);

/* ---------- names, collision for the whole, night light ---------- */
solid(C.buildings.find(b=>/Hostel N/.test(b.n)).o,[],0,TOP,'Ananta Hall (Hostel N)',{ghost:true,l:7,note:'Ground floor + 6'});
flush(G0);
const geo=g=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(g.p,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(g.u,2));return q},gT=(()=>{const[c,g]=canvas(1024);g.fillStyle='#000';g.fillRect(0,0,1024,1024);holes(g,.7,.42,'#ffe0aa');return tex(c)})(),add=o=>new THREE.MeshBasicMaterial({blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,side:2,...o}),m1=add({map:gT}),m2=add({color:0}),l1=new THREE.Mesh(geo(g1),m1),l2=new THREE.Mesh(geo(g2),m2);l1.name='hostel N lattice light';l2.name='hostel N window light';for(const l of[l1,l2]){l.visible=false;G0.add(l)}
const day=LC.day;LC.day=(d,n)=>{day(d,n);l1.visible=l2.visible=n>.02;m1.color.setScalar(.8*n);m2.color.setRGB(.34*n,.27*n,.17*n)};

LC.lights.push({nlob:1,h:3.4,p:[[2.5,33.5],[5,34],[8,34],[8.4,38],[8.4,41],[4,32.6]].map(p=>F.at(...p))},{nlob2:1,h:3.4,p:[[2.5,33.5],[5,34],[8,34],[8.4,38],[8.4,41],[4,32.6]].map(p=>R.at(...p))},{nup:1,h:2.2,p:[[8.6,15],[8.6,21],[8.6,27],[8.6,33],[8.4,38],[11.6,28]].map(p=>F.at(...p))},{nup2:1,h:2.2,p:[[8.6,15],[8.6,21],[8.6,27],[8.6,33],[8.4,38],[11.6,28]].map(p=>R.at(...p))},{nroom:1,h:2.2,p:[[3,24.1],[5.6,24.1],[6.2,24.9],[6,27.4],[8.6,24],[8.6,28]].map(p=>F.at(...p))});
const inn=(p,a,b,c,d)=>p[0]>a&&p[0]<b&&p[1]>c&&p[1]<d,floorN=z=>Math.max(1,Math.min(6,Math.round((z-Z1)/FL)+1)),FN=['','First','Second','Third','Fourth','Fifth','Sixth'];
const hIn=LC.hmIn,hW=LC.hmWhere;
LC.hmIn=(x,y,z)=>{const p=F.inv(x,y);if(!inn(p,-1,L+1,-1,W+1)||z>TOP-1)return hIn(x,y,z);const q=R.inv(x,y);if(z<4){if(inn(p,...MU,...MV))return'nmess';if(inn(p,...GU,...GV))return'ngym'}for(const[r,k]of[[p,''],[q,'2']]){if(inn(r,6.8,9.95,36.55,42.2))return(z<2?'nlob':'nup')+k;if(z<4&&inn(r,.9,9.8,31.6,36.6))return'nlob'+k;if(z>4.4){if(!k&&z<8&&inn(r,.2,7.1,ROOM[0],28.4))return'nroom';if(floorN(z)===6&&inn(r,0,9.9,18.4,30.6))return null;if(inn(r,7.1,13.8,D,W-D))return'nup'+k}}return null};
LC.hmWhere=(x,y,z)=>{const p=F.inv(x,y);if(!inn(p,-9,69,-1,W+1)||z>TOP-.5)return hW(x,y,z);const i=LC.hmIn(x,y,z),T='hosteln',tour='Rebuilt from the 360° tour';if(i==='nmess')return['Hostel N: mess',tour,T];if(i==='ngym')return['Hostel N: gymnasium',tour,T];if(i==='nroom')return[p[1]<ROOM[1]?'Hostel N: 2-seater room':'Hostel N: restroom',tour,T];if(i?.startsWith('nlob'))return['Hostel N: lobby','Stairs to all floors',T];const n=FN[floorN(z)];if(i)return['Hostel N: gallery',n+' floor',T];if(z>18&&(inn(p,0,10,18,31)||inn(p,55,65,18,31)))return['Hostel N: roof terrace','Sixth floor',T];if(z<3&&inn(p,E0,L-E0,D,W-D))return['Hostel N: courtyard','Ananta Hall',T];if(z<3&&inn(p,-9,69,12,37))return['Ananta Hall (Hostel N)','Entrance under the building',T];return null};
const pl=(n,a,b,z,o={})=>{const p=F.at(...a),q=F.at(...b);LC.places.push({n,x:p[0],y:p[1],z,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),tour:'hosteln',...o})},I={in:1};
pl('Hostel N: courtyard',[53,22.4],[20,25.5],0);pl('Hostel N: main entrance',[-8,24.6],[10,24.6],0);pl('Hostel N: roof terrace',[8.6,29.6],[40,22],lev(6));pl('Hostel N: mess',[12.2,11],[46,3.5],0,I);pl('Hostel N: gymnasium',[28,W-7],[46,W-6],0,I);pl('Hostel N: lobby and stairs',[4,32.4],[8.6,37],0,I);pl('Hostel N: first-floor gallery',[8.7,14],[8.9,34],lev(1),I);pl('Hostel N: 2-seater room',[2.2,24.6],[7,24.1],lev(1),I);
LC.hn={F,R,lev,ROOM,MU,MV,GU,GV};
};
})();
