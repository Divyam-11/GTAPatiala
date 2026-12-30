/* COS complex and the Open Air Theatre, one joined structure. Metres, x east, y north, z up.
   Everything is measured from one source, the satellite view, so theatre and shops meet without a gap.
     COS follows one circle (centre C0): rooms r 149.6 to 157.4, corridor to 161.2, roof edge 163.3; angles 211.2 (west end) to 250.5 (east end).
     Upper level Z1: walkway behind the main bank, two upper banks up to the COS rooms, two covered frames, planted court, third bank and terrace.
     Main bank: 13 rows drawn between its real front and back curves, which do not share a centre.
   Sources (looked at, nothing copied)
     Layout and lengths: satellite view, December 2026. Roof, court, ramps, open east side, fins at both ends of the stage: drone clips of 3 May 2026 and 28 September 2026.
     The pale metal roof over the west half is in the September 2026 clip only, so it is the newest state.
     Walkway, rails, brick rooms with high windows, corridor with bench, stair under the frame: visitors' clips of January and August 2022, June 2025, February 2026.
   Estimated: storey heights, stair and court link on the ground floor, rooms behind the brick wall, backstage. */
(()=>{
const D=Math.PI/180,C0=[-247,83.8],Z1=3.6,ZR=6.75,TP=7.05,A0=211.2,A1=250.5;
const arc=(c,r,a0,a1,n)=>[...Array(n+1)].map((_,i)=>{const a=(a0+(a1-a0)*i/n)*D;return[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r]});
const pt=(r,a)=>[C0[0]+Math.cos(a*D)*r,C0[1]+Math.sin(a*D)*r],n0=(a,b)=>Math.max(1,Math.ceil(Math.abs(b-a)/1.5)),line=(r,a,b)=>arc(C0,r,a,b,n0(a,b)),sec=(r0,r1,a,b)=>[...line(r1,a,b),...line(r0,b,a)];
/* main bank: front curve I (by the stage), back curve O (at the walkway) */
const N=30,I=arc([-310.5,56.6],57.2,221.1,279,N),O=arc([-309.4,31.4],58.4,201.9,281.7,N);
const COURT=[[-318.9,-29.8],[-298.2,-29.4],[-297.5,-36],[-298.3,-40.2],[-317.6,-34.2]];
const EAST=[[-288,-26.3],[-288.2,-33],[-291.7,-33],[-292.5,-36],[-294.2,-42],[-300.2,-65.2]];
const UP=[...O,...EAST,...line(161.2,A1-.1,A0),pt(141,A0),[-366.5,12.6],[-364.6,10.4]];
/* outer ramp round the west end, down to the back of the stage */
const RAMP=[[-383.2,1.3],[-386,6.5],[-385.5,11.5],[-381,15],[-374.5,16],[-368,17.8],[-361,23.4],[-354,29.6],[-349,37]];
const BEDS=[[[-367,-37.6],[-364,-37.4],[-358.6,-45.6],[-347,-53.6],[-346,-57],[-350,-62],[-357.5,-55],[-363,-47]],[[-347,-63.5],[-342.5,-59.6],[-336.5,-60.8],[-332,-65.6],[-326.5,-69.6],[-320,-73.4],[-329,-73],[-339,-69.4]],[[-380.5,-29.5],[-376.5,-29.5],[-374.5,-41],[-369.6,-50],[-376,-56],[-379.4,-50],[-381,-41]],[[-373,-58.6],[-367,-54.6],[-365.6,-58.6],[-362,-57.8],[-357,-67],[-352,-74],[-358.5,-71],[-366,-65.4]]];
const PLAZA=[...line(161.2,A0,A1-.1),[-300.2,-65.2],[-294.2,-42],[-292,-34],[-287.2,-72.2],[-283.6,-73.4],[-311.5,-76.6],[-332,-79.8],[-347,-81],[-363,-75.4],[-374.8,-65],[-380.4,-54],[-383.4,-37],[-385.4,-23],[-390.4,-8],[-391,-1]];
window.OAT_PLAN={C0,Z1,ZR,TP,A0,A1,arc,pt,line,sec,N,I,O,COURT,UP,RAMP,BEDS,PLAZA,S:[[-324,24.3],-.401],
 outline:[...line(161.6,A0,A1),...line(157.5,A1,240.6),...line(149.6,240.6,A0)],
 footprint:[...I.slice().reverse(),[-364.6,10.4],[-366.5,12.6],...line(162.5,A0,A1),[-283,-72.4],[-287.8,-26],[-297.5,-26],[-301.5,0]],
 all:[[-392,-2],[-391,14],[-383,20],[-372,21],[-356,34],[-350,42],[-338,43],[-306,30],[-296,8],[-281,-24],[-279,-74],[-300,-80],...line(170,A1,A0)],
 front:PLAZA,
 /* date palms with shaggy trunks on the front, built in sportsroad.js: [x, y, height] */DATE:[[-376.5,-46,6.4],[-370.5,-56.5,3.6],[-361,-66,6.8],[-359,-50.5,4],[-350.5,-57.5,5.2],[-338,-66,6],[-331.5,-70.5,3.8]],
 palms:[[-397.6,34.7,0.62,0],[-389.6,45.9,0.55,0],[-380.0,44.3,0.7,0],[-359.2,35.5,0.62,0],[-354.4,41.9,0.55,0],[-377.6,24.3,0.7,0],[-346.4,47.5,0.62,0],[-335.2,45.9,0.55,0],[-399.2,24.3,0.7,0],[-388.0,29.9,0.62,0],[-369.6,45.9,0.55,0],[-368.0,31.5,0.7,0],[-296.0,32.3,0.62,0],[-292.0,42.7,0.55,0],[-304.0,45.9,0.7,0],[-289.6,24.3,0.62,0],[-317.6,48.3,0.55,0]]};
})();

