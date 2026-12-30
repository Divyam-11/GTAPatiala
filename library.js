/* Nava Nalanda Library: covered walkway under the east end, east entrance, and the real east and south faces.
   Metres. F = LC.lib: u east along the south wall, v north, z up.
   Sources
     Walkway: architects' ground-floor plan (archdaily.com/954893, reflected ceiling plan 00): open strip about 8 m deep under the east end, pillars on the outside line, glass wall with doors set back.
       Finish: library tour of June 2026 (youtube.com/watch?v=mEaARrr5Aqw, 31-83 s): red stone pillars, concrete ribs, white-framed glass wall and doors, concrete corner lettered LIBRARY, hexagon mural, long grey floor slabs.
     Outside: same tour, 35-44 s (south face: three fin rows, two plain windows by the corner, tall opening at the corner); drone shots in youtube.com/watch?v=N8n4zZHna7s, 10-28 s
       (east face: fins on the upper part only, one window under them, plain red wall below).
   Estimated: heights (from people and floor levels, about 5 percent), widths of the east openings (plan, about 0.5 m), pattern of the mural (our own drawing), row heights of the fins. */
(()=>{
const W0=69.6,CE=7.5,T=(a,b,z0,z1)=>[(a+b)/2,(b-a)/2,z0,z1],S=[[9.4,12.4],[14.1,17.1],[18.8,21.8]];
window.LIBRARY_PLAN={W0,CE,own:[0,4],EO:[[15.1,18.7],[21.6,29.3]],EH:4.7,SO:[W0,76.95],SH:6.6,NO:[.95,8.54],S,FZ:18.3,
 GB:[17,69,.3,4.65],WN:[73,76.4],EW:[15.3,18.7,12.9,17.8],
 /* openings that can be walked through, and windows, per edge of the outline: [centre, half width, sill, head] */
 voids:{0:[T(15.1,18.7,0,4.7),T(21.6,29.3,0,4.7)],1:[T(.95,8.54,0,CE)],4:[T(W0,76.95,0,6.6)]},
 win:{0:[T(.6,31,18.3,22.6),T(15.3,18.7,12.9,17.8)],4:[T(17,69,.3,4.65),T(1.2,76.7,...S[2]),T(1.2,72.4,...S[1]),T(1.2,72.4,...S[0]),T(73,76.4,...S[1]),T(73,76.4,...S[0])]},
 APR:[[402,-20.9],[401,-29.4],[411.5,-28.1],[414.7,-21.6],[409.95,11.4],[406.3,11.3],[410.3,-20]],
 keep:[],pave:[],clear:[],trees:[],shrubs:[],patch(){this.pave=[this.APR];this.clear=[this.APR,[[399,-31],[417,-29],[411,12],[404,12]]];return this}};
})();

