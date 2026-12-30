/* Details that only show from the air, read off drone footage by eye and placed on the satellite view.
   Sources: aerial clip of 28 September 2026 (youtube p1uBrK8L1sM, 12 to 28 s), aerial clip of 3 May 2026 (youtube AZSFTXZlU1Y), satellite view for positions.
     Seen in the clips: blue sheeting between the red roofs of Vyan (built in landmarks.js), white tanks on the hostels, the long blue shed and four tall flues of the
     power house beside Pavani, its low block with a barrel skylight, the red lattice water tower in the trees, plant on the three Learning Centre roofs,
     plant deck and tanks at the east end of Kravings (landmarks.js), the ringed garden next to it, the town all round the campus and the forest belt to the south.
     Estimated: every height, the exact spot of the water tower, what stands inside the power house, and each single house of the town (the pattern is made up, only where it is dense follows the footage).
   Units: metres, x east, y north, z up. Every outline is named so it can be rebuilt in another engine; the town is one instanced box and one instanced tree. */
(()=>{
const SHED={o:[-32,-251],a:.115,l:52,w:12.5},PH=[[-30.4,-259.2],[-33.1,-240.1],[-55.5,-243.3],[-52.8,-262.4]],TOWER=[-62,-184],RING=[141.5,-87.5];
const at=(o,a,u,v)=>[o[0]+Math.cos(a)*u-Math.sin(a)*v,o[1]+Math.sin(a)*u+Math.cos(a)*v],box=(o,a,u0,u1,v0,v1)=>[at(o,a,u0,v0),at(o,a,u1,v0),at(o,a,u1,v1),at(o,a,u0,v1)],disc=(c,r,n=28)=>[...Array(n)].map((_,i)=>[c[0]+Math.cos(i/n*6.2832)*r,c[1]+Math.sin(i/n*6.2832)*r]);
window.AERIAL_PLAN={SHED,PH,TOWER,RING,
 LC:{z:22.6,zCSED:29.7,zTerrace:21.2,zLT:26.8,CSED:[[293.7,96.1],[295.1,81.2],[354.3,68],[371.9,76.8],[367.8,106.5]],LT:[[275.8,10.5],[295.3,6.2],[334.7,27.4],[330.6,51.9],[271.7,42.5]],LIB:[[410.3,-20],[406.3,11.3],[387.2,14.5],[331.8,-15.9],[333,-29.6]]},
 keep:[PH,box(SHED.o,SHED.a,0,SHED.l,0,SHED.w)],pave:[disc(RING,9.4),[[119.5,-97],[131,-95.5],[130,-80],[118.5,-81.5]]],
 clear:[box(SHED.o,SHED.a,-3,SHED.l+3,-4,SHED.w+4),disc(RING,12),[[118,-99],[134,-97],[132,-78],[117,-80]],disc(TOWER,4),box([-60,-266],.14,0,32,0,30)],
 patch(C){const i=C.buildings.findIndex(b=>!b.n&&b.o.length===4&&Math.hypot(b.o[0][0]-PH[0][0],b.o[0][1]-PH[0][1])<3);if(i>=0)C.buildings.splice(i,1);return this}};
})();
window.AERIAL=ctx=>{const{THREE,LC,C,world,tex,canvas}=ctx,U=LC.hk,{B,frame,RC,h2,FN,mkT}=U,P=window.AERIAL_PLAN,F0=frame(0,0,0),root=new THREE.Group();root.name='aerial details';world.add(root);
const put=(b,n)=>b.done().put(root,mkT([0,0],0),{n}),pt=(F,u,v,z)=>[...F.at(u,v),z],lp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],
 ac=(b,F,u,v,w,d,h,z)=>{b.b(F,'hfr',u,u+w,v,v+d,z,z+h);b.cyl(F,'hdark',u+w/2,v+d/2,Math.min(w,d)*.36,Math.min(w,d)*.36,z+h,z+h+.12,10)},
 bar=(b,m,p,q,r)=>{const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...d),k=d.map(v=>v/l),s=Math.abs(k[2])>.9?[1,0,0]:[-k[1],k[0],0],n=Math.hypot(...s),x=s.map(v=>v/n*r),y=[k[1]*x[2]-k[2]*x[1],k[2]*x[0]-k[0]*x[2],k[0]*x[1]-k[1]*x[0]],c=(o,i,j)=>[0,1,2].map(a=>o[a]+x[a]*i+y[a]*j);for(const[i,j,e,f]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])b.q(m,c(p,i,j),c(p,e,f),c(q,e,f),c(q,i,j))};