window.OATB=api=>{const P=window.OAT_PLAN,{Z1,ZR,TP,A0,A1,pt,line,sec,N,I,O,COURT,UP,RAMP,BEDS}=P,{U,root,F0,V,mkT,label,words,LC}=api,{B,frame,RC,FN,h2,pl,zone}=U,PI=Math.PI,H2=PI/2,W0=mkT([0,0],0);
const lp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],hyp=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),fab=(a,b)=>frame(a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0])),cr=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
/* chord of the COS circle; out: wall seen from the shops' side, else seen from the theatre */
const seg=(r,a,b,out)=>{const p=pt(r,out?a:b),q=pt(r,out?b:a);return[fab(p,q),hyp(p,q)]},each=(a,b,w,f)=>{const n=Math.max(1,Math.round((b-a)/w));for(let i=0;i<n;i++)f(a+(b-a)*i/n,a+(b-a)*(i+1)/n,i)};
const wallR=(b,m,r,a,c,z0,z1,out)=>each(a,c,1.5,(x,y)=>{const[E,l]=seg(r,x,y,out);b.w(E,m,0,l,z0,z1)});
/* brown pipe rail: posts and three bars */
const pipe=(b,E,u0,u1,z,v=0,o=1)=>{const l=u1-u0,n=Math.max(1,Math.round(l/1.9));for(let i=0;i<=n;i++){const u=u0+l*i/n;b.b(E,'hpipe',u-.03,u+.03,v-.03,v+.03,z,z+1)}for(const h of[.38,.68,.97])b.b(E,'hpipe',u0,u1,v-.028,v+.028,z+h,z+h+.055);if(o)b.sb(E,u0,u1,v-.08,v+.08,z,z+1.05)};
/* vertical faces of a closed outline, seen from outside (anticlockwise outline) */
const skirt=(b,m,Q,z0,z1)=>Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length];b.q(m,[...p,z0],[...q,z0],[...q,z1],[...p,z1])});
const b=new B(),g=new B();/* orange-red brick of the shop front: user's clips 27 and 28, December 2026 */if(!U.MT.cbrk){U.MT.cbrk=[U.MT.hbrick[0].clone(),...U.MT.hbrick.slice(1)];U.MT.cbrk[0].color.set(0xd07a58);LC.scan.cbrk=['brick',{k:.8,wall:1}]}

/* ---------- main bank ---------- */
const R=13,DZ=Z1/R,zAt=(A,Z,n,z0,dz)=>(x,y)=>{const p=[x,y];for(let j=0;j<A.length-1;j++){if(cr(A[j],Z[j],p)*cr(A[j+1],Z[j+1],p)>0)continue;let lo=-.3,hi=1.3;const s0=cr(lp(A[j],Z[j],0),lp(A[j+1],Z[j+1],0),p),s1=cr(lp(A[j],Z[j],1),lp(A[j+1],Z[j+1],1),p);if(s0*s1>0&&Math.abs(s0)<Math.abs(s1))return z0;if(s0*s1>0)return z0+n*dz;for(let i=0;i<12;i++){const m=(lo+hi)/2,c=cr(lp(A[j],Z[j],m),lp(A[j+1],Z[j+1],m),p);if(c*s1>0)hi=m;else lo=m}const s=(lo+hi)/2;return s<0?z0:z0+Math.min(n,Math.floor(s*n+1e-6)+1)*dz}return z0};
const bank=(A,Z,n,z0,dz,nose=.1)=>{for(let k=0;k<n;k++){const s=k/n,e=(k+1)/n,z=z0+(k+1)*dz;for(let j=0;j<A.length-1;j++){const a=lp(A[j],Z[j],s),c=lp(A[j+1],Z[j+1],s),d=lp(A[j+1],Z[j+1],e),f=lp(A[j],Z[j],e),w=Math.min(.5,nose/hyp(a,f)),a2=lp(a,f,w),c2=lp(c,d,w);
  g.q('hreds',[...a2,z],[...f,z],[...d,z],[...c2,z]);g.q('hnose',[...a,z],[...a2,z],[...c2,z],[...c,z]);g.q('hnose',[...c,z-dz],[...a,z-dz],[...a,z],[...c,z])}}};
