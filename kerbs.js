/* Kerb stones with rounded top edges, used by every road, yard and flower bed.
   Shape after the user's clip 21 of 28 December 2026: cast concrete blocks, the top edge worn round, paint on top and
   on the upper part, dirty bare concrete at the foot. Metres. Plain geometry, nothing tied to three.js, so it can move to a game engine. */
window.KERB=(()=>{
const N=3,PI=Math.PI,JOINT=.012;
/* cross-section from the foot of side 0 over the top to the foot of side 1: [offset, height, normal across, normal up, way along the outline] */
function prof(w,h,r0,r1){const P=[[0,0,-1,0]],lim=Math.min(h*.8,w*.48);r0=Math.min(r0,lim);r1=Math.min(r1,lim);
 for(let i=0;i<=N;i++){const t=i/N*PI/2,c=Math.cos(t),s=Math.sin(t);P.push([r0*(1-c),h-r0*(1-s),-c,s])}
 for(let i=N;i>=0;i--){const t=i/N*PI/2,c=Math.cos(t),s=Math.sin(t);P.push([w-r1*(1-c),h-r1*(1-s),c,s])}
 P.push([w,0,1,0]);let l=0;P.forEach((p,i)=>{if(i)l+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]);p[4]=l});P.len=l;return P}
const round=(w,h)=>Math.min(.055,h*.42,w*.34);
/* join rings of outline points: each ring has at(offset,height)->[x,y,z], s along, way the direction along the kerb, d how far it is drawn in, t tilt of its normals along the kerb */
function skin(R,w,tri,caps=3){const pts=R.map(r=>r.P.map(p=>{const k=r.d||0,o=p[0]+(w/2-p[0])*k/(w/2),z=Math.max(0,p[1]-k*(p[1]/(r.h||1))),q=r.at(o,z),c=Math.cos(r.way),s=Math.sin(r.way),t=r.t||0,m=Math.sqrt(1-t*t);
  return{q,n:[-s*p[2]*m+c*t,c*p[2]*m+s*t,p[3]*m],uv:[r.s,p[4]/r.P.len],len:p[4]}}));
 for(let j=1;j<R.length;j++){const a=pts[j-1],b=pts[j];for(let i=1;i<a.length;i++){const l=Math.max(a[i].len-a[i-1].len,b[i].len-b[i-1].len);if(l<1e-5)continue;tri(a[i-1],b[i-1],b[i]);tri(a[i-1],b[i],a[i])}}
 const cap=(a,r,s)=>{const c=Math.cos(r.way)*s,q=Math.sin(r.way)*s,L=a.map(p=>({...p,n:[c,q,0]}));for(let i=2;i<L.length;i++)s<0?tri(L[0],L[i-1],L[i]):tri(L[0],L[i],L[i-1])};
 if(caps&1)cap(pts[0],R[0],-1);if(caps&2)cap(pts.at(-1),R.at(-1),1)}
/* one stone, or a straight row of stones (step), in frame F between u0..u1 and v0..v1 */
function stone(F,u0,u1,v0,v1,z0,z1,tri,{r,r0,r1,step,caps}={}){const w=v1-v0,h=z1-z0,q=r??round(w,h),P=prof(w,h,r0??q,r1??q),A=F.at(u0,v0),B=F.at(u0+1,v0),way=Math.atan2(B[1]-A[1],B[0]-A[0]),l=u1-u0,n=step?Math.max(1,Math.round(l/step)):1,j=Math.min(JOINT,l/n/5,w/5);
 const at=u=>(o,z)=>[...F.at(u,v0+o).slice(0,2),z0+z];for(let k=0;k<n;k++){const a=u0+k*l/n,c=u0+(k+1)*l/n,R=(u,d,t)=>({at:at(u),s:u-u0,way,P,d,t,h});skin([R(a,j,-.7),R(a+j,0,0),R(c-j,0,0),R(c,j,.7)],w,tri,caps??((k?0:1)|(k<n-1?0:2)))}}
