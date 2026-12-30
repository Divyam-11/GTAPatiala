/* Memorial, new path, small plaza and cycle track on the lawn behind the Learning Centre (north-west of the deck, east of hostels N and I).
   Metres. World: x east, y north, z up. Local frame E: origin at the north end of the foot of the east steps, u east along the path, v north.
   Source: the user's own clips 18 and 19 and two photos of 28 December 2026 (reference only). Places and sizes were solved from three views at once
     (data/vlog/fit4.py: two clips, one photo, corner of hostel I, bollards); the seven slabs fit within about 4 picture points of 1920.
   Seen: raised platform with six white marble steps towards the path (east) and six more on the south side, grass bank between them; seven equal slabs of red
     sandstone, five along u and two across; paving of pink aggregate with pale strips; yellow grass and hedges along the rim; path of dark pink aggregate
     with pale joints, brick borders and a grooved pale tile strip; branch to three granite bollards; pink cycle track between hedges, buff walk with yellow
     tiles; small plaza with yellow beds, frangipani and long marble benches.
   Estimated: north and west rim of the platform (hidden by plants), planting pocket in the middle, east side of the plaza, exact ends of the track, plants. */
(()=>{
const G=window.GROUNDS_PLAN,O=[236.25,102.87],A=4.6*Math.PI/180,c=Math.cos(A),s=Math.sin(A),at=(u,v)=>[O[0]+u*c-v*s,O[1]+u*s+v*c],inv=(x,y)=>{x-=O[0];y-=O[1];return[x*c+y*s,-x*s+y*c]};
const H=.93,N=6,TR=.5,RUN=TR*(N-1),U=-RUN;
/* rim of the platform, anticlockwise */const RIM=[[U,-9.7],[U,2.4],[-20.6,2.4],[-20.6,-16],[-10.9,-16]];
const SLAB=[[229.82,91.63,0],[226.37,95.57,0],[229.27,99.23,0],[219.13,97.51,0],[220.64,88.24,0],[222.2,93.12,1],[224.08,100.05,1]];
/* treads: k from 0 (lowest) */const EAST=k=>[[U+.0,-7.2-k*.5],[-k*TR,-7.2-k*.5],[-k*TR,.05],[U,.05]],SOUTH=k=>{const v=-18.5+k*TR;return[[-20.5,v],[-12.6+k*.32,v],[-12.6+k*.32,-16],[-20.5,-16]]};
/* road R31 from hostel I to the health centre; offsets to the south are negative */
const LINE=G.smooth([[189.9,116.9],[215.9,120.3],[239.1,124.6],[244.5,126],[253.8,129.2],[271.9,134.9],[278.4,137],[290.3,141.6]]),f=G.along(LINE);
const dx=x=>{let a=0,b=f.len;for(let i=0;i<40;i++){const m=(a+b)/2;f(m)[0]<x?a=m:b=m}return a};
const off=(x,y)=>{let B=1e9,o=0;for(let d=0;d<=f.len;d+=.5){const p=f(d),q=Math.hypot(p[0]-x,p[1]-y);if(q<B){B=q;o=-Math.sin(p[2])*(x-p[0])+Math.cos(p[2])*(y-p[1])}}return o};
/* v at which the line u = const reaches the walk */const vWalk=u=>{let v=0;while(v<40&&off(...at(u,v))<-9)v+=.1;return v};
const T={k0:-2.66,h0:-3.55,t0:-3.6,t1:-6.1,h1:-6.95,w0:-7,w1:-9.1},X0=204.6,X1=287,OPEN=[[238.8,243.8],[272.8,279.2]];
const band=(a,b,o0,o1)=>{const l=[],r=[];for(let d=a;d<=b+.01;d+=2){l.push(f(Math.min(d,b),o0).slice(0,2));r.unshift(f(Math.min(d,b),o1).slice(0,2))}return[...l,...r]};
const PZ=[33,47.5],vb=vWalk(7.45),plaza=[[PZ[0],-3.1],[PZ[1],-3.1],[PZ[1],vWalk(PZ[1])+.3],[40,vWalk(40)+.3],[PZ[0],vWalk(PZ[0])+.3]];
/* distance of a point from the platform, in the local frame (0 inside) */
const inP=(u,v)=>RIM.every((a,i)=>{const b=RIM[(i+1)%5];return(b[0]-a[0])*(v-a[1])-(b[1]-a[1])*(u-a[0])>=0}),dist=(u,v)=>inP(u,v)?0:Math.min(...RIM.map((a,i)=>{const b=RIM[(i+1)%5],X=b[0]-a[0],Y=b[1]-a[1],t=Math.max(0,Math.min(1,((u-a[0])*X+(v-a[1])*Y)/(X*X+Y*Y)));return Math.hypot(u-a[0]-X*t,v-a[1]-Y*t)}));
const W=3.6,apart=(u,v,a,b,c,d)=>Math.min(1,Math.hypot(Math.max(a-u,0,u-b),Math.max(c-v,0,v-d))/1.1),bank=(u,v)=>{const F=Math.min(apart(u,v,0,6,-7.2,.05),apart(u,v,-20.5,-12.6,-24,-18.5)),t=F*Math.max(0,1-dist(u,v)/W);return(H-.03)*t*t*(3-2*t)*.55+(H-.03)*t*.45};
/* young trees in the hedge by the road, screen of trees between the platform and the hostel fence */
const HEDGET=[];[[-26.6,-14.5,.5,0],[-28,-10.8,.62,0],[-26.8,-7,.52,0],[-28.2,-3.2,.6,0],[-27,.6,.5,0],[-28,4.2,.58,0]].forEach(([u,v,k,t])=>HEDGET.push([...at(u,v),k,t]));
/* paved run-out from each end of the cycle track to the road, d = 1 east, -1 west */
const runout=(s,d,L=d>0?5.6:3.6)=>[[s-d*.05,-2.45],...Array.from({length:9},(_,i)=>{const t=i/8;return[s+d*L*(1-t)*(1-t*.55),-2.45-6.65*t]}),[s-d*.05,-9.1]].map(([a,v])=>f(a,v).slice(0,2));
window.MEMORIAL_PLAN={O,A,runout,at,inv,H,N,TR,RUN,U,RIM,SLAB,EAST,SOUTH,f,dx,off,vWalk,T,X0,X1,OPEN,PZ,plaza,bank,W,band,LAMPS:[6.98,17.5,28,34.7],
 keep:[],pave:[[[1,-3.3],[1,.3],[34,.3],[34,-3.3]].map(p=>at(...p)),[[-.1,-7.4],[-.1,.2],[5,.2],[5.6,-3.2]].map(p=>at(...p)),[[5.9,0],[9,0],[9,vb],[5.9,vb]].map(p=>at(...p)),plaza.map(p=>at(...p)),band(dx(X0),dx(X1),-2.4,-9.2),runout(dx(X1),1),runout(dx(X0),-1),[[268.4,62],[264.2,63.8],[263.4,78],[263,92.8],[264.4,93.8],[268,94.2]],[[-24.4,-19.8],[3,-14],[3,6.2],[-24.4,6.2]].map(p=>at(...p))],
 clear:[band(dx(X0),dx(X1),-2.4,-10.5),[[-26,-22],[36,-22],[50,-6],[50,26],[-26,9]].map(p=>at(...p))],
 trees:[[-3,14.15,.55,1],[11.5,15.6,.62,0],[19.5,10.4,.66,0],[30.6,7.4,.42,0],[26,17,.55,0],[-12,9.5,.5,2],[-19,8.4,.55,0]].map(([u,v,k,t])=>[...at(u,v),k,t]).concat(HEDGET),shrubs:[],
 patch(C){const n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),has=(r,x,y)=>r.p.some(p=>n(p,[x,y])<1.5);
  for(const r of C.roads)if(r.k==='footway'&&(has(r,239.1,124.6)&&has(r,241.5,104.7)||has(r,271.9,134.9)&&has(r,277.2,95.3)||has(r,215.9,120.3)&&(has(r,218.8,82)||has(r,222.4,78.8))))r.redrawn=true;
  /* motorbikes beside the road, in front of the fences on its north side */let h=33;const r=()=>(h=h*16807%2147483647)/2147483647;for(const[a,b]of[[213,235],[250,266]])for(let d=dx(a);d<dx(b);d+=.95)if(r()<.78){const p=f(d,4.3+r()*.25);window.GATES_PLAN.bikes.push([p.slice(0,2),p[2]+(r()-.5)*.3])}
  return this}};
})();

