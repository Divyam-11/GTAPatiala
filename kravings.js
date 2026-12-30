/* Kravings food hall, rebuilt from 2024-2026 footage (December 2026). The entrance is on the short WEST end and faces Hostel M.
   Metres. Building frame T: u eastwards along the hall, v northwards, origin at the south-west corner. West front frame W: u from north to south, v inwards.
   Sources
     Outline, roof, service end, pale yards east and west: 2026 satellite view (hall about 45 x 21 m, service end about 10 m with six white tanks and machines).
     Entrance and inside: vlog of about June 2026, 466-484 s (youtube.com/watch?v=jK0txfllfoo, newest); vlogs of late 2024, 31-69 s (youtube.com/watch?v=vhRrUoaPyqg) and 2024, 12-77 s (youtube.com/watch?v=8Z9kpPITGUs).
     Surroundings: drone clip of about October 2026, 19-25 s (youtube.com/shorts/RfeFMVqe7Rs): two-wheelers on the west side, blue awning at the south-west corner; dusk clip of 1 October 2026 (youtube.com/shorts/TttiVq1W1wI): lit glass on the lake side.
     North door: vlog of 2025 (youtube.com/watch?v=uKfhylAVAxg).
   Estimated: heights, widths of the single glass bays, number of tables, kitchens behind the counters. Counter signs are generic food names, not brands. */
(()=>{
const{RC}=window.HOSTELS_PLAN,n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const L=55.6,H=45.4,D=20.8;
window.KRAVINGS_PLAN={L,H,D,keep:[],pave:[],clear:[],trees:[],shrubs:[],
 patch(C){const e=window.LANDMARKS_PLAN.L.kr,T=this.T=e.T,R=C.roads,LN=window.LANES_PLAN;
  e.b.o=T.P(RC(0,L,0,D));e.o=RC(0,L,0,D);{const a=T.at(-15,7),z=T.at(0,9.4);e.b.spot={x:a[0],y:a[1],z:0,yaw:Math.atan2(-(z[0]-a[0]),z[1]-a[1])}}
  /* forecourt on the west, service yard on the east: paved up to the walking lane of the library road */
  const q=LN.q;this.FORE=[q(49.5,-13.5),q(61.4,-13.5),T.at(.1,D+.2),T.at(.1,-1.5),T.at(-.6,-4.6),T.at(-9.4,-4.2),T.at(-10.6,3)];this.YARD=[q(117.2,-13.5),q(133,-13.5),[133.6,-94],T.at(68.5,-.4),T.at(L,-.4),T.at(L,D)];
  this.NORTH=[q(61.4,-13.5),q(117.2,-13.5),T.at(L,D),T.at(.1,D)];
  R.push({k:'footway',w:3,own:1,nl:1,p:[q(55,-12.15),T.at(-5.6,17),T.at(-5.2,9),T.at(-5.2,-3.6)]},{k:'footway',w:3,own:1,nl:1,p:[q(130,-12.15),T.at(65,14),T.at(66,3)]});
  this.keep=[T.P(RC(0,L,0,D)),T.P(RC(-3,0,3,18))];this.pave=[this.FORE,this.YARD,this.NORTH];this.clear=[T.P(RC(-13,L+13,-7,D+6))];
  this.trees=[[-12.6,2.4,.5,0],[-13,13.4,.55,0],[-9,20.8,.42,0],[6,-6.4,.5,0],[17,-7.2,.44,0],[30,-6.6,.52,0],[43,-7,.46,1],[69.6,16,.5,0]].map(([u,v,k,t])=>[...T.at(u,v),k,t]);
  /* two-wheelers along the west edge of the forecourt and by the north-west corner */
  const B=window.GATES_PLAN.bikes;let h=9;const r=()=>(h=h*16807%2147483647)/2147483647;for(const v of[1.4,2.24,3.08,3.92,4.76,5.6,10.4,11.24,12.08])if(r()<.85)B.push([T.at(-8,v),T.A+Math.PI/2+(r()-.5)*.2]);for(let v=14.2;v<20;v+=.84)if(r()<.8)B.push([T.at(-7.6,v),T.A+Math.PI/2+(r()-.5)*.2]);
  return this}};
})();

