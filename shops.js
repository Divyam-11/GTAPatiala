/* Shop row west of the SBI road: Nescafe at the south end, the print and stationery shop beside it, a shuttered unit at the north end.
   Metres, x east, y north, z up. Own frame T: u runs north along the front, v goes into the building, so the front faces east (the road) at v = 0.
   Sources
     Position and outline: OpenStreetMap; length 23 m, depth 7.4 m, pale patched roof, forecourt and trees from the satellite view of 2026.
     Nescafe outside: visitor's photo on Google Maps, May 2024 (black front with a white strip and a tall black band, lit sign at the right, outdoor AC unit on the band,
       green grass board with posters on the left, glass shopfront with a double door, round sticker, raised plinth, pale concrete forecourt, tree in a planter, wooden chairs,
       green bin, open gap with a wooden post at the left end, blue-framed shop next door).
     Nescafe inside: visitor's photo on Google Maps, June 2024 (light grey walls, green board with framed posters, tall black steel table with brown stools, glass pastry
       case on a wooden base, till counter, hanging chalkboard, pendant lamp, grey tiles, turquoise swing bin).
   No photo found, so assumed: the whole print shop behind its blue frame, the third unit, the rear wall, back rooms, all heights. Shop signs are plain lettering, not logos. */
(()=>{
const{mk,RC}=window.HOSTELS_PLAN,L=23,D=7.4,T=mk([385.86,-224.3],1.706);
window.SHOPS_PLAN={T,L,D,keep:[],pave:[T.P(RC(-4,23.4,-6.6,0)),T.P(RC(-2.4,0,0,8.6))],clear:[T.P(RC(-5,25,-8,10))],shrubs:[],
 trees:[[...T.at(6.3,-4.5),.4,0],[...T.at(1.5,-9.4),.72,0],[...T.at(12.5,-9),.66,1],[...T.at(20.5,-8.6),.74,0],[...T.at(-7,3),.7,0],[...T.at(9,13.5),.62,0],[...T.at(18,14),.7,1]],
 patch(C){const b=this.b=C.buildings.find(b=>b.o.some(p=>Math.hypot(p[0]-385.7,p[1]+223.1)<1));const a=T.at(5,-9.5),z=T.at(6.6,0);
  Object.assign(b,{n:'Nescafe and print shop',s:'shared',l:1,e:2,o:T.P(RC(0,L,0,D)),h:[],spot:{x:a[0],y:a[1],z:0,yaw:Math.atan2(-(z[0]-a[0]),z[1]-a[1])}});return this}};
})();

