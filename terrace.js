/* Raised stone walkway along the library and the red wall west of it (December 2026).
   Metres. S frame of gfront.js: u east along the library road from x 275, v north; the walkway runs from u -47 (start of the red wall) to u 127.6 (just before the covered walkway under the library's east end).
   Sources: the user's clips of 28 December 2026
     40, 26-48 s part along the red wall and the open court; 72-88 s library front (steps, beds, entrance); 88-104 s the part on the plaza, as far as the posts at the east end.
   Read from the clip with the camera at about 1.6 m: top 0.36 m above the lane, three risers of 0.12 m, treads about 0.5 m, square beds 2.6 m long every 6.5 m, flush with the top, their front in line with the edge
   of the lane; on the plaza a strip of stone slabs 1.8 m wide and then the slate path, 2.8 m wide. Estimated: depth of the walkway (our wall line comes from the map), the steps at both ends and down into the open court. */
(()=>{
const U0=-47,U1=127.6,V0=3.35,Z=.36;
/* wall behind the walkway: red wall, open court, library */
const back=u=>u<23.6?10.84+(u+48)*.01159:u<59.9?11.67+(u-23.6)*.01212:12.11+(u-59.9)*.00257;
window.TERRACE_PLAN={U0,U1,V0,Z,back,COURT:[23.7,59.8],BED:1.3,DEEP:2.55,ROW:[...Array(30)].map((_,i)=>1.7+6.5*(i-7)).filter(u=>u<U1-3)};
})();
window.TERRACE=ctx=>{const P=window.TERRACE_PLAN,{THREE,LC,canvas,tex,flat,triPoly,world}=ctx,U=LC.hk,{B,MT,frame,RC,mkT,pl}=U,GS=window.GFRONT_PLAN.S,S=frame(...GS.O,GS.A),{U0,U1,V0,Z,back,COURT,BED,DEEP}=P,R=Z/3;
const root=new THREE.Group();root.name='library terrace';world.add(root);const b=new B();let seed=77;const hs=()=>(seed=seed*16807%2147483647)/2147483647;
const pic=(w,h,f)=>{const[c,g]=canvas(w,h);f(g,w,h);const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t},M=o=>new THREE.MeshStandardMaterial({roughness:.9,...o}),add=(k,m,s)=>{m.name=k;MT[k]=[m,s]};
const spots=(g,n,a)=>{for(let k=0;k<n;k++){const x=hs()*1024,y=hs()*1024,r=40+hs()*150,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,hs()<.6?`rgba(86,72,52,${a})`:`rgba(236,226,204,${a})`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}for(let i=0;i<16000;i++){g.globalAlpha=.12*hs();g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*1024,hs()*1024,2,2)}g.globalAlpha=1};
/* narrow sandstone slabs, laid across the walk, joints open and dark */
const slabs=(joint,w)=>pic(1024,1024,g=>{g.fillStyle=joint;g.fillRect(0,0,1024,1024);for(let i=0;i<12;i++){const x=i*1024/12,o=hs()*300;for(let j=-1;j<4;j++){const k=(hs()-.5)*24;g.fillStyle=`rgb(${[158,150,134].map(v=>v+k|0)})`;for(const d of[0,-1024])g.fillRect(x+w/2,j*341.3+o+d+w/2,1024/12-w,341.3-w)}}spots(g,26,.13)});
add('teslab',M({map:slabs('#6d6353',2.4)}),3.6);add('teedge',M({map:pic(1024,1024,g=>{g.fillStyle='#a0947b';g.fillRect(0,0,1024,1024);spots(g,34,.16);g.fillStyle='rgba(70,60,44,.55)';for(const y of[0,512])g.fillRect(y,0,3,1024)})}),2.4);
/* every slab is laid in the walkway's own direction */
const quad=(m,u0,u1,v0,v1,z)=>{const p=(u,v)=>[...S.at(u,v),z],s=MT[m][1];b.q(m,p(u0,v0),p(u1,v0),p(u1,v1),p(u0,v1),[u0/s,v0/s,u1/s,v1/s])};
const step=(u0,u1,v0,v1,z)=>{const p=(u,v,h)=>[...S.at(u,v),h],s=MT.teedge[1];quad('teslab',u0,u1,v0+.045,v1,z);quad('teedge',u0,u1,v0,v0+.045,z);b.q('teedge',p(u0,v0,z-R),p(u1,v0,z-R),p(u1,v0,z),p(u0,v0,z),[u0/s,0,u1/s,R/s])};
const V1=V0+.5,V2=V0+.98,V3=V0+1.46,A=U0+1,C=U1-1;
/* top of the walkway, in strips so that its back edge follows the wall */
const cut=[A,...[...Array(60)].map((_,i)=>A+3*(i+1)).filter(u=>u<C-.5&&Math.abs(u-COURT[0])>1&&Math.abs(u-COURT[1])>1),COURT[0],COURT[1],C].sort((x,y)=>x-y);
for(let i=1;i<cut.length;i++){const a=cut[i-1],c=cut[i],m=(a+c)/2,open=m>COURT[0]&&m<COURT[1],e=back(m)+(open?-.95:.06);quad('teslab',a,c,V3,e,Z);b.sb(S,a,c,V3,e,0,Z);
 if(open){/* two steps down into the open court */const p=(u,v,h)=>[...S.at(u,v),h];for(const[k,v]of[[2,e],[1,e+.48]]){b.q('teedge',p(c,v,k*R),p(a,v,k*R),p(a,v,k*R+R),p(c,v,k*R+R));quad('teslab',a,c,v,v+.48,k*R);b.sb(S,a,c,v,v+.48,0,k*R)}b.q('teedge',p(c,e+.96,0),p(a,e+.96,0),p(a,e+.96,R),p(c,e+.96,R))}}