window.MEMORIAL=ctx=>{const P=window.MEMORIAL_PLAN,{THREE,LC,T,flat,triPoly,tex,canvas,world,solid}=ctx,K=LC.kit,Q=LC.gk,U=LC.hk,{B,MT,frame,mkT,pl}=U,{strip,cw,fm,speck,bar}=Q,G=window.GROUNDS_PLAN,{f,dx,at,H,N,TR,RUN,EAST,SOUTH,OPEN,PZ,LAMPS}=P,R=P.T,PI=Math.PI;
const root=new THREE.Group();root.name='memorial lawn';world.add(root);const b=new B(),E=frame(P.O[0],P.O[1],P.A),F0=frame(0,0,0),W0=mkT([0,0],0);let seed=2812;const hs=()=>(seed=seed*16807%2147483647)/2147483647,S=o=>new THREE.MeshStandardMaterial({roughness:.88,...o}),Lf=c=>new THREE.MeshLambertMaterial({color:c,side:2});
const add=(k,m,s=1)=>{m.name='mem '+k;MT[k]=[m,s]},pic=(w,h,g)=>{const[c,q]=canvas(w,h);g(q,w,h);const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t},grit=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.globalAlpha=a*hs();g.fillStyle=hs()<.55?'#4a1f17':'#ffe0d0';g.fillRect(hs()*w,hs()*h,1+hs()*2.5,1+hs()*1.6)}g.globalAlpha=1};

/* ---------- materials ---------- */
/* one slab: 13 courses; broad face left (2.14 m), narrow face right (.5 m); fine grooves in the top course */
const HS=6.24,LS=2.14,TS=.5,cut=LS/(LS+TS);
const slabT=pic(1024,2048,(g,w,h)=>{const W1=w*cut,ch=h/13,col=()=>{const k=hs()*20-10,q=[[208,117,84],[198,107,76],[216,128,95],[203,114,87]][hs()*4|0];return`rgb(${q.map(v=>v+k|0)})`};g.fillStyle='#8d4a35';g.fillRect(0,0,w,h);
 for(let j=0;j<13;j++){const y=j*ch;let x=0;if(!j||j===12){g.fillStyle=col();g.fillRect(1,y+2,W1-2,ch-4)}else while(x<W1-4){let l=W1*(.24+hs()*.3);if(W1-x-l<W1*.18)l=W1-x;g.fillStyle=col();g.fillRect(x+2,y+2,l-4,ch-4);x+=l}g.fillStyle=col();g.fillRect(W1+2,y+2,w-W1-4,ch-4);
  if(!j){g.fillStyle='#93503a';for(let i=1;i<6;i++)g.fillRect(6,y+i*ch/6,W1-12,2.5)}}
 for(let i=0;i<70;i++){g.globalAlpha=.05+hs()*.07;g.fillStyle=hs()<.6?'#6d3227':'#f0b8a0';const x=hs()*w,y=hs()*h;g.beginPath();g.ellipse(x,y,20+hs()*70,6+hs()*26,0,0,7);g.fill()}g.globalAlpha=1;for(let i=0;i<900;i++){g.globalAlpha=.1*hs();g.fillStyle='#6d3227';g.fillRect(hs()*w,hs()*h,20+hs()*60,1.5)}grit(g,w,h,16000,.16)});
