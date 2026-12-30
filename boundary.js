/* Boundary of the campus, all the way round, wall type by wall type.
   Metres, x east, y north, z up. Line: C.boundary (OpenStreetMap), walked anticlockwise from the south, so the outside is always on the right (-v).
   Sources
     Google Street View, Google's own pictures of August and September 2022, looked at from Bhupindra, Bhadson and Ablowal Road in about 25 places:
       Bhadson Road south of the R&D gate: red brick wall with cream arched panels, low spiked railing, barbed coil; north of it: dark upright-bar railing on a plinth, then plain cement wall;
       Ablowal Road, north side: cream wall with a row of slots; grey plaster with Y-posts and barbed coil; polytechnic gate with curved cream walls and red bands; grey weathered plaster; a red door near x -150;
         walls under creepers; low wall with tall blue sheets; 66 kV substation gate;
       Ablowal Road, west side: brown cement with piers; plaster under creepers; west gate with red low walls, brown gates with a crossed square, red hut and kerbed island;
         red wall with buff pilasters, raised in bare brick; worn red brick with barbed coil.
     2026 satellite view: a pale roof now stands over the west gate (outline from OpenStreetMap).
     South side: no street pictures; a visitor's panorama of September 2020 near (2, -403) shows a plain dark wall about 2 m high behind the trees.
   Estimated: heights to about 0.2 m, the exact spot where one type changes into the next, everything about the west gate's new roof except its outline, the whole south wall's finish. */
(()=>{
const n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),inp=(x,y,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
/* wall type for a point on edge i of the outline */
const kind=(i,x,y)=>i<4?'south':i===4?'gatelow':i===5||i===6?'gaterail':i<12?(y<96?'arch':'rail'):i<14?'rail':i===14||i===15?(y<303?'rail':'cement'):i===16?'cream':i===17?'coil':i<20?null:i===20?(x>-205?'grey':x>-598?'creep':'blue'):i===21?'blue':i===22?(y>227?'blue':'cement'):
 i===23?'brown':i===24?'brownc':i===25?'creep':i<30?null:i<33?null:i===33?(y>-272?'redup':'redc'):i<37?'redcoil':'south';
const WG={A:[-653.4,-157.6],B:[-650.5,-175.1]},POLY={E:[[212.6,395.5],[210.4,393.6],[208.6,390.8],[207.4,387]],W:[[195.6,385.4],[194.2,388.4],[192.2,390.9],[189.6,392.7]]},SUB=[[-709,233.4],[-709.7,227.6]];
const NW=[[-668.3,-148],[-667.9,-151],[-666.4,-153.6],[-663.6,-155.3],[-653.6,-157.6]],SW=[[-650.4,-175.4],[-657.5,-176.9],[-661.4,-178.2],[-663.6,-180.2],[-664.4,-182]];
window.BOUNDARY_PLAN={WG,POLY,SUB,NW,SW,kind,RUNS:[],DOOR:[-150,0],keep:[],pave:[],clear:[],trees:[],shrubs:[],
 patch(C){const Bd=C.boundary,N=Bd.length,g=C.buildings.find(b=>b.s==='gate'&&b.o[0][0]<0),gaps=[...(window.GATES_PLAN?.gaps||[]),...C.buildings.filter(b=>b.gap).map(b=>b.gap)];
  /* west gate: drawn here; the two lanes pass through its two openings */
  if(g){g.s='shared';g.sign={};this.roof=g.o.map(p=>[...p]);g.o=[[-651.9,-164.9],[-651.4,-167.9],[-648.2,-167.4],[-648.7,-164.4]];g.n=g.n||'West gate';g.spot={x:-666,y:-164.6,z:0,yaw:Math.atan2(-16,-2)}}
  const R=C.roads,near=(p,q)=>n(p,q)<1.5,r1=R.find(r=>r.k==='service'&&near(r.p[0],[-671,-165.8])),r2=R.find(r=>r.k==='service'&&near(r.p.at(-1),[-670,-174.8]));
  if(r1)r1.p=[[-671,-165.8],[-662,-162.4],[-653,-160.9],[-641,-160.4],[-617.9,-158]];if(r2)r2.p=[[-617.2,-164.9],[-638,-169.6],[-651,-172.1],[-662,-172.6],[-670,-174.8]];
  /* the drive behind the polytechnic hostels ends inside the wall: Street View shows an unbroken wall here */
  const d=R.find(r=>r.k==='service'&&near(r.p[0],[54.5,378.5]));if(d)d.p[0]=[55.3,371.4];
  const cut=p=>gaps.some(P=>inp(p[0],p[1],P))||n(p,[-709.35,230.5])<2.95;
  let cur=null;const end=()=>{if(cur&&n(cur.a,cur.b)>.4)this.RUNS.push(cur);cur=null};
  for(let i=0;i<N;i++){const a=Bd[i],b=Bd[(i+1)%N],l=n(a,b),k=Math.ceil(l/.5);end();for(let j=0;j<k;j++){const f=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],p=f(j/k),q=f((j+1)/k),m=f((j+.5)/k),s=cut(m)?null:kind(i,...m);if(!s){end();continue}if(cur&&cur.s===s)cur.b=q;else{end();cur={s,a:p,b:q,e:i}}}}end();
  const chain=(L,s)=>{for(let i=1;i<L.length;i++)this.RUNS.push({s,a:L[i-1],b:L[i],e:99})};
  const sm=L=>window.GROUNDS_PLAN.smooth(L.map(p=>[...p])).filter((p,i,A)=>!i||i===A.length-1||i%2===0);
  chain(sm(NW),'west');chain(sm(SW),'westlow');chain(sm(POLY.E),'poly');chain(sm(POLY.W),'poly');
  this.apron=[[-668.4,-150.4],[-667.4,-152.3],[-665,-154.6],[-653.4,-157.8],[-650.6,-175],[-657.5,-176.6],[-662,-178.2],[-664.2,-181.6],[-667.2,-182],[-668.9,-168]];this.papron=[[212.2,396.6],[210.2,393.6],[208.4,390.8],[207.2,386.9],[195.8,385.3],[194.3,388.4],[192.3,390.9],[189.9,393.6]];
  this.pave=[this.apron,this.papron];
  /* a clear strip along the wall, so that no trunk stands in it */
  for(const r of this.RUNS){const l=n(r.a,r.b),x=(r.b[0]-r.a[0])/l,y=(r.b[1]-r.a[1])/l;for(let t=0;t<l;t+=60){const e=Math.min(l,t+60),q=(d,v)=>[r.a[0]+x*d-y*v,r.a[1]+y*d+x*v];this.clear.push([q(t,-1.1),q(e,-1.1),q(e,1.1),q(t,1.1)])}}
  if(this.roof)this.clear.push(this.roof);this.trees.push([-654.65,-166.9,.17,0]);this.clear.push(this.apron,this.papron);
  /* rows of trees that stand close behind the wall in the pictures */
  const row=(r,s,v,k,t,o=0)=>{const l=n(r.a,r.b),x=(r.b[0]-r.a[0])/l,y=(r.b[1]-r.a[1])/l;for(let d=o||s/2;d<l-2;d+=s){const j=Math.sin(d*7.3)*.5,w=v+Math.sin(d*3.1)*1.1;this.trees.push([r.a[0]+x*(d+j*2)-y*w,r.a[1]+y*(d+j*2)+x*w,k*(1+j*.25),t])}};
  for(const r of this.RUNS){if(r.s==='rail'&&r.a[0]>655)row(r,11,4.2,.82,0);if(r.s==='cement')row(r,9.5,4,.7,0);if(r.s==='redc'||r.s==='redup')row(r,13,3.6,.6,0);if(r.s==='brown')row(r,12,3.8,.62,0);if(r.s==='creep')row(r,14,4.4,.62,0)}
  const S=C.roads.filter(r=>!r.redrawn),sd=(p,A,B)=>{const x=B[0]-A[0],y=B[1]-A[1],t=Math.max(0,Math.min(1,((p[0]-A[0])*x+(p[1]-A[1])*y)/(x*x+y*y||1)));return Math.hypot(p[0]-A[0]-x*t,p[1]-A[1]-y*t)};
  this.trees=this.trees.filter(t=>t[2]===.17||!S.some(r=>r.p.some((q,i)=>i&&sd(t,r.p[i-1],q)<r.w/2+1.4))&&!C.buildings.some(b=>inp(t[0],t[1],b.o)||b.o.some((q,i)=>sd(t,q,b.o[(i+1)%b.o.length])<3.2)));return this}};
})();

