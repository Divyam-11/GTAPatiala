/* Nirvana park: lake with stone rim, planted deck, island mound with tunnel, terraces, stepped seating, ring garden, paths (December 2026).
   Metres, x east, y north, z up. a(), b(), c() turn a point of three close satellite views (1258 x 839 px, 0.1515 m per px) into campus metres; the shift of 1.3 m and 7 m
   brings the 2026 picture onto the OpenStreetMap outlines used everywhere else (checked on the lake, the north notch and three paths).
   Sources
     Lines of lake, rim, deck, mound, paths, terraces, seating, topiary, ring garden, water tower: 2026 satellite view.
     Shapes: drone clips of about September 2026 (youtube.com/shorts/ZC6UEM-ZICw, 15-23 s: jets, terracotta parapet, stepped seating) and about October 2026 (youtube.com/shorts/RfeFMVqe7Rs, 30-41 s: stone rim,
       terracotta deck with planters and frame, planted rows and dark passage on the mound, mast with a ring of globes); clip of about February 2026 (youtube.com/shorts/yv-MRcYktAQ, 15-20 s: deck full of shrubs, arch).
     Evening: clips of about September 2026 (youtube.com/shorts/V2kCcmlEIZM: warm line along the rim, green lines on the terraces) and of 19 and 20 December 2026 (youtube.com/shorts/eoyErcS_8IA: curved
       terracotta parapet with a timber seat, arch lit pink, jets; youtube.com/shorts/AkDQGztwJKI: one tall jet). User's lake photo of 26 December 2026: tall jet.
   Estimated: all heights, inside of the passage, plants, paths under the trees (joined up where the picture shows both ends). */
