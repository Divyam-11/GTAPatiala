/* From the Launchpad to Admin's fountain (December 2026): yard of the Launchpad, verge beside the washed-gravel walk, cobbled drive with its south walk, flower pots round the fountain.
   Metres, x east, y north, z up. U: Launchpad frame (launchpad.js), dl: line of the drive from the Auditorium junction going east, o positive = left (north).
   Sources: the user's clips of 28 December 2026: 47 (16-42 s, walk beside the red track), 48 (Launchpad entrance), 49 (junction, drive, tall grass, palms), 50 (fountain); 2026 satellite view for the drive's edge and the fountain.
   The walk beside the track itself is drawn by lanes.js, the fountain by admin.js.
   Estimated: depth of the yard west of the entrance, number of stands and pots, lengths of the ramps. */
(()=>{
const LP=window.LAUNCH_PLAN,D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
window.LAUNCHWALK_PLAN={keep:[],pave:[],clear:[],trees:[],shrubs:[],
 YARD:[[-3,-6.6],[2.4,-8.4],[6.4,-10.8],[11,-11.8],[24,-11.9],[29.6,-11.5],[34.4,-10.2],[37.4,-7],[38,-3.6],[38,-.2],[-3,-.2]],
 patch(C){const G=window.GROUNDS_PLAN,A=window.ADMIN_PLAN,R=C.roads,inp=(x,y,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
  this.dl=G.along(G.smooth([[494,-258.6],[501,-251.4],[514.8,-246],[583,-237],[596,-239],[600,-241],[614,-247],[642,-260]]));
  this.ns=G.along(G.smooth([[486.8,-232.1],[489.5,-249],[491.8,-263],[491.4,-266],[495,-291]]));
  const band=(f,o0,o1,a=0,e=f.len)=>{const P=[],Q=[];for(let d=a;d<e+3;d+=3){const x=Math.min(d,e);P.push(f(x,o0).slice(0,2));Q.push(f(x,o1).slice(0,2))}return[...P,...Q.reverse()]};this.band=band;
  /* the map's footway south of the drive becomes the washed-gravel walk; its piece beside the road to the gate is lawn now */
  const i=R.findIndex(r=>r.k==='footway'&&D(r.p[0],[499.5,-290.7])<2&&r.p.some(p=>D(p,[534.4,-249.3])<1));if(i<0)console.warn('footway south of the drive not found');else{const r=R[i],j=r.p.findIndex(p=>D(p,[579.6,-242.9])<1);R.push({...r,p:r.p.slice(j)});r.own=1;const l=[];for(let d=1.5;d<87;d+=4)l.push(this.dl(d,-4.4).slice(0,2));r.p=[...l,r.p[j]];r.w=2.4}
  this.WE=88.5;this.pave=[band(this.dl,-6.2,2.9,0,this.WE),band(this.ns,-2.6,2.6),LP.at?this.YARD.map(p=>LP.at(...p)):[],A.off(A.CP,1.7),[[-4,-2.6],[5,-2.6],[5,2.8],[-4,2.8]].map(([u,v])=>{const p=window.LANES_PLAN.WK[2].g(8,4.6),c=Math.cos(p[2]),s=Math.sin(p[2]);return[p[0]+u*c-v*s,p[1]+u*s+v*c]})];
  this.clear=[band(this.dl,-6.4,3.2,0,this.WE),this.YARD.map(p=>LP.at(...p)),A.off(A.CP,2),band(this.ns,-3,3)];
  const mine=(x,y)=>this.clear.some(P=>inp(x,y,P));for(const q in window)if(/_PLAN$/.test(q)&&window[q]!==this&&q!=='LAUNCH_PLAN')for(const L of[window[q]?.trees,window[q]?.shrubs])if(Array.isArray(L))for(let i=L.length-1;i>=0;i--)if(Array.isArray(L[i])&&typeof L[i][0]==='number'&&mine(L[i][0],L[i][1]))L.splice(i,1);
  this.trees=[[551.6,-237.2,.42,0],[501.6,-262.6,.42,3],[504.4,-259.8,.4,3]];
  return this}};
})();

window.LAUNCHWALK=ctx=>{const P=window.LAUNCHWALK_PLAN,{THREE,LC,solid,flat,triPoly,tex,canvas,world}=ctx,H=LC.hk,{B,MT,frame,RC,mkT,pl,label}=H,{leaf,pic,S:mat}=LC.pv,{tuft,inst,along,tri,crown}=LC.nv,K=LC.awk,PI=Math.PI,H2=PI/2;
const A=window.ADMIN_PLAN,G=window.GROUNDS_PLAN,U=frame(...LC.launch.U.at(0,0).slice(0,2),window.LAUNCH_PLAN.A),W0=frame(0,0,0),root=new THREE.Group();root.name='Launchpad to the fountain';world.add(root);const b=new B();let seed=9091;const hs=()=>(seed=seed*16807%2147483647)/2147483647;
const V=(F,u,v,z)=>[...F.at(u,v).slice(0,2),z],limb=(m,p,e,r0,r1,k=7)=>LC.nv.limb(m,p,e,r0,r1,k,b),plain=(k,c,o={})=>{const m=mat({color:c,envMapIntensity:.6,...o});m.name='lw '+k;MT[k]=[m,1]};
const{dl,ns}=P,walkN=window.LANES_PLAN.WK[2].g,track=G.along(window.LANES_PLAN.WK[2].t.p);
plain('lblk',0x202225,{roughness:.5,metalness:.35});plain('lstl',0xb4b8ba,{roughness:.28,metalness:.7});plain('lpotw',0xeeede8,{roughness:.4});plain('lpotr',0x9c2a1c,{roughness:.6});plain('lredc',0x9c1f2c,{roughness:.95});plain('lgrn',0x1c6b4a,{roughness:.5});plain('lrst',0x8a5233,{roughness:.8});plain('ltyr',0x1a1a1b);
const PV={cob:[mat({map:LC.cobT,envMapIntensity:.6,roughness:.85}),4],set:[mat({map:window.COBBLES(canvas,tex,hs,[[176,170,158],[190,184,172],[124,114,102],[106,97,88],[162,155,143],[182,176,165],[138,128,115]]),envMapIntensity:.6}),4],band:K.PV.redb,wash:K.PV.wash,joint:K.PV.joint,bare:K.PV.bare,lit:K.PV.lit,hex:[mat({map:pic(1024,1024,g=>{g.fillStyle='#6d665b';g.fillRect(0,0,1024,1024);const r=74,w=128,h=111;for(let j=-1;j<11;j++)for(let i=-1;i<9;i++){const x=i*w+(j&1)*64,y=j*(1024/9.25),k=hs()*18|0;g.fillStyle=`rgb(${158+k},${154+k},${145+k})`;g.beginPath();for(let a=0;a<6;a++)g.lineTo(x+Math.sin(a*PI/3)*(r-3),y+Math.cos(a*PI/3)*(r-3));g.fill()}},0)}),2.4]};
const PA={},LOW=['bare','lit'],ORD=['hex','cob','set','band','wash','joint'],LV=[],BR=[];
const poly=(k,L)=>tri(PA,k,triPoly(L.map(p=>p.slice(0,2)),[])),scat=(n,f)=>{for(let i=0;i<n;i++){const p=f();if(p)LV.push([p[0],p[1],.012+hs()*.02,hs()*6.3,(hs()-.5)*.5,.7+hs()*.7])}};
const edge=(g,a,e,o)=>{for(let d=a;d<e;d+=.118){const p=g(d,o+(hs()-.5)*.012);BR.push([p[0],p[1],-.012+hs()*.008,p[2]+(hs()-.5)*.03])}};
const kerb=(g,a,e,o,w=.13,h=.07)=>{for(let d=a;d<e-.05;d+=1.5){const c=Math.min(e,d+1.5),p=g(d,o),q=g(c,o),l=Math.hypot(q[0]-p[0],q[1]-p[1]);b.kb(frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])),'nconc',0,l,-w/2,w/2,0,h)}};
/* ================================================== drive and its south walk ================================================== */
along(PA,'cob',ns,0,ns.len,-2.55,2.55,1.5);along(PA,'cob',dl,0,dl.len,-2.95,2.95,1.5);poly('cob',[[489.3,-250],ns(17,-2.5),[498.4,-247.4],dl(12,2.6),dl(3,2.6),[494.2,-257.4],[492,-262]]);
kerb(ns,18.5,ns.len-1,2.68);kerb(ns,0,13,2.68);kerb(ns,1,26,-2.68);
const WE=P.WE;along(PA,'wash',dl,1.2,WE,-5.5,-3.42,1.3);for(let d=2.2;d<WE;d+=1.95)along(PA,'joint',dl,d,d+.022,-5.5,-3.42,1);edge(dl,1.2,WE,-3.28);edge(dl,1.2,WE,-5.63);kerb(dl,1.2,WE,-3.08,.14,.05);
/* tall fountain grass along the walk, arching young palms between the royal palms, red shrubs, clipped balls at the corner */
const TG=[],AP=[],RS=[],SH=[],near=(x,y,L,r)=>L.some(p=>Math.hypot(p[0]-x,p[1]-y)<r);
for(let d=2.5;d<WE-1;d+=.3)for(const o of[-6,-6.35,-6.75]){if(d>13&&d<16.5||hs()<.12)continue;const p=dl(d+(hs()-.5)*.2,o+(hs()-.5)*.25);TG.push([p[0],p[1],.8+hs()*.45])}
for(let d=6;d<WE-3;d+=6.6)AP.push([...dl(d+hs()*1.4,-8.1-hs()*.8).slice(0,2),1.5+hs()*.8]);for(let d=38;d<46;d+=.8)RS.push([...dl(d,-6.6-hs()*.5).slice(0,2),.45+hs()*.2,.42]);
inst('tall grass',tuft(46,1.02,.011,1.15,4,['#5f8f45','#79a552','#4d7a3a','#8fb164'],.55),TG,undefined,{to:root});inst('young palms',tuft(17,1.15,.1,1.25,5,['#5b8a3a','#6f9d45','#3f6e2c'],.6),AP,undefined,{to:root,cast:1});crown(RS,.055,260,'red shrubs',[1.6,.55,.6],.05,root);
{const L=[[dl(3.4,-7.6),.95],[dl(6.2,-7.4),.72],[ns(33,3.9),.8]].map(([p,r])=>[p[0],p[1],r*.86,r]);crown(L,.06,420,'clipped bushes',[.62,.95,.4],.02,root);for(const[x,y,z,r]of L){b.cyl(W0,'nbark',x,y,.05,.05,0,z,6);b.sb(W0,x-r*.75,x+r*.75,y-r*.75,y+r*.75,0,1.4)}}
/* white pole on a tapered white block, black lamp posts on white blocks */
{const p=dl(14.8,-6.2),F=frame(p[0],p[1],p[2]),q=(r,z)=>[[-r,-r],[r,-r],[r,r],[-r,r]].map(([u,v])=>V(F,u,v,z)),a=q(.32,0),c=q(.17,.95);for(let i=0;i<4;i++)b.q('nwash',a[i],a[(i+1)%4],c[(i+1)%4],c[i]);b.q('nwash',...c);b.cyl(F,'lpotw',0,0,.07,.045,.95,8.2,10);b.sb(F,-.3,.3,-.3,.3,0,3)}
const LMP=[],lamp=(p)=>{const F=frame(p[0],p[1],p[2]||0);PROP.at(F,'L1',0,0,0,{h:3.85});b.sb(F,-.24,.24,-.24,.24,0,3);LMP.push([p[0],p[1],0])};
for(const d of[24,44,64,82])lamp(dl(d,-6.1));
/* red and white board that points to the auditorium, square hedges beside its drive */
{const p=[487.6,-257.2],F=frame(p[0],p[1],1.15);PROP.at(F,'N1');b.sb(F,-.55,.55,-.06,.06,0,2.4);label(root,F,0,-.066,1.2,1.1,2.4,g=>{const w=g.canvas.width,h=g.canvas.height;g.fillStyle='#e9ebee';g.fillRect(0,0,w,h);g.fillStyle='#b8322f';g.fillRect(0,h*.5,w,h*.5);g.textAlign='left';g.fillStyle='#b8322f';g.fillRect(w*.12,h*.07,w*.07,h*.02);g.fillStyle='#3a3d44';g.font=`600 ${h*.03}px Arial`;g.fillText('THAPAR INSTITUTE',w*.22,h*.09);g.font=`${h*.04}px Arial`;g.fillText('WAY TO',w*.12,h*.29);g.font=`700 ${h*.046}px Arial`;g.fillText('MAIN',w*.12,h*.345);g.fillText('AUDITORIUM',w*.12,h*.4);g.fillStyle='#f3d9d6';for(let i=0;i<5;i++)g.fillRect(w*(.15+.13*i),h*(.86-.05*(i%3)),w*.05,h*(.05+.05*(i%3)))})}
leaf([[[467.6,-270],[478.6,-268],.55,.8],[[467.4,-271],[478.6,-269],.85,.9],[[467.2,-272.1],[478.6,-270.1],1.25,1.2]],[],'auditorium hedges',[.6,.95,.42]);{const T=window.LANDMARKS_PLAN.L.au.T;const p=T.at(34.6,6.4),g=tuft(15,3.9,.33,.62,6,['#5f8f45','#4b7a38','#76a354','#3f6c30'],.62);inst("traveller's palm",g,[[p[0],p[1],1,.4],[p[0]+.5,p[1]-.4,.72,1.7]],undefined,{to:root,cast:1});b.cyl(W0,'nbark',p[0],p[1],.3,.24,0,.8,10);b.sb(W0,p[0]-.4,p[0]+.4,p[1]-.4,p[1]+.4,0,2);const a=[];world.traverse(o=>{if(o.isGroup&&o.name==='Auditorium')a.push(o)});a.forEach(o=>LC.shade(o))}
solid([[467.2,-272.4],[478.7,-270.4],[478.7,-267.2],[467.5,-269.1]],[],0,1.2,'');
/* ================================================== round the fountain ================================================== */
const CP=A.CP,ringL=G.along([...A.off(CP,1.35),A.off(CP,1.35)[0]]),FL=[[],[],[],[]],LF=[],pot=(x,y,z,s=1)=>{PROP(['M1y','M1w','M1','M1'][hs()*4|0],x,y,hs()*6.3,{z,s:s*1.12});return;const k=hs()*4|0;LF.push([x,y,z+.44*s,.13*s]);for(let i=0;i<4;i++){const a=hs()*6.3;FL[k].push([x+Math.cos(a)*.09*s,y+Math.sin(a)*.09*s,z+(.55+hs()*.12)*s,.075*s])}};
const inL=(p,L)=>{let r=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const a=L[i],c=L[j];if((a[1]>p[1])!==(c[1]>p[1])&&p[0]<(c[0]-a[0])*(p[1]-a[1])/(c[1]-a[1])+a[0])r=!r}return r};
for(let d=0;d<ringL.len;){const p=ringL(d,0);if(!inL(p,A.lawn))pot(p[0],p[1],0,.95+hs()*.12);d+=p[1]>-226&&p[0]<552?.52:.95}
{const L=G.along([...A.lawn,A.lawn[0]]);for(let d=0;d<L.len;d+=.8){const p=L(d,0);if(!inL(p,A.off(CP,1.7))&&hs()<.85)pot(p[0],p[1],.14,.9)}}
/* black steel flower stands with three shelves on the drive side */
const S=G.along(A.off(CP,2.25).filter(p=>p[1]<-233.4&&p[0]<546).sort((a,c)=>a[0]-c[0]));
for(let d=4.4;d<S.len-2.6;d+=2.62){const p=S(d,0),q=S(d+2.45,0),l=Math.hypot(q[0]-p[0],q[1]-p[1]),F=frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0]));for(const[v,z]of[[-.98,.34],[-.62,.72],[-.26,1.1]]){void v;void z}PROP.at(F,'M8',l/2,-.62,0,{sx:l/1.8,sz:.9,h:1.15});b.sb(F,0,l,-1.15,-.1,0,1.1);if(hs()<.5)for(let i=0;i<3;i++){const t=F.at(.4+hs()*(l-.8),-1.03);pot(t[0],t[1],.12,.85)}}
/* bamboo sticks and a cut pipe on the grass */for(let i=0;i<34;i++){const p=ringL(hs()*ringL.len,.35+hs()*.6);limb('nwood',[p[0],p[1],0],[p[0]+(hs()-.5)*.1,p[1]+(hs()-.5)*.1,.7+hs()*.6],.008,.006,4)}
['marigold','cream','dark red','pink'].forEach((n,i)=>FL[i].length&&crown(FL[i],.028,2600,'flowers '+n,[[3.4,1.5,.3],[3.3,2.6,1.35],[1.9,.22,.25],[2.9,1.2,1.7]][i],.01,root));LF.length&&crown(LF,.045,900,'pot leaves',[.7,1.05,.42],.03,root);
/* ================================================== yard of the Launchpad ================================================== */
const YD=P.YARD,Yp=YD.map(p=>U.at(...p));poly('set',Yp);
{const path=L=>G.along(G.smooth(L.map(p=>U.at(...p).slice(0,2)))),o=path(YD.slice(0,10).map(([u,v])=>[u,v+.16])),i=path([[8.6,-3],[9.2,-6.6],[10.6,-8.9],[13,-9.9],[24,-10],[29,-9.7],[33,-8.4],[35.4,-5.6],[35.9,-1]]),m=path([[11.4,-4],[12,-6.4],[13.4,-7.7],[15,-8.1],[24,-8.2],[28.6,-8],[31.8,-6.9],[33.6,-4.6],[34,-1]]);
 along(PA,'band',o,0,o.len,-.02,.24,1);along(PA,'band',i,0,i.len,-.13,.13,1);along(PA,'band',m,0,m.len,-.13,.13,1);kerb(o,0,o.len,-.22,.14,.08)}