window.BOUNDARY=ctx=>{const P=window.BOUNDARY_PLAN,{THREE,LC,C,T,flat,triPoly,tex,canvas,world}=ctx,U=LC.hk,{B,MT,frame,RC,mkT,pl}=U,PI=Math.PI,F0=frame(0,0,0),W0=mkT([0,0],0);
const root=new THREE.Group();root.name='campus boundary';world.add(root);let seed=4177;const hs=()=>(seed=seed*16807%2147483647)/2147483647,S=o=>new THREE.MeshStandardMaterial({roughness:.92,...o}),len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---------- painted wall faces: 1024 px wide; the picture covers w metres of wall over its full height ---------- */
const pic=(w,h,f,rep=true)=>{const[c,g]=canvas(w,h);f(g,w,h);const t=tex(c);if(rep)t.wrapS=THREE.RepeatWrapping;return t};
const wrapBlob=(g,w,x,f)=>{for(const d of[0,-w,w]){g.save();g.translate(x+d,0);f();g.restore()}};
const wear=(g,w,h,o={})=>{/* cloudy patches, streaks from the top, damp foot, grain */
 for(let i=0;i<(o.patch??40)*3;i++){const x=hs()*w,y=hs()*h,r=16+hs()*60,c=(o.cols||['#000000','#ffffff'])[hs()*(o.cols?.length||2)|0],a=(o.pa??.09)*(.25+hs()*.5),t=hs()*3,sx=.7+hs()*2.4,sy=.35+hs()*.7;wrapBlob(g,w,x,()=>{g.translate(0,y);g.scale(sx,sy);g.rotate(t);const G=g.createRadialGradient(0,0,0,0,0,r);G.addColorStop(0,c);G.addColorStop(.45,c+'88');G.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=G;g.fillRect(-r,-r,2*r,2*r)})}
 for(let i=0;i<(o.streak??70);i++){const x=hs()*w,b=2+hs()*11,l=h*(.12+hs()*hs()*.85),G=g.createLinearGradient(0,0,0,l);G.addColorStop(0,o.sc||'#1d1a16');G.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=(o.sa??.22)*(.3+hs()*.7);g.fillStyle=G;g.fillRect(x,0,b,l)}
 g.globalAlpha=o.foot??.38;{const G=g.createLinearGradient(0,h,0,h*.72);G.addColorStop(0,'#2c241b');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,h*.72,w,h*.28)}g.globalAlpha=o.top??.3;{const G=g.createLinearGradient(0,0,0,h*.16);G.addColorStop(0,'#1f1b16');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,w,h*.16)}
 for(let i=0;i<(o.grain??16000);i++){g.globalAlpha=.1*hs();g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*w,hs()*h,1+hs()*2,1+hs()*2)}g.globalAlpha=1};