(()=>{
const{RC}=window.HOSTELS_PLAN,G=window.GROUNDS_PLAN,PI=Math.PI,n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const S=(x0,y0)=>(px,py)=>[x0+.1515*px,y0-.1515*py],a=S(-31.59,-138.25),b=S(107.7,-127.15),c=S(-146.8,-127.15),M=(f,L)=>L.map(p=>f(...p));
const MD=G.MD,MR=G.MR,ang=(t,r=MR)=>[MD[0]+Math.cos(t*PI/180)*r,MD[1]+Math.sin(t*PI/180)*r];
/* rim, from the west shore round by north and east to the south end */
const RIM=[M(a,[[432,272],[425,240],[428,215],[437,192],[453,176],[476,166],[510,161],[560,158],[598,160],[613,166]]),M(a,[[613,166],[616,187],[690,187],[694,173]]),M(a,[[694,173],[720,167],[760,164],[785,172],[803,195],[822,232],[840,268],[853,300],[861,330],[862,358],[852,385]]),M(a,[[852,385],[838,397],[832,410],[838,424]]),M(a,[[838,424],[828,452],[806,485],[778,521],[745,552],[710,572],[675,586],[634,590]]),M(a,[[634,590],[628,570],[628,489]])];
const run=(i)=>G.smooth(RIM[i].map(p=>[...p]));
const isle=[];for(let t=-98;t<=58;t+=6)isle.push(ang(t,MR+.35));
const west=M(a,[[660,331],[630,322],[600,331],[560,333],[520,320],[490,305],[455,297],[438,284]]);
const LAKE=[...[0,1,2,3,4,5].flatMap(i=>run(i).slice(i?1:0)),...isle,...G.smooth(west)];
const DECK=[a(617.5,95),a(617.5,187),a(692,187),a(692,95)];/* west side, south side on the water, east side */
const RG=c(785,360),TOWER=[-62,-184],MAST=a(310,270),TOPI=a(1050,245);
/* stepped seating: three points of the lowest edge; terraces rise to the left of the line */
const SEATC=[c(1046,238),c(1082,150),c(1152,132)],SEATB=[b(574,352),b(606,303),b(672,303),b(700,348)];
/* paths: [width, kind, points]; kind t: terraces with raised edging */
const PATHS=[
 [2.6,'p',[[122.7,-226.7],[119.8,-209],[107.3,-184],[106,-174],[103.3,-153.1],[102.7,-148.7],[105.1,-141.8],[118.4,-138.8],[130.5,-135.7],[134.7,-130.3],[135.4,-116],[131.5,-107],[129,-101.7]]],
 [2,'p',[[106,-174],[95.5,-167.2],[87.1,-160.6],[74.6,-159.6]]],
 [2.4,'z'/* the loop with the red earth track: drawn by nirvana.js */,[[103.3,-153.1],[113.3,-155.4],[125.5,-163.5],[131.9,-167.3],[137.5,-166.9],[146.9,-158.9],[158.2,-154.6],[172.9,-157.4],[183.1,-165.7],[189.9,-167],[198.8,-161],[206.8,-160.9],[230.3,-159.1],[239.5,-154.6],[256.3,-141.9],[268.2,-137],[284.5,-133.4],[287.7,-131.6],[289.7,-127.8],[288.5,-123.8],[283,-123.9],[277,-125.1],[270,-126.7],[262,-128.5],[253.5,-130.5],[245,-132.4],[236,-134.5],[229,-135.7],[223.8,-136],[216,-136.6],[211.4,-132.7],[207.9,-119.6],[195.5,-117.7],[182.1,-116.7],[166.4,-111.8],[149.1,-108.8],[135.4,-116]]],
 [2.2,'t',[[111.5,-192.6],...M(b,[[135,410],[180,394],[230,378],[280,367],[330,362],[375,378],[420,405]]),[171.3,-196.2]]],
 [2.2,'t',M(b,[[125,445],[150,475],[230,458],[330,472],[420,490],[505,455],[560,500]])],[1.8,'t',M(b,[[213,461],[215,521]])],[2.4,'t',[[118.9,-206],...M(b,[[130,530],[190,522],[250,518],[370,515],[430,570],[480,625]]),[181.6,-240.6]]],
 [2,'p',M(b,[[560,500],[600,430],[640,365]]).concat([[206.2,-170.4],[206.8,-160.9]])],
 [2,'p',[b(520,135),b(625,140),b(628,200),b(600,232)]],[2,'p',[b(625,140),b(628,90),[211.4,-132.7]]],
 [2.2,'p',[b(865,245),b(842,290),b(820,335),b(720,360),b(640,365)]],[2,'p',[b(865,245),[239.5,-154.6]]],
 /* lake, south-east side and on round the south */
 [2.6,'p',[[109,-187.4],a(880,430),a(830,480),a(780,560),a(740,612),a(680,655),a(610,680),a(500,690),a(400,672),[24,-233.5],[12,-228.2],[2,-225.6],a(85,490),c(880,592),c(830,563),c(770,548),c(715,520),c(690,470),c(655,360),c(625,290),c(560,215),c(515,190),[-80.2,-160.2]]],
 [2.2,'p',[[12,-228.2],a(325,560),a(300,500),a(262,420),a(290,320)]],
 [2.2,'p',[c(925,-20),c(925,130),c(940,245),c(935,325)]],[2.4,'p',[c(872,352),c(935,325)]],
 /* Kravings to the lake */
 [2.6,'p',[[58.1,-119],[57.5,-129],[62,-137],[67.6,-140.6],[84,-140.8],[95,-144.4],[102.7,-148.7]]],[2.4,'p',[[67.6,-140.6],[67.6,-152.4]]],[2.2,'p',[[62,-137],[46,-141],[33,-150.5],[27.6,-163],[24,-176],a(262,420)]]];
const CURVE=G.smooth([c(935,325),c(962,342),c(995,341),c(1022,356),c(1034,384),c(1038,400)]);/* pale low seat */
window.PARK_PLAN={a,b,c,RIM,run,LAKE,west,DECK,RG,TOWER,MAST,TOPI,SEATB,SEATC,PATHS,CURVE,MD,MR,R:[],keep:[],pave:[],clear:[],trees:[],shrubs:[],
 patch(C){const R=C.roads,w=C.areas.find(q=>q.k==='water');w.p=LAKE.map(p=>[...p]);w.own=1;
  const cut=(x,y,X,Y)=>{const i=R.findIndex(r=>r.k==='footway'&&n(r.p[0],[x,y])<1.5&&(X===undefined||r.p.some(p=>n(p,[X,Y])<1.5)));if(i>=0)R.splice(i,1);else console.warn('park path not found',x,y)};
  cut(122.7,-226.7);cut(106,-174,74.9,-159.6);cut(103.3,-153.1);cut(107,-184);cut(124,-187);cut(137,-191.5);cut(117.2,-203.9);cut(211.3,-132.5);
  for(const[wd,k,p]of PATHS){const r={k:'footway',w:wd,own:1,nl:1,pk:k,p:G.smooth(p.map(q=>[...q]))};R.push(r);this.R.push(r)}
  const strip=(r,m)=>{const g=G.along(r.p),o=[];for(let d=0;d<g.len-.5;d+=12){const l=[],q=[];for(let e=d;e<=Math.min(g.len,d+12.5);e+=2){l.push(g(e,m).slice(0,2));q.unshift(g(e,-m).slice(0,2))}if(l.length>1)o.push([...l,...q])}return o};
  this.pave=this.R.flatMap(r=>strip(r,r.w/2+.3));const disc=(p,r,k=20)=>[...Array(k)].map((_,i)=>[p[0]+Math.cos(i/k*2*PI)*r,p[1]+Math.sin(i/k*2*PI)*r]),grow=(P,m)=>{const q=P.reduce((s,p)=>[s[0]+p[0]/P.length,s[1]+p[1]/P.length],[0,0]);return P.map(p=>{const l=n(p,q)||1;return[p[0]+(p[0]-q[0])/l*m,p[1]+(p[1]-q[1])*m/l]})};
  this.pave.push(DECK,disc(RG,13));this.keep=[disc(MD,MR-1)];const seat=(P,d)=>{const g=G.along(P),l=[],q=[];for(let e=0;e<=g.len;e+=1){l.push(g(e,-3.5).slice(0,2));q.unshift(g(e,d).slice(0,2))}return[...l,...q]};this.SQ=[seat(SEATC,8),seat(SEATB,8)];
  this.clear=[grow(LAKE,3.2),disc(MD,MR+1.5),grow(DECK,3),disc(RG,14),disc(TOWER,4.5),disc(MAST,3),disc(TOPI,6.5),...this.SQ,grow(CURVE,2),...this.R.flatMap(r=>strip(r,r.w/2+1.2)),[a(690,110),a(690,170),a(790,170),a(790,110)]];
  /* trees that stand out on the satellite view: two on the west tongue of the island, the row west of the lake, the groups between the paths */
  this.trees=[[a(545,300),.62,2],[a(592,290),.58,0],[a(528,372),.55,0],[a(545,420),.6,2],[a(365,255),.55,0],[a(390,205),.5,0],[a(480,85),.66,0],[a(555,95),.62,2],[a(820,120),.6,0],[a(905,250),.72,2],[a(935,330),.66,0],[a(900,380),.5,0],[a(870,520),.62,0],[a(840,600),.58,2],[a(700,640),.6,0],[a(560,612),.66,2],[a(470,600),.62,0],[a(220,480),.7,0],[a(330,430),.66,2],[a(150,390),.68,0],[c(830,440),.72,2],[c(590,300),.6,0],[c(700,250),.7,0],[b(330,300),.55,0],[b(480,330),.6,2],[b(100,300),.66,0],[b(300,570),.5,0],[b(760,280),.6,2]].map(([p,k,t])=>[...p,k,t]);
  this.trees=this.trees.filter(t=>!this.R.some(r=>{const q=r.p;for(let i=1;i<q.length;i++){const A=q[i-1],B=q[i],x=B[0]-A[0],y=B[1]-A[1],u=Math.max(0,Math.min(1,((t[0]-A[0])*x+(t[1]-A[1])*y)/(x*x+y*y||1)));if(Math.hypot(t[0]-A[0]-x*u,t[1]-A[1]-y*u)<r.w/2+.7)return true}return false}));
  return this}};
})();