window.KRAVINGS=ctx=>{const P=window.KRAVINGS_PLAN,{THREE,LC,C,flat,triPoly,tex,canvas,world}=ctx,U=LC.hk,{B,MT,label,words,frame,RC,FN,zone,pl}=U,{T,L,H,D}=P,PI=Math.PI,H2=PI/2;
const root=new THREE.Group();root.name='Kravings';world.add(root);const F0=frame(0,0,0),b=new B(),Q=frame(T.O[0],T.O[1],T.A),V=(F,u,v,z)=>[...F.at(u,v),z],S=o=>new THREE.MeshStandardMaterial({roughness:.8,...o});
let seed=23;const hs=()=>(seed=seed*16807%2147483647)/2147483647;const add=(k,m,s=1)=>{m.name='kr '+k;MT[k]=[m,s]};
const pic=(w,h,f)=>{const[c,g]=canvas(w,h);f(g,w,h);const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
/* red sheet with fine upright ribs, light grey sheet with wide ribs, black granite, shell chairs, white brick */
const rib=(base,hi,lo,n)=>pic(256,64,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const x=i*w/n;g.fillStyle=lo;g.fillRect(x,0,w/n*.16,h);g.fillStyle=hi;g.fillRect(x+w/n*.16,0,w/n*.14,h)}});
add('kred',S({map:rib('#bf3d22','#d65a38','#86230f',10),roughness:.45}),1.6);add('kgry',S({map:rib('#c9cccd','#e3e5e5','#8f9496',6),roughness:.5}),1.5);add('kgran',S({color:0x26272a,roughness:.3}));add('kora',S({color:0xe8701c,roughness:.4}));add('kwb',S({map:pic(256,256,g=>{g.fillStyle='#c9c6bf';g.fillRect(0,0,256,256);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){g.fillStyle=['#efede8','#e8e6e0','#f4f2ee'][(i*3+j*5+9)%3];g.fillRect((i+(j&1)*.5)*64+2,j*32+2,60,28)}})}),1);
add('kcrm',S({map:pic(512,512,g=>{g.fillStyle='#c9bba6';g.fillRect(0,0,512,512);for(let i=0;i<1400;i++){g.globalAlpha=.24*hs();g.strokeStyle=hs()<.6?'#8d7f6e':'#fff8ea';g.lineWidth=1+hs()*2;const x=hs()*512,y=hs()*512;g.beginPath();g.moveTo(x,y);g.lineTo(x+(hs()-.5)*6,y+14+hs()*40);g.stroke()}g.globalAlpha=1})}),2);add('kgrn',S({color:0x7fae4c}));add('kblu',S({color:0x5f7686,roughness:.5,metalness:.2}));add('kfl',S({color:0xd9d6cd,roughness:.18}),3);add('kbar',S({color:0x54677a,roughness:.5,metalness:.3}));add('kteal',S({color:0x2f8f92}));add('ktent',S({color:0x3f74b5,side:2}));add('kwht',S({color:0xeceae4}));add('kin',S({color:0xefe9dc}));
const PZ=.45,Z=4.5,TP=7.1,RG=7.5,PT=7.65/* straight parapet hides the low roof (user's clip 32, 28 December 2026) */,W=Q.sub(0,D,-H2),Nn=Q.sub(H,D,PI);
/* ---------- glazed bay: dark frame, panes of about 1 m ---------- */
const glass=(E,a,c,v,o={})=>{const z0=o.z0??PZ,n=Math.max(1,Math.round((c-a)/(o.p||1.02)));b.b(E,'hgl',a,c,v,v+.03,z0,Z);b.sb(E,a,c,v-.08,v+.1,z0,Z);for(let k=0;k<=n;k++){const x=a+k*(c-a)/n;b.b(E,'hblk',x-.03,x+.03,v-.04,v+.07,z0,Z)}for(const y of[z0,2.75,Z-.08])b.b(E,'hblk',a,c,v-.04,v+.07,y,y+.08)};
const door=(E,x,w,v,o={})=>{/* two glass leaves swung inwards, clear glass over */b.b(E,'hgl',x-w,x+w,v,v+.03,2.75,Z);for(const s of[-1,1]){b.b(E,'hblk',x+s*w-.05,x+s*w+.05,v-.06,v+.1,PZ,Z);const G=E.sub(x+s*w,v+.08,s<0?H2-.12:H2+.12);b.b(G,'hgl',.05,w-.06,-.01,.01,PZ+.1,2.62);for(const[p,q]of[[0,.07],[w-.1,w-.03]])b.b(G,'hblk',p,q,-.025,.025,PZ,2.7);for(const z of[PZ,1.4,2.63])b.b(G,'hblk',0,w-.03,-.025,.025,z,z+.08);b.sb(G,0,w-.03,-.03,.03,PZ,2.7);b.b(E,'hblk',x+s*.02-.012,x+s*.02+.012,v-.01,v+.04,2.75,Z)}b.b(E,'hblk',x-w,x+w,v-.04,v+.07,2.7,2.78);b.b(E,'hblk',x-w,x+w,v-.04,v+.07,Z-.08,Z);b.sb(E,x-w,x+w,v-.06,v+.08,2.7,Z)};
const redW=(E,a,c,v=-.1)=>{b.w(E,'kred',a,c,PZ-.45,Z,v);b.w(E.sub(c+a,.22,PI),'kin',a,c,PZ,Z,0);for(const[x,s]of[[a,1],[c,-1]])b.q('kred',...(s>0?[V(E,x,.22,0),V(E,x,v,0),V(E,x,v,Z),V(E,x,.22,Z)]:[V(E,x,v,0),V(E,x,.22,0),V(E,x,.22,Z),V(E,x,v,Z)]));b.sb(E,a,c,v,.22,0,Z)};
const plinth=(E,a,c,v=-.02)=>{b.w(E,'kgran',a,c,0,PZ,v)};