window.LIBRARY=ctx=>{const P=window.LIBRARY_PLAN,{THREE,LC,C,T,flat,triPoly,tex,canvas,world}=ctx,U=LC.hk,{B,MT,frame,RC,mkT,pl}=U,F0=LC.lib,Q=C.parts[2],PI=Math.PI,{W0,CE}=P,F=frame(...F0.at(0,0),F0.A),W=mkT([0,0],0),b=new B();
const edge=i=>{const a=Q[i],c=Q[(i+1)%5];return[frame(a[0],a[1],Math.atan2(c[1]-a[1],c[0]-a[0])),Math.hypot(c[0]-a[0],c[1]-a[1])]},[E,el]=edge(0),[N]=edge(1),[S,sl]=edge(4);
const root=new THREE.Group();root.name='library east walkway';world.add(root);let seed=91;const hs=()=>(seed=seed*16807%2147483647)/2147483647,M=o=>new THREE.MeshStandardMaterial({roughness:.88,...o});
const pic=(w,h,f)=>{const[c,g]=canvas(w,h);f(g,w,h);const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t},add=(k,m,s=1,scan)=>{m.name=k;MT[k]=[m,s];if(scan)LC.scan[k]=scan};
const grit=(g,w,h,k,a)=>{for(let i=0;i<k;i++){g.globalAlpha=a*hs();g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*w,hs()*h,1+hs()*2,1+hs()*2)}g.globalAlpha=1};
// The library finish shader supplies the stone and joints in world coordinates.
const materials={},shell=LC.libraryShell={root,materials};
add('lbwall',M({}));add('lbred',M({color:0xfdf8f6}));
add('lbconc',M({color:0xbdb8ac}),1);add('lbwhite',M({color:0xe9e7e0,roughness:.5}));add('lbdark',M({color:0x46302b}));add('lbframe',M({color:0x33373a,roughness:.5}));add('lbsteel',M({color:0xb9bcbd,roughness:.3,metalness:.7}));add('lbpipe',M({color:0xa32a22,roughness:.5}));
const lit=M({color:0xfff4dc,emissive:0xfff0d2,emissiveIntensity:.5});add('lblit',lit);const pane=M({color:0x5c7780,transparent:true,opacity:.42,roughness:.06,metalness:.35,depthWrite:false,side:2,emissive:0xffc27a,emissiveIntensity:0}),clear=M({color:0x9fb9bd,transparent:true,opacity:.2,roughness:.05,metalness:.2,depthWrite:false,side:2});add('lbpane',pane);add('lbclear',clear);
{const d=LC.day;LC.day=(a,n)=>{d(a,n);lit.emissiveIntensity=.5+2.4*n;pane.emissiveIntensity=.3*n}}
/* board-marked concrete with slanted joints */
add('lbboard',M({map:pic(1024,1024,g=>{g.fillStyle='#cbc5b4';g.fillRect(0,0,1024,1024);for(let x=0;x<16;x++){const v=(hs()-.5)*16;g.fillStyle=`rgb(${[204+v,198+v,181+v].map(Math.round)})`;g.fillRect(x*64,0,64,1024);g.strokeStyle='#9d967f';g.lineWidth=1.6;g.beginPath();g.moveTo(x*64,0);g.lineTo(x*64,1024);g.stroke();for(let y=-1;y<5;y++){const o=(x%4)*57+y*236;g.strokeStyle=y%2?'#a59e88':'#8f8771';g.beginPath();g.moveTo(x*64,o);g.lineTo(x*64+64,o+62);g.stroke()}}grit(g,1024,1024,15000,.09)})}),7.5);
/* mural of hexagons, our own drawing */
add('lbmural',M({map:pic(1024,512,g=>{g.fillStyle='#f1efe9';g.fillRect(0,0,1024,512);const c=['#c8242f','#e8e3d9','#d9a441','#8b1c25','#b9b6ae','#ffffff','#e2585c','#7c6a58'],r=44,w=r*1.732;for(let y=-1;y<8;y++)for(let x=-1;x<14;x++){const X=x*w+(y&1)*w/2,Y=y*r*1.5+30;if(Y<70+Math.abs(Math.sin(x*1.7))*90)continue;const p=k=>[X+Math.sin(k*PI/3)*r,Y-Math.cos(k*PI/3)*r];for(let f=0;f<3;f++){g.fillStyle=c[hs()*c.length|0];g.beginPath();g.moveTo(X,Y);for(const k of[f*2,f*2+1,f*2+2])g.lineTo(...p(k));g.closePath();g.fill();if(hs()<.4){g.strokeStyle=hs()<.5?'#c8242f':'#fff';g.lineWidth=2;for(let i=1;i<5;i++){const a=p(f*2),e=p(f*2+2);g.beginPath();g.moveTo(X+(a[0]-X)*i/5,Y+(a[1]-Y)*i/5);g.lineTo(X+(e[0]-X)*i/5,Y+(e[1]-Y)*i/5);g.stroke()}}}}})}),0);
const letters=(col,name)=>{const m=M({map:pic(1024,192,g=>{g.clearRect(0,0,1024,192);g.fillStyle=col;g.font='700 150px Georgia,serif';g.textAlign='center';g.textBaseline='middle';'LIBRARY'.split('').forEach((c,i)=>g.fillText(c,86+i*142,104))}),transparent:true,alphaTest:.35});add(name,m,0)};letters('#1d2a6b','lbword');letters('#f4ede6','lbword2');
const quad=(k,G,u0,u1,v,z0,z1)=>b.q(k,[...G.at(u0,v),z0],[...G.at(u1,v),z0],[...G.at(u1,v),z1],[...G.at(u0,v),z1],[0,0,1,1]);
/* ---------- outside walls of the east and south faces ---------- */
const TOP=33,wall=(G,l,i)=>{for(const[p,q,z0,z1]of LC.pieces(l,0,TOP,[...(P.voids[i]||[]),...P.win[i],...(i?[]:[[15.8,15.2,22,TOP-.12]])]))if(q-p>.01&&z1-z0>.01)b.b(G,'lbwall',p,q,0,.46,z0,z1)};wall(E,el,0);wall(S,sl,4);
/* closed back of the roof storey behind the east fins */b.b(E,'lbdark',.6,31,.4,.44,22.6,TOP-.12);b.b(E,'lbconc',.1,el-.1,.44,.62,22.6,TOP-.02);
for(const [G,l] of [[E,el],[S,sl]]){
 b.b(G,'lbwall',0,l,-.043,.54,TOP-.13,TOP+.012);
 b.b(G,'lbdark',0,l,-.009,.02,TOP-.155,TOP-.13)
}
const rows={E:[],S:[]},fins=(G,o,t0,t1,z0,z1,n,step,open)=>{const h=(z1-z0)/n,k=Math.round((t1-t0)/step),d=(t1-t0)/k;for(let r=0;r<n;r++){const wide=open(r);b.b(G,'lbdark',t0,t1,.03,.4,z0+r*h-.03,z0+r*h+.03);for(let j=0;j<k;j++){const a=wide?.95+(hs()-.5)*.7:(hs()-.5)*.34+.16,c=.74+hs()*.42;o.push([G,t0+(j+.5)*d,.17,z0+(r+.5)*h,wide?.3:d*.93,h-.07,a,c])}}};
const glaze=(G,t0,t1,z0,z1,m=1.56)=>{b.b(G,'lbpane',t0,t1,.4,.42,z0,z1);
 b.b(G,'lbframe',t0,t1,-.038,.44,z0-.022,z0+.018);
 b.b(G,'lbdark',t0,t1,-.009,.43,z1-.046,z1);
 for(const x of [t0+.015,t1-.015])b.b(G,'lbframe',x-.015,x+.015,.02,.42,z0,z1);const n=Math.max(1,Math.round((t1-t0)/m));for(let i=0;i<=n;i++){const x=t0+(t1-t0)*i/n;b.b(G,'lbframe',Math.max(t0,x-.03),Math.min(t1,x+.03),.36,.46,z0,z1)}for(const z of[z0,z1-.06])b.b(G,'lbframe',t0,t1,.36,.46,z,z+.06)};