window.PARK=ctx=>{const P=window.PARK_PLAN,{THREE,LC,C,T,flat,triPoly,tex,canvas,world}=ctx,U=LC.hk,{B,MT,label,frame,RC,h2,FN,pl}=U,G=window.GROUNDS_PLAN,PI=Math.PI,H2=PI/2,{a,b:pb,c:pc,MD,MR}=P;
const root=new THREE.Group();root.name='Nirvana park';world.add(root);const F0=frame(0,0,0),b=new B(),S=o=>new THREE.MeshStandardMaterial({roughness:.9,...o}),V3=(x,y,z)=>new THREE.Vector3(x,y,z);
let seed=57;const hs=()=>(seed=seed*16807%2147483647)/2147483647;const add=(k,m,s=1)=>{m.name='pk '+k;MT[k]=[m,s]};
const pic=(w,h,f)=>{const[c,g]=canvas(w,h);f(g,w,h);const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t},grit=(g,w,h,k,al)=>{for(let i=0;i<k;i++){g.globalAlpha=al*hs();g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*w,hs()*h,1+hs()*2,1+hs()*2)}g.globalAlpha=1};
/* ---------- materials ---------- */
const slab=(base,j,nx,ny,d=16)=>pic(512,512,g=>{g.fillStyle=j;g.fillRect(0,0,512,512);const w=512/nx,h=512/ny;for(let r=0;r<ny;r++)for(let i=-1;i<nx;i++){const k=(hs()-.5)*d,x=(i+(r&1)*.5)*w;g.fillStyle=`rgb(${base.map(v=>v+k|0)})`;g.fillRect(x+2,r*h+2,w-4,h-4);if(i<0&&r&1)g.fillRect(x+514,r*h+2,w-4,h-4)}grit(g,512,512,9000,.13)});
add('pstone',S({map:slab([206,196,174],'#8e8570',4,4)}),1.8);add('pter',S({map:slab([168,88,64],'#6d3a2a',4,8)}),1.6);add('pterp',S({color:0xa9573f}));add('pred',S({color:0xa8322a,roughness:.5}));add('ptimb',S({color:0x8f6a45}));add('pdk',S({color:0x3a3028}));add('pconc',S({map:pic(256,256,g=>{g.fillStyle='#b9b2a2';g.fillRect(0,0,256,256);grit(g,256,256,6000,.2)})}),2);
const led=(k,c)=>{add(k,new THREE.MeshStandardMaterial({color:0xd8d2c4,emissive:c,emissiveIntensity:0,roughness:.6}));return MT[k][0]},LED=[[led('pwarm',0xffb04a),3.4],[led('pgrn',0x3dff62),2.4],[led('ppnk',0xff4fa0),3],[led('pblu',0x3a6bff),2.4]];
add('pglobe',new THREE.MeshStandardMaterial({color:0xf4f2ea,emissive:0xfff1c8,emissiveIntensity:.05,roughness:.4}));LED.push([MT.pglobe[0],2.6]);
const M=(name,o)=>Object.assign(S(o),{name}),FL={stone:[M('park path',{map:slab([196,186,164],'#877e69',6,10)}),-80.34,2.4],terra:[M('park terracotta',{map:slab([172,98,74],'#74412f',6,12)}),-80.33,1.6],pale:[M('park pale patch',{map:slab([204,196,178],'#a39a85',4,4,8)}),-80.345,3],earth:[M('park earth',{map:T.dirt,color:0xd9bd96}),-85.4,6],lawn:[M('park lawn',{map:T.lawn||T.grass,color:0xe2f2c4}),-85.45,6],bed:[M('park bed',{map:T.dirt,color:0x8a6f56}),-80.32,3]},PA=Object.fromEntries(Object.keys(FL).map(k=>[k,[]]));
Object.assign(LC.scan??={},{'park earth':['soil',{abs:1}],'park lawn':['grass',{abs:1,gloss:1.4,dry:.15}],'park bed':['soil',{abs:1}],'pk pterp':['plas',{k:.6}],'pk pconc':['conc',{k:.5}],'pk ptimb':['oak',{}]});
const cw=Q=>{for(let i=0;i<Q.length;i+=3){const[p,q,r]=[Q[i],Q[i+1],Q[i+2]];if((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])<0){Q[i+1]=r;Q[i+2]=q}}return Q},poly=(k,Q)=>PA[k].push(...triPoly(Q,[])),disc=(p,r,k=28)=>[...Array(k)].map((_,i)=>[p[0]+Math.cos(i/k*2*PI)*r,p[1]+Math.sin(i/k*2*PI)*r]);
const band=(k,g,d0,d1,o0,o1,s=1.2)=>{const S=RoadCurves.cuts(g,d0,d1,[],s);for(let i=1;i<S.length;i++){const p=S[i-1],q=S[i];const A=g(p,o0),E=g(q,o0),K=g(q,o1),L=g(p,o1);PA[k].push(...[A,E,K,A,K,L].map(v=>[v[0],v[1]]))}};
/* solid band along a line: o0 to o1 to the left of it */
const wall=(m,L,o0,o1,z0,z1,o={})=>{const g=typeof L==='function'?L:G.along(L),s=o.s||1.1,d0=o.a||0,d1=o.e??g.len,S=RoadCurves.cuts(g,d0,d1,[],s),N=S.length-1,p=(d,o,z)=>{const q=g(d,o);return[q[0],q[1],z]};for(let i=0;i<N;i++){const c=S[i],d=S[i+1];b.q(m,p(c,o0,z1),p(d,o0,z1),p(d,o1,z1),p(c,o1,z1));b.q(m,p(c,o0,z0),p(d,o0,z0),p(d,o0,z1),p(c,o0,z1));b.q(m,p(d,o1,z0),p(c,o1,z0),p(c,o1,z1),p(d,o1,z1));if(!i)b.q(m,p(c,o1,z0),p(c,o0,z0),p(c,o0,z1),p(c,o1,z1));if(i===N-1)b.q(m,p(d,o0,z0),p(d,o1,z0),p(d,o1,z1),p(d,o0,z1));if(o.solid!==0&&(i%2===0))b.so(F0,[g(c,o0),g(S[Math.min(N,i+2)],o0),g(S[Math.min(N,i+2)],o1),g(c,o1)].map(q=>q.slice(0,2)),o.under??0,z1,{})}return g};
const segD=(p,A,E)=>{const x=E[0]-A[0],y=E[1]-A[1],t=Math.max(0,Math.min(1,((p[0]-A[0])*x+(p[1]-A[1])*y)/(x*x+y*y||1)));return Math.hypot(p[0]-A[0]-x*t,p[1]-A[1]-y*t)},roadAt=(p,m,not)=>C.roads.some(r=>r!==not&&!r.redrawn&&r.k!=='track'&&Math.abs(r.p[0][0]-p[0])<450&&r.p.some((q,i)=>i&&segD(p,r.p[i-1],q)<r.w/2+m));