/* ---------- power house: low block with a barrel skylight, long blue shed, four flues ---------- */
{const b=new B(),Q=P.PH,H=4.6;Q.forEach((p,i)=>{const q=Q[(i+3)%4]&&Q[(i+1)%4],E=frame(q[0],q[1],Math.atan2(p[1]-q[1],p[0]-q[0])),l=Math.hypot(q[0]-p[0],q[1]-p[1]);const s=(E.at(1,1)[0]-(-43))**2+(E.at(1,1)[1]+251)**2<(E.at(1,-1)[0]+43)**2+(E.at(1,-1)[1]+251)**2?E:frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0]));
  b.w(s,'hgrey',0,l,0,H+.8);b.b(s,'hwhite',-.1,l+.1,-.12,.2,H+.55,H+.85);for(let u=2;u<l-2.4;u+=4.2)b.pic(s,i%2?'win':'shutter',0,u,u+(i%2?1.8:2.8),i%2?1.3:.05,3,-.03)});
 b.f(F0,'hroof',Q,H);b.so(F0,Q,0,H+.8);
 const G=frame(-51,-257.5,.14),n=8,R=4;/* skylight: rusty half barrel */for(let k=0;k<n;k++){const a=k/n*Math.PI,c=(k+1)/n*Math.PI,y=t=>6-Math.cos(t)*R,z=t=>H+.5+Math.sin(t)*2.2;b.q('hribw',pt(G,5,y(c),z(c)),pt(G,5,y(a),z(a)),pt(G,17,y(a),z(a)),pt(G,17,y(c),z(c)),[0,0,3,1]);for(const[u,f]of[[5,0],[17,1]]){const t=[pt(G,u,6,H),pt(G,u,y(f?a:c),z(f?a:c)),pt(G,u,y(f?c:a),z(f?c:a))];b.q('hgrey',t[0],t[1],t[2],t[2])}}b.b(G,'hgrey',4.8,17.2,1.8,10.2,H,H+.5);
 const S=P.SHED,E=frame(S.o[0],S.o[1],S.a),L=S.l,W=S.w,z=5.2,r=1.9,m='hribb';
 b.q(m,pt(E,-.6,-.7,z),pt(E,L+.6,-.7,z),pt(E,L+.6,W/2,z+r),pt(E,-.6,W/2,z+r),[0,0,L/1.6,2.6]);b.q(m,pt(E,L+.6,W+.7,z),pt(E,-.6,W+.7,z),pt(E,-.6,W/2,z+r),pt(E,L+.6,W/2,z+r),[0,0,L/1.6,2.6]);b.f(E,'hslab',RC(-.6,L+.6,-.7,W+.7),z-.05,false);
 b.q(m,pt(E,16,-3.9,z-1),pt(E,L-6,-3.9,z-1),pt(E,L-6,-.6,z-.1),pt(E,16,-.6,z-.1),[0,0,18,1]);b.q('hslab',pt(E,L-6,-3.9,z-1.04),pt(E,16,-3.9,z-1.04),pt(E,16,-.6,z-.14),pt(E,L-6,-.6,z-.14));for(let u=16.3;u<L-6;u+=6.8)b.bs(E,'hdark',u-.08,u+.08,-3.8,-3.64,0,z-1);
 for(const u of[0,L]){b.q('hribw',pt(E,u,0,z),pt(E,u,W,z),pt(E,u,W/2,z+r),pt(E,u,W/2,z+r));b.q('hribw',pt(E,u,W,z),pt(E,u,0,z),pt(E,u,W/2,z+r),pt(E,u,W/2,z+r))}
 for(let u=0;u<=L;u+=6.5)for(const v of[0,W])b.b(E,'hdark',u-.12,u+.12,v-.12,v+.12,0,z);
 b.b(E,'hribw',0,L,-.04,.04,1.1,z);b.b(E,'hbrick',0,L,-.12,.12,0,1.1);b.b(E,'hribw',0,L,W-.04,W+.04,2.9,z);b.b(E,'hribw',L-.04,L+.04,0,W,0,z);b.b(E,'hribw',-.04,.04,0,W,3.6,z);b.sb(E,0,L,-.12,.12,0,z);b.sb(E,L-.1,L+.1,0,W,0,z);b.so(E,RC(0,L,0,W),z-.1,z+.6);
 b.f(E,'hconc',RC(-1,L+1,-4,W+3),.045);for(let k=0;k<4;k++){const u=9+k*10;b.bs(E,k%2?'hblue':'hgrn',u,u+5.6,3.6,6.6,0,2.5);b.b(E,'hdark',u-.02,u+.4,3.9,6.3,.5,2.1);b.b(E,'hgrey',u-1,u+7,3,7.2,0,.2)}
 for(let k=0;k<4;k++){const u=24+k*1.05,v=W+1.7;b.cyl(E,'hdark',u,v,.36,.36,0,15,10);b.cyl(E,'hfr',u,v,.38,.38,14.1,15.05,10)}for(let h=2;h<14;h+=3){b.b(E,'hdark',23.4,27.8,W+1.15,W+1.25,h,h+.12);b.b(E,'hdark',23.4,27.8,W+2.15,W+2.25,h,h+.12)}b.sb(E,23.4,27.8,W+1.1,W+2.3,0,14);
 put(b,'power house')}