fins(E,rows.E,.6,31,P.FZ,TOP-.12,12,.45,r=>r%2===1);glaze(E,.6,31,P.FZ,22.6);
{const[a,c,z0,z1]=P.EW;glaze(E,a,c,z0,z1,1.7);b.b(E,'lbwhite',a,c,.28,.4,(z0+z1)/2-.05,(z0+z1)/2+.05);for(const x of[a,(a+c)/2,c])b.b(E,'lbwhite',Math.max(a,x-.05),Math.min(c,x+.05),.28,.4,z0,z1);for(const z of[z0,z1-.1])b.b(E,'lbwhite',a,c,.28,.4,z,z+.1)}
{const[a,c,z0,z1]=P.GB;fins(S,rows.S,a,c,z0,z1,2,.5,r=>r===0);glaze(S,a,c,z0,z1)}
P.S.forEach(([z0,z1],i)=>{const e=i===2?76.7:72.4;fins(S,rows.S,1.2,e,z0,z1,2,.5,r=>r===0);glaze(S,1.2,e,z0,z1);if(i<2){glaze(S,...P.WN,z0,z1,.86);for(let k=0;k<=4;k++){const x=P.WN[0]+k*.85;b.b(S,k%2?'lbframe':'lbsteel',Math.max(73,x-.04),Math.min(76.4,x+.04),.26,.4,z0,z1)}}});
{/* one box per fin, turned about its own middle */const m=M({color:0xffffff});m.name='lbfin';LC.scan.lbfin=['sand',{size:2.3,k:.4,bump:.37}];const g=new THREE.BoxGeometry(1,1,1),q=new THREE.Quaternion(),y=new THREE.Vector3(0,1,0),X=new THREE.Matrix4(),p=new THREE.Vector3(),s=new THREE.Vector3(),c=new THREE.Color();
 const part=(L,name)=>{const o=new THREE.InstancedMesh(g,m,L.length);L.forEach(([G,t,v,z,w,h,a,k],i)=>{const e=G.at(t,v);o.setMatrixAt(i,X.compose(p.set(e[0],z,-e[1]),q.setFromAxisAngle(y,G.A+a),s.set(w,h,.075)));o.setColorAt(i,c.setHex(0xb96f5b).multiplyScalar(k))});o.castShadow=o.receiveShadow=true;o.name=name;o.computeBoundingSphere();root.add(o)};
 part(rows.E,'library fins, east');const half=39;part(rows.S.filter(r=>r[1]<half),'library fins, south-west');part(rows.S.filter(r=>r[1]>=half),'library fins, south-east')}