/* ================================================== water ================================================== */
const rip=(()=>{const n=256,[c,g]=canvas(n),d=g.createImageData(n,n),K=[...Array(26)].map(()=>[(hs()*9|0)-4,(hs()*13|0)-6,hs()*6.28,.4+hs()]),h=(x,y)=>K.reduce((s,[p,q,r,w])=>s+w*Math.sin((p*x+q*y)/n*6.2832+r),0);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,p=h(x+1,y)-h(x-1,y),q=h(x,y+1)-h(x,y-1);d.data[i]=128+p*38;d.data[i+1]=128+q*38;d.data[i+2]=240;d.data[i+3]=255}g.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
const wm=new THREE.MeshPhysicalMaterial({color:0x4f5f3a,roughness:.22,specularIntensity:.45,normalMap:rip,normalScale:new THREE.Vector2(.13,.13)});wm.name='lake';flat(triPoly(P.LAKE),wm,-78.9,7);
/* jets: [x, y, launch speed, spread, drops, foam radius] */
const JET=[[...a(750,275),11.9,1,6200,5],[...a(545,235),8.6,1.25,3400,4],[...a(742,487),5.4,1.5,1500,2.6]],foamT=(()=>{const[c,g]=canvas(256);for(let i=0;i<900;i++){const t=hs()*6.28,r=Math.pow(hs(),.7)*122;g.globalAlpha=.32*(1-r/128);g.fillStyle='#fff';g.beginPath();g.ellipse(128+Math.cos(t)*r,128+Math.sin(t)*r,1+hs()*4,1+hs()*1.6,t,0,7);g.fill()}return new THREE.CanvasTexture(c)})(),fom=new THREE.MeshBasicMaterial({map:foamT,transparent:true,depthWrite:false,opacity:.8}),UN={t:{value:0},lit:{value:1},px:{value:900}},foams=[];fom.name='foam';
for(const[x,y,v0,sw,N,fr]of JET){const fo=new THREE.Mesh(new THREE.CircleGeometry(fr,36),fom);fo.rotation.x=-H2;fo.position.set(x,.03,-y);fo.renderOrder=3;root.add(fo);foams.push(fo);
 const g=new THREE.BufferGeometry(),vel=[],ph=[];for(let i=0;i<N;i++){const mist=i>N*.6,t=mist?hs()*6.28:(i%14)/14*6.283+hs()*.07,o=(mist?.35+hs()*1.1:1.15+hs()*.28)*sw,v=mist?v0*(.68+hs()*.34):v0*(.97+hs()*.13);vel.push(Math.cos(t)*o,v,Math.sin(t)*o);ph.push(hs(),mist?1:0)}
 g.setAttribute('position',new THREE.Float32BufferAttribute(vel,3));g.setAttribute('ph',new THREE.Float32BufferAttribute(ph,2));g.boundingSphere=new THREE.Sphere(V3(x,4,-y),12);
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...UN,o:{value:V3(x,.7,-y)}},vertexShader:`attribute vec2 ph;uniform float t,px;uniform vec3 o;varying float al;
 void main(){float v0=position.y,L=2.*v0/9.8,k=fract(t/L+ph.x),s=k*L;vec3 p=o+vec3(position.x*s,v0*s-4.9*s*s,position.z*s);float w=.35*s*s*(.4+ph.y);p.x+=w*.35;p.z+=w*.2;p.y=max(p.y,.05);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;
 float r=mix(.07+.07*s,.3+.6*s,ph.y);gl_PointSize=clamp(r*px/-m.z,1.,130.);al=mix(.62,.05,ph.y)*(1.-.7*k)*smoothstep(0.,.03,k);}`,fragmentShader:`uniform float lit;varying float al;void main(){float d=length(gl_PointCoord-.5)*2.;float a=al*smoothstep(1.,.1,d);if(a<.004)discard;gl_FragColor=vec4(vec3(.9,.97,1.04)*lit,a);}`});
 const o=new THREE.Points(g,m);o.name='lake fountain';o.renderOrder=6;root.add(o);b.cyl(F0,'hblk',x,y,.75,.6,0,.16,18);b.cyl(F0,'hblk',x,y,.14,.1,.16,.55,10);b.cyl(F0,'pwarm',x,y,.62,.62,.16,.2,14)}
{const tick=LC.tick;LC.tick=t=>{tick(t);UN.t.value=t%4000;rip.offset.set(t*.012%1,t*.008%1);foams.forEach((f,i)=>f.rotation.z=t*(.05-.03*i))}}

