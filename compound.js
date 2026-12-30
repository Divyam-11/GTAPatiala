/* Walls, fence and gates round the four girls' hostels: Vasudha E and G, Ananta N, Ira I.
   Metres, x east, y north, z up. Line of the boundary: satellite view, moved 2.2 m west and 4.2 m south so it sits on the mapped buildings; the
     south line is also the mapped park edge.
   Sources: walk-through of May 2026, youtube pDy7B4eI1Rg, 0 to 80 s (main gate, guard cabin, white wall, lane, planting, lit name boards);
     "All about girls hostel N", youtube 0xFJmNpuS6o, 66 to 76 s (tall grey slatted fence along the east lawn, meeting the Learning Centre's red wall; bench, badminton posts).
   Estimated: heights (fence 2.45 m, wall 2.1 m, gate 2.4 m, scaled from the people beside them), cabin size, what the north wall and north gate look like
     (no ground photo of them was found; the satellite view shows only the line), posts of the two sheds. */
(()=>{
const WALL=[[[122.4,-56.4],[103,-59.2],[81.5,-62.2],[63,-64.7],[35.3,-68.3],[30.9,-67.3]],[[28.2,-46.1],[28.4,-22],[24.7,-14.4],[20.8,18.5],[15.6,59],[13.6,80],[11.4,104],[28,106.4],[45,108],[75,111],[98.7,109.4],[107.6,108.4]],[[113.4,108.2],[130,107.6],[153.6,109.6],[180,110.6],[202.5,113.6]]];
const SLAT=[[[202.5,113.6],[202.7,101],[204.8,81.2],[208.8,57.8],[212.1,34.4],[214.8,12.8],[217.5,-5.2],[218.4,-24.7]],[[136.3,-54.3],[145.5,-46.9],[155.4,-44.2],[162.6,-42.9]]];
const GATE=[[128.5,-55.3],[136.3,-54.3]],NGATE=[[107.6,108.4],[113.4,108.2]];
const LAWN=[[201.6,36],[204.6,-19],[217.4,-22.4],[216.6,-5.2],[213.9,12.8],[211.2,34.4],[207.9,57.8],[203.9,81],[201.4,81],[202.8,45]];
const step=(L,d,o=0)=>{const r=[];let e=d/2;for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/l,y=(b[1]-a[1])/l;for(;e<l;e+=d)r.push([a[0]+x*e-y*o,a[1]+y*e+x*o]);e-=l}return r};
const near=(L,x,y,k)=>L.map(p=>p),box=(a,b,k)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/l*k,y=(b[1]-a[1])/l*k;return[[a[0]-y,a[1]+x],[b[0]-y,b[1]+x],[b[0]+y,b[1]-x],[a[0]+y,a[1]-x]]};
const strips=[...WALL,...SLAT].flatMap(L=>L.slice(1).map((q,i)=>box(L[i],q,1.6)));
window.COMPOUND_PLAN={WALL,SLAT,GATE,NGATE,LAWN,
 LANE:[[118.7,37.3],[117.4,47],[115.2,76],[112.6,96],[110.5,108.3],[110.4,117.1]],
 HEDGE:step(SLAT[0].slice(1),1.15,1.5),
 keep:[...WALL,...SLAT].flatMap(L=>L.slice(1).map((q,i)=>box(L[i],q,.5))),pave:[],
 clear:[...strips,LAWN,[[122,-57],[139,-57],[139,-46],[120,-46]],[[106,84],[118,84],[116,120],[104,120]],[[97,22],[118,24],[116,37],[95,35]],[[104.5,78],[112,79],[110,101],[103.5,100]],[[131,-44],[141,-44],[141,-32],[130,-32]]],
 trees:[...step(SLAT[0].slice(1),9.5,3.6).map((p,i)=>[...p,.5+(i%4)*.07,i%3===1&&p[1]<78?1:0]),...step(SLAT[0].slice(3),14,-1.7).map(p=>[...p,.2,0]),...step(WALL[0],11,-3.6).filter(p=>p[0]>38).map((p,i)=>[...p,.58+(i%3)*.08,i%4===3?1:0]),[121.4,-50.4,.72,0],[143.5,-40.5,.5,0],[151,-39,.46,0]],
 shrubs:[...step(SLAT[0].slice(1),1.15,1.5).map(p=>[...p,.1]),...step(SLAT[0].slice(1),1.15,2.3).map(p=>[...p,.3]),...step([[138.4,-51],[153,-43]],1.6,1.3)],
 /* clipped rows along the lane and Ananta's west face, [from, to, height, width] */ROWS:[[[133.8,-27],[131.6,-12],.8,.9],[[128.3,10],[127,19.6],.8,.9],[[124.9,34],[122.9,50.4],.8,.9],[[122.1,56.8],[121.4,62],.8,.9],[[139,-39.6],[153,-36.8],.7,.8]],
 patch(C){const n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),r=C.roads.find(r=>r.k==='service'&&n(r.p[0],[133.9,-65.9])<.6&&n(r.p.at(-1),[118.7,37.3])<.6);/* the lane runs on north to the road behind the hostels */r.p.push(...this.LANE.slice(1).map(p=>[...p]));C.areas.push({k:'lawn',n:'',p:LAWN,own:1});return this}};
})();