bank(I,O,R,0,DZ);{const F=zAt(I,O,R,0,DZ);g.so(F0,[...I,...O.slice().reverse()],0,0,{yf:F,t:4})}
/* west end wall; east end stands open below the seats: piers with dark and red bays */
{const a=I[0],c=O[0],E=fab(a,c),l=hyp(a,c);for(let k=0;k<R;k++){const u0=l*k/R,u1=l*(k+1)/R,z=(k+1)*DZ;g.q('hwhite',V(E,u1,0,0),V(E,u0,0,0),V(E,u0,0,z),V(E,u1,0,z));g.bs(E,'hwhite',u0,u1,-.0,.22,z-DZ,z+.3)}}
{const a=O[N],c=I[N],E=fab(a,c),l=hyp(a,c);for(let k=0;k<R;k++){const u0=l*k/R,u1=l*(k+1)/R,z=Z1-k*DZ;g.w(E,'hwhite',u0,u1,0,z);g.bs(E,'hwhite',u0,u1,-.05,.2,z-DZ,z+.3)}for(let u=.9,i=0;u<l*.72;u+=2.3,i++)g.w(E,i%3===1?'hpav3':'hblk',u,u+1.6,.02,Z1*(1-(u+1.6)/l)-.35,-.06)}
/* two pale stair aisles with half steps, rails along the walkway */
const AIS=[1/3,2/3],arcP=(A,t)=>{const x=t*N,i=Math.min(N-1,Math.floor(x));return lp(A[i],A[i+1],x-i)};
for(const t of AIS){const a=arcP(I,t),c=arcP(O,t),E=fab(a,c),w=hyp(a,c)/R;for(let k=0;k<R;k++){const z=(k+1)*DZ;g.b(E,'hpave',k*w-.42,k*w,-.85,.85,z-DZ,z-DZ/2);g.f(E,'hpave',RC(k*w,(k+1)*w-.42,-.85,.85),z+.006)}g.f(E,'hpave',RC(-4.5,-.42,-.85,.85),.075)}
for(const[t0,t1]of[[.0,.315],[.352,.648],[.685,.985]])for(let i=0;i<8;i++){const p=arcP(O,t0+(t1-t0)*i/8),q=arcP(O,t0+(t1-t0)*(i+1)/8);pipe(g,fab(p,q),0,hyp(p,q),Z1,-.12)}

/* ---------- walkway level: slab with the stair well and the planted court cut out ---------- */
const WELL=sec(142.7,152.2,236.5,237.8);
g.f(F0,'hpave',UP,Z1,true,[WELL,COURT]);g.f(F0,'hslab',UP,Z1-.3,false,[WELL,COURT]);g.so(F0,UP,Z1-.3,Z1,{H:[WELL,COURT]});
/* ground floor under it is closed, apart from the entrance passage, the link to the court and the court itself */
const MASS=[...O,...P.UP.slice(N+1,N+7),...line(161.2,A1-.1,238.4),pt(158.6,238.4),pt(158.6,239.4),pt(137.4,239.4),COURT[3],COURT[2],COURT[1],COURT[0],pt(137.4,237.95),pt(142.7,237.95),pt(142.7,236.5),pt(158.6,236.5),pt(158.6,236.9),...line(161.2,236.9,A0),...P.UP.slice(-3)];
g.so(F0,MASS,0,Z1-.3);
{const E0=[...P.UP.slice(N,N+7)];/* east side: shops and open bays on piers */for(let i=0;i<E0.length-1;i++){const p=E0[i],q=E0[i+1],E=fab(q,p),l=hyp(p,q);if(i<3){g.w(E,'hwhite',0,l,0,Z1);continue}const n=Math.max(1,Math.round(l/4.4)),w=l/n;for(let k=0;k<n;k++){g.pic(E,k%3===1?'shutter':'shop',k+1,k*w+.35,(k+1)*w-.35,.02,2.75,.35);g.b(E,k%4===2?'hgran':'hwhite',k*w-.3,k*w+.35,-.12,.4,0,Z1-.35);g.b(E,'hblk',k*w+.35,(k+1)*w-.35,.3,.4,2.75,Z1-.3)}g.b(E,'hwhite',0,l,-.16,.4,Z1-.75,Z1)}
 /* low wall round the terrace edge, open where the east ramp starts */
 for(const[i,o]of[[3,0],[4,0],[5,0]]){const p=E0[i],q=E0[i+1];g.bs(fab(q,p),'hwhite',0,hyp(p,q),0,.22,Z1,Z1+1)}g.bs(fab(E0[1],E0[0]),'hwhite',0,hyp(E0[0],E0[1]),0,.22,Z1,Z1+1);g.bs(fab(E0[2],E0[1]),'hwhite',0,hyp(E0[1],E0[2])-.0,0,.22,Z1,Z1+1);
 g.S.pop();}