add('mslab',S({map:slabT}));add('mstone',S({color:0xc87052}));
add('mmar',S({map:pic(512,256,(g,w,h)=>{g.fillStyle='#a49d90';g.fillRect(0,0,w,h);for(let i=0;i<130;i++){g.globalAlpha=.05+hs()*.1;g.strokeStyle=hs()<.6?'#6f7780':'#fff';g.lineWidth=1+hs()*5;const y=hs()*h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+hs()*50-25,w*.6,y+hs()*50-25,w,y+hs()*30-15);g.stroke()}g.globalAlpha=.6;g.fillStyle='#83888c';g.fillRect(0,0,2.5,h);g.globalAlpha=1}),roughness:.55}),2);
add('mtread',S({color:0xdcd8cc,roughness:.7}));add('mpale',S({color:0xd7d0c6}));add('msoil',S({map:T.dirt,color:0x9a7a5e}),3);add('mkerb',S({color:0xc6c0b4}));
add('mblk',S({color:0x1c1d1f,roughness:.7}));add('mfoot',S({color:0x9d9a92}));add('mglow',S({color:0xfff3d8,emissive:0xffd9a0,emissiveIntensity:0}));add('mwhite',S({color:0xe9e9e6}),1);add('mgrey',S({color:0xb7b7b6}),1);add('mfence',S({color:0xa9adb1,roughness:.5,metalness:.3}));
{const d=LC.day;LC.day=(a,n)=>{d(a,n);MT.mglow[0].emissiveIntensity=5*n}}
const agg=(base,cs,n=15000)=>tex(speck(512,base,cs,n,2.3)[0]),PINK=agg('#a06a5e',['#86504a','#c89a8b','#ad776a','#e0c4b6','#6c423b']),PALE=agg('#b98d7e',['#a3776a','#d6b5a6','#c39c8c','#ead2c4']),BUFF=agg('#c79f7a',['#b0875f','#e0c09c','#d0ab86','#a07a58','#f0dcbc']);
const track=pic(512,512,(g,w,h)=>{g.fillStyle='#c9767a';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.globalAlpha=.05+hs()*.07;g.fillStyle=hs()<.5?'#b5636c':'#e2a0a4';g.beginPath();g.ellipse(hs()*w,hs()*h,30+hs()*90,14+hs()*40,hs()*3,0,7);g.fill()}grit(g,w,h,5000,.1)});
const groove=pic(256,256,(g,w,h)=>{g.fillStyle='#a79e8f';g.fillRect(0,0,w,h);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const k=hs()*16|0;g.fillStyle=`rgb(${190+k},${180+k},${164+k})`;g.fillRect(i*64+1,j*64+1,62,62);g.fillStyle='#a0988a';for(let q=0;q<4;q++)(i+j)&1?g.fillRect(i*64+10,j*64+11+q*13,44,4):g.fillRect(i*64+11+q*13,j*64+10,4,44)}});
const ytile=pic(256,256,(g,w,h)=>{g.fillStyle='#d9b05a';g.fillRect(0,0,w,h);g.fillStyle='#b98d3c';for(let i=0;i<8;i++)g.fillRect(0,i*32+12,w,7);for(let i=0;i<4;i++)g.fillRect(i*64,0,2,h)});
const L={},ly=(k,q)=>(L[k]??=[]).push(...q),poly=(k,p)=>ly(k,triPoly(p)),loc=p=>p.map(q=>at(...q));
const edge=pic(512,512,(g,w,h)=>{g.fillStyle='#8f8273';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){const q=[[196,176,152],[184,160,136],[205,186,166],[188,150,128]][hs()*4|0],k=hs()*14-7;g.fillStyle=`rgb(${q.map(v=>v+k|0)})`;g.fillRect(i*128+(j&1)*64+2,j*64+2,124,60)}grit(g,w,h,5000,.1)});
const slab=pic(1024,1024,(g,w,h)=>{g.fillStyle='#6d6963';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=0;i<4;i++){const k=hs()*22-11|0;g.fillStyle=`rgb(${148+k},${142+k},${134+k})`;g.fillRect(i*256+(j&1)*128+2-256,j*128+2,252,124);if(j&1&&i===3)g.fillRect(i*256+130,j*128+2,252,124);else if(i===3&&!(j&1))g.fillRect(i*256+2,j*128+2,252,124)}grit(g,w,h,9000,.1)});
const fallen=pic(1024,1024,(g,w,h)=>{g.clearRect(0,0,w,h);for(let i=0;i<150;i++){g.fillStyle=['#c99a2e','#a8641f','#d9b548','#7a4b22','#b5822c'][hs()*5|0];g.save();g.translate(30+hs()*(w-60),30+hs()*(h-60));g.rotate(hs()*6.283);const l=5+hs()*7;g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(0,-l*.7,l,0);g.quadraticCurveTo(0,l*.7,-l,0);g.fill();g.restore()}});
const Y=[];const LAY={pink:[fm(PINK),2.4],pale:[fm(PALE),2.4],buff:[fm(BUFF),2.4],track:[fm(track),4],brick:[fm(T.paver,{color:0xdba991}),1.6],edge:[fm(edge),.9],groove:[fm(groove,{color:0xddd6ca}),1.2],ytile:[fm(ytile),1.2],soil:[fm(T.dirt,{color:0xa98768}),3],strip:[S({color:0xb9b7b0,name:'x'}),1],joint:[S({color:0xd8cfc6}),1],dark:[S({color:0x5d3a36}),1],line:[S({color:0xe3ded4}),1],slate:[fm(slab),4.8],leaves:[fm(fallen,{alphaTest:.5}),7]};
const seg=(a,e)=>G.along([a,e]);