/* ---------- red lattice water tower ---------- */
{const b=new B(),[x,y]=P.TOWER,n=6,r=z=>2.5-.055*z,p=(k,z)=>[x+Math.cos(k/n*6.2832)*r(z),y+Math.sin(k/n*6.2832)*r(z),z],Z=[0,3.2,6.4,9.6,12.8];for(let k=0;k<n;k++){bar(b,'hterra',p(k,0),p(k,12.8),.1);for(let i=0;i<4;i++){bar(b,'hterra',p(k,Z[i+1]),p(k+1,Z[i+1]),.06);bar(b,'hterra',p(k+(i%2),Z[i]),p(k+1-(i%2),Z[i+1]),.045)}}
 b.cyl(F0,'hterra',x,y,2.7,2.7,12.8,13,14);b.cyl(F0,'hterra',x,y,2.05,2.05,13,16.2,14);b.cyl(F0,'hterra',x,y,2.15,.3,16.2,17,14);b.b(F0,'hdark',x-.12,x+.12,y-.12,y+.12,0,12.8);b.sb(F0,x-2.4,x+2.4,y-2.4,y+2.4,0,12.8);put(b,'water tower')}

/* ---------- ringed garden beside Kravings ---------- */
/* since 28 December 2026 this is the ring theatre in nirvana.js */
function disc2(c,r,n=40){return[...Array(n)].map((_,i)=>[c[0]+Math.cos(i/n*6.2832)*r,c[1]+Math.sin(i/n*6.2832)*r])}