const bricks=(g,w,h,nx,ny,cols,j,al=1)=>{const W=w/nx,H=h/ny;if(j){g.fillStyle=j;g.fillRect(0,0,w,h)}for(let r=0;r<ny;r++)for(let i=-1;i<nx;i++){const x=(i+(r&1)*.5)*W,k=(hs()-.5)*26,c=cols[hs()*cols.length|0];g.globalAlpha=al;g.fillStyle=`rgb(${c.map(v=>v+k|0)})`;for(const d of i<0&&(r&1)?[0,w]:[0])g.fillRect(x+d+1.4,r*H+1.2,W-2.4,H-2)}g.globalAlpha=1};
const add=(k,m,s=1)=>{m.name='bd '+k;MT[k]=[m,s]},face=(k,f,h=384,o={})=>add(k,S({map:pic(1024,h,f),...o}),0);
face('bplain',(g,w,h)=>{g.fillStyle='#a79f91';g.fillRect(0,0,w,h);wear(g,w,h,{cols:['#7f776a','#c6beb0','#8c8476'],pa:.3,streak:80,sa:.24,foot:.32,top:.22})});
face('bcrm',(g,w,h)=>{g.fillStyle='#e3d3a4';g.fillRect(0,0,w,h);wear(g,w,h,{cols:['#b8a272','#f4ead0','#a08a62'],pa:.26,streak:70,sa:.26,sc:'#4a3d2a',foot:.3,top:.2});for(let i=0;i<28;i++){const x=(i+.5)*w/28;g.fillStyle='#3a3226';g.fillRect(x-5,h*.13,10,h*.15);g.fillStyle='rgba(40,32,22,.3)';g.fillRect(x-4,h*.28,8,h*(.06+hs()*.16))}});
face('bgrey',(g,w,h)=>{g.fillStyle='#b9b6b0';g.fillRect(0,0,w,h);wear(g,w,h,{cols:['#96938c','#d2cfc9','#a19d95'],pa:.24,streak:44,sa:.16,foot:.26,top:.16})});
face('bgrw',(g,w,h)=>{g.fillStyle='#b3a898';g.fillRect(0,0,w,h);wear(g,w,h,{cols:['#8c7a6c','#cfc4b5','#9a7766','#857a6c'],pa:.36,streak:90,sa:.26,foot:.3,top:.2})});
face('bbuff',(g,w,h)=>{g.fillStyle='#c9b699';g.fillRect(0,0,w,h);wear(g,w,h,{cols:['#a18c71','#e0d2ba','#8f7d66'],pa:.32,streak:80,sa:.28,foot:.3,top:.22})});
face('bbrn',(g,w,h)=>{g.fillStyle='#6f5447';g.fillRect(0,0,w,h);wear(g,w,h,{cols:['#4b382f','#8c6d5c','#5b4a41'],pa:.34,streak:80,sa:.34})});
face('bsth',(g,w,h)=>{bricks(g,w,h,40,26,[[104,72,58],[92,66,55],[114,80,64],[86,70,60]],'#5d5147');wear(g,w,h,{cols:['#3f352d','#7d6c5e','#4c4138'],pa:.42,streak:110,sa:.36})});
face('bredb',(g,w,h)=>{bricks(g,w,h,40,24,[[150,58,48],[138,52,44],[160,70,58],[132,70,58]],'#7d4a3e');wear(g,w,h,{cols:['#8a7a68','#6a2f28','#b05a4c','#7b6a5b'],pa:.36,streak:80,sa:.28})});
face('bbare',(g,w,h)=>{bricks(g,w,h,40,14,[[158,84,62],[142,72,54],[170,96,72],[128,66,52]],'#9a8a78');wear(g,w,h,{pa:.14,streak:40,sa:.22,foot:.05})},256);
/* red plaster between buff pilasters: one bay of 2.6 m */
face('bredp',(g,w,h)=>{g.fillStyle='#96362e';g.fillRect(0,0,w,h);bricks(g,w,h,20,18,[[150,56,47],[142,50,43],[156,62,53]],0,.4);wear(g,w,h,{cols:['#74241e','#c2584c','#8a6f5e'],pa:.26,streak:60,sa:.24});const p=w*.13;for(const x of[0,w-p]){g.fillStyle='#c9ad82';g.fillRect(x,0,p,h)}g.globalAlpha=.4;g.fillStyle='#6f5a3e';g.fillRect(p,0,4,h);g.fillRect(w-p-4,0,4,h);g.globalAlpha=1;for(let i=0;i<14;i++){g.globalAlpha=.25*hs();g.fillStyle='#5d4c36';g.fillRect(hs()*p,0,4+hs()*8,h*hs());g.fillRect(w-p+hs()*p,0,4+hs()*8,h*hs())}g.globalAlpha=1});
/* painted red brick with a flat brick arch over cream plaster: one bay of 2.2 m */
face('barch',(g,w,h)=>{const red=[[166,52,42],[156,46,38],[176,62,50],[150,50,42]];bricks(g,w,h,18,20,red,'#7c342b');const x0=w*.09,x1=w*.91,sp=h*.42,top=h*.2,cx=w/2,R=((x1-x0)**2/4+(sp-top)**2)/(2*(sp-top)),cy=top+R;const path=(e)=>{const a=Math.asin(Math.min(1,((x1-x0)/2+e)/(R+e)));g.beginPath();g.moveTo(x0-e,h*.93);g.lineTo(x0-e,sp);g.arc(cx,cy,R+e,-PI/2-a,-PI/2+a);g.lineTo(x1+e,h*.93);g.closePath()};
 /* ring of upright bricks */g.save();path(46);g.clip();g.fillStyle='#7c342b';g.fillRect(0,0,w,sp+30);const a=Math.asin((x1-x0)/2/R),k=30;for(let i=0;i<k;i++){const t=-PI/2-a+(i+.5)/k*2*a,c=red[hs()*4|0],v=(hs()-.5)*24;g.save();g.translate(cx+Math.cos(t)*(R+23),cy+Math.sin(t)*(R+23));g.rotate(t+PI/2);g.fillStyle=`rgb(${c.map(q=>q+v|0)})`;const W=2*a*R/k;g.fillRect(-W/2+1.5,-23,W-3,46);g.restore()}g.restore();
 path(0);g.fillStyle='#efe0b8';g.fill();g.save();path(0);g.clip();wear(g,w,h,{cols:['#c4ad7c','#f3e9cd','#a8946a'],pa:.18,streak:16,sa:.1,top:0,foot:.14,grain:4000});const G=g.createLinearGradient(0,top,0,top+34);G.addColorStop(0,'rgba(50,24,16,.6)');G.addColorStop(1,'rgba(50,24,16,0)');g.fillStyle=G;g.fillRect(0,top,w,sp-top+30);g.restore();wear(g,w,h,{patch:8,pa:.08,streak:24,sa:.12,foot:.2,top:.12,grain:9000})},512);
