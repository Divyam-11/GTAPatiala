/* CSED ground floor: main doors on the south-east face, rooms at the east end under the plaza, Caphe 6ix.
   Metres. Local frame F = LC.cs (interiors.js): u along the north side towards the east, v northwards, 0 at the north wall.
   Sources
     plan: architects' ground-floor plan (archdaily.com/954893, reflected ceiling plan 00), fitted to the campus with data/lcfit.py: bank of doors on the south-east face next to the glass-fronted corner room,
       second bank on the south-west face near its west end, rooms 11 to 12 m deep under the plaza east of the tower
     cafe: food vlog of about June 2026 (youtube.com/watch?v=jK0txfllfoo, 584 to 890 s): tall orange-brown timber frames with clear glass, double door with lever handles, white perforated strip above, green wall with a round
       black sign, black shelves and menu boards, coffee machine, blue under-counter fridge, tall black cake display by the door, red and yellow paper lanterns, wicker lamps, panel of woven conical hats, timber bar tables
       along the glass with dark green metal chairs, white roller blinds, smooth grey concrete floor outside
     layout: sketches, marked views and notes by the user, 27 December 2026: cafe between the first two pillars, laboratories along the whole north side, washrooms at both ends of the corridor,
       small stair and lift behind walls (interiors.js), behind them a passage with washroom and laboratory, at its south end the glass-fronted laboratory beside the main entrance
   Estimated: height of these rooms, what stands in the laboratories and the washroom, exact depth of the cafe. */
window.CSEDGROUND=ctx=>{const{THREE,LC,C,world,flat,triPoly,tex,canvas,solid}=ctx,K=LC.kit,{frame,bx,bs,so,q3,P3,poly,sign,put,M,flatP}=K,F=LC.cs,PI=Math.PI,Q=C.parts[0];void flat;void triPoly;
const root=new THREE.Group();root.name='CSED ground floor';world.add(root);const to=sign.to;sign.to=root;const S=o=>new THREE.MeshStandardMaterial({roughness:.8,side:2,...o});let seed=1234567;const hs=()=>(seed=seed*16807%2147483647)/2147483647;
Object.assign(LC.scan,{cbare:['conc',{k:.5}],cwing:['sand',{k:.4,bump:.3}],cfloor:['conc',{k:.55,bump:.25,gloss:1.3}],ctimb:['oak',{k:.8}],cbar:['oak',{}]});
const dots=(()=>{const[c,g]=canvas(256);g.fillStyle='#eceae4';g.fillRect(0,0,256,256);g.fillStyle='#8e8c86';for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.beginPath();g.arc(x*16+8,y*16+8,2.6,0,7);g.fill()}return tex(c)})(),
 woven=(()=>{const[c,g]=canvas(256);g.fillStyle='#d9b26c';g.fillRect(0,0,256,256);for(let i=0;i<64;i++){g.fillStyle=i%2?'#c2924a':'#e8cb8e';g.fillRect(0,i*4,256,2)}for(let i=0;i<32;i++){g.fillStyle='rgba(120,78,30,.35)';g.fillRect(i*8,0,1.5,256)}return tex(c)})();
for(const[k,m,s]of[['cwing',S({color:0xc57760}),2.9],['cfloor',S({color:0xb9b8b4,roughness:.5}),4],['ctimb',S({color:0xb5642c,roughness:.5}),2],['cbar',S({color:0xb98148,roughness:.45}),2],['cgreenw',S({color:0x2f5a3c}),1],['cblack',S({color:0x17181a,roughness:.4}),1],['cdots',S({map:dots,emissive:0xffffff,emissiveMap:dots,emissiveIntensity:.18}),.55],
 ['cwovn',S({map:woven}),.5],['cwick',S({map:woven,emissive:0xffc070,emissiveMap:woven,emissiveIntensity:.7}),.4],['clred',S({color:0xc4261c,emissive:0xd8301c,emissiveIntensity:.35}),1],['clyel',S({color:0xe9b52c,emissive:0xe9a82c,emissiveIntensity:.35}),1],['cgchair',S({color:0x1f4a38,roughness:.45,metalness:.2}),1],['cblue',S({color:0x2f6fa8,roughness:.5}),1],['cblind',S({color:0xf1eee6,emissive:0xfff8ea,emissiveIntensity:.22}),1],
 ['cclear',S({color:0xbfd2d4,transparent:true,opacity:.13,roughness:.05,depthWrite:false}),1],['csteel',S({color:0xc2c4c6,roughness:.3,metalness:.6}),1],['cspice',S({color:0xd9d2c4}),1],['cbare',S({color:0xb3aea4,roughness:.85}),3],['cdeep',S({color:0x202b2c,roughness:.25}),1]])if(!M[k]){m.name=k;M[k]=[m,s]}
