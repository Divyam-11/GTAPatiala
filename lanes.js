/* Campus roads rebuilt in 2026: Learning Centre to SBI, library to Hostel M, main gate road.
   Metres, x east, y north, z up. Road lines: OpenStreetMap; cross-sections read by eye from the pictures below.
   Sources  user's photos of 26 December 2026 (red track, shrub bed, lamp strip, ochre walking lane, bollards, brick crossings; user: asphalt side has ordinary white
     markings, cycle and walking side is raised); drone clip of about 20 December 2026 (youtube.com/shorts/AkDQGztwJKI: white edge lines, black and white kerbs, planted
     strip between the lanes, two-armed lamps); drone clip of about October 2026 (youtube.com/shorts/RfeFMVqe7Rs: red track and pale walk on the G Block side, garden
     squares and steel frames in front of G Block, continuous line a third of the way across the library lane); vlog of 25 December 2026 (youtube.com/watch?v=FQD9InWXQLs:
     main gate road, tiled strip and pale concrete in front of Hostel M).
   Walking lane on the east side, behind the R&D gate: the vlog of 25 December 2026, 250-308 s, shows track, planted bed with hedge and bollards, then a buff paver lane with
     a red-brown border. The lanes on the main gate road and from SBI to the Auditorium are drawn the same way by comparison; no close picture of them was found. Their
     lines follow the footways OpenStreetMap draws beside the tracks. Beside the Auditorium wall there is no room for a bed.
   Estimated: all widths, height of the raised side (0.14 m), where the red track stops west of Kravings (x 24), where the breaks fall, garden sizes.
   Cross-section of a raised run: list of [from, to, material, height, kind], offsets in metres to the left of the line; kind k: kerb, r: surface that ramps down at both ends, s: level bed */
