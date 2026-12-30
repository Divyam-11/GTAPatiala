/* Walk-in interiors, modelled by hand from the public 360 tour and published plans.
   Units are metres. Each building has a local frame: u along its long wall, v across, z up. */
window.INTERIORS=ctx=>{
const {THREE,LC,C,solid,edges,mergeGeometries,mesh,quad,toGeo,triPoly,tex,canvas,ground,mats,facade,concrete,T,scene,world,boxAt,rnd}=ctx;
const hallKeys={concrete:'libConcrete',oak:'libOak',tile:'libFloor',stonef:'libGround',inner:'libInner',timber:'libTimber',glazing:'libGlass'};
const B={},put=(m,g)=>{
 if(inLibrary)m=hallKeys[m]||m;
 (B[m]??=[]).push(g.index?g.toNonIndexed():g);
};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const LV=[0,8.5,13.2,17.9],TOP=22.6,ROOF=30.5;
/* floors (architects' section, 360 tour, user on site December 2026): library 4, lecture theatres 4, CSED 8 with the ground floor.
   CSED: ground to fourth floor stand round the atrium under its glass roof, the fifth, sixth and seventh floors stand above that roof behind the screen wall; the seventh is set back under the long white canopy seen in drone clips (estimated). All three screens end at LC.top. */
const CV=[0,4.25,8.5,12.7,16.95,21.2,25.4,29.7],CT=CV[5],CR=CV[7]/* top of the glass roof */,CU=32.75/* roof over the seventh floor */,TV=[0,8.5,13.2,20],TT=26.8;
LC.levels=[CV,TV,LV];LC.csBands=[[9.7,12.4,2],[13.95,16.65,2],[18.2,20.9,2],[22.45,25.1,2]];/* CSED north wall, second to fifth floor */

/* ---------- frames ---------- */
const frame=(ox,oy,A)=>{const c=Math.cos(A),s=Math.sin(A);return{A,at:(u,v)=>[ox+u*c-v*s,oy+u*s+v*c],inv:(x,y)=>[(x-ox)*c+(y-oy)*s,-(x-ox)*s+(y-oy)*c],
 sub(u,v,a=0){const p=this.at(u,v);return frame(p[0],p[1],A+a)}}};
const poly=(F,P)=>P.map(p=>F.at(...p));
const R4=(u,v,du,dv)=>[[u-du/2,v-dv/2],[u+du/2,v-dv/2],[u+du/2,v+dv/2],[u-du/2,v+dv/2]];
const bx=(F,m,u,v,z,du,dv,dh)=>{const[x,y]=F.at(u,v);put(m,boxAt(du,dh,dv,x,z+dh/2,-y,F.A))};
const so=(F,u,v,du,dv,z0,z1,x)=>solid(poly(F,R4(u,v,du,dv)),[],z0,z1,'',x);
const bs=(F,m,u,v,z,du,dv,dh)=>{bx(F,m,u,v,z,du,dv,dh);so(F,u,v,du,dv,z,z+dh)};
const tri=(m,pts,uv)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts.flat(),3));g.setAttribute('uv',new THREE.Float32BufferAttribute((uv||pts.map(()=>[0,0])).flat(),2));g.computeVertexNormals();put(m,g)};
const q3=(m,a,b,c,d,w=1,h=1)=>tri(m,[a,b,c,a,c,d],[[0,0],[w,0],[w,h],[0,0],[w,h],[0,h]]);
const P3=(p,z)=>[p[0],z,-p[1]];
const flatP=(m,P,H,z,up=true)=>{const t=triPoly(P,H);tri(m,(up?t:t.reverse()).map(p=>P3(p,z)))};

/* ---------- parts ---------- */
const lines=(P,H,u)=>{const t=[];for(const Q of[P,...H])for(const[a,b]of edges(Q))if((a[0]>u)!==(b[0]>u))t.push(a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0]));t.sort((a,b)=>a-b);const o=[];for(let i=0;i+1<t.length;i+=2)o.push([t[i],t[i+1]]);return o};
function ribs(F,P,H,z,step=1.6){const us=P.map(p=>p[0]),a=Math.min(...us),b=Math.max(...us);let k=0;for(let u=a+1;u<b-.5;u+=step,k++)for(const[c,d]of lines(P,H,u)){if(d-c<1)continue;bx(F,'concrete',u,(c+d)/2,z-.45,.24,d-c-.1,.46);if(k%3===1&&u+step/2<b-.8)for(let v=c+2.2;v<d-1.5;v+=5){
 bx(F,'light',u+step/2,v,z-.42,.09,2.4,.07);
 if(inLibrary){
   bx(F,'stackEdge',u+step/2,v,z-.352,.107,2.42,.036);
   for(const end of [-1,1])bx(F,'stackEdge',u+step/2,v+end*.91,z-.32,.012,.012,.32);
 }
}}}
function slab(F,P,H,z,top='tile'){const W=poly(F,P),h=H.map(q=>poly(F,q));flatP(top,W,h,z);flatP('concrete',W,h,z-.5,false);for(const Q of[W,...h])for(const[a,b]of edges(Q)){if(onWall((a[0]+b[0])/2,(a[1]+b[1])/2))continue;q3('concrete',P3(a,z-.5),P3(b,z-.5),P3(b,z),P3(a,z));q3('concrete',P3(b,z-.5),P3(a,z-.5),P3(a,z),P3(b,z))}
 solid(W,h,z-.5,z,'');ribs(F,P,H,z-.5)}
const onWall=(x,y)=>C.parts.some(Q=>edges(Q).some(([p,q])=>{const dx=q[0]-p[0],dy=q[1]-p[1],k=clamp(((x-p[0])*dx+(y-p[1])*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(x-p[0]-dx*k,y-p[1]-dy*k)<.15}));
const bal=[],reading=ctx.readingKit?.(ctx),roundBars=[];
const water=ctx.waterbody?.(ctx);
const props=LC.props=ctx.makeProps?.({...ctx,bx,put});
let inLibrary=false;
function rail(F,a,b,z0,z1=z0,low=.05){const p=F.at(...a),q=F.at(...b),l=Math.hypot(q[0]-p[0],q[1]-p[1]),A=Math.atan2(q[1]-p[1],q[0]-p[0]),n=Math.max(1,Math.round(l/.17));
 if(props&&!water.done){
   const supports=Math.max(1,Math.round(l/1.36));
   for(let j=0;j<=supports;j++){
     const t=j/supports;
     props.mount(frame(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,A),z0+(z1-z0)*t);
   }
 }
 for(let i=0;i<=n;i++){const t=i/n;(inLibrary?roundBars:bal).push([p[0]+(q[0]-p[0])*t,z0+(z1-z0)*t+.5,p[1]+(q[1]-p[1])*t,A])}
 const len=Math.hypot(l,z1-z0),g=(inLibrary||(water&&!water.done))?new THREE.CylinderGeometry(.036,.036,len,12).rotateZ(Math.PI/2):new THREE.BoxGeometry(len,.06,.1);g.rotateZ(Math.atan2(z1-z0,l));g.rotateY(A);g.translate((p[0]+q[0])/2,(z0+z1)/2+1.02,-(p[1]+q[1])/2);put('rail',g);
 const G=frame(p[0],p[1],A),W=poly(G,R4(l/2,0,l,.12)),y=(x,yy)=>z0+(z1-z0)*clamp(G.inv(x,yy)[0]/l,0,1);
 solid(W,[],z0-.5,z0+1.05,'',z0===z1?{}:{yf:(x,yy)=>y(x,yy)+1.05,bf:(x,yy)=>y(x,yy)-.6})}
/* one straight flight: origin at the middle of the bottom step, u climbs */
function flight(F,L,W,z0,z1,m,fill){const n=Math.round((z1-z0)/.17),h=(z1-z0)/n,r=L/n;for(let i=0;i<n;i++)bx(F,m,(i+.5)*r,0,Math.max(z0,z0+(i+1)*h-.4),r+.03,W,Math.min(.4,(i+1)*h));
 const y=(x,yy)=>z0+(z1-z0)*clamp(F.inv(x,yy)[0]/L,0,1),k=fill===true?L:fill?Math.min(L,2.6/(z1-z0)*L):0;
 if(k)solid(poly(F,R4(k/2,0,k,W)),[],z0,z0,'',{yf:y,bf:()=>z0});
 if(k<L)solid(poly(F,R4((k+L)/2,0,L-k,W)),[],z0,z0,'',{yf:y,bf:(x,yy)=>y(x,yy)-.5})}
/* stair shaft with half landings, entered from its u=0 side; 6.1 x 3.6 m */
const HOLE=[[0,-.1],[6.1,-.1],[6.1,3.5],[0,3.5]];
function shaft(F,z){const top=z[z.length-1];for(let i=0;i+1<z.length;i++){const a=z[i],b=z[i+1],m=(a+b)/2;
  flight(F.sub(0,.82),4.4,1.6,a,m,'white',!i);bx(F,'white',5.2,1.7,m-.3,1.6,3.4,.3);so(F,5.2,1.7,1.6,3.4,i?m-.3:a,m);flight(F.sub(4.4,2.58,Math.PI),4.4,1.6,m,b,'white',i?false:null);
  if(!i){bs(F,'concrete',.05,2.6,a,.1,1.7,b-a-.55);so(F,2.2,2.58,4.4,1.6,a,a+.6)}}
 for(const v of[-.05,3.45])bs(F,'concrete',3.05,v,z[0],6.1,.1,top+1.05-z[0]);bs(F,'concrete',6.05,1.7,z[0],.1,3.6,top+1.05-z[0]);bs(F,'concrete',2.2,1.7,z[0],3.9,.1,top+1.05-z[0]);rail(F,[.05,0],[.05,1.7],top)}
/* Keep the exterior details aligned with the same openings as the walkable shell. */
LC.screenFaces=[];LC.cladding=[];
const wallOut=(g,g2,F,t0,t1,z0,z1)=>{const p=F.at(t0,0),q=F.at(t1,0),m=g2?6:0;if(z0<m)quad(g2,p,q,z0,Math.min(z1,m),z0,Math.min(z1,m),t0/14,t1/14,z0/15,Math.min(z1,m)/15);if(z1>m){const a=Math.max(z0,m);quad(g,p,q,a,z1,a,z1,t0/14,t1/14,a/15,z1/15)}};
function shell(Q,doors,top,inTop,base,block='lib'){const g={p:[],n:[],u:[]},g2=base?{p:[],n:[],u:[]}:null;edges(Q).forEach(([a,b],i)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),F=frame(a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0])),D=doors.filter(d=>d[0]===i).map(d=>[...d.slice(1,5),d[5]?1:0]),library=block==='lib',LB=library?window.LIBRARY_PLAN:null,mine=!!LB&&LB.own.includes(i);/* library.js draws these faces */if(LB)D.push(...LB.voids[i]||[]);
   const bands=mine?[]:library?[[.14,4.65,2],[8.56,13.12,2],[15,17.85,2],[19.2,22,2],[23.35,26.1,2]].filter(b=>i!==1||b[0]>5):
     /* east faces: ten rows without a gap over a plain stone foot; CSED's short south-east face is plain; the others have one group per floor */
     block==='csed'?i===3?[[17.4,32.72,10]]:i===2?[]:i===4?LC.csBands:[[8.9,12.3,2],[13.1,16.5,2],[17.35,20.75,2],[21.6,25,2],[25.8,29.2,2]]:
     i===2?[[13.6,32.72,10]]:[[8.9,12.8,2],[13.6,19.4,3],[20.4,26.3,3]];

  if(!mine)LC.screenFaces.push({F,l,D:LB?D.filter(d=>!(LB.voids[i]||[]).includes(d)):D,top,base:base&&!(block==='csed'&&i===1)?6:0,bands:library&&i===2?bands.slice(1):bands,block});
  const WIN=block==='lt'&&i===2?[[13,2,10.2,13.2]]:[];
  for(const[u,w,a,h]of WIN){bx(F,'glass',u,.22,a,2*w,.05,h-a);for(let k=0;k<=2;k++)bx(F,'metal',u-w+k*w,.16,a,.07,.16,h-a);for(const z of[a,a+(h-a)*.36,h-.07])bx(F,'metal',u,.16,z,2*w,.16,.07)}
  const openings=mine?[...D,...LB.win[i]]:[...D,...WIN];
  if(block==='csed'&&(i===1||i===2))for(const[u,w,lo,hi]of LC.csWin[i]){openings.push([u,w,lo,hi]);bx(F,'cafePane',u,.2,lo,2*w,.02,hi-lo)}
  /* glass wall round CSED's ground floor */if(block==='csed'&&i===2)for(const[a,b,lo,hi]of LC.pieces(l-.4,.28,3.95,D.map(([u,w,z,h])=>[u,w+.4,z,h+1.22])))if(b-a>.5&&hi-lo>.5){const u=(Math.max(a,.4)+b)/2,w=(b-Math.max(a,.4))/2;openings.push([u,w,lo,hi]);bx(F,'cafePane',u,.2,lo,2*w,.02,hi-lo);bx(F,'dark',u,.25,lo-.04,2*w,.5,.04)}
  for(const [start,end] of bands){
    const keep=D.map(([u,w,z,h])=>[u,w+.35,z,h+1.22]);
    for(const [left,right,low,high] of LC.pieces(l,start,end,keep)){
      if(right-left<.18||high-low<.08)continue;
      openings.push([(left+right)/2,(right-left)/2,low,high]);
      for(const z of [low,high])bx(F,'dark',(left+right)/2,.25,z-.022,right-left,.51,.044);
      for(const x of [left,right])bx(F,'dark',x,.25,low,.035,.51,high-low);
    }
  }
  for(const[t0,t1,z0,z1]of LC.pieces(l,0,top,mine?[[l/2,l,0,top]]:openings))wallOut(g,g2,F,t0,t1,z0,z1);
  for(const[t0,t1,z0,z1]of LC.pieces(l,0,top,D)){so(F,(t0+t1)/2,.25,t1-t0,.5,z0,z1)}
  for(const[t0,t1,z0,z1]of LC.pieces(l,0,inTop,openings)){const c=[t0,t1].map(t=>F.at(clamp(t,.4,l-.4),.5));if(t1-t0>.05)tri(block==='csed'&&(i===1||i===2)?'cpl':'inner',[P3(c[1],z0),P3(c[0],z0),P3(c[0],z1),P3(c[1],z0),P3(c[0],z1),P3(c[1],z1)],[[t1/8,z0/9.4],[t0/8,z0/9.4],[t0/8,z1/9.4],[t1/8,z0/9.4],[t0/8,z1/9.4],[t1/8,z1/9.4]])}
  const u0=F.at(0,.5),u1=F.at(l,.5);q3('concrete',P3(u1,inTop),P3(u0,inTop),P3(u0,top),P3(u1,top));q3('concrete',P3(F.at(0,0),top),P3(F.at(l,0),top),P3(u1,top),P3(u0,top));
  doors.filter(d=>d[0]===i&&d[5]).forEach(d=>{const[,t,w,s,h,name]=d;for(const e of[-1,1]){bx(F,'concrete',t+e*(w+.15),.15,s,.35,1.1,h-s+.35);bx(F,'glass',t+e*(w-.45),.9,s+.05,.9,.024,h-s-.1);
    props?.door(F.sub(t+e*(w-.45),.9,e>0?Math.PI:0),s+.05,[1,(h-s-.1)/2.9,1])}bx(F,'concrete',t,.15,h,2*w+.6,1.1,.35);sign(F,name.toUpperCase().split('').join(' '),t,-.48,h+.78,Math.min(10,name.length*.43),.68,0,'transparent','#fff5df').material.alphaTest=.45})});
 LC.cladding.push(mesh(toGeo(g),mats.lab));if(block==='lib')LC.libraryCladding=LC.cladding[LC.cladding.length-1];if(g2)mesh(toGeo(g2),mats.labbase)}
