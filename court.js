/* Planted court beside the Faculty Club Lounge, the covered walk to it from the waterbody and from CSED, and the washroom at the corner where the court ends.
   Metres. Local frame F of DEANS_PLAN: u along the front of the lounge (east), v into the building (north).
   Sources
     the user's clips 10 to 13 of 28 December 2026: 10 way in from the lawn between CSED and this block, 11 court (camera fitted with data/vlog/fit11.py), 12 and 13 washroom;
     the user on site, same day: the washroom lies at the corner of the triangle where the left building meets the lounge
     plan: architects' ground floor plan (ArchDaily 954893): passage from the corner, lobby, four bays of urinals with broad wall ends, basins along the back wall of the lounge, second room beyond
   Estimated: the second room (cubicles behind the grey doors seen in the clip), lobby, signs, the women's room and the three teaching rooms along the court (closed), species and number of plants. */
(()=>{const D=window.DEANS_PLAN,W=D.W,n2=u=>12.49+(u-33.4)*.3513;
window.COURT_PLAN={n2,WASH:[[33.4,14.65],[35.65,13.3],[52.3,19.15],[52.3,29.2],[44.8,31.2],[44.8,24.35],[35.65,24.35],[35.65,33.9],[33.4,33.9]],
 /* soil beds: stepped edges follow the slabs */
 BEDS:[[[6.45,19.3],[6.45,16.65],[7.25,16.65],[7.25,14.75],[8.85,14.75],[8.85,18.6],[7.6,18.6],[7.6,19.3]],[[12.9,15.7],[12.9,11],[16,11],[16,10],[19,10],[19,11.2],[22.4,11.2],[22.4,14],[19.4,14],[19.4,14.9],[16,14.9],[16,15.7]]],
 keep:[],pave:[[[30.4,13.4],[33.4,12.4],[52.4,19.1],[52.4,29.3],[44.8,31.3],[35.65,34],[33.3,34]].map(p=>W(...p))],clear:[],trees:[],shrubs:[],patch(){return this}}})();

window.COURT=ctx=>{const C=window.COURT_PLAN,P=window.DEANS_PLAN,{THREE,LC,world,scene,renderer}=ctx,{B,MT,frame,mkT,pl}=LC.hk,PI=Math.PI,{deck,NORTH}=P,{n2}=C;
const F=frame(P.O[0],P.O[1],P.A),W0=mkT([0,0],0),p3=(u,v,z)=>[...F.at(u,v),z];
let b=new B();const root=new THREE.Group();root.name='planted court';world.add(root);
const kit=w=>window.RAMPKIT(ctx,F,w,u=>deck(u)),R=kit(b),{S,add,picture,show,edge,lid,wall,hexa,tube}=R;
const rep=t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};let sd=57;const hs=()=>(sd=sd*16807%2147483647)/2147483647;
const tiles=(c,j,w,h,v)=>rep(picture(512,512,g=>{g.fillStyle=j;g.fillRect(0,0,512,512);for(let y=0;y<512/h;y++)for(let x=0;x<512/w;x++){const k=(hs()-.5)*v;g.fillStyle=`rgb(${c.map(e=>e+k|0)})`;g.fillRect(x*w+.7,y*h+.7,w-1.4,h-1.4)}for(let i=0;i<4000;i++){g.globalAlpha=.03;g.fillStyle=i&1?'#000':'#fff';g.fillRect(hs()*512,hs()*512,2,2)}g.globalAlpha=1}));
add('wtile',S({roughness:.32,map:tiles([216,210,200],'#b4ada1',256,128,5)}),2.4);add('wfloor',S({roughness:.38,map:tiles([122,122,120],'#646462',128,128,8)}),2.4);add('wquartz',S({color:0xf3f0ea,roughness:.22}));add('wgran',S({color:0x1d1f20,roughness:.35}));add('wgrey',S({color:0x8b9198,roughness:.5}));add('wdoor',S({color:0x7d848c,roughness:.45}));add('wbasin',S({color:0xe2ded6,roughness:.2,side:2}));
add('clouv',S({color:0xcfccc4,roughness:.6}));add('cbench',S({color:0xcdb999}),2,['sand',{k:.4}]);add('cgroove',S({color:0x7f7a70}));add('cbinb',S({color:0x27318f,roughness:.5}));add('cbing',S({color:0x17603a,roughness:.5}));add('cstl',S({color:0xb8babb,roughness:.35,metalness:.6}));add('cperf',S({color:0x3c3f42,roughness:.5,metalness:.4}));
for(const[k,c]of[['pcan',0x3f7026],['pcan2',0x5c8c35],['pleaf',0x44682c],['pphi',0x355f2b],['ppal',0x4b7a33],['pred',0x8c1c38],['pbrz',0x5b3a20],['pstem',0x6c7a45]])add(k,S({color:c,side:2,roughness:.6}));