window.COMPOUND=ctx=>{const{THREE,LC,world,flat,triPoly,T}=ctx,U=LC.hk,{B,frame,RC,mkT,pl,label,words}=U,P=window.COMPOUND_PLAN,PI=Math.PI,F0=frame(0,0,0),W0=mkT([0,0],0),root=new THREE.Group();root.name='girls hostels compound';world.add(root);
const S=o=>new THREE.MeshStandardMaterial({roughness:.85,...o}),seg=(p,q)=>[frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])),Math.hypot(q[0]-p[0],q[1]-p[1])];
for(const[k,m,s,c,o]of[['cslat',S({color:0x83868a,roughness:.5,metalness:.25}),1],['cwall',S({color:0xe9e7e0}),3,'plas',{k:.7,wall:1}],['cplin',S({color:0x9a8474}),2.4,'brick',{k:.7,wall:1}],['cgreen',(()=>{const m=U.MT.hribb[0].clone();m.color.set(0x4f8560);return m})(),0],['cbeige',S({color:0xcdb9a0}),3,'plas',{k:.6,wall:1}]]){m.name=k;U.MT[k]=[m,s,c,o];if(c)LC.scan[k]=[c,o]}
flat(triPoly(P.LAWN),S({map:T.lawn}),-88,6);
const b=new B(),bars=[];
/* ---------- white plastered wall ---------- */
for(const L of P.WALL)for(let i=0;i<L.length-1;i++){const[E,l]=seg(L[i],L[i+1]),n=Math.max(1,Math.round(l/4.2));b.b(E,'cwall',0,l,-.1,.1,.25,2);b.b(E,'cplin',0,l,-.13,.13,0,.25);b.b(E,'hslab',-.05,l+.05,-.17,.17,2,2.1);for(let k=0;k<=n;k++){const u=k*l/n;b.b(E,'cwall',u-.16,u+.16,-.16,.16,0,2.18);b.b(E,'hslab',u-.2,u+.2,-.2,.2,2.18,2.26)}b.sb(E,0,l,-.14,.14,0,2.1)}
/* ---------- tall grey slatted fence: flat steel bars set edge-on over a brick footing ---------- */
const SH=2.45;for(const L of P.SLAT)for(let i=0;i<L.length-1;i++){const[E,l]=seg(L[i],L[i+1]);b.b(E,'cplin',0,l,-.14,.14,0,.28);for(const z of[.42,2.15])b.b(E,'cslat',0,l,.03,.07,z,z+.05);const n=Math.round(l/.2);for(let k=0;k<n;k++){const c=E.at((k+.5)*l/n,0);bars.push([c[0],c[1],E.A,.28,SH-.28])}for(let u=0;u<l;u+=3)b.b(E,'cslat',u-.04,u+.04,.07,.15,.2,2.3);b.sb(E,0,l,-.15,.15,0,SH)}
/* ---------- gates: two leaves of round bar with a spiked top and a scrolled lower panel ---------- */
const leaf=(o,a,l,h)=>{const E=frame(o[0],o[1],a),n=Math.round(l/.17);for(const z of[.12,.95,1.12,h-.3])b.b(E,'cslat',0,l,-.025,.025,z,z+.05);for(const u of[0,l-.06])b.b(E,'cslat',u,u+.06,-.03,.03,.08,h-.05);
 for(let k=1;k<n;k++){const u=k*l/n;b.b(E,'cslat',u-.011,u+.011,-.011,.011,.12,h-.02);b.cyl(E,'cslat',u,0,.028,0,h-.04,h+.13,4,false)}
 const m=Math.round(l/.42);for(let k=0;k<m;k++){const c=(k+.5)*l/m;for(let j=0;j<12;j++){const p=j/12*2*PI,q=(j+1)/12*2*PI,z0=.55+Math.sin(p)*.17,z1=.55+Math.sin(q)*.17,x0=c+Math.cos(p)*.17,x1=c+Math.cos(q)*.17;for(const v of[-.014,.014]){const w=(x,z)=>[...E.at(x,v),z],k2=.86;const i0=c+(x0-c)*k2,i1=c+(x1-c)*k2,y0=.55+(z0-.55)*k2,y1=.55+(z1-.55)*k2;v<0?b.q('cslat',w(x0,z0),w(i0,y0),w(i1,y1),w(x1,z1)):b.q('cslat',w(x1,z1),w(i1,y1),w(i0,y0),w(x0,z0))}}}
 b.sb(E,0,l,-.05,.05,0,h)};
{const[A,C]=P.GATE,[E,l]=seg(A,C);for(const u of[0,l]){b.bs(E,'cslat',u-.19,u+.19,-.19,.19,0,2.65);b.b(E,'cslat',u-.24,u+.24,-.24,.24,2.65,2.72)}leaf(E.at(.2,.05),E.A+1.75,l/2-.22,2.4);leaf(E.at(l-.2,.05),E.A+PI-1.15,l/2-.22,2.4);
 /* short run of slats between the wall's end and the cabin side of the gate */const w=P.WALL[0][0],[Q,d]=seg(w,A);b.b(Q,'cplin',0,d,-.14,.14,0,.28);for(let k=0;k<Math.round(d/.2);k++){const c=Q.at((k+.5)*.2,0);bars.push([c[0],c[1],Q.A,.28,SH-.28])}for(const z of[.42,2.15])b.b(Q,'cslat',0,d,.03,.07,z,z+.05);b.sb(Q,0,d,-.15,.15,0,SH)}
{const[A,C]=P.NGATE,[E,l]=seg(A,C);for(const u of[0,l])b.bs(E,'cwall',u-.22,u+.22,-.22,.22,0,2.5);leaf(E.at(.24,-.05),E.A-1.7,l/2-.26,2.2);leaf(E.at(l-.24,0),E.A+PI,l/2-.26,2.2)}
/* ---------- guard cabin west of the lane, door to the lane ---------- */
{const E=frame(122.9,-53.6,.128),w=3.2,d=3,h=2.75;b.b(E,'cbeige',0,w,0,d,0,h);b.sb(E,0,w,0,d,0,h);b.b(E,'hslab',-.45,w+.7,-.45,d+.45,h,h+.16);b.pic(E,'win',0,.8,2.4,1,2,-.02);const e=frame(...E.at(w,0),E.A+PI/2);b.pic(e,'brown',0,1.7,2.6,.05,2.1,-.02);b.pic(e,'win',2,.4,1.3,1,2,-.02);const n=frame(...E.at(w,d),E.A+PI);b.pic(n,'win',1,.8,2.4,1,2,-.02);
 b.bs(E,'hwal',3.7,4.7,.4,.9,0,.74);for(const u of[3.75,4.35]){b.b(E,'hblk',u,u+.42,1.1,1.52,.4,.46);b.b(E,'hblk',u,u+.42,1.5,1.55,.46,.95);b.b(E,'hblk',u+.05,u+.37,1.15,1.47,0,.4)}}