/* pavers that join the yard and the walk, leaf-strewn soil between them */
{const u0=15.4,at=(u,v)=>U.at(u,v).slice(0,2),ref=at(u0,-12);let B0=1e9,d0=0;for(let d=0;d<walkN.len;d+=.5){const p=walkN(d,1.45),h=Math.hypot(p[0]-ref[0],p[1]-ref[1]);if(h<B0){B0=h;d0=d}}const q=walkN(d0-1,1.35),r=walkN(d0+1.3,1.35);poly('set',[q,r,at(u0+1.2,-11.8),at(u0-1.2,-11.8)]);
 const L=[];for(let d=6;d<walkN.len-14;d+=2)L.push(walkN(d,1.5).slice(0,2));poly('lit',[...L,at(30,-12),at(24,-11.9),at(11,-11.8),at(6.4,-10.8),at(2.4,-8.4),at(-3,-6.6),at(-7,-4)]);
 scat(1500,()=>{const d=4+hs()*(walkN.len-16),p=walkN(d,1.6+Math.pow(hs(),1.3)*9);return inL(p,Yp)?null:p});scat(90,()=>walkN(3+hs()*60,(hs()-.5)*2.2).map((v,i)=>v));scat(160,()=>U.at(4+hs()*30,-11.6+hs()*8));
 for(let d=12;d<walkN.len-10;d+=11)lamp(walkN(d,1.95));
 /* hexagon pavers, two cast benches, cable pit with a loose lid at the west end */const h=walkN(8,4.6),F=frame(h[0],h[1],h[2]);poly('hex',[[-3.6,-1.4],[-1.4,-2.3],[2.6,-2],[4.6,-.4],[4.2,1.7],[1,2.6],[-2.6,2.2]].map(([u,v])=>F.at(u,v)));
 for(const u of[.95,2.85]){const E=frame(...F.at(u,-1.55).slice(0,2),h[2]+PI);PROP.at(E,'B1');b.sb(E,-.8,.8,-.3,.4,0,.9)}
 /* low green rail in two bars */for(const v of[0,.3])PROP.at(F,'P4',5.9,1.1+v,.35);b.sb(F.sub(5.9,1.25,.35),-1,1,-.2,.2,0,.35);
 for(const[d,o,k]of[[13,3.4,.9],[3.6,2.5,.8]]){const p=walkN(d,o),E=frame(p[0],p[1],p[2]+.3);b.b(E,'nconc',-k,k,-.5,.5,0,.16);b.b(E,'nconc',-k*.9,k*.9,-.42,.46,.16,.22);b.sb(E,-k,k,-.5,.5,0,.2)}}