/* ================================================== west front, towards Hostel M ================================================== */
{const E=W;redW(E,-.1,1.2);glass(E,1.2,3.3,.1);redW(E,3.3,5.7);glass(E,5.7,8.5,.1);redW(E,8.5,8.8);
 /* recess: red panels turned inwards carry the posters */
 const v1=1.7,A=[8.8,-.1],A1=[10.3,v1],C0=[15.3,v1],C1=[16.8,-.1],wing=(p,q,col,seedy)=>{b.q('kred',[...E.at(...p),0],[...E.at(...q),0],[...E.at(...q),Z],[...E.at(...p),Z]);b.q('kin',[...E.at(...q),PZ],[...E.at(...p),PZ],[...E.at(...p),Z],[...E.at(...q),Z]);const l=Math.hypot(q[0]-p[0],q[1]-p[1]),G=E.sub(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0]));b.so(G,RC(0,l,0,.2),0,Z);
  col.forEach((c,k)=>{const u=.45+k*.95;label(root,G,u+.35,-.03,1.75+.1*k,.75,1.35,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='#ffffffd0';g.fillRect(w*.12,h*.08,w*.76,h*.1);g.fillStyle='#fff';g.beginPath();g.arc(w/2,h*.48,w*.3,0,7);g.fill();g.fillStyle=seedy?'#d9862a':'#8a4a22';g.beginPath();g.arc(w/2,h*.48,w*.22,0,7);g.fill();g.fillStyle='#f3d98b';for(let i=0;i<9;i++){g.beginPath();g.arc(w/2+Math.cos(i*2.4)*w*.13,h*.48+Math.sin(i*2.4)*w*.13,w*.03,0,7);g.fill()}g.fillStyle='#ffffffb0';for(let i=0;i<3;i++)g.fillRect(w*.2,h*(.8+i*.05),w*(.6-.1*i),h*.022)})})};
 wing(A,A1,['#1f8b8e','#23777a'],0);wing(C0,C1,['#e0762a','#5f9a3c'],1);
 glass(E,10.3,11.75,v1);door(E,12.8,1.05,v1);glass(E,13.85,15.3,v1);
 glass(E,16.8,18.4,.1);redW(E,18.4,19.4);glass(E,19.4,20.1,.1,{p:.7});redW(E,20.1,D+.1);
 /* soffit of the recess */b.f(E,'kgry',[[8.8,0],[16.8,0],[15.3,1.8],[10.3,1.8]],Z-.02,false);
 plinth(E,-.1,D+.1,-.13);
 /* granite landing, three steps the width of the door bay, ramp along the wall on the left, bar railings */
 b.b(E,'kgran',7.2,17.6,-2.5,.1,0,PZ);b.f(E,'kgran',[[8.8,.05],[16.8,.05],[15.3,1.72],[10.3,1.72]],PZ+.006);b.sb(E,7.2,17.6,-2.5,1.75,0,PZ,{});for(let k=0;k<2;k++){const z=PZ-(k+1)*.15,v=-2.5-(k+1)*.34;b.b(E,'kgran',9.6,16.2,v,v+.35,0,z);b.b(E,'kwht',9.6,16.2,v,v+.03,z,z+.006);b.sb(E,9.6,16.2,v,v+.35,0,z,{})}b.b(E,'kwht',9.6,16.2,-2.5,-2.47,PZ,PZ+.006);
 const rz=u=>PZ*Math.max(0,Math.min(1,(u-1)/6.2));b.q('kgran',V(E,1,-2.1,0),V(E,7.2,-2.1,PZ),V(E,7.2,-.5,PZ),V(E,1,-.5,0));b.q('kgran',V(E,1,-2.1,0),V(E,7.2,-2.1,0),V(E,7.2,-2.1,PZ),V(E,1,-2.1,.001));b.so(E,RC(1,7.2,-2.1,-.13),0,PZ,{yf:(u)=>rz(u),t:.5});b.q('kgran',V(E,1,-.5,0),V(E,7.2,-.5,PZ),V(E,7.2,-.12,PZ),V(E,1,-.12,0));
 const bars=(a,c,v,f=()=>PZ)=>{const n=Math.max(1,Math.round((c-a)/1.5));for(let i=0;i<=n;i++){const u=a+(c-a)*i/n;b.b(E,'kbar',u-.025,u+.025,v-.025,v+.025,f(u),f(u)+1)}for(const h of[.25,.5,.75,.98]){b.q('kbar',V(E,a,v-.02,f(a)+h),V(E,c,v-.02,f(c)+h),V(E,c,v-.02,f(c)+h+.045),V(E,a,v-.02,f(a)+h+.045));b.q('kbar',V(E,c,v+.02,f(c)+h),V(E,a,v+.02,f(a)+h),V(E,a,v+.02,f(a)+h+.045),V(E,c,v+.02,f(c)+h+.045));b.q('kbar',V(E,a,v-.02,f(a)+h+.045),V(E,c,v-.02,f(c)+h+.045),V(E,c,v+.02,f(c)+h+.045),V(E,a,v+.02,f(a)+h+.045))}b.sb(E,a,c,v-.04,v+.04,0,PZ+1)};
 bars(1,7.2,-2.12,rz);bars(7.2,9.5,-2.46);bars(16.3,17.6,-2.46);{const G=E.sub(17.56,-2.46,H2);const o=E;void o;for(let i=0;i<3;i++)b.b(G,'kbar',i*1.15-.025,i*1.15+.025,-.025,.025,PZ,PZ+1);for(const h of[.25,.5,.75,.98])b.b(G,'kbar',0,2.4,-.02,.02,PZ+h,PZ+h+.045);b.sb(G,0,2.4,-.05,.05,0,PZ+1)}
 /* signboard over the door */
 b.b(E,'kwht',8.6,17,-.34,-.12,5.05,6.75);label(root,E,12.8,-.355,5.9,8.2,1.55,(g,w,h)=>{g.fillStyle='#fbfaf6';g.fillRect(0,0,w,h);const t='Kravings',c=['#d2322b','#2a86c4','#e98a1c','#3f9f49','#d2322b','#7a4aa0','#2a86c4','#e98a1c'];g.font=`800 ${h*.68}px 'Archivo Rounded','Trebuchet MS',Archivo,sans-serif`;g.textBaseline='middle';let W0=0;for(const k of t)W0+=g.measureText(k).width+3;let x=w*.47-W0/2;const x0=x;for(let i=0;i<t.length;i++){g.fillStyle=c[i];g.fillText(t[i],x,h*.55);x+=g.measureText(t[i]).width+3}
  /* chef hat on the K */g.fillStyle='#fff';g.strokeStyle='#33363a';g.lineWidth=3;g.beginPath();g.arc(x0+10,h*.17,11,0,7);g.arc(x0+26,h*.12,13,0,7);g.arc(x0+42,h*.17,11,0,7);g.fill();g.stroke();g.fillRect(x0+8,h*.17,36,h*.1);g.strokeRect(x0+10,h*.22,32,h*.06);
  g.fillStyle='#ef7d22';g.beginPath();g.roundRect(w*.74,h*.78,w*.14,h*.16,h*.08);g.fill();g.fillStyle='#fff';g.font=`700 ${h*.1}px Archivo,sans-serif`;g.textAlign='center';g.fillText('FOOD HALL',w*.81,h*.865)},{glow:.3})}