/* ================================================== rim: broad pale stone, terracotta parapet with timber seats on the east ================================================== */
const H=.3,rim=[0,1,2,3,4,5].map(i=>G.along(P.run(i))),halo=[];
for(const i of[0,2,3,4,5]){const g=rim[i],w=i===0?1.15:i===5?.6:.7;wall('pstone',g,0,w,0,H,{s:.8});wall('pwarm',g,-.05,0,H-.09,H-.03,{s:1.6,solid:0});for(let d=0;d<g.len;d+=1)halo.push([g(d,-.02),g(Math.min(g.len,d+1),-.02),g(Math.min(g.len,d+1),-2.6),g(d,-2.6)])}
{const g=rim[2],e=g.len;/* parapet */wall('pterp',g,.7,1,0,.95,{a:e*.42,e,s:.8});wall('pstone',g,.64,1.06,.95,1.02,{a:e*.42,e,s:.8,solid:0});wall('pterp',rim[3],.7,1,0,.95,{s:.6});wall('pstone',rim[3],.64,1.06,.95,1.02,{s:.6,solid:0});const q=rim[4],f=q.len;wall('pterp',q,.7,1,0,.75,{e:f*.8,s:.8});wall('pstone',q,.64,1.06,.75,.82,{e:f*.8,s:.8,solid:0});
 /* timber seat on the land side */const seat=(g,c,d)=>{wall('pter',g,1,1.55,0,.4,{a:c,e:d,s:.9});for(let k=0;k<4;k++)wall('ptimb',g,1.02+k*.14,1.13+k*.14,.4,.45,{a:c,e:d,s:.9,solid:0});wall('pwarm',g,1.5,1.56,.33,.37,{a:c,e:d,s:1.8,solid:0})};seat(g,e*.5,e*.72);seat(g,e*.76,e*.97);seat(q,f*.08,f*.34);
 /* agaves and stones behind the parapet */for(let d=e*.44;d<e-1;d+=2.2){const p=g(d,2.2+hs()*.5);if(!roadAt(p,.4))for(let j=0;j<9;j++){const t=j*.7+d,E=frame(p[0],p[1],t),l=.45+.25*hs();b.q('hleaf',[...E.at(0,-.05),.02],[...E.at(l*.6,-.07),.32],[...E.at(l,0),.5],[...E.at(l*.55,.07),.32])}}}
/* natural shore on the west: stones and grass clumps */
{const g=G.along(P.west);for(let d=.5;d<g.len;d+=1.15){const p=g(d,.35+hs()*.5);b.cyl(frame(p[0],p[1],hs()*6),'pconc',0,0,.32+hs()*.22,.16,0,.2+hs()*.16,6);if(hs()<.7)FN.bush(b,F0,g(d,-.6)[0],g(d,-.6)[1],0,.4+hs()*.35)}}

/* ================================================== planted deck on the north shore ================================================== */
{const[p0,p1,p2]=P.DECK,A=Math.atan2(p2[1]-p1[1],p2[0]-p1[0]),W=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),D=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),E=frame(p1[0],p1[1],A),z=.32;/* u east, v north from the water edge */
 b.b(E,'pter',0,W,-1.2,D,0,z);b.sb(E,0,W,-1.2,D,0,z,{});for(const[m,p,q,r,s]of[['pterp',0,.25,2.6,D],['pterp',W-.25,W,2.6,D]])b.bs(E,m,p,q,r,s,z,z+.55);for(const[p,q]of[[0,W]]){b.b(E,'pstone',p,q,-1.28,-1.1,z-.1,z+.06);b.b(E,'pwarm',p,q,-1.32,-1.28,z-.12,z-.05)}
 for(const[p,q,r]of[[[0,-1.15],[W,-1.15],0],[[0,-1.15],[0,2.6],H2],[[W,-1.15],[W,2.6],H2]]){const l=Math.hypot(q[0]-p[0],q[1]-p[1]),F=E.sub(p[0],p[1],r);const n=Math.round(l/1.5);for(let i=0;i<=n;i++)b.b(F,'pred',i*l/n-.03,i*l/n+.03,-.03,.03,z,z+1.05);for(const h of[.35,.68,1])b.b(F,'pred',0,l,-.025,.025,z+h,z+h+.05);b.sb(F,0,l,-.06,.06,z,z+1.05)}
 /* four beds with an aisle, full of shrubs */const balls=[];for(const[u0,u1]of[[1.4,W/2-.8],[W/2+.8,W-1.4]])for(const[v0,v1]of[[3,6.9],[8.2,D-1.7]]){for(const[p,q,r,s]of[[u0,u1,v0,v0+.22],[u0,u1,v1-.22,v1],[u0,u0+.22,v0+.22,v1-.22],[u1-.22,u1,v0+.22,v1-.22]])b.b(E,'pterp',p,q,r,s,z,z+.5);b.b(E,'hsoil',u0+.2,u1-.2,v0+.2,v1-.2,z,z+.42);b.sb(E,u0,u1,v0,v1,0,z+.95);for(let u=u0+.55;u<u1-.3;u+=.78)for(let v=v0+.55;v<v1-.3;v+=.78){const p=E.at(u+hs()*.2,v+hs()*.2);balls.push([p[0],p[1],z+.72+hs()*.18,.44+hs()*.12])}}LC.leafy([],balls,'deck shrubs');
 /* red frame at the land side */for(const u of[.4,W/3+.1,W*2/3-.1,W-.4])for(const v of[D-1.3,D-.2])b.bs(E,'pred',u-.07,u+.07,v-.07,v+.07,0,2.9);for(const v of[D-1.3,D-.2])b.b(E,'pred',.2,W-.2,v-.06,v+.06,2.8,2.95);for(let u=.4;u<W-.2;u+=.62)b.b(E,'pred',u-.03,u+.03,D-1.7,D+.2,2.95,3.05);
 for(const u of[2.2,W-2.2]){b.b(E,'ptimb',u-1,u+1,1.2,1.65,z+.4,z+.46);for(const s of[-.8,.72])b.b(E,'pterp',u+s,u+s+.1,1.22,1.63,z,z+.4);b.sb(E,u-1,u+1,1.2,1.65,z,z+.46)}
 b.b(E,'pter',W/2-1.4,W/2+1.4,D,D+.4,0,.16);b.sb(E,W/2-1.4,W/2+1.4,D,D+.4,0,.16,{});for(const u of[.12,W-.12])b.b(E,'pgrn',u-.03,u+.03,2.6,D,z+.55,z+.6);
 poly('earth',[a(694,120),a(694,168),a(760,161),a(792,168),a(800,140),a(770,112)])}