/* flat lettering; faces -v of its frame, or +v when turned */
function sign(F,text,u,v,z,w,h,turn=0,bg='#a63f28',fg='#fff'){const[c,g]=canvas(1024,Math.round(1024*h/w));g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';let s=c.height*.6;g.font=`600 ${s}px Archivo,sans-serif`;const k=g.measureText(text).width;if(k>940)g.font=`600 ${s*940/k}px Archivo,sans-serif`;g.fillText(text,512,c.height/2+2);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex(c),roughness:.8})),[x,y]=F.at(u,v);m.position.set(x,z,-y);m.rotation.y=F.A+turn;(sign.to||world).add(m);return m}

/* ---------- furniture ---------- */
const chair=(F,u,v,z,face,m='dark')=>{const G=F.sub(u,v,face);bx(G,m,0,0,z+.43,.46,.46,.06);bx(G,m,-.23,0,z+.52,.05,.44,.42);if(m==='dark'){bx(G,'rail',0,0,z+.06,.06,.06,.38);bx(G,'dark',0,0,z+.03,.5,.07,.05);bx(G,'dark',0,0,z+.03,.07,.5,.05)}else for(const[a,b]of[[-.18,-.18],[.18,-.18],[.18,.18],[-.18,.18]])bx(G,'rail',a,b,z,.03,.03,.44)};
function studyTable(F,u,v,z,L){
 const wood=(x,y,h,w,d,t)=>bx(F,'oak',u+x,v+y,z+h,w,d,t);
 // A small eased edge catches highlights. Grain follows the long axis.
 const outline=new THREE.Shape(),a=L/2-.009,b=.741;
 outline.moveTo(-a,-b);outline.lineTo(a,-b);outline.lineTo(a,b);outline.lineTo(-a,b);outline.closePath();
 const top=new THREE.ExtrudeGeometry(outline,{depth:.021,bevelThickness:.008,bevelSize:.008,bevelSegments:2});
 const pos=top.attributes.position,uv=top.attributes.uv;
 for(let i=0;i<pos.count;i++)uv.setXY(i,(pos.getY(i)+pos.getZ(i))/1.5,(pos.getX(i)+pos.getZ(i))/3);
 const [X,Y]=F.at(u,v);
 put('studyOak',top.rotateX(-Math.PI/2).rotateY(F.A).translate(X,z+.726,-Y));
 for(const x of [-L/2+.16,0,L/2-.16]){
   for(const y of [-.62,.62]){
     reading.contact(F,u+x,v+y,z,.32);
     wood(x,y,.025,.061,.061,.693);
     bx(F,'dark',u+x,v+y,z,.063,.063,.026);
   }
   wood(x,0,.18,.033,1.22,.035);
   wood(x,0,.65,.05,1.24,.068);
 }
 bx(F,'dark',u,v,z+.755,L-.24,.155,.105);
 for(let x=-L/2+.7;x<L/2-.4;x+=1.15)for(const side of [-1,1]){
   bx(F,'white',u+x,v+side*.079,z+.779,.15,.006,.06);
   for(const dx of [-.042,-.022,.022,.042])bx(F,'dark',u+x+dx,v+side*.083,z+.8,.009,.004,.015);
   if(rnd()<.92)reading.chair(F,u+x,v+side*(1.04+.055*Math.sin(9*x+side)),z,-side*Math.PI/2);
 }
 so(F,u,v,L,1.5,z,z+.86);
}
/* long oak desk with a dark power strip down the middle */
const desk=(F,u,v,z,L)=>{if(reading)return studyTable(F,u,v,z,L);bx(F,'oak',u,v,z+.7,L,1.5,.07);for(const e of[-1,1])bx(F,'oak',u+e*(L/2-.1),v,z,.12,1.3,.7);bx(F,'dark',u,v,z+.77,L-.3,.26,.16);so(F,u,v,L,1.5,z,z+.95);for(let x=-L/2+.7;x<L/2-.4;x+=1.15){if(rnd()<.92)chair(F,u+x,v-1.1,z,Math.PI/2);if(rnd()<.92)chair(F,u+x,v+1.1,z,-Math.PI/2)}};
function stacks(G,z,L){
 const span=L/4;
 bx(G,'stackEdge',0,0,z,L-.04,.48,.085);
 for(let i=0;i<=4;i++){
   const x=-L/2+i*span;
   bx(G,'libOak',x,0,z+.08,i===0||i===4?.035:.024,.554,1.95);
   for(const side of [-1,1])bx(G,'stackEdge',x,side*.28,z+.08,.029,.017,1.964);
 }
 const o=G.at(0,0),seed=Math.floor(o[0]*17+o[1]*3+z*7);
 for(let j=0;j<=6;j++){
   const h=z+.087+.32*j;
   bx(G,'libOak',0,0,h,L,.56,.024);
   for(const side of [-1,1])bx(G,'stackEdge',0,side*.279,h,L,.016,.017);
   if(j===6)break;
   for(let i=0;i<4;i++)for(const side of [-1,1]){
     const start=-L/2+i*span, row=(seed+j+3*i+side+16)&3;
     const offset=((seed+i*23+j*11+side*5)%17)/17;
     for(let k=0;k<3;k++){
       const d=side*(.218+.016*Math.sin(seed+i*49+k*5+j));
       const x=start+k*span/3, a=G.at(x,d),b=G.at(x+span/3,d);
       const lo=h+.024,hi=h+.32,t=row*.25+.003,s=offset+k/3;
       const A=P3(a,lo),B=P3(b,lo),C=P3(b,hi),D=P3(a,hi);
       tri('stackBooks',[A,B,C,A,C,D],[[s,t],[s+.333,t],[s+.333,t+.244],[s,t],[s+.333,t+.244],[s,t+.244]]);
     }
   }
 }
}
const shelf=(F,u,v,z,L)=>{const G=F.sub(u,v,Math.PI/2);if(reading){stacks(G,z,L);so(F,u,v,.58,L,z,z+2.06);return}bx(G,'oak',0,0,z,L,.56,.12);bx(G,'oak',0,0,z+2,L,.56,.06);for(const e of[-1,1])bx(G,'oak',e*(L/2),0,z,.05,.58,2.06);bx(G,'books',0,0,z+.12,L-.05,.5,1.88);so(F,u,v,.58,L,z,z+2.06)};
const cafe=(F,u,v,z,a=0)=>{const G=F.sub(u,v,a);if(water&&!water.done)return water.table(G,z,so);window.PH.in(G,'H08',0,0,z);so(G,0,0,1.8,.9,z,z+.75);for(const x of[-.45,.45])for(const e of[-1,1])window.PH.in(G,'H07',x,e*.8,z,e>0?0:Math.PI)};
const booth=(F,u,v,z)=>{for(let i=0;i<22;i++){const a=.5+i/21*5.3,G=F.sub(u+Math.cos(a)*2.4,v+Math.sin(a)*2.4,a);bs(G,'timber',0,0,z,.12,.69,2.3)}bx(F,'oak',u,v,z+.7,1.6,1.6,.06);bx(F,'dark',u,v,z,.2,.2,.7);so(F,u,v,1.6,1.6,z,z+.76);for(let i=0;i<4;i++)chair(F,u+Math.cos(i*1.571+.8)*1.25,v+Math.sin(i*1.571+.8)*1.25,z,i*1.571+.8+Math.PI)};
function glassFrame(a,b,c,d){
 const v=(p,h)=>new THREE.Vector3(...P3(p,h)),A=v(a,TOP+.4),B=v(b,TOP+.4),C=v(c,ROOF),D=v(d,ROOF);
 const along=(p,q,t)=>p.clone().lerp(q,t);
 const bar=(p,q,w)=>{
   const dir=q.clone().sub(p),g=new THREE.BoxGeometry(w,w,dir.length());
   g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),dir.normalize()));
   put('libFrame',g.translate(...along(p,q,.5).toArray()));
 };
 const bays=Math.ceil(A.distanceTo(B)/1.46);
 for(let i=0;i<=bays;i++)bar(along(A,B,i/bays),along(D,C,i/bays),.085);
 for(let j=0;j<=5;j++)bar(along(A,D,j/5),along(B,C,j/5),.058);
}
const atrium=(F,V0,V1,open=-1,TOP=22.6,ROOF=30.5)=>{const a=poly(F,V0),b=poly(F,V1),n=a.length;for(let i=0;i<n;i++){if(i===open)continue;const j=(i+1)%n;if(inLibrary)glassFrame(a[i],a[j],b[j],b[i]);const l=Math.hypot(a[j][0]-a[i][0],a[j][1]-a[i][1]);bx(F.sub(...V0[i],Math.atan2(V0[j][1]-V0[i][1],V0[j][0]-V0[i][0])),'concrete',l/2,0,TOP-.9,l,.4,1.3);q3('glazing',P3(a[i],TOP+.4),P3(a[j],TOP+.4),P3(b[j],ROOF),P3(b[i],ROOF),l/6,1.6)}
 const z=ROOF;flatP('concrete',b,[],z+.4);flatP('concrete',b,[],z,false);for(const[p,q]of edges(b))q3('concrete',P3(p,z),P3(q,z),P3(q,z+.4),P3(p,z+.4));ribs(F,V1,[],z)};