/* cream plaster with red bands top and bottom (polytechnic gate) */
face('bpoly',(g,w,h)=>{g.fillStyle='#e2d6b2';g.fillRect(0,0,w,h);wear(g,w,h,{cols:['#b7a67f','#f3ecd4','#8f7f62'],pa:.24,streak:50,sa:.2,top:.05});g.fillStyle='#a4372d';g.fillRect(0,0,w,h*.13);g.fillRect(0,h*.87,w,h*.13)});
face('bwred',(g,w,h)=>{g.fillStyle='#ad3f35';g.fillRect(0,0,w,h);bricks(g,w,h,34,14,[[178,66,54],[168,60,50],[184,74,60]],0,.5);wear(g,w,h,{cols:['#7c2a22','#cf6a5a','#94796a'],pa:.2,streak:50,sa:.2})},256);
face('bblue',(g,w,h)=>{for(let i=0;i<32;i++){const x=i*w/32,G=g.createLinearGradient(x,0,x+w/32,0);G.addColorStop(0,'#1f5f94');G.addColorStop(.35,'#4a92c9');G.addColorStop(.7,'#2c74ad');G.addColorStop(1,'#184c78');g.fillStyle=G;g.fillRect(x,0,w/32+1,h)}g.fillStyle='rgba(12,36,58,.7)';for(const x of[0,.25,.5,.75])g.fillRect(x*w,0,4,h);wear(g,w,h,{cols:['#0d3552','#7db2d8','#7a5a3c'],pa:.12,streak:40,sa:.2,foot:.2})},384,{roughness:.55,metalness:.2});
for(const[k,c,o]of[['bcop',0x8f8a80],['bdkc',0x5b544a],['bbar',0x26282b,{roughness:.55,metalness:.4}],['brust',0x5f4334],['bcrr',0xe6dcc2],['bcapp',0xd8cfb9],['bbufp',0xb7a07c],['bbrg',0x7b4a2a,{roughness:.6,metalness:.2}],['bsheet',0xb79a72,{roughness:.6}],['bwroof',0xe3e0d8],['bdoor',0x9c2f26,{roughness:.6}],['bmesh',0xb9bdbf,{roughness:.45,metalness:.4}],['bkerb',0xb9ae9c],['bnote',0xdcd9d0]])add(k,S({color:c,...(o||{})}));
add('btile',S({map:pic(256,256,(g,w,h)=>{for(let r=0;r<8;r++)for(let i=0;i<8;i++){const k=(hs()-.5)*30;g.fillStyle=`rgb(${178+k|0},${86+k|0},${66+k|0})`;g.fillRect(i*32+(r&1)*16,r*32,31,29);if(i===7&&r&1)g.fillRect(-16,r*32,31,29)}})}),1.2);
/* coiled barbed wire: loops drawn on see-through strips */
const coilT=pic(1024,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.lineWidth=3.6;for(let p=0;p<2;p++)for(let i=0;i<11;i++){const x=(i+.5)*w/11+(p?22:0),r=w/11*1.05;g.strokeStyle=['#d4d6d6','#a9adae','#8d9193'][i%3];for(const d of[-w,0,w]){g.beginPath();g.ellipse(x+d,h/2,r*.62,h*.46,p?-.25:.25,0,7);g.stroke();for(let k=0;k<26;k++){const t=k/26*2*PI,X=x+d+Math.cos(t)*r*.62,Y=h/2+Math.sin(t)*h*.46;g.fillStyle='#e4e6e6';g.fillRect(X-4,Y-1.4,8,2.8)}}}g.fillStyle='#8d9193';g.fillRect(0,h*.62,w,3)});
add('bcoil',new THREE.MeshStandardMaterial({map:coilT,alphaTest:.4,side:2,roughness:.5,metalness:.35}),0);

/* ---------- pieces shared by all runs ---------- */
const bars={},bar=(m,x,y,a,w,z,h,d=w)=>(bars[m]??=[]).push([x,y,a,w,z,h,d]),vines=[];
const seg=(p,q)=>{const E=frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])),l=len(p,q);return[E,l,frame(q[0],q[1],E.A+PI)]};
/* wall skin on both faces; the picture repeats every w metres, or fits n bays */
const skin=(b,X,m,z0,z1,t,o={})=>{const[E,l,R]=X,w=o.w||6,in_=o.in||m;for(let u=0;u<l-.001;){const e=Math.min(l,(Math.floor(u/w+1e-6)+1)*w),f=u/w%1,g=f+(e-u)/w;b.w(E,m,u,e,z0,z1,-t,[f,0,g,1]);u=e}const w2=o.iw||w;for(let u=0;u<l-.001;){const e=Math.min(l,(Math.floor(u/w2+1e-6)+1)*w2),f=u/w2%1,g=f+(e-u)/w2;b.w(R,in_,u,e,z0,z1,-t,[f,0,g,1]);u=e}};
const cop=(b,E,l,m,z,t,h=.08,o=.05)=>b.b(E,m,-o,l+o,-t-o,t+o,z,z+h),solidRun=(b,E,l,t,h)=>{for(let u=0;u<l-.01;u+=8)b.sb(E,u,Math.min(l,u+8),-t,t,0,h)};
const piers=(b,E,l,m,s,w,t,h,cap)=>{const n=Math.max(1,Math.round(l/s));for(let i=0;i<=n;i++){const u=i*l/n;b.b(E,m,u-w/2,u+w/2,-t,t,0,h);if(cap)b.b(E,cap,u-w/2-.05,u+w/2+.05,-t-.05,t+.05,h,h+.08)}return n};
/* solid colour piers over a painted wall take the wall's own picture */
const pierp=(b,X,m,s,w,t,h)=>{const[E,l]=X,n=Math.max(1,Math.round(l/s)),q=(u,v,z)=>[...E.at(u,v),z];for(let i=0;i<=n;i++){const u=i*l/n,a=u-w/2,e=u+w/2,k=hs()*.9,uv=[k,0,k+w/6,1],v2=[k,0,k+t/3,1];b.q(m,q(a,-t,0),q(e,-t,0),q(e,-t,h),q(a,-t,h),uv);b.q(m,q(e,t,0),q(a,t,0),q(a,t,h),q(e,t,h),uv);b.q(m,q(a,t,0),q(a,-t,0),q(a,-t,h),q(a,t,h),v2);b.q(m,q(e,-t,0),q(e,t,0),q(e,t,h),q(e,-t,h),v2);b.q(m,q(a,-t,h),q(e,-t,h),q(e,t,h),q(a,t,h),[k,.4,k+.03,.45])}return n};
/* coil on Y-posts */
const coil=(b,X,z,o={})=>{const[E,l]=X,s=o.s||3,n=Math.max(1,Math.round(l/s)),r=o.r||.3,c=z+(o.up??.34),q=(u,v,h)=>[...E.at(u,v),h];if(o.post!==0)for(let i=0;i<=n;i++){const u=i*l/n;b.b(E,'brust',u-.025,u+.025,-.025,.025,z-.05,z+.22);for(const d of[-1,1]){const p=(e,f,g)=>q(u+e,d*(f),g);b.q('brust',p(-.03,.0,z+.18),p(.03,0,z+.18),p(.03,.26,z+.5),p(-.03,.26,z+.5));b.q('brust',p(.03,.02,z+.15),p(-.03,.02,z+.15),p(-.03,.28,z+.47),p(.03,.28,z+.47))}}
 for(let u=0;u<l-.01;u+=24){const e=Math.min(l,u+24),k=(e-u)/2.6;for(const[a0,a1]of[[-.12,.12],[.62,-.62],[-.75,.75]]){const d0=Math.sin(a0)*r,h0=Math.cos(a0)*r;void a1;b.q('bcoil',q(u,-d0,c-h0),q(e,-d0,c-h0),q(e,d0,c+h0),q(u,d0,c+h0),[0,0,k,1])}}for(const h of o.wires||[])b.b(E,'bmesh',0,l,-.006,.006,z+h,z+h+.012)};
