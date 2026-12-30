/* Waterbody Cafe: mirror-clad kiosk at the edge of the pool under the plaza. It replaces the glass kiosk that stood in front of the pool.
   Metres, x east, y north, z up. Local frame K: u along the front (towards the south-east), v from the front (0) back over the pool.
   Sources
     position and size: architects' ground-floor plan (archdaily.com/954893, reflected ceiling plan 00): 13.3 by 4.4 m, its north-west end reaches into the round pool
     look: food vlog of about June 2026 (youtube.com/watch?v=jK0txfllfoo, 550 to 583 s): walls of tall polished panels with thin dark joints, pool kerb running straight into the mirror at the left end, long opening towards
       the library with a pale counter, folded metal flap raised above it, grey-blue lining, curved bakery cabinet at the left, snack rack, two dark fridges at the back; long pale tables on timber legs and white shell chairs in front
      height, dark plinth and long window towards the pool: the user's clip 14 of 28 December 2026
   Estimated: slope of the top edge, the two ends, how far the opening is from the right end, layout behind the counter.
   The mirror shows a picture of the surroundings taken once from the middle of the kiosk and again when the light changes; the picture is fitted to the room between floor and deck. */
(()=>{const O=[378,36.5],A=Math.atan2(-7.4,11),c=Math.cos(A),s=Math.sin(A),L=13.3,D=4.4;
window.MIRROR_PLAN={O,A,L,D,at:(u,v)=>[O[0]+u*c-v*s,O[1]+u*s+v*c],inv:(x,y)=>[(x-O[0])*c+(y-O[1])*s,-(x-O[0])*s+(y-O[1])*c],OPEN:[4.6,11.2],TOP:[3.8,3.95,3.75,3.9]/* front left, front right, back right, back left */,
 inside(x,y,m=0){const[u,v]=this.inv(x,y);return u>-m&&u<L+m&&v>-m&&v<D+m},
 TABLES:[[1.6,-5.2],[5.6,-5],[9.6,-5.3],[3.3,-8.9],[7.4,-8.7],[11.6,-8.9]]};
})();