/* ---------- Library (south block) ---------- */
{const Q=C.parts[2],o=Q[4],e=Q[0],F=frame(o[0],o[1],Math.atan2(e[1]-o[1],e[0]-o[0])),P=Q.map(p=>F.inv(...p));LC.lib=F;inLibrary=!!reading;
 const wall=u=>P[3][1]+(P[2][1]-P[3][1])*(u-P[3][0])/(P[2][0]-P[3][0]),nA=Math.atan2(P[2][1]-P[3][1],P[2][0]-P[3][0]);
 shell(Q,[[2,8,1.6,0,3,'Library'],[2,30,1.6,8.5,11.5,'Nava Nalanda Library']],LC.top[2],TOP);
 const S=F.sub(41.6,22.9,-.27),st=(s,t)=>F.inv(...S.at(s,t)),hole=(a,b,c,d)=>[st(a,b),st(c,b),st(c,d),st(a,d)];
 const v1=hole(0,-2.5,29,4.5),v2=hole(0,-8,29,4.5),W=F.sub(10,3.2),sh=HOLE.map(p=>F.inv(...F.sub(13.6,3.2,Math.PI/2).at(...p)));
 flatP('stonef',Q,[],.02);slab(F,P,[v1],LV[1]);slab(F,P,[v2,sh],LV[2]);slab(F,P,[v2,sh],LV[3]);slab(F,P,[v2],TOP,'stonef');
 const c=[v2.reduce((a,p)=>a+p[0]/4,0),v2.reduce((a,p)=>a+p[1]/4,0)];atrium(F,v2,v2.map(p=>[c[0]+(p[0]-c[0])*.86,c[1]+(p[1]-c[1])*.74]));
 /* great stair: up to the east, confirmed by the user, the architects' section and the 360 tour */
 const G=F.sub(...st(2,0),-.27);flight(G,27,5,0,LV[1],reading?'libStair':'white','low');
 if(reading){
   for(let i=0;i<50;i++)bx(G,'libNose',i*.54+.022,0,.17*(i+1)-.026,.071,5.008,.03);
   // Sloping concrete underside and stringers, clear of the walking surface.
   const len=Math.hypot(27,8.5);
   for(const side of [-1,0,1]){
     const geo=new THREE.BoxGeometry(len,side?.31:.18,side?.082:4.97),[x,y]=G.at(13.5,side*2.46);
     put('concrete',geo.rotateZ(Math.atan2(8.5,27)).rotateY(G.A).translate(x,side?4.20:3.82,-y));
   }
 }
 rail(G,[0,2.44],[27,2.44],0,LV[1]);rail(G,[0,-2.44],[27,-2.44],0,LV[1]);
 rail(S,[0,-2.5],[0,4.5],LV[1]);rail(S,[0,4.5],[29,4.5],LV[1]);rail(S,[29,4.5],[29,2.5],LV[1]);rail(S,[29,-2.5],[0,-2.5],LV[1]);
 for(const z of[LV[2],LV[3]]){const k=[[0,-8],[29,-8],[29,4.5],[0,4.5]];for(const[a,b]of edges(k)){rail(S,a,b,z);const l=Math.hypot(b[0]-a[0],b[1]-a[1]);bx(S.sub(...a,Math.atan2(b[1]-a[1],b[0]-a[0])),'concrete',l/2,-.12,z-1,l,.24,1)}}
 shaft(F.sub(13.6,3.2,Math.PI/2),LV.slice(1));
 for(const u of[19.5,29.4,39.4,49.3,59.5,69.4]){bs(F,'concrete',u-.9,8,0,.6,.9,TOP);if(u<58)bs(F,'concrete',u-.9,wall(u-.9)-2.6,0,.6,.9,TOP)}
 for(const z of LV){/* service core with lifts */bs(F,'concrete',8,7.6,z,.3,14.6,4.1);sign(F.sub(8.2,5,Math.PI/2),'Restrooms',0,-.05,z+2.4,2,.35,0,'#231815')}
 /* timber lining on the plaza side */
 const N=F.sub(...P[3],nA);for(const z of LV)for(const[a,b]of z?(z===8.5?[[4,25],[41,58]]:[[4,60]]):[[4,46]])bx(N,'timber',(a+b)/2,-.75,z,b-a,.14,z?3.9:7.4),so(N,(a+b)/2,-.75,b-a,.14,z,z+3.9);
 /* ground floor: gates, counter, study tables */
 bs(F,'timber',62.3,27.2,0,13,.3,5.2);bs(F,'oak',61.3,23.6,0,8,.9,1.1);bx(F,'white',61.3,23.6,1.1,8.2,1.1,.05);sign(F,'Circulation counter',61.3,27,3.6,6,.7,0,'#4a2118');
 for(let i=0;i<4;i++){
   const x=49.5+i*1.3;
   bs(N,'metal',x,-5,0,.18,1.3,1.05);
   if(reading){
     bx(N,'dark',x,-5,1.05,.188,1.31,.035);
     bx(N,'green',x,-5.49,1.086,.086,.103,.005);
     if(i<3)bx(N,'glass',x+.255,-5,.26,.32,.016,.71);
   }
 }
 if(reading){
   for(let x=57.38;x<65.28;x+=.096)bx(F,'libTimber',x,23.126,.085,.073,.053,.958);
   bx(F,'stackEdge',61.3,23.10,1.025,8.04,.08,.064);
   bx(F,'light',61.3,23.087,1.071,7.98,.037,.018);
   for(const x of [58.55,61.3,64.05]){
     bx(F,'dark',x,23.66,1.15,.22,.15,.023);
     bx(F,'metal',x,23.66,1.16,.045,.055,.19);
     bx(F,'dark',x,23.66,1.26,.52,.044,.32);
     bx(F,'screen',x,23.685,1.275,.49,.009,.29);
   }
 }
 for(let u=17;u<60;u+=9)for(const v of[3.2,12])if(!(v===12&&u>50))desk(F,u+3.5,v,0,6.5);
 bs(F,'oak',66.2,8.4,0,1,6,.75);
 /* first floor: reading hall beside the stair, stacks along the south wall */
 for(let s=5;s<28;s+=7.6)for(const t of[-4.85])desk(S,s,t,LV[1],6);
 booth(F,24,13,LV[1]);sign(N,'Seating area',33,-1.1,LV[1]+3.1,3.2,.45,0,'#231815');
 for(const z of LV.slice(1)){for(let u=19.6;u<56;u+=2)shelf(F,u,3.6,z,4.8);if(z>9)for(const u of[22,31])desk(F,u,13,z,6);desk(F,65,3.4,z,7);sign(F,['First floor','Second floor','Third floor'][LV.indexOf(z)-1],16.4,.55,z+3,3,.45,Math.PI,'#231815');bx(F,'metal',36,6.9,z+3.35,50,.5,.5)}
 inLibrary=false;
 if(reading){
   for(let s=3;s<27;s+=3.4)reading.contact(S,s,-2.95,LV[1],.81);
   reading.finish();
   const posts=new THREE.InstancedMesh(new THREE.CylinderGeometry(.012,.012,1.02,6),new THREE.MeshStandardMaterial({color:0xb9bdbf,metalness:.29,roughness:.38}),roundBars.length);
   roundBars.forEach(([x,y,z],i)=>posts.setMatrixAt(i,new THREE.Matrix4().makeTranslation(x,y,-z)));
   world.add(posts);
 }
 LC.lights.push({q:2,p:[[30,8],[52,28],[48,17],[66,10],[22,12],[60,5]].map(p=>F.at(...p))});
 const pl=(n,u,v,z,tu,tv)=>{const a=F.at(u,v),b=F.at(tu,tv);LC.places.push({n,x:a[0],y:a[1],z,yaw:Math.atan2(-(b[0]-a[0]),b[1]-a[1]),tour:'library',in:1})};
 pl('Library: ground floor',34.5,24.2,0,60,17.6);pl('Library: reading hall, first floor',36.5,20,LV[1],66,13);pl('Library: book stacks, third floor',38,12,LV[3],66,16)}