/* ---------- platform, steps, bank ---------- */
{const rim=P.RIM,nr=rim.length;b.f(E,'mpale',rim,H);b.so(E,rim,0,H,{});rim.forEach((p,i)=>{const q=rim[(i+1)%nr];b.q('mmar',[...E.at(...p),0],[...E.at(...q),0],[...E.at(...q),H],[...E.at(...p),H])});
 const dz=H/N;for(const[F,k0]of[[EAST,0],[SOUTH,1]])for(let k=0;k<N-1;k++){const q=F(k),z=(k+1)*dz,front=k0?[q[0],q[1]]:[q[1],q[2]],n=k0?[0,-1]:[1,0],e=.03,o=front.map(p=>[p[0]+n[0]*e,p[1]+n[1]*e]);
  b.f(E,'mmar',q,z);b.so(E,q,0,z,{});for(let i=0;i<4;i++){const p=q[i],r=q[(i+1)%4];b.q('mmar',[...E.at(...p),z-dz],[...E.at(...r),z-dz],[...E.at(...r),z-.035],[...E.at(...p),z-.035])}
  /* white nosing */{const i=front.map(p=>[p[0]-n[0]*.07,p[1]-n[1]*.07]);b.f(E,'mtread',[i[0],o[0],o[1],i[1]],z+.003)}b.q('mtread',[...E.at(...o[0]),z-.04],[...E.at(...o[1]),z-.04],[...E.at(...o[1]),z],[...E.at(...o[0]),z]);}
 /* top nosing */for(const[a,e,n]of[[[P.U,-9.7],[P.U,2.4],[1,0]],[[-20.6,-16],[-10.9,-16],[0,-1]]]){const o=[a,e].map(p=>[p[0]+n[0]*.03,p[1]+n[1]*.03]),i=[a,e].map(p=>[p[0]-n[0]*.1,p[1]-n[1]*.1]);b.f(E,'mtread',[i[0],o[0],o[1],i[1]],H+.006);b.q('mtread',[...E.at(...o[0]),H-.04],[...E.at(...o[1]),H-.04],[...E.at(...o[1]),H+.006],[...E.at(...o[0]),H+.006])}
 /* paving: squares of aggregate between pale strips, planting pocket in the middle, beds along the rim */
 const m=fm(PINK,{color:0xf4e4dc}),geo=(name,mat,polys,z,s)=>{const p=[],n=[],u=[];for(const q of polys)for(const[x,y]of cw(triPoly(loc(q)))){p.push(x,z,-y);n.push(0,1,0);u.push(x/s,y/s)}const g=new THREE.BufferGeometry();for(const[k,a,d]of[['position',p,3],['normal',n,3],['uv',u,2]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,d));const o=new THREE.Mesh(g,mat);o.name=name;o.receiveShadow=true;root.add(o)};
 const clip=(q,I)=>{/* rectangle cut by the slanting south-east rim */let r=q;const[a,e]=[[-10.9,-16+I*1.35],[P.U-I,-9.7+I*.4]],sd=p=>(e[0]-a[0])*(p[1]-a[1])-(e[1]-a[1])*(p[0]-a[0]),o=[];r.forEach((p,i)=>{const t=r[(i+1)%r.length],A=sd(p),C=sd(t);if(A>=0)o.push(p);if(A*C<0){const k=A/(A-C);o.push([p[0]+(t[0]-p[0])*k,p[1]+(t[1]-p[1])*k])}});return o},sq=[];
 const uu=[-19.2,-16.2,-13.2,-10.2,-7.2,-4.4,-2.85],vv=[-15.65,-13,-10,-7,-4,-1.2,.9];for(let i=0;i<uu.length-1;i++)for(let j=0;j<vv.length-1;j++){if(i===2&&j===3)continue;const q=clip([[uu[i]+.1,vv[j]+.1],[uu[i+1]-.1,vv[j]+.1],[uu[i+1]-.1,vv[j+1]-.1],[uu[i]+.1,vv[j+1]-.1]],1.5);if(q.length>2)sq.push(q)}
 geo('platform paving',m,sq,H+.008,2.4);
 const beds=[[[uu[2]+.15,vv[3]+.15],[uu[3]-.15,vv[3]+.15],[uu[3]-.15,vv[4]-.15],[uu[2]+.15,vv[4]-.15]],[[-20.5,1],[-2.8,1],[-2.8,2.3],[-20.5,2.3]],[[-20.5,-15.6],[-19.3,-15.6],[-19.3,1],[-20.5,1]],[[-10.7,-15.8],[-3,-10.1],[-3.2,-8.3],[-10.9,-14.1]],[[-3.9,-2.9],[-2.85,-2.9],[-2.85,1],[-3.9,1]]];geo('platform beds',fm(T.dirt,{color:0xa98768}),beds,H+.014,3);
 /* bank of grass round the rim, left out where the steps are */
 const h=P.bank,st=.45,p=[],n=[],u=[],inS=(x,y)=>x>P.U-.1&&x<.02&&y<-.02&&y>-7.2-(-x/TR)*.5+.1||y<-15.9&&y>-18.5&&x>-20.45&&x<-12.6+(y+18.5)*.64-.1,I0=-24.6,J0=-20;
 const V=(x,y)=>{const e=.05,gx=(h(x+e,y)-h(x-e,y))/.1,gy=(h(x,y+e)-h(x,y-e))/.1,l=Math.hypot(1,gx,gy),q=at(x,y),r=[at(gx,gy)[0]-P.O[0],at(gx,gy)[1]-P.O[1]];return[[q[0],h(x,y)+.004,-q[1]],[-r[0]/l,1/l,r[1]/l],[q[0]/7,q[1]/7]]};
 const put=(...t)=>{for(const q of t){p.push(...q[0]);n.push(...q[1]);u.push(...q[2])}};for(let i=0;i<60;i++)for(let j=0;j<62;j++){const x=I0+i*st,y=J0+j*st,c4=[[x,y],[x+st,y],[x+st,y+st],[x,y+st]];if(c4.every(q=>P.bank(...q)<.004)||c4.every(q=>P.RIM.every((a,k)=>{const e=P.RIM[(k+1)%5];return(e[0]-a[0])*(q[1]-a[1])-(e[1]-a[1])*(q[0]-a[0])>.6}))||inS(x+st/2,y+st/2))continue;const[a,e,g,d]=c4.map(q=>V(...q));put(a,e,g,a,g,d)}
 const g=new THREE.BufferGeometry();for(const[k,a,d]of[['position',p,3],['normal',n,3],['uv',u,2]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,d));const o=new THREE.Mesh(g,fm(T.grass));o.name='memorial bank';o.receiveShadow=true;root.add(o);
 const out=[[-24.3,-19.7],[1.1,-19.7],[1.1,6],[-24.3,6]],yf=(x,y)=>P.bank(...P.inv(x,y));solid(loc(out),[loc([...rim].map(q=>q))],0,H,'',{yf,bf:()=>0});
 }
