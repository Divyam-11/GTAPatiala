/* Walk with lantern piers on the lawn between Hostel N, the lecture theatres and CSED; it joins the lantern path behind CSED.
   Metres, x east, y north, z up.
   Sources
     drone clip of October 2026 (youtube.com/watch?v=RfeFMVqe7Rs, 43 to 46 s): pale walk along the hostel's tree row with planting beside it, red piers in a row on the lawn side, open lawn up to the lecture theatres,
     satellite view 2026: line of the tree row
     the user's clips 17 and 18 of 28 December 2026: piers 10.5 m apart, walk ends at the south steps of the memorial (memorial.js); the paved apron and the narrow edge round the plaza corner
       that the older satellite view shows are gone, lawn there now
   Estimated: kinds of plants. */
(()=>{
const G=window.GROUNDS_PLAN,L=[[230,-22.4],[229,-12],[227,8],[224.6,30],[221.8,52],[219.9,70],[221.2,81.6]],P=G.smooth(L),f=G.along(P);
const band=(k,a,b,o)=>{const l=[],r=[];for(let d=a;d<=b;d+=2){l.push(k(d,-o).slice(0,2));r.unshift(k(d,o).slice(0,2))}return[...l,...r]};
window.PIERWALK_PLAN={P,f,W:1.35,PIER:[...Array(16)].map((_,i)=>3+i*10.5).filter(d=>d<f.len-4),
 keep:[],pave:[band(f,.4,f.len-.5,1.6)],clear:[band(f,0,f.len,3.6),[[229,-20],[224,34],[219.5,82],[226,98],[262,103],[262,92],[268,45],[271,8],[275,-4]]],
 trees:[],shrubs:[],
 patch(C){const n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),J=[222.4,78.8];
  for(const r of C.roads)if(r.p.some(p=>n(p,J)<1.5))r.redrawn=true;
  return this}};
})();

window.PIERWALK=ctx=>{const P=window.PIERWALK_PLAN,{THREE,LC,C,T,flat,triPoly,world}=ctx,K=LC.kit,Q=LC.gk,{f,W}=P,{strip,cw,fm}=Q,U=LC.hk,{B,MT,frame,mkT,pl}=U;void C;
const root=new THREE.Group();root.name='pier walk by Hostel N';world.add(root);const b=new B(),F0=frame(0,0,0),W0=mkT([0,0],0);let seed=41;const hs=()=>(seed=seed*16807%2147483647)/2147483647;
const put=(q,m,z,s,n)=>{m.name='pw '+n;flat(cw(q),m,z,s)},agg=[],br=[],jt=[];
agg.push(...strip(f,0,f.len,-W,W));br.push(...strip(f,0,f.len,W,W+.35),...strip(f,0,f.len,-W-.35,-W));for(let d=2.5;d<f.len;d+=5)jt.push(...strip(f,d,d+.12,-W,W));
put(agg,fm(Q.T3,{roughness:.9,color:0xf3ece2}),-80.37,2.4,'aggregate');put(br,fm(T.paver,{color:0xe3b9a4}),-80.374,1.6,'edge brick');put(jt,new THREE.MeshStandardMaterial({color:0xd8cfc6,roughness:.9}),-80.33,1,'joints');
/* piers on the lawn side, saplings and low planting on the side of the hostel */
for(const d of P.PIER)Q.pillar(...f(d,-W-.85));
const rows=[],balls=[];for(let d=3;d<f.len-6;d+=1.5){const p=f(d,W+.95),q=f(d+1.55,W+.95);if(d%9<6.5)rows.push([p.slice(0,2),q.slice(0,2),.5,.6]);else balls.push([p[0],p[1],.35,.45])}
for(const d of P.PIER)for(const o of[1.7,-1.6]){const p=f(d+o,-W-.8);balls.push([p[0],p[1],.24,.3+hs()*.08])}
LC.leafy(rows,balls,'pier walk planting');for(let d=8;d<f.len-8;d+=11)Q.sapling(...f(d,W+2.2).slice(0,2),3.8+hs()*1.4,.9);
for(const d of[27,58,82]){const p=f(d,-W-.95),E=frame(p[0],p[1],p[2]);b.bs(E,'hslab',-.95,.95,-.24,.24,.36,.45);for(const u of[-.7,.7])b.b(E,'hslab',u-.09,u+.09,-.2,.2,0,.36);b.sb(E,-.95,.95,-.24,.24,0,.45)}
K.flush(root);b.done().put(root,W0,{n:'benches on the pier walk'});
pl('Pier walk between Hostel N and the lecture theatres',W0,f(8,.2).slice(0,2),f(46,0).slice(0,2));pl('Pier walk: lawn and lecture theatres',W0,f(72,1).slice(0,2),[262,30]);void F0;void MT};