(()=>{
const G=window.GROUNDS_PLAN,H=.14,RAMP=1.6,{along,at}=G;
const T0={at:(u,v)=>[376.4+u*Math.cos(.121)-v*Math.sin(.121),-66.1+u*Math.sin(.121)+v*Math.cos(.121)]};/* frame of the tall gate, as in avenue.js */
const N=[[-91,-94],[16,-82],[134,-66],[356,-39],[381,-36]];let f=along(N);
/* distance along the north lane for a given x */const D=x=>{let a=0,b=f.len;for(let i=0;i<40;i++){const m=(a+b)/2;f(m)[0]<x?a=m:b=m}return a};
const q=(x,o)=>f(D(x),o).slice(0,2),band=(x0,x1,o0,o1)=>{const a=[],b=[],n=Math.ceil((x1-x0)/12);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;a.push(q(x,o0));b.unshift(q(x,o1))}return[...a,...b]};
const RUN=[],MED=[],GAP=[];/* since 28 December 2026 the road from Hostel J's crossing to x 275 is flush and drawn by nirvana.js; only its line is kept here */
/* offsets on the library road */const O={n:3.5,nl:4,s:-3.5,k:-3.72,m:-6.6,r0:-6.75,r1:-10.15,w0:-10.3,w1:-14,out:-14.15,lane:-9.4};
/* red pavers between the end of the lanes and the tall gate (avenue.js) */const EAST=[q(349,-14.2),q(351.4,-14.2),q(351.4,-3.7),q(349,-3.7)],EC=[[358,-40],[372,-42],[383,-58],[383,-82],[366,-68],[356,-56]];
/* garden squares and steel frames in front of G Block: x from, x to */const GARD=[],GO=[-14.6,-22.2];
const step=(a,b,s,g)=>{const o=[];for(let d=a;d<b;d+=s)o.push(g(d));return o};
window.LANES_PLAN={N,f,D,q,band,H,RAMP,RUN,MED,GAP,O,EAST,GARD,GO,at,keep:MED.map(([a,b])=>band(a,b,O.k,O.m)),pave:[],
 clear:[band(-88,362,11,-14.6),band(276,351,-14,-23),EC],
 trees:[],
 shrubs:[],
 patch(C){const n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),find=(x,y,k='service')=>C.roads.find(r=>r.k===k&&r.p.some(p=>n(p,[x,y])<1.6)),R=C.roads;
  /* north lane: the map's line cut where the hostel lane crosses, so each part keeps its own width */
  const nw=R.find(r=>r.k==='service'&&n(r.p[0],[-309.2,-114.4])<2&&n(r.p.at(-1),[134,-66])<2),ne=R.find(r=>r.k==='service'&&n(r.p[0],[134,-66])<2&&n(r.p.at(-1),[381,-36])<2),so=R.find(r=>r.k==='service'&&n(r.p[0],[373,-44])<2),J=nw.p.findIndex(p=>n(p,[-91,-94])<1.6);
  const east=nw.p.slice(J);nw.p=nw.p.slice(0,J+1);nw.nl=1;N.splice(0,N.length,...east.map(p=>[...p]),...ne.p.slice(1).map(p=>[...p]));this.f=f=RoadCurves.curve(N,16);
  R.splice(R.indexOf(ne),1);R.push({k:'service',w:7,own:1,nl:1,p:N.map(p=>[...p])});
  /* south side: a lane as far as the pool lane, then the red track and the walk */
  const W0=so.p.at(-1),line=(x0,x1,o,X=[])=>[...new Set([x0,...X,x1])].sort((a,b)=>a-b).map(x=>q(x,o)),XT=[36,55,78,100,130,160,190,214,232,250,268,294,313,332];
  R.splice(R.indexOf(so),1);const V16=east[1];
  void V16;
  const XW=[-60,-30,0,17,...XT],ct=line(-86,349,-8.45,XW),wk=line(-86,349,-12.15,XW),L=G.at(2,0),M=G.at(2,6);
  R.push({k:'cycleway',w:3.4,own:1,p:[W0,...ct,T0.at(8.2,16),T0.at(8.2,-14),[391,-71]]},{k:'footway',w:3.4,own:1,p:[...wk,T0.at(6.6,12),T0.at(6.6,-12),T0.at(20.2,-13),M]});
  for(const x of[17,55,130,268])R.push({k:'footway',w:3,own:1,p:[q(x,0),q(x,-8.45),q(x,-12.15)]});
  /* paths and side lanes that met the old south lane now meet the walk */
  for(const r of R){if(r.own)continue;for(const i of[0,r.p.length-1]){const p=r.p[i];for(const[a,x]of[[[214,-65],214],[[268,-57],268],[[232,-62],232],[[135,-75],130]])if(n(p,a)<1.8&&r.k==='footway')r.p[i]=q(x,-12.15)}}
  {const l=R.findIndex(r=>r.p.length===2&&n(r.p[0],[134,-66])<1.6&&n(r.p[1],[135,-75])<1.6);if(l>=0)R.splice(l,1);const kr=R.find(r=>r.s==='conc'&&n(r.p[0],[55,-81])<1.6);if(kr)kr.p[0]=q(55,-12.15);const kd=R.find(r=>r.s==='conc'&&n(r.p[0],[128,-74])<1.6);if(kd)kd.p[0]=q(130,-12.15)}
  /* parking loop in front of G Block is now garden */{const l=R.findIndex(r=>r.k==='service'&&n(r.p[0],[290,-55])<1.6&&n(r.p.at(-1),[340,-49])<1.6);if(l>=0)R.splice(l,1);const a=C.areas.findIndex(a=>a.k==='parking'&&n(a.p[0],[274,-60])<2);if(a>=0)C.areas.splice(a,1)}
  /* scooter lane beside the red track, gate road */const sb=find(398,-180);this.SB=sb;sb.w=5.7;sb.own=1;sb.nl=1;const ga=R.find(r=>r.k==='service'&&r.p.some(p=>n(p,[497,-304])<1.6)&&r.p.some(p=>n(p,[415,-313])<1.6));this.GA=ga;
  /* the red track keeps clear of the gate road: a planted bed lies between them (vlog, 25 December 2026); the map draws the two lines too close */
  {const c=this.CY=R.find(r=>r.k==='cycleway'&&r.p.some(p=>n(p,[486,-297])<2.5)),X=6.8;{/* stops at the gate road, inside the main gate */const i=c.p.findIndex(p=>p[0]>712);c.p=[...c.p.slice(0,i),[714.8,-261.5],[716.6,-263.2],[717.2,-265.6],[717.3,-270.8]]}c.p=c.p.map(p=>{if(p[0]<424||p[0]>648||p[1]>-268)return p;let m=1e9,o=null;for(let i=1;i<ga.p.length;i++){const a=ga.p[i-1],b=ga.p[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(l*l))),h=Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t);if(h<m){m=h;const s=dx>0?1:-1;o=[a[0]+dx*t-dy/l*s*X,a[1]+dy*t+dx/l*s*X]}}return m<X?o:p})}
  this.NW=[R.find(r=>r.k==='service'&&n(r.p[0],[-512,-144])<2&&n(r.p.at(-1),[-309,-114])<2),nw,R.find(r=>r.k==='service'&&n(r.p[0],[-613,-157])<2)];this.SW=R.find(r=>r.k==='service'&&n(r.p[0],W0)<.5&&r.p.some(p=>n(p,[-309,-123])<2));
  this.NW[0].nl=this.SW.nl=1;
  /* walking lanes beside the other red tracks: every one replaces the thin footway the map has there */
  {const cyc=(x,y)=>R.find(r=>r.k==='cycleway'&&!r.own&&r.p.some(p=>n(p,[x,y])<2.5)),main=this.CY,br=R.find(r=>r.k==='cycleway'&&!r.own&&n(r.p[0],[411.2,-230.6])<1.5&&r!==main),ea=cyc(652,205),tg=r=>along(r.p),off=(g,a,e,o,s=6)=>{const l=[];for(let d=a;d<e;d+=s)l.push(g(d,o).slice(0,2));l.push(g(e,o).slice(0,2));return l},m=tg(main),b=tg(br),t=tg(ea);
   const old=(x,y,X,Y)=>{const i=R.findIndex(r=>r.k==='footway'&&!r.own&&r.p.some(p=>n(p,[x,y])<.8)&&r.p.some(p=>n(p,[X,Y])<.8));return i<0?null:R.splice(i,1)[0]},o1=old(629.6,-273.1,559.8,-282.6),o3=old(650.8,235.3,653,271.8);
   const bend=o1.p.slice().reverse().filter(p=>p[0]>637.5&&p[0]<680&&p[1]>-270),dm=x=>{let q=0,B=1e9;for(let d=430;d<m.len;d+=.5){const h=Math.abs(m(d)[0]-x)+(m(d)[1]<-262&&x>725?50:0);if(h<B){B=h;q=d}}return q};
   const W=(t,p,w,f,x={})=>{const r={k:'footway',w,own:1,walk:f,p:G.smooth(p)};R.push(r);return{t,r,g:along(r.p),w,f,...x}};
   this.WK=[W(main,off(m,243,297.5,3.12),2.2,'ochre',{tight:1}),
    W(main,[...off(m,301,449,4.75),...bend,...off(m,dm(686),dm(708),4.75),[716.5,-256],[720.2,-257.6],[721.7,-261],[721.9,-270.4]],2.6,'ochre',{bed:[301,449],tail:[dm(686),dm(708)]}),
    W(br,off(b,9.5,82.8,5.5,4),2.6,'wash'),W(br,off(b,90.6,114.8,-4.95,4),2.2,'pale',{}),
    W(ea,off(t,5,t.len-1.5,4.45,5),2.3,'ochre',{bed:[5,t.len-1.5]})];
   /* the two loose ends of the old east footway, and paths that met the old footways, now meet the lanes */
   const near=(p,far=9)=>{let B=far,o=null;for(const w of this.WK)for(const q of w.r.p){const h=n(p,q);if(h<B){B=h;o=[...q]}}return o};this.TIE=[];const tie=(r,i)=>{const q=near(r.p[i]);if(q){r.p[i]=q;this.TIE.push(r)}};
   {const i=o3.p.findIndex(p=>n(p,[641.5,175.3])<.8),j=o3.p.findIndex(p=>n(p,[658,295.4])<.8),P1=o3.p.slice(0,i+1),P2=o3.p.slice(j),w=this.WK[4].r.p;P1.push([...w[0]]);P2.unshift([...w.at(-1)]);for(const p of[P1,P2]){const r={k:'footway',w:o3.w,p};R.push(r);this.TIE.push(r)}}
   for(const r of R){if(r.own||r.k==='cycleway'||this.TIE.includes(r))continue;for(const i of[0,r.p.length-1])if([...o1.p,...o3.p.slice(6)].some(p=>n(p,r.p[i])<1.2)&&/footway|path/.test(r.k))tie(r,i)}
   {const r=R.find(r=>r.k==='footway'&&n(r.p.at(-1),[466.3,-244.2])<1.5);if(r){r.p=r.p.slice(0,r.p.findIndex(p=>n(p,[482.2,-249.5])<1)+1);r.p.push(b(75,5.5).slice(0,2));this.TIE.push(r)}}
   const bnd=(g,a,e,o0,o1)=>{const l=[],q=[];for(let d=a;d<=e;d+=3){l.push(g(d,o0).slice(0,2));q.unshift(g(d,o1).slice(0,2))}return[...l,...q]};
   for(const w of this.WK)for(let d=0;d<w.g.len-1;d+=30)this.clear.push(bnd(w.g,d,Math.min(w.g.len,d+31.5),-w.w/2-1,w.w/2+1));
   this.clear.push(bnd(m,300,450,1.5,4),bnd(b,9,82,1.5,7),bnd(t,5,t.len-2,1.5,4));
   /* trees planned earlier that would stand in a lane move off it */
   for(const L of[window.LAUNCH_PLAN,window.LANDMARKS_PLAN])for(const t of L?.trees||[]){if(n(t,[645.6,167.1])<.6){t[0]=641;t[1]=162.5;continue}for(const w of this.WK){let B=9,q=null;for(let d=0;d<w.g.len;d+=.5){const p=w.g(d),h=n(p,t);if(h<B){B=h;q=[d,p]}}if(B<w.w/2+.7){const p=w.g(q[0],(w.t===br&&w.g===this.WK[3].g?-1:1)*(w.w/2+1.5));t[0]=p[0];t[1]=p[1]}}}
   /* trees: a row behind the gate road lane, small ones in the bed */
   const free=(p,k)=>!R.some(r=>!r.redrawn&&r.p.some((a,i)=>i&&(()=>{const c=r.p[i-1],dx=a[0]-c[0],dy=a[1]-c[1],u=Math.max(0,Math.min(1,((p[0]-c[0])*dx+(p[1]-c[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-c[0]-dx*u,p[1]-c[1]-dy*u)<r.w/2+k})()));
   for(let d=316,i=0;d<446;d+=12.5,i++){const p=m(d,8.6+i%3*.5).slice(0,2);if(free(p,1.2))this.trees.push([...p,.5+i%4*.05,i%5===2?1:0])}}
  this.pave=[band(-88,362,4.2,-14.2),band(276,351,-14,-22.6),EAST,...this.WK.map(w=>{const l=[],q=[];for(let d=0;d<=w.g.len;d+=2){l.push(w.g(d,-w.w/2).slice(0,2));q.unshift(w.g(d,w.w/2).slice(0,2))}return[...l,...q]})];
  return this}};
})();