/* grass hollow between walk and track: last year's stubble */
{const DG=[];for(let d=14;d<80;d+=.24)if(hs()<.62){const p=track(d,2.75+(hs()-.5)*.9+.25*Math.sin(d*.4));DG.push([p[0],p[1],.45+hs()*.65])}inst('dry stubble',tuft(13,.5,.009,.7,2,['#a48a55','#8a7240','#bba06a','#77863f'],.5),DG,undefined,{to:root});scat(420,()=>track(12+hs()*70,2.2+hs()*1.8))}
/* trunks painted white to the waist */
for(const[u,v]of[[-5.5,-9.4],[27.4,-14.2],[31.6,-17],[8.6,-13.6]]){const p=U.at(u,v);limb('nwash',[p[0],p[1],0],[p[0],p[1],1.15],.215,.18,12)}
/* entrance: ramps with steel rails on both sides of the steps, white pots with palms, red runner */
const PP=[],ramp=(u0,u1)=>{const s=Math.sign(u1-u0),V0=-1.7,V1=-.42,z=.45,P4=(u,v,h)=>V(U,u,v,h),q=(...L)=>b.q('nconc',...(s>0?L:L.reverse()));q(P4(u0,V0,z),P4(u1,V0,0),P4(u1,V1,0),P4(u0,V1,z));const f=[P4(u1,V0,0),P4(u0,V0,z),P4(u0,V0,0)];b.q('nconc',...(s>0?[f[2],f[0],f[0],f[1]]:[f[0],f[2],f[1],f[1]]));
 const A0=U.at(u0,0),c=Math.cos(U.a??window.LAUNCH_PLAN.A)*s,sn=Math.sin(U.a??window.LAUNCH_PLAN.A)*s,l=Math.abs(u1-u0);solid([[u0,V0],[u1,V0],[u1,V1],[u0,V1]].map(p=>U.at(...p).slice(0,2)),[],0,z,'',{yf:(x,y)=>z*Math.max(0,Math.min(1,1-((x-A0[0])*c+(y-A0[1])*sn)/l)),bf:()=>0});
 for(const v of[V0+.06,V1-.06]){const n=5;for(const h of[.9,.5])limb('lstl',P4(u0,v,z+h),P4(u1,v,h),h>.8?.026:.016,h>.8?.026:.016,8);for(let i=0;i<=n;i++){const t=i/n;limb('lstl',P4(u0+(u1-u0)*t,v,z*(1-t)),P4(u0+(u1-u0)*t,v,z*(1-t)+.9),.02,.02,7)}limb('lstl',P4(u1,v,.9),P4(u1,v,.5),.026,.026,7);const F=U;b.sb(F,Math.min(u0,u1),Math.max(u0,u1),v-.03,v+.03,z*.5,1.2)}};