quad('teedge',A,C,V3,V3+.05,Z+.002);
/* three risers between the beds */
const gaps=[];{let a=A;for(const u of P.ROW){if(u-BED>a+.05)gaps.push([a,u-BED]);a=u+BED}gaps.push([a,C])}
for(const[a,c]of gaps){step(a,c,V1,V2,R);step(a,c,V2,V3,2*R);const p=(u,h)=>[...S.at(u,V3),h];b.q('teedge',p(a,2*R),p(c,2*R),p(c,Z),p(a,Z));b.sb(S,a,c,V1,V2,0,R);b.sb(S,a,c,V2,V3,0,2*R)}
/* both ends: the same steps, turned by a quarter */
for(const[e,s]of[[A,-1],[C,1]]){const p=(u,v,h)=>[...S.at(u,v),h],v1=back(e)+.05;for(const[k,o]of[[2,0],[1,.48]]){const u=e+s*o,w=u+s*.48,v0=k===2?V2:V1,a=Math.min(u,w),c=Math.max(u,w);quad('teslab',a,c,v0,v1,k*R);b.sb(S,a,c,v0,v1,0,k*R);const f=(x,z)=>s>0?b.q('teedge',p(x,v0,z),p(x,v1,z),p(x,v1,z+R),p(x,v0,z+R)):b.q('teedge',p(x,v1,z),p(x,v0,z),p(x,v0,z+R),p(x,v1,z+R));f(u,k*R);if(k===1)f(w,0);b.q('teedge',p(a,v0,k===2?R:0),p(c,v0,k===2?R:0),p(c,v0,k*R),p(a,v0,k*R))}}
/* beds: stone walls flush with the walkway, river stones round the tree, a small step light in the front */
for(const u of P.ROW){const a=u-BED,c=u+BED,v1=V0+DEEP,t=.26;b.b(S,'teedge',a,c,V0,V0+t,0,Z+.015);b.b(S,'teedge',a,a+t,V0+t,v1,0,Z+.015);b.b(S,'teedge',c-t,c,V0+t,v1,0,Z+.015);quad('gfpeb',a+t,c-t,V0+t,v1,Z+.008);b.b(S,'gfblk',u+.52,u+.68,V0-.012,V0,.1,.17);b.sb(S,a,c,V0,v1,0,Z);/* trunks along the red wall are not painted (clip 40, 35 s) */if(u>22)b.cyl(S,'gfwht',u,V0+1.35,.44,.4,Z-.05,1.5,14,false);
 for(let i=0;i<16;i++){const x=a+t+.12+hs()*(2*BED-2*t-.24),y=V0+t+.12+hs()*(DEEP-t-.3),r=.05+hs()*.05;b.cyl(S,'gfpeb',x,y,r,r*.55,Z,Z+.05,6)}}