/* ---------- wall of the teaching rooms along the court: pale board-marked concrete with two joints, three bays with glass doors under tall louvres ---------- */
const N1=edge(NORTH[0],[30.4,13.39]),nd=u=>(u-.8)*N1.l/29.6,q=(E,d,v,z)=>[...E.at(d,v),z];
const BAY=[[.3,2.9],[12.2,15.1],[22.8,28]].map(a=>a.map(nd));{let a=0;for(const[s,e]of[...BAY,[N1.l,0]]){if(s-a>.05){wall(N1,'cboard',a,s,[],0,.2,'dwall');for(const z of[2.5,5])if(lid(N1,s)>z+.3)b.b(N1,'cgroove',a,s,-.012,.01,z-.02,z+.02)}a=e}}
for(const[i,[s,e]]of BAY.entries()){const E=N1,top=d=>lid(E,d),w=Math.min(2.1,e-s-.1),c=i?s+.1+w/2:(s+e)/2;
 b.q('dback',q(E,s,.15,0),q(E,e,.15,0),q(E,e,.15,top(e)),q(E,s,.15,top(s)));for(const d of[s,e-.12])b.b(E,'cboard',d,d+.12,.0,.2,0,top(d+.12));b.sb(E,s,e,.05,.2,0,4.2);
 for(const d of[c-w/2,c+w/2,...(e-c>w/2+1?[c+w/2+(e-c-w/2)/2,e-.14]:[])])b.b(E,'dalu',d-.035,d+.035,.03,.13,0,top(d+.04)-.02);b.b(E,'dalu',s+.12,e-.12,.03,.13,2.42,2.52);
 for(const k of[-1,1]){const x0=c+(k<0?-.88:.02),x1=x0+.86;for(const[u0,u1,z0,z1]of[[x0,x0+.07,.02,2.4],[x1-.07,x1,.02,2.4],[x0,x1,.02,.14],[x0,x1,2.3,2.4]])b.b(E,'dalu',u0,u1,.05,.1,z0,z1);b.b(E,'hsteel',c+k*.11-.018,c+k*.11+.018,-.05,-.015,.7,1.75);for(const z of[.85,1.6])b.b(E,'hsteel',c+k*.11-.01,c+k*.11+.01,-.03,.06,z,z+.02);if(k>0)hexa(E,c+.5,1.55,.04,.15)}
 for(let z=2.6;z<top(c+w/2)-.12;z+=.115)b.b(E,'clouv',c-w/2+.04,c+w/2-.04,.035,.09,z,z+.075)}