/* ================================================== island: mound with a passage through it ================================================== */
{const E=frame(MD[0],MD[1],.02),HT=3.3,hm=r=>r>=MR?0:HT*Math.cos(r/MR*H2)**1.35,z=(u,v)=>hm(Math.hypot(u,v)),w=1.35,c0=1.2,c1=6.4,sw=.85,mat='pk mound',p=[],u=[],id=[];
 const put=(U0,Q)=>{const k=p.length/3;for(const[x,y,h]of Q){const q=E.at(x,y);p.push(q[0],h,-q[1]);u.push(q[0]/6,q[1]/6)}id.push(k,k+1,k+2,k,k+2,k+3)};
 const NU=44,NV=9;for(let i=0;i<NU;i++){const x0=-MR+2*MR*i/NU,x1=-MR+2*MR*(i+1)/NU,h=x=>Math.max(w,Math.sqrt(Math.max(0,MR*MR-x*x)));for(const s of[-1,1])for(let j=0;j<NV;j++){const f=(x,j)=>s*(w+(h(x)-w)*j/NV),Q=[[x0,f(x0,j)],[x1,f(x1,j)],[x1,f(x1,j+1)],[x0,f(x0,j+1)]].map(([x,y])=>[x,y,Math.max(0,z(x,y)-(j+1===NV?.03:0))]);put(0,s>0?Q:Q.slice().reverse())}}
 /* earth over the covered part */const n=12;for(let i=0;i<n;i++)for(let j=0;j<4;j++){const x0=c0+(c1-c0)*i/n,x1=c0+(c1-c0)*(i+1)/n,y0=-w+2*w*j/4,y1=-w+2*w*(j+1)/4;put(0,[[x0,y0,z(x0,y0)],[x1,y0,z(x1,y0)],[x1,y1,z(x1,y1)],[x0,y1,z(x0,y1)]])}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(id);g.computeVertexNormals();const m=new THREE.Mesh(g,Object.assign(new THREE.MeshStandardMaterial({map:T.lawn||T.grass,color:0xcdbb8e,roughness:1,side:2}),{name:mat}));LC.scan[mat]=['grass',{abs:1,gloss:1.4,dry:.55}];m.name='mound';m.receiveShadow=m.castShadow=true;root.add(m);
 for(const s of[-1,1]){const P=[];for(let i=0;i<=24;i++){const x=-MR+2*MR*i/24;P.push([x,s*Math.max(w,Math.sqrt(Math.max(0,MR*MR-x*x)))])}b.so(E,[...P,[MR,s*w],[-MR,s*w]],0,HT,{yf:(x,y)=>z(x,y),t:9})}
 b.so(E,RC(c0,c1,-w,w),2.15,HT,{yf:(x,y)=>Math.max(2.55,z(x,y)),t:.4});
 /* retaining walls, coping, floor */for(const s of[-1,1])for(let i=0;i<36;i++){const x0=-MR+2*MR*i/36,x1=-MR+2*MR*(i+1)/36,h0=z(x0,w),h1=z(x1,w);if(h0<.05&&h1<.05)continue;const q=(x,v,h)=>[...E.at(x,v),h],Q=[q(x0,s*w,0),q(x1,s*w,0),q(x1,s*w,h1+.12),q(x0,s*w,h0+.12)];b.q('pterp',...(s>0?Q:[Q[1],Q[0],Q[3],Q[2]]));if((x0+x1)/2>c0&&(x0+x1)/2<c1)continue;b.q('pstone',...(s>0?[q(x0,w-.04,h0+.13),q(x1,w-.04,h1+.13),q(x1,w+.34,h1+.13),q(x0,w+.34,h0+.13)]:[q(x0,-w-.34,h0+.13),q(x1,-w-.34,h1+.13),q(x1,-w+.04,h1+.13),q(x0,-w+.04,h0+.13)]));b.q('pterp',...(s>0?[q(x1,w+.34,h1-.2),q(x0,w+.34,h0-.2),q(x0,w+.34,h0+.13),q(x1,w+.34,h1+.13)]:[q(x0,-w-.34,h0-.2),q(x1,-w-.34,h1-.2),q(x1,-w-.34,h1+.13),q(x0,-w-.34,h0+.13)]))}
 poly('terra',RC(-MR-1.5,MR+.2,-w,w).map(q=>E.at(...q)));
 /* half-round vault with thick rings at both ends */const r0=w,r1=w+.34,q=(r,t,x)=>[...E.at(x,-Math.cos(t)*r),sw+Math.sin(t)*r];for(let i=0;i<18;i++){const t=i/18*PI,e=(i+1)/18*PI;b.q('pconc',q(r0,e,c0),q(r0,t,c0),q(r0,t,c1),q(r0,e,c1));for(const[x,s]of[[c0-.35,-1],[c1+.35,1]]){const f=x-s*.5;b.q('pconc',...(s>0?[q(r0,t,x),q(r1,t,x),q(r1,e,x),q(r0,e,x)].reverse():[q(r0,t,x),q(r1,t,x),q(r1,e,x),q(r0,e,x)]));b.q('pconc',...(s>0?[q(r1,t,f),q(r1,t,x),q(r1,e,x),q(r1,e,f)]:[q(r1,t,x),q(r1,t,f),q(r1,e,f),q(r1,e,x)]));b.q('pconc',...(s>0?[q(r0,t,x),q(r0,t,f),q(r0,e,f),q(r0,e,x)]:[q(r0,t,f),q(r0,t,x),q(r0,e,x),q(r0,e,f)]));b.q('ppnk',...(s>0?[q(r0-.03,t,x-.05),q(r0-.03,t,x-.12),q(r0-.03,e,x-.12),q(r0-.03,e,x-.05)]:[q(r0-.03,t,x+.12),q(r0-.03,t,x+.05),q(r0-.03,e,x+.05),q(r0-.03,e,x+.12)]))}}
 for(const s of[-1,1])for(const x of[c0-.35,c1-.15]){b.b(E,'pconc',x,x+.5,s>0?w:-r1,s>0?r1:-w,0,sw+.02);b.sb(E,x,x+.5,s>0?w:-r1,s>0?r1:-w,0,sw)}
 /* rows of planted shrubs round the mound */const balls=[];for(const r of[4.6,6.6,8.6,10.4]){const k=Math.round(r*2.2);for(let i=0;i<k;i++){const t=i/k*2*PI+r,x=Math.cos(t)*r,y=Math.sin(t)*r;if(Math.abs(y)<w+.7||h2(i,r)<.14)continue;const c=E.at(x,y);balls.push([c[0],c[1],z(x,y)+.2,.26+.14*h2(i,r*3)])}}LC.leafy([],balls,'mound shrubs');
 /* low stone edge on the water side */const L=[];for(let t=-98;t<=58;t+=6)L.push([MD[0]+Math.cos(t*PI/180)*(MR+.35),MD[1]+Math.sin(t*PI/180)*(MR+.35)]);const g2=G.along(L);wall('pstone',g2,-.02,.33,0,.26,{s:1});for(let d=1;d<g2.len;d+=5.2){const p=g2(d,.6);b.b(frame(p[0],p[1],0),d%10<5?'pblu':'ppnk',-.1,.1,-.1,.1,.2,.34)}}