/* clear glass renders after the rest */
/* ---------- wing under the plaza ---------- */
const B=F.inv(...Q[3]),N=F.inv(...Q[4]),dir=(()=>{const a=F.inv(...Q[2]),l=Math.hypot(B[0]-a[0],B[1]-a[1]);return[(B[0]-a[0])/l,(B[1]-a[1])/l]})(),W=12.4,SE=[B[0]+dir[0]*W,B[1]+dir[1]*W],NE=[SE[0],-.35],H=8.05,vN=-20.7,zc=3.6;
const wallF=(a,b)=>[F.sub(...a,Math.atan2(b[1]-a[1],b[0]-a[0])),Math.hypot(b[0]-a[0],b[1]-a[1])],pieces=LC.pieces;/* outside is -v */
const wall=(a,b,open)=>{const[E,l]=wallF(a,b);for(const[p,q,z0,z1]of pieces(l,0,H,open.map(o=>o.slice(0,4)))){bx(E,'cwing',(p+q)/2,.17,z0,q-p,.34,z1-z0)}so(E,l/2,.17,l,.34,0,H);return[E,l]};
const timber=(E,u0,u1,z0,z1,n,o={})=>{const m=o.m||'ctimb',v=o.v??.1;bx(E,'cclear',(u0+u1)/2,v,z0,u1-u0,.02,z1-z0);for(let i=0;i<=n;i++)bx(E,m,u0+(u1-u0)*i/n,v,z0,.07,.14,z1-z0);for(const z of[z0,z1-.08,...(o.mid?[o.mid]:[])])bx(E,m,(u0+u1)/2,v,z,u1-u0+.07,.14,.08)};
{const[E,l]=wall(B,SE,[[W/2+.1,W/2-.55,.3,3.5]]);timber(E,.65,l-.45,.3,3.5,8,{mid:2.55});for(let i=0;i<8;i++){const w=(l-1.1)/8,u=.65+(i+.5)*w,h=[.9,1.2,.75,1.1,.9,1.35,.8,1][i];bx(E,'cblind',u,.24,3.42-h,w-.1,.012,h)}bx(E,'dark',l/2,-.03,4.02,l,.12,.09)}
/* east side towards the passage by the planted court, from the user's clip 10 of 28 December 2026, south to north: red pier at the corner, two double glass doors with side panes under bare concrete and a strip of high windows, glazing behind a white column, concrete with a pair of louvred doors, long dark glazing, white column at the corner. Estimated: what is above 4 m north of the doors */
{const G0=2.15,G1=8.35,GX=12,N0=17.2,N1=24,[E,l]=wall(SE,NE,[[(G0+N1)/2,(N1-G0)/2,0,7.2]]);
 const pane=(a,e,z0,z1,n,m='metal')=>{const X=Array.isArray(n)?n:[...Array(n+1)].map((_,i)=>i/n);bx(E,'cdeep',(a+e)/2,.26,z0,e-a,.03,z1-z0);bx(E,'cclear',(a+e)/2,.14,z0,e-a,.03,z1-z0);for(const k of X)bx(E,m,a+(e-a)*k,.12,z0,.07,.14,z1-z0);for(const z of[z0,z1-.07])bx(E,m,(a+e)/2,.12,z,e-a,.14,.07)};
 const con=(a,e,z0,z1)=>bx(E,'cbare',(a+e)/2,.15,z0,e-a,.3,z1-z0);
 pane(G0,GX,3.85,6.3,9);con(G0,GX,2.62,3.85);con(G0,GX,6.3,7.2);
 pane(G0,G0+.72,.03,2.62,1);pane(G1-.72,G1,.03,2.62,1);pane(G1,GX,.03,2.62,3);const c=(G0+G1)/2;bx(E,'metal',c,.12,0,.16,.16,2.62);bx(E,'metal',c,.12,2.42,G1-G0,.14,.08);
 for(const q of[(G0+.72+c)/2,(c+G1-.72)/2]){const w=(c-G0-.8)/2-.06;pane(q-w,q+w,.03,2.42,2);bx(E,'metal',q,.115,.03,2*w,.1,.16);for(const k of[-1,1]){bx(E,'csteel',q+k*.13,.0,.55,.035,.035,1.35);for(const z of[.7,1.7])bx(E,'csteel',q+k*.13,.04,z,.025,.08,.025)}}
 con(GX,N0,2.75,7.2);con(GX,14.1,0,2.75);con(16.5,N0,0,2.75);bx(E,'cdeep',15.3,.2,.05,2.4,.03,2.7);for(const u of[14.13,15.3,16.47])bx(E,'metal',u,.08,.05,.07,.1,2.7);for(const z of[.05,2.68])bx(E,'metal',15.3,.08,z,2.4,.1,.07);for(let z=.16;z<2.66;z+=.085)bx(E,'metal',15.3,.09,z,2.3,.07,.05);
 pane(N0,N1,.05,4.3,[0,.17,.38,.47,.7,1]);con(N0,N1,4.3,7.2);
 for(const u of[10.9,23.4]){bs(E,'white',u,-.62,0,.62,.95,8.05);bx(E,'cbare',u,-.62,0,.72,1.05,.11)}}