/* ---------- plant on the Learning Centre roofs ---------- */
{const b=new B();
 {const z=P.LC.zCSED,zt=P.LC.zTerrace;/* CSED: long white canopy over the light court, white shafts along the south edge */const A=Math.atan2(7,48),E=frame(311,92.6,A);b.b(E,'hribw',0,48,0,5.4,z+3.05,z+3.25);/* lies on the roof of the seventh floor */const S=frame(299,83.4,Math.atan2(-13.2,59.2));/* the four between them are hidden by the roof light */for(const k of[0,5]){const u=3+k*8.8;b.b(S,'hfr',u,u+1.5,.2,6.4,zt,zt+1.7)}for(let k=0;k<4;k++)ac(b,E,49.5+(k%2)*2.6,-5+(k>1?2.8:0),2,2,1.6,z)}
 {const z=P.LC.zLT;/* lecture theatres: deep bays between concrete frames, white ducts */const E=frame(284,18.5,.158),L=40,W=17;b.f(E,'hdark',RC(0,L,0,W),z+.03);for(let k=0;k<=5;k++)b.b(E,'hconc',k*7.9,k*7.9+.6,0,W,z,z+2.6);for(const v of[0,W-.5])b.b(E,'hconc',0,L+.1,v,v+.5,z+1.6,z+2.6);for(let k=0;k<5;k++){b.b(E,'hfr',k*7.9+1.4,k*7.9+2.9,1.2,W-3,z,z+1.7);ac(b,E,k*7.9+4,2+(k%2)*5,2.6,2.6,1.8,z);b.b(E,'hsheet',k*7.9+2.9,k*7.9+4.2,3+(k%2)*5,3.8+(k%2)*5,z+.5,z+1.2)}for(let k=0;k<4;k++)b.tank(F0,297+k*1.9,12.5+k,z)}
 {const z=P.LC.z;/* library: strip of green, machine rows at both ends, tanks */const A=Math.atan2(30.4,55.4),E=frame(331.8,-15.9,A),g=[];b.b(E,'hstone',20,54,-6.4,-3.4,z,z+.5);b.f(E,'hgrass',RC(20.2,53.8,-6.2,-3.6),z+.52);for(let k=0;k<44;k++)FN.bush(b,E,20.8+k*.75,-4.9+Math.sin(k*2.4)*.8,z+.5,.55+.5*h2(k,3));void g;
  const W=frame(335,-27.6,.124);for(let i=0;i<4;i++)for(let j=0;j<2;j++)ac(b,W,9+i*3.4,1+j*3.6,2.6,2.5,1.7,z);for(let k=0;k<6;k++)b.tank(W,1.6+(k%3)*1.7,2.2+(k>2?1.9:0),z);b.b(W,'hsheet',9,23,8,8.8,z+.6,z+1.4);
  const N=frame(396,-19.8,.124+Math.PI/2);for(let i=0;i<7;i++)for(let j=0;j<2;j++)ac(b,N,1+i*3.6,-10.6+j*3.9,2.8,2.7,1.8,z);b.b(N,'hsheet',.6,26,-7.6,-6.9,z+.7,z+1.5);b.b(N,'hfr',.6,26,-3.1,-2.6,z,z+2.1)}
 put(b,'roof plant')}