/* ================================================== north side: door near the west corner ================================================== */
{const E=Nn;/* u runs from the east end of the hall to the west corner */const X=H;redW(E,X-1.2,X+.1);glass(E,X-3.4,X-1.2,.1);
 const dx=X-5.2;door(E,dx,1,.1);for(const s of[-1,1])b.sb(E,dx+s*1-.05,dx+s*1+.05,0,.2,PZ,Z);redW(E,X-8.4,X-6.2);b.b(E,'hblk',X-3.5,X-3.4,.02,.18,PZ,Z);
 b.b(E,'hgl',dx+1,X-3.4,.1,.13,PZ,Z);b.sb(E,dx+1,X-3.4,0,.2,PZ,Z);
 let u=X-8.4;const pat=[3.1,2.3];let k=0;while(u>.5){const w=Math.min(pat[k%2],u);k%2?redW(E,u-w,u):glass(E,u-w,u,.1);u-=w;k++}if(u>0)redW(E,0,u);
 plinth(E,0,X+.1,-.12);b.b(E,'kgran',dx-1.7,dx+1.7,-1.35,.1,0,PZ);b.sb(E,dx-1.7,dx+1.7,-1.35,.1,0,PZ,{});for(let i=0;i<2;i++){b.b(E,'kgran',dx-1.7,dx+1.7,-1.35-(i+1)*.32,-1.35-i*.32,0,PZ-(i+1)*.15);b.sb(E,dx-1.7,dx+1.7,-1.35-(i+1)*.32,-1.35-i*.32,0,PZ-(i+1)*.15,{})}
 b.b(E,'kwht',dx-1.4,dx+1.4,-.3,-.12,4.9,5.7);label(root,E,dx,-.315,5.3,2.7,.7,(g,w,h)=>{g.fillStyle='#fbfaf6';g.fillRect(0,0,w,h);g.font=`800 ${h*.66}px 'Trebuchet MS',Archivo,sans-serif`;g.textBaseline='middle';const c=['#d2322b','#2a86c4','#e98a1c','#3f9f49'];let x=w*.12;for(const[i,k]of[...'Kravings'].entries()){g.fillStyle=c[i%4];g.fillText(k,x,h*.55);x+=g.measureText(k).width+3}},{glow:.25});
 }