/* ---------- LT block (west): atrium, stairs and theatres from the published plans, section and photographs ---------- */
{const Q=C.parts[1],o=Q[4],e=Q[3],F=frame(o[0],o[1],Math.atan2(e[1]-o[1],e[0]-o[0])),P=Q.map(p=>F.inv(...p)),sA=Math.atan2(P[2][1]-P[1][1],P[2][0]-P[1][0]),S=F.sub(...P[1],sA),on=(s,t)=>F.inv(...S.at(s,t)),W=P[3][0];LC.ltb=F;
 shell(Q,[[3,W-30.5,1.6,0,3,'Lecture Theatres'],[1,38.5,1.6,0,3,'Lecture Theatres'],[3,W-30.5,1.6,8.5,11.5,'Lecture Theatres']],LC.top[1],TT,1,'lt');
 const hole=[on(4,1.4),on(33,1.4),on(33,6.6),[34,-25.6],[19,-24.6]],up=[[17,-23],[17,-19.6],[35,-19.6],[35,-23]];
 flatP('stonef',Q,[],.02);slab(F,P,[hole],LV[1]);slab(F,P,[hole,up],TV[2]);slab(F,P,[hole,up],TV[3]);slab(F,P,[],TT,'stonef');
 /* great stair: along the glass, up to the east; the second flight turns back west */
 const G=S.sub(5,4);flight(G,28,4.6,0,LV[1],'white','low');for(const v of[-2.24,2.24])rail(G,[0,v],[28,v],0,LV[1]);
 const G2=F.sub(35,-21.3,Math.PI);flight(G2,18,3,LV[1],LV[2],'white','low');for(const v of[-1.44,1.44])rail(G2,[0,v],[18,v],LV[1],LV[2]);
 flight(G2,18,3,TV[2],TV[3],'white','low');for(const v of[-1.44,1.44])rail(G2,[0,v],[18,v],TV[2],TV[3]);
 for(const z of TV.slice(1))for(let k=0;k<5;k++){if(z===LV[1]&&k===1)continue;rail(F,hole[k],hole[(k+1)%5],z)}
 for(const z of TV.slice(2)){rail(F,up[1],up[2],z);rail(F,up[3],up[0],z)}rail(F,up[2],up[3],TV[3]);
 /* theatres: timber-lined boxes on either side of the entrance hall, stacked over the atrium */
 const box=(m,u0,u1,v0,v1,z,h)=>bs(F,m,(u0+u1)/2,(v0+v1)/2,z,u1-u0,v1-v0,h),door=(u,v,z,n)=>{for(const k of[-.62,.62]){
    bx(F,'oak',u+k,v,z,1.18,.1,2.5);
    props?.door(F.sub(u+k,v,k>0?Math.PI:0),z,[1.32,2.5/2.9,1.48]);
  }sign(F,n,u,v-.1,z+3,2.6,.5,0,'#231815')};
 box('batten',8,26,-17.6,-.9,0,7.9);box('batten',35,53,-17.6,-.9,0,7.9);box('rust',5,15,-33,-20.8,0,7.9);
 box('batten',8,25,-14.5,-.9,LV[1],4.1);box('batten',36,53,-14.5,-.9,LV[1],4.1);
 box('rust',8,26,-15.5,-.9,LV[2],6.2);box('rust',34,53,-15.5,-.9,LV[2],6.2);
 box('batten',8,26,-15.5,-.9,TV[3],5.8);box('batten',34,53,-15.5,-.9,TV[3],5.8);
 [[21,-17.7,0,'LT 1'],[40,-17.7,0,'LT 2'],[20,-14.6,LV[1],'LT 3'],[41,-14.6,LV[1],'LT 4'],[21,-15.6,LV[2],'LT 5'],[39,-15.6,LV[2],'LT 6'],[21,-15.6,TV[3],'LT 7'],[39,-15.6,TV[3],'LT 8']].forEach(a=>door(...a));
 /* folded slatted ceiling over the stairs */
 {const a=on(1,.9),b=on(44,.9),c=[56,-16],d=[8,-16];q3('slat',P3(F.at(...a),TT-3.4),P3(F.at(...b),TT-3.4),P3(F.at(...c),TT-.8),P3(F.at(...d),TT-.8),24,8)}
 for(const s of[9,20,31,42])bs(S,'concrete',s,1,0,.9,.7,TT);for(const u of[28,34.4])bs(F,'concrete',u,-18.3,0,.8,.8,TT);
 for(const[u,v,r]of[[46,-20.5,.1],[52,-21,-.1],[29.5,-22,.2]])cafe(F,u,v,0,r);for(const z of[LV[1]])for(const[u,v]of[[44,-18],[51,-19]])cafe(F,u,v,z,.1);
 LC.lights.push({q:1,p:[[30,-8],[30,-21],[46,-20],[22,-28],[38,-24],[54,-20]].map(p=>F.at(...p))});
 const pl=(n,u,v,z,tu,tv)=>{const p=F.at(u,v),q=F.at(tu,tv);LC.places.push({n,x:p[0],y:p[1],z,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),in:1})};
 pl('Lecture Theatres: atrium',49,-19.5,0,24,-29);pl('Lecture Theatres: first floor',46,-17,LV[1],24,-26);pl('Lecture Theatres: third floor',46,-17,TV[3],24,-26)}