/* one stone on a curve g(way,offset); its ends share the line of the neighbours */
function bend(g,c,d,o0,o1,h,r,tri,i=0,n=1){const m=(o0+o1)/2,dir=t=>{const p=g(Math.max(0,t-.05),m),q=g(t+.05,m);return Math.atan2(q[1]-p[1],q[0]-p[0])},p=g(c,o0),q=g(c,o1),w0=dir((c+d)/2);if((q[1]-p[1])*Math.cos(w0)-(q[0]-p[0])*Math.sin(w0)<0)[o0,o1]=[o1,o0];
 const s=Math.sign(o1-o0),w=Math.abs(o1-o0),P=prof(w,h,r,r),j=Math.min(JOINT,(d-c)/5,w/5),R=(t,k,l)=>({at:(o,z)=>[...g(t,o0+s*o).slice(0,2),z],s:t,way:dir(t),P,d:k,t:l,h});
 skin([R(c,j,-.7),R(c+j,0,0),...(d-c>1.2?[R((c+d)/2,0,0)]:[]),R(d-j,0,0),R(d,j,.7)],w,tri,(i?0:1)|(i<n-1?0:2))}
/* the same as a finished three.js geometry, for the builders that collect geometries */
function geo(THREE,F,u0,u1,v0,v1,z0,z1,o={}){const p=[],n=[],u=[],s=o.uv||1;stone(F,u0,u1,v0,v1,z0,z1,(...T)=>{for(const t of T){p.push(t.q[0],t.q[2],-t.q[1]);n.push(t.n[0],t.n[2],-t.n[1]);u.push(t.uv[0]/s,t.uv[1])}},o);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));return g}
/* one stone as a picture: across = along the kerb, bottom and top of the picture = the two feet, middle = the top */
function paint(g,x,w,h,c,rnd,joint=true,bare='#a39c8f'){g.save();g.beginPath();g.rect(x,0,w,h);g.clip();g.fillStyle=bare;g.fillRect(x,0,w,h);
 if(c){g.fillStyle=c;for(let i=0;i<w;i+=2){const e=h*(.15+.007*Math.sin(i*.07+x)+.006*Math.sin(i*.31)+.008*rnd());g.fillRect(x+i,e,2,h-2*e)}}
 for(let i=0;i<w*h*.05;i++){g.globalAlpha=.16*rnd();g.fillStyle=rnd()<.6?'#3b352c':'#fff';g.fillRect(x+rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2)}
 /* paint gone on the worn edge, splashed earth at the foot, dark joint */
 if(c)for(let i=0;i<w*.16;i++){g.globalAlpha=.25+.4*rnd();g.fillStyle=bare;const y=h*(rnd()<.5?.33:.67)+(rnd()-.5)*h*.09;g.fillRect(x+rnd()*w,y,1+rnd()*5,1+rnd()*2)}
 g.globalAlpha=1;for(const s of[0,1]){const q=g.createLinearGradient(0,s?h:0,0,s?h*.76:h*.24);q.addColorStop(0,'rgba(92,74,54,.75)');q.addColorStop(.5,'rgba(104,86,64,.28)');q.addColorStop(1,'rgba(104,86,64,0)');g.fillStyle=q;g.fillRect(x,s?h*.76:0,w,h*.24)}
 if(joint){g.fillStyle='rgba(40,34,28,.75)';g.fillRect(x,0,w*.008+1,h);g.fillRect(x+w-w*.008-1,0,w*.008+1,h)}g.restore()}
const BLACK='#26272a',WHITE='#e6e3d9',PLAIN='#c9c2b3';let mt=null,seed=977;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function picture(ctx,L,joint){const[c,g]=ctx.canvas(256*L.length,128);L.forEach((k,i)=>paint(g,i*256,256,128,k,rnd,joint));const t=ctx.tex(c);t.wrapS=ctx.THREE.RepeatWrapping;t.wrapT=ctx.THREE.ClampToEdgeWrapping;t.anisotropy=8;return t}
/* painted stones for every builder: kbk black, kwh white, kcc plain concrete. The third entry says that the picture runs across the whole outline */
function mats(ctx){if(!mt){mt={};for(const[k,c]of[['kbk',BLACK],['kwh',WHITE],['kcc',PLAIN]]){const m=new ctx.THREE.MeshStandardMaterial({map:picture(ctx,[c,c],false),roughness:.86,envMapIntensity:.6});m.name='kerb stone '+k;mt[k]=[m,0,'kerb']}}return mt}
return{prof,round,skin,stone,bend,geo,paint,picture,mats,BLACK,WHITE,PLAIN,JOINT}})();