quad('lbword2',S,36.4,41.6,-.03,5.05,6.02);
/* ---------- the covered walkway ---------- */
const ue=t=>77.9-t;/* pillars on the east line, 0.95 m deep, and the wall over the openings */
for(const[p,q,z0,z1]of LC.pieces(el-.02,0,8,P.voids[0]))if(q-p>.01){b.b(E,'lbred',p+(p<.01?.02:0),q,.46,.95,z0,z1);if(z0<1)b.sb(E,p,q,0,.95,0,8)}
for(const[a,c]of P.EO)b.f(E,'lbred',RC(a,c,.01,.95),P.EH,false);
/* south end: beam over the opening */b.b(S,'lbred',W0,77,.46,.95,P.SH,8);b.f(S,'lbred',RC(P.SO[0],P.SO[1],.01,.95),P.SH,false);
/* north end: concrete beam under the deck edge */b.b(N,'lbconc',P.NO[0]-.1,P.NO[1],.05,.75,6.75,8.02);
/* corner pillar at the north end */b.b(N,'lbwall',-.02,P.NO[0],-.04,.98,0,CE);b.sb(N,0,P.NO[0],0,.95,0,CE);
/* ceiling: panel with close-set ribs from wall to pillars */{const R=[[W0-.05,.4],[77.4,.4],[77.4,31.4],[W0-.05,33.85]];b.f(F,'lbconc',R,CE,false);b.f(F,'lbconc',R,CE+.04);for(let v=1.9;v<31;v+=1.18)b.b(F,'lbconc',W0,77,v-.11,v+.11,CE-.5,CE);for(const u of[72,75])for(let v=2.5;v<31;v+=4.72)b.b(F,'lblit',u-.6,u+.6,v-.05,v+.05,CE-.16,CE-.1);/* pipework below the ribs */
 const tube=(r,len,mat,u,v,h)=>{
   const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,12),MT[mat][0]),[x,y]=F.at(u,v);
   o.rotation.order='YXZ';o.rotation.y=F.A;o.rotation.x=Math.PI/2;
   o.position.set(x,h,-y);o.receiveShadow=true;root.add(o)
 };
 tube(.052,30.5,'lbpipe',71.07,16.25,CE-.57);
 for(let v=1.9;v<31;v+=3.54){
   b.b(F,'lbsteel',71.05,71.09,v-.016,v+.016,CE-.54,CE-.47);
   b.b(F,'lbpipe',71.009,71.131,v-.034,v+.034,CE-.627,CE-.515)
 }}
