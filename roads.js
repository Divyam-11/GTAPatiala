/* Roads, lanes, yards and dirt tracks that the map data lacks or has out of date, as they stood in December 2026.
   Metres, x east, y north. Traced by eye over the satellite view, on a 20 m grid (about 1.5 m accuracy). Existing road lines stay in data.js; this file adds, retags and removes.
   Surface  conc: pale concrete drive   dirt: unpaved track   none: asphalt */
(()=>{
const ROADS=[/* [surface, width, points] */
 /* main gate */['conc',8,[[664.5,147],[661,148.8],[645,157.3],[633.3,161]]],
 /* faculty housing: drive between the towers */['conc',5,[[-637,83],[-622,85],[-618,60],[-613,20],[-609,-14],[-619,-21]]],['conc',5,[[-529,-69],[-553,-72]]],
 /* hostel yards */['conc',6,[[89,-246],[97,-262],[102,-290],[105,-318],[103,-335]]],['conc',5,[[-109,-311],[-97,-311]]],
 /* pool and courts lane */['conc',5,[[17.5,-86],[14.5,-52],[11,-27]]],
 /* Energy lane */['conc',5,[[553,291],[549,274],[541,262]]],['conc',5,[[656,287],[642,275]]],
 /* parking ground entrance */['conc',6,[[403.5,-224],[392,-226]]],
 /* construction road: from the west road to the cricket ground, then south past the theatre */
 ['dirt',5,[[-579.5,198],[-572,192],[-530,191.5],[-478,197],[-440,199.5],[-400,203],[-365,206.5],[-330,210],[-300,215],[-291,207],[-298,195],[-300,160],[-296,130],[-290,110],[-289,92],[-292,80],[-291,60],[-289,30],[-285,0],[-283,-30],[-280.5,-60],[-281,-84],[-283,-109]]],
 ['dirt',5,[[-478,197],[-477,182],[-487,165],[-505,155],[-520,140],[-522,121]]],['dirt',4,[[-291,82],[-312,83],[-335,80]]],
 /* from the hostel circle round the cricket ground */['dirt',4,[[-236,254],[-250,245],[-265,232],[-283,216],[-300,215]]],['dirt',1.4,[[-254,242],[-240,237],[-222,239],[-200,237],[-185,228],[-165,212],[-150,190],[-142,181],[-126,176]]],
 /* worn paths */['dirt',1.5,[[-101,-17],[-75,-23],[-58,-32],[-40,-32],[-24,-27],[-12,-26]]],['dirt',2.5,[[266,-164],[285,-168],[303,-164],[321,-160]]]],
FOOT=[[[-402,-60],[-379,-61]],[[107,-184],[124,-187],[126,-190],[137,-191.5],[155,-193],[180,-188],[190,-196]],[[124,-187],[130,-181],[158,-176],[169,-179]],[[137,-191.5],[137,-199.5]],[[125,-200],[150,-199],[165,-201],[178,-214],[184,-235]],[[202,-135],[203,-148],[215,-155]]],
YARD=[/* paved */[[78,-238],[96,-236],[100,-258],[88,-258]],[[529,243],[551,246],[546,279],[531,274]],[[-108,-322],[-90,-319],[-91,-301],[-105,-303]]],
OPEN=[[350,-220],[372,-213],[392,-221],[398,-283],[363,-286],[357,-262]],
/* drives around the hostels and faculty towers are pale concrete: first point of each road line in data.js */
CONC=[[-595.6,-419.7],[-318.5,-287.6],[-373.9,-383.8],[-306.4,-409.9],[-382.4,-419.4],[-210.3,-397.9],[-295.3,-407.3],[-177.9,-254.4],[-170,-392.2],[-98.9,-383.2],[28.2,-367.4],[189.2,-346.4],[125.5,-338.3],[125.8,-317],[-675.3,-.7],[-681.6,52.6],[-139.1,268.9],[-512.1,-143.7],[-494,-92],[-529,-47.1]];
/* paved walk from each landmark's entrance [building, u, v in its own frame] to the nearest road it can reach without crossing a building */
const DOOR=[['TJ',4,-29.3],['VP',7.4,-23.5],['ira',-5.8,23.4],['tan',17,54],['hb',-3,26],['me',66.3,-2.5],['me',66.3,13],['au',36,24],['sbi',-7,12],['he',8.6,-5.8],['po',33.8,-2.4],['en',15.4,-2.4],['sa',21.7,-2.4],['sp',8.55,-2.4],['gu',13.6,30],['gd',18.7,30],['sm',3.3,9]];
window.ROADS_PLAN={sight:[],ROADS,YARD,OPEN,pave:[],keep:[],
 clear:[OPEN,...YARD],
 cars:[...[...Array(9)].map((_,i)=>[[356+i*3.05,-235+i*.55],.18]),...[0,1,2,4,5,6,8,9].map(i=>[[395+i*.33,-233-i*2.75],1.44]),...[0,1,3].map(i=>[[533.5,250+i*3.2],1.5])],
 patch(C){const n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  /* the two lanes of the old gate now stop at the wall */for(const q of[[664,120],[630,137]]){const i=C.roads.findIndex(r=>r.p.length===2&&n(r.p[0],q)<1.5);if(i>=0)C.roads.splice(i,1)}
  for(const r of C.roads)if(r.k==='service'&&CONC.some(q=>n(q,r.p[0])<.6))r.s='conc';
  /* Mechanical to D Block: two wide concrete lanes with a belt of trees between them (satellite view and aerial clip of May 2026); the map has one narrow road */
  {const Q=window.BLOCKS_PLAN.at,has=(r,q)=>r.p.some(p=>n(p,q)<1),a=C.roads.find(r=>r.k==='service'&&has(r,[482.3,-20.4])),i=C.roads.findIndex(r=>r.k==='service'&&has(r,[473.3,-37.1])),j=a.p.findIndex(p=>n(p,[482.3,-20.4])<1),J=a.p[j-1],E=a.p.slice(j+1);
   C.roads.splice(i,1);a.p=a.p.slice(0,j);a.w=7;a.s='conc';C.roads.push({k:'service',w:6.8,s:'conc',p:[[...J],Q(20,144),Q(30,145),Q(158,145),Q(195,145),...E.map(p=>[...p])]},{k:'service',w:8.4,s:'conc',p:[[...J],Q(14,136.6),Q(22,133.6),Q(32,133.2),Q(136,133.2),Q(147,134.4),Q(155,138.6),Q(158,145)]},{k:'footway',w:3.4,p:[Q(155,138.6),[593,-13.6],[632.5,-48.5],[622.5,-68],[619.6,-94.4]]});
   /* perimeter road past F and the road between E and F are 8 m wide in the satellite view */for(const r of C.roads)if(r.k==='service'&&(has(r,[638.8,-24.5])&&has(r,[633.4,160.8])||has(r,[619.6,-94.4]))){r.w=8;r.s='conc'}}
  for(const[s,w,p]of ROADS)C.roads.push({k:s==='dirt'?'track':'service',w,p:p.map(q=>[...q]),s});for(const p of FOOT)C.roads.push({k:'footway',w:2,p:p.map(q=>[...q])});
  const LP=window.LANDMARKS_PLAN,inp=(x,y,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
  for(const[k,u,v]of DOOR){const a=(LP[k]||LP.L[k].T).at(u,v),L=[];for(const r of C.roads){if(r.k==='track'||r.redrawn)continue;for(let i=0;i<r.p.length-1;i++){const p=r.p[i],q=r.p[i+1],dx=q[0]-p[0],dy=q[1]-p[1],t=Math.max(0,Math.min(1,((a[0]-p[0])*dx+(a[1]-p[1])*dy)/(dx*dx+dy*dy||1)));L.push([Math.hypot(p[0]+dx*t-a[0],p[1]+dy*t-a[1])-r.w/2,p[0]+dx*t,p[1]+dy*t])}}
   L.sort((x,y)=>x[0]-y[0]);if(L[0][0]<1)continue;const e=L.slice(0,60).find(([,x,y])=>{for(let i=1;i<40;i++){const X=a[0]+(x-a[0])*i/40,Y=a[1]+(y-a[1])*i/40;if(C.buildings.some(b=>[[0,0],[1.2,0],[-1.2,0],[0,1.2],[0,-1.2]].some(([m,o])=>inp(X+m,Y+o,b.o))))return false}return true});
   if(e)C.roads.push({k:'footway',w:2.4,p:[a,[e[1],e[2]]]});(this.links??=[]).push([k,e?+e[0].toFixed(1):null])}
  for(const p of YARD)C.areas.push({k:'yard',n:'',p});C.areas.push({k:'ground',n:'Parking ground',p:OPEN});
  /* gone: the block where the parking ground is, and the shell behind the theatre stage */for(const q of[[376,-264],[-324,24]]){const i=C.buildings.findIndex(b=>!b.n&&n(b.o.reduce((s,p)=>[s[0]+p[0]/b.o.length,s[1]+p[1]/b.o.length],[0,0]),q)<3);if(i>=0)C.buildings.splice(i,1)}
  /* no tree in the line of sight from each viewing spot to the entrance */for(const b of C.buildings)if(b.spot&&(b.s==='shared'||b.s==='gate')){const{x,y,yaw}=b.spot,f=[-Math.sin(yaw),Math.cos(yaw)],r=[f[1],-f[0]],q=(u,v)=>[x+r[0]*u+f[0]*v,y+r[1]*u+f[1]*v];this.sight.push([q(-3,-2),q(3,-2),q(8.5,32),q(-8.5,32)])}
  this.clear.push(...this.sight);this.open=t=>t[3]===3||!this.sight.some(P=>inp(t[0],t[1],P));return this}};
})();
/* sheds along the construction road */
window.ROADS=ctx=>{const{THREE,LC,world}=ctx,{B,frame,mkT}=LC.hk,b=new B(),F=frame(0,0,0),G=frame(364,-298,.05);
/* the brick stacks that stood here were for the new guest house (guesthouse.js) */
for(const[x,y,l,w,m]of[[-560,206,56,6,'hribw'],[-548,177,40,9,'hsolar'],[-466,190.5,24,5,'hblue'],[-434,193.5,26,4,'hribw'],[-400,196.5,24,4,'hribw'],[-350,217,20,5,'hribr'],[-376,66,20,10,'hblue'],[-352,73,8,8,'hblue']]){const E=frame(x,y,.07),z=2.7;b.b(E,m==='hsolar'?'hblue':'hcream',0,l,0,w,0,z);b.b(E,m==='hsolar'?'hblue':m,-.3,l+.3,-.4,w+.4,z,z+.16);for(let u=2;u<l-2;u+=5){b.pic(E,'brown',0,u,u+.95,.05,2.05,-.02);b.pic(E,'win',0,u+1.7,u+2.7,1,1.9,-.02)}b.sb(E,0,l,0,w,0,z+.1)}
void F;const g=new THREE.Group();g.name='roads';world.add(g);b.done().put(g,mkT([0,0],0),{n:'yards and sheds'})};