/* red sign band at the south-east corner shop */
{const p=pt(161.2,A1-.1),q=[-300.2,-65.2],E=fab(q,[-294.2,-42]);g.b(E,'hchr',.2,8.6,-.24,-.12,2.8,3.4);g.w(fab(p,q),'hbrick',0,hyp(p,q),0,Z1+1);g.bs(fab(p,q),'hwhite',0,hyp(p,q),0,.2,Z1,Z1+1)}
/* court: columns and shade all round, planting on the ground */
COURT.forEach((p,i)=>{const q=COURT[(i+1)%5],E=fab(p,q),l=hyp(p,q),u0=i===4?2.7:0,u1=i===3?l-1.4:l,n=Math.max(1,Math.round((u1-u0)/3.4)),w=(u1-u0)/n;/* seen from inside the court */
 g.w(E,'hblk',u0-(i===4?0:1.3),u1+(i===3?0:1.3),.02,Z1-.3,1.2);g.b(E,'hwhite',0,l,0,.22,Z1-.55,Z1);for(let k=0;k<=n;k++){const u=u0+k*w;g.b(E,'hwhite',Math.max(0,u-.2),Math.min(l,u+.2),0,.4,0,Z1-.5)}g.bs(E,'hwhite',0,l,0,.22,Z1,Z1+.35);pipe(g,E,0,l,Z1+.3,.1)});
g.f(F0,'hgrass',COURT,.05);for(let k=0;k<16;k++){const x=-317+k*1.2,y=-31.2-h2(k,3)*(1+k*.32);FN.bush(g,F0,x,y,.04,.45+.35*h2(k,5))}
{/* passage walls */const Q=(r0,a,r1,c,m='hwarm')=>{for(const[p,q]of[[pt(r0,a),pt(r1,c)],[pt(r1,c),pt(r0,a)]])g.w(fab(p,q),m,0,hyp(p,q),0,Z1-.3)};
 Q(158.6,236.9,161.2,236.9);Q(161.2,238.4,158.6,238.4);Q(158.6,236.5,158.6,236.9);Q(158.6,238.4,158.6,239.4);Q(142.7,236.5,158.6,236.5);Q(142.7,236.5,142.7,237.9);Q(137.4,237.9,136.6,236.9);Q(158.6,239.4,137.4,239.4);Q(142.7,237.9,152.2,237.9);Q(137.4,237.9,142.7,237.9);
 g.f(F0,'hgran',sec(152.2,161.4,236.5,239.4),.05);g.f(F0,'hgran',sec(137,152.2,237.95,239.4),.05);for(const r of[142,147,155])g.b(frame(...pt(r,238.7),238.7*PI/180),'hlamp',-.6,.6,-.03,.03,Z1-.36,Z1-.31)}
/* stair from the passage up to the covered frame */
{const a=pt(152.2,237.15),E=frame(a[0],a[1],(237.15+180)*PI/180),n=22,run=9.5/n,w=1.55;for(let k=0;k<n;k++){g.b(E,'hconc',k*run,(k+1)*run+.02,-w,w,0,(k+1)*Z1/n);g.b(E,'hyel',k*run,k*run+.05,-w,w,(k+1)*Z1/n,(k+1)*Z1/n+.004)}
 g.so(E,RC(-.1,9.55,-w-.1,w+.1),0,0,{yf:u=>Math.max(0,Math.min(n,Math.floor(u/run)+1))*Z1/n,t:4});
 for(const s of[-1,1])pipe(g,E.sub(0,s*(w+.12),0),0,9.2,Z1);pipe(g,E.sub(-.05,-w-.1,H2),0,2*w+.2,Z1)}

/* ---------- upper banks against the COS rooms ---------- */
const up=(r0,r1,a,c,n,dz)=>{for(let k=0;k<n;k++){const x=r0+(r1-r0)*k/n,y=r0+(r1-r0)*(k+1)/n,z=Z1+(k+1)*dz;g.f(F0,'hreds',sec(x+.1,y,a,c),z);g.f(F0,'hnose',sec(x,x+.1,a,c),z);wallR(g,'hnose',x,a,c,z-dz,z,false);for(const[e,s]of[[a,1],[c,0]]){const p=pt(x,e),q=pt(y,e);s?g.q('hwhite',[...q,Z1],[...p,Z1],[...p,z],[...q,z]):g.q('hwhite',[...p,Z1],[...q,Z1],[...q,z],[...p,z])}}
 g.so(F0,sec(r0,r1,a,c),0,0,{yf:(x,y)=>Z1+Math.max(1,Math.min(n,Math.floor((Math.hypot(x-P.C0[0],y-P.C0[1])-r0)/(r1-r0)*n)+1))*dz,t:1})};
up(141.2,149.6,211.7,223.6,7,.17);up(143.7,149.6,225.65,236.25,6,.17);
/* stepped white wall at the west end of the walkway */
{const E=fab(pt(149.6,211.45),pt(141.2,211.45));g.bs(E,'hwhite',0,8.4,-.15,.15,Z1,Z1+1.9);g.b(E,'hterra',-.05,8.45,-.18,.18,Z1+1.9,Z1+2)}