/* ---------- CSED (north block) ---------- */
{const Q=C.parts[0],o=Q[0],e=Q[4],F=frame(o[0],o[1],Math.atan2(e[1]-o[1],e[0]-o[0])),P=Q.map(p=>F.inv(...p)),W1=P[1],W2=P[2],sA=Math.atan2(W2[1]-W1[1],W2[0]-W1[0]),S=F.sub(...W1,sA),on=(s,t)=>F.inv(...S.at(s,t));LC.cs=F;
 /* window bays and piers of the hall, counted from the corner by the main entrance: wide window, pier, narrow window, pier, one set per bay of the plan (9.5 m); the user's clip 16 of 28 December 2026 */
 {const sl=Math.hypot(W2[0]-W1[0],W2[1]-W1[1]),W=[],R=[],cut=(L,a,b)=>{a=Math.max(a,.6);b=Math.min(b,sl-.6);for(const[p,q]of a<42.3&&b>46.7?[[a,42.3],[46.7,b]]:a<42.3?[[a,Math.min(b,42.3)]]:[[Math.max(a,46.7),b]])if(q-p>.45)L.push([sl-(p+q)/2,(q-p)/2])};
  for(let k=0;k<7;k++){const o=.4+9.5*k;cut(R,o,o+1.4);cut(W,o+1.4,o+6.8);cut(R,o+6.8,o+8.1);cut(W,o+8.1,o+9.5)}cut(R,41.5,42.3);cut(R,46.7,47.5);
  LC.csPier=R;LC.csRow=W;LC.csWin={1:W.flatMap(([u,w])=>[[u,w,.28,3.42],[u,w,4.35,7.6]]),2:[[14.2,3.5,4.35,7.6]]}}
 shell(Q,/* ground floor doors on the south-east face and near the west end of the south-west face, as in the architects' plan; the opening in the east wall is the front of the cafe (csedground.js) */[[2,14.7,2.4,0,3,'CSED'],[1,16.2,1.7,0,3,'CSED'],[1,52,1.6,8.5,11.5,'Computer Science & Engineering'],[3,4.7,4.15,0,3.6],[3,19.55,2,0,3.2]],LC.top[0],CT,1,'csed');
 const a=[14,-11.5],b=on(15.7,.5),c=on(46,.5),k=(-11.5-c[1])/Math.cos(sA),d=[c[0]-Math.sin(sA)*k,-11.5],D=F.sub(67.9,-16.35),sh=HOLE.map(p=>F.inv(...D.at(...p)));
 const deck=[P[0],P[1],on(15.7,0),b,a,d,c,on(46,0),P[2],P[3],P[4]];
flatP('cfloor',Q,[],.02);/* landing in front of the small stair and the lift */const bridge=[[63.6,-11.5],[63.6,-24.3],[65.5,-24.3],[74.6,-21.1],[74.6,-16.5],[67.9,-16.5],[67.9,-11.5]],strip=[[1.2,-.4],[1.2,-11.5],...bridge,[73.4,-11.5],[73.4,-.4]];
 slab(F,strip,[],CV[1]);for(const z of CV.slice(2,5))slab(F,deck,[sh],z);slab(F,deck,[sh],CT,'stonef');slab(F,strip,[],CV[6]);slab(F,strip,[],CV[7]);LC.csTop=poly(F,strip);
 atrium(F,[a,b,c,d],[[17,-13.5],on(18,.5),on(43.5,.5),[d[0]-3,-13.5]],1,CT,CR);
 {const w=[on(18,.5),on(43.5,.5)];q3('inner',P3(F.at(...w[1]),CT),P3(F.at(...w[0]),CT),P3(F.at(...w[0]),CR),P3(F.at(...w[1]),CR),3,1)}
 /* big stair along the window wall: four short flights with landings, stepped underside, one deep beam below (clip 16) */
 const G=S.sub(19,3.5);{const w=3.4,rh=LV[1]/50,tr=.31,ld=(27-50*tr)/3,pr=[[0,0]];let u=0,k=0;for(const[i,m]of[12,13,12,13].entries()){for(let j=0;j<m;j++,k++,u+=tr){const z=(k+1)*rh;bx(G,'white',u+tr/2,0,Math.max(0,z-.34),tr+.02,w,Math.min(.34,z))}pr.push([u,k*rh]);if(i<3){bx(G,'white',u+ld/2,0,k*rh-.34,ld+.02,w,.34);if(i)bs(G,'white',u+ld/2,-.2,0,1.3,.4,k*rh-.9);u+=ld;pr.push([u,k*rh])}}
  const V=(a,v,z)=>P3(G.at(a,v),Math.max(0,z)),v0=-.5,v1=.1;for(let i=0;i+1<pr.length;i++){const[[a,y0],[c,y1]]=[pr[i],pr[i+1]];q3('white',V(a,v0,y0-.98),V(c,v0,y1-.98),V(c,v0,y1-.2),V(a,v0,y0-.2));q3('white',V(c,v1,y1-.98),V(a,v1,y0-.98),V(a,v1,y0-.2),V(c,v1,y1-.2));q3('white',V(a,v1,y0-.98),V(c,v1,y1-.98),V(c,v0,y1-.98),V(a,v0,y0-.98));for(const v of[-w/2+.07,w/2-.07])rail(G,[a,v],[c,v],y0,y1)}
  const y=(X,Y)=>{const t=clamp(G.inv(X,Y)[0],0,27);let i=0;while(i<pr.length-2&&t>pr[i+1][0])i++;const[a,c]=[pr[i],pr[i+1]];return a[1]+(c[1]-a[1])*clamp((t-a[0])/(c[0]-a[0]),0,1)};
  solid(poly(G,R4(13.5,0,27,w)),[],0,0,'',{yf:y,bf:(X,Y)=>{const z=y(X,Y);return z<2.75?0:z-.95}})}
 const cS=S.inv(...F.at(...d));for(const z of CV.slice(2,5)){rail(F,a,d,z);rail(F,b,a,z);const r=S.sub(46,.5,Math.PI/2),len=Math.hypot(d[0]-c[0],d[1]-c[1]);z===CV[2]?rail(r,[4.7,0],[len,0],z):rail(r,[0,0],[len,0],z);
  for(const[p,q]of[[a,d],[b,a],[d,c]]){const l=Math.hypot(q[0]-p[0],q[1]-p[1]);bx(F.sub(...p,Math.atan2(q[1]-p[1],q[0]-p[0])),'concrete',l/2,0,z-1,l,.25,1)}}
 shaft(D,CV);
 /* first, sixth and seventh floor: gallery along the rooms with a landing at the stair */
 for(const z of[CV[1],CV[6],CV[7]]){for(const[p,q]of[[strip[1],[63.6,-11.5]],[[63.6,-11.5],[63.6,-24.2]],[[63.6,-24.2],[65.4,-24.2]],[[67.9,-12.4],[67.9,-11.5]],[[67.9,-11.5],[73.4,-11.5]]])rail(F,p,q,z);const lo=z===CV[1]?0:z===CV[6]?CT:CV[6];for(const[u,v]of[[63.9,-23.9],[54,-11.2]])bs(F,'concrete',u,v,lo,.35,.35,z-lo-.5)}
 /* small stair and lift behind concrete walls (sketch by the user, 27 December 2026; sizes from the architects' plan): stair in the north half with one plain door, lift lobby open to the west, lift door in the wall towards the stair.
    The small stair has no door on the second floor: the big stair in the hall serves that floor. */
 {const wall=(a,b,open)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),E=F.sub(...a,Math.atan2(b[1]-a[1],b[0]-a[0]));for(const[p,q,z0,z1]of LC.pieces(l,0,CU-.3,open))bs(E,'concrete',(p+q)/2,0,z0,q-p,.2,z1-z0);return E},W0=[65.5,-12.45];
  const E=wall(W0,[65.5,-24.2],CV.flatMap((z,i)=>[...(i===2?[]:[[2.15,.6,z,z+2.25]]),[9.1,1,z,z+2.6]]));wall(W0,[74.7,-12.45],[]);wall([65.6,-16.62],[74.7,-16.62],[]);wall([65.6,-19.1],[74.7,-19.1],[]);wall([65.45,-24.2],[74.7,-21],[]);
  CV.forEach((z,i)=>{if(i!==2){for(const s of[-1,1])bx(E,'timber',2.15+s*.57,-.02,z,.07,.26,2.25);bx(E,'timber',2.15,-.02,z+2.18,1.2,.26,.07);sign(E,'Stairs',2.15,-.13,z+2.5,.8,.22,0,'#1f7a3f')}
   sign(E,'Lift',9.1,-.13,z+2.85,.7,.24,0,'#231815');bx(F,'dark',71.6,-19.215,z+.02,1.5,.04,2.36);for(const s of[-1,1])bx(F,'metal',71.6+s*.315,-19.24,z+.03,.61,.04,2.2);bx(F,'dark',72.7,-19.215,z+1.02,.12,.04,.24);bx(F,'screen',71.6,-19.24,z+2.42,.34,.03,.14);if(z<CT)bx(F,'concrete',74.25,-20.1,z,.1,2.1,CV[i+1]-z-.5);else bx(F,'concrete',74.25,-20.1,z,.1,2.1,(CV[i+1]||CU)-z-.4)})}
 /* glass screens in timber frames between corridor and atrium, as in the tour */
 for(const z of[CV[1],CV[3]]){const u0=z===CV[1]?15:a[0]+.3,u1=z===CV[1]?52:d[0]-.3,h=3.6,n=Math.round((u1-u0)/1.25);bx(F,'glass',(u0+u1)/2,-11.42,z,u1-u0,.03,h);so(F,(u0+u1)/2,-11.42,u1-u0,.12,z,z+h);for(let k=0;k<=n;k++)bx(F,'timber',u0+(u1-u0)*k/n,-11.42,z,.07,.16,h);for(const t of[0,h-.09])bx(F,'timber',(u0+u1)/2,-11.42,z+t,u1-u0,.16,.09)}
 /* roof over the two upper floors and the stair head */
 for(const[u0,u1,v0,v1]of[[1.2,64.9,-9.3,-.4],[65.3,74.7,-24.4,-12.3]]){bx(F,'concrete',(u0+u1)/2,(v0+v1)/2,CU-.3,u1-u0,v1-v0,.3);so(F,(u0+u1)/2,(v0+v1)/2,u1-u0,v1-v0,CU-.3,CU)}bs(F,'white',64.75,-4.4,CV[7],.2,8,CU-CV[7]-.3);rail(F,[64.8,-11.4],[64.8,-8.5],CV[7]);/* plant on the open roof behind it: aerial.js */
 /* roof terrace on the fifth floor: stone beds with shrubs */
 for(const[u,v,w,t]of[[57.5,-20,6,1.6],[6.5,-14.8,7,1.4],[50.5,-21.5,1.4,5]]){bs(F,'red',u,v,CT,w,t,.5);const m=Math.round(w*t*3);for(let k=0;k<m;k++)bx(F.sub(u+(rnd()-.5)*(w-.5),v+(rnd()-.5)*(t-.5),rnd()*3),k%3?'foliage':'leafTip',0,0,CT+.45,.3+rnd()*.3,.25+rnd()*.3,.25+rnd()*.55)}
 for(const u of[14.4,23.2,32,40.8])bs(F,'concrete',u,-10.95,0,.9,.5,CT);/* the wall and pier that carry the east end stand in csedhall.js */
 /* rooms behind timber and frosted glass fronts */
 for(const[i,z]of CV.entries()){const h=i===7?CU-.3-z:CV[i+1]-z-.5,H=h-.25,lab=i===0||i===2,g0=33,g1=34.8,E1=i===7?64.7:73.6;
  for(const[p,q]of lab?[[1,g0],[g1,E1]]:[[1,E1]]){const l=q-p,A=F.at(p,-8.4),Z=F.at(q,-8.4);if(i)/* ground floor: csedhall.js */q3('office',P3(A,z),P3(Z,z),P3(Z,z+H),P3(A,z+H),l/7.8,1);so(F,(p+q)/2,-8.3,l,.2,z,z+h);bx(F,'white',(p+q)/2,-8.25,z+H,l,.24,h-H);if(lab)bx(F,'white',(p+q)/2,-8.15,z,l,.1,H)}
  if(lab){bx(F,'timber',(g0+g1)/2,-8.3,z+2.5,g1-g0,.24,h-2.5);so(F,(g0+g1)/2,-8.3,g1-g0,.2,z+2.5,z+h);sign(F,z?'Lab, second floor':'Computer lab',(g0+g1)/2,-8.48,z+2.95,1.7,.4,0,'#b3261e');
   /* open lab with rows of PCs */for(const u of[24,46])bs(F,'white',u,-4.2,z,.15,8.2,h);
   for(let u=26.4;u<45;u+=3.1)for(const v of[-2.9]){
     if(props){props.lab(F.sub(u,v,Math.PI/2),z,4.2,1.5,4,so);continue}
     bx(F,'white',u,v,z+.7,1.5,4.2,.05);bx(F,'metal',u,v,z,.06,4,1.15);so(F,u,v,1.5,4.2,z,z+.8);for(let i=0;i<4;i++)for(const s of[-1,1]){bx(F,'dark',u+s*.22,v-1.55+i*1.03,z+.86,.05,.56,.34);bx(F,'screen',u+s*.25,v-1.55+i*1.03,z+.88,.012,.52,.3);bx(F,'dark',u+s*.55,v-1.55+i*1.03,z+.75,.16,.42,.03);chair(F,u+s*1.02,v-1.55+i*1.03,z,s>0?Math.PI:0)}}}
  if(z)sign(F,'Faculty offices',21,-8.48,z+(i===7?2.3:3.1),2.6,.5,0,'#b3261e');if(z)sign(F,['First floor','Second floor','Third floor','Fourth floor','Fifth floor','Sixth floor','Seventh floor'][i-1],54,-8.48,z+(i===7?2.3:3.1),2.6,.5,0,'#231815')}
 bx(F,'rust',73.9,-25.2,3.62,.2,7.8,3.98);bs(F,'rust',7,-11.75,0,12,.2,7.6);
 for(const[u,v,r]of[[8.5,-14.6,.1],[26,-15.6,-.1],[32,-14.4,.2],[38,-15.4,0],[44,-14,-.15],[29,-19,.1],[42,-19.5,0],[48,-20,.2],[58,-26,.1],[59,-18.5,0]])cafe(F,u,v,0,r);
 if(water?.long)for(const[s,v,r]of[[47.4,7.4,.02],[51,7.3,-.03],[54.5,7.5,.02],[37.2,7.5,0],[40.8,7.4,.03],[44.2,7.6,-.02],[49.3,4.4,.02],[53,4.5,-.02]])water.long(S.sub(s,v,r),0,so);/* long tables by the windows (clip 16) */
 for(const z of CV.slice(2,5))for(const[u,v]of[[62,-28],[58,-18],[7,-13]])cafe(F,u,v,z,.1);
 LC.lights.push({q:0,p:[[20,-14],[34,-15],[46,-16],[36,-4],[60,-24],[69,-26]].map(p=>F.at(...p))});
 const pl=(n,u,v,z,tu,tv)=>{const p=F.at(u,v),q=F.at(tu,tv);LC.places.push({n,x:p[0],y:p[1],z,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),tour:'csed',in:1})};
 pl('CSED: atrium',50.5,-23.5,0,20,-14);pl('CSED: computer lab',34,-7,0,40,-2);pl('CSED: faculty corridor, second floor',50,-10,CV[2],25,-22);pl('CSED: fourth floor, under the glass roof',50,-10,CV[4],25,-22);pl('CSED: fifth floor terrace, above the glass roof',62,-13.4,CT,30,-14);pl('CSED: small stair and lift, behind the wall',60.5,-18,0,66,-18.4);pl('CSED: seventh floor, eighth level',62.4,-10.2,CV[7],40,-12.5)}

/* ---------- lecture theatre pavilion under the plaza ---------- */
for(const[main,lp]of[[1,LC.lp],[0,LC.lp2]]){const[ ,A,b]=lp,F=frame(A[0],A[1],Math.atan2(b[1]-A[1],b[0]-A[0])),L=Math.hypot(b[0]-A[0],b[1]-A[1]),W=12,H=6.4;if(main)LC.lt=F;
 const wl=(G,l,D=[])=>{for(const[p,q,z0,z1]of LC.pieces(l,0,H,D)){bx(G,'brickw',(p+q)/2,.1,z0,q-p,.2,z1-z0);bx(G,'batten',(p+q)/2,.26,z0,q-p,.12,z1-z0);so(G,(p+q)/2,.17,q-p,.34,z0,z1)}};
 wl(F,L,[[12.6,.95,0,2.4]]);wl(F.sub(L,0,Math.PI/2),W);wl(F.sub(L,W,Math.PI),L);wl(F.sub(0,W,-Math.PI/2),W);
 flatP('stonef',poly(F,[[0,0],[L,0],[L,W],[0,W]]),[],.02);bx(F,'concrete',L/2,W/2,H,L+.4,W+.4,.3);bx(F,'slat',L/2,W/2,H-.25,L-.6,W-.6,.12);
 for(let i=0;i<7;i++){const u=9.6-i*1.3,z=i*.26;if(i)bs(F,'stonef',(u+.65)/2-.1,W/2,z-.26,u+.05,W-.7,.26);
  if(props){
    for(let j=0;j<15;j++)props.lectureSeat(F.sub(u-.68,2.08+j*.56),z);
    for(let j=0;j<5;j++)props.writingDesk(F.sub(u-.17,2.64+j*1.68),z);
    continue;
  }
  bx(F,'orange',u,W/2,z+.1,.06,8.4,.68);bx(F,'oak',u-.17,W/2,z+.76,.42,8.4,.05);
  bx(F,'orange',u-.68,W/2,z+.43,.4,8.4,.05);bx(F,'orange',u-.9,W/2,z+.45,.05,8.4,.42);for(let v=2;v<10.4;v+=1.6)bx(F,'metal',u-.5,v,z,.5,.06,.43)}
 so(F,5,W/2,9.3,8.5,0,4.2);
 bx(F,'metal',L-.42,W/2,1.5,.05,6.4,3.3);bx(F,'screen2',L-.46,W/2,1.6,.05,6.1,3.1);bs(F,'orange',L-2,2.6,0,.6,1.3,1.1);bs(F,'dark',L-1.2,9.8,0,.7,.7,.8);
 for(const u of[4,8,12])for(const v of[2.5,6,9.5])bx(F,'light',u,v,H-.3,.3,.3,.05);
 sign(F,'Lecture theatre',12.6,-.05,3,3.4,.55);sign(F,'Exit',12.6,.4,2.8,.9,.3,Math.PI,'#1f7a3f');
 LC.lights.push({box:poly(F,[[0,0],[L,0],[L,W],[0,W]]),p:[[4,4],[4,8],[8,6],[12,3],[12,9],[8,2]].map(p=>F.at(...p))});
 if(!main)continue;const p=F.at(12.9,1.3),q=F.at(5,8);LC.places.push({n:'Lecture theatre',x:p[0],y:p[1],z:0,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),tour:'csed',in:1})}