/* set-back wall, from the south: red stone, glass with doors, red band above */
const wa=(k,v0,v1,z0,z1,t=.5)=>b.b(F,k,W0-t,W0,v0,v1,z0,z1);wa('lbred',.4,3.2,0,8.02);wa('lbred',3.2,24.6,P.SH,8.02);
const D0=13.7,D1=19.4,LF=.95,mu=(v,z0=0,z1=P.SH,w=.04)=>b.b(F,'lbwhite',W0-.22,W0-.06,v-w,v+w,z0,z1),tr=(v0,v1,z,h=.07)=>b.b(F,'lbwhite',W0-.22,W0-.06,v0,v1,z,z+h);
for(let i=0;i<=6;i++)mu(3.24+(D0-3.24)*i/6);for(let i=0;i<=3;i++)mu(D1+(24.56-D1)*i/3);for(let i=1;i<3;i++)mu(D0+i*1.9,2.75);
for(const z of[2.72,4.65,P.SH-.08])tr(3.2,24.6,z,.09);tr(3.2,D0,.0,.1);tr(D1,24.6,0,.1);
b.b(F,'lbclear',W0-.15,W0-.13,3.2,24.6,2.75,P.SH);b.b(F,'lbclear',W0-.15,W0-.13,3.2,D0,.05,2.75);b.b(F,'lbclear',W0-.15,W0-.13,D1,24.6,.05,2.75);
/* six door leaves; the middle pair stands open */
const pulls=[],leaf=(G,s)=>{for(const[a,c]of[[0,.09],[LF-.1,LF-.01]])b.b(G,'lbwhite',a,c,-.03,.03,.04,2.68);for(const[z,h]of[[.04,.2],[2.56,.12]])b.b(G,'lbwhite',.09,LF-.1,-.03,.03,z,z+h);b.b(G,'lbclear',.09,LF-.1,-.006,.006,.24,2.56);for(const e of[-1,1]){
   const x=LF-.185,[a,c]=G.at(x,e*.09);
   pulls.push(new THREE.Matrix4().makeTranslation(a,1.35,-c));
   for(const h of [.83,1.87])b.b(G,'lbsteel',x-.013,x+.013,Math.min(e*.09,0),Math.max(e*.09,0),h-.013,h+.013)
 }
 for(const h of [.32,1.28,2.38])b.b(G,'lbsteel',.008,.06,-.04,.04,h,h+.095)};