window.LANES=ctx=>{const{THREE,LC,C,T,solid,flat,triPoly,tex,canvas,world}=ctx,U=LC.hk,{B,frame,mkT,pl}=U,P=window.LANES_PLAN,G=window.GROUNDS_PLAN,{f,D,q,H,RAMP,O,at}=P,PI=Math.PI,root=new THREE.Group();root.name='lanes';world.add(root);
let seed=41;const hs=()=>(seed=seed*16807%2147483647)/2147483647,F0=frame(0,0,0),b=new B();
/* ---------- materials ---------- */
const std=(name,o)=>Object.assign(new THREE.MeshStandardMaterial({roughness:.9,...o}),{name}),pic=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const grit=(g,w,h,n,a=.12)=>{for(let i=0;i<n;i++){g.globalAlpha=a*hs();g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*w,hs()*h,1+hs()*2,1+hs()*2)}g.globalAlpha=1};
/* pavers laid in running bond along the lane: u along, v across */
const pav=(base,j,n=[8,8])=>pic(512,512,g=>{g.fillStyle=j;g.fillRect(0,0,512,512);const w=512/n[0],h=512/n[1];for(let r=0;r<n[1];r++)for(let i=-1;i<n[0];i++){const c=base[hs()*base.length|0],k=(hs()-.5)*16,x=(i+(r&1)*.5)*w;g.fillStyle=`rgb(${c.map(v=>v+k|0)})`;g.fillRect(x+1.5,r*h+1.5,w-3,h-3);if(i<0&&r&1)g.fillRect(x+512+1.5,r*h+1.5,w-3,h-3)}grit(g,512,512,5000)});
const KW=pic(256,64,g=>{g.fillStyle='#e9e6dc';g.fillRect(0,0,256,64);g.fillStyle='#232427';g.fillRect(0,0,126,64);g.fillStyle='#8b8880';g.fillRect(126,0,2,64);g.fillRect(254,0,2,64);grit(g,256,64,1600,.25)});
const M={bwk:[std('kerb black and white',{map:KERB.picture(ctx,[KERB.BLACK,KERB.WHITE]),roughness:.86}),1.6,1],crk:[std('kerb concrete',{map:KERB.picture(ctx,[KERB.PLAIN,KERB.PLAIN]),roughness:.9}),2,1],bw:[std('kerb black and white',{map:KW}),1.6,.3],cream:[std('kerb concrete',{map:pic(256,64,g=>{g.fillStyle='#cfc8b6';g.fillRect(0,0,256,64);g.fillStyle='#8f897b';g.fillRect(253,0,3,64);grit(g,256,64,1500,.2)})}),1,.3],
 red:[std('cycle track',{map:pic(512,512,g=>{g.fillStyle='#c8574f';g.fillRect(0,0,512,512);grit(g,512,512,16000,.2);g.globalAlpha=.1;g.strokeStyle='#5f1f1b';g.lineWidth=5;for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,i*130+40);g.bezierCurveTo(170,i*130+10,340,i*130+70,512,i*130+40);g.stroke()}g.globalAlpha=1}),roughness:.8}),4,4],
 pink:[std('cycle track tiles',{map:pav([[196,104,98],[186,92,87],[204,118,110],[178,88,84]],'#8d5450',[10,10])}),2,2],
 line:[std('road paint',{color:0xefe9da}),1,1],yel:[std('lane line',{color:0xe6d9ae}),1,1],
 ochre:[std('walk pavers ochre',{map:pav([[202,172,120],[190,160,108],[212,184,134],[182,150,102]],'#8a7550',[10,20])}),2,2],brown:[std('walk border',{map:pav([[142,94,74],[128,82,66],[154,106,84]],'#5d4438',[10,20])}),2,2],
 pale:[std('walk pavers pale',{map:pav([[200,190,172],[190,180,162],[208,199,182],[184,175,158]],'#8f8776',[8,16])}),2.4,2.4],
 wash:[std('walk washed gravel',{map:pic(1024,1024,g=>{g.fillStyle='#c4a07a';g.fillRect(0,0,1024,1024);const K=['#dcc09a','#b98a60','#a87c58','#e6d0b0','#cb9f74','#94705a','#d2b084'];for(let i=0;i<32000;i++){g.globalAlpha=.45+hs()*.5;g.fillStyle=K[i%7];g.beginPath();g.ellipse(hs()*1024,hs()*1024,1.6+hs()*2.6,1.3+hs()*2,hs()*3,0,7);g.fill()}g.globalAlpha=1})}),2.4,2.4],brk:[std('walk brick edge',{map:pic(128,512,g=>{g.fillStyle='#4b3a33';g.fillRect(0,0,128,512);for(let i=0;i<1;i++){}for(const[x,k]of[[0,0],[64,1]]){g.fillStyle=['#7d4a41','#6d423b'][k];g.fillRect(x+3,0,58,512)}grit(g,128,512,2600,.3)})}),.236,.6],guide:[std('walk guide strip',{map:pic(256,256,g=>{g.fillStyle='#c9a557';g.fillRect(0,0,256,256);for(let i=0;i<5;i++){g.fillStyle='#e0c178';g.fillRect(6,i*51+9,244,30);g.fillStyle='#96753a';g.fillRect(6,i*51+39,244,5)}g.fillStyle='#8b6f3a';g.fillRect(0,0,5,256);grit(g,256,256,2600,.16)})}),.38,.38],joint:[std('walk joint',{color:0x6f5a46}),1,1],
 tact:[std('tactile paving',{map:pic(256,256,g=>{g.fillStyle='#d3a63c';g.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle='#ecca6c';g.beginPath();g.arc(i*32+16,j*32+16,9,0,7);g.fill();g.strokeStyle='#97751f';g.lineWidth=1.6;g.stroke()}g.strokeStyle='#8a6c1e';g.strokeRect(0,0,256,256)})}),.8,.8],
 soil:[std('planting bed',{map:T.dirt,color:0x8a7260}),3,3],zinc:[std('lamp arm',{color:0x9da2a5,roughness:.5,metalness:.4}),1,1],grass:[std('verge',{map:T.lawn||T.grass,color:0xeaffdc}),6,6]};