/* plaza side: red panels behind white columns */
const NW=edge(NORTH[5],NORTH[0]);wall(NW,'dband',0,NW.l,[],0,.2,'ddark');for(const v of[43,35.4,27.2,22.65]){b.bs(F,'dcol',-.05,.79,v-.5,v+.5,0,deck(.4)-.4);b.b(F,'cbench',-.11,.8,v-.56,v+.56,0,.11)}
/* rooms behind (closed) */
{const w=NORTH[5][1]-.2;b.so(F,[[1,22.3],[30.3,13.7],[33.2,14.95],[33.2,34.6],[1,w]],0,3.3);b.so(F,[[35.8,24.5],[44.65,24.5],[44.65,31.4],[35.8,33.8]],0,3.3);b.so(F,[[52.45,19.3],[54.6,18.7],[64.9,15.3],[64.9,26.3],[52.45,29.6]],0,3.3)}
/* ---------- covered walk: one free column with its beams, post and pipes at the plaza corner, bin, gratings, benches ---------- */
b.bs(F,'dcol',9.62,10.28,11.05,12.25,0,deck(10)-.4);b.b(F,'cbench',9.57,10.33,11,12.3,0,.1);for(const[a,e]of[[.3,3.5],[3.5,6.8],[6.8,10.28]])b.b(F,'dsoff',a,e,11.35,11.95,deck(e)-1.3,deck(e)-.38);b.b(F,'dsoff',9.75,10.15,P.QV(10)+.2,11.1,deck(10)-1.3,deck(10)-.38);
b.bs(F,'dcol',.02,.66,.36,1.35,0,deck(.7)-.4);for(const u of[.14,.32,.5])tube('dpipe',p3(u,1.45,.3),p3(u,1.45,8),.045,8);b.bs(F,'dbox',.02,.62,1.6,2.35,.1,1.75);b.b(F,'dalu',.0,.64,1.58,2.37,1.75,1.8);for(const z of[.35,.9])for(let k=0;k<5;k++)b.b(F,'dlouv',-.0,.02,1.72,2.23,z+k*.07,z+k*.07+.025);
for(const[u,v]of[[6,10.86],[-3.4,38.6],[-5.6,27]]){b.b(F,'hblk',u-.27,u+.27,v-.13,v+.13,0,.008);for(let k=0;k<9;k++)b.b(F,'cstl',u-.24+k*.055,u-.215+k*.055,v-.11,v+.11,.008,.012)}
for(const[u0,u1,v0,v1]of[[8.95,9.6,15.25,18.1],[12.05,12.75,11.65,13.55],[14.6,16.6,16,16.55]]){const t=v1-v0>u1-u0,l=t?v1-v0:u1-u0,w=t?u1-u0:v1-v0;PROP.at(F,'S5',(u0+u1)/2,(v0+v1)/2,t?PI/2:0,{sx:l/1.8,sz:w/.6});b.sb(F,u0,u1,v0,v1,0,.45)}
/* litter bin with two compartments and a steel canopy */
{const E=F.sub(8.75,11.55,-PI/2);/* -v_E looks west to the plaza */b.sb(E,-.54,.54,-.33,.33,0,1.3);for(const[u,c]of[[-.27,'#27318f'],[.27,'#17603a']])PROP.at(E,'W2',u,0,0,{sx:1.06,sz:1.5,col:c});
 const c=(x,y,z)=>[...E.at(x,y),z];for(const[a,e]of[]){const z=x=>1.2+.08*(1-Math.abs(x)/.6);b.q('cstl',c(a,-.4,z(a)),c(e,-.4,z(e)),c(e,.4,z(e)),c(a,.4,z(a)));b.q('cstl',c(a,.4,z(a)-.012),c(e,.4,z(e)-.012),c(e,-.4,z(e)-.012),c(a,-.4,z(a)-.012))}
 const say=(t,bg)=>picture(256,40,g=>{g.fillStyle=bg;g.fillRect(0,0,256,40);g.fillStyle='#fff';g.font='700 23px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,21)});show('cbin1',say('RECYCLABLE WASTE','#27318f'),E,-.5,-.04,.81,.91,-.27);show('cbin2',say('BIODEGRADABLE','#17603a'),E,.04,.5,.81,.91,-.27)}

/* ---------- planting ---------- */
for(const Q of C.BEDS){b.f(F,'hsoil',Q,.012);for(let i=0;i<Q.length;i++){const E=edge(Q[i],Q[(i+1)%Q.length]);b.b(E,'cgroove',0,E.l,-.02,.02,0,.045)}}
const blade=(m,o,a,l,w,z,up,dr,n=5,f=[.3,.82,1,.88,.52,.03])=>{const c=Math.cos(a),s=Math.sin(a),pt=i=>{const t=i/n,r=l*t*(1-.15*t),h=z+l*(up*t-dr*t*t),e=w/2*f[i];return[[o[0]+c*r+s*e,o[1]+s*r-c*e,h],[o[0]+c*r-s*e,o[1]+s*r+c*e,h]]};for(let i=0;i<n;i++){const A=pt(i),E=pt(i+1);b.q(m,A[0],A[1],E[1],E[0])}};
const stem=(m,o,z0,z1,r=.012)=>b.cyl(frame(o[0],o[1],0),m,0,0,r,r*.7,z0,z1,4,false);
/* broad upright leaves, about a metre high */
const canna=(u,v,h)=>{const o=F.at(u,v),k=hs()*6;stem('pstem',o,0,h*.7);for(let i=0;i<7;i++){const t=i/6;blade(i%3?'pcan':'pcan2',o,k+i*2.4,h*(.5-.12*t),.15+.04*hs(),h*(.12+.55*t),1.25+.7*t,.75-.35*t)}};
/* deeply cut leaves on long arching stalks */
const philo=(u,v,k)=>{const o=F.at(u,v),a0=hs()*6;for(let i=0;i<11;i++){const a=a0+i*2.4,l=k*(.55+.1*(i%5)),c=Math.cos(a),s=Math.sin(a),H=k*(1.02-.07*(i%5)),t=[o[0]+c*l,o[1]+s*l,H];tube('pstem',[o[0],o[1],.05],[o[0]+c*l*.6,o[1]+s*l*.6,H*.85],.012,3);tube('pstem',[o[0]+c*l*.6,o[1]+s*l*.6,H*.85],t,.01,3);for(let j=-3;j<=3;j++)blade('pphi',t,a+j*.42,k*(.42-.045*Math.abs(j)),.085*k+.02,H,.05-.03*Math.abs(j),.55,2,[.5,1,.1])}};
const cordy=(u,v,h)=>{const o=F.at(u,v);stem('pbrz',o,0,h*.45,.02);for(let i=0;i<20;i++)blade(i%4?'pred':'pbrz',o,i*2.4,h*(.38+.08*(i%4)),.075,h*(.2+.02*i),1.5-.05*(i%5),.7)};
const palm=(u,v,h)=>{const o=F.at(u,v);b.cyl(F,'pstem',u,v,.05,.035,0,h*.55,7,false);for(let i=0;i<9;i++){const a=i*2.4+u,c=Math.cos(a),s=Math.sin(a),l=h*(.36+.05*(i%3)),pt=t=>[o[0]+c*l*t,o[1]+s*l*t,h*.55+l*(1.15*t-.85*t*t)+i%3*.08];tube('pstem',pt(0),pt(.5),.012,3);tube('pstem',pt(.5),pt(1),.008,3);for(let j=2;j<11;j++){const t=j/10,p=pt(t),w=l*.42*Math.sin(Math.min(1,t*1.25)*PI*.62);for(const e of[-1,1])blade('ppal',p,a+e*(1.15-.35*t),w,.085,p[2],.18,.55,2,[.6,1,.45])}}};
const inB=(Q,u,v,m=.18)=>{const t=(x,y)=>{let r=false;for(let i=0,j=Q.length-1;i<Q.length;j=i++){const a=Q[i],e=Q[j];if((a[1]>y)!==(e[1]>y)&&x<(e[0]-a[0])*(y-a[1])/(e[1]-a[1])+a[0])r=!r}return r};return t(u-m,v)&&t(u+m,v)&&t(u,v-m)&&t(u,v+m)};
{const[A,E]=C.BEDS;for(let u=6.7;u<8.8;u+=.42)for(let v=14.9;v<19.3;v+=.4){const x=u+(hs()-.5)*.2,y=v+(hs()-.5)*.2;if(inB(A,x,y))canna(x,y,.75+hs()*.4)}
 for(const[u,v,k]of[[7.6,15.1,1.15],[6.85,18.9,.95],[8.3,16.9,.8],[13.5,11.5,1.2],[15.2,11.4,1.05],[17.2,10.5,1.2],[18.4,10.6,1],[13.4,15.2,.9],[21.7,11.7,1],[18.5,14.4,.9]])philo(u,v,k);
 for(let u=13.2;u<22.3;u+=.6)for(let v=10.3;v<15.6;v+=.62){const x=u+(hs()-.5)*.35,y=v+(hs()-.5)*.35;if(hs()<.72&&inB(E,x,y))canna(x,y,.5+hs()*.45)}
 for(const[u,v,h]of[[8.55,15.1,1],[13.3,12.4,1.45],[16.4,12.1,1.3],[19.7,11.8,1.3],[15.2,14.9,1.2],[8.4,18.2,.9]])cordy(u,v,h);for(const[u,v,h]of[[14.1,13.7,2.9],[17.1,13.3,3.1],[13.9,11.9,2.2],[20.1,12.3,2.7]])palm(u,v,h);
 for(const[Q,x0,x1,y0,y1]of[[A,6.5,7.6,14.8,19.2],[E,13,14.6,11,15.6]])b.sb(F,x0,x1,y0,y1,0,.0)}
/* slim tree with open tiers of small leaves */
{const o=F.at(20.7,13),V=(a,r,z)=>[o[0]+Math.cos(a)*r,o[1]+Math.sin(a)*r,z];let q0=[...o,0];const T=[[0,0],[.06,1.6],[-.04,3.2],[.08,4.8],[0,6.3],[.05,7.9]];for(let i=1;i<T.length;i++){const e=[o[0]+T[i][0],o[1]+T[i][0]*.6,T[i][1]];tube('pbrz',q0,e,.085-.013*i,7);q0=e}
 const leaves=(c,r,n)=>{for(let i=0;i<n;i++){const a=hs()*6.283,d=Math.sqrt(hs())*r;blade(i%4?'pleaf':'pcan2',[c[0]+Math.cos(a)*d,c[1]+Math.sin(a)*d],a+hs()*2-1,.17+.1*hs(),.085,c[2]+(hs()-.45)*.42+(r-d)*.18,.1,.65,2,[.35,1,.05])}};
 [[3.3,2.3,4],[4.6,2.1,5],[5.7,1.8,5],[6.7,1.35,5],[7.6,.8,4]].forEach(([z,l,n],t)=>{for(let i=0;i<n;i++){const a=t*1.1+i*6.283/n+(hs()-.5)*.5,k=l*(.75+.4*hs()),m=V(a,k*.5,z+k*.2),e=V(a+.12,k,z+k*.3);tube('pbrz',V(a,.02,z-.1),m,.028,5);tube('pbrz',m,e,.016,4);leaves(m,.42,34);leaves(e,.62,70);const w=V(a+.42,k*.82,z+k*.34);tube('pbrz',m,w,.013,4);leaves(w,.5,48);const x=V(a-.4,k*.8,z+k*.26);tube('pbrz',m,x,.013,4);leaves(x,.48,44)}});leaves([o[0]+.05,o[1],8.05],.4,60);b.sb(F,20.6,20.8,12.9,13.1,0,3)}
/* strap plants in the slab at the foot of the CSED column, clip 10 */
b.bs(F,'dcol',-13.7,-12.8,16.9,17.8,0,8.1);b.f(F,'hsoil',[[-13,17.8],[-12.2,17.8],[-12.2,18.7],[-13,18.7]],.02);R.plant(-12.5,18.1,.02,.6,7);R.plant(-12.75,18.4,.02,.45,6);

/* ---------- mouth of the passage in the corner ---------- */
{const M=edge([30.4,13.39],[33.4,12.49]),z=2.7;b.q('cboard',q(M,0,0,z),q(M,M.l,0,z),q(M,M.l,0,lid(M,M.l)),q(M,0,0,lid(M,0)));const T=edge([30.4,13.39],[33.4,14.65]);wall(T,'cboard',0,T.l,[],0,.2,'dwall')}
b.done().put(root,W0,{n:'planted court'});

/* ================= washroom ================= */
b=new B();const rw=new THREE.Group();rw.name='washroom';world.add(rw);const K=kit(b),H=2.7;
const ew=K.edge,tw=(p,e,holes=[],t=.16,m='wtile',h=H)=>{const E=ew(p,e);for(const[a,c,z0,z1]of LC.pieces(E.l,0,h,holes)){b.b(E,m,a,c,-t/2,t/2,z0,z1);b.sb(E,a,c,-t/2,t/2,z0,z1)}return E};
/* passage from the corner to the north side */
tw([33.4,14.65],[33.4,33.9]);tw([33.4,33.9],[35.65,33.9]);{const E=F.sub(34.5,33.8);K.door(E,0,.8,'dback',2.12)}
const CE=tw([35.65,13.3],[35.65,33.9],[[2.95,.8,0,2.25],[19.3,.5,0,2.15]]);
b.f(F,'dceil',[[30.4,13.4],[33.4,12.4],[35.7,13.3],[35.7,33.9],[33.3,33.9],[33.3,14.65]],H,false);b.f(F,'wfloor',[[33.4,14.7],[33.4,13],[35.65,13.3],[35.65,33.9],[33.4,33.9]],.04);
{const E=CE,X=E.sub(19.3,0,PI);b.b(X,'wdoor',-.5,.5,-.03,.02,.02,2.13);b.b(X,'hsteel',.36,.42,-.09,-.03,.95,1.1);
 const sym=(t,w)=>picture(256,256,g=>{g.fillStyle='#24303c';g.fillRect(0,0,256,256);g.fillStyle='#f3f1ea';g.beginPath();g.arc(128,52,20,0,7);g.fill();g.beginPath();if(w){g.moveTo(128,76);g.lineTo(172,160);g.lineTo(84,160)}else g.rect(100,78,56,84);g.fill();g.fillRect(106,156,18,50);g.fillRect(132,156,18,50);g.font='600 30px Arial';g.textAlign='center';g.fillText(t,128,242)}),Y=E.sub(0,0,PI);
 /* signs on the passage side */const G=ew([35.57,33.9],[35.57,13.3]);K.show('wsm',sym('MEN',0),G,G.l-1.75,G.l-1.4,1.5,1.85,-.012);K.show('wsw',sym('WOMEN',1),G,G.l-18.4,G.l-18.05,1.5,1.85,-.012);void Y}
/* lobby */
tw([35.65,17.3],[37.73,17.3]);tw([35.65,14.85],[37.73,14.85]);tw([37.65,14.0],[37.65,17.3],[[2.45,.55,0,2.2]]);
/* back wall of the lounge, tiled on this side */
const N2=ew([52.3,n2(52.3)],[35.65,n2(35.65)]);b.w(N2,'wtile',0,N2.l,0,H,-.012);
/* bays: walls with broad ends */
tw([35.65,24.35],[44.8,24.35]);const ST=[37.85,40.15,42.5];for(const u of ST){tw([u,18.4],[u,24.35]);tw([u-.68,18.35],[u+.68,18.35],[],.2)}
tw([44.8,19.05],[44.8,31.2]);tw([44.15,19],[45.45,19],[],.2);tw([44.8,n2(44.8)],[44.8,17.3]);tw([52.3,19.1],[52.3,29.2]);tw([44.8,31.2],[52.3,29.2]);
const ROOM=[[35.65,13.3],[52.3,19.15],[52.3,29.2],[44.8,31.2],[44.8,24.35],[35.65,24.35]];b.f(F,'dceil',ROOM,H,false);b.f(F,'wfloor',ROOM,.038);b.f(F,'ddark',[...ROOM,].concat([[35.65,33.9],[33.4,33.9],[33.4,14.65]]),H+.15);
/* urinals with black granite screens, on the right hand of E */
const row=(p,e)=>{const E=ew(p,e),n=Math.floor(E.l/.72),o=(E.l-n*.72)/2,PR=[[.27,.4],[.25,.62],[.33,.86],[.44,1.03],[.44,1.3]];b.b(E,'wtile',0,E.l,-.07,0,0,.34);
 for(let i=0;i<=n;i++){const d=o+i*.72;if(i<n){const c=d+.36;b.prop('X09',E,c,-.23,.16,0,{in:1,sx:1.2,sy:1,sz:1});if(i%2)b.cyl(E,'hsteel',c,-.62,.06,.06,.038,.043,8)}}b.sb(E,0,E.l,-.4,0,0,1.3)};
row([35.73,17.9],[35.73,24.2]);for(const u of ST){row([u-.08,24.2],[u-.08,18.5]);row([u+.08,18.5],[u+.08,24.2])}row([44.72,24.2],[44.72,19.2]);
/* row of basins under one long mirror */
const CT=ew([44.72,n2(44.72)],[38.35,n2(38.35)]),nb=Math.floor((CT.l-.2)/.61),bx=i=>.1+(CT.l-.2)*(i+.5)/nb,HO=[...Array(nb)].map((_,i)=>[[bx(i)-.21,-.46],[bx(i)+.21,-.46],[bx(i)+.21,-.17],[bx(i)-.21,-.17]]);
b.f(CT,'wquartz',[[0,-.62],[CT.l,-.62],[CT.l,-.012],[0,-.012]],.86,true,HO);b.b(CT,'wquartz',0,CT.l,-.62,-.6,.66,.859);b.b(CT,'wquartz',CT.l-.02,CT.l,-.62,0,.66,.859);b.b(CT,'wquartz',0,CT.l,-.045,-.015,.86,1);b.sb(CT,0,CT.l,-.62,0,0,.9);
for(let i=0;i<nb;i++){const c=bx(i),p=(x,y,z)=>[...CT.at(c+x,y),z],a=.21,z0=.74;b.q('wbasin',p(-a,-.46,.86),p(a,-.46,.86),p(a-.03,-.43,z0),p(-a+.03,-.43,z0));b.q('wbasin',p(a,-.46,.86),p(a,-.17,.86),p(a-.03,-.2,z0),p(a-.03,-.43,z0));b.q('wbasin',p(a,-.17,.86),p(-a,-.17,.86),p(-a+.03,-.2,z0),p(a-.03,-.2,z0));b.q('wbasin',p(-a,-.17,.86),p(-a,-.46,.86),p(-a+.03,-.43,z0),p(-a+.03,-.2,z0));b.q('wbasin',p(-a+.03,-.43,z0),p(a-.03,-.43,z0),p(a-.03,-.2,z0),p(-a+.03,-.2,z0));b.cyl(CT,'hsteel',c,-.31,.02,.02,z0,z0+.004,8);
 b.b(CT,'hsteel',c-.02,c+.02,-.13,-.09,.86,1.03);b.b(CT,'hsteel',c-.017,c+.017,-.27,-.09,.99,1.015);b.b(CT,'hsteel',c-.016,c+.016,-.17,-.08,1.045,1.056)}
b.b(CT,'dceil',0,CT.l,-.1,-.012,2.45,H);for(let d=1.2;d<CT.l;d+=1.2)b.b(CT,'cgroove',d-.003,d+.003,-.0365,-.035,1,2.45);
/* second room: grey cubicles */
const cub=(p,e,dep,side)=>{const E=ew(p,e),n=Math.floor(E.l/.94),w=E.l/n;for(let i=0;i<=n;i++)b.b(E,'wgrey',Math.max(0,i*w-.012),Math.min(E.l,i*w+.012),0,dep,.14,2.05);for(let i=0;i<n;i++){b.b(E,'wgrey',i*w,i*w+.13,-.012,.012,.14,2.05);b.b(E,'wgrey',(i+1)*w-.13,(i+1)*w,-.012,.012,.14,2.05);b.b(E,'wdoor',i*w+.135,(i+1)*w-.135,-.022,.0,.16,2.03);b.b(E,'hsteel',(i+1)*w-.2,(i+1)*w-.17,-.06,-.022,1,1.03);for(const d of[i*w+.06])b.b(E,'hsteel',d-.015,d+.015,-.01,.01,0,.14)}b.b(E,'cstl',0,E.l,-.02,.02,2.05,2.09);b.sb(E,0,E.l,0,dep,0,2.05);void side};
cub([50.75,28.6],[50.75,18.75],1.47);cub([46.35,28.3],[46.35,21],1.4);cub([49.15,21],[49.15,28.3],1.4);
/* ceiling: round lamps, vents, sprinklers */
const lampP=[];for(const u of[36.8,39,41.3,43.65])for(const v of[19.4,21.4,23.3])lampP.push([u,v]);for(let u=38.6;u<44.6;u+=1.15)lampP.push([u,n2(u)+1.35]);for(const u of[45.6,49.95])for(let v=20;v<29;v+=1.9)lampP.push([u,v]);for(let v=16;v<33.5;v+=2.6)lampP.push([34.5,v]);lampP.push([36.65,16.1],[33,13.6]);
for(const[u,v]of lampP){b.cyl(F,'hblk',u,v,.125,.125,H-.006,H-.004,14,false);const n=14,p=i=>p3(u+Math.cos(i/n*2*PI)*.11,v+Math.sin(i/n*2*PI)*.11,H-.008);for(let i=0;i<n;i++)b.q('dlit',p3(u,v,H-.008),p(i+1),p(i+.5),p(i))}
for(let u=39.2;u<44;u+=2.3){const v=n2(u)+2.1;b.b(F,'dbox',u-.17,u+.17,v-.17,v+.17,H-.02,H);for(let k=0;k<4;k++)b.b(F,'dlouv',u-.13,u+.13,v-.12+k*.07,v-.09+k*.07,H-.024,H-.02);b.cyl(F,'hsteel',u+1.1,v,.012,.03,H-.06,H,6)}
b.done().put(rw,W0,{n:'washroom'});

{const d=LC.day;LC.day=(a,n)=>{d(a,n);for(const[k,e]of[['wtile',.2],['wfloor',.16]]){const m=MT[k][0];m.emissive.set(0xffe2bd);m.emissiveMap=m.map;m.emissiveIntensity=e*n}}}
/* mirror: only this room is drawn a second time, and only while somebody stands in it */
{const L=5,rt=new THREE.WebGLRenderTarget(ctx.mobile?512:1024,ctx.mobile?288:576,{type:THREE.HalfFloatType}),vc=new THREE.PerspectiveCamera(),U={t:{value:rt.texture},m:{value:new THREE.Matrix4()},k:{value:0}};vc.layers.set(L);
 const mat=new THREE.ShaderMaterial({uniforms:U,vertexShader:'uniform mat4 m;varying vec4 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=m*p;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'uniform sampler2D t;uniform float k;varying vec4 w;void main(){vec3 c=k>.5?texture2DProj(t,w).rgb*vec3(.9,.92,.91):vec3(.34,.32,.29);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});mat.name='washroom mirror';
 const G=new THREE.BufferGeometry(),v=(d,z)=>{const a=CT.at(d,-.035);return[a[0],z,-a[1]]},A=v(0,1),Bq=v(CT.l,1),Cq=v(CT.l,2.45),Dq=v(0,2.45);G.setAttribute('position',new THREE.Float32BufferAttribute([A,Bq,Cq,A,Cq,Dq].flat(),3));const mir=new THREE.Mesh(G,mat);mir.name='washroom mirror';rw.add(mir);rw.traverse(o=>{if(o!==mir)o.layers.enable(L)});
 const n=new THREE.Vector3().subVectors(new THREE.Vector3(...Bq),new THREE.Vector3(...A)).cross(new THREE.Vector3(0,1,0)).normalize(),O=new THREE.Vector3(...A),e=new THREE.Vector3(),d=new THREE.Vector3(),up=new THREE.Vector3(),t=new THREE.Vector3(),flip=(x)=>x.addScaledVector(n,-2*x.dot(n)),poly=C.WASH.map(p=>F.at(...p)),inP=(x,y)=>{let r=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],c=poly[j];if((a[1]>y)!==(c[1]>y)&&x<(c[0]-a[0])*(y-a[1])/(c[1]-a[1])+a[0])r=!r}return r};let lit=0;
 const old=LC.mirror;LC.mirror=cam=>{old(cam);U.k.value=0;e.setFromMatrixPosition(cam.matrixWorld);if(e.y>3.2||!inP(e.x,-e.z)||t.subVectors(e,O).dot(n)<.02)return;if(!lit++)scene.traverse(o=>{if(o.isLight)o.layers.enable(L)});
  const far=t.subVectors(e,O).dot(n);d.set(0,0,-1).transformDirection(cam.matrixWorld);up.set(0,1,0).transformDirection(cam.matrixWorld);vc.position.copy(e).addScaledVector(n,-2*far);flip(d);flip(up);vc.up.copy(up);vc.lookAt(t.copy(vc.position).add(d));vc.near=cam.near;vc.far=60;vc.updateMatrixWorld();vc.matrixWorldInverse.copy(vc.matrixWorld).invert();vc.projectionMatrix.copy(cam.projectionMatrix);vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert();
  U.m.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);const R=renderer,au=R.shadowMap.autoUpdate,o=R.getRenderTarget();R.shadowMap.autoUpdate=false;mir.visible=false;R.setRenderTarget(rt);R.clear();R.render(scene,vc);R.setRenderTarget(o);mir.visible=true;R.shadowMap.autoUpdate=au;U.k.value=1}}

/* ---------- names, room light, places ---------- */
LC.wash=C.WASH.map(p=>F.at(...p));LC.washName=(x,y)=>['Washroom',F.inv(x,y)[0]<35.65?'Passage by the planted court':'Beside the Faculty Club Lounge'];LC.lights.push({wash:1,h:2.4,night:3,p:[[34.5,17],[36.9,21],[39,20.5],[41.3,17.6],[43.6,21],[48,20.2]].map(p=>F.at(...p))});
const note=(Q,n,t)=>ctx.solid(Q.map(p=>F.at(...p)),[],0,.02,n,{ghost:true,l:1,note:t});note([[.9,1.5],[16.9,7],[33.3,12.6],[30.4,13.4],[.9,21.9]],'Planted court','Between the Faculty Club Lounge and the teaching rooms');
pl('Planted court by the Faculty Club Lounge',W0,F.at(-.4,19),F.at(16,11.6));pl('Way in from CSED to the waterbody',W0,F.at(-4,46),F.at(-9,20));pl('Washroom by the Faculty Club Lounge: entrance',W0,F.at(27,12.1),F.at(34.4,16));pl('Washroom: basins',W0,F.at(38.5,16.6),F.at(44.6,17.9),0,{in:1});pl('Washroom: urinals',W0,F.at(39.2,17.1),F.at(39.1,24),0,{in:1});
};