/* upright bars between two rails */
const fence=(b,X,m,z0,z1,o={})=>{const[E,l]=X,s=o.s||.14,n=Math.max(1,Math.round(l/s)),w=o.w||.016,R=o.rails||[z0+.1,z1-.16],arc=o.arc,bay=o.bay||3,N=Math.max(1,Math.round(l/bay));for(const z of R)b.b(E,m,0,l,-.02,.02,z,z+.035);if(o.post)for(let i=0;i<=N;i++){const u=i*l/N;b.b(E,m,u-o.post,u+o.post,-o.post,o.post,z0-.05,z1+.06)}for(let k=0;k<n;k++){const u=(k+.5)*l/n,f=u/(l/N)%1,c=E.at(u,0);bar(m,c[0],c[1],E.A,w,z0,z1-z0+(arc?arc*Math.sin(f*PI):0))}};
/* creepers hanging over the outside of a wall */
const vine=(X,z,o={})=>vines.push([X,z,o]);
const ST={
 south(b,X){const[E,l]=X;skin(b,X,'bsth',0,1.95,.115);cop(b,E,l,'bdkc',1.95,.115,.07);pierp(b,X,'bsth',3.6,.36,.18,1.95);solidRun(b,E,l,.16,2);},
 arch(b,X){const[E,l]=X,n=Math.max(1,Math.round(l/2.2)),w=l/n;skin(b,X,'barch',0,1.35,.115,{w,in:'bredb',iw:6});for(let i=0;i<=n;i++){const u=i*w;b.b(E,'bwredp',u-.15,u+.15,-.16,.16,0,1.35)}cop(b,E,l,'bcop',1.35,.13,.09,.05);fence(b,X,'bbar',1.44,1.98,{s:.15,w:.014,rails:[1.5,1.8],bay:4.4,post:.022});coil(b,X,1.62,{post:0,up:.42,r:.27});solidRun(b,E,l,.16,2.2)},
 gatelow(b,X){const[E,l]=X;skin(b,X,'bwred',0,.95,.115);cop(b,E,l,'bcapp',.95,.12,.07);fence(b,X,'bcrr',1.02,1.6,{s:.13,arc:.14,bay:2.6,post:.03});solidRun(b,E,l,.16,1.7)},
 gaterail(b,X){const[E,l]=X;skin(b,X,'bwred',0,.6,.115);cop(b,E,l,'bcapp',.6,.12,.06);fence(b,X,'bcrr',.66,1.85,{s:.12,arc:.3,bay:3.2,w:.018});const n=Math.max(1,Math.round(l/3.2));for(let i=0;i<=n;i++){const u=i*l/n;b.b(E,'bwredp',u-.23,u+.23,-.23,.23,0,2.15);b.b(E,'bcapp',u-.3,u+.3,-.3,.3,2.15,2.25);b.b(E,'bcapp',u-.18,u+.18,-.18,.18,2.25,2.36)}solidRun(b,E,l,.2,2.1)},
 rail(b,X){const[E,l]=X;b.b(E,'bdkc',0,l,-.14,.14,0,.32);fence(b,X,'bbar',.32,1.95,{s:.13,w:.02,rails:[.45,1.72],bay:3,post:.04});solidRun(b,E,l,.14,2)},
 cement(b,X){const[E,l]=X;skin(b,X,'bplain',0,2.02,.115);cop(b,E,l,'bcop',2.02,.115,.06,.03);pierp(b,X,'bplain',3.3,.34,.17,2.02);solidRun(b,E,l,.16,2.05)},
 cream(b,X){const[E,l]=X;skin(b,X,'bcrm',0,1.7,.115);cop(b,E,l,'bdkc',1.7,.115,.08);pierp(b,X,'bcrm',3,.34,.17,1.7);const n=Math.max(1,Math.round(l/3));for(let i=0;i<=n;i++){const u=i*l/n;b.b(E,'brust',u-.02,u+.02,-.02,.02,1.75,2.35)}for(const z of[1.95,2.12,2.3])b.b(E,'bmesh',0,l,-.006,.006,z,z+.012);solidRun(b,E,l,.16,2)},
 coil(b,X){const[E,l]=X;skin(b,X,'bgrey',0,1.6,.115);pierp(b,X,'bgrey',3.2,.36,.18,1.62);cop(b,E,l,'bcop',1.58,.115,.04,.0);coil(b,X,1.62,{s:3.2,wires:[.14,.24]});solidRun(b,E,l,.16,2.2)},
 grey(b,X){const[E,l]=X;skin(b,X,'bgrw',0,1.62,.115);pierp(b,X,'bgrw',3.1,.36,.18,1.64);cop(b,E,l,'bcop',1.6,.115,.04,.0);coil(b,X,1.64,{s:3.1,wires:[.12,.24]});solidRun(b,E,l,.16,2.2)},
 creep(b,X){const[E,l]=X;skin(b,X,'bbuff',0,1.75,.115);pierp(b,X,'bbuff',3,.34,.17,1.78);cop(b,E,l,'bcop',1.74,.115,.05,.0);vine(X,1.8,{c:.92});solidRun(b,E,l,.16,2)},
 blue(b,X){const[E,l]=X;skin(b,X,'bbuff',0,1.15,.115);pierp(b,X,'bbuff',3,.34,.17,1.18);skin(b,[E,l,X[2]],'bblue',1.1,3.05,.03,{w:4});const n=Math.max(1,Math.round(l/2.6));for(let i=0;i<=n;i++){const u=i*l/n;b.b(E,'bbar',u-.03,u+.03,.03,.1,0,3.05)}for(const z of[1.35,2.8])b.b(E,'bbar',0,l,.03,.08,z,z+.05);solidRun(b,E,l,.16,3.1)},
 brown(b,X){const[E,l]=X;skin(b,X,'bbrn',0,2,.115);pierp(b,X,'bbrn',3.1,.36,.18,2.05);cop(b,E,l,'bdkc',2,.115,.05,.0);solidRun(b,E,l,.16,2.05)},
 brownc(b,X){const[E,l]=X;ST.brown(b,X);vine(X,2.05,{c:.6})},
 redc(b,X){const[E,l]=X,n=Math.max(1,Math.round(l/2.6)),w=l/n;skin(b,X,'bredp',0,1.8,.115,{w});cop(b,E,l,'bbufp',1.8,.12,.08,.04);vine(X,1.86,{c:.8});solidRun(b,E,l,.16,2)},
 redup(b,X){const[E,l]=X,n=Math.max(1,Math.round(l/2.6)),w=l/n;skin(b,X,'bredp',0,1.55,.115,{w});cop(b,E,l,'bbufp',1.55,.12,.07,.03);skin(b,X,'bbare',1.62,2.55,.11,{w:4});cop(b,E,l,'bcop',2.55,.115,.07,.04);vine(X,2.62,{c:.42});solidRun(b,E,l,.16,2.6)},
 redcoil(b,X){const[E,l]=X;skin(b,X,'bredb',0,1.85,.115);cop(b,E,l,'bcop',1.85,.115,.05,.02);coil(b,X,1.9,{s:3,wires:[.14,.26]});solidRun(b,E,l,.16,2.3)},
 west(b,X){const[E,l]=X;skin(b,X,'bwred',0,1.15,.13);cop(b,E,l,'bwredp',1.15,.13,.07,.03);fence(b,X,'brust',1.22,1.95,{s:.16,w:.016,rails:[1.3,1.74],bay:l/Math.max(1,Math.round(l/2.4)),post:.022});solidRun(b,E,l,.16,2)},
 westlow(b,X){const[E,l]=X;skin(b,X,'bwred',0,1.05,.13);cop(b,E,l,'bwredp',1.05,.13,.07,.03);solidRun(b,E,l,.16,1.15)},
 poly(b,X){const[E,l]=X;skin(b,X,'bpoly',0,1.15,.13);cop(b,E,l,'bcapp',1.15,.13,.05,.02);fence(b,X,'bbar',1.2,1.75,{s:.14,rails:[1.28,1.58],bay:l/Math.max(1,Math.round(l/2)),post:.022});solidRun(b,E,l,.16,1.8)}};