/* photographed surfaces, by material name */Object.assign(LC.scan??={},{'asphalt 2026':['asph',{abs:1}],'asphalt slow strip':['asph',{abs:1}],'planting bed':['soil',{abs:1}],'hostel lawn':['grass',{abs:1,gloss:1.4,dry:.1}],'verge':['grass',{abs:1,gloss:1.4,dry:.1}],'verge sand':['soil',{abs:1}],'brick crossing':['pave',{abs:1,gloss:1.4}],g_brick:['pave',{abs:1,gloss:1.4}],'strip tiles':['pave',{abs:1,gloss:1.4}],'strip tiles red':['pave',{abs:1,gloss:1.4}],'concrete lane':['asph',{k:.5,bump:.4}]});
Object.assign(U.MT,{lkblk:[std('black steel',{color:0x26282b,roughness:.5,metalness:.4}),1]});
/* ---------- raised runs: strips laid side by side, never on top of each other ---------- */
const GEO={};const quad=(k,p,n,uv)=>{const g=GEO[k]??={p:[],n:[],u:[]};for(const i of[0,1,2,0,2,3]){g.p.push(...p[i]);g.n.push(...n);g.u.push(...uv[i])}};
const P3=(c,z)=>[c[0],z,-c[1]];
/* level or ramping strip between offsets o0<o1 of line g, from a to b; zf gives the height */
const RAISED=new Map();
function top(k,g,a,e,o0,o1,zf,cuts=[]){(RAISED.get(g)||RAISED.set(g,[]).get(g)).push([a,e,o0,o1,zf]);const[,su,sv]=M[k],S=RoadCurves.cuts(g,a,e,cuts,3);
 for(let i=0;i<S.length-1;i++){const c=S[i],d=S[i+1];quad(k,[P3(g(c,o0),zf(c)),P3(g(d,o0),zf(d)),P3(g(d,o1),zf(d)),P3(g(c,o1),zf(c))],[0,1,0],[[c/su,o0/sv],[d/su,o0/sv],[d/su,o1/sv],[c/su,o1/sv]])}}
/* kerb: rounded stones (kerbs.js), drawn at the end when every raised surface is known: beside a surface the edge is only rounded above it, so no gap opens */
const KERBS=[],KK={bw:'bwk',cream:'crk'};function kerb(...a){KERBS.push(a)}
const put3=k=>{const G=GEO[k]??={p:[],n:[],u:[]},su=M[k][1];return(...T)=>{for(const t of T){G.p.push(t.q[0],t.q[2],-t.q[1]);G.n.push(t.n[0],t.n[2],-t.n[1]);G.u.push(t.uv[0]/su,t.uv[1])}}};
function drawKerbs(){for(const[k0,g,a,e,o0,o1,z]of KERBS){if(e-a<.05)continue;const k=KK[k0],w=o1-o0,q=KERB.round(w,z),L=RAISED.get(g)||[],S=RoadCurves.cuts(g,a,e,[],3),J=Math.min(KERB.JOINT,(e-a)/5);
 const lim=(d,o)=>{let m=0;for(const[s,t,p,r,zf]of L)if(d>=s-.02&&d<=t+.02&&o>p-.03&&o<r+.03)m=Math.max(m,zf(Math.max(s,Math.min(t,d))));return m?Math.max(0,Math.min(q,z-m-.003)):q};
 const ring=(d,n,t)=>({at:(o,h)=>[...g(d,o0+o).slice(0,2),h],s:d,way:g(d,(o0+o1)/2)[2],P:KERB.prof(w,z,lim(d,o0),lim(d,o1)),h:z,d:n,t});
 KERB.skin([ring(a,J,-.7),ring(a+J,0,0),...S.slice(1,-1).filter(d=>d>a+J&&d<e-J).map(d=>ring(d,0,0)),ring(e-J,0,0),ring(e,J,.7)],w,put3(k))}}
/* end board of a level bed: a stone laid across */const board=(k,g,d,o0,o1,z,dir)=>{const c=Math.max(d,d+dir*.12);KERB.stone({at:(u,v)=>g(c-v,o0+u)},0,o1-o0,0,.12,0,z,put3(KK[k]),{step:.8})};
/* what you stand on: level pieces, with a slope at each end */
function floor(g,a,e,o0,o1,z=H,ramp=RAMP){const R=(c,d,x)=>solid([g(c,o0),g(d,o0),g(d,o1),g(c,o1)].map(p=>p.slice(0,2)),[],0,z,'',x);
 if(ramp){for(const[c,d,s]of[[a,a+ramp,1],[e-ramp,e,-1]]){const A=g(s>0?c:d,(o0+o1)/2),t=g((c+d)/2,0)[2],ux=Math.cos(t)*s,uy=Math.sin(t)*s;R(c,d,{yf:(x,y)=>z*Math.max(0,Math.min(1,((x-A[0])*ux+(y-A[1])*uy)/ramp)),bf:()=>0})}a+=ramp;e-=ramp}
 const S=RoadCurves.cuts(g,a,e,[],14);for(let i=1;i<S.length;i++)R(S[i-1],S[i],{})}
const slope=(a,e)=>d=>H*Math.max(0,Math.min(1,(d-a)/RAMP,(e-d)/RAMP));
/* red track: edge lines, centre dashes, laid between them */
function track(g,a,e,o0,o1,{tile=0,dash=1}={}){const z=slope(a,e),c=[a+RAMP,e-RAMP],k=tile?'pink':'red',l=.12,i=.12,m=(o0+o1)/2;top(k,g,a,e,o0,o0+i,z,c);top('line',g,a,e,o0+i,o0+i+l,z,c);top('line',g,a,e,o1-i-l,o1-i,z,c);top(k,g,a,e,o1-i,o1,z,c);
 const A=o0+i+l,E=o1-i-l;if(dash){top(k,g,a,e,A,m-.06,z,c);top(k,g,a,e,m+.06,E,z,c);let d=a;for(let s=a+2.2;s+1.4<e;s+=3.8){top(k,g,d,s,m-.06,m+.06,z,c);top('line',g,s,s+1.4,m-.06,m+.06,z,c);d=s+1.4}top(k,g,d,e,m-.06,m+.06,z,c)}
 else{let d=a;for(let s=a+7;s+.3<e-3;s+=8){top(k,g,d,s,A,E,z,c);top('yel',g,s,s+.28,A,E,z,c);d=s+.28}top(k,g,d,e,A,E,z,c)}}