/* ================================================== south side: glass towards the lake; east end ================================================== */
{const E=Q;redW(E,-.1,1.2);let u=1.2,k=0;while(u<H-.6){const w=Math.min(k%2?2.1:4.1,H-u);k%2?redW(E,u,u+w):glass(E,u,u+w,.1);u+=w;k++}if(u<H)redW(E,u,H);plinth(E,-.1,H,-.12);
 const X=Q.sub(H,0,H2);b.w(X.sub(D,0,PI),'kgrn',0,D,PZ,RG-.4,.02);b.sb(Q,H-.1,H+.1,0,D,0,TP)}
/* ribbed band above, gable roof */
for(const[E,n]of[[Q,H],[Nn,H]]){b.w(E,'kgry',-.35,n+.35,Z-.08,PT,-.32);b.w(E.sub(n,.02,PI),'kgry',-.2,n+.2,TP-.1,PT,0);b.q('kgry',V(E,-.35,-.32,Z-.08),V(E,-.35,.2,Z-.08),V(E,n+.35,.2,Z-.08),V(E,n+.35,-.32,Z-.08));b.b(E,'hfr',-.38,n+.38,-.42,.05,PT-.02,PT+.1);b.w(E.sub(n,.1,PI),'kin',0,n,Z,TP,0)}
{const E=W;b.w(E,'kgry',-.35,D+.35,Z-.08,PT,-.32);b.w(E.sub(D,.02,PI),'kgry',-.2,D+.2,TP-.1,PT,0);b.b(E,'hfr',-.38,D+.38,-.42,.05,PT-.02,PT+.1);b.q('kgry',V(E,-.35,-.32,Z-.08),V(E,-.35,.2,Z-.08),V(E,D+.35,.2,Z-.08),V(E,D+.35,-.32,Z-.08));b.q('kgry',V(E,-.35,-.32,TP),V(E,D+.35,-.32,TP),V(E,D/2,-.32,RG),V(E,D/2,-.32,RG));b.w(E.sub(D,.1,PI),'kwht',0,D,Z,TP,0);b.q('kwht',V(E,D,.1,TP),V(E,0,.1,TP),V(E,D/2,.1,RG),V(E,D/2,.1,RG));
 for(const s of[0,1]){const f=s?u=>D+.38-u:u=>-.38+u;for(let i=0;i<1;i++){const a=V(E,f(0),-.4,TP),c=V(E,D/2,-.4,RG+.03),d=[0,0,.14];b.q('hfr',...(s?[c,a,a.map((v,j)=>v+d[j]),c.map((v,j)=>v+d[j])]:[a,c,c.map((v,j)=>v+d[j]),a.map((v,j)=>v+d[j])]))}}
 const G=Q.sub(H+.2,0,H2);b.q('kgry',V(G,0,0,TP),V(G,D,0,TP),V(G,D/2,0,RG),V(G,D/2,0,RG))}