add('bwredp',S({color:0xa33a30}));
/* ---------- all runs; long ones in parts of 170 m, so that only what is in view gets drawn ---------- */
const END={south:[.4,1.98],arch:[.4,1.6,'bwredp'],cement:[.4,2.1],cream:[.4,1.85,'bcapp'],coil:[.4,1.7],grey:[.4,1.7],creep:[.4,1.85],blue:[.4,1.3],brown:[.42,2.12],brownc:[.42,2.12],redc:[.4,1.95,'bbufp'],redup:[.4,2.66,'bbufp'],redcoil:[.4,1.95,'bwredp'],rail:[.36,2.1]};
for(const r of P.RUNS){const l=len(r.a,r.b),k=Math.max(1,Math.ceil(l/170));for(let i=0;i<k;i++){const f=t=>[r.a[0]+(r.b[0]-r.a[0])*t,r.a[1]+(r.b[1]-r.a[1])*t],X=seg(f(i/k),f((i+1)/k)),b=new B();ST[r.s](b,X);const e=END[r.s];if(e)for(const u of[i?null:0,i===k-1?X[1]:null])if(u!==null){b.b(X[0],e[2]||'bcop',u-e[0]/2,u+e[0]/2,-e[0]/2,e[0]/2,0,e[1]);b.b(X[0],'bcop',u-e[0]/2-.04,u+e[0]/2+.04,-e[0]/2-.04,e[0]/2+.04,e[1],e[1]+.07)}b.done().put(root,W0,{n:'wall '+r.s})}}

/* ---------- steel gates with a crossed square, as at the west gate ---------- */
const leaf=(b,o,a,l,h,o2={})=>{const E=frame(o[0],o[1],a),m=o2.m||'bbrg',p=(u,z,v)=>[...E.at(u,v),z],n=Math.max(4,Math.round(l/.16)),strip=(u0,z0,u1,z1,w)=>{const d=Math.hypot(u1-u0,z1-z0),x=-(z1-z0)/d*w,y=(u1-u0)/d*w;for(const s of[-1,1]){const v=s*.028,Q=[p(u0+x,z0+y,v),p(u1+x,z1+y,v),p(u1-x,z1-y,v),p(u0-x,z0-y,v)];b.q(m,...(s<0?Q.reverse():Q))}};
 for(const[z,w]of[[.1,.07],[h*.27,.05],[h*.73,.05],[h-.07,.07]])b.b(E,m,0,l,-.03,.03,z,z+w);for(const u of[0,l-.07])b.b(E,m,u,u+.07,-.035,.035,.06,h);for(let k=1;k<n;k++){const u=k*l/n;b.b(E,m,u-.012,u+.012,-.012,.012,.12,h-.05)}
 if(o2.sheet)b.b(E,'bsheet',.05,l-.05,-.008,.008,.14,h-.08);if(!o2.plain){const c=l/2,q=Math.min(l*.3,h*.23);for(const[r,z]of[[q,h/2],[q*.5,h/2]]){strip(c-r,z-r,c+r,z-r,.028);strip(c-r,z+r,c+r,z+r,.028);strip(c-r,z-r,c-r,z+r,.028);strip(c+r,z-r,c+r,z+r,.028)}for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])strip(c+x*q*.5,h/2+y*q*.5,c+x*l*.42,h/2+y*h*.4,.024)}b.sb(E,0,l,-.05,.05,0,h)};