/* ---------- under and over the plaza: beam grid, open courts, seating stair, spirals, pool, cafe ---------- */
{const PA=.1288,O=frame(0,0,PA),D=LC.flat,HL=LC.holes,Z=8.5,U=8.1,
 /* openings inside the level plaza; the one over the east ramp lies outside it and must not take part in the beam grid */
 LH=HL.filter(q=>q!==window.DEANS_PLAN.HOLE);
 /* deep concrete beams: close ribs, main frames and long diagonals */
 /* spacing and directions from the architects' plan (reflected ceiling plan 00), every set passes through the point p; the two piers in the pool stand where main beams cross */
 const beams=(A,step,p0,w,h)=>{const F=frame(330,30,A),P=D.map(p=>F.inv(...p)),H=LH.map(q=>q.map(p=>F.inv(...p))),us=P.map(p=>p[0]),c0=F.inv(...p0)[0];for(let u=c0-Math.floor((c0-Math.min(...us))/step)*step;u<Math.max(...us);u+=step)for(const[c,d]of lines(P,H,u))if(d-c>.8)bx(F,'concrete',u,(c+d)/2,U-h,w,d-c,h)};
 {const E0=[386.48,52.11],mid=[E0[0]-.86,E0[1]-.11];beams(PA,1.735,mid,.27,.42);beams(PA,12.5,E0,.8,.86);beams(PA+Math.PI/2,5,[E0[0],E0[1]+2.5],.2,.66);beams(PA+Math.PI/2,25,[E0[0],E0[1]+9.6],.7,.8);beams(PA+.366-Math.PI/2,4.67,[E0[0],E0[1]+2.5],.18,.64);beams(PA+.366-Math.PI/2,14,E0,.8,.86)}
 {const F=frame(330,30,PA),P=D.map(p=>F.inv(...p)),H=LH.map(q=>q.map(p=>F.inv(...p)));for(let u=-60;u<75;u+=10)for(const[c,d]of lines(P,H,u+.1)){
    for(let v=c+4;v<d-4;v+=9){
      bx(F,'light',u+.1,v,6.942,.135,2.52,.062);
      bx(F,'metal',u+.1,v,7.002,.16,2.56,.042);
      for(const end of [-1,1])bx(F,'dark',u+.1,v+end*1.04,7.044,.014,.014,1.056);
    }
    if(water&&d-c>2){
      const [x,y]=F.at(u+1.16,(c+d)/2);
      put('firePipe',new THREE.CylinderGeometry(.045,.045,d-c-.28,10).rotateX(Math.PI/2).rotateY(PA).translate(x,7.164,-y));
      for(let v=c+1;v<d-.48;v+=3.8){
        bx(F,'metal',u+1.16,v,7.176,.016,.016,.93);
        const [a,b]=F.at(u+1.16,v);
        put('metal',new THREE.CylinderGeometry(.054,.054,.057,10).rotateX(Math.PI/2).rotateY(PA).translate(a,7.164,-b));
      }
    }
  }}
 /* rims of the openings: concrete beam, red stone kerb, railing. They follow the deck: level on the plaza, sloping on the ramps */
 const deckZ=ctx.podiumY,
 /* box along u from a to e whose foot runs from za to zb */
 beam=(F,m,a,e,za,zb,dv,dh)=>{const[x,y]=F.at((a+e)/2,0),g=boxAt(e-a,dh,dv,x,dh/2,-y,F.A),P=g.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,P.getY(i)+za+(zb-za)*(F.inv(P.getX(i),-P.getZ(i))[0]-a)/(e-a));g.computeVertexNormals();put(m,g)};
 const line=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[frame(a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0])),l]},wallSide=(a,b)=>C.parts.some(Q=>edges(Q).some(([p,q])=>[a,b].every(m=>{const dx=q[0]-p[0],dy=q[1]-p[1],k=clamp(((m[0]-p[0])*dx+(m[1]-p[1])*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(m[0]-p[0]-dx*k,m[1]-p[1]-dy*k)<.75})));
 const gaps=[[0,6,9.1,11.9],[4,1,17.9,20.7],[2,1,-1,99]];
 HL.forEach((H,h)=>edges(H).forEach(([a,b],i)=>{const[F,l]=line(a,b);const z=u=>deckZ(...F.at(u,0));beam(F,'concrete',-.05,l+.05,z(-.05)-1.2,z(l+.05)-1.2,.36,1.18);if(wallSide(a,b))return;const g=gaps.find(g=>g[0]===h&&g[1]===i);
  for(const[p,q]of g?[[0,g[2]],[g[3],l]]:[[0,l]])if(q-p>.3){beam(F,'red',p,q,z(p)-.45,z(q)-.45,.42,.67);rail(F,[p,0],[q,0],z(p),z(q))}}));
 /* prism on any four-sided footprint */
 const prism=(m,Q,z0,z1)=>{flatP(m,Q,[],z1);for(const[a,b]of edges(Q))q3(m,P3(a,z0),P3(b,z0),P3(b,z1),P3(a,z1))};
 /* seating stair from the concourse up to the deck, widening as it comes down */
 {const T1=[372.7,57],T2=[374.3,46.3],B1=[347.9,53.5],B2=[350.6,33],L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],n=17,h=Z/n,at=(t,w)=>L(L(T1,B1,t),L(T2,B2,t),w);
  for(let k=0;k<n-1;k++){const t0=k/(n-1),t1=(k+1)/(n-1),z=Z-(k+1)*h,wd=t=>Math.hypot(...[0,1].map(i=>at(t,1)[i]-at(t,0)[i])),e=2.3/wd(t0);prism('red',[at(t0,0),at(t1,0),at(t1,1),at(t0,1)],Math.max(0,z-.62),z);
   for(const[a,b]of[[.004,e],[1-e,.996]])for(const j of[1,2]){const q=t0+(t1-t0)*j/3;prism('red',[at(t0,a),at(q,a),at(q,b),at(t0,b)],z,z+h*(3-j)/3)}}
  const m1=L(T1,T2,.5),m2=L(B1,B2,.5),dx=m2[0]-m1[0],dy=m2[1]-m1[1],l2=dx*dx+dy*dy,y=(x,yy)=>Z*(1-clamp(((x-m1[0])*dx+(yy-m1[1])*dy)/l2,0,1));
  solid([T1,B1,B2,T2],[],0,0,'',{yf:y,bf:(x,yy)=>{const z=y(x,yy);return z<2.6?0:z-.9}});
  q3('concrete',P3(at(.0,0),Z-1.15),P3(at(.0,1),Z-1.15),P3(at(.87,1),0),P3(at(.87,0),0),5,5);
  for(const w of[0,1]){const a=at(0,w),b=at(1,w);{const e=at(.87,w);q3('cpl',P3(a,Z-1.2),P3(e,0),P3(e,Z*.13+.1),P3(a,Z-.45),6,1)}for(let k=0;k<n-1;k++){const o=w?.004:-.004,p=at(k/(n-1),w+o),q=at((k+1)/(n-1),w+o),z=Z-(k+1)*h;q3('cpl',P3(p,Math.max(0,z-.75)),P3(q,Math.max(0,z-.75)),P3(q,z-.02),P3(p,z-.02),.6,.3);for(const j of[1,2]){const c=at((k+j/3)/(n-1),w+o);q3('cpl',P3(p,z-.03),P3(c,z-.03),P3(c,z+h*(3-j)/3-.01),P3(p,z+h*(3-j)/3-.01),.4,.1)}}const F=frame(0,0,0),s=w?.12:-.12,k=at(.98,w);rail(F,[a[0],a[1]+s],[k[0],k[1]+s],Z,.17)}
  LC.places.push({n:'Skywalk stairs (seating steps)',x:341.8,y:36.5,z:0,yaw:Math.atan2(-(372-341.8),51-36.5)})}
 /* cast concrete spiral stairs, 280 degrees each */
 const spiral=(x,y,r0,r1,a1,mast)=>{const n=52,da=280/n*Math.PI/180,a0=a1-n*da,pt=(r,i)=>[x+Math.cos(a0+i*da)*r,y+Math.sin(a0+i*da)*r];
  for(let i=0;i<n;i++){const z=Z*(i+1)/n,z0=Z*i/n,Q=[pt(r0,i),pt(r1,i),pt(r1,i+1),pt(r0,i+1)];flatP('white',Q,[],z);q3('white',P3(Q[0],z0),P3(Q[1],z0),P3(Q[1],z),P3(Q[0],z));
   const b0=Math.max(0,z0-.55),b1=Math.max(0,z-.55);q3('concrete',P3(Q[0],b0),P3(Q[3],b1),P3(Q[2],b1),P3(Q[1],b0));solid(Q,[],z<2.4?0:z-.55,z,'');
   for(const[r,t]of[[r0,-.18],[r1,.18]]){const A=pt(r,i),B=pt(r,i+1),E=pt(r+t,i),G=pt(r+t,i+1),h0=z0+1.15,h1=z+1.15;q3('concrete',P3(A,b0),P3(B,b1),P3(B,h1),P3(A,h0),.3,.5);q3('concrete',P3(E,b0),P3(G,b1),P3(G,h1),P3(E,h0),.3,.5);q3('concrete',P3(A,h0),P3(B,h1),P3(G,h1),P3(E,h0));q3('concrete',P3(A,b0),P3(B,b1),P3(G,b1),P3(E,b0));solid([A,B,G,E],[],Math.max(0,z-.75),z+1.1,'')}}
  /* the stair on the CSED side winds round a thick concrete pillar that also carries the deck edge (2026 satellite view, user on site) */
  if(mast){const g=new THREE.CylinderGeometry(mast,mast,7.4,40);g.translate(x,3.7,-y);put('concrete',g);const k=new THREE.CylinderGeometry(mast+.02,mast+.02,.12,40);k.translate(x,.06,-y);put('dark',k);solid([...Array(16)].map((_,i)=>[x+Math.cos(i/16*6.2832)*mast,y+Math.sin(i/16*6.2832)*mast]),[],0,7.4,'')}
  else for(const i of[20,38]){const[px,py]=pt((r0+r1)/2,i),z=Z*i/n-.5;const g=new THREE.CylinderGeometry(.32,.32,z,20);g.translate(px,z/2,-py);put('concrete',g);const c=frame(px,py,0);so(c,0,0,.6,.6,0,z)}};
 spiral(274.5,78.15,1.95,4.9,3.625,.85);spiral(316.3,-20.3,3.8,6.4,.499);
 LC.places.push({n:'Skywalk spiral stairs (library side)',x:309.5,y:-15,z:0,yaw:Math.atan2(-(316.3-309.5),-20.3+15)},{n:'Skywalk spiral stairs (CSED side)',x:283,y:73.5,z:0,yaw:Math.atan2(-(274.5-283),78.15-73.5)});
 /* the waterbody: round pool with a dark granite kerb and ringed jets */
 {const x=380.2,y=46.2,r=11.4,c=[...Array(64)].map((_,i)=>[x+Math.cos(i/64*6.2832)*r,y+Math.sin(i/64*6.2832)*r]);
  if(water){
    water.pool(frame(x,y,0));
    solid(c,[],0,1,'Waterbody Cafe',{l:1,note:'Pool and fountain under the plaza'});
  }else{flatP('waterp',c.map(p=>[x+(p[0]-x)*.95,y+(p[1]-y)*.95]),[],.4);
  edges(c).forEach(([a,b])=>{const[F,l]=line(a,b);bx(F,'granite',l/2,.27,0,l+.06,.55,.5)});solid(c,[],0,1,'Waterbody Cafe',{l:1,note:'Pool and fountain under the plaza'});
  const jet=(p,q,h,w)=>{const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],g=new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(...P3(p,.4)),new THREE.Vector3(...P3(m,h*2)),new THREE.Vector3(...P3(q,.4))),14,w,5);put('jet',g)};
  for(let i=0;i<28;i++){const a=i/28*6.2832;jet([x+Math.cos(a)*8.4,y+Math.sin(a)*8.4],[x+Math.cos(a)*4.6,y+Math.sin(a)*4.6],2.3,.035)}for(let i=0;i<8;i++){const a=i/8*6.2832;jet([x+Math.cos(a)*.3,y+Math.sin(a)*.3],[x+Math.cos(a)*1.7,y+Math.sin(a)*1.7],3.4,.05)}
  for(let i=0;i<12;i++){const a=i/12*6.2832;bx(frame(x+Math.cos(a)*6.4,y+Math.sin(a)*6.4,a),'light',0,0,.36,.2,.2,.06)}}
 }
 /* cafe: the kiosk itself is in mirrorcafe.js; here are the tables in front of it and round the pool */
 {const MP=window.MIRROR_PLAN,F=frame(...MP.O,MP.A);if(water?.long)for(const[u,v]of MP.TABLES)water.long(F.sub(u,v,(u*7%3-1)*.03),0,so);
  for(const[x,y,r]of[[391.8,38.6,.3],[395,43.5,-.2],[394.2,49.5,.1],[395.6,34.5,.5],[391.6,56.2,.2],[386.5,60.5,0],[380.5,61.6,.2],[374.4,61.3,-.1],[381,66.2,.1],[375,67,.3],[391.5,63.4,-.2]])cafe(frame(x,y,0),0,0,0,r);}
 /* long glass pavilion on the north side */
 {const F=frame(274.1,53.5,.1355),L=42.4,w=12,H=4.7,gl=(G,l,D=[])=>{for(const[p,q,z0,z1]of LC.pieces(l,0,H,D))bs(G,'glass',(p+q)/2,0,z0,q-p,.07,z1-z0);for(let u=0;u<=l+.01;u+=l/Math.round(l/2.4))if(!D.some(d=>Math.abs(u-d[0])<d[1]-.05))bx(G,'dark',u,0,0,.09,.16,H);bx(G,'dark',l/2,0,2.7,l,.08,.08);bx(G,'dark',l/2,0,0,l,.12,.1)};
  gl(F,L,[[10,1.2,0,2.7],[32,1.2,0,2.7]]);gl(F.sub(L,0,Math.PI/2),w);gl(F.sub(L,w,Math.PI),L,[[10.4,1.2,0,2.7]]);gl(F.sub(0,w,-Math.PI/2),w);bx(F,'concrete',L/2,w/2,H,L+.8,w+.8,.35);
  bs(F,'timber',L/2,w/2+2,0,.25,w-4.2,H);bs(F,'oak',36,9.6,0,8,.8,1.05);bx(F,'white',36,9.6,1.05,8.2,1,.05);
  for(const[u,v]of[[4,3.5],[4,8.5],[10,8.7],[15.5,3.5],[16,8.8],[25,3.6],[25.6,8.6],[31.5,6.4],[38.5,4]])cafe(F,u,v,0,(u*7%3-1)*.12);for(let u=3;u<L;u+=6)bx(F,'light',u,w/2,H-.1,.12,7,.05);
  sign(F,'Student lounge',L/2,-.12,3.6,4.6,.6,0,'#231815');const p=F.at(38.5,-4),q=F.at(20,6);LC.places.push({n:'Student lounge (glass pavilion)',x:p[0],y:p[1],z:0,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1])})}
 /* service rooms between the two theatres */
 {const F=frame(...LC.lpm,LC.lt.A);bs(F,'brickw',0,0,0,17.2,11.4,6.4);for(const e of[-1,1])for(const u of[-4.5,4.5])bx(F,'oak',u,e*5.72,0,1.9,.08,2.4)}
 /* the rooms under the ramps are in deans.js (east) and westramp.js (west) */}