const rz=v=>TP+(RG-TP)*(1-Math.abs(v-D/2)/(D/2));for(const s of[0,1]){const v0=s?D/2:-.4,v1=s?D+.4:D/2,p=(u,v)=>V(Q,u,v,Math.max(TP-.05,rz(v)));b.q('hribw',p(-.4,v0),p(H+.3,v0),p(H+.3,v1),p(-.4,v1),[0,0,14,8]);b.q('hribw',p(0,v1).map((q,i)=>i===2?q-.06:q),p(H,v1).map((q,i)=>i===2?q-.06:q),p(H,v0).map((q,i)=>i===2?q-.06:q),p(0,v0).map((q,i)=>i===2?q-.06:q),[0,0,14,8])}
b.so(Q,RC(-.35,H+.2,-.35,D+.35),TP-.2,RG,{yf:(u,v)=>rz(v),t:.3});for(const[a,c,p,q]of[[-.1,H,-.32,.2],[-.1,H,D-.2,D+.32],[-.32,.2,0,D]])b.sb(Q,a,c,p,q,Z,TP);
/* blue-grey trusses, sheet roof, tube lights, coloured paper balls and fans */
const bar=(F,p,q,w,m)=>{const a=F.at(p[0],p[1]),c=F.at(q[0],q[1]),dx=c[0]-a[0],dy=c[1]-a[1],dz=q[2]-p[2],l=Math.hypot(dx,dy,dz),u=[dx/l,dy/l,dz/l],n1=Math.abs(u[2])>.95?[1,0,0]:[-u[1],u[0],0],k=Math.hypot(...n1),s=n1.map(v=>v/k*w),t=[u[1]*s[2]-u[2]*s[1],u[2]*s[0]-u[0]*s[2],u[0]*s[1]-u[1]*s[0]],P=(o,i,j)=>[o[0]+s[0]*i+t[0]*j,o[1]+s[1]*i+t[1]*j,o[2]+s[2]*i+t[2]*j],A=[...a,p[2]],E=[...c,q[2]],R=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){const[g,h]=[R[i],R[(i+1)%4]];b.q(m,P(A,...h),P(A,...g),P(E,...g),P(E,...h))}};
const zb=5.55;for(let u=5.1;u<H-2;u+=5.05){bar(Q,[u,.2,zb],[u,D-.2,zb],.07,'kblu');bar(Q,[u,.2,TP-.25],[u,D/2,RG-.25],.07,'kblu');bar(Q,[u,D/2,RG-.25],[u,D-.2,TP-.25],.07,'kblu');const n=10;for(let i=0;i<=n;i++){const v=.3+(D-.6)*i/n;bar(Q,[u,v,zb],[u,v,rz(v)-.25],.03,'kblu');if(i<n){const w=.3+(D-.6)*(i+1)/n;bar(Q,i<n/2?[u,v,rz(v)-.25]:[u,v,zb],i<n/2?[u,w,zb]:[u,w,rz(w)-.25],.03,'kblu')}}
 for(const v of[4,10.4,15.4])b.b(Q,'hlamp',u-.9,u+1.4,v-.03,v+.03,zb-.16,zb-.1);for(const v of[.12,D-.38])b.b(Q,'kblu',u-.1,u+.1,v,v+.26,PZ,zb)}
const COL=['hchr','kora','hyel','kgrn','hblue','kteal'];for(let i=0;i<26;i++){const u=2.6+(i*7.31%(H-6)),v=1.8+(i*4.77%13),z=4.55+(i%4)*.22,m=COL[i%6];b.b(Q,'hblk',u-.004,u+.004,v-.004,v+.004,z+.2,zb);if(i%3){b.cyl(Q,m,u,v,.05,.24,z-.24,z,10,false);b.cyl(Q,m,u,v,.24,.05,z,z+.24,10)}else for(let k=0;k<2;k++){const G=Q.sub(u,v,k*H2+i);b.b(G,m,-.32,.32,-.012,.012,z-.3,z+.3)}}