/* ---------- west gate ---------- */
{const b=new B(),{A,B:Z}=P.WG,[E,L]=seg(A,Z),H=2.3,post=(u,h=2.45)=>{b.bs(E,'bbar',u-.22,u+.22,-.22,.22,0,h);b.b(E,'bcop',u-.26,u+.26,-.26,.26,h,h+.07)},pt=(u,v=0)=>E.at(u,v);/* u south along the gate line, v into the campus */
 for(const u of[.35,6.3,11.6,17.35])post(u);
 leaf(b,pt(.62,.05),E.A+1.42,2.7,H,{sheet:1});leaf(b,pt(6.02,.05),E.A+PI-1.5,2.7,H,{sheet:1});leaf(b,pt(11.88,.05),E.A+1.5,2.7,H);leaf(b,pt(17.07,.05),E.A+PI-1.42,2.7,H);
 leaf(b,pt(6.55),E.A,1.05,H);leaf(b,pt(10.35),E.A,1.05,H);
 /* red hut with a tiled pyramid roof */const u0=7.65,u1=10.3,v0=-.5,v1=2.3;b.b(E,'bwredp',u0,u1,v0,v1,0,2.45);b.sb(E,u0,u1,v0,v1,0,2.6);b.b(E,'bcrr',u0-.05,u1+.05,v0-.05,v1+.05,0,.14);b.pic(E,'win',3,u0+.45,u1-.45,1,1.95,v0-.02);b.b(E,'bbar',u0+.4,u1-.4,v0-.06,v0-.02,.94,1);{const F=frame(...E.at(u1,v0),E.A+PI/2);b.pic(F,'brown',0,1.55,2.4,.05,2.05,-.02);b.pic(F,'win',1,.4,1.2,1,1.9,-.02);const R=frame(...E.at(u0,v1),E.A-PI/2);b.pic(R,'win',2,.7,2,1,1.9,-.02)}
 {const e=.5,z=2.45,t=3.35,c=[...E.at((u0+u1)/2,(v0+v1)/2),t],Q=[[u0-e,v0-e],[u1+e,v0-e],[u1+e,v1+e],[u0-e,v1+e]].map(p=>[...E.at(...p),z]);for(let i=0;i<4;i++)b.q('btile',Q[i],Q[(i+1)%4],c,c);b.f(E,'bcrr',RC(u0-e,u1+e,v0-e,v1+e),z-.02,false);b.b(E,'bcrr',u0-e,u1+e,v0-e,v1+e,z-.1,z)}
 /* kerbed island in front with a young tree */{const n=20,q=(i,k)=>[8.95+Math.cos(i/n*2*PI)*2.05*k,-2.75+Math.sin(i/n*2*PI)*1.55*k],Q=[...Array(n)].map((_,i)=>q(i,1)),I=[...Array(n)].map((_,i)=>q(i,.86));for(let i=0;i<n;i++){const j=(i+1)%n,p=(a,z)=>[...E.at(...a),z];const a=p(Q[i],0),c=p(Q[j],0);void I;b.kb(frame(a[0],a[1],Math.atan2(c[1]-a[1],c[0]-a[0])),'bkerb',0,Math.hypot(c[0]-a[0],c[1]-a[1]),0,.24,0,.28)}b.f(E,'hsoil',I,.24);b.so(E,Q,0,.28,{})}
 /* pale roof of 2026 over both lanes: outline from the map, height and posts estimated */
 if(P.roof){const z0=4.9,z1=5.35,R=P.roof.slice(),a=R.reduce((s,p,i)=>{const q=R[(i+1)%R.length];return s+p[0]*q[1]-q[0]*p[1]},0);if(a<0)R.reverse();b.f(F0,'bwroof',R,z1);b.f(F0,'bwroof',R,z0,false);R.forEach((p,i)=>{const q=R[(i+1)%R.length];b.q('bwroof',[...p,z0],[...q,z0],[...q,z1],[...p,z1])});for(const u of[.35,6.3,11.6,17.35])for(const v of[0,8.6]){if(v&&(u<1||u>17))continue;b.bs(E,'bwroof',u-.17,u+.17,v-.17,v+.17,v?0:2.45,z0)}for(const u of[3.3,14.5])for(const v of[2.4,6])b.b(E,'hlamp',u-.6,u+.6,v-.08,v+.08,z0-.06,z0-.01);LC.grLamps.push([...E.at(9,5),0])}
 b.done().put(root,W0,{n:'west gate'})}
/* ---------- polytechnic gate on the north side ---------- */
{const b=new B(),a=P.POLY.W[0],z=P.POLY.E.at(-1),[E,l]=seg(a,z);for(const u of[-.05,l+.05]){b.bs(E,'bcrr',u-.28,u+.28,-.28,.28,0,2.2);b.b(E,'bwredp',u-.3,u+.3,-.3,.3,1.9,2.02);b.b(E,'bcapp',u-.34,u+.34,-.34,.34,2.2,2.3)}leaf(b,E.at(.3,-.05),E.A-1.45,3.9,1.95,{m:'bbar',plain:1});leaf(b,E.at(l-.3,-.05),E.A+PI+1.45,3.9,1.95,{m:'bbar',plain:1});b.done().put(root,W0,{n:'north gate'})}
/* ---------- substation gate in the north-west ---------- */
{const b=new B(),[E,l]=seg(...P.SUB);for(const u of[0,l]){b.bs(E,'bcrr',u-.24,u+.24,-.24,.24,0,1.9);b.b(E,'bcapp',u-.29,u+.29,-.29,.29,1.9,1.98)}for(const s of[0,1])leaf(b,s?E.at(l-.28,.04):E.at(.28,.04),s?E.A+PI:E.A,l/2-.32,1.55,{m:'bmesh',plain:1});b.b(E,'bnote',.9,2.2,-.04,-.02,.62,.8);b.b(E,'bnote',3.6,4.9,-.04,-.02,.62,.8);b.done().put(root,W0,{n:'substation gate'})}
/* ---------- red door in the north wall, near x -150 ---------- */
{const Q=C.boundary,a=Q[20],z=Q[21],[E,l]=seg(a,z),u=(a[0]+150)/(a[0]-z[0])*l,b=new B();for(const s of[-.72,.72])b.b(E,'bwredp',u+s-.2,u+s+.2,-.24,.24,0,1.95);b.b(E,'bwredp',u-.92,u+.92,-.24,.24,1.75,1.98);b.b(E,'bdoor',u-.52,u+.52,-.2,.2,.05,1.75);for(let k=0;k<6;k++)b.b(E,'bwredp',u-.5,u+.5,-.215,-.2,.2+k*.27,.23+k*.27);b.done().put(root,W0,{n:'side door'})}
/* ---------- paving in front of the two gates ---------- */
{const m=(n,c,k)=>Object.assign(S({map:pic(512,512,g=>{const w=512/8,h=512/16;g.fillStyle=k;g.fillRect(0,0,512,512);for(let r=0;r<16;r++)for(let i=-1;i<8;i++){const d=(hs()-.5)*22,x=(i+(r&1)*.5)*w;g.fillStyle=`rgb(${c.map(v=>v+d|0)})`;g.fillRect(x+1,r*h+1,w-2,h-2);if(i<0&&r&1)g.fillRect(x+513,r*h+1,w-2,h-2)}for(let i=0;i<30;i++){const x=hs()*512,y=hs()*512,r=30+hs()*80,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'#a08a70');G.addColorStop(1,'rgba(160,138,112,0)');g.globalAlpha=.35;g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}g.globalAlpha=1})}),{name:n});
 for(const t of[MT])void t;const pv=m('west gate paving',[196,164,138],'#a08468');pv.map.wrapT=THREE.RepeatWrapping;flat(triPoly(P.apron),pv,-80.33,2.4);flat(triPoly(P.papron),pv,-80.33,2.4)}