/* ================================================== mast light with a ring of globes; lattice tower stands in aerial.js ================================================== */
{const[x,y]=P.MAST;b.cyl(F0,'pconc',x,y,.7,.6,0,.5,12);b.cyl(F0,'hsteel',x,y,.14,.08,.5,11.6,12);const R=1.15,z=11.4;for(let i=0;i<10;i++){const t=i/10*2*PI,e=(i+1)/10*2*PI,p=(q,r,h)=>[x+Math.cos(q)*r,y+Math.sin(q)*r,h];b.q('hsteel',p(t,R,z-.04),p(e,R,z-.04),p(e,R,z+.04),p(t,R,z+.04));b.q('hsteel',p(e,R-.06,z-.04),p(t,R-.06,z-.04),p(t,R-.06,z+.04),p(e,R-.06,z+.04));const F=frame(x,y,t);b.b(F,'hsteel',.05,R,-.02,.02,z-.02,z+.02);const g=F.at(R,0);b.cyl(F0,'pglobe',g[0],g[1],.08,.2,z+.04,z+.16,10,false);b.cyl(F0,'pglobe',g[0],g[1],.2,.2,z+.16,z+.3,10,false);b.cyl(F0,'pglobe',g[0],g[1],.2,.07,z+.3,z+.44,10)}b.sb(F0,x-.55,x+.55,y-.55,y+.55,0,.5);b.sb(F0,x-.14,x+.14,y-.14,y+.14,0,11);LC.grLamps.push([x,y,0])}

/* ================================================== stepped seating: grass terraces with pale stone edges ================================================== */
const terr=(L,rows,dep,rise,patch)=>{const K=L.length,nrm=(p,q)=>{const x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y);return[-y/l,x/l]},off=o=>L.map((p,i)=>{const n0=i?nrm(L[i-1],p):null,n1=i<K-1?nrm(p,L[i+1]):null;if(!n0)return[p[0]+n1[0]*o,p[1]+n1[1]*o];if(!n1)return[p[0]+n0[0]*o,p[1]+n0[1]*o];const m=[n0[0]+n1[0],n0[1]+n1[1]],k=2/(m[0]*m[0]+m[1]*m[1]);return[p[0]+m[0]*k*o,p[1]+m[1]*k*o]}),t=(p,z)=>[p[0],p[1],z];
 for(let r=0;r<rows;r++){const z=rise*(r+1),A=off(r*dep),M1=off(r*dep+.5),E=off((r+1)*dep);for(let i=0;i<K-1;i++){b.q('pstone',t(A[i],0),t(A[i+1],0),t(A[i+1],z),t(A[i],z));b.q('pstone',t(A[i],z),t(A[i+1],z),t(M1[i+1],z),t(M1[i],z));b.q('hgrass',t(M1[i],z),t(M1[i+1],z),t(E[i+1],z),t(E[i],z));b.q('pgrn',t(A[i],z-.11),t(A[i+1],z-.11),t(A[i+1],z-.05),t(A[i],z-.05));b.so(F0,[A[i],A[i+1],E[i+1],E[i]],0,z,{});if(r===rows-1)b.q('pconc',t(E[i+1],0),t(E[i],0),t(E[i],z),t(E[i+1],z))}
  b.q('pconc',t(E[0],0),t(A[0],0),t(A[0],z),t(E[0],z));b.q('pconc',t(A[K-1],0),t(E[K-1],0),t(E[K-1],z),t(A[K-1],z))}
 if(patch)poly('pale',patch);const O=off(rows*dep+.6);LC.leafy(O.slice(1).map((q,i)=>[O[i],q,.8,rows*rise+.55]),[],'seating hedge')};
terr(P.SEATC,3,1.9,.38,M4(pc,[[1092,232],[1088,200],[1112,170],[1140,152],[1152,158],[1148,182],[1128,210],[1108,234]]));terr(P.SEATB,3,1.7,.38,M4(pb,[[600,352],[618,322],[660,322],[680,350],[668,372],[612,372]]));function M4(f,L){return L.map(p=>f(...p))}

