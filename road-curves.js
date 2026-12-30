// Metres in campus XY. Keep original chainage for doors, crossings and route nodes.
window.RoadCurves=(()=>{
 const cache=new WeakMap(),cells=new Map(),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const stats={routes:0,bends:0,returns:0};
 function curve(points,width=3){
   const p=[],L=[];
   for(const q of points){
     const d=p.length?dist(p.at(-1),q):0;
     if(!p.length||d>.0001){p.push(q);L.push((L.at(-1)||0)+d)}
   }
   if(p.length<2){const a=p[0]||[0,0];return Object.assign((d,o=0)=>[a[0]+d,a[1]+o,0],{len:0,stations:[0]})}
   const n=p.length-1,loop=n>2&&dist(p[0],p[n])<.001,knots=[];
   const dir=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
   function add(d,x,y,a,r=Infinity){
     knots.push({d,x,y,r,nx:-Math.sin(a),ny:Math.cos(a)});
   }
   for(let i=0;i<=n;i++){
     const b=p[i],a=p[i-1]||p[n-1],c=p[i+1]||p[1];
     const u=dir(a,b),v=dir(b,c),turn=Math.atan2(Math.sin(v-u),Math.cos(v-u));
     if(!loop&&(i===0||i===n)){add(L[i],...b.slice(0,2),i?u:v);continue}
     if(Math.abs(turn)<.001||Math.abs(turn)>3.10){add(L[i],b[0],b[1],u+turn/2);continue}
     const half=Math.tan(Math.abs(turn)/2);
     const cut=Math.min(.48*dist(a,b),.48*dist(b,c),Math.max(1.6,width*.93),Math.max(7,width*2.4)*half);
     const r=cut/half*Math.sign(turn),x=b[0]-cut*Math.cos(u),y=b[1]-cut*Math.sin(u);
     const steps=2*Math.ceil(Math.abs(turn)/.155);
     for(let j=0;j<=steps;j++){
       if(loop&&(i===0&&j<steps/2||i===n&&j>steps/2))continue;
       const t=j/steps,w=u+t*turn;
       add(L[i]+(2*t-1)*cut,x+r*(Math.sin(w)-Math.sin(u)),y-r*(Math.cos(w)-Math.cos(u)),w,r);
     }
     if(i<n)stats.bends++;
   }
   // Interpolate both edges on identical chords. A dash or a ramp may split a chord
   // anywhere without pulling its edge away from the next material.
   const f=(d,o=0)=>{
     let i=0,j=knots.length-1;
     while(j-i>1){const m=(i+j)>>1;if(knots[m].d<=d)i=m;else j=m}
     const a=knots[i],b=knots[j],t=(d-a.d)/(b.d-a.d);
     // On bends tighter than half the road width, the inside offset would
     // reverse direction. Compress only the inside, including its painted bands.
     const inner=k=>o*k.r>0&&Math.abs(k.r)<width*.5+.5?
       o*Math.abs(k.r)/(width*.5+.5):o;
     const u=inner(a),v=inner(b);
     const nx=a.nx+(b.nx-a.nx)*t,ny=a.ny+(b.ny-a.ny)*t;
     return [a.x+t*(b.x-a.x)+a.nx*u*(1-t)+b.nx*v*t,a.y+t*(b.y-a.y)+a.ny*u*(1-t)+b.ny*v*t,Math.atan2(-nx,ny)];
   };
   f.len=L[n];f.stations=knots.map(k=>k.d);f.points=knots.map(k=>[k.x,k.y]);
   return f;
 }
 function cuts(g,a,b,extra=[],step=Infinity){
   const D=[a,...(g.stations||[]).filter(d=>d>a&&d<b),...extra.filter(d=>d>a&&d<b),b].sort((x,y)=>x-y);
   if(b<=a)return [];
   const s=[a];
   for(const d of D){
     const c=s.at(-1);
     if(d-c<1e-6)continue;
     const count=Math.max(1,Math.ceil((d-c)/step));
     for(let i=1;i<count;i++)s.push(c+(d-c)*i/count);
     s.push(d);
   }
   return s;
 }
 function spans(a,b,test,min=3){
   if(b<=a)return [];
   const result=[],n=Math.ceil((b-a)/.35);
   let start=test(a)?a:null,prev=a;
   for(let i=1;i<=n;i++){
     const d=a+(b-a)*i/n,open=test(d);
     if(open!==(start!==null)){
       let lo=prev,hi=d;
       for(let j=0;j<9;j++){
         const m=(lo+hi)/2;
         if(test(m)===open)hi=m;else lo=m;
       }
       if(open)start=hi;
       else{if(lo-start>=min)result.push([start,lo]);start=null}
     }
     prev=d;
   }
   if(start!==null&&b-start>=min)result.push([start,b]);
   return result;
 }
 const pedestrian=r=>['cycleway','footway','path'].includes(r.k);
 function init(roads){
   cells.clear();
   for(const r of roads){
     if(r.p.length<2)continue;
     const g=curve(r.p,r.k==='cycleway'?4:r.w);cache.set(r.p,g);stats.routes++;
     if(r.redrawn||r.k==='track')continue;
     const P=g.points||[],pad=r.w/2+4;
     for(let j=1;j<P.length;j++){
       const [x,y]=P[j-1],[X,Y]=P[j],u=X-x,v=Y-y;
       const seg={x,y,u,v,l:u*u+v*v||1,r,foot:pedestrian(r)};
       for(let i=Math.floor((Math.min(x,X)-pad)/16);i<=Math.floor((Math.max(x,X)+pad)/16);i++)
       for(let k=Math.floor((Math.min(y,Y)-pad)/16);k<=Math.floor((Math.max(y,Y)+pad)/16);k++){
         const key=i*65536+k;
         if(!cells.has(key))cells.set(key,[]);
         cells.get(key).push(seg);
       }
     }
   }
 }
 function meets([x,y],self,m=.4,foot=false){
   const list=cells.get(Math.floor(x/16)*65536+Math.floor(y/16));
   if(!list)return false;
   for(const s of list){
     if((s.foot&&!foot)||self.includes(s.r))continue;
     const a=x-s.x,b=y-s.y,t=Math.max(0,Math.min(1,(a*s.u+b*s.v)/s.l));
     if((a-t*s.u)**2+(b-t*s.v)**2<(s.r.w/2+m)**2)return true;
   }
   return false;
 }
 // Sweep a constant-width ribbon. Use small circular joins instead of overlapping
 // end discs at every sample. Only the two exposed ends need full caps.
 function ribbon(r,w,out,disc){
   const g=cache.get(r.p),h=w/2;
   if(!g?.points)return;
   const P=g.points;
   for(let i=1;i<P.length;i++){
     const a=P[i-1],b=P[i],l=dist(a,b);
     if(l<.00001)continue;
     const x=h*(a[1]-b[1])/l,y=h*(b[0]-a[0])/l;
     const A=[a[0]-x,a[1]-y],B=[b[0]-x,b[1]-y],C=[b[0]+x,b[1]+y],D=[a[0]+x,a[1]+y];
     out.push(A,B,C,A,C,D);
     if(i>1){
       const p=P[i-2],m=dist(p,a)||1,u=h*(p[1]-a[1])/m,v=h*(a[0]-p[0])/m;
       if(u*y-v*x>0)out.push(a,[a[0]-u,a[1]-v],A);
       else out.push(a,D,[a[0]+u,a[1]+v]);
     }
   }
   for(const p of [P[0],P.at(-1)])out.push(...disc(p,h,28));
 }
 // Round the inside returns of intersecting ground-level streets and paths.
 // Intersect offset rays, then fill only the small wedge outside their union.
 function returns(roads,choose){
   const nodes=new Map();
   for(const r of roads){
     if(r.own||r.redrawn||r.k==='track'||r.k==='cycleway')continue;
     r.p.forEach(([x,y],i)=>{
       const key=Math.round(x*100)+','+Math.round(y*100);
       if(!nodes.has(key))nodes.set(key,[]);
       for(const q of [r.p[i-1],r.p[i+1]]){
         if(!q||dist([x,y],q)<.05)continue;
         const a=Math.atan2(q[1]-y,q[0]-x);
         nodes.get(key).push({x,y,r,a,dx:Math.cos(a),dy:Math.sin(a),len:dist([x,y],q)});
       }
     });
   }
   for(const rays of nodes.values()){
     if(rays.length<2)continue;
     rays.sort((p,q)=>p.a-q.a);
     rays.forEach((p,i)=>{
       const q=rays[(i+1)%rays.length];
       if(p.r===q.r||pedestrian(p.r)!==pedestrian(q.r))return;
       const angle=(q.a-p.a+2*Math.PI)%(2*Math.PI);
       if(angle<.74||angle>2.97)return;
       const h=p.r.w/2,k=q.r.w/2,cos=Math.cos(angle),sin=Math.sin(angle);
       const u=(k+h*cos)/sin,v=(h+k*cos)/sin;
       if(Math.min(u,v)<0)return;
       const len=Math.min(.8*Math.min(h,k),.45*(p.len-u),.45*(q.len-v));
       if(len<.15)return;
       const x=p.x+p.dx*u-p.dy*h,y=p.y+p.dy*u+p.dx*h;
       const out=choose(p.r,q.r);
       let last=[x+len*p.dx,y+len*p.dy];
       for(let j=1;j<=10;j++){
         const t=j/10,A=len*(1-t)**2,B=len*t*t;
         const next=[x+p.dx*A+q.dx*B,y+p.dy*A+q.dy*B];
         out.push([x,y],last,next);last=next;
       }
       stats.returns++;
     });
   }
 }
 return {curve,init,cuts,spans,meets,stats,ribbon,returns,get:P=>cache.get(P)};
})();