/* ---------- repeated bars, one batch per colour and side ---------- */
{const G=new THREE.BoxGeometry(1,1,1),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),V=(x,y,z)=>new THREE.Vector3(x,y,z);G.translate(0,.5,0);for(const m in bars){const sec={};for(const q of bars[m])(sec[Math.round(q[0]/160)+'_'+Math.round(q[1]/160)]??=[]).push(q);for(const k in sec){const L=sec[k],o=new THREE.InstancedMesh(G,MT[m][0],L.length);L.forEach(([x,y,a,w,z,h,d],i)=>o.setMatrixAt(i,M.compose(V(x,z,-y),Q.setFromAxisAngle(Y,a),V(w,h,d))));o.computeBoundingSphere();o.castShadow=o.receiveShadow=true;o.name='boundary bars';root.add(o)}}}
/* ---------- creepers: clipped leaf cards over the top and down the street side ---------- */
{const lm=LC.gk.hedgeM.clone();lm.name='wall creeper leaves';lm.onBeforeCompile=LC.gk.hedgeM.onBeforeCompile;lm.color.multiplyScalar(2.1);const cards=(X,z,o)=>{const[E,l]=X,p=[],n=[],u=[],f=[hs()*6,hs()*6,hs()*6],cov=d=>.5+.28*Math.sin(d*.31+f[0])+.2*Math.sin(d*.83+f[1])+.14*Math.sin(d*2.1+f[2]),N=Math.round(l*(34+34*o.c)*o.c);
  for(let i=0;i<N;i++){const d=hs()*l,k=cov(d)-(1-o.c)*.62+(o.c-.6)*.5;if(k<.08)continue;const hang=clamp(k*1.9,.25,1.7),g=hs(),top=.12+k*.42;let v,h,nx,nz;if(g<.62){v=-.2-hs()*.14;h=z-hs()*hs()*hang;nx=-1;nz=.25}else if(g<.9){v=(hs()-.5)*.6;h=z+hs()*top;nx=v<0?-.5:.4;nz=.8}else{v=.2+hs()*.1;h=z-hs()*.5;nx=1;nz=.3}
   const c=E.at(d,v),a=E.at(0,0),e=E.at(0,nx),s=.16+hs()*.11,t=hs()*6.28,q=(hs()-.5)*1.8,A=[Math.cos(t)*s,0,Math.sin(t)*s],Bv=[-Math.sin(t)*Math.sin(q)*s,Math.cos(q)*s,Math.cos(t)*Math.sin(q)*s],K=(i,j)=>[c[0]+A[0]*i+Bv[0]*j,Math.max(.02,h+Bv[1]*j),-c[1]+A[2]*i+Bv[2]*j],Q=[K(-1,-1),K(1,-1),K(1,1),K(-1,1)],UV=[[0,0],[.5,0],[.5,.5],[0,.5]],r=[hs()<.5?0:.5,hs()<.5?0:.5];for(const j of[0,1,2,0,2,3]){p.push(...Q[j]);n.push(e[0]-a[0],nz+.3,-(e[1]-a[1]));u.push(UV[j][0]+r[0],UV[j][1]+r[1])}}
  if(!p.length)return;const g=new THREE.BufferGeometry();for(const[k,a,s]of[['position',p,3],['normal',n,3],['uv',u,2]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,s));const m=new THREE.Mesh(g,lm);m.name='wall creepers';m.receiveShadow=true;m.castShadow=false;root.add(m)};
 for(const v of vines)cards(...v)}
/* ---------- viewing spots, all from the street ---------- */
const at=(i,x,o,look=26)=>{const a=C.boundary[i],z=C.boundary[(i+1)%C.boundary.length],[E,l]=seg(a,z),k=Math.abs(z[0]-a[0])>Math.abs(z[1]-a[1])?0:1,u=(x-a[k])/(z[k]-a[k])*l;return[E.at(u,-o),E.at(u+look,-.2)]};
for(const[t,i,x,o,q]of[['Boundary: Bhadson Road, red arched wall',7,-140,6.5],['Boundary: Bhadson Road, railing',15,215,6],['Boundary: Ablowal Road, cream wall',16,560,6],['Boundary: Ablowal Road, barbed wire',17,330,6],['Boundary: Ablowal Road, creepers',20,-345,6.5],['Boundary: blue sheets, north-west corner',20,-640,6.5],['Boundary: west side, red wall with raised brick',33,-235,6],['Boundary: south wall',0,30,7]]){const[p,z]=at(i,x,o,q);pl(t,W0,p,z)}
pl('North gate, polytechnic side',W0,[202,403.5],[201.6,380]);
};