ramp(11.9,5.7);ramp(19.1,25.3);
b.b(U,'lredc',11.9,19.1,-1.68,-1.2,.452,.462);b.b(U,'lredc',14.3,16.7,-1.2,.9,.452,.462);
const wp=(u,v,k=1)=>{const p=U.at(u,v);b.cyl(W0,'lpotw',p[0],p[1],.13*k,.2*k,0,.4*k,14);b.cyl(W0,'hsoil',p[0],p[1],.18*k,.18*k,.4*k,.405*k,10);PP.push([p[0],p[1],.4*k,1.0*k]);b.sb(U,u-.18,u+.18,v-.18,v+.18,0,.9)};for(const u of[6.4,9,10.9,20.2,21.8,23.7,26.4])wp(u,-2.35+(hs()-.5)*.3,.95+hs()*.15);
{const g=tuft(15,.78,.042,1.05,4,['#3f7a34','#548f3e','#2f6428'],.6),m=new THREE.MeshLambertMaterial({vertexColors:true,side:2});m.name='pot palms';K.many('pot palms',g,m,PP.map(([x,y,z,s])=>[x,y,z,hs()*6.3,0,s]),['#ffffff','#e6eccf'],true,root)}
/* cycle cart parked by the tree in the yard */
{const c=U.at(17.4,-6.9),F=frame(c[0],c[1],window.LAUNCH_PLAN.A+.12),at=(u,v,z)=>V(F,u,v,z),wheel=(u,v,r)=>{for(let i=0;i<16;i++){const a=i/8*PI,e=(i+1)/8*PI;limb('ltyr',at(u+Math.cos(a)*r,v,r+Math.sin(a)*r),at(u+Math.cos(e)*r,v,r+Math.sin(e)*r),.02,.02,5)}for(let i=0;i<8;i++)limb('lstl',at(u,v,r),at(u+Math.cos(i*.785)*r,v,r+Math.sin(i*.785)*r),.003,.003,3)};wheel(1.35,0,.35);wheel(-.75,-.48,.33);wheel(-.75,.48,.33);b.b(F,'lrst',-1.35,-.1,-.42,.42,.46,.52);for(const[p,q,r,s]of[[-1.35,-.1,-.42,-.39],[-1.35,-.1,.39,.42],[-1.35,-1.32,-.42,.42],[-.13,-.1,-.42,.42]])b.b(F,'lrst',p,q,r,s,.5,.86);limb('lblk',at(-.75,-.5,.33),at(-.75,.5,.33),.02,.02,6);
 for(const[a,e]of[[[-.1,.5],[.45,.32]],[[.45,.32],[1.1,.8]],[[.3,.85],[.45,.32]],[[.3,.8],[1.08,.86]],[[1.35,.35],[1.06,1]],[[-.1,.5],[.3,.7]]])limb('lgrn',at(a[0],0,a[1]),at(e[0],0,e[1]),.019,.019,6);limb('lstl',at(1.04,-.28,1.02),at(1.04,.28,1.02),.013,.013,6);b.b(F,'ltyr',.16,.42,-.08,.08,.86,.93);b.sb(F,-1.35,1.6,-.45,.45,0,.9)}