/* its north side stands against the plaza wall */
/* ---------- laboratory in the corner room: glass front towards the hall ---------- */
const desk=(G,n)=>LC.props.lab(G,.035,n*1.15,1.3,n,so);
{const CP=[[B[0]+.05,B[1]+.3],[SE[0]-.35,SE[1]+.25],[SE[0]-.35,vN],[B[0]+.05,vN]],u0=B[0]+.05,u1=SE[0]-.35,vS=u=>B[1]+(u-B[0])*dir[1]/dir[0]+.36;LC.cslab=poly(F,[[B[0]-.1,B[1]],SE,[SE[0],vN],[B[0]-.1,vN]]);
 flatP('cfloor',poly(F,CP),[],.035);{const c=CP.map(p=>F.at(...p));q3('plaster',P3(c[3],zc),P3(c[2],zc),P3(c[1],zc),P3(c[0],zc));q3('dark',P3(c[0],zc+.1),P3(c[1],zc+.1),P3(c[2],zc+.1),P3(c[3],zc+.1))}
 {const G=F.sub(u0,vN+.1,0);for(const[p,q,z0,z1]of pieces(u1-u0,0,zc+.1,[[76.1-u0,.62,0,2.3]]))bs(G,'plaster',(p+q)/2,0,z0,q-p,.2,z1-z0);for(const e of[-1,1])bx(G,'ctimb',76.1-u0+e*.6,0,.02,.07,.28,2.3);bx(G,'ctimb',76.1-u0,0,2.25,1.27,.28,.07);sign(G,'Computer lab',76.1-u0,.13,2.62,1.2,.26,PI,'#b3261e')}bx(F,'plaster',u1+.05,(vS(u1)+vN)/2,.03,.06,vN-vS(u1),zc);{const[E,l]=wallF(CP[0],CP[1]);for(const[p,q,z0,z1]of pieces(l,0,zc,[[l/2+.05,l/2-.4,.3,3.5]]))bx(E,'plaster',(p+q)/2,.08,z0,q-p,.03,z1-z0)}
 const E=F.sub(B[0]-.02,0,-PI/2)/* u runs south, -v is the hall... +v the hall side */,a=-vN+.05,b=-B[1]-.55,d0=a+.9,d1=d0+1.7,z1=3.28,fr=(p,q,n)=>{timber(E,p,q,.04,z1,n,{v:0,mid:2.3});so(E,(p+q)/2,0,q-p,.14,0,z1)};void d0;void d1;/* fixed glass, the door is at the end of the passage */fr(a+.05,b,6);bx(E,'plaster',(a+b)/2,.02,z1,b-a,.12,3.62-z1);
 for(const u of[u0+4.2,u0+7.1,u0+10])desk(F.sub(u,(vS(u)+vN)/2+.15,PI/2),u>u0+9?2:3);
 bx(F,'white',u1-.05,vN-2.5,1,.05,2.6,1.3);bx(F,'metal',u1-.03,vN-2.5,.96,.04,2.7,1.38);
 for(const u of[u0+2.5,u0+5.6,u0+8.6])bx(F,'light',u,(vS(u)+vN)/2,zc-.06,.12,3,.05);
 LC.lights.push({cslab:1,h:3.1,p:[[u0+2.4,-27],[u0+2.4,-23],[u0+5.6,-26],[u0+5.6,-22.6],[u0+9,-24],[u0-3,-26]].map(p=>F.at(...p))})}