/* ---------- third bank on its own walls, and its stair ---------- */
{const A=[[-315,-38.7],[-309.4,-40.2],[-303.8,-41.7],[-298.2,-43.2]],Z=[[-316.5,-45.8],[-310.9,-48.3],[-305.4,-50.9],[-299.8,-53.4]],n=8,z0=Z1+.9,dz=.19,ZT=z0+n*dz;bank(A,Z,n,z0,dz);g.so(F0,[...A,...Z.slice().reverse()],0,0,{yf:zAt(A,Z,n,z0,dz),t:3});
 const wl=(p,q,za,zb,cut=0)=>{const E=fab(p,q),l=hyp(p,q),k=8;for(let i=0;i<k;i++){const z=za+(zb-za)*(i+.5)/k,u0=l*i/k,u1=l*(i+1)/k;if(cut&&i>=k-cut)continue;g.bs(E,'hwhite',u0,u1,0,.22,Z1,z)}};
 wl(A[3],A[0],z0+.55,z0+.55);wl(Z[0],Z[3],ZT+.75,ZT+.75);wl(Z[3],A[3],ZT+.75,z0+.55);wl(A[0],Z[0],z0+.55,ZT+.75,2);
 /* the inner face of a wall that is seen from the seats is the same box; stair climbs along the west wall */
 const s=[-316.75,-38.2],E=frame(s[0],s[1],Math.atan2(-7.1,-1.5)),m=13,run=5.4/m,H=ZT-Z1;for(let k=0;k<m;k++)g.b(E,'hconc',k*run,(k+1)*run+.01,-.95,.95,Z1,Z1+(k+1)*H/m);g.b(E,'hconc',5.4,7.3,-.95,1.6,Z1,ZT);
 g.so(E,RC(0,7.3,-.95,1.6),0,0,{yf:u=>Z1+Math.max(0,Math.min(m,Math.floor(u/run)+1))*H/m,t:3});
 for(let k=0;k<4;k++){const u=k*1.35,z=Z1+(u+.7)/5.4*H;pipe(g,E,u,u+1.35,z-.1,-1)}pipe(g,E,5.4,7.3,ZT,-1);pipe(g,E.sub(7.3,-1,H2),0,2.6,ZT);
 g.f(F0,'hdeck',[pt(149.4,240.7),[-316.9,-46.6],[-299.9,-53.9],[-296.9,-52.6],[-300,-64.9],...line(157.7,A1-.4,240.7)],Z1+.012)}

/* ---------- COS: shop bays below, corridor behind a half wall, curved white ribs, deep roof ---------- */
const NB=26,BW=(A1-.1-A0)/NB,bay=i=>A0+i*BW;
for(let i=0;i<NB;i++){const a=bay(i),c=bay(i+1),[E,l]=seg(161.2,a,c,true),door=i===17,k=Math.floor(h2(i,7)*4);
 /* ground */
 b.bs(E,'cbrk',-.34,.34,-.38,.3,0,Z1+1.05);if(door){b.w(E,'hwarm',0,.45,0,Z1);b.w(E,'hwarm',l-.45,l,0,Z1);const n=12,x=l/2,r=l/2-.45,y=t=>1.6+Math.sin(t)*1.55;for(let q=0;q<n;q++){const t=PI*q/n,e=PI*(q+1)/n,u=x-Math.cos(t)*r,w=x-Math.cos(e)*r;b.q('hwarm',V(E,u,0,y(t)),V(E,w,0,y(e)),V(E,w,0,Z1),V(E,u,0,Z1));b.q('hwarm',V(E,u,0,y(t)),V(E,u,.3,y(t)),V(E,w,.3,y(e)),V(E,w,0,y(e)))}}
 else{b.pic(E,['shop','shutter','shop','brown'][k],i,.34,l-.34,.02,2.65,.5);b.b(E,'hwarm',.34,l-.34,.0,.5,2.65,2.8);b.b(E,['hblk','hwh','hchr','hwarm','hblk','hwh'][Math.floor(h2(i,2)*6)],.4,l-.4,-.16,.02,2.85,3.5);b.f(E,'hgran',RC(.3,l-.3,-.9,.5),.08)}
 /* half wall: brick outside, cream inside; columns, beam, bench */
 b.w(E,'cbrk',0,l,Z1-.1,Z1+1.05);b.b(E,'hconc',0,l,-.04,.2,ZR-1.05,ZR-.5);b.b(E,'hwarm',0,l,.04,.22,Z1,Z1+1.05);b.b(E,'hconc',0,l,-.06,.26,Z1+1.05,Z1+1.13);b.sb(E,0,l,0,.25,Z1,ZR);b.b(E,'hconc',-.2,.2,-.05,.34,Z1+1.05,ZR);b.b(E,'hwarm',0,l,0,.25,ZR-.5,ZR);
 b.b(E,'hsofa',.5,l-.5,.3,.72,Z1+.4,Z1+.46);for(const u of[.8,l/2,l-.8])b.b(E,'hwarm',u-.08,u+.08,.24,.6,Z1,Z1+.4);b.sb(E,.5,l-.5,.24,.74,Z1,Z1+.46);b.b(E,'hwarm',-.13,.13,.3,3.75,ZR-.38,ZR);if(i%2)FN.tube(b,E,l/2,1.9,ZR-.05,1.2,0);
 /* rib and roof edge with its square light openings */
 {const n=12,c=j=>{const t=j/n,o=.2+1.75*t**2.3,w=.2+.16*t;return[-o-w,-o+w,2.25+4.6*t]};for(let j=0;j<n;j++){const[a0,b0,z0]=c(j),[a1,b1,z1]=c(j+1),p=(u,v,z)=>V(E,u,v,z);b.q('hwh',p(-.16,a0,z0),p(.16,a0,z0),p(.16,a1,z1),p(-.16,a1,z1));b.q('hwh',p(.16,b0,z0),p(-.16,b0,z0),p(-.16,b1,z1),p(.16,b1,z1));b.q('hwh',p(.16,a0,z0),p(.16,b0,z0),p(.16,b1,z1),p(.16,a1,z1));b.q('hwh',p(-.16,b0,z0),p(-.16,a0,z0),p(-.16,a1,z1),p(-.16,b1,z1))}const[a0,b0,z0]=c(0);b.q('hwh',V(E,-.16,b0,z0),V(E,.16,b0,z0),V(E,.16,a0,z0),V(E,-.16,a0,z0))}b.b(E,'hlamp',l/2-.35,l/2+.35,-1.5,-.8,ZR-.02,ZR-.005);b.b(E,'hsteel',l/2-.2,l/2+.2,-2.2,-1.95,TP+.4,TP+.62)}