/* ================================================== topiary square, ring garden, curved seat, planted leaf south of Kravings ================================================== */
{const E=frame(...P.TOPI,.12),rows=[],balls=[];const sq=(r,h,gap)=>{for(let k=0;k<4;k++){const F=E.sub(0,0,k*H2);for(const[p,q]of gap?[[-r,-.7],[.7,r]]:[[-r,r]]){rows.push([F.at(p,-r),F.at(q,-r),.55,h]);b.sb(F,Math.min(p,q),Math.max(p,q),-r-.25,-r+.25,0,h)}}};sq(3.3,.75,1);sq(1.9,.55,1);for(const s of[-1,1])for(const t of[-1,1])balls.push([...E.at(s*3.3,t*3.3),.62,.6]);balls.push([...P.TOPI,.6,.6],[...P.TOPI,1.25,.42]);b.so(E,RC(-.4,.4,-.4,.4),0,1.4);LC.leafy(rows,balls,'topiary')}
{const c=P.RG,ringP=(r0,r1,k,g0,g1)=>{for(let i=0;i<k;i++){const t=i/k*2*PI,e=(i+1)/k*2*PI,q=(t,r)=>[c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r];if(g0!==undefined&&t>g0&&t<g1)continue;PA.stone.push(q(t,r0),q(e,r0),q(e,r1),q(t,r0),q(e,r1),q(t,r1))}},arc=(r,t0,t1)=>{const o=[],k=Math.max(3,Math.ceil((t1-t0)*r/1.1));for(let i=0;i<=k;i++){const t=t0+(t1-t0)*i/k;o.push([c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r])}return o};
 ringP(10.9,12.9,64);ringP(6.6,8,48);poly('stone',disc(c,3.1));for(const t of[.05,PI/2+.3,PI+.1,3*PI/2])PA.stone.push(...(()=>{const F=frame(c[0],c[1],t),Q=RC(2.9,11.2,-.8,.8).map(p=>F.at(...p));return[Q[0],Q[1],Q[2],Q[0],Q[2],Q[3]]})());
 const cuts=[.05,PI/2+.3,PI+.1,3*PI/2],rows=[],balls=[];for(let i=0;i<4;i++){const t0=cuts[i],t1=i<3?cuts[i+1]:cuts[0]+2*PI;for(const r of[13,10.8,8.1,6.5]){const g=1.05/r+.02;wall('pstone',arc(r,t0+g,t1-g),-.08,.08,0,.3,{s:1.4})}for(const r of[9.5,4.9]){const g=1.5/r;const A=arc(r,t0+g,t1-g);for(let j=1;j<A.length;j+=1)if(j%2)rows.push([A[j-1],A[j],.7,.55]);else balls.push([...A[j],.4,.42])}}LC.leafy(rows,balls,'ring garden');b.cyl(F0,'pstone',c[0],c[1],1.5,1.5,0,.45,20);b.cyl(F0,'hsoil',c[0],c[1],1.3,1.3,.45,.46,20);b.so(F0,disc(c,1.5,12),0,.45)}
{const g=G.along(P.CURVE);wall('pstone',g,-.3,.3,0,.45,{s:.8});wall('pwarm',g,-.36,-.3,.32,.38,{s:1.6,solid:0});poly('pale',[...M4(pc,[[935,320],[925,345],[950,366]]),...M4(pc,[[990,362],[1010,352],[985,336],[960,332]])])}
/* the slate garden south of Kravings is in nirvana.js */

/* ================================================== paths ================================================== */
for(const r of P.R){if(r.pk==='z')continue;const g=G.along(r.p),h=r.w/2;band('stone',g,0,g.len,-h,h);for(const p of[r.p[0],r.p.at(-1)])poly('stone',disc(p,h,14));
 for(const s of[-1,1]){
   const open=d=>{const q=g(d,s*(h+.1));return !RoadCurves.meets(q,[r],.32,true)&&Math.hypot(q[0]-P.RG[0],q[1]-P.RG[1])>13.2};
   for(const [a,e] of RoadCurves.spans(0,g.len,open,.8)){
     b.kc(r.pk==='t'?'pstone':'kcc',g,a,e,s>0?h:-h-.16,s>0?h+.16:-h,r.pk==='t'?.22:.09,{s:r.pk==='t'?1.2:1});
     if(r.pk==='t')wall('pgrn',g,s>0?h-.03:-h,s>0?h:-h+.03,.12,.17,{a,e,s:2.4,solid:0});
   }
 }}
/* grass terraces between the eastern paths carry low flower rows */
{const rows=[];for(const r of P.R)if(r.pk==='t'){const g=G.along(r.p);for(let d=3;d<g.len-5;d+=7.6){const p=g(d,r.w/2+1.1),q=g(d+4.6,r.w/2+1.1);if(!roadAt(p,.7,r)&&!roadAt(q,.7,r)&&!roadAt([(p[0]+q[0])/2,(p[1]+q[1])/2],.7,r))rows.push([p.slice(0,2),q.slice(0,2),.7,.45])}}LC.leafy(rows,[],'terrace rows')}
/* benches and lamps along the paths */
{let k=0;for(const r of P.R){if(r.pk==='z')continue;const g=G.along(r.p),h=r.w/2;for(let d=9;d<g.len-6;d+=21,k++){const o=k%2?h+.75:-h-.75,p=g(d,o);if(!roadAt(p,.55,r)){FN.out=1;FN.bench(b,F0,p[0],p[1],0,p[2]);FN.out=0}const e=d+9,q=g(Math.min(e,g.len-1),-Math.sign(o)*(h+.45));if(!roadAt(q,.3,r)){b.cyl(F0,'hblk',q[0],q[1],.06,.045,0,3.5,8);b.cyl(F0,'pglobe',q[0],q[1],.1,.17,3.5,3.62,10,false);b.cyl(F0,'pglobe',q[0],q[1],.17,.05,3.62,3.86,10);b.sb(F0,q[0]-.07,q[0]+.07,q[1]-.07,q[1]+.07,0,3.6);if(k%2)LC.grLamps.push([q[0],q[1],q[2]])}}}}

/* ---------- lay it all down ---------- */
for(const k in FL)if(PA[k].length)flat(cw(PA[k]),...FL[k]);
/* glow of the edge light on the water, evening only */
const gm=new THREE.MeshBasicMaterial({color:0xffa03c,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,vertexColors:true});{const p=[],c=[];for(const[A,E,K,L]of halo)for(const[q,v]of[[A,1],[E,1],[K,0],[A,1],[K,0],[L,0]]){p.push(q[0],.02,-q[1]);c.push(v,v,v)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));gm.side=2;const m=new THREE.Mesh(g,gm);m.name='lake edge glow';m.renderOrder=3;m.visible=false;root.add(m);
 const day=LC.day;LC.day=(d,k)=>{day(d,k);const e=Math.max(0,Math.min(1,(.75-d)*2.4));for(const[q,s]of LED)q.emissiveIntensity=(q===MT.pglobe[0]?.05:0)+s*e;gm.opacity=.34*e;m.visible=e>.02;UN.lit.value=.2+1.45*d+.3*k;fom.opacity=.15+.65*d}}
b.done().put(root,window.HOSTELS_PLAN.mk([0,0],0),{n:'Nirvana park'});
const at=(p,q)=>[p,q];void at;pl('Nirvana lake and fountain',F0,[72.4,-150.6],[78,-181]);pl('Nirvana park: island passage',F0,[MD[0]-MR-4,MD[1]],[MD[0]+6,MD[1]]);pl('Nirvana park: garden terraces',F0,[126,-186.6],[170,-190]);pl('Nirvana park: stepped seating',F0,pc(1120,215),pc(1062,135));
};