window.SHOPS=ctx=>{const{T,L,D,b:bld}=window.SHOPS_PLAN,{THREE,LC,world,canvas,tex}=ctx,U=LC.hk,{B,MT,label,words,frame,RC,h2,FN,zone,pl}=U,PI=Math.PI,H2=PI/2;
const root=new THREE.Group();root.name='Nescafe and print shop';world.add(root);const F=frame(0,0,0),X=frame(T.O[0],T.O[1],T.A),b=new B(),V=(F,u,v,z)=>[...F.at(u,v),z],S=o=>new THREE.MeshStandardMaterial({roughness:.8,...o});
const add=(k,m,s,scan,o)=>{m.name=k;MT[k]=[m,s];if(scan)LC.scan[k]=[scan,o||{}]};
add('sblk',S({color:0x1c1917,roughness:.8}),2);const cv=(w,h,f)=>{const[c,g]=canvas(w,h);f(g,w,h);return tex(c)},tiles=(a,n,d)=>cv(512,512,(g,w)=>{const q=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=(h2(i+d,j*3)-.5)*12;g.fillStyle=`rgb(${a.map(v=>v+k|0)})`;g.fillRect(i*q,j*q,q,q);g.globalAlpha=.05;for(let m=0;m<60;m++){g.fillStyle=m&1?'#fff':'#333';g.fillRect((i+h2(m,i+j))*q,(j+h2(m+9,i*j))*q,5,3)}g.globalAlpha=1}g.fillStyle='#7c7d7b';for(let i=0;i<n;i++){g.fillRect(i*q-1,0,3,w);g.fillRect(0,i*q-1,w,3)}});
add('sgrey',S({color:0xd3d5d3}),3,'plas',{k:.12,bump:.2,wall:1});add('sfloor',S({map:tiles([168,170,169],4,1),roughness:.3}),2.4);add('sfloor2',S({map:tiles([214,210,200],4,5),roughness:.3}),2.4);add('swhite',S({color:0xe9e9e4}),3,'plas',{k:.12,bump:.2,wall:1});
add('sshut',S({map:cv(64,256,(g,w,h)=>{for(let i=0;i<8;i++){const l=g.createLinearGradient(0,i*32,0,i*32+32);l.addColorStop(0,'#6f7577');l.addColorStop(.25,'#b9bec0');l.addColorStop(.8,'#a3a9ab');l.addColorStop(1,'#5d6264');g.fillStyle=l;g.fillRect(0,i*32,w,32)}}),roughness:.5,metalness:.25}),1);add('sturf',S({color:0x4f9132}),1.2,'grass',{});
add('sblue',S({color:0x2f6fa8,roughness:.5}),1);add('sbrown',S({color:0x5a3624,roughness:.5}),1);add('sturq',S({color:0x2fb3ad,roughness:.4}),1);add('spaper',S({color:0xf3f1ea,emissive:0x1c1b18}),1);add('scop',S({color:0xd9dadb,roughness:.45}),1);add('scopd',S({color:0x4a4e54,roughness:.5}),1);
const G=.3,ZO=2.9,ZS=3.02,TOP=4.32,RO=3.95,CE=3.5,P0=9.35,P1=17.4;
const lab=(E,u,v,z,w,h,fn,o)=>label(root,X.sub(...E.inv0,E.A0),u,v,z,w,h,fn,o);
/* sub-frame that remembers where it sits, so signs (world) and boxes (local) use the same numbers */
const fr=(u,v,a)=>{const E=frame(0,0,0).sub(u,v,a);E.inv0=[u,v];E.A0=a;return E},E0=fr(0,0,0);
/* wall with openings: [centre, halfwidth, z0, z1]; collision included */
const wall=(E,l,z0,z1,m,mi,H=[],t=.2)=>{for(const[p,q,a,c]of LC.pieces(l,z0,z1,H))if(q-p>.02&&c-a>.02){b.b(E,m,p,q,0,t,a,c);if(mi)b.w(E.sub(q+p,t+.004,PI),mi,p,q,a,c);b.sb(E,p,q,0,t,a,c)}};

/* ---------- shell ---------- */
b.bs(F,'hslab',-.15,L+.1,-1.5,D,0,G);b.bs(F,'hslab',3.6,17.6,-1.95,-1.5,0,.15);b.f(F,'hslab',RC(-4,23.4,-6.6,-1.5),.05);b.sb(F,-4,23.4,-6.6,-1.5,0,.05,{});for(const[p,q,v]of[[-4,23.4,-6.6]])b.w(F,'hslab',p,q,0,.05,v);for(let u=.5;u<23;u+=4.6)b.b(F,'hgrey',u,u+.025,-6.6,-1.95,.05,.053);b.b(F,'hgrey',-4,23.4,-4.3,-4.275,.05,.053);
/* south end, north end, rear */
{const e=fr(0,D,-H2);wall(e,D,G,RO,'hcream','sgrey');b.b(e,'sblk',D-.35,D+.02,-.02,.06,G,TOP);const n=fr(L,0,H2);wall(n,D,G,RO,'hcream','swhite');const r=fr(L,D,PI);wall(r,L,G,RO,'hcream','sgrey',[[L-2.2,.5,G,G+2.1],[L-16.72,.5,G,G+2.1]]);
 for(const u of[2.2,16.72]){const x=L-u;b.pic(r,'brown',0,x-.5,x+.5,G,G+2.1,.06);b.sb(r,x-.5,x+.5,0,.2,G,G+2.1);b.pic(fr(u-x,D-.15,0),'brown',0,x-.5,x+.5,G,G+2.1,0);b.bs(r,'hslab',x-.8,x+.8,-.9,0,0,.18)}for(const u of[6.4,11.4,19.6]){const x=L-u;b.pic(r,'win',u*3|0,x-.6,x+.6,1.75,2.75,-.02);b.b(r,'hslab',x-.75,x+.75,-.3,.02,2.85,2.95);b.b(r,'hslab',x-.7,x+.7,-.1,.02,1.66,1.75)}
 for(const u of[4.6,9.8,18.2]){const x=L-u;b.b(r,'hsheet',x-.42,x+.42,-.4,-.06,2.2,2.8);b.b(r,'hblk',x-.3,x+.12,-.41,-.4,2.27,2.73);b.b(r,'hblk',x-.3,x-.26,-.36,0,2.1,2.2);b.b(r,'hblk',x+.26,x+.3,-.36,0,2.1,2.2)}for(const u of[3.4,13.2]){const x=L-u;b.cyl(r,'hfr',x,-.09,.055,.055,.1,RO,8,false)}
 for(const E of[e,n,r])b.b(E,'hcream',0,E===r?L:D,-.03,.2,RO,TOP)}