/* rooms: brick towards the theatre with high paired windows, plain corridor side */
for(const[a,c]of[[212.4,222.9],[226.4,235.8]]){each(a,c,1.7,(x,y,i)=>{const[E,l]=seg(149.6,x,y,false);b.w(E,'hbrick',0,l,Z1,ZR);b.b(E,'hwhite',-.17,.17,-.1,.05,Z1,ZR);for(const u of[l*.3,l*.7]){b.pic(E,'win',i*2+(u>l/2?1:0),u-.42,u+.42,5.3,6.15,-.02);b.b(E,'hfr',u-.5,u+.5,-.06,.0,5.22,5.3);b.b(E,'hfr',u-.5,u+.5,-.06,.0,6.15,6.22)}
  const[G,m]=seg(157.4,x,y,true);b.w(G,'hwarm',0,m,Z1,ZR);b.pic(G,'win',i,m*.3-.6,m*.3+.6,Z1+1,Z1+2.2,-.02);if(i%2===0)b.pic(G,'brown',0,m*.72-.5,m*.72+.5,Z1,Z1+2.4,-.02)});
 for(const[e,s]of[[a,0],[c,1]]){const p=pt(s?157.4:149.6,e),q=pt(s?149.6:157.4,e);b.w(fab(p,q),'hwarm',0,7.8,Z1,ZR)}b.so(F0,sec(149.6,157.4,a,c),Z1,ZR)}
/* west end: closed beside the corridor, which runs out onto the ramp */
{const E=fab(pt(149.6,A0+.35),pt(157.3,A0+.35));b.bs(E,'hwhite',0,7.7,-.2,.0,Z1,TP);b.w(E.sub(7.7,0,PI),'hwarm',0,7.7,Z1,ZR);b.w(fab(pt(141,A0),pt(161.2,A0)),'hwhite',0,20.2,0,Z1)}
/* columns: the two covered frames, the open side of the terrace */
const col=(r,a,w=.24)=>{const E=frame(...pt(r,a),a*PI/180);b.bs(E,'hwhite',-w,w,-w,w,Z1,ZR)};
for(const r of[142.6,146.4])for(const s of[-.78,.78])col(r,224.6+s);for(const r of[139.4,142.4])for(const s of[-.78,.83])col(r,237.15+s);for(const r of[149.9,153.7,157.5])col(r,240.35);for(let a=242;a<250.4;a+=1.62)col(157.8,a);col(149.9,238.1);
/* roof: slab, deep edge, metal sheet over the west half (September 2026), stair cabin, tanks */
const RF=[...line(163.3,A0,A1),...line(157.5,A1,240.6),...line(149.2,240.6,238.05),...line(137.7,238.05,236.3),...line(149.2,236.3,225.55),...line(140,225.55,223.65),...line(149.2,223.65,A0)];
b.f(F0,'hroof',RF,TP);b.f(F0,'hslab',RF,ZR,false);RF.forEach((p,i)=>{const q=RF[(i+1)%RF.length],l=hyp(p,q);if(l<.05)return;const E=fab(p,q);b.b(E,i<27?'hconc':'hwhite',0,l,0,.2,ZR-.0,TP+.4);if(i>=27)b.b(E,'hconc',-.05,l+.05,-.08,.24,TP+.4,TP+.5)});b.so(F0,RF,ZR,TP+.4,{top:1});
const SH=[...line(161.4,A0,228.8),...line(149,228.8,225.7),...line(139.8,225.7,223.5),...line(149,223.5,A0)];b.f(F0,'hmet',SH,TP+.62);skirt(b,'hmet',SH,TP+.35,TP+.62);
const cab=(r0,r1,a,c,z,m)=>{const Q=sec(r0,r1,a,c);wallR(b,m,r0,a,c,TP,z,false);wallR(b,'hwhite',r1,a,c,TP,z,true);b.w(fab(pt(r0,a),pt(r1,a)),'hwhite',0,r1-r0,TP,z);b.w(fab(pt(r1,c),pt(r0,c)),'hwhite',0,r1-r0,TP,z);b.f(F0,'hconc',Q,z);for(const[E,l]of[seg(r0,a,(a+c)/2,false),seg(r0,(a+c)/2,c,false)])b.b(E,'hwhite',-.1,l+.1,-.15,.1,z-.35,z+.15);b.so(F0,Q,TP,z)};
cab(149.7,157.4,229.4,232.3,10.1,'hbrick');{const[E,l]=seg(149.7,230.2,231.5,false);b.pic(E,'win',2,l/2-.6,l/2+.6,8.1,9.3,-.02)}cab(150.4,156.4,211.7,213.5,9.4,'hwhite');b.f(F0,'hmet',sec(149.8,157.2,211.2,214),9.5);
for(const[r,a]of[[152,233.2],[153.7,233.2],[152,233.9],[153.7,233.9],[151.6,235.6],[153.3,235.6],[152.2,214.4]])b.tank(F0,...pt(r,a),a<215?TP+.6:TP,'hblk');
{const[E,l]=seg(161.2,bay(17),bay(18),true);label(root,E,l/2,-.44,Z1+.5,3.7,.72,words('#c0291f','#fff',['COS COMPLEX',.54,.6]));const[G,m]=seg(161.2,bay(2),bay(3),true);label(root,G,m/2,-.2,3.17,3,.6,words('#f4c430','#4a1c10',['Wrapchik',.54,.66]))}

