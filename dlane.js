/* D Block front, the walking and cycling lanes along it, the plaza under the tall gate, the lawn path east of the library and the walk past F Block (December 2026).
   Metres. Q frame of blocks.js: u east along the blocks, v north. T frame of the tall gate (avenue.js): u east, v north, origin in the middle of the gate.
   Sources: the user's clips of 28 December 2026
     5 the whole lane from the F Block end to the pergola in front of D Block (positions along it from walking time, about 2 m); 1 to 4 F Block end and walk to ELC;
     41 and 42 plaza and gate (four frames fitted together with data/vlog/fit41.py: six pairs of blades 8.2 m apart, bands, beds, lamps, low block); 43 substation; 6 and 7 lawn path east of the library.
     The red sheeting with its props along Mechanical, the green net at the substation and the fence frames are building work: left out, the place is drawn finished (user's rule).
     Widths of the lanes: estimated from the clip against the 2026 satellite view. Rooms behind D Block's west part are closed. */
(()=>{
const RC=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]],BP=window.BLOCKS_PLAN,Q=BP.at,T=window.AVENUE_PLAN.T,inp=(x,y,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
const V={w0:132.3,w1:135.2,t0:135.35,t1:138.95,b1:142.4,r:145.6,rw:6.2},U0=-8,U1=150;/* walk, red track, planted belt, road to the north; ends of the lanes */
const q=P=>P.map(p=>Q(...p)),t=P=>P.map(p=>T.at(...p));
/* walk from F Block to ELC beside the ring road */const FW=[[626.6,-2.4],[628.2,-14],[630.4,-25.6],[634.6,-38],[640.2,-53.4],[643.2,-60.4]];
const LP=[[419.8,-29],[418.7,-22],[412.8,22],[407,61]];/* lawn path */
window.DLANE_PLAN={V,U0,U1,FW,LP,Q,T,
 LOW:RC(-17.9,-2.72,104,118),MAIN:RC(-2.7,55,103.8,118),ANX:RC(55.02,69,104,118.05),SUB:RC(-9.5,15.3,75.8,94.5),
 RAMP:[[129.3,123.2],[129.3,124.7],[128.4,126.2],[126.2,127.1],[123,127.3],[119.4,126.9]],LAND:[126.8,136,118.9,123.2],
 keep:[],pave:[],clear:[],trees:[],shrubs:[],
 patch(C){const n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),R=C.roads,has=(r,p)=>r.p.some(z=>n(z,p)<1),find=(k,p)=>{const r=R.find(r=>r.k===k&&has(r,p));if(!r)console.warn('dlane: road not found',k,p);return r};
  /* the southern lane is now the walk and the red track; the lane beside Mechanical stays a road and ends at the bollards of the plaza */
  const old=R.filter(r=>r.s==='conc'&&n(r.p[0],[419.5,-31])<1),N=old.find(r=>r.w<7),S=old.find(r=>r.w>8),a=find('service',[394.3,-33.9]);R.splice(R.indexOf(S),1);
  N.w=V.rw;N.p=[Q(-4.4,V.r),Q(158,V.r),...N.p.slice(N.p.findIndex(p=>p[0]>600))];
  a.k='footway';a.own=a.nl=1;a.w=4;a.p=[[381,-35.6],Q(-12,V.r),[419.5,-31]];
  const X=[U0,20,55,72,90,120,U1];R.push({k:'cycleway',w:3.6,own:1,p:[[381,-35.6],T.at(24,22),...X.map(u=>Q(u,(V.t0+V.t1)/2)),Q(156.5,V.t0)]},{k:'footway',w:2.9,own:1,p:[T.at(8.2,22),T.at(24,18),...X.map(u=>Q(u,(V.w0+V.w1)/2)),Q(156.5,V.t0)]},{k:'footway',w:3,own:1,p:[Q(72,V.w0+1),Q(72,122),Q(71.5,113)]});
  const f=find('footway',[593,-13.6]);f.p[0]=Q(156.5,V.t0);
  const e=find('footway',[639.5,-42.2]);{const i=e.p.findIndex(p=>n(p,[646.1,-62.9])<1);R.push({k:'footway',w:2,p:e.p.slice(i)});e.p=[[625.8,-1.9],...FW,[646.1,-62.9]];e.own=1;e.w=2.7}
  /* buildings: low block at the west end and the annex, substation, west part of D higher */
  C.buildings.push({n:'Civil Engineering',o:q(this.LOW),h:[],l:1,s:'blocks'},{n:'',o:q(this.ANX),h:[],l:1,s:'blocks'});for(const p of[[409.4,-80.1],[430.2,-96.5]]){const b=C.buildings.find(b=>!b.n&&n(b.o[0],p)<.5);if(b)b.s='blocks';else console.warn('dlane: building not found',p)}
  this.PLAZA=t([[-23.6,-9.6],[22,-9.6],[22.2,5.4],[33,5.4],[33,37],[-23.6,37]]);this.YARD=q(RC(U0,150,118,V.b1));this.EAST=q([[150,129],[150,142.4],[162,142.4],[170,139.5],[186.5,138.6],[186.5,133.4],[168,131.6]]);
  const band=(L,h)=>{const a=[],b=[];L.forEach((p,i)=>{const s=L[Math.max(0,i-1)],e=L[Math.min(L.length-1,i+1)],l=n(s,e),x=-(e[1]-s[1])/l*h,y=(e[0]-s[0])/l*h;a.push([p[0]+x,p[1]+y]);b.unshift([p[0]-x,p[1]-y])});return[...a,...b]};
  this.pave=[this.PLAZA,this.YARD,this.EAST,band(FW,1.6),q(RC(66,76,105,119)),q(RC(-18,U0,118,132))];this.clear=[t([[-24,-26],[24,-26],[36,-10],[36,38],[-24,38]]),q(RC(-20,166,118.3,149.2)),q(RC(55,75,103,120)),this.EAST,band(FW,3.6),q(RC(-19,16,75,131)),q(RC(116,150,118,133))];
  const mine=(x,y)=>this.clear.some(P=>inp(x,y,P));for(const k in window)if(/_PLAN$/.test(k)&&window[k]!==this&&Array.isArray(window[k]?.trees)){const L=window[k].trees;for(let i=L.length-1;i>=0;i--)if(mine(L[i][0],L[i][1])&&!(k==='AVENUE_PLAN'&&n(L[i],window.AVENUE_PLAN.ISLE[0])<.1))L.splice(i,1)}
  for(const k of['BLOCKS_PLAN','GROUNDS_PLAN','LANDMARKS_PLAN']){const L=window[k].shrubs||[];for(let i=L.length-1;i>=0;i--)if(mine(L[i][0],L[i][1]))L.splice(i,1)}
  /* tall straight trees in the belt, small ones in the squares and gardens, two old mangoes by the hall and in the plaza beds */
  const Z=[];for(let u=3,i=0;u<148;u+=5.6,i++)Z.push([...Q(u+(i*7%5)*.25,140.95),.8+(i*5%4)*.07,1]);
  for(const[u,v,s,k]of[[93.5,123.4,.72,0],[97.6,126.6,.66,0],[78.4,130.4,.6,0],[144.4,128.4,.26,0],[138.4,130.2,.26,0],[130.6,130.2,.3,0],[123.6,130.4,.34,0],[84.6,131,.28,0],[73.6,128.2,.24,0],[70.2,125.2,.24,0],[72.6,121.4,.22,0],[29,130,.3,0],[22.4,129.8,.34,0],[16,125.6,.3,0],[11.5,130,.26,0],[4.6,126.8,.3,0],[-1.6,130.2,.28,0],[-6,124,.24,0],[20.4,124.4,.28,0]])Z.push([...Q(u,v),s,k]);
  for(const[u,v,s,k]of[[-.9,13.8,.42,0],[-3.4,19,.4,0],[0,4.8,.72,0],[-10.2,16,.8,0],[16.6,-14.6,.34,0],[-17,-14,.62,0],[-20,-19,.6,0],[-9,-23.4,.6,0]])Z.push([...T.at(u,v),s,k]);
  for(let i=0;i<9;i++){const a=FW[Math.min(4,i*5/9|0)],b=FW[Math.min(5,(i*5/9|0)+1)],h=i*5/9%1,l=n(a,b),x=(b[1]-a[1])/l*-2.1,y=(b[0]-a[0])/l*2.1;Z.push([a[0]+(b[0]-a[0])*h+x*-1*-1,a[1]+(b[1]-a[1])*h+y,.24,0])}
  this.trees=Z;return this}};
})();