/* ---------- washroom at the west end, door in the red wall ---------- */
const doorway=(E,c,w,h,t,side=-1)=>{for(const e of[-1,1])bx(E,'ctimb',c+e*(w-.03),0,.02,.07,.28,h);bx(E,'ctimb',c,0,h-.05,2*w,.28,.07);sign(E,t,c,side*.14,h+.3,Math.max(.8,t.length*.11),.24,side<0?0:PI,t==='Washroom'?'#1f4f7a':'#b3261e')};
{const E=F.sub(3.75,-11.63,PI);bx(E,'ctimb',1.55,-.02,.02,1.12,.08,2.3);bx(E,'plaster',1.55,-.05,.03,.94,.05,2.18);bx(E,'csteel',1.9,-.09,1,.03,.05,.3);bx(E,'csteel',1.55,-.08,.04,.9,.01,.25);sign(E,'Washroom',1.55,-.1,2.62,.95,.24,0,'#1f4f7a')}
/* ---------- behind the stair and lift: passage, washroom, laboratory (sketch by the user, 27 December 2026; sizes from the plan) ---------- */
{const a=74.95,x=77.2,u1=SE[0]-.35,n=-8.45,m=-13.3,s0=vN+.2;LC.cseast=poly(F,[[74.4,s0],[u1,s0],[u1,n],[74.4,n]]);LC.eastName=(X,Y)=>{const[u,v]=F.inv(X,Y);return u<x?'Passage to the labs':v>m?'Washroom':'Laboratory'};
 const RC=(p,q,c,d)=>[[p,c],[q,c],[q,d],[p,d]],ceil=(p,q,c,d)=>bx(F,'plaster',(p+q)/2,(c+d)/2,zc,q-p,d-c,.12);bs(F,'plaster',74.25,-8.38,0,1.4,.14,zc);flatP('cfloor',poly(F,RC(74.2,u1,s0,n)),[],.035);ceil(74.95,u1+.1,s0,n+.1);
 const wl=(p,q,open=[],t='plaster')=>{const[E,l]=wallF(p,q);for(const[c,d,z0,z1]of pieces(l,0,zc,open))bs(E,t,(c+d)/2,0,z0,d-c,.16,z1-z0);return E};
 bx(F,'plaster',a,(s0-12.45)/2,0,.06,-12.45-s0,zc);wl([74.9,n],[u1,n]);wl([u1,n],[u1,s0]);
 const E=wl([x,n],[x,s0],[[3,.5,0,2.25],[10.95,.6,0,2.25]]);doorway(E,3,.5,2.25,'Washroom');doorway(E,10.95,.6,2.25,'Lab');wl([x,m],[u1,m]);
 for(const v of[-10.5,-14.5,-18.3])bx(F,'light',76.05,v,zc-.06,.12,1.6,.05);for(const u of[79.6,82.6,85])bx(F,'light',u,-11,zc-.06,1.3,.12,.05);for(const u of[79.5,82,84.5])bx(F,'light',u,-16.5,zc-.06,.12,3,.05);
 /* washroom: closets along the north wall, basins and mirror along the south wall */
 {const p=78.7,q=u1-.1,k=7,w=(q-p)/k,v=n-1.5;bx(F,'white',(p+q)/2,v,2.12,q-p,.05,.06);so(F,(p+q)/2,(v+n)/2,q-p,1.5,0,2.1);for(let i=0;i<=k;i++)bx(F,'cblue',p+i*w,(v+n)/2,.12,.04,1.5,2);for(let i=0;i<k;i++){bx(F,'white',p+(i+.5)*w,v,.16,w-.1,.035,1.94);bx(F,'csteel',p+(i+.5)*w+w*.36,v-.03,1.05,.05,.03,.12)}
  const c=(p+q)/2,V=m+.38;bx(F,'cspice',c,V,.8,q-p,.6,.05);bx(F,'plaster',c,m+.12,.4,q-p,.08,.4);so(F,c,V,q-p,.6,0,.86);bx(F,'glass',c,m+.1,1.15,q-p-.2,.02,1);for(let i=0;i<6;i++){const u=p+.6+i*(q-p-1.2)/5,g=new THREE.CylinderGeometry(.2,.15,.1,20),o=F.at(u,V+.03);g.translate(o[0],.87,-o[1]);put('white',g);bx(F,'csteel',u,V-.2,.85,.03,.03,.2);bx(F,'csteel',u,V-.13,1.03,.03,.16,.025)}}
 for(const u of[79.6,82.05,84.5])desk(F.sub(u,-16.15,PI/2),4);bx(F,'white',(x+u1)/2,m-.1,1,2.8,.05,1.3);
 LC.lights.push({cseast:1,h:3.1,night:4,p:[[76,-10.4],[76,-17],[80,-11.3],[84,-11.3],[80,-17],[84,-17]].map(p=>F.at(...p))})}