/* ---------- ramps ---------- */
const ramp=(E,L,v0,v1,za,zb,m)=>{const z=u=>za+(zb-za)*Math.max(0,Math.min(1,u/L));g.q(m,V(E,0,v0,za),V(E,L,v0,zb),V(E,L,v1,zb),V(E,0,v1,za));g.so(E,RC(0,L,v0,v1),0,0,{yf:z,t:4});for(const[v,w]of[[v0-.22,v0],[v1,v1+.22]]){const n=Math.ceil(L/2.4);for(let i=0;i<n;i++){const u0=L*i/n,u1=L*(i+1)/n,p=(u,y,h)=>[...E.at(u,y),h],A=z(u0),C=z(u1);g.q('hwhite',p(u0,v,0),p(u1,v,0),p(u1,v,C+.75),p(u0,v,A+.75));g.q('hwhite',p(u1,w,0),p(u0,w,0),p(u0,w,A+.75),p(u1,w,C+.75));g.q('hterra',p(u0,v,A+.75),p(u1,v,C+.75),p(u1,w,C+.75),p(u0,w,A+.75));g.sb(E,u0,u1,v,w,0,(A+C)/2+.75)}}};
{const E=frame(-291.6,-33,Math.atan2(-39,4.5));ramp(E,39.2,.25,3.2,Z1,0.02,'hpav2')}
{const E=fab(O[0],I[0]);ramp(E,15.4,.45,2.7,Z1,.04,'hconc')}
/* the long red and yellow path round the west end */
{const n=RAMP.length,S=[0];for(let i=1;i<n;i++)S.push(S[i-1]+hyp(RAMP[i-1],RAMP[i]));const L=S[n-1],zf=s=>Z1*(1-s/L)+.03,nr=RAMP.map((p,i)=>{const a=RAMP[Math.max(0,i-1)],c=RAMP[Math.min(n-1,i+1)],l=hyp(a,c);return[-(c[1]-a[1])/l,(c[0]-a[0])/l]}),side=(i,d)=>[RAMP[i][0]+nr[i][0]*d,RAMP[i][1]+nr[i][1]*d];
 for(let i=0;i<n-1;i++){const za=zf(S[i]),zb=zf(S[i+1]),E=fab(RAMP[i],RAMP[i+1]),l=S[i+1]-S[i],Q=[side(i,-1.6),side(i+1,-1.6),side(i+1,1.6),side(i,1.6)];g.q('hpav3',[...Q[0],za],[...Q[1],zb],[...Q[2],zb],[...Q[3],za]);g.so(F0,Q,0,0,{yf:(x,y)=>za+(zb-za)*Math.max(0,Math.min(1,E.inv(x,y)[0]/l)),t:4});
  const y=(d0,d1,s0,s1)=>{const at=(s,d)=>{const p=lp(side(i,d),side(i+1,d),s);return[...p,za+(zb-za)*s+.012]};g.q('hyel',at(s0,d0),at(s1,d0),at(s1,d1),at(s0,d1))};for(const d of[-1.45,1.25])y(d,d+.2,0,1);const k=Math.max(2,Math.round(l/1.7));for(let j=0;j<k;j++){const a=(j+.12)/k,c=(j+.88)/k,t=.2/l;y(-.75,-.55,a,c);y(.55,.75,a,c);y(-.55,.55,a,a+t);y(-.55,.55,c-t,c)}
  for(const s of[-1,1]){const p=side(i,s*1.6),q=side(i+1,s*1.6),p2=side(i,s*1.84),q2=side(i+1,s*1.84),[a,c,d,e]=s<0?[p2,q2,q,p]:[p,q,q2,p2],h=.55;g.q('hwhite',[...a,0],[...c,0],[...c,zb+h],[...a,za+h]);g.q('hwhite',[...d,0],[...e,0],[...e,za+h],[...d,zb+h]);g.q('hterra',[...a,za+h],[...c,zb+h],[...d,zb+h],[...e,za+h]);const G=fab(a,c),w=hyp(a,c);g.so(F0,[a,c,d,e],0,(za+zb)/2+h+.45);for(const f of[.42,.8]){const x=(u,z)=>[...lp(a,c,u),z];g.q('hpipe',x(0,za+h+f-.05),x(1,zb+h+f-.05),x(1,zb+h+f),x(0,za+h+f));g.q('hpipe',x(1,zb+h+f-.05),x(0,za+h+f-.05),x(0,za+h+f),x(1,zb+h+f))}for(let u=0;u<w;u+=2)g.b(G,'hpipe',u-.03,u+.03,.08,.14,za+(zb-za)*u/w+h,za+(zb-za)*u/w+h+.82)}}}