if(props){
  // Freestanding rack against the column and a hooded bin beside the north pavilion.
  const fire=frame(398.64,51.94,.13),bin=frame(314.88,58.12,.1355);
  props.buckets(fire);
  so(fire,0,0,1.04,.45,0,1.32);
  props.bin(bin);
  so(bin,0,0,.48,.48,0,1.03);
}
water?.finish();
/* ---------- materials and merge ---------- */
const slats=(base,line,n=16,bg)=>{const[c,g]=canvas(512);g.fillStyle=bg||base;g.fillRect(0,0,512,512);for(let i=0;i<n;i++){const w=512/n;g.fillStyle=base;g.fillRect(i*w,0,w*(bg?.45:.92),512);g.globalAlpha=.12;for(let j=0;j<20;j++){g.fillStyle=rnd()<.5?'#000':'#fff';g.fillRect(i*w+rnd()*w*.4,rnd()*512,1.5,40+rnd()*160)}g.globalAlpha=1;g.fillStyle=line;if(!bg)g.fillRect((i+.92)*w,0,w*.08,512)}return tex(c)};
const books=(()=>{const[c,g]=canvas(512);g.fillStyle='#4a2c17';g.fillRect(0,0,512,512);const K=['#7c2f2a','#2d4d6e','#c9b27a','#3d5f45','#8a8d91','#d8d2c4','#523a63','#a8622c','#1f2a38'];for(let r=0;r<5;r++){let x=6;while(x<500){const w=5+rnd()*9,h=62+rnd()*24;if(rnd()<.93){g.fillStyle=K[rnd()*9|0];g.fillRect(x,r*102+96-h,w,h);g.fillStyle='#fff8';g.fillRect(x+1,r*102+80,w-2,6)}x+=w+1}g.fillStyle='#b06a2c';g.fillRect(0,r*102+96,512,7)}return tex(c)})();
/* glazing with the red stone screen beyond it: 8 m x 9.4 m */
const inner=(()=>{const[c,g]=canvas(1024);g.fillStyle='#b3aca0';g.fillRect(0,0,1024,1024);for(let y=0;y<2;y++)for(let x=0;x<4;x++){const X=x*256+34,Y=y*512+70,w=212,h=350,l=g.createLinearGradient(0,Y,0,Y+h);l.addColorStop(0,'#eef5f8');l.addColorStop(1,'#cfdcd2');g.fillStyle=l;g.fillRect(X,Y,w,h);for(let j=0;j<16;j++)if((j+x*3+y)%7){g.fillStyle=j%2?'#a4553f':'#8c3f2c';g.fillRect(X,Y+j*22,w,11)}g.fillStyle='#5b2a45';g.fillRect(X+w/2-3,Y,6,h);g.fillRect(X,Y+h*.62,w,6);g.strokeStyle='#5b2a45';g.lineWidth=8;g.strokeRect(X,Y,w,h)}return c})();
const office=(()=>{const[c,g]=canvas(1024,512);g.fillStyle='#8f3d14';g.fillRect(0,0,1024,512);const x=[0,130,260,520,650,780];x.forEach((X,i)=>{if(i===2||i===5){g.fillStyle='#b4511c';g.fillRect(X+8,70,i===2?230:226,442);g.fillStyle='#6d2c0d';g.fillRect(X+121,70,3,442);g.fillStyle='#d8d8d8';g.fillRect(X+104,300,8,46)}else{g.fillStyle='#dfe6e2';g.fillRect(X+10,20,112,470);g.fillStyle='#f4f8f6';g.fillRect(X+22,20,22,470)}});return tex(c)})();
const glz=(()=>{const[c,g]=canvas(256);g.clearRect(0,0,256,256);g.fillStyle='rgba(170,215,228,.2)';g.fillRect(0,0,256,256);g.fillStyle='#5f7277';for(let i=0;i<4;i++)g.fillRect(i*64,0,5,256);for(let i=0;i<4;i++)g.fillRect(0,i*64,256,4);return tex(c)})();
const pale=ground('#cfcac0',['#b9b4aa','#ddd9d0'],5000,3,g=>{g.strokeStyle='#a9a49a';g.lineWidth=2;for(let y=0;y<4;y++)for(let x=0;x<4;x++)g.strokeRect(x*128,y*128,128,128)}),flag=ground('#8f8a80',['#7b766d','#a39e94','#87827a'],9000,4,g=>{g.strokeStyle='#6d685f';g.lineWidth=2;for(let y=0;y<4;y++)for(let x=0;x<2;x++)g.strokeRect(x*256+(y%2)*128,y*128,256,128)});
const ripple=(()=>{const[c,g]=canvas(256),d=g.createImageData(256,256),k=6.28318/256,h=(x,y)=>Math.sin((3*x+2*y)*k)+Math.sin((-2*x+5*y)*k+1)*.7+Math.sin((7*x-3*y)*k+2)*.4+Math.sin((x+9*y)*k+4)*.35+Math.sin((11*x+6*y)*k)*.2;for(let y=0;y<256;y++)for(let x=0;x<256;x++){const i=(y*256+x)*4;d.data[i]=128+(h(x-1,y)-h(x+1,y))*170;d.data[i+1]=128+(h(x,y-1)-h(x,y+1))*170;d.data[i+2]=255;d.data[i+3]=255}g.putImageData(d,0,0);const t=tex(c);t.colorSpace=THREE.NoColorSpace;return t})();
const spray=(()=>{const[c,g]=canvas(256,32);g.fillStyle='#555';g.fillRect(0,0,256,32);for(let i=0;i<150;i++){g.fillStyle=rnd()<.6?'#fff':'#999';g.fillRect(rnd()*256,rnd()*32,4+rnd()*16,2)}const t=tex(c);t.colorSpace=THREE.NoColorSpace;return t})();
LC.tick=t=>{water?.tick(t);ripple.offset.set(t*.03%1,t*.021%1);spray.offset.x=-t*1.1%1};
const S=(o)=>new THREE.MeshStandardMaterial({roughness:.85,...o}),em=(c,i)=>S({color:c,emissive:c,emissiveIntensity:i});
const oakT=slats('#c98435','#b57428',4),M={
 concrete:[S({map:concrete,color:0xd8d4cc,side:2}),5],tile:[S({map:pale,color:0xe6dfd2,roughness:.4}),2.4],stonef:[S({map:flag,roughness:.6}),5],white:[S({color:0xd9d5cb}),1],rail:[S({color:0xb4b2ac,roughness:.5}),1],dark:[S({color:0x1c1e21,roughness:.7}),1],metal:[S({color:0x9fa4a7,roughness:.4,metalness:.5}),1],
 studyOak:[S({map:oakT,roughness:.34}),0],
 oak:[S({map:oakT,roughness:.45}),2],timber:[S({map:slats('#94694a','#563823',10)}),2],rust:[S({map:slats('#a2411d','#5d2410',8)}),4],batten:[S({map:slats('#c99a58','',14,'#1d1f24')}),2.4],slat:[S({map:slats('#b87840','#5d3616',16)}),1.6],brickw:[S({map:T.stone}),4],
 orange:[S({color:0xff7418,roughness:.45}),1],books:[S({map:books}),0],light:[em(0xfff4dc,2.6),1],screen:[em(0x5f8fc4,.7),1],screen2:[em(0xf4f7fa,.8),1],
 glass:[S({color:0x9fc4cc,transparent:true,opacity:.28,roughness:.05,side:2}),1],glazing:[S({map:glz,transparent:true,roughness:.08,side:2,depthWrite:false}),0],
 inner:[S({map:tex(inner),emissiveMap:tex(inner),emissive:0xffffff,side:2}),0],office:[S({map:office,side:2,emissiveMap:office,emissive:0xffffff,emissiveIntensity:.12}),0],
 red:[S({map:T.stone,color:0xe9d3c8,side:2}),5],granite:[S({color:0x24262a,roughness:.35}),1],waterp:[S({color:0x1d4650,roughness:.06,metalness:.25,normalMap:ripple,normalScale:new THREE.Vector2(.32,.32)}),3.2],jet:[S({color:0xf2fbff,transparent:true,opacity:.6,roughness:.2,alphaMap:spray,depthWrite:false,emissive:0x9fc6d4,emissiveIntensity:.25}),0],
 green:[S({color:0x9ccf22,emissive:0x5c8a00,emissiveIntensity:.18}),1],pale:[S({map:slats('#d3b58c','#5d4a35',7)}),1.6],plaster:[S({color:0xeae4d8}),1],sheet:[S({color:0xf3f1ee,roughness:1}),1]};