/* walking lane: border course each side, paver field with a brown course every 10 m, warning tiles and a brown band at each end */
/* washed gravel between brick edges, yellow ribbed strip on the left (clip 47 of 28 December 2026) */
function washWalk(g,a,e,o0,o1){const z=slope(a,e),c=[a+RAMP,e-RAMP],s=.3;top('brk',g,a,e,o0,o0+s,z,c);top('wash',g,a,e,o0+s,o1-s-.38,z,c);top('guide',g,a,e,o1-s-.38,o1-s,z,c);top('brk',g,a,e,o1-s,o1,z,c);for(let d=a+RAMP+1;d<e-RAMP;d+=1.95)top('joint',g,d,d+.022,o0+s,o1-s-.38,()=>H+.003)}
function walk(g,a,e,o0,o1,field){if(field==='wash')return washWalk(g,a,e,o0,o1);const z=slope(a,e),c=[a+RAMP,e-RAMP],w=.22,E=[[a,a+RAMP],[e-RAMP,e]];for(const[s,t]of E)top('brown',g,s,t,o0,o1,z);const t0=a+RAMP+.8,t1=e-RAMP-.8;top('tact',g,a+RAMP,t0,o0,o1,z);top('tact',g,t1,e-RAMP,o0,o1,z);
 top('brown',g,t0,t1,o0,o0+w,z);top('brown',g,t0,t1,o1-w,o1,z);let d=t0;for(let s=t0+10;s<t1-4;s+=10.4){piece(d,s);top('brown',g,s,s+.4,o0+w,o1-w,z);d=s+.4}piece(d,t1);
 function piece(c,d){top(field,g,c,d,o0+w,o1-w,z)}}
const bollard=(x,y)=>{PROP('P1',x,y,x*7,{h:.95,s:1.12});b.sb(F0,x-.14,x+.14,y-.14,y+.14,0,.95)};

/* ---------- ordinary white road markings ---------- */
const PA={hpav:[],lawn2:[],asph:[],asphN:[],white:[],yel:[],brick:[],conc:[],sand:[],tile:[],tileP:[]},cw=Q=>{for(let i=0;i<Q.length;i+=3){const[a,b,c]=[Q[i],Q[i+1],Q[i+2]];if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0){Q[i+1]=c;Q[i+2]=b}}return Q};
const strip=(k,g,a,e,o0,o1,s=3)=>{const S=RoadCurves.cuts(g,a,e,[],s);for(let i=1;i<S.length;i++){const c=S[i-1],d=S[i],A=g(c,o0),B1=g(d,o0),C1=g(d,o1),E=g(c,o1);PA[k].push(...[A,B1,C1,A,C1,E].map(p=>[p[0],p[1]]))}};
const {meets,spans}=RoadCurves;
function marks(g,a,e,o0,o1,self,{dash=1,only,exclude=[]}={}){
 const centre=(o0+o1)/2;
 const clear=(d,o)=>!exclude.some(([s,t])=>d>=s&&d<=t)&&
   !meets(g(d,o),self,.46,true)&&!meets(g(d,centre),self,.38);
 for(const o of [o0,o1]){
   const ok=d=>clear(d,o)&&(o!==o0||!only||only.some(([s,t])=>d>=s&&d<=t));
   for(const [s,t] of spans(a,e,ok,1.6))strip('white',g,s,t,o-.07,o+.07);
 }
 if(dash)for(let d=a+1.5;d+3<=e;d+=6){
   // Reject the entire dash if any part enters a crossing.
   if(spans(d,d+3,x=>clear(x,centre),2.999).length)
     strip('white',g,d,d+3,centre-.06,centre+.06);
 }
}

/* ---------- library road, Learning Centre to the hostel lane ---------- */
const d=D,SELF=C.roads.filter(r=>r.own&&r.w===7&&Math.hypot(r.p[0][0]-P.N[0][0],r.p[0][1]-P.N[0][1])<1);
void SELF;
for(const[x0,x1]of P.GAP)strip('brick',f,d(x0),d(x1),O.out,O.k);PA.brick.push(...triPoly(P.EAST));
P.MED.forEach(([x0,x1],i)=>{const a=d(x0),e=d(x1),S=i?O.m:-6.35;kerb('bw',f,a,e,O.k,O.k+.18,.18);if(!i)kerb('bw',f,a,e,S,S+.18,.18);const s0=i?O.r0:S+.18;if(i)kerb('cream',f,a,e,O.r0,O.m,.16);board('bw',f,a,i?O.m:s0,O.k,.18,1);board('bw',f,e,i?O.m:s0,O.k,.18,-1);top('soil',f,a+.12,e-.12,i?O.m:s0,O.k,()=>.1);floor(f,a,e,i?O.m:S,O.k+.18,.16,0)});
for(const[x0,x1]of P.RUN){const a=d(x0),e=d(x1);track(f,a,e,O.r1,O.r0,{tile:1,dash:0});kerb('cream',f,a+RAMP,e-RAMP,O.w0,O.r1,H+.004);for(const[s,t]of[[a,a+RAMP],[e-RAMP,e]])top('cream',f,s,t,O.w0,O.r1,slope(a,e));walk(f,a,e,O.w1,O.w0,'pale');kerb('cream',f,a,e,O.out,O.w1,.16);floor(f,a,e,O.out,O.r0);
 for(const[c,s]of[[a,1],[e,-1]]){for(const o of[-7,-8.45,-9.9])bollard(...f(c-s*.5,o).slice(0,2));for(const o of[-10.6,-13.8])bollard(...f(c-s*.5,o).slice(0,2))}}

/* ---------- Learning Centre to SBI: scooter lane, then the raised side ---------- */
const TF=(u,v=0)=>{const p=at(u,v);return[p[0],p[1],G.TA]},SB=P.SB,ue=241;
strip('asph',TF,19,ue+3,-9.7,-3.95,20);marks(TF,20,ue-3,-9.42,-4.22,[SB]);
for(const[s,t]of spans(19.4,ue-4,u=>!meets(TF(u,-9.9),[SB],.8,1)))kerb('bw',TF,s,t,-9.9,-9.72,.18);
for(const[a,e]of G.SEG){kerb('bw',TF,a,e,-4,-3.82,.18);top('soil',TF,a+.12,e-.12,-3.82,-2.02,()=>.1);board('cream',TF,a,-3.82,-2.02,.16,1);board('cream',TF,e,-3.82,-2.02,.16,-1);kerb('cream',TF,a,e,-2.02,-1.9,.16);track(TF,a,e,-1.9,1.9);kerb('cream',TF,a,e,1.9,2.02,.16);
 top('grass',TF,a+.12,e-.12,2.02,4.45,()=>.11);board('cream',TF,a,2.02,4.45,.16,1);board('cream',TF,e,2.02,4.45,.16,-1);kerb('cream',TF,a,e,4.45,4.6,.16);walk(TF,a,e,4.6,7.4,'ochre');kerb('cream',TF,a,e,7.4,7.55,.16);floor(TF,a,e,-4,7.55)}