for(let k=0;k<3;k++){const v=D0+k*1.9,open=k===1;leaf(F.sub(W0-.14,v,open?.12:PI/2),1);leaf(F.sub(W0-.14,v+1.9,open?-.12:-PI/2),1)}
const handles=new THREE.InstancedMesh(new THREE.CylinderGeometry(.017,.017,1.2,10),MT.lbsteel[0],pulls.length);
pulls.forEach((m,i)=>handles.setMatrixAt(i,m));root.add(handles);
b.sb(F,W0-.5,W0,.4,3.2,0,8);b.sb(F,W0-.3,W0,3.2,D0+1.9,0,P.SH);b.sb(F,W0-.3,W0,D0+3.8,24.6,0,P.SH);b.sb(F,W0-.3,W0,D0+1.9,D0+3.8,2.75,P.SH);b.sb(F,W0-.5,W0,3.2,24.6,P.SH,8);
/* concrete corner: mural on the walkway side, LIBRARY towards the plaza */
wa('lbboard',24.6,33.9,0,8.02);b.sb(F,W0-.5,W0,24.6,33.9,0,8);b.b(F,'lbconc',W0,W0+.05,24.7,33.8,0,.5);{const v0=24.75,v1=33.6;b.b(F,'lbwhite',W0,W0+.03,v0,v1,.52,4.7);b.q('lbmural',[...F.at(W0+.036,v0),.55],[...F.at(W0+.036,v1),.55],[...F.at(W0+.036,v1),4.65],[...F.at(W0+.036,v0),4.65],[0,0,1,1])}
{const t0=P.NO[1]-.02,t1=t0+5.4;b.b(N,'lbboard',t0,t1,-.1,.4,0,7.3);b.b(N,'lbred',t1,19.3,-.07,.02,0,7.3);quad('lbword',N,t0+1.55,t0+3.95,-.112,3.15,3.6)}
/* floor: long grey slabs through the walkway and on to the red path */
{const m=M({map:pic(1024,1024,g=>{g.fillStyle='#4f4d4a';g.fillRect(0,0,1024,1024);for(let y=0;y<16;y++){let x=-hs()*380;while(x<1024){const w=250+hs()*230,v=(hs()-.5)*20;g.fillStyle=`rgb(${[128+v,125+v,121+v].map(Math.round)})`;g.fillRect(x+1,y*64+1,w-2,62);x+=w}}grit(g,1024,1024,14000,.12)}),color:0xffffff,roughness:.8});m.name='library floor slabs';const G=[],add2=L=>{for(const p of triPoly(L))G.push(p)};add2(P.APR);add2([[W0-.1,.0],[77.9,0],[77.8,31.5],[W0-.1,34]].map(p=>F.at(...p)));
 shell.apron=m;flat(G,m,-78.2,5.2);/* slabs run north-south */const o=[];world.traverse(q=>{if(q.isMesh&&q.material===m)o.push(q)});for(const q of o){const uv=q.geometry.attributes.uv,p=q.geometry.attributes.position;for(let i=0;i<uv.count;i++){const[u,v]=F.inv(p.getX(i),-p.getZ(i));uv.setXY(i,v/5.2,u/5.2)}uv.needsUpdate=true}
 /* the same slabs just above the indoor floor inside the walkway */{const k=M({map:m.map,roughness:.8});k.name='library walkway floor';MT.lbslab=[k,5.2]}b.f(F,'lbslab',[[W0-.12,.02],[77.86,.02],[77.74,31.45],[W0-.12,33.95]],.034)}
for(const key of ['lbwall','lbred','lbboard','lbconc','lbclear','lbslab'])materials[key]=MT[key][0];
const R=b.done();R.put(root,W,{n:'library east walkway'});
root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const k=o.material.name;if(k==='library walkway floor'){const uv=o.geometry.attributes.uv,p=o.geometry.attributes.position;for(let i=0;i<uv.count;i++){const[u,v]=F.inv(p.getX(i),-p.getZ(i));uv.setXY(i,v/5.2,u/5.2)}}if(k==='lbpane'||k==='lbclear'){o.castShadow=false;o.renderOrder=5}});
pl('Library: east entrance',W,F.at(74.5,-6),F.at(72.5,14));pl('Library: covered walkway',W,F.at(73.6,29.5),F.at(71.4,8));pl('Library: east side from the lawn',W,[440,-18],[408,-4],0,{pitch:.375});
pl('Library: south facade',W,F.at(41,-33),F.at(39,0),0,{pitch:.36});
pl('Library: atrium overlook',W,F.at(70.65,15.4),F.at(42,21.6),8.5,{pitch:.16,in:1,tour:'library'});
pl('Library: second floor',W,F.at(38,12),F.at(54,8),13.2,{pitch:-.085,in:1,tour:'library'});
pl('Library: shelf aisle',W,F.at(38.6,7.85),F.at(38.6,2.5),17.9,{pitch:-.12,in:1,tour:'library'});
pl('Library: plaza elevation',W,F.at(72,53),F.at(52,26),8.5,{pitch:.22});
};