window.MIRRORCAFE=ctx=>{const P=window.MIRROR_PLAN,{THREE,LC,world,canvas,tex,scene,renderer,me,mobile}=ctx,K=LC.kit,{frame,bx,bs,so,q3,P3,sign,put,M}=K,{L,D,TOP,OPEN}=P,F=frame(...P.O,P.A),PI=Math.PI;
const root=new THREE.Group();root.name='Waterbody Cafe';LC.kioskRoot=root;world.add(root);const to=sign.to;sign.to=root;const S=o=>new THREE.MeshStandardMaterial({roughness:.7,side:2,...o});let seed=77;const hs=()=>(seed=seed*16807%2147483647)/2147483647;
Object.assign(M,{mpanel:[S({color:0xc4bdb2,roughness:.5,metalness:.15}),1],mseam:[S({color:0x332d28,roughness:.5}),1],mstone:[S({color:0xd9d2c6,roughness:.35}),1],mflap:[S({color:0xcac4ba,roughness:.42,metalness:.35}),1],mflapu:[S({color:0xa39d93,roughness:.7}),1],mblack:[S({color:0x191b1d,roughness:.35}),1],mred:[S({color:0xa3201d,roughness:.5}),1],
 msteel:[S({color:0xc3c6c8,roughness:.3,metalness:.55}),1],mpane:[S({color:0xa8bcc0,transparent:true,opacity:.2,roughness:.05,depthWrite:false}),1],mgrn:[S({color:0x2f7a3c}),1],mtube:[new THREE.MeshStandardMaterial({color:0xf6f8ff,emissive:0xf2f6ff,emissiveIntensity:1.8}),1]});
/* ---------- mirror ---------- */
const rt=new THREE.WebGLCubeRenderTarget(mobile?256:512,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}),C0=F.at(L/2,D/2),cam=new THREE.CubeCamera(.3,1500,rt);cam.position.set(C0[0],1.9,-C0[1]);cam.updateMatrixWorld(true);
const mir=new THREE.ShaderMaterial({side:2,uniforms:{env:{value:rt.texture},c:{value:cam.position},lo:{value:new THREE.Vector3(343,0,-76)},hi:{value:new THREE.Vector3(408,7.6,-9)}},
 vertexShader:'varying vec3 w,n;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}',
 fragmentShader:`uniform samplerCube env;uniform vec3 c,lo,hi;varying vec3 w,n;
 void main(){vec3 r=reflect(normalize(w-cameraPosition),normalize(n));vec3 t=max((hi-w)/r,(lo-w)/r);float d=min(t.x,min(t.y,t.z));vec3 q=w+r*max(d,0.)-c;
  vec3 k=textureCube(env,q).rgb;gl_FragColor=vec4(k*vec3(.83,.86,.86)+.004,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});mir.name='kiosk mirror';
const g={p:[],n:[]},top=(u,v)=>{const a=TOP[0]+(TOP[1]-TOP[0])*u/L,b=TOP[3]+(TOP[2]-TOP[3])*u/L;return a+(b-a)*v/D};
/* one mirror panel between two points of the outline; h0, h1 heights below and above, top edge follows the roof */
const panel=(a,b,z0,z1)=>{const p=F.at(...a),q=F.at(...b),l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l,A=[p[0],z0,-p[1]],B=[q[0],z0,-q[1]],C=[q[0],z1??top(...b),-q[1]],E=[p[0],z1??top(...a),-p[1]];g.p.push(...A,...B,...C,...A,...C,...E);for(let i=0;i<6;i++)g.n.push(nx,0,-ny)};
const seam=(u,v,z0,z1)=>bx(F,'mseam',u,v,z0,.035,.035,z1-z0),side=(a,b,n)=>{for(let i=0;i<n;i++){const m=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],p=m(i/n),q=m((i+1)/n);panel(p,q,.02);seam(...p,.0,top(...p))}};
const[o0,o1]=OPEN,zc=.98,zh=3.05;
side([0,0],[o0,0],2);side([o1,0],[L,0],1);for(let i=0;i<3;i++){const a=o0+(o1-o0)*i/3,b=o0+(o1-o0)*(i+1)/3;panel([a,0],[b,0],.02,zc-.05);panel([a,0],[b,0],zh+.05);seam(a,0,0,zc-.05);seam(a,0,zh,top(a,0))}seam(o1,0,0,top(o1,0));
side([L,0],[L,D],2);side([L,D],[0,D],6);side([0,D],[0,0],2);
{const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(g.p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(g.n,3));const m=new THREE.Mesh(G,mir);m.name='kiosk mirror';m.castShadow=true;root.add(m)}
/* folded roof, two facets, and its edge */
{const p=(u,v,z=0)=>P3(F.at(u,v),top(u,v)+z),r=P3(F.at(5.2,2.1),4.2);for(const[a,b]of[[[0,0],[L,0]],[[L,0],[L,D]],[[L,D],[0,D]],[[0,D],[0,0]]]){q3('mflap',p(...a),p(...b),r,r);const o=.02;void o}
 for(const[a,b,n]of[[[0,0],[L,0],8],[[L,0],[L,D],3],[[L,D],[0,D],8],[[0,D],[0,0],3]])for(let i=0;i<n;i++){const m=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],q=m(i/n),e=m((i+1)/n);q3('mseam',p(...q,-.05),p(...e,-.05),p(...e,.02),p(...q,.02))}}
/* ---------- inside: lining, counter, flap ---------- */
const x0=.12,x1=L-.12,y1=D-.12;bx(F,'mstone',L/2,D/2,0,L-.2,D-.2,.05);bx(F,'mpanel',L/2,D/2,3.32,L-.2,D-.2,.05);
q3('mpanel',P3(F.at(x0,y1),.05),P3(F.at(x1,y1),.05),P3(F.at(x1,y1),3.32),P3(F.at(x0,y1),3.32));for(const u of[o0-1.7,x1])q3('mpanel',P3(F.at(u,.1),.05),P3(F.at(u,y1),.05),P3(F.at(u,y1),3.32),P3(F.at(u,.1),3.32));for(const[a,b]of[[o0-1.7,o0],[o1,x1]])q3('mpanel',P3(F.at(a,.1),.05),P3(F.at(b,.1),.05),P3(F.at(b,.1),3.32),P3(F.at(a,.1),3.32));
for(let u=o0-.6;u<x1;u+=1.1)bx(F,'mflapu',u,y1-.01,.05,.012,.012,3.27);
const w=o1-o0,um=(o0+o1)/2;bx(F,'mpanel',um,.12,.02,w,.03,zc-.02);bx(F,'mstone',um,.12,zc,w+.06,.86,.06);bx(F,'mseam',um,.02,zh,w,.1,.06);for(const u of[o0,o1])bx(F,'mflapu',u,.06,zc,.05,.12,zh-zc);
{/* raised flap: two sheets with a fold, open sides */const a=[o0-.05,o1+.05],h=[[-.02,zh+.02],[-1.05,zh+.5],[-2.05,zh+.72]];for(let i=0;i<2;i++){const[p,q]=[h[i],h[i+1]],t=.06,k=i?[a[0]+.05,a[1]-.05]:a,n=i?[a[0]+.25,a[1]-.25]:[a[0]+.05,a[1]-.05],v=(u,e,d)=>P3(F.at(u,e[0]),e[1]+d);
  q3('mflap',v(k[0],p,t),v(k[1],p,t),v(n[1],q,t),v(n[0],q,t));q3('mflapu',v(k[1],p,0),v(k[0],p,0),v(n[0],q,0),v(n[1],q,0));for(const e of[0,1])q3('mflap',v(k[e],p,0),v(n[e],q,0),v(n[e],q,t),v(k[e],p,t));if(i)q3('mflap',v(n[0],q,0),v(n[1],q,0),v(n[1],q,t),v(n[0],q,t))}
 for(const u of[o0+.5,um,o1-.5]){const p=F.at(u,-.02),q=F.at(u,-1.05),G=frame(...p,F.A-PI/2);const l=Math.hypot(1.03,1.0);void q;const b=new THREE.CylinderGeometry(.014,.014,l,6);b.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(Math.cos(G.A)*1.03,1.0*-.5,-Math.sin(G.A)*1.03).normalize()));const m=F.at(u,-.535);b.translate(m[0],zh+.72,-m[1]);put('mseam',b)}}
for(const u of[o0+1.2,um+.3,o1-1])bx(F,'mtube',u,1.9,3.27,1.5,.06,.045);
LC.props.counter(F);
/* Notices on the mirror and hooded bin. */
for(const[u,z,a,b]of[[o1+.35,1.55,.3,.42],[o1+.75,1.5,.3,.42],[o1+.5,2.1,.44,.3]])bx(F,'mstone',u,-.015,z,a,.008,b);LC.props.bin(F.sub(L-.55,-.42));
so(F,L-.55,-.42,.49,.49,0,1.04);
/* solid: walls all round; the counter is a wall too */so(F,L/2,D/2,L,D,0,4);
/* pool side: dark plinth in the water, long window with a black frame, folded end panels */
{const pl=.62,e=.09;bx(F,'mblack',4.1,D+e/2-.01,0,8.4,e,pl+.3);bx(F,'mblack',-e/2+.01,D/2,0,e,D+.1,pl+.3);
 const a=5.9,b=9.7,z0=1.35,z1=2.75,v=D+.03;bx(F,'mstone',(a+b)/2,v,z0,b-a,.03,z1-z0);bx(F,'mtube',(a+b)/2,v+.02,z1-.16,b-a-.5,.02,.05);bx(F,'mpane',(a+b)/2,v+.05,z0,b-a,.02,z1-z0);for(const u of[a,b])bx(F,'mblack',u,v+.04,z0,.1,.14,z1-z0);for(const z of[z0-.05,z1-.05])bx(F,'mblack',(a+b)/2,v+.04,z,b-a+.1,.14,.1)}
/* ---------- place names ---------- */
const place=(n,a,b,o={})=>{const p=F.at(...a),q=F.at(...b);LC.places.push({n,x:p[0],y:p[1],z:0,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),...o})};
place('Waterbody Cafe',[-1.5,-10.5],[6.5,0],{pitch:.02,c:[380,41]});place('Waterbody: counter',[um,-2.83],[um,0],{pitch:-.052});
place('Waterbody: drinks',[9.48,-.93],[9.52,3.7],{pitch:-.052});
place('Waterbody: bakery',[5.97,-1.6],[6,.45],{pitch:-.052});LC.places.push({n:'Waterbody: poolside',x:393,y:46.4,yaw:PI/2,z:0,pitch:-.148});
K.flush(root);sign.to=to;
/* ---------- picture for the mirror: one side per frame, only when somebody is near ---------- */
let light=0,seen=-99,first=0,early=0,face=-1,wait=0,aim=0;const day=LC.day;LC.day=(d,n)=>{day(d,n);light=d*2+n*3};
const shot=i=>{if(cam.coordinateSystem!==renderer.coordinateSystem){cam.coordinateSystem=renderer.coordinateSystem;cam.updateCoordinateSystem();cam.updateMatrixWorld(true)}const o=renderer.getRenderTarget(),a=renderer.shadowMap.autoUpdate,f=renderer.getActiveCubeFace();renderer.shadowMap.autoUpdate=false;root.visible=false;rt.texture.generateMipmaps=i===5;renderer.setRenderTarget(rt,i);renderer.render(scene,cam.children[i]);renderer.setRenderTarget(o,f);root.visible=true;renderer.shadowMap.autoUpdate=a};
const tick=LC.tick;LC.tick=t=>{tick(t);const d=Math.hypot(me.x-C0[0],me.y-C0[1]);if(seen<-50&&(d<190||++early>20)){/* first picture: one side per frame behind the title screen, all at once only when placed right beside it */do shot(first);while(++first<6&&d<60);if(first>5)seen=light;return}if(d>70||me.z>8)return;/* the lamps under the deck come on within 29 m: a new picture then, but not again on leaving */const want=light+(d<24&&me.z<6?10:0);if(face<0){if(Math.abs(want-seen)>.06&&!(seen>5&&Math.abs(seen-10-want)<.06)){if(++wait>20){face=0;aim=want}}else wait=0}else{shot(face);if(++face>5){face=-1;seen=aim;wait=0}}};LC.mirrorShot=()=>{for(let i=0;i<6;i++)shot(i);seen=light+10;face=-1}};