/* ================================================== inside ================================================== */
b.f(Q,'kfl',RC(.1,H-.1,.1,D-.1),PZ);b.sb(Q,0,H,0,D,0,PZ,{});
{/* counters on the north side: white brick with a dark top, sign over each one, kitchen wall behind */
 const cs=[['PIZZA','#c62f27'],['COFFEE','#6b3f22'],['BURGERS','#e07a1d'],['NORTH INDIAN','#8c1f2d'],['SOUTH INDIAN','#2f7d3d'],['SANDWICHES','#d0a21c'],['ICE CREAM','#cf5a8b']],u0=9.4,w=(H-1-u0)/cs.length,vb=16.4;
 for(const[p,q]of[[u0,H-.1]]){b.w(Q,'kin',p,q,PZ,zb+.6,D-.62);b.sb(Q,p,q,D-.62,D-.2,PZ,Z)}b.w(Q.sub(u0,D-.6,-H2),'kin',0,D-.6-vb,PZ,3.9,0);b.w(Q.sub(u0,vb,H2),'kin',0,D-.6-vb,PZ,3.9,0);b.sb(Q,u0-.1,u0+.1,vb+.8,D-.6,PZ,3.9);
 cs.forEach(([t,c],i)=>{const a=u0+i*w,e=a+w;b.b(Q,'kwb',a+.12,e-.12,vb,vb+.7,PZ,PZ+1.02);b.b(Q,'hstonek',a+.08,e-.08,vb-.06,vb+.78,PZ+1.02,PZ+1.08);b.sb(Q,a,e,vb-.06,vb+.78,PZ,PZ+1.08);
  b.b(Q,'kin',e-.06,e+.06,vb+.05,D-.6,PZ,3.9);b.b(Q,'hblk',a+.06,e-.06,vb-.04,vb+.08,3.05,3.95);label(root,Q,(a+e)/2,vb-.055,3.5,w-.3,.8,words(c,'#fff',[t,.54,.5]),{glow:.55});
  /* menu boards, lamps, oven or fridge at the back, glass case and till on the counter */
  for(let k=0;k<3;k++)label(root,Q,a+w*(.22+.28*k),D-.65,2.95,w*.25,.8,(g,W1,h)=>{g.fillStyle='#1d1f22';g.fillRect(0,0,W1,h);g.fillStyle=c;g.fillRect(0,0,W1,h*.17);g.fillStyle='#e9e4d6';for(let j=0;j<7;j++){g.fillRect(W1*.08,h*(.26+j*.1),W1*(.35+.2*((j*7+k*3)%5)/5),h*.035);g.fillRect(W1*.8,h*(.26+j*.1),W1*.12,h*.035)}},{glow:.35});
  b.b(Q,'hsteel',a+.4,a+1.5,D-1.5,D-.7,PZ,PZ+(i%2?.95:1.9));b.b(Q,'hsteel',a+1.8,e-.5,D-1.35,D-.7,PZ,PZ+.92);b.b(Q,i%2?'hblk':'kwht',e-1.6,e-.9,D-1.25,D-.75,PZ+.92,PZ+1.5);b.b(Q,'hgb',a+.4,a+2,vb+.1,vb+.68,PZ+1.08,PZ+1.55);b.prop('X14',Q,e-.92,vb+.42,PZ+1.08,PI,{in:1});b.b(Q,'hlamp',a+.6,e-.6,D-2.4,D-2.34,3.5,3.56);b.f(Q,'kgry',RC(a,e,vb+.08,D-.6),3.95,false);b.f(Q,'kin',RC(a,e,vb-.04,D-.6),3.96)});b.sb(Q,u0,H,vb-.05,D-.6,3.05,3.97);b.sb(Q,H-1.05,H-.1,vb,vb+.8,PZ,PZ+1.1);b.b(Q,'kwb',H-1.12,H-.1,vb,vb+.7,PZ,PZ+1.08)}
/* seats: long white tables, white and orange chairs, an aisle in front of the counters */
{const M=[['kora','hchw'],['hchw','kora'],['hchw','hchw'],['kora','kora']];let i=0;for(const v of[2.3,6.1,9.9])for(let u=u1();u<H-2;u+=4.55,i++){if(v>8&&v<12&&u<4)continue;FN.table(b,Q,u,v,PZ,3.1,M[i%4],'kwht')}function u1(){return 5.6}for(const v of[2.3,17.6])FN.table(b,Q,v>10?5.4:2,v,PZ,v>10?3.1:1.3,M[1],'kwht')}
/* west end wall inside: drawings of food in frames; wall fans and air conditioners */
{const G=W.sub(D,.24,PI);for(const[u,k]of[[.9,0],[3.4,1],[16.2,2],[4.1,3]])for(let j=0;j<2;j++)label(root,G,u+.2+j*.1,-.02,3.35-j*1.1,.8,.8,(g,w,h)=>{g.fillStyle='#fdfcf8';g.fillRect(0,0,w,h);g.strokeStyle='#2c2e31';g.lineWidth=w*.03;g.strokeRect(w*.04,h*.04,w*.92,h*.92);g.lineWidth=w*.02;const t=(k*2+j)%4;g.beginPath();if(t===0){g.arc(w/2,h/2,w*.28,0,7);for(let a=0;a<6;a++){g.moveTo(w/2,h/2);g.lineTo(w/2+Math.cos(a*1.047)*w*.28,h/2+Math.sin(a*1.047)*w*.28)}}else if(t===1){g.ellipse(w/2,h*.45,w*.27,h*.17,0,Math.PI,0);g.rect(w*.22,h*.47,w*.56,h*.08);g.rect(w*.24,h*.57,w*.52,h*.1)}else if(t===2){g.rect(w*.3,h*.35,w*.32,h*.35);g.arc(w*.66,h*.5,w*.09,-1.5,1.5);for(let a=0;a<3;a++){g.moveTo(w*(.38+a*.08),h*.3);g.quadraticCurveTo(w*(.42+a*.08),h*.24,w*(.38+a*.08),h*.18)}}else{g.moveTo(w*.34,h*.42);g.lineTo(w*.5,h*.8);g.lineTo(w*.66,h*.42);g.closePath();g.moveTo(w*.68,h*.38);g.arc(w/2,h*.36,w*.18,0,7,true)}g.stroke()});
 for(const u of[6,14,22,30,38])for(const v of[.12]){const E=Q.sub(u,v,0);b.prop('X03',E,0,.18,3.97,PI,{in:1,s:1.1})}
 const X=Q.sub(H-.1,0,H2);for(const u of[4,9,14])b.prop('X03',X,u,.16,4.32,PI,{in:1,s:1.1});b.b(Q,'hoak',H-.9,H-.15,1.2,3.4,PZ,PZ+1);b.sb(Q,H-.9,H-.15,1.2,3.4,PZ,PZ+1)}

