/* Rooms under the west ramp of the Learning Centre, seen from the lawn west of the lecture theatres.
   Metres. Local frame G: origin at the inner corner of plaza and ramp, u along the ramp edge (outwards, west), v into the building (south).
   Sources
     front: vlog of about June 2026 (youtube.com/watch?v=YfhOeOSlLbQ, 592-603 s): red panel band on pale square columns every 12 m; behind it, from left to right, a dark glazed bay and a grey wall
       with a young tree at the court, glazed double door, plain wall with a flush double door, wall picture of red and white hexagons, glazing with a double door, dark wall; lawn with red hose boxes and standpipes
     plan: architects' ground floor plan (ArchDaily 954893): outline of the rooms and court opening
   Estimated: rooms behind the glass (closed), content of the wall picture (own drawing), plants. */
(()=>{
const O=[279,-6.8],A=Math.atan2(-35.9,-116.5),c=Math.cos(A),s=Math.sin(A),W=(u,v)=>[O[0]+u*c-v*s,O[1]+u*s+v*c];
window.WESTRAMP_PLAN={O,A,W,deck:(u,v=0)=>8.5*Math.max(0,Math.min(1,(W(u,v)[0]-163)/92)),
 /* stair from the ramp down to the lawn on the girls' hostel side: opening in the ramp, u down the ramp */
 /* wedge on the 2026 satellite view: about 3.3 m wide at the low end of the ramp, 5 m at the foot. V = inner face of the opening */
 HOLE:[[64.6,.6],[78,.6],[78,4.57],[64.6,6.45]].map(p=>W(...p)),ST:{u0:65.2,u1:77.6,v0:.97,V:u=>6.3-(u-64.6)*.14},
 BODY:[[-8.8,22.3],[21.9,6.8],[60.3,10.5],[62,18],[-7.2,29.7]],COLS:[12.5,24.5,36.5,48.5,60.5,72.5],
 keep:[],pave:[[[-1,-.4],[66,-.4],[66,18],[-1,28]].map(p=>W(...p)),[[65,-.7],[122.2,-.7],[123.6,9.4],[65,18]].map(p=>W(...p))],clear:[[W(-1,0),W(78,0),W(78,-40),[208,30],[268,46],[272,30]]],trees:[],shrubs:[],patch(){this.trees=[[...W(9.6,9.4),.24,0]];return this}};
})();
window.WESTRAMP=ctx=>{const P=window.WESTRAMP_PLAN,{LC,flat,triPoly,world,THREE}=ctx,{B,MT,frame,mkT,pl}=LC.hk,PI=Math.PI,{deck}=P,low=u=>Math.min(4.2,deck(u)-1.6);
const F=frame(P.O[0],P.O[1],P.A),W0=mkT([0,0],0),b=new B(),root=new THREE.Group();root.name='rooms under the west ramp';world.add(root);
const{picture,show,edge,wall,glaze,door,plant,hydrant,band,add,S:mat}=window.RAMPKIT(ctx,F,b,deck),Q=P.BODY;/* orange steps: as the user described them on site, December 2026 */add("dstep",mat({color:0xd0683a,roughness:.8}),3,['conc',{k:.45}]);add("dnose",mat({color:0x9c4a28,roughness:.8}));
band(0,88,low);for(const u of P.COLS)b.bs(F,'dcol',u-.3,u+.3,0,.6,0,Math.max(1.2,low(u)+.05));
const D=edge(Q[0],Q[1]),M=edge(Q[1],Q[2]),N=edge(Q[2],Q[3]),S=edge(Q[3],Q[4]),X=edge(Q[4],Q[0]);
wall(D,'dgrey',0,11.1);glaze(D,11.1,15.8,[],'dback');door(D,14.6,.88,'dback',2.12);wall(D,'dgrey',15.8,30);glaze(D,30,D.l,[],'dback');door(D,32.9,.88,'dback',2.12);
wall(M,'dwall',0,11.25);door(M,2.25,.85,'dwall');glaze(M,11.25,19.3,[],'dback');door(M,15.8,.9,'dback',2.12);wall(M,'ddark',19.3,M.l);wall(N,'ddark',0,N.l);wall(S,'ddark',0,S.l);wall(X,'ddark',0,X.l);
b.so(F,Q.map(([u,v])=>[u+(u<0?.3:u>40?-.3:0),v+(v>16?-.3:.35)]),0,3.6);
/* wall picture: pale head with thin lines of text, hexagons below */
show('wmural',picture(1228,512,(g,w,h)=>{g.fillStyle='#ddd6cb';g.fillRect(0,0,w,h);g.fillStyle='#6d6660';for(const[x,y,l,t]of[[330,40,30,46],[470,52,250,9],[470,78,330,7],[470,98,210,7]])g.fillRect(x,y,l,t);g.fillStyle='#a8252f';g.fillRect(430,72,24,34);const K=['#a8232e','#e9e3da','#c9beb4','#7d1c25','#f3efe8','#8d8681','#c65560'],r=40,W=r*1.732;for(let y=0;y<6;y++)for(let x=-1;x<w/W+1;x++){const X=x*W+(y&1)*W/2,Y=216+y*r*1.5,hex=(k,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<6;i++)g.lineTo(X+Math.sin(i*PI/3)*r*k,Y+Math.cos(i*PI/3)*r*k);g.fill()};hex(.97,K[(x*5+y*3+21)%7]);if((x+y*2)%3===0){hex(.55,K[(x*3+y+22)%7]);hex(.25,'#f3efe8')}}}),M,3.35,11.15,.12,3.5,-.03);
b.b(M,'dalu',3.3,11.2,-.025,0,.08,3.54);
/* ribs under the slab, where they show in front of the rooms */
const front=u=>u<21.9?22.3-(u+8.8)*.5049:6.8+(u-21.9)*.0964;for(let u=19;u<60;u+=1.75){const z=deck(u,3)-.41;if(z-.5>2.2)b.b(F,'dsoff',u-.14,u+.14,.34,front(u),z-.5,z+.02)}
/* floor of the open gallery, planter, court plants */
/* one paving from the plaza to the closed end of the ramp */flat(triPoly([[-1,-.4],[121.9,-.4],[123.3,9.3],[40,23.36],[40,21.7],[62,18],[60.3,10.5],[21.9,6.8],[-1,18.4]].map(p=>F.at(...p))),MT.dpave[0].clone(),-77.9,6);
b.bs(F,'dbox',14.9,16,1.1,1.75,0,.85);for(let i=0;i<4;i++)plant(15.1+i*.24,1.4,.83,.4);for(let i=0;i<14;i++)plant(5.5+i%7*1.5,8.6+(i*5%4)*.6-(i%7)*.25,.02,.55+i%3*.2);
hydrant(20.9,-15.4,PI);hydrant(30.5,-4.6,PI);for(const[u,v]of[[27.5,-14.6],[31,-15.6],[14,-20]])b.b(F,'dlid',u-.6,u+.6,v-.4,v+.4,0,.07);
/* ---------- stair in the ramp: top at the low end, going down eastwards under the ramp ---------- */
{const{u0,u1,v0,V}=P.ST,v1=u=>V(u)-.22,ue=u1+.45,top=deck(u1+.4,3),n=24,h=top/n,r=(u1-u0)/n,p3=(u,v,z)=>[...F.at(u,v),z],zs=u=>top*Math.max(0,Math.min(1,(u-u0)/(u1-u0)));
 for(let i=0;i<n;i++){const a=u0+i*r,z=(i+1)*h;b.b(F,'dstep',a,a+r+.03,v0,v1(a),Math.max(0,z-h-.02),z);b.b(F,'dnose',a-.012,a+.05,v0,v1(a),z-.035,z+.004)}
 b.q('dstep',p3(u1,v0,top),p3(ue,v0,deck(ue,v0)),p3(ue,v1(ue),deck(ue,v1(ue))),p3(u1,v1(u1),top));
 /* solid block from a to e: side faces at v = c..d (c2..d2 at the far end), underside za to zb, top ya to yb; all faces point outwards */
 const slab=(m,a,e,c,d,za,zb,ya,yb,c2=c,d2=d)=>{const A=p3(a,c,za),B=p3(e,c2,zb),C=p3(e,d2,zb),D=p3(a,d,za),A1=p3(a,c,ya),B1=p3(e,c2,yb),C1=p3(e,d2,yb),D1=p3(a,d,ya);b.q(m,A,B,B1,A1);b.q(m,C,D,D1,C1);b.q(m,A1,B1,C1,D1);b.q(m,D,C,B,A);b.q(m,D,A,A1,D1);b.q(m,B,C,C1,B1)};
 /* the stair is one solid block: side walls stand on the floor for its whole length, the high end is closed as well */
 /* their tops rise with the steps until they meet the parapet of the opening, then run level with it */
 for(const[c,d,e]of[[()=>v0-.22,()=>v0,()=>.5],[v1,V,V]]){let k=u0,j=ue;for(let i=0;i<30;i++){const m=(k+j)/2;if(top*(m-u0)/(u1-u0)+1.05<deck(m,e(m))+.95)k=m;else j=m}const zt=u=>deck(u,e(u))+.95;slab('dband',u0,k,c(u0),d(u0),0,0,1.05,zt(k),c(k),d(k));slab('dband',k,ue,c(k),d(k),0,0,zt(k),zt(ue),c(ue),d(ue))}
 b.q('dband',p3(ue,v0,0),p3(ue,v1(ue),0),p3(ue,v1(ue),deck(ue,3)-.3),p3(ue,v0,deck(ue,3)-.3));
 for(let i=0;i<8;i++){const a=u0+(ue-u0)*i/8,e=u0+(ue-u0)*(i+1)/8,z=zs(e)+1;b.so(F,[[a,v0-.22],[e,v0-.22],[e,v0],[a,v0]],0,z,{});b.so(F,[[a,v1(a)],[e,v1(e)],[e,V(e)],[a,V(a)]],0,z,{})}
 {const a=u0+.15,e=u1-.1;for(const[f,w]of[[()=>v0+.075,()=>v0],[u=>v1(u)-.075,v1]]){slab('hsteel',a,e,f(a)-.022,f(a)+.022,zs(a)+.88,zs(e)+.88,zs(a)+.925,zs(e)+.925,f(e)-.022,f(e)+.022);for(let i=0;i<6;i++){const u=u0+.5+i*(u1-u0-1.1)/5;b.b(F,'hsteel',u-.015,u+.015,Math.min(f(u),w(u)),Math.max(f(u),w(u)),zs(u)+.84,zs(u)+.885)}}}
 b.so(F,[[u0,v0],[u1,v0],[u1,v1(u1)],[u0,v1(u0)]],0,0,{yf:u=>zs(u),t:9});b.so(F,[[u1,v0],[ue+.15,v0],[ue+.15,v1(ue)],[u1,v1(u1)]],0,0,{yf:(u,v)=>deck(u,v),t:9});
 /* rim of the opening: deep beam below, parapet above, open at the low end; on the lawn side it closes up to the parapet of the ramp */
 const rim=(a,e,c,d,c2=c,d2=d)=>{slab('dband',a,e,c,d,deck(a,c)-1.1,deck(e,c2)-1.1,deck(a,c)+.95,deck(e,c2)+.95,c2,d2);const n=Math.max(1,Math.round((e-a)/3));for(let i=0;i<n;i++){const x=t=>a+(e-a)*t/n,y=(p,q,t)=>p+(q-p)*t/n;b.so(F,[[x(i),y(c,c2,i)],[x(i+1),y(c,c2,i+1)],[x(i+1),y(d,d2,i+1)],[x(i),y(d,d2,i)]],deck(x(i+1),c)-1.1,deck(x(i),c)+.9,{})}};
 rim(64.62,ue,.5,v0-.22);rim(64.62,ue,V(64.62),V(64.62)+.4,V(ue),V(ue)+.4);rim(64.3,64.62,.5,V(64.62)+.4);
pl("Skywalk stair to the girls' hostel side",W0,F.at(61.5,-9),F.at(70,3));pl("Top of the stair on the west ramp",W0,F.at(82,3.2),F.at(70,3),deck(82,3))}
b.done().put(root,W0,{n:'rooms under the west ramp'});
pl('West ramp: picture wall',W0,F.at(24,-16),F.at(29,6))};