/* slabs */
for(const[x,y,t]of P.SLAB){const X=frame(x,y,P.A+t*PI/2),w=LS/2,d=TS/2,z=H+HS;for(let i=0;i<4;i++){const Y=X.sub(0,0,i*PI/2),br=i%2===0,h=br?w:d,o=br?d:w;b.w(Y,'mslab',-h,h,H,z,-o,br?[0,0,cut,1]:[cut,0,1,1])}b.f(X,'mstone',[[-w,-d],[w,-d],[w,d],[-w,d]],z);b.sb(X,-w,w,-d,d,H,z)}

/* ---------- path from the steps to the plaza, branch to the bollards ---------- */
{const p=seg(at(0,0),at(34,0)),q=seg(at(7.45,-.32),at(7.45,P.vWalk(7.45)+.2));/* offsets to the left are north / west */
 poly('pink',loc([[4.6,-2.2],[33.2,-2.2],[33.2,-.3],[4.6,-.3]]));poly('pale',loc([[0,-7.1],[4.9,-3],[4.9,-.3],[.05,-.15],[0,-.15]]));
 const cut=[6,8.9];ly('edge',strip(p,.05,cut[0],-.3,.03));ly('edge',strip(p,cut[1],33.2,-.3,.03));ly('edge',strip(p,5.2,33.2,-3.1,-2.75));ly('groove',strip(p,4.9,33.2,-2.75,-2.2));
 poly('groove',loc([[0,-7.2],[.45,-7.2],[5.4,-2.95],[4.9,-2.6]]));for(let d=1;d<4.6;d+=.75)ly('dark',strip(p,d,d+.03,-7.2+d*.9,-.3));for(let d=4.8;d<33;d+=2.62)ly('joint',strip(p,d,d+.13,-2.2,-.3));ly('groove',strip(p,8.95,9.25,-2.2,-.3));
 ly('pale',strip(q,0,q.len,-1.1,1.15));ly('edge',strip(q,0,q.len,1.15,1.45));ly('groove',strip(q,0,q.len,-1.5,-1.1));ly('edge',strip(q,0,q.len,-1.8,-1.5));
 for(const u of LAMPS)Q.pillar(...at(u,u>30?-4.2:-3.6),P.A);
 /* foot of the south steps, where the walk along the hostel arrives */poly('pale',loc([[-20.5,-18.5],[-20.3,-19.6],[-18,-21.6],[-15.2,-21.6],[-12.9,-19.6],[-12.6,-18.5]]));poly('groove',loc([[-20.5,-18.5],[-20.3,-19.6],[-18,-21.6],[-17.6,-21.6],[-19.9,-19.5],[-20.05,-18.5]]))}

/* ---------- small plaza ---------- */
const BED=[[33.9,2.2,35.7,14.4],[38.4,5.6,39.9,8.2],[35.8,-2.5,37.3,-.9],[42.4,10.4,44,13.4],[46.2,-2.4,47.3,8],[41.6,-2.6,43.4,-1.4]],BEN=[[37,8.9,0],[41.4,16.2,0],[36.9,13.2,PI/2],[41,2.4,0],[44.8,4.6,PI/2]];
{poly('pale',loc(P.plaza));const p=seg(at(PZ[0],0),at(PZ[1],0)),vN=u=>P.vWalk(u)+.1;for(const u of[33.2,36.1,40.4,44.7,47.2]){const q=seg(at(u,-3.1),at(u,vN(u)));ly('strip',strip(q,0,q.len,-.22,.22))}for(const v of[-2.9,-.05,4.3,9.4,14.9])ly('strip',strip(p,0,p.len,v-.2,v+.2));{const q=seg(at(33.5,-2.6),at(46.8,8));ly('groove',strip(q,0,q.len,-.18,.18))}
 for(const[a,c,d,e]of BED)poly('soil',loc([[a,c],[d,c],[d,e],[a,e]]));
 for(const[u,v,t]of BEN){const X=E.sub(u,v,t);PROP.at(X,'S5',0,0,0,{sx:2.8/1.8,sz:1.4,h:.52,tint:[1.55,2.19,3.2]/* almost white here (clip 18) */});b.sb(X,-1.4,1.4,-.42,.42,0,.52)}}

/* ---------- paving round the foot of the deck, worn tracks in the grass ---------- */
poly('slate',[[268.4,62],[264.4,64],[263.6,78],[263.2,92.6],[264.4,93.6],[268,94],[268.6,80]]);
{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');for(let i=0;i<620;i++){const k=hs()*40-20;g.globalAlpha=.2+hs()*.45;g.fillStyle=`rgb(${176+k|0},${146+k|0},${110+k|0})`;const x=hs()*256,y=hs()*256,r=2+hs()*7;for(const a of[0,-256,256])for(const e of[0,-256,256]){if(x+a>-9&&x+a<265&&y+e>-9&&y+e<265){g.beginPath();g.ellipse(x+a,y+e,r*1.5,r,hs()*3,0,7);g.fill()}}}
 const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;const m=o=>fm(t,{alphaTest:o});LAY.worn1=[m(.8),2.2];LAY.worn2=[m(.34),2.9];
 for(const w of[[[262,60],[257.4,68],[256.4,75.4],[255.8,79.7],[251.5,86.5],[248.9,93.5],[247.6,101]],[[255.8,79.7],[258.8,87.6],[263,94.6],[268.8,102.6]],[[222,58],[236,72],[243,79],[251.5,86.5]]]){const q=G.along(G.smooth(w));for(let d=0;d<q.len-.1;d+=.6){const e=Math.min(q.len,d+.6),W=(d,k,a)=>a*(1+.35*Math.sin(d*1.1+k)+.2*Math.sin(d*2.7+k*2));for(const[n,a]of[['worn1',.85],['worn2',.4]]){const A=q(d,-W(d,1,a)),B=q(e,-W(e,1,a)),C=q(e,W(e,4,a)),D=q(d,W(d,4,a));ly(n,[A,B,C,A,C,D].map(p=>p.slice(0,2)))}}}}