/* ---------- the town round the campus and the forest belt ---------- */
{const Bd=C.boundary,small=matchMedia('(pointer:coarse)').matches,inp=(x,y)=>{let r=false;for(let i=0,j=Bd.length-1;i<Bd.length;j=i++){const a=Bd[i],b=Bd[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
 const off=(x,y)=>{if(inp(x,y))return-1;let m=1e9;for(let i=0;i<Bd.length;i++){const a=Bd[i],b=Bd[(i+1)%Bd.length],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t))}return m};
 const south=(x,y)=>x>-420&&y<-250&&y<-372+.163*(x+29);
 /* how built-up it is: dense to the west and north-west, forest then town to the south, fields first to the east */
 const dense=(x,y,d)=>south(x,y)?(d<190?0:.5):x>690&&y<460?(d<330?0:.35):x>230&&y>380?(d<120?.35:.55):.93;
 const near=[],far=[];const cs=Math.cos(.13),sn=Math.sin(.13);
 const cells=(px,py,R0,R1,out,sz)=>{const X=Math.ceil(2300/px),Y=Math.ceil(2100/py);for(let i=-X;i<=X;i++){if(i%6===0)continue;for(let j=-Y;j<=Y;j++){if(j%3===0)continue;const u=i*px+(h2(i,j)-.5)*3,v=j*py+(h2(j,i+7)-.5)*2-(j%3===1||j%3===-2?py*.2:-py*.2),x=cs*u-sn*v,y=sn*u+cs*v;if(x*x/5.3e6+y*y/4.4e6>1)continue;if(inp(x,y))continue;const d=off(x,y);if(d<R0||d>=R1||h2(i*3+1,j*5+2)>dense(x,y,d))continue;out.push([x,y,sz*(.78+.4*h2(i,j+3)),sz*(.85+.4*h2(j,i+3)),(1+(h2(i+9,j)*2.9|0))*3.1+.6,h2(i,j*3)])}}};
 cells(14.5,15,24,small?260:560,near,11.5);cells(small?44:27,small?42:27,small?260:560,1500,far,small?30:20.5);
 const g=new THREE.BoxGeometry(1,1,1);g.translate(0,.5,0);{const u=g.attributes.uv,n=g.attributes.normal;for(let i=0;i<u.count;i++)n.getY(i)>.5?u.setXY(i,.02+u.getX(i)*.96,.52+u.getY(i)*.46):n.getY(i)<-.5?u.setXY(i,.5,.75):u.setXY(i,.02+u.getX(i)*.96,.02+u.getY(i)*.44)}
 const[c,x]=canvas(256);x.fillStyle='#fff';x.fillRect(0,0,256,256);/* top half: flat roof with parapet, bottom half: walls with windows */x.fillStyle='#c9c4ba';x.fillRect(8,8,240,112);x.fillStyle='#e8e4da';x.fillRect(28,24,56,40);x.fillStyle='#3a3f45';x.fillRect(180,70,20,18);for(let r=0;r<2;r++)for(let k=0;k<4;k++){x.fillStyle='#59626a';x.fillRect(16+k*62,150+r*50,k%2?20:30,28);x.fillStyle='#b9b2a6';x.fillRect(10+k*62,144+r*50,42,4)}
 const m=new THREE.MeshLambertMaterial({map:tex(c)}),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),V=(a,b,c)=>new THREE.Vector3(a,b,c),K=new THREE.Color(),tone=['#f4f1ea','#ebe5d8','#dcd8cf','#f7f5f0','#d9c9b4','#c8c4bd','#cfae9b','#bfcad0'],G=new THREE.Group();G.name='town';world.add(G);
 const sect=l=>{const s=[...Array(10)].map(()=>[]);for(const q of l)s[((Math.atan2(q[1],q[0])+Math.PI)/6.2833*10)|0].push(q);return s.filter(s=>s.length)};
 for(const l of[...sect(near),...sect(far)]){const o=new THREE.InstancedMesh(g,m,l.length);l.forEach(([x,y,a,b,h,t],i)=>{o.setMatrixAt(i,M.compose(V(x,-.8,-y),Q.setFromAxisAngle(Y,.13+(t>.85?.3:0)),V(a,h,b)));o.setColorAt(i,K.set(tone[t*8|0]).multiplyScalar(.82+.2*h2(i,4)))});o.computeBoundingSphere();o.receiveShadow=false;G.add(o)}
 P.houses=near.length+far.length;
 /* forest belt: planted by index.html with the campus tree */const F=[];for(let i=-60;i<120;i++)for(let j=0;j<14;j++){const x=i*11+(h2(i,j)-.5)*9-30,y=-392+.163*(x+29)-j*11.5+(h2(j,i)-.5)*8;if(!south(x,y)||x<-600||x>770)continue;const d=off(x,y);if(d<14||d>170||h2(i*7,j*3)>(small?.35:.62))continue;F.push([x,y,1.15+.7*h2(i,j+50)])}LC.forest=F;
}
};