/* ---------- lay it down ---------- */
K.many('edging bricks',K.bg,mat({color:0xffffff,envMapIntensity:.6}),BR,K.brickCols,false,root);{const g=new THREE.PlaneGeometry(.075,.04);g.rotateX(-H2);K.many('dry leaves',g,new THREE.MeshLambertMaterial({side:2,color:0xffffff}),LV,K.leafCols,false,root)}
for(const k in PV)LC.sn(PV[k][0]);ORD.forEach((k,i)=>{if(PA[k]?.length){PV[k][0].name='ground '+k;flat(PA[k],PV[k][0],-79.7+i*.004,PV[k][1])}});LOW.forEach((k,i)=>{if(PA[k]?.length)flat(PA[k],PV[k][0],-80.42+i*.004,PV[k][1])});
b.done().put(root,mkT([0,0],0),{n:'Launchpad to the fountain'});LC.shade(root);LC.grLamps?.push(...LMP);
{let g=null;world.traverse(o=>{if(o.isMesh&&o.material?.name==='lstone')g=o.parent});if(g)LC.shade(g);const X=new Set(['ptile','pcop','pslab','pblk','pwet','concrete','pswan']);world.traverse(o=>{if(o.isMesh&&X.has(o.material?.name)&&o.parent.children.some(q=>q.material?.name==='creamw')){if(o.material.emissive.getHex())LC.sn(o.material);else LC.shade(o)}})}
pl('The Launchpad: front yard',U,[21,-14.5],[15.5,0]);pl('Walk beside the Launchpad',W0,walkN(10,0).slice(0,2),walkN(26,0).slice(0,2));pl('Drive to Admin: tall grass and palms',W0,dl(4,-1).slice(0,2),dl(30,-1.5).slice(0,2));pl('Fountain: flower pots and stands',W0,[526,-240.6],[540,-231]);
};