/* ---------- main gate road ---------- */
{const g=G.along(P.GA.p),D0=x=>{let a=0,e=g.len;const s=g(0)[0]>g(g.len)[0];for(let i=0;i<40;i++){const m=(a+e)/2;(g(m)[0]<x)===s?e=m:a=m}return a},a=Math.min(D0(424),D0(646)),e=Math.max(D0(424),D0(646)),self=[P.GA];marks(g,a,e,-2.25,2.25,self);
 for(const o of[-2.95,2.77])for(const[s,t]of spans(a,e,d=>!meets(g(d,o),self,.9,1)))kerb('bw',g,s,t,o,o+.18,.18);
 /* bed between the road and the track */const side=g(a)[1]<g(a,1)[1]?1:-1;this_bed(g,a,e,side)}
function this_bed(g,a,e,s){const rows=[];for(const[p,t]of spans(a,e,d=>!meets(g(d,s*3.9),[P.GA,P.CY],1.4,1),6)){const o=s>0?[2.95,4.7]:[-4.7,-2.95];top('soil',g,p+.15,t-.15,...o,()=>.06);kerb('cream',g,p,t,s>0?4.7:-4.82,s>0?4.82:-4.7,.14);rows.push([g(p+.6,s*3.8).slice(0,2),g(t-.6,s*3.8).slice(0,2),.7,.9])}LC.leafy(rows,[],'gate road beds')}
// Build the flush sections from the complement of the raised runs. The same
// stations define the ramp toes, so no red underlay can show through a crossing.
const branch=P.WK[2],fork=branch.t,landing=12,cycleRuns=new Map();
const endPoint=(g,d,o)=>g(d,o).slice(0,2);
const brickPad=points=>PA.brick.push(...triPoly(points,[]));
for(const r of C.roads)if(r.k==='cycleway'&&!r.own){
 const g=G.along(r.p),self=[r,...P.WK.filter(w=>w.t===r).map(w=>w.r)];
 // The first 234 metres of the main route are already in the SBI cross-section.
 const start=r===P.CY?234:r===fork?landing:0;
 const clear=d=>[-1.9,0,1.9].every(o=>!meets(g(d,o),self,.1,1));
 const runs=spans(Math.max(1,start),g.len-1,clear,8);
 cycleRuns.set(r,runs);
 let cursor=start;
 for(const [s,t] of runs){
   if(s>cursor)strip('brick',g,cursor,s,-1.9,1.9);
   track(g,s,t,-1.9,1.9);
   kerb('cream',g,s+RAMP,t-RAMP,1.9,2.02,.16);
   kerb('cream',g,s+RAMP,t-RAMP,-2.02,-1.9,.16);
   floor(g,s,t,-2.02,2.02);
   cursor=t;
 }
 if(cursor<g.len)strip('brick',g,cursor,g.len,-1.9,1.9);
}
// Wind pump junction. A single splayed apron joins both toes to the north
// edge of the main crossing. Project in the SBI frame, not world axes.
{
 const g=G.along(fork.p),w=branch.g,d=landing-9.5;
 const cycle=endPoint(g,landing,-1.9),walk=endPoint(w,d,branch.w/2);
 brickPad([at(155.5,9),at(168,9),cycle,endPoint(g,landing,1.9),
   endPoint(w,d,-branch.w/2),walk]);
 const turn=G.along(P.CY.p);
 brickPad([at(234,-1.9),at(234,1.9),endPoint(turn,235,1.9),endPoint(turn,235,-1.9)]);
}

// Across a side street the two parallel ramps share a paved landing.
 // Match each cross section to the facing edge of its cycle route.
function joinCrossing(w,a,e){
 const g=G.along(w.t.p),f=w.g,h=w.w/2;
 const face=d=>{
   const p=f(d,-h);
   let best=Infinity,edge;
   const stations=g.stations;
   for(let i=1;i<stations.length;i++){
     const A=g(stations[i-1],1.9),B=g(stations[i],1.9);
     const x=B[0]-A[0],y=B[1]-A[1];
     const k=Math.max(0,Math.min(1,((p[0]-A[0])*x+(p[1]-A[1])*y)/(x*x+y*y||1)));
     const q=[A[0]+k*x,A[1]+k*y],l=Math.hypot(q[0]-p[0],q[1]-p[1]);
     if(l<best){best=l;edge=q}
   }
   return [p.slice(0,2),edge,best];
 };
 const S=RoadCurves.cuts(f,a,e,[],.5);
 let prev=face(a);
 for(const d of S.slice(1)){
   const cur=face(d);
   if(Math.max(prev[2],cur[2])<4&&Math.hypot(cur[1][0]-prev[1][0],cur[1][1]-prev[1][1])<2)
     brickPad([prev[0],cur[0],cur[1],prev[1]]);
   prev=cur;
 }
}
// Where three routes meet, use the actual ramp endpoints as the boundary.
{
 const [west,east,,spur]=P.WK,main=G.along(P.CY.p),side=G.along(fork.p);
 const end=cycleRuns.get(fork).at(-1)[1];
 const mainRuns=cycleRuns.get(P.CY);
 const left=mainRuns.filter(([,b])=>b<305).at(-1)?.[1]??300;
 const right=mainRuns.find(([a])=>a>305)?.[0]??315;
 brickPad([endPoint(west.g,west.g.len,-west.w/2),endPoint(main,left,1.9),
   endPoint(main,right,1.9),endPoint(east.g,right-301,-east.w/2),
   endPoint(east.g,0,east.w/2),endPoint(side,end,1.9),endPoint(side,end,-1.9),
   endPoint(spur.g,spur.g.len,spur.w/2),endPoint(spur.g,spur.g.len,-spur.w/2),
   endPoint(west.g,west.g.len-1.6,west.w/2)]);
 // Fill the inter-lane verge up to the first planter, including the ramp corners.
 brickPad([endPoint(east.g,right-301,-east.w/2),endPoint(main,right,1.9),
   endPoint(main,right+2.4,1.9),endPoint(east.g,right-301+2.4,-east.w/2)]);
 brickPad([endPoint(spur.g,spur.g.len,spur.w/2),endPoint(side,end,-1.9),
   endPoint(side,end-1.5,-1.9),endPoint(spur.g,spur.g.len-1.5,spur.w/2)]);
 // Connect the path that changes sides at the Auditorium drive.
 const north=branch.g,south=spur.g;
 brickPad([endPoint(north,north.len,1.1),endPoint(north,north.len,-1.1),
   endPoint(side,83.5,1.9),endPoint(side,83,-1.9),endPoint(side,90.6,-1.9),
   endPoint(south,0,1.1),endPoint(south,0,-1.1),endPoint(side,83,-6.05)]);
}