/* ---------- cycle track, hedges and buff walk along the road ---------- */
const a0=dx(P.X0),a1=dx(P.X1),gaps=OPEN.map(o=>o.map(dx)),runs=(()=>{const o=[];let a=a0;for(const[s,e]of gaps){o.push([a,s]);a=e}o.push([a,a1]);return o})(),rows=[],balls=[];
ly('track',strip(f,a0,a1,R.t1,R.t0));for(const o of[R.t0-.15,R.t1])ly('line',strip(f,a0,a1,o,o+.15));for(let d=a0+1;d<a1-1.5;d+=2.9)ly('line',strip(f,d,d+1.15,-4.92,-4.79));for(let d=a0+5;d<a1;d+=6)ly('dark',strip(f,d,d+.02,R.t1+.15,R.t0-.15));
ly('leaves',strip(f,a0,a1,R.w1,R.t0));ly('buff',strip(f,a0,a1,-8.45,R.w0));ly('ytile',strip(f,a0,a1,-8.75,-8.45));ly('brick',strip(f,a0,a1,R.w1,-8.75));for(let d=a0+2;d<a1;d+=2.4)ly('dark',strip(f,d,d+.025,-8.45,R.w0));
for(const[s,e]of gaps){ly('buff',strip(f,s,e,R.w0,R.t1));ly('track',strip(f,s,e,R.t0,-2.6))}
for(const[s,e]of runs){ly('soil',strip(f,s,e,R.h0,-2.62));ly('soil',strip(f,s,e,R.w0,R.t1));for(let d=s;d<e-.2;d+=3)for(const o of[-3.1,-6.55])rows.push([f(d,o).slice(0,2),f(Math.min(e,d+3.05),o).slice(0,2),.52,.66])}
/* bicycle signs */{const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d');g.strokeStyle='#e3ded4';g.lineWidth=10;g.lineCap='round';for(const y of[62,194]){g.beginPath();g.arc(56,y,34,0,7);g.stroke()}g.beginPath();for(const[i,[x,y]]of[[56,62],[70,108],[56,194],[92,150],[70,108],[104,96]].entries())i?g.lineTo(x,y):g.moveTo(x,y);g.moveTo(104,80);g.lineTo(104,112);g.moveTo(92,150);g.lineTo(108,160);g.stroke();const t=tex(c),m=new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.9});
 for(const x of[205,234,247,269,282]){const p=f(dx(x),-5.5),w=.42,l=.9,X=frame(...p),q=[[-l,-w],[l,-w],[l,w],[-l,w]].map(k=>X.at(...k)),g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>[q[i][0],.012,-q[i][1]]),3));g2.setAttribute('normal',new THREE.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));g2.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,0,1,1,1,0,0,1,1,1,0],2));const o=new THREE.Mesh(g2,m);o.name='bicycle sign';root.add(o)}}
/* granite bollards */for(const c of[241.3,276])for(const k of[-1,0,1]){const p=f(dx(c)+k*1.4,-6.3);PROP('P1',p[0],p[1],p[0]*7,{h:.97,s:1.1});b.sb(F0,p[0]-.13,p[0]+.13,p[1]-.13,p[1]+.13,0,.97)}
/* black lamp posts on concrete blocks */const post=(x,y,h=4.2)=>{PROP('L1',x,y,P.A,{h});b.sb(F0,x-.2,x+.2,y-.2,y+.2,0,h);LC.gk.lamps.push([x,y,0])};
for(const[u,v]of[[5.1,P.vWalk(5.1)-.7],[-9,P.vWalk(-9)-.7],[-23,P.vWalk(-23)-.7],[21.5,P.vWalk(21.5)-.7],[32,P.vWalk(32)-.7],[45,P.vWalk(45)-.8]])post(...at(u,v));for(const x of[212,231,250,268,285])post(...f(dx(x),-3.05).slice(0,2),5.6);