/* ---------- lit name board of Ananta Hall beside the lane, facing the gate ---------- */
{const E=frame(135,-39.2,.13);b.bs(E,'hstonek',-1.45,1.45,0,.22,.35,1.75);b.b(E,'hbrick',-1.7,1.7,-.25,.45,0,.35);label(root,E,0,-.015,1.05,2.8,1.32,words('#2a2119','#f6c878',['ਅਨੰਤਾ ਹਾਲ',.3,.26],['Ananta Hall',.68,.32]),{glow:.55})}
/* ---------- two open sheds beside the lane (satellite view) ---------- */
const shed=(E,u,v,m,z=2.5)=>{const p=(a,c,h)=>[...E.at(a,c),h];b.q(m,p(-.3,-.3,z),p(u+.3,-.3,z),p(u+.3,v/2,z+.45),p(-.3,v/2,z+.45),[0,0,u/1.6,v/2]);b.q(m,p(u+.3,v+.3,z),p(-.3,v+.3,z),p(-.3,v/2,z+.45),p(u+.3,v/2,z+.45),[0,0,u/1.6,v/2]);b.f(E,'hslab',RC(-.3,u+.3,-.3,v+.3),z-.03,false);const n=Math.round(u/4);for(let i=0;i<=n;i++)for(const c of[.1,v-.1])b.bs(E,'hsteel',Math.min(u-.05,i*u/n+.05)-.05,Math.min(u-.05,i*u/n+.05)+.05,c-.05,c+.05,0,z);b.f(E,'hpave',RC(0,u,0,v),.045)};
shed(frame(98.6,24.2,.128),17.4,8.6,'hribw');shed(frame(111.4,81,PI/2+.13),17.5,4,'cgreen');
for(let i=0;i<9;i++){const E=frame(...frame(98.6,24.2,.128).at(1.5+i*1.75,1),.128);for(const v of[.2,3.9]){b.b(E,i%2?'hblk':'hblue',-.05,.05,v,v+1.7,.45,.62);b.cyl(frame(...E.at(.05,v+.25),0),'hblk',0,0,.2,.2,.05,.4,8);b.b(E,'hblk',-.3,.3,v+1.4,v+1.46,.95,1)}}
/* ---------- east lawn: badminton posts, bench, lamp ---------- */
{const E=frame(209.5,-4,1.72);for(const u of[-3.05,3.05])b.bs(E,'hfr',u-.03,u+.03,-.03,.03,0,1.55);const g=frame(214.7,-9,1.72);b.bs(g,'hgran',-.85,.85,-.22,.22,.36,.44);b.b(g,'hgran',-.85,.85,-.28,-.22,.5,.88);for(const u of[-.75,.68])b.b(g,'hblk',u,u+.07,-.24,.2,0,.36);
 for(const[x,y]of[[207.2,20],[205.2,44],[211.6,-14],[125.6,-30],[121,20]]){b.b(F0,'hslab',x-.2,x+.2,y-.2,y+.2,0,.25);b.cyl(F0,'hsteel',x,y,.07,.05,.25,5.2,8);b.b(F0,'hsteel',x-.05,x+.9,y-.04,y+.04,5.15,5.22);b.b(F0,'hlamp',x+.5,x+1.05,y-.1,y+.1,5.06,5.15)}}
LC.leafy(P.ROWS,[],'hostel hedges');for(const[p,q,h]of P.ROWS){const[E,l]=seg(p,q);b.sb(E,0,l,-.35,.35,0,h)}
b.done().put(root,W0,{n:'compound walls and gates'});
{const o=new THREE.InstancedMesh(new THREE.BoxGeometry(.035,1,.11),U.MT.cslat[0],bars.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),y=new THREE.Vector3(0,1,0);bars.forEach(([a,c,r,z,h],i)=>o.setMatrixAt(i,m.compose(new THREE.Vector3(a,z+h/2,-c),q.setFromAxisAngle(y,r),new THREE.Vector3(1,h,1))));o.name='grey slats';o.castShadow=o.receiveShadow=true;o.computeBoundingSphere();root.add(o)}
pl("Girls' hostels: main gate",W0,[134.6,-66],[131.2,-40]);pl("Girls' hostels: east lawn",W0,[206.5,26],[215,-20]);pl("Girls' hostels: north gate",W0,[110.8,92],[110.6,112]);
};