/* entrance in the west part of the library front: board-marked concrete, steel shutter, white-framed glass doors, closed (clip 40, 77-93 s) */
{const k=MT.lbboard[0].clone();k.color.set(0xc3beb4);add('teboard',k,MT.lbboard[1]);const L=LC.lib,a=3.2,c=16.95,H=4.65,z=Z,doors=[11.1,15.3],sh=[7.6,9.9];
 b.b(L,'teboard',a,sh[0],-.05,.02,0,H);b.b(L,'teboard',sh[1],doors[0],-.05,.02,0,H);b.b(L,'teboard',doors[1],c,-.05,.02,0,H);b.b(L,'teboard',sh[0],sh[1],-.05,.02,z+2.75,H);b.b(L,'teboard',doors[0],doors[1],-.05,.02,z+2.75,H);
 b.b(L,'lbconc',a-.05,c,-.16,.02,H,H+.1);
 b.b(L,'lbframe',...sh,-.012,.02,z,z+2.75);for(let k=0;k<25;k++)b.b(L,'lbsteel',sh[0]+.04,sh[1]-.04,-.03,-.01,z+.03+k*.108,z+.03+k*.108+.09);
 b.b(L,'lbframe',...doors,-.006,.02,z,z+2.75);b.b(L,'lbpane',doors[0]+.05,doors[1]-.05,-.02,-.012,z+.05,z+2.7);const n=5,w=(doors[1]-doors[0])/n;for(let i=0;i<=n;i++){const x=doors[0]+i*w;b.b(L,'lbwhite',x-(i?.045:0),x+(i<n?.045:0),-.045,-.01,z,z+2.75)}for(const y of[z,z+2.67])b.b(L,'lbwhite',...doors,-.045,-.01,y,y+.08);for(const i of[1,2,3,4]){const x=doors[0]+i*w+(i%2?-.13:.13);b.b(L,'lbsteel',x-.015,x+.015,-.1,-.07,z+.85,z+1.65)}}
/* ground-level strips: stone at the foot of the steps, slabs beside the slate path on the plaza */
{const m=M({map:slabs('#4e473b',5),color:0xf2ece0});m.name='te slabs';const Q=[],rc=(a,c,d,e)=>Q.push(...triPoly(RC(a,c,d,e).map(p=>S.at(...p)),[]));rc(U0,75,V0,V1+.1);rc(75,131.7,1.55,4.42);/* joint between the plaza, the covered walkway and the road towards D Block: one paved floor, no grass left between */const jo=L=>Q.push(...triPoly(L.map(p=>S.at(...p)),[]));jo([[126,4.4],[127.6,4.4],[130,12.5],[126,12.5]]);jo([[131.4,-5.85],[132.72,-5.85],[132.72,.64],[140.6,.64],[140.6,7.02],[139.7,7.02],[138.2,4.42],[131.4,4.42]]);for(let i=0;i<Q.length;i+=3){const[x,y,w]=[Q[i],Q[i+1],Q[i+2]];if((y[0]-x[0])*(w[1]-x[1])-(y[1]-x[1])*(w[0]-x[0])<0){Q[i+1]=w;Q[i+2]=y}}flat(Q,m,-79.5,3.6)}
b.done().put(root,mkT([0,0],0),{n:'Library walkway'});LC.shade?.(root);
pl('Raised walkway along the library',S,[72,8.6],[100,8.4],Z);pl('Raised walkway by the red wall',S,[20,7.8],[-20,7.4],Z)};