/* ================================================== service end: machines, six white tanks ================================================== */
{const z=5.4,l=L-H,G=Q.sub(H+.2,0,0);b.w(G,'kcrm',0,l-.2,0,z+.7);b.w(Q.sub(L,0,H2),'kcrm',0,D,0,z+.7);b.w(Q.sub(L,D,PI),'kgry',0,l-.2,0,z+.7);b.f(Q,'hroof',RC(H,L,0,D),z);b.w(Q.sub(L-.15,0,H2).sub(D,0,PI),'kgry',0,D,z,z+.7);b.w(Q.sub(L,.15,PI),'kgry',0,l,z,z+.7);b.w(Q.sub(H,D-.15,0),'kgry',0,l,z,z+.7);for(const[p,q,r,s]of[[H,L,0,.15],[H,L,D-.15,D],[L-.15,L,0,D]])b.b(Q,'hfr',p,q,r,s,z+.68,z+.74);b.sb(Q,H,L,0,D,0,z);
 b.pic(Q.sub(L,0,H2),'brown',1,11.4,12.4,.05,2.2,-.03);b.pic(Q.sub(L,0,H2),'louvre',0,15,18,1.6,3,-.03);for(let k=0;k<6;k++)b.tank(Q,H+2.6+(k%3)*2.3,2.1+(k>2?2.2:0),z);
 for(let i=0;i<2;i++)for(let j=0;j<3;j++){const u=H+1.6+i*4,v=7.4+j*4.2;b.b(Q,'hfr',u,u+3.2,v,v+2.6,z+.25,z+2);for(const s of[.9,2.3])b.cyl(Q,'hdark',u+s,v+1.3,.52,.52,z+2,z+2.1,12);b.b(Q,'hsteel',u-.1,u+3.3,v-.1,v,z,z+.25);b.b(Q,'hsheet',u+3.2,u+4,v+.8,v+1.5,z+.6,z+1.2)}
 for(let k=0;k<3;k++)b.bs(Q,['hgrn','hblue','hgrn'][k],L+.4,L+1.3,13+k*1.3,14+k*1.3,0,1.15)}

/* ================================================== forecourt: pale pavers, hedge, benches, blue awning with a stall, yard wall ================================================== */
{const paver=(c,j)=>pic(512,512,g=>{g.fillStyle=j;g.fillRect(0,0,512,512);for(let r=0;r<16;r++)for(let i=-1;i<8;i++){const k=(hs()-.5)*15,x=(i+(r&1)*.5)*64;g.fillStyle=`rgb(${c.map(v=>v+k|0)})`;g.fillRect(x+1.5,r*32+1.5,61,29);if(i<0&&r&1)g.fillRect(x+513.5,r*32+1.5,61,29)}}),m=(nm,c,j)=>Object.assign(S({map:paver(c,j)}),{name:nm});
 flat(triPoly(P.FORE),m('kr forecourt',[196,186,166],'#968c78'),-80.36,1.8);flat([...triPoly(P.YARD),...triPoly(P.NORTH)],m('kr yard',[190,178,154],'#8f8570'),-80.37,2.4);
  for(const[u,v,k]of[[-9,20.8,1]]){const G=Q.sub(u,v,0);b.b(G,'hslab',-.75,.75,-.75,.75,0,.35);b.b(G,'hsoil',-.62,.62,-.62,.62,.35,.37);b.sb(G,-.75,.75,-.75,.75,0,.4);void k}


 for(const v of[1.5,17.5]){const p=T.at(-10.45,v);b.cyl(F0,'hblk',p[0],p[1],.07,.05,0,5,8);b.b(frame(p[0],p[1],T.A),'hblk',-.9,.9,-.04,.04,4.9,4.96);for(const s of[-.8,.8])b.b(frame(p[0],p[1],T.A),'hlamp',s-.22,s+.22,-.1,.1,4.82,4.9);b.sb(F0,p[0]-.09,p[0]+.09,p[1]-.09,p[1]+.09,0,5);LC.grLamps.push([p[0],p[1],T.A])}}
b.done().put(root,window.HOSTELS_PLAN.mk([0,0],0),{n:'Kravings'});
zone(T,.2,H-.2,.2,D-.2,PZ-.1,TP,'Kravings: food hall','Ground floor');pl('Kravings: entrance, facing Hostel M',Q,[-12,8],[0,8]);pl('Kravings: food hall',Q,[2.6,9.9],[20,12.5],PZ,{in:1});pl('Kravings: counters',Q,[14,13.9],[22,18],PZ,{in:1});
};