/* roof: pale, patched */b.so(F,RC(0,L,0,D),CE,RO,{top:1});b.f(F,'hroof',RC(.15,L-.15,.15,D-.15),RO);for(const[a,c,d,e]of[[1,6,1,3.4],[7.5,12.4,2.6,6.4],[14,19,.8,4],[19.6,22,3,6.6],[2.4,5.6,4.4,6.6]])b.f(F,'hwh',RC(a,c,d,e),RO+.012);b.tank(F,20.6,5.4,RO);b.tank(F,15.4,5.9,RO,'hblk');b.b(F,'hblk',L-.4,L-.3,.6,3,RO+.4,RO+.45);
/* partitions, ceilings, floors */
for(const u of[P0,P1])wall(fr(u+.1,.2,H2),D-.4,G,CE,'sgrey',null,[],.2);b.f(F,'sfloor',RC(.2,P0-.1,.1,D-.2),G+.004);b.f(F,'sfloor2',RC(P0+.1,P1-.1,.1,D-.2),G+.004);for(const[a,c]of[[.2,P0-.1],[P0+.1,P1-.1]])b.f(F,'hwh',RC(a,c,.1,D-.2),CE,false);

/* ---------- Nescafe: black front ---------- */
b.bs(F,'sblk',0,4,-.02,.2,G,ZO);b.w(fr(4,.204,PI),'sgrey',0,3.8,G,ZO);for(let u=1;u<4;u+=1)b.b(F,'hblk',u,u+.012,-.026,-.02,G,ZO);
b.b(F,'hwh',0,P0,-.1,.2,ZO,ZS);b.b(F,'sblk',0,P0,-.12,.2,ZS,TOP);b.w(fr(P0-.1,.204,PI),'sgrey',0,P0-.3,ZO,CE);for(let u=2.35;u<P0;u+=2.35)b.b(F,'hblk',u,u+.012,-.126,-.12,ZS,TOP);b.sb(F,0,P0,-.12,.2,ZO,TOP);
/* glass with a double door, both leaves open inwards */
{const post=u=>b.b(F,'hblk',u-.04,u+.04,0,.1,G,ZO);for(const u of[4.04,5.68,7.52,P0-.14])post(u);for(const[p,q]of[[4.04,5.68],[7.52,P0-.14]]){b.b(F,'hgl',p+.04,q-.04,.045,.055,G+.1,ZO-.08);b.b(F,'hblk',p,q,0,.1,G,G+.1);b.b(F,'hblk',p,q,0,.1,ZO-.08,ZO);b.sb(F,p,q,0,.1,G,ZO)}b.b(F,'hblk',5.68,7.52,0,.1,2.52,2.58);b.b(F,'hgl',5.72,7.48,.045,.055,2.58,ZO-.08);b.b(F,'hblk',5.68,7.52,0,.1,ZO-.08,ZO);b.sb(F,5.68,7.52,0,.1,2.5,ZO);
 for(const s of[0,1]){const e=fr(s?7.46:5.74,.08,H2);b.b(e,'hgl',.04,.84,-.006,.006,G+.1,2.42);for(const[p,q]of[[0,.05],[.83,.88]])b.b(e,'hblk',p,q,-.02,.02,G+.02,2.5);for(const[p,q]of[[G+.02,G+.1],[2.42,2.5]])b.b(e,'hblk',0,.88,-.02,.02,p,q);b.b(e,'hsteel',.74,.77,-.06,.06,1.1,1.6);b.sb(e,0,.88,-.03,.03,G,2.5)}
 lab(E0,8.35,.03,1.75,.62,.62,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#4b2d1e';g.beginPath();g.arc(w/2,h/2,w*.49,0,7);g.fill();g.strokeStyle='#cfc6b8';g.lineWidth=w*.02;g.beginPath();g.arc(w/2,h/2,w*.43,0,7);g.stroke();words(null,'#efe6d6',['freshly',.36,.13,500],['brewed coffee',.52,.13,700])(g,w,h);g.beginPath();g.ellipse(w/2,h*.7,w*.1,h*.06,0,0,7);g.fill()},{clear:1});
 for(const[u,z,w,h]of[[4.5,1.7,.21,.3],[4.8,1.62,.21,.3],[8.9,1.2,.21,.3]])b.b(F,'spaper',u,u+w,.03,.04,z,z+h)}
/* sign, lit */lab(E0,6.95,-.135,3.68,3.5,.78,(g,w,h)=>{g.fillStyle='#17181a';g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f6f6f4';g.font=`800 ${h*.66}px Archivo,sans-serif`;g.fillText('NESCAFE',w/2,h*.55);g.fillStyle='#d3202a';g.fillRect(w*.845,h*.1,w*.05,h*.075)},{glow:.55});
/* AC unit on the band */b.b(F,'hsheet',3.15,4.05,-.5,-.16,3.2,3.85);b.cyl(fr(0,0,0),'hsteel',3.2,-.3,.02,.02,ZO,3.2,6,false);{const e=fr(3.42,-.505,0);for(let i=0;i<12;i++){const p=j=>V(e,.12+Math.cos(j/12*2*PI)*.24,0,3.52+Math.sin(j/12*2*PI)*.24);b.q('hblk',V(e,.12,0,3.52),p(i),p(i+.5),p(i+1))}}for(const u of[3.25,3.9])b.b(F,'hblk',u,u+.04,-.5,-.12,3.14,3.2);
/* green board with posters */
const cup=(g,x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-s*.32,y-s*.2);g.lineTo(x+s*.32,y-s*.2);g.lineTo(x+s*.2,y+s*.32);g.lineTo(x-s*.2,y+s*.32);g.fill();g.lineWidth=s*.07;g.strokeStyle=c;g.beginPath();g.arc(x+s*.34,y,s*.13,-1.4,1.6);g.stroke();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=s*.035;for(const d of[-.12,.06]){g.beginPath();g.moveTo(x+d*s,y-s*.27);g.quadraticCurveTo(x+(d+.08)*s,y-s*.37,x+d*s,y-s*.47);g.stroke()}};
const poster=k=>(g,w,h)=>{const P=[['#7a1f1c','#f2e4cf'],['#3b241a','#e9c98d'],['#c9a26b','#4a2516'],['#1f4f3c','#f1ead8'],['#e8dfcc','#8a1f1c'],['#26282c','#d8b27a'],['#a8641f','#fff2dc']][k%7];g.fillStyle=P[0];g.fillRect(0,0,w,h);g.strokeStyle='#121212';g.lineWidth=w*.05;g.strokeRect(0,0,w,h);cup(g,w/2,h*.5,w*.62,P[1]);g.fillStyle=P[1];g.fillRect(w*.2,h*.82,w*.6,h*.03);g.fillRect(w*.3,h*.88,w*.4,h*.02)};
const board=(E,u0,u1,z0,z1,v,big)=>{b.b(E,'sturf',u0,u1,v-.05,v,z0,z1);for(const[p,q,a,c]of[[u0-.05,u1+.05,z0-.05,z0],[u0-.05,u1+.05,z1,z1+.05],[u0-.05,u0,z0,z1],[u1,u1+.05,z0,z1]])b.b(E,'hblk',p,q,v-.08,v,a,c);const w=u1-u0,h=z1-z0,m=(u0+u1)/2;if(big)lab(E,m,v-.06,(z0+z1)/2,.78,1.1,poster(0));const n=big?3:0;let k=1;for(let i=0;i<(big?2:4);i++)for(let j=0;j<(big?3:2);j++){const x=big?0:u0+w*(i+.5)/4,y=z0+h*(j+.5)/(big?3:2);if(!big){lab(E,x,v-.06,y,.42,.58,poster(k++));continue}for(const s of[-1,1])if(k<12)lab(E,m+s*(.68+i*.46),v-.06,y+(k%3-1)*.03,.33,.44,poster(k++))}};
board(E0,.45,3.65,.95,2.62,-.02,1);

/* ---------- Nescafe: inside ---------- */
board(fr(.21,.6,H2),.35,3.1,1.35,2.75,0,0);
const stool=(u,v)=>{b.prop('H26',F,u,v,G,u,{in:1,sx:.95,sy:.74/.7,sz:.95,col:MT.sbrown[0].color});b.sb(F,u-.17,u+.17,v-.17,v+.17,G,G+.74)};
const high=(u0,u1,v0,v1)=>{const n=Math.max(1,Math.round((u1-u0)/1.5)),l=(u1-u0)/n;for(let i=0;i<n;i++)b.prop('H16',F,u0+(i+.5)*l,(v0+v1)/2,G,0,{in:1,sx:l/1.8,sy:1.06/.76,sz:(v1-v0)/.8,col:MT.sblk[0].color});b.sb(F,u0,u1,v0,v1,G,G+1.06)};
high(.75,3.35,.95,1.5);for(const u of[1.3,2.1,2.9])stool(u,1.85);high(4.2,5.3,.3,.75);stool(4.75,1.1);FN.table(b,F,2.1,3.55,G,1.2,'sbrown','hoak');
/* store room in the corner, counter with the glass case, back counter with machines */
{const s=fr(.2,4.75,0);wall(s,4,G,CE,'sgrey',null,[[3.2,.42,G,G+2.05]],.12);b.pic(s,'brown',0,2.78,3.62,G,G+2.05,.04);b.sb(s,2.78,3.62,0,.12,G,G+2.05);wall(fr(4.2,4.87,H2),2.33,G,CE,'sgrey',null,[],.12);
 const c=fr(0,4.7,0);b.b(c,'hwal',4.5,6.5,0,.62,G,G+.62);b.b(c,'sblk',4.46,6.54,-.03,.65,G,G+.08);for(let u=4.75;u<6.4;u+=.42)b.b(c,'hoak',u,u+.02,-.008,0,G+.1,G+.6);for(const z of[.66,.93])b.b(c,'hlamp',4.55,6.45,.12,.56,G+z,G+z+.018);b.b(c,'hgl',4.5,6.5,0,.012,G+.62,G+1.28);for(const u of[4.5,6.488])b.b(c,'hgl',u,u+.012,0,.62,G+.62,G+1.28);b.b(c,'hsteel',4.48,6.52,-.01,.63,G+1.28,G+1.32);
 for(let i=0;i<18;i++){const u=4.68+(i%9)*.2,z=G+(i<9?.68:.95);b.b(c,['hoak','sbrown','hyel','hcream2','hcur'][(i*7)%5],u,u+.13,.2+(i%3)*.06,.36+(i%3)*.06,z,z+.05+(i%4)*.015)}b.sb(c,4.46,6.54,-.03,.65,G,G+1.3);
 b.b(c,'hwal',6.54,8.3,0,.6,G,G+1);b.b(c,'sblk',6.5,8.34,-.04,.64,G+1,G+1.04);b.sb(c,6.5,8.34,-.04,.64,G,G+1.04);b.prop('X14',c,7.19,.32,G+1.04,PI,{in:1});b.b(c,'scop',7.7,7.9,.12,.36,G+1.04,G+1.12);b.b(c,'hchr',8.05,8.13,.2,.28,G+1.04,G+1.16);
 const k=fr(0,6.5,0);b.b(k,'hwal',4.4,9.1,0,.68,G,G+.9);b.b(k,'hgran',4.36,9.14,-.03,.7,G+.9,G+.95);b.sb(k,4.36,9.14,-.03,.7,G,G+.95);
 const z=G+.95;b.b(k,'hsteel',5,5.85,.15,.6,z,z+.42);b.b(k,'hblk',5.03,5.82,.13,.15,z+.16,z+.36);b.b(k,'hblk',5.05,5.8,.0,.15,z,z+.03);for(const u of[5.2,5.42,5.64])b.b(k,'hblk',u,u+.04,.06,.15,z+.16,z+.2);b.b(k,'hchr',6.1,6.45,.2,.6,z,z+.62);b.b(k,'hblk',6.14,6.41,.18,.2,z+.12,z+.4);for(let i=0;i<6;i++)b.cyl(k,'hwh',6.75+(i%3)*.12,.25+(i>2?.13:0),.04,.045,z,z+.14+(i%2)*.1,8);b.b(k,'hsteel',7.5,8.05,.12,.6,z,z+.3);b.b(k,'hblk',7.55,8,.11,.12,z+.05,z+.25);b.b(k,'hwh',8.4,8.95,.1,.65,z,z+.5);
 b.w(k,'htile',4.35,9.2,G+.95,G+1.75,.685);for(const[u,t]of[[5.25,'COFFEE'],[6.75,'TEA'],[8.25,'SNACKS']])lab(k,u,.66,2.72,1.4,.72,(g,w,h)=>{words('#1d1b1a','#f1e8d8',[t,.2,.2,800])(g,w,h);g.fillStyle='#8f8576';for(let i=0;i<4;i++){g.fillRect(w*.1,h*(.42+i*.13),w*(.34+h2(i,u)*.16),h*.035);g.fillRect(w*.76,h*(.42+i*.13),w*.12,h*.035)}},{glow:.25});
 /* hanging chalkboard */b.b(c,'hoak',6.7,7.9,.1,.13,2.45,3.05);lab(c,7.3,.095,2.75,1.1,.52,(g,w,h)=>{words('#26302b','#e9ecdf',['Hot  &  Cold',.34,.26,500],['Ask at the counter',.68,.17,400])(g,w,h)});for(const u of[6.85,7.72])b.b(c,'hblk',u,u+.012,.11,.12,3.05,CE);
 /* pendant lamps, swing bin, notice */for(const[u,v]of[[2,1.25],[5,3.2],[7.4,3.2],[2.1,3.55]])b.prop('X08',F,u,v,CE-.85,u,{in:1});for(const u of[2.4,6.6])FN.tube(b,F,u,2.4,CE-.02,1.2);
 b.prop('H56',F,8.75,.75,G,0,{in:1,s:.85,col:MT.sturq[0].color});b.sb(F,8.55,8.95,.55,.95,G,G+.7);b.prop('X03',F,8.15,.33,2.97,PI,{in:1})}

/* ---------- print and stationery shop: blue frame ---------- */
{const a=P0,c=P1,W=c-a;b.b(F,'hcream',a,c,-.04,.2,ZO,TOP);b.sb(F,a,c,-.04,.2,ZO,TOP);b.w(fr(c-.1,.204,PI),'swhite',0,W-.2,ZO,CE);for(const u of[a,a+2.7,a+4.95,c-.14])b.b(F,'sblue',u,u+.14,-.05,.12,G,ZO);b.b(F,'sblue',a,c,-.05,.12,ZO-.12,ZO);b.b(F,'sblue',a,c,-.1,-.04,ZO,ZO+.08);
 for(const[p,q]of[[a+.14,a+2.7],[a+5.09,c-.14]]){b.b(F,'sblue',p,q,-.03,.1,G,G+.75);b.b(F,'hgl',p,q,.03,.04,G+.75,ZO-.12);b.b(F,'sblue',(p+q)/2-.03,(p+q)/2+.03,0,.08,G+.75,ZO-.12);b.sb(F,p,q,-.03,.12,G,ZO)}for(const u of[a,a+2.7,a+4.95,c-.14])b.sb(F,u,u+.14,-.05,.12,G,ZO);
 /* sliding leaf pushed aside */b.b(F,'hgl',a+3,a+3.7,.09,.1,G+.05,2.6);for(const u of[a+2.98,a+3.68])b.b(F,'sblue',u,u+.04,.08,.11,G+.03,2.62);b.sb(F,a+2.84,a+3.72,.08,.12,G,2.6);
 lab(E0,(a+c)/2,-.06,3.66,6.6,.86,(g,w,h)=>{words('#1f4f86','#ffffff',['PRINT  &  STATIONERY',.36,.46,800],['PRINTOUT   PHOTOSTAT   SCAN   SPIRAL BINDING   LAMINATION',.77,.17,600,'#ffe08a'])(g,w,h)},{glow:.3});
 for(const[u,z]of[[a+.4,1.5],[a+.72,1.55],[a+1.7,1.45],[a+2.05,1.5],[a+5.5,1.5],[a+6.1,1.42],[a+7,1.52]])b.b(F,(u*10|0)%3?'spaper':'hyel',u,u+.21,.015,.025,z,z+.3);
 /* counter with two computers; way through at the right end */const k=fr(0,2.55,0);b.b(k,'hoak',a+.1,a+5.7,0,.6,G,G+.96);b.b(k,'hwh',a+.1,a+5.76,-.05,.65,G+.96,G+1);b.b(k,'sblue',a+.1,a+5.7,-.012,0,G+.08,G+.2);b.sb(k,a+.1,a+5.76,-.05,.65,G,G+1);
 for(const u of[a+1.2,a+3.6])b.prop('H33',k,u+.25,.36,G+1,PI,{in:1});for(let i=0;i<5;i++)b.b(k,['spaper','sblue','hyel','hgrn','hchr'][i],a+2.2+i*.2,a+2.36+i*.2,.12,.34,G+1,G+1.03+i*.02);b.cyl(k,'sblue',a+4.9,.2,.04,.045,G+1,G+1.12,8);
 /* photocopiers */const cop=(u,v,t)=>{const e=fr(u,v,t);b.prop('H39',e,0,0,G,0,{in:1});b.sb(e,-.36,.62,-.44,.34,G,G+1.1)};
 cop(a+1.3,5,0);cop(a+2.7,5,0);cop(a+4.2,5,0);
 /* shelves of paper along the back, stationery on the north wall */const r=fr(0,6.72,0);{const l=c-1.5-a,n=Math.max(1,Math.round(l/1.3));for(let i=0;i<n;i++)b.prop('X10',r,a+.2+(i+.5)*l/n,.21,G,0,{in:1,sx:l/n/1.22,sy:1.28,sz:1.05})}b.sb(r,a+.2,c-1.3,0,.46,G,G+2.5);
 const n=fr(c-.1,2.4,-H2);if(MT.gshel)b.w(n,'gshel',.1,2,G+.2,G+2.3,-.3,[0,0,1,1]);b.b(n,'hoak',.05,2.05,-.29,0,G,G+2.35);b.b(n,'hoak',.05,2.05,-.34,-.29,G,G+.2);b.sb(n,.05,2.05,-.34,0,G,G+2.35);
 /* pen and notebook stand by the south wall */const s=fr(a+.1,.4,H2);if(MT.gshel)b.w(s,'gshel',.1,1.9,G+.9,G+2.2,-.22,[0,0,.8,.6]);b.b(s,'hoak',.05,1.95,-.21,0,G,G+2.25);b.sb(s,.05,1.95,-.24,0,G,G+2.25);
 lab(fr(0,6.7,0),(a+c)/2,-.02,3.12,4.6,.42,words('#f4f2ea','#1f4f86',['Bring your file on a pen drive or by mail',.52,.44,600]));for(const u of[a+2,a+4,a+6])for(const v of[1.4,4])FN.tube(b,F,u,v,CE-.02,1.2);FN.fan(b,F,a+4,3.3,CE)}

/* ---------- third unit: shutter down ---------- */
{const a=P1,c=L;b.b(F,'hcream',a,c,-.04,.2,ZO,TOP);b.b(F,'hcream',a,a+.35,-.04,.2,G,ZO);b.b(F,'hcream',c-.35,c,-.04,.2,G,ZO);b.w(F,'sshut',a+.35,c-.35,G,ZO,.06,[0,0,1,4]);b.b(F,'hsteel',a+.35,c-.35,.02,.1,G,G+.09);b.b(F,'hsheet',a+.3,c-.3,-.2,-.02,ZO-.05,ZO+.3);b.sb(F,a,c,-.04,.2,G,TOP);b.b(F,'hsheet',a+.6,c-.6,-.09,-.04,3.35,4.05)}
b.b(F,'hslab',-.05,L+.05,-.16,.24,TOP,TOP+.06);

/* ---------- forecourt: planter with the tree, chairs, bin, motorcycles, gap with a wooden post ---------- */
{for(const[p,q,m,n]of[[5.3,7.3,-5.5,-5.35],[5.3,7.3,-3.65,-3.5],[5.3,5.45,-5.35,-3.65],[7.15,7.3,-5.35,-3.65]])b.b(F,'hconc',p,q,m,n,.05,.5);b.f(F,'hsoil',RC(5.45,7.15,-5.35,-3.65),.42);b.sb(F,5.3,7.3,-5.5,-3.5,0,.5);for(const[u,v]of[[5.75,-5],[6.85,-5.05],[5.8,-3.95],[6.9,-4]])FN.bush(b,F,u,v,.42,.42);
 b.b(F,'hconc',.1,2.9,-2.75,-2.05,.05,.42);b.f(F,'hsoil',RC(.2,2.8,-2.65,-2.15),.425);b.sb(F,.1,2.9,-2.75,-2.05,0,.42);for(let u=.5;u<2.8;u+=.55)FN.bush(b,F,u,-2.4,.42,.38);
 for(const[u,v,n]of[[2.2,-4.4,3],[9.4,-3.6,3],[10.6,-5.3,2]]){b.prop('H27',F,u,v,.05,u,{sx:.62,sy:.95,sz:.62});FN.out=1;b.sb(F,u-.3,u+.3,v-.3,v+.3,0,.74);for(let i=0;i<n;i++){const t=i/n*2*PI+u;FN.chair(b,F,u+Math.cos(t)*.72,v+Math.sin(t)*.72,.05,t+PI,'hoak')}FN.out=0}
 b.prop('H56',F,3.75,-1.15,G,0,{col:MT.hgrn[0].color});b.sb(F,3.5,4,-1.4,-.9,G,G+.8);
 /* parked two-wheelers: shared models of props.js (M3 motorcycle, M4 scooter); t is the way the front wheel points */const moto=(u,v,t,id,col)=>{const p=X.at(u,v);window.PROP(id,p[0],p[1],X.A+t+H2,{z:.05,col});b.sb(fr(u,v,t),-.92,.92,-.3,.3,0,1)};
 moto(-2.3,-3.6,H2+.25,'M4','#7a2420');moto(-3.2,-3.4,H2+.2,'M3','#17181a');moto(20.8,-4.2,H2-.2,'M4','#2b3d66');moto(19.7,-4.1,H2-.25,'M3','#23262b');
 b.f(F,'hpav2',RC(-2.4,-.15,-1.5,8.6),.04);b.bs(F,'hwal',-1.75,-1.6,.1,.25,0,2.5);b.b(F,'hwal',-1.75,-.02,.12,.23,2.38,2.5)}
b.done().put(root,T,{n:'Nescafe and print shop',b:bld});
/* rooms lit after dark */{const N=[['sgrey',.34],['swhite',.36],['sfloor',.2],['sfloor2',.24],['spaper',.3],['hoak',0]].filter(e=>e[1]);for(const[k]of N){const m=MT[k][0];if(m.map)m.emissiveMap=m.map;m.emissive.set(0xfff0d8);m.emissiveIntensity=0}const d=LC.day;LC.day=(a,n)=>{d(a,n);for(const[k,v]of N)MT[k][0].emissiveIntensity=v*n}}
zone(T,.2,P0-.1,.1,D,0,CE,'Nescafe','From photos of May and June 2024');zone(T,P0+.1,P1-.1,.1,D,0,CE,'Print and stationery shop','Inside is an estimate');
pl('Nescafe and print shop: front',T,[8.5,-11],[8.5,0]);pl('Nescafe: inside',T,[6.6,1.7],[6.4,6.5],G,{in:1});pl('Print and stationery shop: inside',T,[P0+3.9,.9],[P0+3.4,6],G,{in:1});
};