/* ---------- stage: raised floor with a curved dark edge, long white wall, folded fins at both ends, backstage ---------- */
const SF=frame(...P.S[0],P.S[1]),front=u=>34-Math.sqrt(51*51-u*u);
g.f(F0,'hpave',[...I,[-299.5,5],[-304,14],[-309,21],[-338,33.5],[-352,30],[-357.5,21.6]],.056);
{const n=16,A=[...Array(n+1)].map((_,i)=>{const u=-23+46*i/n;return[u,front(u)]}),Q=[...A,[25.6,-7.8],[15,.1],[-15,.1],[-25.6,-7.8]];g.f(SF,'hconc',Q,.6);g.so(SF,Q,0,.6);Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length];g.q('hblk',V(SF,...p,0),V(SF,...q,0),V(SF,...q,.5),V(SF,...p,.5));g.q('hterra',V(SF,...p,.5),V(SF,...q,.5),V(SF,...q,.601),V(SF,...p,.601))});g.f(SF,'hreds',RC(-5.4,5.4,-14.2,-7.6),.612);
 for(const s of[-1,1])for(let k=0;k<3;k++){const E=SF.sub(s*24.4,-9.7,s*1.0);g.bs(E,'hreds',-2.2,2.2,-1.35+k*.42,.6,k*.2,(k+1)*.2)}
 g.bs(SF,'hwhite',-15,15,0,.35,0,4.9);g.b(SF,'hterra',-15,15,-.05,.4,4.9,5);
 for(const s of[-1,1]){for(let k=0;k<4;k++){const E=SF.sub(s*(15+k*2.35),-k*1.75,s*-.34);g.bs(E,'hwhite',s>0?-.1:-2.5,s>0?2.5:.1,-.09,.09,0,4.45);const p=E.at(s*2.45,0),q=k<3?SF.at(s*(15+(k+1)*2.35),-(k+1)*1.75):SF.at(s*24.2,-7),G=fab(p,q);g.bs(G,'hwhite',-.05,hyp(p,q)+.05,-.08,.08,0,4.45)}const E=SF.sub(s*24.2,-7,s*-.62);g.bs(E,'hwhite',s>0?0:-4,s>0?4:0,-.12,.12,0,4.45);g.b(E,'hterra',s>0?0:-4,s>0?4:0,-.15,.15,4.45,4.53)}
 g.b(SF,'hwhite',-14,14,.35,4.6,0,4.3);g.f(SF,'hroof',RC(-14,14,.35,4.6),4.31);g.sb(SF,-14,14,.35,4.6,0,4.3);{const E=SF.sub(14,4.6,PI);for(const u of[4,14,24])g.pic(E,'brown',0,u-.6,u+.6,.02,2.3,-.02)}g.f(SF,'hconc',[[-15,4.6],[13,4.6],[9,13.5],[-9,13.5]],.05);for(const u of[-12.4,-10.8])g.tank(SF,u,2.4,4.3,'hblk')}

/* ---------- paved front with planting beds, date palms and lamp posts ---------- */
/* paving: sportsroad.js */
for(const Q of BEDS){g.f(F0,'hgrass',Q,.3);Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length];const E=fab(p,q),l=hyp(p,q);g.b(E,'hplas' in U.MT?'hplas':'hwarm',0,l,0,.28,0,.42);g.b(E,'hterra',-.03,l+.03,-.03,.31,.42,.49)});g.so(F0,Q,0,.49);const c=Q.reduce((s,p)=>[s[0]+p[0]/Q.length,s[1]+p[1]/Q.length],[0,0]);for(let k=0;k<9;k++){const p=lp(c,Q[k%Q.length],.35+.4*h2(k,c[0]));FN.bush(g,F0,p[0],p[1],.28,.35+.35*h2(k,c[1]))}}
g.done().put(root,W0,{n:'Open Air Theatre'});b.done().put(root,W0,{n:'COS Complex',b:{l:2,e:0}});
const at=(n,p,q,z,o)=>pl(n,W0,p,q,z,o);at('Open Air Theatre: walkway',lp(arcP(O,.36),pt(150,230),.25),[-326,14],Z1);at('Open Air Theatre: stage',SF.at(0,-6),lp(arcP(I,.5),arcP(O,.5),.8),.6);at('COS: upper corridor',pt(159.4,226),pt(159.4,216),Z1);at('COS: terrace',[-309,-55.4],[-322,-49.5],Z1);at('COS: shop front',pt(166.5,235.6),pt(161,237.6),0)};