/* walking lanes beside them, on the same low deck; brick paving on the ground where they come down */
const WLAMP=[];{const hedge=[],balls=[],mine=P.WK.map(w=>w.r);
 for(const w of P.WK){const g=w.g,h=w.w/2,self=[w.r,...P.TIE,...(w.tight?[w.t]:[])],S=spans(w===branch?landing-9.5:.2,g.len-.2,d=>[-h,0,h].every(o=>!meets(g(d,o),self,.45,1)),7),o0=w.tight?-h:-h-.15;let c=w===branch?landing-9.5:0;
  for(const[s,t]of[...S,[g.len,g.len]]){if(s>c){
    strip('brick',g,c,s,-h,h,1);
    if(c>0&&s<g.len)joinCrossing(w,Math.max(0,c-1.2),Math.min(g.len,s+1.2));
  }c=t}
  for(const[s,t]of S){walk(g,s,t,-h,h,w.f);kerb('cream',g,s+RAMP,t-RAMP,h,h+.15,.16);if(!w.tight)kerb('cream',g,s+RAMP,t-RAMP,-h-.15,-h,.16);else top('cream',g,s,t,-h-.12,-h,slope(s,t));floor(g,s,t,w.tight?-h-.1:-h-.15,h+.15);
   for(const[d,z]of[[s,1],[t,-1]])if(d>2&&d<g.len-2)for(const o of[-h+.25,h-.25])bollard(...g(d-z*.35,o).slice(0,2))}
  /* planted bed between track and lane */const T=G.along(w.t.p),sd=1;for(const[a,e]of[w.bed,w.tail].filter(Boolean)){const inn=w.t===P.WK[4].t?4.45-h-.15:w.f==='pale'?4.5-h-.15:3.3;for(const[s,t]of spans(w===branch?landing:a+1,e-1,d=>[2.1,2.7,inn+.2].every(o=>!meets(T(d,o),[w.t,w.r],.7,1)),5)){top('soil',T,s+.12,t-.12,2.02,inn,()=>.11);board('cream',T,s,2.02,inn,.16,1);board('cream',T,t,2.02,inn,.16,-1);floor(T,s,t,2.02,inn,.12,0);
    const m=(2.02+inn)/2;for(let d=s+1;d<t-6;d+=8.6){hedge.push([T(d,m).slice(0,2),T(Math.min(t-1,d+5.4),m).slice(0,2),.62,.62+hs()*.14]);const p=T(d+6.9,m);balls.push([p[0],p[1],.34,.34])}if(w.f==='ochre')for(let d=s+7.4;d<t-3;d+=25.8)WLAMP.push([...T(d,m)])}}}
 LC.leafy(hedge,balls,'walking lane beds')}

/* ---------- hostel lane to Hostel M ---------- */
{const[n1,n2,n3]=P.NW,s=P.SW;for(const r of[n1,n2,n3,s]){if(!r)continue;const g=G.along(r.p);marks(g,1,g.len-1,-r.w/2+.22,r.w/2-.22,[r],{dash:0})}
 /* pale concrete from the fete crossing to the hostel gate */{const g=G.along(s.p);let a=1e9,e=0;for(let d=0;d<g.len;d+=2){const x=g(d)[0];if(x>-556&&x<-312){a=Math.min(a,d);e=Math.max(e,d)}}strip('conc',g,a,e,-s.w/2,s.w/2)}
 /* tiled strip with striped kerbs, carried on from Hostel M to the fete crossing */
 const yOn=(p,x)=>{for(let i=1;i<p.length;i++){const a=p[i-1],c=p[i];if((x-a[0])*(x-c[0])<=0&&a[0]!==c[0])return a[1]+(c[1]-a[1])*(x-a[0])/(c[0]-a[0])}},up=[],lo=[];for(let x=-441;x<=-316;x+=5){up.push([x,yOn(n1.p,x)-n1.w/2-.45]);lo.push([x,yOn(s.p,x)+s.w/2+.45])}
 PA.tile.push(...triPoly([...lo,...up.slice().reverse()]));const u=G.along(up),l=G.along(lo);kerb('bw',u,0,u.len,-.1,.1,.16);kerb('bw',l,0,l.len,-.1,.1,.16);strip('tileP',u,0,u.len,-1,-.35);strip('tileP',l,0,l.len,.35,1);
 const balls=[],bush=(x,y,k)=>{balls.push([x,y,.45,.5*k],[x+.3*k,y+.12,.72,.42*k],[x-.28*k,y-.1,.68,.42*k],[x,y,1.05,.36*k]);b.sb(F0,x-.4,x+.4,y-.4,y+.4,0,1.2)};
 for(let x=-434,i=0;x<-320;x+=11.5,i++)bush(x,(yOn(up,x)+yOn(lo,x))/2,1.25+(i*7%4)*.1);
 for(let U0=558,i=0;U0<1180;U0+=112,i++){if(U0>700&&U0<780)continue;const p=window.HOSTEL_PLAN.I(U0,-50);bush(p[0],p[1],1.3+(i*5%4)*.1)}
 LC.leafy([],balls,'median bushes')}

/* ---------- planting, lamps ---------- */
{const rows=[],balls=[];P.MED.forEach(([x0,x1],i)=>{const o=-5.1;if(i)for(let x=x0+2;x<x1-7;x+=9.5)rows.push([q(x,o+.55),q(x+6.4,o+.55),.55+hs()*.25,.7]);for(let x=x0+2.5;x<x1-1.5;x+=i?4.7:5.6)balls.push([...q(x,o-.55+(hs()-.5)*.5),.32,.3+hs()*.16])});LC.leafy(rows,balls,'median planting');
 const tall=(x,y,a)=>{const E=frame(x,y,a);b.cyl(F0,'fzinc',x,y,.085,.055,0,7.2,10);for(const s of[-1,1])for(let j=0;j<8;j++){const X=v=>s*2.1*v,Z=v=>7.05+1.1*Math.sin(v*1.5),A=[X(j/8),Z(j/8)],Q=[X((j+1)/8),Z((j+1)/8)],p=(u,q,dz)=>P3(E.at(u,q[0]),q[1]+dz),n=[0,1,0],U4=[[0,0],[1,0],[1,1],[0,1]];for(const[u,z]of[[.035,0],[0,.035]])quad('zinc',[p(-u,A,-z),p(-u,Q,-z),p(u,Q,z),p(u,A,z)],n,U4)}for(const s of[-1,1]){b.b(E,'fzinc',-.12,.12,s>0?1.95:-2.6,s>0?2.6:-1.95,8.1,8.19);b.b(E,'hlamp',-.09,.09,s>0?2:-2.55,s>0?2.55:-2,8.07,8.1);}b.sb(F0,x-.1,x+.1,y-.1,y+.1,0,7);LC.grLamps.push([x,y,a])};
 const low=(x,y,a)=>{const E=frame(x,y,a);b.b(E,'hslab',-.2,.2,-.2,.2,0,.4);b.b(E,'lkblk',-.05,.05,-.05,.05,.4,3.5);b.b(E,'lkblk',-.13,.13,-.45,.45,3.5,3.57);b.b(E,'hlamp',-.09,.09,-.4,.4,3.47,3.5);b.sb(F0,x-.2,x+.2,y-.2,y+.2,0,3.4)};
 const A=x=>f(d(x),0)[2];for(const x of[])tall(...q(x,-5.1),A(x));P.RUN.forEach(([a,e])=>{for(let x=a+9;x<e-3;x+=16.5)low(...q(x,-6.1),A(x))});for(const[x,y,a]of WLAMP){PROP('L1',x,y,a,{h:4});b.sb(F0,x-.2,x+.2,y-.2,y+.2,0,3.4)}LC.wlamp=WLAMP;
 window.AVENUE_LANES({strip,track,walk,kerb,top,floor,board,bollard,spans,meets,marks,slope,tall,PA,RAMP,H,b,F0,frame,triPoly,hs,LC,FN:U.FN,blocked:p=>C.buildings.some(q=>{let r=false;for(let i=0,j=q.o.length-1;i<q.o.length;j=i++){const a=q.o[i],e=q.o[j];if((a[1]>p[1])!==(e[1]>p[1])&&p[0]<(e[0]-a[0])*(p[1]-a[1])/(e[1]-a[1])+a[0])r=!r}return r})})}