window.DLANE=ctx=>{const P=window.DLANE_PLAN,{THREE,LC,C,T:TX,solid,flat,triPoly,tex,canvas,world}=ctx,U=LC.hk,{B,MT,frame,RC,mkT,pl}=U,{V,U0,U1,FW,LP}=P,PI=Math.PI,H2=PI/2;
const F=frame(...P.Q(0,0),.129),E=frame(...P.T.at(0,0),.121),W0=frame(0,0,0),root=new THREE.Group();root.name='D Block lanes';world.add(root);let b=new B(),seed=77;const hs=()=>(seed=seed*16807%2147483647)/2147483647;
const S=o=>new THREE.MeshStandardMaterial({roughness:.88,...o}),add=(k,m,s=1)=>{m.name='dl '+k;MT[k]=[m,s]};
const pic=(w,h,f,rot=0)=>{const[c,g]=canvas(w,h);f(g,w,h);const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.rotation=rot;return t},grit=(g,w,h,k,al)=>{for(let i=0;i<k;i++){g.globalAlpha=al*hs();g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*w,hs()*h,1+hs()*2,1+hs()*2)}g.globalAlpha=1};
const rgb=(c,d)=>`rgb(${c.map(v=>v+d|0)})`,grid=(cs,j,nx,ny,o={})=>g=>{g.fillStyle=j;g.fillRect(0,0,512,512);const w=512/nx,h=512/ny,e=o.e||1.5;for(let r=0;r<ny;r++)for(let i=o.bond?-1:0;i<nx;i++){const c=cs[hs()*cs.length|0],k=(hs()-.5)*(o.d??16),x=(i+(o.bond&&r&1?.5:0))*w;g.fillStyle=rgb(c,k);g.fillRect(x+e,r*h+e,w-2*e,h-2*e);if(i<0&&r&1)g.fillRect(x+512+e,r*h+e,w-2*e,h-2*e)}grit(g,512,512,o.n||7000,o.a||.14)};
/* washed gravel in resin colours, cast in slabs of about 2.4 by 1.6 m */
const gravel=(base,dots)=>g=>{g.fillStyle=base;g.fillRect(0,0,1024,1024);for(let i=0;i<42000;i++){g.fillStyle=dots[i%dots.length];g.globalAlpha=.55+.45*hs();g.beginPath();g.ellipse(hs()*1024,hs()*1024,1.2+hs()*2.6,1+hs()*1.8,hs()*3,0,7);g.fill()}g.globalAlpha=1;for(let k=0;k<26;k++){const x=hs()*1024,y=hs()*1024,r=60+hs()*170,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,hs()<.5?'rgba(90,55,35,.10)':'rgba(255,240,215,.10)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}g.strokeStyle='rgba(74,50,36,.75)';g.lineWidth=3;for(let r=0;r<3;r++){g.beginPath();g.moveTo(0,r*341+170);g.lineTo(1024,r*341+170);g.stroke();for(let i=0;i<2;i++){const x=(i*512+r*190)%1024;g.beginPath();g.moveTo(x,r*341+170);g.lineTo(x,r*341+511);g.stroke();if(r===2){g.beginPath();g.moveTo(x,0);g.lineTo(x,170);g.stroke()}}}};
const GOLD=['#c4ab8e','#a98c70','#8f7259','#d6c4aa','#75604f','#b79a7c'],R=.129;
const FL={conc:[S({map:pic(1024,1024,g=>{g.fillStyle='#a9a79c';g.fillRect(0,0,1024,1024);for(let k=0;k<60;k++){const x=hs()*1024,y=hs()*1024,r=50+hs()*200,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,hs()<.55?'rgba(70,68,60,.13)':'rgba(255,255,245,.10)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}g.strokeStyle='rgba(70,66,58,.45)';g.lineWidth=2;g.strokeRect(0,0,1024,1024);grit(g,1024,1024,14000,.12)},R)}),8],
 gold:[S({map:pic(1024,1024,gravel('#a08468',GOLD),R),color:0xf0e2d2}),4.8],ochre:[S({map:pic(1024,1024,gravel('#ab8a62',GOLD),R),color:0xf6e4c8}),4.8],
 pebble:[S({map:pic(512,512,g=>{g.fillStyle='#5f6462';g.fillRect(0,0,512,512);for(let i=0;i<9000;i++){const k=84+hs()*70;g.fillStyle=`rgb(${k|0},${k*1.02|0},${k|0})`;g.beginPath();g.ellipse(hs()*512,hs()*512,2+hs()*3,1.5+hs()*2,hs()*3,0,7);g.fill()}},R)}),2.4],
 blue:[S({map:pic(512,512,grid([[134,142,146],[118,127,133],[150,156,158],[127,134,136]],'#7b8386',2,4,{bond:1,d:14,a:.1,e:.8}),R),roughness:.55}),2.4],pale:[S({map:pic(512,512,grid([[176,178,174],[188,188,182],[168,171,168]],'#8f928f',2,4,{bond:1,d:8,a:.08}),R),roughness:.6}),2.4],
 pav:[S({map:pic(1024,1024,g=>{g.save();g.scale(2,2);grid([[150,141,128],[139,130,118],[160,151,137],[144,137,127]],'#565049',10,10,{e:1.9,d:14,n:9000})(g);g.restore()},R)}),3],dark:[S({map:pic(512,512,grid([[84,86,90],[74,76,81],[92,93,96]],'#55565a',10,10,{e:1.2,d:8}),R)}),3],brick:[S({map:pic(512,512,grid([[176,82,66],[162,72,58],[186,94,76]],'#7d4437',20,4,{e:1.5,d:16}),R)}),2],
 red:[S({map:pic(1024,1024,g=>{g.fillStyle='#cf4f5d';g.fillRect(0,0,1024,1024);for(let k=0;k<40;k++){const x=hs()*1024,y=hs()*1024,r=60+hs()*180;for(const d of[-1024,0]){const q=g.createRadialGradient(x+d,y,0,x+d,y,r);q.addColorStop(0,hs()<.5?'rgba(150,40,48,.12)':'rgba(255,200,190,.12)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x+d-r,y-r,2*r,2*r)}}for(let i=0;i<90;i++){g.globalAlpha=.05;g.strokeStyle=i&1?'#7d2a2e':'#f7c9c4';g.lineWidth=2+hs()*8;g.beginPath();const y=hs()*1024;g.moveTo(0,y);g.lineTo(1024,y);g.stroke()}g.globalAlpha=.5;g.strokeStyle='#8f3a40';g.lineWidth=2;g.beginPath();g.moveTo(512,0);g.lineTo(512,1024);g.stroke();g.globalAlpha=1;grit(g,1024,1024,16000,.1)},R),roughness:.8}),7.2],
 lawn:[S({map:TX.lawn||TX.grass,color:0xe4f4cc}),6],cem:[S({color:0xb9b4a6}),1],white:[S({color:0xefe9da}),1],soil:[S({map:TX.dirt,color:0x957a62}),3],tact:[S({map:pic(256,256,g=>{g.fillStyle='#dcb04a';g.fillRect(0,0,256,256);for(let i=0;i<4;i++){g.fillStyle='#eccb74';g.fillRect(0,i*64+14,256,30);g.fillStyle='#b58a30';g.fillRect(0,i*64+44,256,4)}g.strokeStyle='#96702a';g.strokeRect(0,0,256,256)},R)}),.6]};
const PA={},ORD=Object.keys(FL),put=(k,T)=>{const A=PA[k]??=[];for(let i=0;i<T.length;i+=3){const[a,c,d]=[T[i],T[i+1],T[i+2]];(c[0]-a[0])*(d[1]-a[1])-(c[1]-a[1])*(d[0]-a[0])<0?A.push(a,d,c):A.push(a,c,d)}},py=(k,G,L)=>put(k,triPoly(L.map(p=>G.at(...p)),[])),rc=(k,G,...a)=>py(k,G,RC(...a));
/* ---------- small parts ---------- */
add('dgran',S({map:pic(256,256,g=>{g.fillStyle='#b9b8b2';g.fillRect(0,0,256,256);for(let i=0;i<5200;i++){const k=120+hs()*120|0;g.fillStyle=`rgb(${k},${k},${k-4})`;g.fillRect(hs()*256,hs()*256,1.5+hs()*2,1.5+hs()*2)}}),roughness:.7}),.9);add('dblk',S({color:0x2c2d2f,roughness:.75}));add('dfoot',S({color:0x3b3a37}));add('dkerb',S({color:0xbfc0bb}));add('dbw',MT.avk?.[0]||S({color:0xd8d4c8}));add('dhead',S({color:0xfff3d8,emissive:0xffd9a0,emissiveIntensity:0}));{const m=MT.dhead[0],d=LC.day;LC.day=(a,n)=>{d(a,n);m.emissiveIntensity=2.6*n}}
const stone=(tone,o)=>S({map:pic(512,512,g=>{g.fillStyle=tone;g.fillRect(0,0,512,512);for(let k=0;k<26;k++){const x=hs()*512,y=hs()*512,r=40+hs()*120,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,hs()<.5?'rgba(110,90,60,.07)':'rgba(255,255,255,.08)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}grit(g,512,512,6000,.07)}),...o});
add('dcream',stone('#e3c995'),4);add('dcrm2',stone('#d8b97f'),4);add('dterr',stone('#a8442f'),2);add('dgrey',stone('#c9c5ba'),4);add('dshut',S({map:pic(64,256,g=>{for(let i=0;i<16;i++){g.fillStyle='#8d8b88';g.fillRect(0,i*16,64,16);g.fillStyle='#a5a3a0';g.fillRect(0,i*16+2,64,6);g.fillStyle='#6b6967';g.fillRect(0,i*16+14,64,2)}})}),1.6);add('dglass',S({color:0x2b3438,roughness:.12,metalness:.35}));add('dfr',S({color:0xcfd0cd,roughness:.5}));add('dac',S({color:0xe6e4dd,roughness:.5}));add('ddoor',S({color:0xa9aba8,roughness:.5}));
/* granite seat walls: pieces of about 2 m side by side */const seat=(G,u0,u1,v0,v1,h=.46)=>{const t=v1-v0>u1-u0,l=t?v1-v0:u1-u0,w=t?u1-u0:v1-v0,k=Math.max(1,Math.round(l/2));for(let i=0;i<k;i++){const m=(i+.5)/k;PROP.at(G,'S6',t?(u0+u1)/2:u0+l*m,t?v0+l*m:(v0+v1)/2,t?H2:0,{sx:l/k/2,sz:w/.45,h})}b.sb(G,u0,u1,v0,v1,0,h)},cube=(G,u,v)=>{PROP.at(G,'B4',u,v,0,{sx:.66,sz:1.46,h:.5});b.sb(G,u-.33,u+.33,v-.33,v+.33,0,.5)};
const edge=(G,u0,u1,v0,v1,m='dkerb',h=.09,w=.14)=>{const st=(A,l)=>b.kb(A,m==='dkerb'?'kcc':m,0,l,0,w,0,h,{step:1});st(G.sub(u0-w,v0-w,0),u1-u0+2*w);st(G.sub(u0-w,v1,0),u1-u0+2*w);st(G.sub(u0,v0,Math.PI/2),v1-v0);st(G.sub(u1+w,v0,Math.PI/2),v1-v0)};
const leaf=(()=>{const M={};return(rows,balls,name,col)=>{if(!rows.length&&!balls.length)return;LC.leafy(rows,balls,name);const m=world.children.at(-1);if(col)m.material=M[col.toString()]??=(()=>{const h=LC.gk.hedgeM,c=h.clone();c.onBeforeCompile=h.onBeforeCompile;c.customProgramCacheKey=h.customProgramCacheKey;Array.isArray(col)?c.color.setRGB(...col):c.color.set(col);return c})()}})();
LC.pv={FL,leaf,pic,S};/* ground surfaces, shared with gfront.js */
const BL={g:[],y:[],p:[],l:[]},RW={g:[],y:[],p:[],l:[]},ball=(k,G,u,v,z,r)=>BL[k].push([...G.at(u,v),z,r]),row=(k,G,u0,v0,u1,v1,h,w)=>RW[k].push([G.at(u0,v0).slice(0,2),G.at(u1,v1).slice(0,2),h,w]);
/* square bed with a pale stone rim and low bushes */
const sq=(G,u,v,h=.95,k='y',n=5)=>{rc('soil',G,u-h,u+h,v-h,v+h);edge(G,u-h,u+h,v-h,v+h);for(let i=0;i<n;i++){const a=i/n*6.283+u;ball(k,G,u+Math.cos(a)*h*.58,v+Math.sin(a)*h*.58,.2,.3)}};
const lamp=(G,u,v)=>{const[x,y]=G.at(u,v);PROP('L1',x,y,G.A,{h:3.85});b.sb(G,u-.1,u+.1,v-.1,v+.1,0,3.6);LC.gk.lamps.push([x,y,G.A])};
const boll=(G,u,v)=>{PROP.at(G,'P1',u,v,u*5,{h:.94,s:1.05});b.sb(G,u-.12,u+.12,v-.12,v+.12,0,.94)};
const tufts=(G,u0,u1,v0,v1,d,h,m='hleaf')=>{const n=(u1-u0)*(v1-v0)*d|0;for(let i=0;i<n;i++){const[x,y]=G.at(u0+hs()*(u1-u0),v0+hs()*(v1-v0));for(let k=0;k<4;k++){const K=frame(x,y,hs()*6.28),g=h*(.65+hs()*.6);b.q(m,[...K.at(0,-.018),0],[...K.at(0,.018),0],[...K.at(.1,.012),g*.75],[...K.at(.24,0),g]);b.q(m,[...K.at(0,.018),0],[...K.at(0,-.018),0],[...K.at(.24,0),g],[...K.at(.1,.012),g*.75])}}};

/* ================================================== lanes ================================================== */
const{w0,w1,t0,t1,b1}=V;
rc('pav',F,U0,U1,w0,w1);rc('brick',F,U0,U1,w1-.42,w1);rc('brick',F,U0,U1,w0+.1,w0+.24);rc('cem',F,U0,U1,w1,t0);rc('cem',F,U0,U1,w0-.1,w0+.06);
for(let u=U0+4;u<U1-2;u+=7.4){rc('dark',F,u,u+.75,w0+.24,w1-.42);for(const e of[u-.14,u+.75])rc('brick',F,e,e+.14,w0+.24,w1-.42)}
rc('red',F,U0,U1,t0,t1);for(const v of[t0,t1-.12])rc('white',F,U0,U1,v,v+.12);rc('cem',F,U0,U1,t1,t1+.1);for(let u=U0+1;u<U1-1.5;u+=3)rc('white',F,u,u+1.05,(t0+t1)/2-.06,(t0+t1)/2+.06);
/* perforated drain covers */for(const[u,v]of[[134,133.4],[111.5,133.2],[104,133.6],[71.5,133],[63,133.5],[47,133.3],[40.5,133.2],[87,137.9],[24,133.4]]){b.b(F,'dkerb',u-.55,u+.55,v-.45,v+.45,0,.012);for(let i=0;i<4;i++)for(let j=0;j<2;j++)b.cyl(F,'dfoot',u-.33+i*.22,v-.14+j*.28,.035,.035,.012,.015,6)}
/* belt between the red track and the road: purple hedge at the east, lime strap leaves in the middle, dark low bushes near the gate; gravel gaps at crossings */
const GAP=[[-3,-1.5],[36.5,39],[86,88.5],[104,106.5],[133,138.5]],inG=u=>GAP.some(([a,c])=>u>a-.6&&u<c+.6);rc('soil',F,U0+2,U1,t1+.1,b1);for(const[a,c]of GAP)rc('gold',F,a,c,t1+.1,b1);
{let a=U0+2;for(const[s,e]of[...GAP,[U1,U1]]){for(let u=a+.5;u<s-.6;u+=6.4){const z=Math.min(s-.4,u+5.7),k=u>88?'p':u>39?'y':'p';row(k,F,u,t1+.62,z,t1+.62,u>39&&u<88?.24:.36,.86)}for(let u=a+.8;u<s-.5;u+=1.05)if(Math.abs(((u-3)%5.6+5.6)%5.6-.3)>.55)ball('g',F,u,b1-.95+(hs()-.5)*.9,.3,.34+hs()*.2);a=e}}
for(let u=U0+2,k=1;u<U1-.05;u+=.8,k++)b.kb(F,k&1?'kbk':'kwh',u,Math.min(U1,u+.8),b1-.17,b1,0,.18);
for(let u=6;u<U1;u+=16.8)if(!inG(u))lamp(F,u,b1-.45);
/* granite posts at the plaza end, across the lanes and the road */for(let v=125.6;v<149.4;v+=1.55)boll(F,U0-.7,v);
/* gravel field with grey strips where the lanes meet the walk from F Block */
put('gold',triPoly(P.EAST,[]));for(let u=U1+1;u<186;u+=2.05){const z=P.EAST;const c=u<162?[u,129.4+(u-150)*.05,142.4]:u<170?[u,131.2,142.4-(u-162)*.36]:[u,131.8+(u-168)*.09,139.5-(u-170)*.055];void z;rc('blue',F,c[0],c[0]+.22,c[1]+.4,c[2]-.1)}rc('blue',F,U1-.02,U1+.3,129.4,142.4);

/* ================================================== south side of the lanes, from the F Block end to the gate ================================================== */
rc('conc',F,U0,U1,118.1,w0-.1);
/* lawn with a stone line */rc('lawn',F,141.4,U1,119.4,w0-.1);rc('blue',F,140.8,141.4,119.4,w0-.1);
/* court at the curved stair: dark pebble floor, planters with long seats */
rc('pebble',F,117,140.8,119,w0-.1);for(const v of[127.8,131.6])rc('blue',F,117,140.8,v,v+.6);
for(const[a,c]of[[128.4,136.6],[121.2,126.6]]){rc('soil',F,a,c,129,131.5);seat(F,a,c-1.6,128.45,129);PROP.at(F,'S6b',a-.275,128.725,-H2,{s:.55/.45,h:.46});b.sb(F,a-.55,a,128.45,129,0,.46);seat(F,a-.55,a,129,131.2);for(let u=a+.6;u<c-.3;u+=.85)for(const v of[129.6,130.5,131.1])ball('g',F,u+(hs()-.5)*.3,v,.26,.36)}for(const[u,v]of[[138.6,128.9],[138.7,130.6],[118.7,130.8]])cube(F,u,v);
/* shaded court with the first pergola */
rc('pebble',F,92.5,117,119,w0-.1);for(const u of[92.5,101,109,116.4])rc('blue',F,u,u+.6,119,w0-.1);for(const v of[126.2,131.6])rc('blue',F,92.5,117,v,v+.6);
rc('soil',F,93.2,100.2,119.4,125.6);edge(F,93.2,100.2,119.4,125.6);rc('soil',F,102.4,108,119.6,123.4);edge(F,102.4,108,119.6,123.4);tufts(F,93.4,100,119.6,125.4,3.4,.7);tufts(F,102.6,107.8,119.8,123.2,3.4,.8);for(let u=93.8;u<108;u+=1.05)if(u<100||u>102.8)ball('g',F,u,120.2+hs()*2.4,.3,.36+hs()*.14);for(const[u,v]of[[102.6,125.2],[104.6,125.4],[99.4,128.2],[101.4,128.9]])cube(F,u,v);
/* pergola: dark steel posts and beams, sloping slats, seats between the posts */
const pergola=(u0,u1,v0,v1)=>{const n=3;for(const v of[v0,v1])for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n;b.bs(F,'dblk',u-.12,u+.12,v-.12,v+.12,0,2.7);b.b(F,'dfoot',u-.2,u+.2,v-.2,v+.2,0,.1);b.b(F,'dblk',u-.17,u+.17,v-.17,v+.17,2.5,2.62)}for(const v of[v0,v1])b.b(F,'dblk',u0-.5,u1+.5,v-.08,v+.08,2.7,2.94);const p=(u,v,z)=>[...F.at(u,v),z];for(let u=u0-.45;u<u1+.5;u+=.3){const a=v0-.75,c=v1+.75;for(const[x,e]of[[u,1],[u+.05,-1]]){const A=[p(x,a,2.95),p(x,c,2.95),p(x,c,3.17),p(x,a,3.17)];if(e>0)A.reverse();b.q('dblk',...A)}b.q('dblk',p(u,a,3.17),p(u+.05,a,3.17),p(u+.05,c,3.17),p(u,c,3.17));b.q('dblk',p(u,c,2.95),p(u+.05,c,2.95),p(u+.05,a,2.95),p(u,a,2.95));b.q('dblk',p(u,a,2.95),p(u+.05,a,2.95),p(u+.05,a,3.17),p(u,a,3.17));b.q('dblk',p(u+.05,c,2.95),p(u,c,2.95),p(u,c,3.17),p(u+.05,c,3.17))}b.so(F,RC(u0-.45,u1+.5,v0-.75,v1+.75),2.7,3.17);const w=(u1-u0)/n;for(let i=0;i<n;i++)seat(F,u0+i*w+.3,u0+(i+1)*w-.3,v0-.26,v0+.26);seat(F,u0+.3,u0+w-.3,v1-.26,v1+.26)};
pergola(108.4,115,128.3,131);pergola(29.6,37.4,124.9,127.8);
/* gravel court between the lecture hall and the annex, with trees in square beds, on through the passage to the roofed corridor */
{const L=[[92.4,w0-.1],[67.6,w0-.1],[67.6,118.05],[69.1,118.05],[69.1,112.4],[75.9,112.4],[75.9,117],[79,122.6],[86.5,130],[88.8,125],[92.4,118.6]];py('gold',F,L)}
for(const[u,v,h]of[[84.6,131,.62],[78.4,130.4,.75],[73.6,128.2,.95],[70.2,125.2,.95],[72.6,121.4,.9]])sq(F,u,v,h);for(const[a,c,d,e]of[[71.2,72.7,126,127.2],[70.8,71.7,122.4,124.2],[72.1,72.9,112.6,120.4]])rc('pale',F,a,c,d,e);
/* recharge well board and its covers */{const G=F.sub(81.9,130.6,PI);for(const u of[-.5,.5])b.cyl(G,'dfr',u,0,.025,.025,0,1.25,6);b.b(G,'dblk',-.56,.56,-.02,.02,.68,1.3);U.label(root,G,0,-.035,.99,1.06,.54,U.words('#f1efe8','#1c4a3c',['RECHARGE',.32,.3],['WELL',.7,.3]));U.label(root,G.sub(0,0,PI),0,-.035,.99,1.06,.54,U.words('#f1efe8','#1c4a3c',['RECHARGE',.32,.3],['WELL',.7,.3]));b.sb(G,-.55,.55,-.05,.05,0,1.3)}
for(const[u,v]of[[80.4,131.2],[75.6,130.6]])b.b(F,'dkerb',u-.6,u+.6,v-.45,v+.45,0,.014);
/* car charger by the hall */{const G=F.sub(76.7,121.6,-1.05);b.b(G,'dfr',-.3,.3,-.2,.2,.12,1.75);b.b(G,'hblk',-.32,.32,-.22,.22,0,.12);b.b(G,'hblk',-.2,.2,-.215,-.2,1.2,1.5);b.b(G,'hleaf',-.3,.3,-.205,-.2,.4,.7);b.sb(G,-.32,.32,-.22,.22,0,1.75)}
/* row of stone cubes, then the open concrete yard */for(let i=0;i<10;i++)cube(F,66.9,120.4+i*1.22);
rc('gold',F,39,42.4,119.3,w0-.1);
/* garden in front of D Block: lawn, grey stone bands, dark pebble panels, beds with long seats */
rc('lawn',F,1,39,119.3,123.6);rc('pale',F,U0,39,123.6,w0-.1);
for(const[a,c]of[[31.2,38],[24.2,30],[13.4,20.2],[1.6,8.2]])rc('pebble',F,a,c,128.8,131.2);for(const[a,c,d,e]of[[24.4,28.6,124.3,127.9],[1,6,124.4,127.8],[-7,-.4,127,131.2]])rc('gold',F,a,c,d,e);
sq(F,29,130,.7,'p');for(const[a,c,d,e,k]of[[20.4,24,128.3,131.2,'g'],[14.4,17.8,124.2,127.2,'g'],[18.8,22,123,125.8,'g'],[9.4,13,128.6,131.4,'g'],[2.8,6.4,125.3,128.2,'g'],[-3.4,.2,128.8,131.4,'g'],[-7.4,-4.4,122.4,125.4,'g']]){rc('soil',F,a,c,d,e);edge(F,a,c,d,e);for(let u=a+.5;u<c-.2;u+=.85)for(let v=d+.5;v<e-.2;v+=.9)ball(k,F,u+(hs()-.5)*.3,v+(hs()-.5)*.3,.26,.34+hs()*.1)}
seat(F,14.3,17.9,123.5,124.05);seat(F,13.7,14.25,123.5,127);seat(F,2.6,6.6,124.6,125.15);seat(F,-7.8,-4.2,125.55,126.1);seat(F,24.6,28.4,123.75,124.3);
/* stepped stone blocks */for(const[a,c,d,e,h]of[[8.4,11.6,125.2,127.6,.36],[8.9,11.1,125.6,127.2,.72],[6.9,8.4,126.2,127.6,.36]])b.bs(F,'dgran',a,c,d,e,0,h);
/* foot of the walls: a planted strip with frangipani and dark shrubs */rc('soil',F,-17.6,54.6,118.1,119.25);b.kb(F,'kcc',-17.6,54.6,119.25,119.35,0,.1,{step:1});for(let u=-14;u<54;u+=1.25)ball('g',F,u+(hs()-.5)*.4,118.75,.36+hs()*.2,.36+hs()*.14);

/* ================================================== D Block, west part ================================================== */
const TOP=9.4,FB=.3,FH=4.55,wall=(G,m,l,z0,z1,H,v0=0,v1=.22)=>{for(const[a,c,d,e]of LC.pieces(l,z0,z1,H))if(c-a>.01&&e-d>.01)b.b(G,m,a,c,v0,v1,d,e)};
const win=(G,x,w,z,h,n=2)=>{b.w(G,'dglass',x-w/2,x+w/2,z,z+h,.14);for(let i=0;i<=n;i++){const c=x-w/2+.03+(w-.06)*i/n;b.b(G,'dfr',c-.03,c+.03,.08,.14,z,z+h)}for(const y of[z,z+h-.06,...(h>1.5?[z+h*.72]:[])])b.b(G,'dfr',x-w/2,x+w/2,.08,.14,y,y+.06)};
const GL=[];/* window panes that light up at night */add('dlit',S({color:0x2b3438,emissive:0xffc27a,emissiveIntensity:0,roughness:.2}));{const m=MT.dlit[0],d=LC.day;LC.day=(a,n)=>{d(a,n);m.emissiveIntensity=.75*n}}void GL;
const ac=(G,x,z,v=-.36)=>{b.b(G,'dac',x-.42,x+.42,v,v+.3,z,z+.6);b.b(G,'dfoot',x-.33,x+.12,v-.008,v,z+.08,z+.52);if(z>.6)for(const s of[-.3,.3])b.b(G,'dfoot',x+s-.02,x+s+.02,v,0,z-.06,z)};
/* bay front: red piers and bands, two tall windows under two small ones on each floor */
const front=(G,l,n,o={})=>{const w=l/n,H=[];for(let i=0;i<n;i++)for(const s of[-1,1])for(const f of[0,1]){const x=(i+.5)*w+s*w*.235,z=FB+f*FH;H.push([x,.56,z+.85,z+2.85],[x,.5,z+3.35,z+3.95])}wall(G,'dcream',l,0,TOP,H);for(const h of H){win(G,h[0],h[1]*2,h[2],h[3]-h[2],2);if(hs()<.16)b.w(G,'dlit',h[0]-h[1]+.05,h[0]+h[1]-.05,h[2]+.05,h[3]-.05,.135)}
 for(let i=0;i<=n;i++){const x=Math.max(.2,Math.min(l-.2,i*w));b.b(G,'dterr',x-.2,x+.2,-.14,0,0,TOP)}for(const f of[0,1]){const z=FB+f*FH;b.b(G,'dterr',0,l,-.09,0,z+2.92,z+3.06);b.b(G,'dcrm2',0,l,-.2,0,z+3.98,z+4.12)}b.b(G,'dterr',0,l,-.12,0,TOP-.42,TOP);b.b(G,'dterr',0,l,-.05,0,0,.18);
 if(o.ac)for(let i=0;i<n;i++)for(const s of[-1,1]){const x=(i+.5)*w+s*w*.235;if(hs()<.5)ac(G,x+.2,.12,-.42);if(hs()<.16)ac(G,x-.1,FB+FH-1.35)}};
const [u0,u1,vs,vn]=[-2.7,55,103.8,118],N=F.sub(u1,vn,PI),Sg=F.sub(u0,vs,0);
/* north side from its east end: four bays, plain stair bay, eight bays */
front(N,19,4,{ac:1});{const G=F.sub(36,vn-.12,PI),H=[];for(const x of[.95,2.25])for(const z of[1.6,3.7,6.1,8.1])H.push([x,.34,z,z+(z>5&&z<7?1.35:.6)]);wall(G,'dcream',3.4,0,TOP,H);for(const h of H)win(G,h[0],h[1]*2,h[2],h[3]-h[2],1);b.b(G,'dterr',0,3.4,-.05,0,TOP-.42,TOP);for(const x of[.3,3.1])b.cyl(G,'dfr',x,-.08,.05,.05,0,TOP,8)}
front(F.sub(32.6,vn,PI),35.3,8,{ac:1});front(Sg,57.7,13,{});
for(const G of[F.sub(u1,vs,H2),F.sub(u0,vn,-H2)]){wall(G,'dcream',vn-vs,0,TOP,[]);b.b(G,'dterr',0,vn-vs,-.06,0,TOP-.3,TOP);for(const x of[.2,vn-vs-.2])b.b(G,'dterr',x-.2,x+.2,-.06,0,0,TOP)}
b.f(F,'dgrey',RC(u0,u1,vs,vn),TOP-.35);for(const[a,c,d,e]of[[u0,u1,vs,vs+.25],[u0,u1,vn-.25,vn],[u0,u0+.25,vs,vn],[u1-.25,u1,vs,vn]])b.b(F,'dcream',a,c,d,e,TOP-.5,TOP+.02);
b.so(F,RC(u0,u1,vs,vn),0,TOP);
/* solar panels along the north eave and across the roof */for(const[a,c]of[[-1.5,31],[38,54]]){b.solar(F,a,c,113.4,117.6,TOP-.3);b.solar(F,a,c,105,109,TOP-.3)}
/* ---------- low block at the west end: high plain parapet, roller door, red piers, painted flowers on the end wall ---------- */
{const a=-17.9,c=-2.72,G=F.sub(c,vn-.02,PI),l=c-a,h=4.35,HT=6.1,wx=[[7.1,.62,1.2,2.95],[9.6,.62,1.2,2.95]],sh=[13.2,1.35,0,3.4],dk=[1.7,1.1,0,3.3];
 wall(G,'dcrm2',l,0,h,[...wx,sh,dk]);for(const w of wx)win(G,w[0],1.24,1.2,1.75,2);for(const s of[sh,dk])b.w(G,'dshut',s[0]-s[1],s[0]+s[1],0,s[3],.1);for(const x of[.2,3.3,5.2,8.35,11.2,l-.22])b.b(G,'dterr',x-.2,x+.2,-.13,0,0,h);b.b(G,'dcream',-.02,l+.18,-.18,.1,h,HT);
 const X=F.sub(a,vn,-H2),L=14;wall(X,'dcrm2',L,0,h,[]);b.b(X,'dcream',-.18,9,-.18,.1,h,HT);b.b(X,'dcream',9,L,-.02,.2,h-.4,HT-.35);b.b(X,'dterr',0,.42,-.06,0,0,h);
 const Y=F.sub(a,104,0);wall(Y,'dcrm2',l,0,HT,[]);b.f(F,'dgrey',RC(a,c,104,vn),HT-.6);b.so(F,RC(a-.1,c,104,vn),0,HT);
 U.label(root,X,3.6,-.02,2.3,4.4,3.4,g=>{g.fillStyle='#d8b97f';g.fillRect(0,0,1024,790);const fl=(x,y,r,c)=>{for(let k=0;k<7;k++){const a=k*.9+x;g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c[k%c.length];g.globalAlpha=.85;g.beginPath();g.ellipse(r*.55,0,r*.62,r*.3,0,0,7);g.fill();g.restore()}g.globalAlpha=1;g.fillStyle='#7d2f2a';g.beginPath();g.arc(x,y,r*.16,0,7);g.fill()};g.strokeStyle='#5f4a36';g.lineWidth=9;for(const[x,y]of[[260,250],[330,420],[210,560],[700,260],[790,430],[720,590]]){g.beginPath();g.moveTo(x<500?300:760,790);g.quadraticCurveTo(x+40,y+160,x,y);g.stroke()}for(const[x,y,r]of[[260,250,86],[330,420,104],[210,560,92],[380,610,80],[700,260,92],[790,430,108],[720,590,96],[880,620,74]])fl(x,y,r,['#cf6a5c','#e39a86','#b84a44','#efc0a8']);g.fillStyle='#22303c';g.beginPath();g.ellipse(170,330,64,26,-.5,0,7);g.fill();g.beginPath();g.moveTo(200,300);g.lineTo(90,250);g.lineTo(150,340);g.fill()});
 U.label(root,X,11.4,-.035,3.05,1.5,.4,U.words('#20357e','#fff',['DEPARTMENT OF',.32,.3],['CIVIL ENGINEERING',.7,.3]));
 /* bamboo hedge along the end wall */for(let v=1.2;v<13.6;v+=.8){const[x,y]=X.at(v,-1);BL.g.push([x,y,.55,.62],[x+(hs()-.5)*.3,y,1.15,.55])}b.sb(X,.8,14,-1.45,-.5,0,1.5)}
/* ---------- annex at the east end: panelled walls, sloping red coping ---------- */
{const a=55.02,c=69,HT=5.15,G=F.sub(c,vn+.04,PI),l=c-a,wx=[4.6,8,11.4].map(x=>[x,.6,1.15,3]);wall(G,'dcream',l,0,HT,[...wx,[1.4,.62,0,2.35]]);for(const w of wx)win(G,w[0],1.2,1.15,1.85,2);b.w(G,'ddoor',.78,2.02,0,2.35,.1);b.b(G,'dfr',.78,.86,.02,.1,0,2.35);b.b(G,'dfr',1.94,2.02,.02,.1,0,2.35);b.b(G,'dfr',.78,2.02,.02,.1,2.27,2.35);b.b(G,'dfr',.8,2,.06,.1,1.2,1.27);
 for(const x of[2.9,6.3,9.7,13.1])b.b(G,'dterr',x-.24,x+.24,-.1,0,0,HT);b.b(G,'dterr',0,l,-.08,0,3.55,3.75);b.b(G,'dterr',-.08,l,-.12,.2,HT-.02,HT+.2);
 const X=F.sub(c,104,H2),L=vn+.04-104,z=v=>3.7+(HT-3.7)*v/L,p=(x,y,h)=>[...X.at(x,y),h],H=[[3.4,.24,2.7,3.2],[6.6,.24,2.9,3.4],[10,.24,3.1,3.6]];wall(X,'dcream',L,0,3.7,H);b.q('dcream',p(0,0,3.7),p(L,0,3.7),p(L,0,HT),p(0,0,3.701));b.q('dterr',p(0,-.08,z(0)),p(L,-.08,z(L)),p(L,-.08,z(L)+.22),p(0,-.08,z(0)+.22));b.q('dterr',p(0,-.08,z(0)+.22),p(L,-.08,z(L)+.22),p(L,.25,z(L)+.22),p(0,.25,z(0)+.22));for(const h of H)win(X,h[0],.48,h[2],.5,1);for(const x of[2.4,4.9,7.4,9.9,12.4])b.b(X,'dgrey',x-.012,x+.012,-.006,0,0,z(x));for(const y of[1.3,2.6])b.b(X,'dgrey',0,L,-.006,0,y-.01,y+.01);
 const r=(u,v,h)=>[...F.at(u,v),h];b.q('dgrey',r(a,104,3.72),r(c,104,3.72),r(c,vn,HT),r(a,vn,HT));wall(F.sub(a,104,0),'dcream',l,0,3.7,[]);b.so(F,RC(a,c,104,vn+.04),0,HT);b.b(X,'pale' in MT?'pale':'dkerb',0,L,-.5,0,0,.1)}
/* ---------- curved stair from the first floor of D's east part ---------- */
{const K=P.RAMP,pt=t=>{const n=K.length-1,i=Math.min(n-1,t*n|0),f=t*n-i,a=K[Math.max(0,i-1)],b0=K[i],c=K[i+1],d=K[Math.min(n,i+2)],h=j=>.5*(2*b0[j]+(c[j]-a[j])*f+(2*a[j]-5*b0[j]+4*c[j]-d[j])*f*f+(3*b0[j]-a[j]-3*c[j]+d[j])*f**3);return F.at(h(0),h(1))},n=30,Z=3.9,z=i=>Z*(1-i/n),w=1.15,A=[],D=[];
 for(let i=0;i<=n;i++){const p=pt(i/n),a=pt(Math.max(0,(i-.5)/n)),c=pt(Math.min(1,(i+.5)/n)),l=Math.hypot(c[0]-a[0],c[1]-a[1]),x=-(c[1]-a[1])/l*w,y=(c[0]-a[0])/l*w;A.push([p[0]+x,p[1]+y]);D.push([p[0]-x,p[1]-y])}
 const q2=(m,a,c,d,e)=>{b.q(m,a,c,d,e);b.q(m,e,d,c,a)},mix=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k];
 for(let i=0;i<n;i++){const h=z(i),g=z(i+1),l=(h+g)/2;b.q('dgrey',[...A[i],h],[...D[i],h],[...D[i+1],h],[...A[i+1],h]);q2('dgrey',[...A[i+1],h],[...D[i+1],h],[...D[i+1],g],[...A[i+1],g]);if(h>.3)q2('dcream',[...A[i],Math.max(0,h-.28)],[...A[i+1],Math.max(0,g-.28)],[...D[i+1],Math.max(0,g-.28)],[...D[i],Math.max(0,h-.28)]);
  for(const[L,O]of[[A,D],[D,A]]){const a=L[i],c=L[i+1],a1=mix(a,O[i],.07),c1=mix(c,O[i+1],.07),bo=v=>Math.max(0,v-.45);q2('dcream',[...a,bo(h)],[...c,bo(g)],[...c,g+1.02],[...a,h+1.02]);q2('dcream',[...a1,h],[...c1,g],[...c1,g+1.02],[...a1,h+1.02]);b.q('dcream',[...a,h+1.02],[...c,g+1.02],[...c1,g+1.02],[...a1,h+1.02]);b.q('dcream',[...a1,h+1.02],[...c1,g+1.02],[...c,g+1.02],[...a,h+1.02]);if(l>-1)solid([a,c,c1,a1],[],Math.max(0,l-.45),l+1.02,'',{})}
  const c0=mix(A[i],D[i],.5),c2=mix(A[i+1],D[i+1],.5),dx=c2[0]-c0[0],dy=c2[1]-c0[1],q=dx*dx+dy*dy,yf=(x,y)=>h+(g-h)*Math.max(0,Math.min(1,((x-c0[0])*dx+(y-c0[1])*dy)/q));solid([A[i],D[i],D[i+1],A[i+1]],[],Math.max(0,g-.3),h,'',{yf,bf:()=>Math.max(0,g-.3)})}
 for(const i of[5,10,15]){const c=mix(A[i],D[i],.5);b.cyl(W0,'dcream',c[0],c[1],.2,.2,0,z(i)-.28,12,false);b.sb(W0,c[0]-.18,c[0]+.18,c[1]-.18,c[1]+.18,0,z(i)-.3)}
 /* black handrail along both walls of the stair */
 for(const[L,O]of[[A,D],[D,A]])for(let i=0;i<n;i++){const a=mix(L[i],O[i],.035),c=mix(L[i+1],O[i+1],.035),a1=mix(L[i],O[i],.055),c1=mix(L[i+1],O[i+1],.055),h=z(i)+1.13,g=z(i+1)+1.13,t=.045;q2('dblk',[...a,h],[...c,g],[...c,g+t],[...a,h+t]);q2('dblk',[...a1,h],[...c1,g],[...c1,g+t],[...a1,h+t]);q2('dblk',[...a,h+t],[...c,g+t],[...c1,g+t],[...a1,h+t]);if(i%4===1)q2('dblk',[...a,h-.13],[...mix(a,c,.06),h-.13],[...mix(a,c,.06),h+.01],[...a,h+.01])}
 /* first-floor landing: rounded cream wall at the east end, low wall with a rail, flat roof, tall round columns (clip 5, 2 to 9 s; plan from the 2026 satellite view) */
 const[la,lb,lc,ld]=P.LAND,R=2.8,cu=lb-R,cv=ld-R,arc=[...Array(13)].map((_,i)=>[cu+R*Math.sin(H2*i/12),cv+R*Math.cos(H2*i/12)]),ed=[[la,ld],...arc,[lb,lc]],at=(p,h)=>[...F.at(...p),h];
 const plate=(m,z0,z1,e=0,me='dcream')=>{const E0=ed.map(([u,v])=>[u+(u>cu?e:u<la+.1?-e:0),v+(v>cv?e:0)]);for(let i=0;i<E0.length-1;i++){const a=E0[i],c=E0[i+1];if(c[0]-a[0]>.001){b.q(m,at([a[0],lc],z1),at([c[0],lc],z1),at(c,z1),at(a,z1));b.q('dgrey',at(a,z0),at(c,z0),at([c[0],lc],z0),at([a[0],lc],z0))}q2(me,at(a,z0),at(c,z0),at(c,z1),at(a,z1))}q2(me,at([E0[0][0],lc],z0),at(E0[0],z0),at(E0[0],z1),at([E0[0][0],lc],z1))};
 plate('dgrey',Z-.3,Z);solid(ed.concat([[la,lc]]).map(p=>F.at(...p)),[],Z-.3,Z,'',{});plate('dcrm2',7.02,7.2,.35);plate('dgrey',7.2,7.26,.38,'dterr');
 const drum=[[cu-.2,ld],...arc,[lb,lc]],inn=drum.map(([u,v],i)=>i<2?[u,v-.18]:i===drum.length-1?[u-.18,v]:[cu+(u-cu)*(1-.18/R),cv+(v-cv)*(1-.18/R)]);
 for(let i=0;i<drum.length-1;i++){const a=drum[i],c=drum[i+1],a1=inn[i],c1=inn[i+1];q2('dcream',at(a,Z-.62),at(c,Z-.62),at(c,7.02),at(a,7.02));q2('dcream',at(a1,Z-.62),at(c1,Z-.62),at(c1,7.02),at(a1,7.02));q2('dcream',at(a,Z-.62),at(c,Z-.62),at(c1,Z-.62),at(a1,Z-.62));solid([a,c,c1,a1].map(p=>F.at(...p)),[],Z-.62,7.02,'',{})}
 const pf=(a,c,d,e)=>{b.b(F,'dcream',a,c,d,e,Z-.62,Z+1.02);b.sb(F,a,c,d,e,Z-.62,Z+1.02);const h=Z+1.13;if(c-a>e-d)b.b(F,'dblk',a,c,(d+e)/2-.022,(d+e)/2+.022,h,h+.045);else b.b(F,'dblk',(a+c)/2-.022,(a+c)/2+.022,d,e,h,h+.045)};
 pf(130.28,132.7,ld-.16,ld);pf(la,128.32,ld-.16,ld);pf(la,la+.16,lc+.05,ld-.16);
 b.b(F,'dcream',132.58,133,ld-.4,ld+.04,0,7.02);b.sb(F,132.58,133,ld-.4,ld+.04,0,7.02);
 for(const[u,v,q,h]of[[130.75,ld-.24,.2,7.02],[127.06,ld-.24,.2,7.02],[135.2,121.7,.24,Z-.3]]){b.cyl(F,'dcream',u,v,q,q,0,h,18);b.cyl(F,'dgrey',u,v,q+.025,q+.025,0,.42,18);b.sb(F,u-q,u+q,v-q,v+q,0,h)}
 for(const[u,a]of[[134.1,.2],[128.6,-.15]])PROP.at(F,'M2',u,120.6,a);
 const G=F.sub(131,118.9,PI);b.b(G,'dfr',-.85,.85,-.1,0,Z,Z+2.4);b.b(G,'dglass',-.78,-.03,-.13,-.1,Z+.05,Z+2.3);b.b(G,'dglass',.03,.78,-.13,-.1,Z+.05,Z+2.3)}

/* ================================================== plaza under the tall gate ================================================== */
/* gravel slabs, grey stone bands along every row of blades, across the south edge and near the library */
rc('gold',E,-23.6,22,-9.6,5.4);rc('gold',E,-23.6,33,5.4,37);for(const u of P0US())rc('blue',E,u-.62,u+.62,u>20?-8.4:-9.6,u>20?14:37);function P0US(){return window.AVENUE_PLAN.US}
rc('blue',E,-23.6,22,-9.6,-7.4);rc('blue',E,-23.6,33,28.1,30.9);rc('blue',E,4.72,33,14,15.1);rc('blue',E,30.9,33,14,32);
/* beds and lawns between the bands: [u0,u1,v0,v1,kind] */
const bedE=(u0,u1,v0,v1,k)=>{rc(k==='lawn'?'lawn':'soil',E,u0,u1,v0,v1);edge(E,u0,u1,v0,v1,'dkerb',.07,.1);if(k==='grass')tufts(E,u0+.2,u1-.2,v0+.2,v1-.2,7,.62);if(k==='young')tufts(E,u0+.3,u1-.3,v0+.3,v1-.3,3,.42)};
bedE(-3.3,3.3,15,23.2,'young');bedE(-3.3,3.3,6.6,14.4,'young');bedE(-3.3,3.3,.6,5.4,'lawn');bedE(-3.3,3.3,-6.9,-2.4,'lawn');
bedE(-11.5,-4.9,6.6,14.6,'grass');bedE(-11.5,-8.6,14.7,17.4,'young');bedE(-11.5,-4.9,-6.9,.4,'lawn');
bedE(-19.7,-13.1,5.6,15.4,'lawn');bedE(-19.7,-13.1,-6.9,2.4,'lawn');bedE(13.1,19.7,6.4,13.9,'lawn');bedE(13.1,19.7,-4.9,3.2,'lawn');
/* soft clipped hedges on the lawns */for(const[a,c,v]of[[14,19.4,12.6],[14.2,19.5,1.8],[-19.2,-14,13.6],[-19.2,-14,1],[-18.8,-14,-5.6]])for(const o of[-.45,.45])row('l',E,a,v+o,c,v+o,.34,.95);
for(const[u,v]of[[13.6,9.2],[3,11.8],[-5.3,12],[-13.6,9.6],[3,-5.8],[13.6,-4.2],[-13.6,-4.6]])lamp(E,u,v);
for(const s of[-1.3,0,1.1])ball('g',E,1.6+s,-4,.28,.36);
/* granite posts on a chain along the south edge; two clear ways at each passage */
{const v=-8.45,X=[];for(let u=-22.9;u<21.8;u+=2.05)X.push(u);X.forEach((u,i)=>{boll(E,u,v);const w=X[i+1];if(w===undefined||(u>3.4&&w<13)||(u>-9.3&&w<-6.9))return;PROP.at(E,'P2c',(u+w)/2,v,0,{wide:w-u-.2,h:.86});for(let k=0;k<0;k++){const s=t=>.8-.24*(1-(2*t-1)**2),a=u+(w-u)*k/8,c=u+(w-u)*(k+1)/8,y0=s(k/8),y1=s((k+1)/8),p=(x,d,z)=>[...E.at(x,v+d),z];b.q('dfr',p(a,-.014,y0),p(c,-.014,y1),p(c,-.014,y1+.03),p(a,-.014,y0+.03));b.q('dfr',p(c,.014,y1),p(a,.014,y0),p(a,.014,y0+.03),p(c,.014,y1+.03));b.q('dfr',p(a,-.014,y0+.03),p(c,-.014,y1+.03),p(c,.014,y1+.03),p(a,.014,y0+.03))}b.sb(E,u,w,v-.04,v+.04,.3,.8)})}
/* planted corner south of the posts, gravel walk with yellow line and brick edges to the walk along the scooter road */
rc('soil',E,11.7,18.3,-15.6,-9.7);edge(E,11.7,18.3,-15.6,-9.7);for(let u=12.3;u<18;u+=.95)for(let y=-15;y<-10;y+=1)ball(u>14&&u<16.6&&y<-11&&y>-14?'p':'g',E,u+(hs()-.5)*.4,y+(hs()-.5)*.4,.36,.42+hs()*.12);b.sb(E,11.7,18.3,-15.6,-9.7,0,.6);
rc('ochre',E,18.6,21.9,-19.6,-9.6);for(const u of[18.6,21.6])rc('brick',E,u,u+.3,-19.6,-9.6);rc('tact',E,21,21.6,-19.6,-9.6);rc('tact',E,18.9,21.6,-19.6,-19);rc('brick',E,11.6,23.4,-25.6,-19.6);for(const u of[19,20.2,21.5])boll(E,u,-18.8);
rc('lawn',E,-23.6,-13.7,-24,-9.7);b.kb(E.sub(-13.5,-24,Math.PI/2),'kcc',0,14.3,0,.2,0,.16,{step:1});

/* ================================================== substation ================================================== */
{const[a,c,d,e]=[-9.5,15.3,75.8,94.5],HT=4.5,X=F.sub(a,e,-H2),l=e-d,g0=[9.6,1.5,0,2.9],wx=[[4.2,.7,1.5,2.5],[14.4,.7,1.5,2.5],[16.6,.7,1.5,2.5]];wall(X,'dgrey',l,0,HT,[g0,...wx]);for(const w of wx)win(X,w[0],1.4,w[2],1,3);b.w(X,'dfoot',8.1,11.1,0,2.9,.9);for(const s of[-1,1])for(let k=0;k<5;k++)b.b(X,'dfr',9.6+s*(1.45-k*.13)-.02,9.6+s*(1.45-k*.13)+.02,.02,.06,0,2.85);b.b(X,'dgrey',7.6,11.6,-1,.1,2.95,3.1);b.b(X,'dgrey',-.1,l+.1,-.12,.2,HT-.35,HT);
 for(const[G,L]of[[F.sub(c,e,PI),c-a],[F.sub(a,d,0),c-a],[F.sub(c,d,H2),l]]){wall(G,'dgrey',L,0,HT,[]);b.b(G,'dgrey',0,L,-.12,.1,HT-.35,HT)}b.f(F,'dgrey',RC(a,c,d,e),HT-.4);b.so(F,RC(a,c,d,e),0,HT);b.bs(F,'dgrey',8.4,19.6,70.4,75.8,0,3.6);
 U.label(root,X,12.2,-.03,2.35,1.1,.62,U.words('#c4262c','#fff',['SUB STATION',.34,.3],['KEEP CLEAR',.7,.22]));U.label(root,X,12.2,-.03,1.75,.4,.4,U.words('#2b4f9a','#fff',['P',.5,.7]));rc('conc',F,-13.6,a,78,96);rc('conc',F,-13.6,15,94.5,103.7)}

/* ================================================== lawn path east of the library ================================================== */
const along=window.GROUNDS_PLAN.along,line=(k,f,a,e,o0,o1,s=2)=>{for(let d=a;d<e-.01;d+=s){const c=Math.min(e,d+s),p=[f(d,o0),f(c,o0),f(c,o1),f(d,o1)].map(z=>z.slice(0,2));put(k,[p[0],p[1],p[2],p[0],p[2],p[3]])}};
/* the path, its granite stubs and the green covers are in grounds.js and deckwalks.js; the clips add the black lamps on the library side */
{const f=along(LP);for(let d=6;d<f.len-3;d+=11){const p=f(d,2.5);lamp(frame(p[0],p[1],p[2]),0,0)}}
/* ================================================== walk past F Block to ELC ================================================== */
{const f=along(FW),l=f.len;line('ochre',f,0,l,-1.35,1.35);for(const s of[-1,1])line('brick',f,0,l,s>0?1.05:-1.35,s>0?1.35:-1.05);line('tact',f,0,l,.6,1.05);for(let d=2;d<l;d+=2.6)line('cem',f,d,d+.04,-1.05,.6,.1);line('soil',f,.6,l-1,1.45,2.75);
 for(let d=1.2;d<l-4;d+=6.6){const a=f(d,2.1),c=f(Math.min(l-1.2,d+5.8),2.1);RW.p.push([a.slice(0,2),c.slice(0,2),.34,.85])}
 /* two rows of clipped bushes, narrow at the foot */for(let d=3,i=0;d<l-22;d+=1.9,i++)for(const o of[-3.5,-5.3]){const p=f(d+(o<-4?.9:0),o);BL.g.push([p[0],p[1],.95,.5],[p[0],p[1],.55,.36]);b.cyl(W0,'pstem' in MT?'pstem':'dfoot',p[0],p[1],.05,.05,0,.4,5,false);b.sb(W0,p[0]-.35,p[0]+.35,p[1]-.35,p[1]+.35,0,1.4)}}

for(const k of ORD)if(PA[k]?.length){FL[k][0].name='dl '+k;flat(PA[k],FL[k][0],-80.1+ORD.indexOf(k)*.004,FL[k][1])}
leaf(RW.g,BL.g,'dl shrubs',[.85,1.25,.5]);leaf(RW.y,BL.y,'dl lime leaves',[2.3,2.1,.55]);leaf(RW.p,BL.p,'dl purple hedge',[1.15,.34,3.4]);leaf(RW.l,BL.l,'dl soft hedge',[1.1,1.65,.6]);
b.done().put(root,mkT([0,0],0),{n:'D Block lanes'});
pl('D Block walking and cycling lanes',F,[118,133.6],[60,133.6]);pl('Pergola in front of D Block',F,[41,130.6],[30,125]);pl('Tall gate, seen from the library',E,[-8,30],[8,2]);pl('Walk from F Block to ELC',W0,[633.4,-35],[628,-12])};