/* grey stone planks laid across the building (clips 15 and 16) */
const planks=(()=>{const[c,g]=canvas(1024);let s=7;const h=()=>(s=s*16807%2147483647)/2147483647;for(let y=0;y<10;y++){const o=h()*500;for(let x=-1;x<2;x++){const v=(h()-.5)*16;g.fillStyle=`rgb(${[214+v,212+v,206+v].map(Math.round)})`;g.fillRect(o+x*512,y*102.4,512,103);g.fillStyle='rgba(70,68,64,.55)';g.fillRect(o+x*512,y*102.4,2,103)}g.fillStyle='rgba(60,58,54,.75)';g.fillRect(0,y*102.4,1024,2.4)}const t=tex(c);t.rotation=.1394+Math.PI/2;return t})();
M.cfloor=[S({color:0xb4b2ac,roughness:.5,side:2,map:planks}),4];/* bare plaster, no joints */LC.plainMap=(()=>{const[c,g]=canvas(512);g.fillStyle='#e9e7e2';g.fillRect(0,0,512,512);let s=5;const h=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<260;i++){const x=h()*512,y=h()*512,r=20+h()*70,a=g.createRadialGradient(x,y,0,x,y,r),d=h()<.5;a.addColorStop(0,d?'rgba(150,146,136,.06)':'rgba(255,255,252,.08)');a.addColorStop(1,'rgba(200,200,200,0)');g.fillStyle=a;for(const e of[-512,0,512])for(const f of[-512,0,512]){g.save();g.translate(e,f);g.fillRect(x-r,y-r,2*r,2*r);g.restore()}}for(let i=0;i<5000;i++){g.fillStyle=h()<.5?'rgba(110,106,98,.10)':'rgba(255,255,255,.14)';g.fillRect(h()*512,h()*512,1.5,1.5)}return tex(c)})();
M.cpl=[S({color:0xc3bfb4,roughness:.88,side:2,map:LC.plainMap}),3];LC.scan={...LC.scan,cfloor:['conc',{k:.55,bump:.25,gloss:1.3}]};
M.cafePane=[S({color:0x809594,roughness:.09,metalness:.24,transparent:true,depthWrite:false,opacity:.105}),0];
M.honey=[em(0xffbc70,2.55),1];
M.pastry=[S({color:0xd48537,roughness:.76}),1];
M.foliage=[S({color:0x385422,roughness:.58}),1];
M.leafTip=[S({color:0x829343,roughness:.61}),1];
M.firePipe=[S({color:0x8d2920,roughness:.47,metalness:.32}),1];
ctx.hallMaterials?.(ctx,M);
const flush=(to)=>{for(const k in B){const[m,s]=M[k],g=mergeGeometries(B[k]);m.name=k;if(s){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(Math.abs(n.getY(i))>.7)u.setXY(i,x/s,-z/s);else u.setXY(i,(x*n.getZ(i)-z*n.getX(i))/s,y/s)}}
  const o=new THREE.Mesh(g,m);o.receiveShadow=true;o.castShadow=!['cafePane','honey','glass','glazing','light','screen','screen2','tile','jet','waterp','libGlass','libFloor','libGround'].includes(k);if(k==='glazing'||k==='libGlass'||k==='jet')o.renderOrder=5;to.add(o);delete B[k]}
 if(bal.length){const o=new THREE.InstancedMesh(water&&!water.postsDone?new THREE.CylinderGeometry(.015,.015,1,6):new THREE.BoxGeometry(.025,.98,.05),M.rail[0],bal.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),y=new THREE.Vector3(0,1,0),one=new THREE.Vector3(1,1,1);bal.forEach(([a,b,c,r],i)=>o.setMatrixAt(i,m.compose(new THREE.Vector3(a,b,-c),q.setFromAxisAngle(y,r),one)));o.receiveShadow=true;o.frustumCulled=false;to.add(o);bal.length=0}};
flush(world);if(water)water.postsDone=true;LC.kit={frame,bx,bs,so,rail,q3,flatP,P3,poly,sign,put,M,flush,cafe,flight};LC.day=(d,night)=>{water?.light(d);if(M.libGlass)M.libGlass[0].emissiveIntensity=.07+.69*d;M.inner[0].emissiveIntensity=.55*d+.03;M.light[0].emissiveIntensity=1.6+1.6*night};

/* ---------- Hostel M room: a separate set, reached from the hostel entrance ---------- */
{const g=new THREE.Group();scene.add(g);g.visible=false;LC.room=g;sign.to=g;const F=frame(-1500,-300,0),z=1,W=3.6,L=5.8,H=3;LC.roomF=F;LC.roomBox=[-1502,-300.2,-1497,-294];
 bx(F,'tile',W/2,L/2,z-.2,W,L,.2);so(F,W/2,L/2,W+1,L+1,0,z);bx(F,'concrete',W/2,L/2,z+H,W+.4,L+.4,.2);bx(F,'concrete',W/2,.2,z+H-.35,W,.4,.35);
 const w=(u,v,a,b,m)=>bs(F,m,u,v,z,a,b,H);w(-.1,L/2,.2,L+.4,'plaster');w(W+.1,L/2,.2,L+.4,'concrete');w(W/2,-.1,W,.2,'green');
 w(.4,L+.1,.8,.2,'plaster');w(W-.4,L+.1,.8,.2,'plaster');bs(F,'plaster',W/2,L+.1,z,W-1.6,.2,.9);bx(F,'plaster',W/2,L+.1,z+2.5,W-1.6,.2,.5);so(F,W/2,L+.1,W-1.6,.2,z+.9,z+3);bx(F,'glass',W/2,L+.1,z+.9,W-1.6,.03,1.6);for(let i=0;i<9;i++)bx(F,'rust',.85+i*.24,L+.8,z,.08,.3,3.2);
 /* green door with a glazed light above, a bed on each side, slatted panels */
 bx(F,'pale',W/2,.02,z,1,.06,2.75);bx(F,'green',W/2,.05,z,.9,.06,2.1);bx(F,'glass',W/2,.06,z+2.16,.86,.03,.5);bx(F,'metal',W/2+.35,.12,z+1,.12,.08,.03);
 for(const e of[0,1]){const u=e?W-.52:.52,x=e?W-.04:.04;bs(F,'pale',u,1.08,z,1.02,2.08,.34);bx(F,'sheet',u,1.08,z+.34,.94,2,.16);bx(F,'sheet',u,.36,z+.5,.6,.38,.11);bx(F,'pale',x,1.6,z+.34,.06,3.1,.9);bx(F,'pale',e?W-.6:.6,.04,z+.34,1.2,.06,.9);bx(F,'light',e?W-.09:.09,1.6,z+1.24,.05,3,.02);bx(F,'pale',e?W-.07:.07,1.6,z+1.26,.14,3.2,.04)}
 /* open shelves; bathroom door, wardrobe and AC opposite */
 for(const h of[0,.42,.84])bx(F,'pale',W-.24,2.72,z+h,.42,1.05,.05);for(const v of[2.2,3.24])bx(F,'pale',W-.24,v,z,.42,.05,.88);so(F,W-.24,2.72,.42,1.1,z,z+.9);
 bx(F,'pale',.03,2.72,z,.06,.98,2.2);bx(F,'plaster',.06,2.72,z,.06,.84,2.08);bx(F,'metal',.13,3.02,z+1,.07,.12,.03);sign(F.sub(.1,2.72,Math.PI/2),'Bathroom',0,-.01,z+2.32,.6,.14,0,'#4a4a66');bx(F,'white',.14,2.3,z+2.45,.24,.95,.3);bx(F,'dark',.27,2.3,z+2.47,.02,.85,.05);
 bs(F,'pale',.31,4.2,z,.62,1.7,2.45);for(const v of[4.12,4.28])bx(F,'dark',.63,v,z+1.1,.03,.05,.05);
 /* desk by the window */bx(F,'pale',W-.33,4.5,z+.72,.64,1.8,.05);for(const v of[3.62,5.38])bx(F,'pale',W-.33,v,z,.64,.05,.72);so(F,W-.33,4.5,.64,1.8,z,z+.78);bx(F,'pale',W-.17,4.5,z+1.4,.3,1.8,.04);bx(F,'books',W-.15,4.2,z+1.44,.2,.9,.26);bx(F,'dark',W-.38,4.5,z+.78,.24,.36,.02);bx(F,'screen',W-.24,4.5,z+.8,.02,.36,.24);chair(F,W-1,4.5,z,0);so(F,W-1,4.5,.46,.46,z,z+1);
 flush(g);const l=new THREE.PointLight(0xffe6c0,9,9,1.8);l.position.set(-1498,z+2.5,302.6);g.add(l);
 g.traverse(o=>{if(o.isMesh)o.castShadow=false});
 LC.portals=[{x:-1498.2,y:-299.4,z,r:1.3,label:'Leave the room',out:1}];LC.places.push({n:'Hostel M: student room',x:-1498.4,y:-295.2,z,yaw:3.1,tour:'hostelm',in:1,room:1})}
};