/* ---------- plants ---------- */
const V3=(x,y,z)=>[x,z,-y];add('mlf',Lf(0x5b8a2c));add('mlfy',Lf(0xd9b334));add('mcor',Lf(0xc9bf3c));add('mcoro',Lf(0xcf7f2c));add('mgry',Lf(0xe6d23a));add('mgrg',Lf(0xb4c23c));add('mbark',Lf(0xb59a7c));add('magv',Lf(0x8fa886));
/* leaf: a bent strap from p in direction a, length l, rise h, width w */const leaf=(m,x,y,z,a,l,h,w,dr=.3)=>{const ca=Math.cos(a),sa=Math.sin(a),q=(t,s,z1)=>[x+ca*l*t-sa*s,y+sa*l*t+ca*s,z1];b.q(m,q(0,-w*.35,z),q(.55,-w,z+h),q(.55,w,z+h),q(0,w*.35,z));b.q(m,q(.55,-w,z+h),q(1,-w*.12,z+h*(1-dr)),q(1,w*.12,z+h*(1-dr)),q(.55,w,z+h))};
const clump=(x,y,z,h,ms,n=9,w=.022)=>{for(let i=0;i<n;i++)leaf(ms[hs()*ms.length|0],x,y,z,hs()*6.283,h*(.55+hs()*.6),h*(.6+hs()*.5),w,.55)},cordy=(x,y,z=0)=>{const h=.42+hs()*.35;for(let i=0;i<9;i++)leaf(['mcor','mcoro','mlf','mcor'][hs()*4|0],x,y,z,hs()*6.283,h*.75,h*(.55+hs()*.6),.035,.15)};
const grass=(q,z,d=9)=>{const us=q.map(p=>p[0]),vs=q.map(p=>p[1]),in2=(u,v)=>{let r=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],e=q[j];if((a[1]>v)!==(e[1]>v)&&u<(e[0]-a[0])*(v-a[1])/(e[1]-a[1])+a[0])r=!r}return r},u0=Math.min(...us),u1=Math.max(...us),v0=Math.min(...vs),v1=Math.max(...vs),n=(u1-u0)*(v1-v0)*d;for(let i=0;i<n;i++){const u=u0+hs()*(u1-u0),v=v0+hs()*(v1-v0);if(in2(u,v))clump(...at(u,v),z,.34+hs()*.12,['mgry','mgry','mgrg'])}};
/* frangipani: forked bare branches with tufts of long leaves */
const frangi=(x,y,h,full=1,z=0,K=2)=>{const tuft=p=>{const n=9+hs()*4|0;for(let i=0;i<n;i++)leaf(hs()<.12?'mlfy':'mlf',...p,i/n*6.283+hs()*.5,.24+hs()*.14,.06+hs()*.24,.045,.15)},go=(p,d,l,r,k)=>{const e=[p[0]+d[0]*l,p[1]+d[1]*l,p[2]+d[2]*l];stick(p,e,r,r*.8);if(!k){if(hs()<full)tuft(e);return}const n=2+(hs()<.35),a0=hs()*6.283;for(let i=0;i<n;i++){const a=a0+i/n*6.283,q=.55+hs()*.25,v=[d[0]*.55+Math.cos(a)*q,d[1]*.55+Math.sin(a)*q,.75],m=Math.hypot(...v);go(e,v.map(t=>t/m),l*(.62+hs()*.2),r*.75,k-1)}};go([x,y,z],[(hs()-.5)*.16,(hs()-.5)*.16,1],h*(K>2?.27:.36),.045,K);b.sb(F0,x-.08,x+.08,y-.08,y+.08,0,h*.4)};
const stick=(p,e,r0,r1)=>{const d=[e[0]-p[0],e[1]-p[1],e[2]-p[2]],l=Math.hypot(...d),u=Math.abs(d[2])>l*.98?[1,0,0]:(()=>{const k=Math.hypot(d[0],d[1]);return[-d[1]/k,d[0]/k,0]})(),w=[(d[1]*u[2]-d[2]*u[1])/l,(d[2]*u[0]-d[0]*u[2])/l,(d[0]*u[1]-d[1]*u[0])/l],q=(o,r,i)=>{const a=i/5*6.283,C=Math.cos(a)*r,Z=Math.sin(a)*r;return[0,1,2].map(k=>o[k]+u[k]*C+w[k]*Z)};for(let i=0;i<5;i++)b.q('mbark',q(p,r0,i),q(p,r0,i+1),q(e,r1,i+1),q(e,r1,i))};
/* on the platform: yellow grass at the rim, hedges behind it */
grass([[-3.75,-2.9],[-2.8,-2.9],[-2.8,2.2],[-3.75,2.2]],H);grass([[-10.6,-15.6],[-3,-10],[-3.1,-9.2],[-10.8,-14.7]],H,6);grass([[-20.4,-15.4],[-19.7,-15.4],[-19.7,-11],[-20.4,-11]],H,7);
const rl=(a,e,h,w,z=0)=>{const n=Math.ceil(Math.hypot(e[0]-a[0],e[1]-a[1])/1.4);for(let i=0;i<=n;i++){const p=at(a[0]+(e[0]-a[0])*i/n,a[1]+(e[1]-a[1])*i/n);balls.push([...p,z+h*.5,w*(.52+hs()*.12)])}};
rl([-4.9,1.6],[-20,1.6],.8,.95,H);rl([-20,1],[-20,-10],.8,.95,H);rl([-4.6,-1.6],[-4.6,.6],.6,.8,H);for(const[u,v]of[[-9.6,-13.7],[-8.7,-13.1],[-7.9,-12.4],[-6.2,-11.2],[-5.3,-10.5],[-12.4,-6.2],[-11.2,-5.2],[-12.2,-4.7],[-10.9,-6.3]])balls.push([...at(u,v),H+.3,.36+hs()*.12]);
/* earth beds beside the branch and the walk: cordylines, small trees */
{const v1=P.vWalk(4),bed=[[2.7,2.4],[5.55,2.4],[5.55,v1],[-20,P.vWalk(-20)],[-20,P.vWalk(-20)-1.5],[0,P.vWalk(0)-2.4],[2.2,7.4]];poly('soil',loc(bed));for(let i=0;i<34;i++)cordy(...at(2.9+hs()*2.4,2.8+hs()*(v1-3.4)));for(let u=2;u>-19.6;u-=.62)cordy(...at(u,P.vWalk(u)-.45-hs()*1.1));
 for(const[u,v,h]of[[-.8,3.1,2.7],[2.5,2.8,3.4],[4.7,3.6,2.9]])frangi(...at(u,v),h,h>3?1:.75);
 const v2=P.vWalk(9.6);poly('soil',loc([[9.05,.9],[10.2,.9],[10.2,v2-.2],[9.05,v2-.2]]));for(let v=1.3;v<v2-.5;v+=.95+hs()*.4)Y.push([...at(9.6+hs()*.25,v),.26,.27+hs()*.1]);for(const[u,v,h]of[[10.6,1.6,3],[11.4,7,3.2]])frangi(...at(u,v),h,.9);for(let u=11;u<32;u+=1.5)if(u<17||hs()<.6)Y.push([...at(u,P.vWalk(u)-.45),.24,.25+hs()*.1])}