for(const u of[11,50,66])sign(F,'Lab',u,-8.48,3.05,1,.36,0,'#b3261e');
/* ---------- Caphe 6ix: between the first two pillars, front to the hall and the foot of the big stair ---------- */
/* Place: the user's second marked view of 27 December 2026, taken at (17.1, -16.4) looking at the first bay. The plan shows a glazed room of this shape one bay further east. In the vlog the white stair is seen to the right of the wall of hats, so the hats are on the east wall and the counter stands at the west end. */
{const u0=14.5,u1=23.1,n0=-10.75,s0=-15.15,nz=3.24/* lower ceiling along the corridor, under the ribs of the floor above */,mv=(n0+s0)/2,L=u1-u0,E=F.sub(u0,s0,0)/* along the front, +v is inside */,z1=3.24,d0=3.75,d1=5.5;LC.caphe=poly(F,[[u0,s0],[u1,s0],[u1,n0],[u0,n0]]);
 flatP('cfloor',poly(F,[[u0,s0],[u1,s0],[u1,n0],[u0,n0]]),[],.035);{const c=[[u0,s0],[u1,s0],[u1,n0],[u0,n0]].map(p=>F.at(...p));q3('cdots',P3(c[0],zc),P3(c[1],zc),P3(c[2],zc),P3(c[3],zc),14,7)}bx(F,'plaster',(u0+u1)/2,(s0-11.55)/2,zc+.02,L+.2,-11.55-s0+.1,.12);so(F,(u0+u1)/2,mv,L,n0-s0,zc,zc+.14);bx(F,'plaster',(u0+u1)/2,(n0-11.6)/2,nz,L,n0+11.6,.04);bx(F,'plaster',(u0+u1)/2,-11.6,nz,L,.04,zc-nz);
 /* front: glass in tall timber frames, double door, perforated strip */const fr=(G,p,q,n,m)=>{timber(G,p,q,.04,z1,n,{v:0,mid:m});so(G,(p+q)/2,0,q-p,.14,0,z1)};fr(E,0,d0,3,2.3);fr(E,d1,L,4,2.3);bx(E,'cdots',L/2,0,z1,L,.12,zc+.14-z1);
 for(let i=0;i<=16;i++)bx(E,'ctimb',i*L/16,-.09,z1-.02,.06,.1,zc+.16-z1);for(const u of[d0,d1])bx(E,'ctimb',u,0,.03,.14,.24,z1);bx(E,'ctimb',(d0+d1)/2,0,2.3,d1-d0,.16,.1);bx(E,'cclear',(d0+d1)/2,0,2.4,d1-d0,.02,z1-2.4);
 for(const[u,k]of[[d0+.06,-1],[d1-.06,1]]){const G=E.sub(u,.07,PI/2),w=.8;bx(G,'cclear',w/2,0,.1,w,.012,2.14);for(const x of[.05,w-.05])bx(G,'ctimb',x,0,.05,.1,.05,2.24);for(const z of[.05,2.2])bx(G,'ctimb',w/2,0,z,w,.05,.1);for(const e of[-.05,.05])bx(G,'csteel',w-.1,e,1.02,.14,.03,.03);so(G,w/2,0,w,.06,0,2.3);void k}
 sign(E,'OPEN',d0-.55,-.09,1.75,.55,.24,0,'#2a2c2e');sign(E,'Cà Phê 6ix',(d0+d1)/2,-.16,3.42,2,.3,0,'#17181a','#f0c23a');sign(E,'Iced coffee · Banh mi · Boba',d0-1.5,-.09,1.8,.5,.7,0,'#f1ece0','#8c2a20');
 /* standing banner at the corner, bin inside the door */{const G=F.sub(u0-.65,s0+.25,0);bx(G,'cblack',0,0,.02,.7,.32,.05);bx(G,'csteel',0,.03,.05,.03,.03,1.95);sign(G,'Caphe 6ix',0,-.02,1.1,.68,1.75,0,'#2a1512','#f4d88a');so(G,0,0,.7,.32,0,1.9)}
 /* corridor side: frosted panels between timber posts */{const G=F.sub(u0,n0,0),n=9;so(G,L/2,0,L,.16,0,nz);for(let i=0;i<=n;i++){bx(G,'ctimb',i*L/n,0,.03,.12,.2,nz);if(i<n)bx(G,'cblind',(i+.5)*L/n,0,.12,L/n-.1,.05,nz-.2)}for(const z of[.03,nz-.09])bx(G,'ctimb',L/2,0,z,L,.18,.09);sign(G,'Coffee',L-3.5,-.12,1.75,.62,.3,0,'#f1eee6','#2a1a12');sign(G,'Cà Phê 6ix',L-2,.12,2.4,1.5,.34,PI,'#17181a','#f0c23a')}
 /* end walls: bare concrete with the hats in the east, green behind the counter in the west */for(const[q,h]of[[-11.55,zc+.14],[n0,nz]]){const c=q===n0?-11.55:s0;bs(F,'concrete',u1+.08,(c+q)/2,0,.18,q-c+.02,h);bs(F,'concrete',u0-.1,(c+q)/2,0,.18,q-c+.02,h);bs(F,'cgreenw',u0+.04,(c+q)/2,0,.1,q-c+.02,Math.min(h,zc))}
 /* counter: K runs along the west wall, u northwards, -v into the room */
 {const K0=F.sub(u0+.1,s0,PI/2),D=n0-s0,cy=(u,v,z,r,h,m,n=10)=>{const p=K0.at(u,v),g=new THREE.CylinderGeometry(r,r*.85,h,n);g.translate(p[0],z+h/2,-p[1]);put(m,g)},a=.95,b=D-.15,m=(a+b)/2,l=b-a,v=-1.75;
  bx(K0,'cbar',m,v,.03,l,.66,1.02);for(let i=0;i<l/.12;i++)bx(K0,i%5?'ctimb':'cblack',a+.06+i*.12,v-.34,.06,.09,.025,.95);bx(K0,'cspice',m,v,1.05,l+.06,.76,.05);so(K0,m,v,l,.76,0,1.12);bx(K0,'cbar',D/2,-.32,.03,D-.1,.58,.88);bx(K0,'cspice',D/2,-.32,.91,D-.1,.6,.04);so(K0,D/2,-.32,D,.6,0,.96);
  bx(K0,'csteel',1.5,-.34,.96,.86,.46,.42);bx(K0,'cblack',1.5,-.34,1.38,.9,.5,.05);for(let i=0;i<5;i++)cy(1.2+i*.15,-.34,1.43,.045,.09,'cspice');for(const[x,t]of[[2.2,'cblack'],[2.5,'csteel']]){bx(K0,t,x,-.32,.96,.2,.26,.34);cy(x,-.32,1.3,.085,.22,'cclear',12)}bx(K0,'cblack',b-.6,v+.04,1.1,.08,.14,.16);bx(K0,'cblack',b-.6,v+.04,1.24,.4,.03,.3);for(let i=0;i<6;i++)cy(a+.5+i*.16,v-.1,1.1,.04,.13,i%2?'cspice':'clred');
  bx(K0,'cblue',3,-.63,.08,1.4,.04,.78);for(const x of[2.7,3.36])bx(K0,'csteel',x,-.66,.35,.03,.03,.3);
  for(const z of[1.5,1.92])for(const[p,q]of[[.15,1.15],[D-1.15,D-.15]]){bx(K0,'cblack',(p+q)/2,-.15,z,q-p,.26,.035);for(let x=p+.1;x<q-.04;x+=.14)cy(x,-.15,z+.035,.035,.15+hs()*.15,['cspice','clred','cgchair','clyel','cwovn','cblack'][hs()*6|0],9)}
  const disc=(r,t,col)=>{const g=new THREE.CylinderGeometry(r,r,t,48);g.rotateX(PI/2);g.rotateY(K0.A);const p=K0.at(D/2,-t/2-.02);g.translate(p[0],2.5,-p[1]);put(col,g)};disc(.66,.05,'cspice');disc(.62,.065,'cblack');sign(K0,'Cà Phê 6ix',D/2,-.1,2.54,1.06,.3,0,'#17181a','#f0c23a');sign(K0,'Brewing Bonds',D/2,-.1,2.26,.62,.11,0,'#17181a','#f4efe2');
  for(const[x,t]of[[.62,'COFFEE'],[D-.62,'BANH MI']]){const[cv,g]=canvas(256,320);g.fillStyle='#17181a';g.fillRect(0,0,256,320);g.fillStyle='#f0c23a';g.font='600 34px Archivo,sans-serif';g.textAlign='center';g.fillText(t,128,48);g.fillStyle='#e9e4d6';for(let i=0;i<8;i++){g.fillRect(24,84+i*28,110+(i*37%50),5);g.fillRect(200,84+i*28,32,5)}const e=tex(cv),o=new THREE.Mesh(new THREE.PlaneGeometry(.8,.98),new THREE.MeshStandardMaterial({map:e,roughness:.7,emissive:0xffffff,emissiveMap:e,emissiveIntensity:.25})),p=K0.at(x,-.04);o.position.set(p[0],2.86,-p[1]);o.rotation.y=K0.A;root.add(o)}
  /* tall black cake display behind the front glass, left of the door */const G=E.sub(2.95,.6,0);bs(G,'cblack',0,0,.03,1.15,.72,.5);bx(G,'cblack',0,0,1.86,1.15,.72,.1);bx(G,'cclear',0,0,.53,1.13,.7,1.33);so(G,0,0,1.15,.72,0,1.96);for(const x of[-.56,.56])for(const y of[-.34,.34])bx(G,'cblack',x,y,.53,.03,.03,1.33);for(let j=0;j<4;j++){bx(G,'cspice',0,0,.56+j*.33,1.08,.64,.012);bx(G,'light',0,-.3,.84+j*.33,1,.02,.015);for(let i=0;i<8;i++){const p=G.at(-.4+(i%4)*.27,-.15+(i>>2)*.3),g=new THREE.CylinderGeometry(.09,.09,.09,14);g.translate(p[0],.615+j*.33,-p[1]);put(['pastry','clred','cspice','cblack'][(i+j)%4],g)}}}
 /* black metal chairs with a round back and green seat, and the tables */
 const chair=(G,h=.45)=>{
   const seat=h>.6?LC.props.highChair:LC.props.lowChair;
   seat(G,.03);
   so(G,0,0,.42,.42,0,h+.32);
 };
 const bar=(G,l,n)=>{bx(G,'cbar',0,0,1,l,.48,.05);for(const x of[-l/2+.1,0,l/2-.1])bx(G,'cblack',x,0,.03,.05,.38,.97);so(G,0,0,l,.48,0,1.05);for(let i=0;i<n;i++){const C=G.sub(-l/2+(i+.5)*l/n,.55,-PI/2+(hs()-.5)*.4);chair(C,.68)}};
 bar(E.sub((d1+.35+L)/2,.36,0),L-d1-.5,4);{const G=F.sub(u1-.4,n0-1.35,PI/2);bar(G,2.1,3)}
 for(const x of[4.6,6.3]){const G=F.sub(u0+x,n0-.55,0);LC.props.table(G,.03);so(G,0,0,.7,.7,0,.76);chair(G.sub(-.62,0,0));chair(G.sub(.62,0,PI))}
 LC.props.cafeBin(E.sub(d1+.45,1.35),.03);
 so(E,d1+.45,1.35,.4,.4,0,.69);
 /* woven hats of many sizes in a pale timber frame, strings of small red lanterns beside it */
 {const G=F.sub(u1-.02,mv,-PI/2)/* u southwards, -v into the room */,w=2.7,h0=1.25,h1=2.95;bx(G,'cspice',0,-.02,h0,w,.02,h1-h0);for(const x of[-w/2,w/2])bx(G,'cbar',x,-.05,h0,.06,.09,h1-h0);for(const z of[h0,h1-.06])bx(G,'cbar',0,-.05,z,w+.06,.09,.06);const done=[];for(const[r,N]of[[.27,14],[.23,60],[.19,160],[.15,500],[.115,1200],[.08,2500]])for(let k=0;k<N;k++){const x=(hs()-.5)*(w-2*r-.1),z=h0+r+.06+hs()*(h1-h0-2*r-.12);if(done.some(o=>Math.hypot(o[0]-x,o[1]-z)<(o[2]+r)*.93))continue;done.push([x,z,r])}
  for(const[x,z,r]of done){const g=new THREE.ConeGeometry(r,r*.5,20,1,true);g.rotateX(PI/2);g.rotateY(G.A+PI);const p=G.at(x,-.04-r*.25);g.rotateY(PI);g.translate(p[0],z,-p[1]);put('cwovn',g)}
  for(const x of[-w/2-.2,w/2+.2])for(let i=0;i<7;i++){const p=G.at(x,-.06),g=new THREE.OctahedronGeometry(.055);g.scale(1,1.3,1);g.translate(p[0],3-i*.24,-p[1]);put('clred',g)}for(const x of[-.7,.6]){const p=G.at(x,-.62),g=new THREE.CylinderGeometry(.09,.17,.26,16,1,true);g.translate(p[0],2.62,-p[1]);put('cwick',g);bx(G,'cblack',x,-.62,2.75,.01,.01,zc-2.75)}}
 /* paper lanterns with tassels, tube lights, white blinds */
 for(let i=0;i<14;i++){const u=u0+2.4+(i%7)*.98,v=i<7?s0+1.2:n0-1.15,z=2.92+(i*5%3)*.1,r=.13+(i%3)*.02,p=F.at(u,v),g=new THREE.SphereGeometry(r,12,8);g.scale(1,1.1,1);g.translate(p[0],z,-p[1]);put(i%2?'clred':'clyel',g);bx(F,'cblack',u,v,z+r,.008,.008,zc-z-r);bx(F,i%2?'clred':'clyel',u,v,z-r-.18,.025,.025,.18)}
 for(let i=0;i<2;i++){const w=(L-d1)/4;bx(E,'cblind',d1+(2.5+i)*w,.1,2.35,w-.12,.015,.88)}for(const u of[u0+2.6,u0+5.2,u0+7.8])bx(F,'light',u,mv,zc-.06,1.3,.06,.05);
 LC.lights.push({caphe:1,h:2.7,night:1,p:[[u0+1.9,mv],[u0+3.6,s0+1.3],[u0+4.6,n0-1.2],[u0+6.3,s0+1.4],[u0+8,mv],[u0+4.6,s0-1.2]].map(p=>F.at(...p))})}
const pl=(n,a,b,o={})=>{const p=F.at(...a),q=F.at(...b);LC.places.push({n,x:p[0],y:p[1],z:0,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),...o})};
pl('Caphe 6ix: entrance (CSED ground floor)',[15.3,-18.9],[19.3,-14.2],{in:1});pl('Caphe 6ix: inside',[17.3,-12.9],[23.1,-13.4],{in:1});pl('Caphe 6ix: counter',[21.7,-13],[14.5,-13.4],{in:1});pl('CSED: glass-front lab by the main entrance',[66.6,-26.6],[75,-24.4],{in:1});pl('CSED: corridor beside the labs',[27,-9.7],[2,-10],{in:1});pl('CSED: passage behind the lift, washroom and labs',[71.5,-10.3],[77.2,-10.9],{in:1});pl('CSED: laboratory behind the lift',[78.2,-19.6],[84,-14],{in:1});
pl('CSED: main entrance, south-east side',[74.5,-42.4],[69.6,-32.2]);pl('CSED: west entrance',[21.5,-29.4],[15,-20.6]);
K.flush(root);root.traverse(o=>{if(o.material?.name==='cclear'){o.castShadow=false;o.renderOrder=5}});sign.to=to;void solid};