/* ---------- garden squares and steel frames in front of G Block ---------- */
{/* since 28 December 2026 the stretch from x 275 to the plaza is drawn by gfront.js */const T0=(x,o)=>f(d(x),o);
 const hedge=[],balls=[];for(const[x0,x1]of P.GARD){const c=T0((x0+x1)/2,(P.GO[0]+P.GO[1])/2),E=frame(c[0],c[1],c[2]),W=(x1-x0)/2,Dp=(P.GO[0]-P.GO[1])/2;
  const bed=(u0,u1,v0,v1,m)=>{b.b(E,'hbwhite',u0,u1,v0,v0+.1,0,.12);b.b(E,'hbwhite',u0,u1,v1-.1,v1,0,.12);b.b(E,'hbwhite',u0,u0+.1,v0+.1,v1-.1,0,.12);b.b(E,'hbwhite',u1-.1,u1,v0+.1,v1-.1,0,.12);const p=[[u0+.1,v0+.1],[u1-.1,v0+.1],[u1-.1,v1-.1],[u0+.1,v1-.1]].map(q=>E.at(...q));quad(m,p.map(q=>P3(q,.08)),[0,1,0],p.map(q=>[q[0]/M[m][1],q[1]/M[m][2]]));b.sb(E,u0,u1,v0,v1,0,.12)};
  /* beds at the corners and sides, two frames in the middle joined by a slatted walk */
  const a=W/3;for(const s of[-1,1]){bed(-W,-a-.2,s>0?.9:-Dp,s>0?Dp:-.9,s>0?'grass':'soil');bed(a+.2,W,s>0?.9:-Dp,s>0?Dp:-.9,s>0?'soil':'grass');balls.push([...E.at(-W+1.3,s*2.4),.45,.45],[...E.at(W-1.5,s*2.2),.5,.5],[...E.at(W-3,s*2.9),.35,.35]);hedge.push([E.at(-W+.4,s*(Dp-.45)),E.at(-a-.7,s*(Dp-.45)),.5,.5])}
  for(const s of[-1,1]){const v0=s>0?.75:-Dp+.1,v1=s>0?Dp-.1:-.75,z=2.7,r=.05;b.b(E,'hbwhite',-a+.1,a-.1,v0,v1,0,.05);b.b(E,'hbrick',-a*.55,a*.55,v0+.7,v1-.7,.05,.056);for(const u of[-a+.1,a-.1])for(const v of[v0,v1]){b.bs(E,'lkblk',u-r,u+r,v-r,v+r,0,z)}for(const v of[v0,v1])b.b(E,'lkblk',-a+.1,a-.1,v-r,v+r,z-.1,z);for(const u of[-a+.1,a-.1])b.b(E,'lkblk',u-r,u+r,v0,v1,z-.1,z);
   for(const v of[(v0+v1)/2])b.b(E,'lkblk',-a+.1,a-.1,v-.03,v+.03,z-.08,z-.02)}for(let u=-1;u<1;u+=.22)b.b(E,'hbwhite',u,u+.17,-.75,.75,0,.05)}
 LC.leafy(hedge,balls,'G Block garden')}

/* ---------- lay it all down ---------- */
const lay=(k,m,o,s)=>PA[k].length&&flat(cw(PA[k]),m,o,s),gm=(name,map,color)=>std(name,{map,color});
lay('lawn2',gm('hostel lawn',T.lawn||T.grass,0xe6ffd4),-85.4,6);lay('hpav',std('hostel pavers',{map:pav([[186,178,162],[174,166,150],[196,188,172]],'#857d6b',[8,16])}),-80.99,1.8);lay('sand',gm('verge sand',T.dirt,0xe6d8bc),-85.5,5);lay('asph',gm('asphalt 2026',T.asphalt,0xfff7f6),-80.98,4);lay('asphN',gm('asphalt slow strip',T.asphalt,0xffffff),-80.97,4);lay('conc',gm('concrete lane',T.court,0xaaa493),-80.96,5);lay('brick',gm('brick crossing',T.paver,0xb98f80),-80.3,2.4);lay('tile',gm('strip tiles',T.paver,0xb9b2a6),-80.24,1.1);lay('tileP',gm('strip tiles red',T.paver,0xc9806c),-80.23,1.1);lay('white',std('road paint flat',{color:0xf1eee4}),-80.2,1);
drawKerbs();
for(const k in GEO){const g=new THREE.BufferGeometry(),G1=GEO[k];g.setAttribute('position',new THREE.Float32BufferAttribute(G1.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(G1.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(G1.u,2));M[k][0].side=2;const m=new THREE.Mesh(g,M[k][0]);m.name='lane '+M[k][0].name;m.receiveShadow=true;root.add(m)}
b.done().put(root,mkT([0,0],0),{n:'road fittings'});
const W=F0;pl('Library road: in front of G Block',W,q(300,-12.1),q(200,-11));pl('Library road: pool lane end',W,q(20,-1),q(-40,-4));pl('Scooter lane and raised cycle side',W,at(60,-6.5),at(120,-1));pl('Road to Hostel M',W,[-330,-117.6],[-420,-134]);pl('Main gate road',W,[560,-294.5],[500,-303]);{const g=P.WK[1].g,h=P.WK[2].g,e=P.WK[4].g;pl('Main gate road: curved walk',W,g(246).slice(0,2),g(254).slice(0,2));pl('Main gate road: walking lane',W,g(70).slice(0,2),g(20).slice(0,2));pl('SBI to Auditorium: walking lane',W,h(4).slice(0,2),h(30).slice(0,2));pl('East side: walking lane',W,e(20).slice(0,2),e(70).slice(0,2))}
};