/* shrubs and cordylines between the path and the walk */
{poly('soil',loc([[18.6,4.6],[26.4,4.4],[26.8,7.4],[19,8.4]]));poly('soil',loc([[28.9,3],[31.7,3],[31.7,6.6],[28.9,6.6]]));for(let i=0;i<20;i++)balls.push([...at(19.6+hs()*6.4,5.6+hs()*1.9),.42,.42+hs()*.2]);for(let i=0;i<22;i++){const p=at(19+hs()*7.4,4.7+hs()*.5);for(let k=0;k<6;k++)leaf('magv',...p,0,hs()*6.283,.22,.34+hs()*.12,.035,-.1)}for(let i=0;i<26;i++)cordy(...at(29.1+hs()*2.4,3.2+hs()*3.2));frangi(...at(28.6,1.9),3.3,1)}
/* plaza beds */
for(const[a,c0,d,e]of BED)grass([[a,c0],[d,c0],[d,e],[a,e]],0,11);for(const[u,v,h]of[[34.6,3.6,3.1],[35,7,3.4],[34.6,10.6,3.3],[35.1,13.4,3],[39.2,7,3.1],[43.2,12,3.2],[46.8,2,3],[46.7,6.4,3.2]])frangi(...at(u,v),h,1,0,3);
/* young trees with slim stems in the hedge by the road */const crowns=[];for(let d=a0+3;d<a1-1;d+=5.6)if(!gaps.some(([s,e])=>d>s-.5&&d<e+.5)){const[x,y]=f(d,-3.1),h=2.7+hs()*.5,t=[x+(hs()-.5)*.3,y+(hs()-.5)*.3,h];stick([x,y,0],t,.07,.05);b.sb(F0,x-.09,x+.09,y-.09,y+.09,0,h);const n=5+(hs()*3|0),a0=hs()*6.283;for(let i=0;i<n;i++){const a=a0+i/n*6.283,o=.45+hs()*.7,e=[t[0]+Math.cos(a)*o,t[1]+Math.sin(a)*o,h+.3+hs()*1.7];stick(t,e,.03,.015);crowns.push([...e,.34+hs()*.26],[e[0]+hs()*.7-.35,e[1]+hs()*.7-.35,e[2]+.3+hs()*.3,.28+hs()*.2])}}LC.leafy([],crowns,'young trees by the cycle track');{const m=world.children.at(-1),q=new THREE.MeshLambertMaterial({map:m.material.map,alphaTest:.34,side:2,color:new THREE.Color(1.9,1.95,1.3)});q.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};q.name='young leaves';m.material=q}
/* dense low screen in front of the hostel fence */for(let v=-15;v<5.4;v+=1.5)for(const o of[0,1.3]){const p=at(-26.2-o-(v+15)*.055,v+hs()*.5);balls.push([...p,.85+hs()*.35,.95+hs()*.3])}

/* ---------- north side of the road: gate cabin, wall and fence of the research centre ---------- */
{const X=x=>{const p=f(dx(x),6.1);return frame(...p)},C=X(209);b.bs(C,'mwhite',-1.5,1.5,0,2.6,0,2.9);b.b(C,'mwhite',-1.95,1.95,-.5,3,2.9,3.35);b.b(C,'mgrey',-.5,.5,-.03,0,.9,2);b.b(C,'hblue',.35,1.05,-.05,0,2.2,2.5);
 const run=(xa,xb,wall)=>{const d0=dx(xa),d1=dx(xb),n=Math.ceil((d1-d0)/2.4);for(let i=0;i<n;i++){const p=f(d0+(d1-d0)*i/n,6.1),q=f(d0+(d1-d0)*(i+1)/n,6.1),l=Math.hypot(q[0]-p[0],q[1]-p[1]),Z=frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0]));if(wall){b.b(Z,'mgrey',0,l,-.07,.07,0,1.85);b.b(Z,'mgrey',-.14,.14,-.14,.14,0,2.05)}else{b.b(Z,'mwhite',0,l,-.1,.1,0,.35);b.b(Z,'mfence',-.05,.05,-.05,.05,.35,1.95);for(const z of[.6,1.7])b.b(Z,'mfence',0,l,-.02,.02,z,z+.05);for(let u=.16;u<l;u+=.16)b.w(Z,'mfence',u-.012,u+.012,.4,1.85,0)}b.sb(Z,0,l,-.1,.1,0,1.9)}};run(210.7,213.4,1);run(213.4,232.5,0);run(232.5,237.5,1);
 ly('brick',strip(f,dx(212),dx(237.5),2.7,6));ly('line',strip(f,dx(198),dx(238),2.42,2.52))}

/* ---------- draw ---------- */
const ORD={lawnp:-80.47,soil:-80.38,slate:-80.37,buff:-80.366,track:-80.365,pink:-80.364,pale:-80.363,brick:-80.36,edge:-80.36,groove:-80.355,ytile:-80.354,strip:-80.35,joint:-80.345,dark:-80.344,line:-80.343,worn1:-80.392,worn2:-80.391,leaves:-80.34};
poly('brick',P.runout(a1,1));poly('brick',P.runout(a0,-1));
for(const k in L){const[m,s]=LAY[k];m.name='mem ground '+k;flat(cw(L[k]),m,ORD[k],s)}
LC.leafy(rows,balls,'memorial lawn hedges');
if(Y.length){LC.leafy([],Y,'yellow crotons');const m=world.children.at(-1),q=new THREE.MeshLambertMaterial({map:m.material.map,alphaTest:.34,side:2});q.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.3,.55,.15))*vec3(3.3,2.75,.35),.8);').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};q.name='croton leaves';m.material=q}
for(const[a,e]of rows){const x=G.along([a,e]);solid([x(0,-.3),x(x.len,-.3),x(x.len,.3),x(0,.3)].map(p=>p.slice(0,2)),[],0,.55,'',{})}
K.flush(root);b.done().put(root,W0,{n:'memorial'});MT.mfence[0].side=2;
pl('Memorial behind the Learning Centre',W0,at(16.1,-1.7),at(-8,-3.5));pl('Memorial: on the platform',W0,at(-4.6,-6.6),at(-18,-5),H);pl('Memorial seen from the deck',W0,[269.2,69.3],[229,94]);pl('Plaza by the health centre',W0,at(31,-1.4),at(42,9));pl('Cycle track to the hostels',W0,f(dx(238),-4.8).slice(0,2),f(dx(205),-4.8).slice(0,2));};
