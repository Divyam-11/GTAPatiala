import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

// Local X is forward on a chair. Frames map the campus plan into Three's X,-Z.
export function waterbody({THREE:T,world,LC,portable,mergeGeometries,canvas,realise}){
 const tau=2*Math.PI, up=new T.Vector3(0,1,0);
 const lathe=(profile,n=32)=>new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),n);
 const surface=(color,roughness=.45,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const ivory=surface(0xf7e4ca,.31), oak=surface(0xa56132), iron=surface(0x24201f,.38,.42);
 const steel=surface(0xaaa59a,.28,.65);
 const lit=surface(0xffefbc);lit.emissive.set(0xffca89);lit.emissiveIntensity=2.2;
 const time={value:0},sun={value:1};
 const batches=new Map(), furniture=[];
 function batch(mat,g,range=0){
   const list=[];batches.set(g,{mat,list,range});
   return (F,z,scale=1)=>{
     const [x,y]=F.at(0,0);
     list.push(new T.Matrix4().makeRotationY(F.A).scale(new T.Vector3(scale,1,scale)).setPosition(x,z,-y));
   };
 }
 const join=parts=>mergeGeometries(parts.map(g=>g.index?g.toNonIndexed():g));
 function rod(a,b,r,s=r,n=7){
   const p=new T.Vector3(...a),q=new T.Vector3(...b);
   return new T.CylinderGeometry(s,r,p.distanceTo(q),n).applyQuaternion(
     new T.Quaternion().setFromUnitVectors(up,q.clone().sub(p).normalize())).translate(...p.lerp(q,.5).toArray());
 }
 // Continuous rolled rim, with a low front, swept arms and a tall curved back.
 function shell(){
   const verts=[],indices=[],n=portable?24:36;
   const profile=[[.001,.443,0],[.15,.449,0],[.207,.459,0],[.232,.472,.04],
     [.246,.474,.18],[.251,.468,.68],[.265,.466,.965],[.269,.463,1],[.276,.455,1],
     [.276,.447,.97],[.265,.443,.69],[.258,.442,.16],[.244,.438,.025],[.214,.43,0],[.14,.426,0],[.001,.424,0]];
   for(const [r,h,t] of profile)for(let i=0;i<n;i++){
     const a=i*tau/n,x=Math.cos(a),z=Math.sin(a),rise=Math.pow((1-x)*.5,1.25);
     const k=1+.22*x*x*z*z;
     verts.push(r*x*k-.043*rise*t,h+rise*t*.364,r*z*k*(1+.09*t));
     const j=verts.length/3-1,next=i===n-1?j+1-n:j+1;
     if(j>=n)indices.push(j-n,next-n,j,j,next-n,next);
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
   g.setIndex(indices);g.computeVertexNormals();return g;
 }
 const legs=[],ties=[],feet=[[-1,-1],[-1,1],[1,1],[1,-1]];
 for(let i=0;i<4;i++){
   const [x,z]=feet[i],[u,v]=feet[(i+1)%4];
   legs.push(rod([x*.194,.01,z*.19],[x*.112,.435,z*.119],.012,.022,9));
   ties.push(rod([x*.194,0,z*.19],[x*.193,.022,z*.189],.014));
   for(const [a,b,c,d] of [[x,z,u,v],[u,v,x,z]])
     ties.push(rod([a*.154,.212,b*.156],[c*.12,.402,d*.125],.003,.003,5));
 }
 const seat=batch(ivory,shell(),55),leg=batch(oak,join(legs),55),wire=batch(iron,join(ties),17);
 const tulip=batch(ivory,lathe([[0,.009],[.304,.009],[.309,.015],[.307,.023],[.294,.031],[.209,.044],
   [.125,.065],[.084,.095],[.059,.145],[.046,.218],[.042,.58],[.05,.638],[.079,.677],[.155,.701],
   [.538,.701],[.549,.707],[.552,.717],[.551,.73],[.544,.738],[0,.739]],portable?22:32),55);
 const [c,pen]=canvas(96),grad=pen.createRadialGradient(48,48,0,48,48,48);
 grad.addColorStop(0,'#150e09b0');grad.addColorStop(.39,'#160e0b60');grad.addColorStop(1,'#170d0900');
 pen.fillStyle=grad;pen.fillRect(0,0,96,96);
 const shade=batch(new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}),
   new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),32);
 let count=0;
 function table(F,z,so){
   tulip(F,z);shade(F,z+.026,1.85);so(F,0,0,1.08,1.08,z,z+.74);
   for(let i=0;i<4;i++){
     const a=i*tau/4+.56,r=.796+.059*Math.sin(++count*29);
     const G=F.sub(Math.cos(a)*r,Math.sin(a)*r,a+Math.PI+.21*Math.sin(count*4));
     seat(G,z);leg(G,z);wire(G,z);shade(G,z+.027,1.17);
     for(const [x,y] of feet)shade(G.sub(.194*x,.19*y),z+.028,.152);
     so(G,-.02,0,.46,.48,z,z+.79);
   }
 }
 // Long pale table on splayed timber legs with a row of shell chairs on each side (vlog, June 2026).
 const longTop=batch(surface(0xe2dccf,.38),new RoundedBoxGeometry(3.3,.045,.95,2,.018).translate(0,.735,0),70);
 const trestles=[];
 for(const x of [-1.35,0,1.35]){
   for(const s of [-1,1]){
     const foot=[x+.075*Math.sign(x),.018,s*.422];
     trestles.push(rod(foot,[x,.717,s*.319],.024,.041,10));
     trestles.push(rod([foot[0],.001,foot[2]],foot,.024));
   }
   trestles.push(rod([x,.667,-.374],[x,.667,.374],.036,.036,9));
 }
 const longLeg=batch(oak,join(trestles),70);
 const brace=batch(iron,join([-1,1].map(s=>rod([-1.51,.675,s*.254],[1.51,.675,s*.254],.021))),55);
 let longs=0;
 function long(F,z,so){
   longs+=4;
   /* table model from data/vlog/seats (T6), the hand-built one only without it */if(window.PROPS_DATA?.props.T6)window.PROP.at(F,'T6',0,0,0,{z});else{longTop(F,z);longLeg(F,z);brace(F,z)}so(F,0,0,3.3,.95,z,z+.76);shade(F,z+.026,3.1);
   for(let i=0;i<4;i++)for(const k of [-1,1]){
     if((i*3+k+longs)%11===5)continue;
     const G=F.sub(-1.2+i*.8,k*(.74+.05*Math.sin(++count)),-k*Math.PI/2+.12*Math.sin(count*3));
     seat(G,z);leg(G,z);wire(G,z);shade(G,z+.028,1.1);so(G,-.02,0,.44,.46,z,z+.79);
   }
 }
 // Compact visible instances only after crossing a two-metre cell.
 let lastCell='';
 function cull({x,y,z}){
   const cell=[x>>1,y>>1,z>>1].join(',');
   if(cell===lastCell)return;
   lastCell=cell;
   for(const {m,list,range} of furniture){
     let n=0;
     for(const matrix of list){
       const e=matrix.elements;
       if((e[12]-x)**2+(e[13]-y)**2+(e[14]-z)**2<range*range)m.setMatrixAt(n++,matrix);
     }
     m.count=n;m.instanceMatrix.needsUpdate=true;m.visible=n>0;
   }
 }
 function finish(){
   for(const [g,{list,mat,range}] of batches){
     if(!list.length)continue;
     const m=new T.InstancedMesh(g,mat,list.length);
     list.forEach((v,i)=>m.setMatrixAt(i,v));
     m.receiveShadow=!mat.transparent;
     m.castShadow=!portable&&!mat.transparent&&range>20;
     if(range){
       m.computeBoundingSphere();
       furniture.push({m,list,range:range*(portable?1:1.55)});
     }
     m.name='LC café • '+g.type;world.add(m);
   }
   batches.clear();this.done=true;
 }
 // Size, place of the two piers and the low foaming jets: architects' ground-floor plan and the user's clip 14 of 28 December 2026.
 function pool(F){
   const [x,y]=F.at(0,0);
   const add=(g,m,h=0)=>{
     const o=new T.Mesh(g,m);o.position.set(x,h,-y);o.receiveShadow=true;world.add(o);return o;
   };
   const rim=surface(0x393635,.32,.11);
   const [tile,b]=canvas(512);let seed=42;
   const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
   b.fillStyle='#fff9ed';b.fillRect(0,0,512,512);
   for(let i=0;i<8;i++){
     const j=156+rand()*57;b.fillStyle='rgb('+j+','+j+','+j+')';b.fillRect(64*i+1.6,0,61,512);
     b.fillStyle='#f0eae1';b.fillRect(64*i+1,0,1,512);
   }
   for(let i=0;i<18000;i++){b.fillStyle=rand()<.55?'#1119':'#fff9';b.fillRect(rand()*512,rand()*512,1.4,2)}
   rim.map=new T.CanvasTexture(tile);rim.map.wrapS=T.RepeatWrapping;rim.map.repeat.x=41;
   rim.bumpMap=rim.map;rim.bumpScale=.004;
   const kerb=lathe([[11.367,0],[11.367,.025],[11.395,.04],[11.4,.052],[11.4,.548],[11.396,.562],[11.38,.571],
     [11.04,.571],[11.02,.563],[11.015,.55],[11.015,.08]],240).toNonIndexed();
   const inKiosk=(a,b)=>window.MIRROR_PLAN?.inside(x+a,y-b,-.01);
   {const P=kerb.attributes.position,keep=[];
    for(let i=0;i<P.count;i+=3)if(!inKiosk((P.getX(i)+P.getX(i+1)+P.getX(i+2))/3,(P.getZ(i)+P.getZ(i+1)+P.getZ(i+2))/3))keep.push(i,i+1,i+2);
    kerb.setIndex(keep)}
   add(kerb,rim).castShadow=true;
   const column=realise(surface(0xbab1a3,.8),'conc',{size:3.1,k:.8,bump:.6});
   const scan=column.onBeforeCompile;
   column.customProgramCacheKey=()=>'waterbody-shutters';
   column.onBeforeCompile=(shader,r)=>{
     scan(shader,r);shader.uniforms.poolTime=time;
     shader.fragmentShader='uniform float poolTime;\n'+shader.fragmentShader
       .replace('#include <normal_fragment_begin>',`
         vec2 p=wP.xz-vec2(380.2,-46.2);
         p-=p.x>0.?vec2(6.28,-5.91):vec2(-5.49,.43);
         p=vec2(dot(p,vec2(.9917,-.1285)),dot(p,vec2(.1285,.9917)));
         vec2 form=vec2(abs(wN.x)>.7?p.y:p.x,wP.y);
         vec2 cell=fract(form/vec2(.52,1.23))-.5;
         float anchor=length(cell*vec2(.52,1.23));
         float grain=abs(fract(form.x/.174)-.5);
         float seam=max(smoothstep(.473,.5,grain),smoothstep(.492,.5,abs(cell.y)));
         diffuseColor.rgb*=1.-.09*seam-.54*(1.-smoothstep(.009,.022,anchor));
         diffuseColor.rgb*=.69+.31*smoothstep(.36,.51,wP.y);
         #include <normal_fragment_begin>`)
       .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
         float wave=sin(form.x*13.+form.y*17.+poolTime*2.)+sin(form.y*24.-poolTime*2.6+form.x*5.);
         float focus=pow(.5+.25*wave,5.)*exp(-1.65*max(form.y-.35,0.));
         reflectedLight.indirectDiffuse+=vec3(.29,.24,.16)*focus;
       `);
   };
   const piers=[[6.28,-5.91],[-5.49,.43]],plinth=surface(0x26282a,.3,.1);
   for(const [px,pz] of piers){
     const g=new RoundedBoxGeometry(.96,7.86,1.14,1,.027).rotateY(.1288);
     add(g,column,4.17).position.add(new T.Vector3(px,0,pz));
     add(new RoundedBoxGeometry(1.42,.56,1.6,1,.02).rotateY(.1288),plinth,.34).position.add(new T.Vector3(px,0,pz));
   }
   const rings=[[8.84,24,.42],[5.75,16,.5],[2.88,9,.58],[0,1,1.1]];
   const nozzle=batch(steel,lathe([[.085,.469],[.085,.508],[.053,.525],[.038,.525],[.033,.539],[.018,.54]],14));
   const lamp=batch(lit,lathe([[.086,.492],[.092,.51],[.086,.516],[.059,.516]],14));
   const xyz=[],seedData=[],cores=[],profile=[];
   const core=new T.CylinderGeometry(1,1,1,6,12,true).translate(0,.5,0).toNonIndexed();
   const veil=new T.ShaderMaterial({uniforms:{time,sun},transparent:true,depthWrite:false,
     vertexShader:`
       attribute vec3 stream;
       uniform float time;
       varying float fade;
       void main(){
         float f=position.y;
         float h=stream.y*(1.+.048*sin(time*2.1+stream.x));
         vec3 p=stream;
         p.y=.503+f*h;
         float foam=1.+.13*sin(f*11.-time*11.+stream.x*5.+atan(position.z,position.x)*3.);
         p.xz+=position.xz*(.125-.085*f)*foam;
         p.xz+=f*f*.014*sin(time*vec2(5.,6.)+f*12.+stream.xz);
         fade=(1.-smoothstep(.72,1.,f))*(.66+.14*cos(f*31.-time*17.));
         gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       }`,
     fragmentShader:`
       uniform float sun;
       varying float fade;
       void main(){gl_FragColor=vec4(vec3(1.12,1.14,1.16)*(.38+.62*sun),fade);}
     `});
   for(const [radius,n,high] of rings)for(let i=0;i<n;i++){
     const height=high*(n>1?.72+.62*rand():1);
     const a=i*tau/n,dx=radius*Math.cos(a),dz=radius*Math.sin(a),G=F.sub(dx,-dz);
     if(window.MIRROR_PLAN?.inside(x+dx,y-dz,.55))continue; // the kiosk stands here
     if(piers.some(([a,b])=>Math.hypot(dx-a,dz-b)<1.25))continue;
     nozzle(G,0);lamp(G,0);
     const p=core.attributes.position;
     for(let j=0;j<p.count;j++){
       cores.push(dx,height,dz);profile.push(p.getX(j),p.getY(j),p.getZ(j));
     }
     for(let j=0;j<(portable?146:270);j++){
       const angle=tau*rand(),spread=.025+.34*rand()**2;
       xyz.push(dx,.512,dz);
       seedData.push(rand(),height*(1-.28*spread+.036*rand()),spread*Math.cos(angle),spread*Math.sin(angle));
     }
   }
   const streams=new T.BufferGeometry();
   streams.setAttribute('position',new T.Float32BufferAttribute(profile,3));
   streams.setAttribute('stream',new T.Float32BufferAttribute(cores,3));
   streams.boundingSphere=new T.Sphere(new T.Vector3(0,1.8,0),10.5);
   const flow=add(streams,veil);flow.renderOrder=3;
   const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
   geom.setAttribute('jet',new T.Float32BufferAttribute(seedData,4));
   geom.boundingSphere=new T.Sphere(new T.Vector3(0,1.8,0),10.5);
   const drops=new T.Points(geom,sprayMaterial(T,time,sun));drops.position.set(x,0,-y);
   drops.renderOrder=4;world.add(drops);
   add(new T.CircleGeometry(11.04,192).rotateX(-Math.PI/2),pondMaterial(T,time,sun,rings),.499);
   LC.waterLights={box:1,p:[[392.6,38.9],[380.4,32.3],[390,53],[377,50],[383.6,43.2],[378.2,60.3]]};
   const reflections=new T.Points(geom,sprayMaterial(T,time,sun,true));
   reflections.position.copy(drops.position);reflections.renderOrder=2;world.add(reflections);
   LC.waterRim=rim;LC.waterPier=column;LC.waterPlinth=plinth;LC.waterFX={drops,flow,reflections,cull};
 }
 // Use the existing wall batches for the pavilion frame and the service bar.
 function kiosk(F,L,w,H,{bx,so,sign,put}){
   const box=(...a)=>bx(F,...a);
   const place=(mat,g,u,v,h)=>{
     const [x,y]=F.at(u,v);
     g.rotateY(F.A).translate(x,h,-y);put(mat,g);
   };
   const cyl=(m,u,v,h,r,t,l,n=12)=>place(m,new T.CylinderGeometry(t,r,l,n),u,v,h+l/2);
   const soft=(m,u,v,h,a,b,c,r)=>place(m,new RoundedBoxGeometry(a,c,b,1,r),u,v,h+c/2);
   so(F,L/2,w/2,L,w,0,H);
   box('granite',L/2,w/2,0,L+.22,w+.22,.07);
   box('dark',L/2,w/2,H,L+.54,w+.64,.21);
   box('timber',L/2,w/2,H-.045,L+.38,w+.48,.04);
   for(const side of [0,L]){
     box('cafePane',side,w/2,.12,.018,w,H-.15);
     for(const v of [0,w/2,w])box('dark',side,v,.045,.085,.09,H);
     for(const z of [.065,H-.15])box('dark',side,w/2,z,.085,w,.11);
   }
   // Both the walkway and the pool overlook a working counter.
   for(const v of [0,w]){
     const s=v===0?1:-1, y=d=>v+s*d;
     for(let i=1;i<6;i++)if(i!==3)box('dark',L*i/6,v,.05,.076,.085,H-.05);
     for(const z of [.065,H-.14,2.69])box('dark',L/2,v,z,L,.086,.084);
     if(v)box('cafePane',L/2,v,.15,L,.018,H-.23);
     else for(const u of [L/12,L-L/12])box('cafePane',u,v,.15,L/6,.018,H-.23);
     const width=v?L-2.5:L*2/3;
     box('dark',L/2,y(.63),.07,width,.75,.97);
     for(let i=0;i<width/.081;i++){
       const u=(L-width)/2+.04+i*.081;
       box(i%5===1?'timber':'oak',u,y(.23),.16,.062,.07,.885);
     }
     box('honey',L/2,y(.189),.985,width,.02,.02);
     soft('granite',L/2,y(.604),1.04,width+.15,.92,.074,.021);
     for(const u of [2.9,5.5,8.1,10.7]){
       cyl('dark',u,y(.8),2.54,.009,.009,.85);
       cyl('dark',u,y(.8),2.39,.172,.051,.19,20);
       cyl('honey',u,y(.8),2.37,.119,.127,.026);
     }
     // Espresso group heads, drip tray, hopper and stacks of cups.
     const u=v?8.2:6.48;
     soft('dark',u,y(.55),1.115,1.21,.58,.094,.04);
     soft('metal',u,y(.69),1.19,1.18,.31,.43,.036);
     soft('metal',u,y(.54),1.506,1.233,.58,.183,.051);
     box('granite',u,y(.245),1.55,1.11,.027,.082);
     for(const du of [-.36,0,.36]){
       cyl('metal',u+du,y(.373),1.426,.06,.079,.08);
       for(let j=-1;j<=1;j++)place('honey',new T.CylinderGeometry(.012,.012,.013,10).rotateX(Math.PI/2),u+du+j*.047,y(.224),1.593);
       place('dark',new T.CylinderGeometry(.016,.012,.208,9).rotateZ(1.54).rotateY(s*.33),u+du+.094,y(.338),1.457);
       place('white',new T.TorusGeometry(.029,.007,6,10),u+du+.054,y(.368),1.263);
       cyl('white',u+du,y(.368),1.21,.039,.059,.096);
       for(let j=0;j<3;j++)cyl('white',u+du,y(.58),1.69+j*.058,.041,.055,.085);
     }
     for(const i of [-1,1]){
       const p=u+i*.822;
       cyl('dark',p,y(.53),1.115,.13,.095,.37);
       cyl('timber',p,y(.53),1.485,.057,.147,.263);
       cyl('dark',p,y(.53),1.748,.152,.152,.026);
       for(let k=0;k<3;k++)for(let j=0;j<5-k;j++)
         cyl('white',u+i*(1.15+k*.13),y(.43),1.116+j*.042,.038,.063,.122);
     }
     const p=v?4.32:3.63;
     box('cafePane',p,y(.52),1.115,1.93,.66,.594);
     for(const h of [1.14,1.4,1.685]){
       box('metal',p,y(.52),h,1.96,.67,.032);
       box('honey',p,y(.22),h-.009,1.88,.023,.015);
       if(h<1.6)for(let k=-3;k<=3;k++){
         const x=p+k*.259,dy=y(.44+.03*Math.cos(k*4));
         if(h<1.3){
           place('timber',new T.CylinderGeometry(.068,.048,.057,10),x,dy,h+.063);
           place('pastry',new T.SphereGeometry(.073,12,6).scale(1,.64,1),x,dy,h+.099);
           for(let j=-1;j<=1;j++)cyl('timber',x+j*.026,dy,h+.133-j*j*.009,.011,.006,.012,6);
         }else{
           for(let j=-2;j<=2;j++)place(j%2?'pastry':'oak',
             new T.SphereGeometry(.062,9,6).scale(.68,1-j*j*.117,1.14).rotateY(j*.38*s),
             x+j*.039,dy-j*j*.013*s,h+.082-j*j*.005);
         }
       }
     }
     for(const du of [-.964,.964])for(const dv of [.2,.84])box('dark',p+du,y(dv),1.115,.022,.024,.6);
     box('dark',L/2,y(-.07),2.77,5.47,.122,.616);
     sign(F,'Waterbody Cafe',L/2,y(-.139),3.076,5.23,.54,v?Math.PI:0,'#191715','#ffdfaa');
   }
   box('granite',L/2,w/2,.08,9,.29,2.83);
   for(const s of [-1,1]){
     const v=w/2+s*.32;
     for(const h of [1.19,1.78,2.37]){
       box('oak',L/2,v,h,8.74,.38,.048);
       box('honey',L/2,v+s*.165,h-.018,8.66,.016,.02);
       for(let j=0;j<30;j++){
         const u=2.72+j*.28;
         if(Math.abs(u-L/2)<1.65)continue;
         const l=.19+.058*(j%3);
         cyl(j%4?'white':'timber',u,v,h+.05,.083,.084,l);
         cyl('dark',u,v,h+.05+l,.087,.087,.025);
         cyl(j%3?'timber':'pastry',u,v,h+.1,.085,.085,l*.29);
       }
     }
     box('dark',L/2,v+s*.205,1.73,3.63,.06,.85);
     const [board,g]=canvas(1536,332);
     g.fillStyle='#211f1b';g.fillRect(0,0,1536,332);
     const items=[['COFFEE','Espresso','Flat white','Cold coffee'],['TEA','Masala chai','Green tea','Lemon iced tea'],
       ['FRESH','Watermelon','Orange','Lime soda'],['BAKERY','Croissant','Choco muffin','Sandwich']];
     items.forEach(([title,...rows],i)=>{
       const x=i*376+52;
       g.fillStyle='#e7bf8b';g.font='bold 35px sans-serif';g.fillText(title,x,73);g.fillRect(x,94,299,2);
       g.font='32px sans-serif';g.fillStyle='#efe8d6';
       rows.forEach((row,k)=>g.fillText(row,x,155+59*k));
     });
     const menu=sign(F,'',L/2,v+s*.244,2.158,3.56,.77,s>0?Math.PI:0);
     menu.material.map.dispose();
     const texture=new T.CanvasTexture(board);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
     menu.material.map=menu.material.emissiveMap=texture;
     menu.material.emissive.setHex(0x82796d);
   }
   // Small trailing plants at each end of the bar.
   for(const [x,v] of [[2.74,.48],[10.64,.55],[2.02,w-.47],[11.6,w-.5]]){
     
     cyl('granite',x,v,1.114,.119,.159,.239,18);
     cyl('granite',x,v,1.323,.17,.17,.041,18);
     for(let i=0;i<(portable?12:23);i++){
       const a=i*2.399,r=.18+.16*Math.sin(i*26)**2,l=.14+.26*Math.cos(i*17)**2;
       for(let j=0;j<5;j++){
         const t=j*.25,u=x+r*t*Math.cos(a),dv=v+r*t*Math.sin(a);
         const h=1.359+l*Math.sin(t*1.98)-.35*t*t*(i%3===0?1:.35);
         const leaf=new T.SphereGeometry(.098,portable?4:6,portable?3:4).scale(1,.11,.42).rotateZ(.83-1.59*t).rotateY(a);
         place((i+j)%3?'foliage':'leafTip',leaf,u,dv,h);
       }
     }
   }
   const a=F.at(L/2,-5.1),b=F.at(L/2,0);
   LC.places.push({n:'Waterbody: counter',x:a[0],y:a[1],yaw:Math.atan2(a[0]-b[0],b[1]-a[1]),pitch:.035},
     {n:'Waterbody: poolside',x:391.89,y:46.2,yaw:Math.PI/2,pitch:-.148});
 }
 return {table,long,finish,kiosk,pool,tick(t){time.value=t},light(d){sun.value=d}};
}

function sprayMaterial(T,time,sun,mirror=false){
 return new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time,sun},
 vertexShader:`
   uniform float time;
   attribute vec4 jet;
   varying float sparkle;
   void main(){
     float h=jet.y*(1.+.048*sin(time*2.1+position.x));
     float t=fract(jet.x+time*1.107/sqrt(h));
     vec3 p=position;
     p.y+=4.*h*t*(1.-t);
     p.xz+=jet.zw*t*(.53+t*.42);
     // Project the mirrored spray back onto the water without a second camera.
     ${mirror?`
       vec3 eye=cameraPosition-modelMatrix[3].xyz;
       p.y=.998-p.y;
       p.xz=mix(eye.xz,p.xz,clamp((eye.y-.499)/max(eye.y-p.y,.01),0.,1.));
       p.xz+=jet.zw*.38+.087*sin(23.*p.zx+time*3.);
       p.y=length(p.xz)>10.97?-20.:.507;
     `:''}
     vec4 mv=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*mv;
     gl_PointSize=clamp((12.+10.*jet.x)/-mv.z,.94,3.1);
     ${mirror?'gl_PointSize*=2.15;':''}
     sparkle=.5+.5*cos(37.*t+jet.x*63.);
   }`,
 fragmentShader:`
   uniform float sun;
   varying float sparkle;
   void main(){
     float d=length((gl_PointCoord-.5)*${mirror?'vec2(1.,3.9)':'vec2(1.,.83)'});
     float alpha=(1.-smoothstep(.14,.51,d))*(.32+.51*sparkle)*${mirror?'.145':'1.'};
     gl_FragColor=vec4(mix(vec3(.50,.49,.46),vec3(2.8,2.44,1.98),pow(sparkle,4.))*(.61+sun*.62),alpha);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`});
}

// Each fragment only needs the closest emitter in each ring.
function pondMaterial(T,time,sun,rings){
 return new T.ShaderMaterial({uniforms:{time,sun},
 vertexShader:`
   varying vec3 worldPoint;varying vec2 p;
   void main(){
     p=position.xz;
     vec4 wp=modelMatrix*vec4(position,1.);
     worldPoint=wp.xyz;
     gl_Position=projectionMatrix*viewMatrix*wp;
   }`,
 fragmentShader:`
   varying vec3 worldPoint;varying vec2 p;
   uniform float time,sun;
   float nearestJet(float a,float r,float n){
     float stepA=6.2831853/n;
     float b=stepA*floor(a/stepA+.5);
     return length(p-r*vec2(cos(b),sin(b)));
   }
   void main(){
     ${window.MIRROR_PLAN?(({O,A,L,D})=>{
       const f=n=>n.toFixed(5),c=Math.cos(A),s=Math.sin(A);
       return `vec2 k=vec2(worldPoint.x,-worldPoint.z)-vec2(${f(O[0])},${f(O[1])});
     k=vec2(k.x*${f(c)}+k.y*${f(s)},k.y*${f(c)}-k.x*${f(s)});
     if(k.x>.02&&k.x<${f(L-.02)}&&k.y>.02&&k.y<${f(D-.02)})discard; // the kiosk stands in the pool`})(window.MIRROR_PLAN):''}
     float a=atan(p.y,p.x),d=length(p);
     ${rings.filter(([r])=>r).map(([r,n])=>'d=min(d,nearestJet(a,'+r+','+n+'.));').join('\n')}
     float t=time;
     vec2 noise=sin(p*vec2(9.,14.)+t+sin(p.yx*7.-t*.8))
       +.46*sin(p.yx*22.+p*17.-t*2.1)+.26*cos(p*45.-t*3.+p.yx*12.);
     float ripple=sin(d*32.-t*10.+noise.y*.65)*exp(-d*1.55);
     vec3 N=normalize(vec3(.032*noise.x+ripple*.054,1.,.039*noise.y-.04*ripple));
     vec3 V=normalize(cameraPosition-worldPoint),R=reflect(-V,N);
     float angle=max(R.y,.028);
     vec2 roof=(p+R.xz*6.61/angle)*mat2(.9917,-.1285,.1285,.9917);
     float rib=smoothstep(.38,.47,abs(fract(roof.x/2.5)-.5));
     vec2 beam=abs(fract(roof/vec2(10.,9.))-.5);
     float lamps=(1.-smoothstep(.006,.042,beam.x))*(1.-smoothstep(.105,.156,beam.y));
     float sky=1.-smoothstep(.038,.126,angle);
     vec3 reflected=mix(vec3(.18,.161,.145)*(1.-.41*rib),vec3(.34,.35,.35),sky);
     for(int i=0;i<2;i++){
       vec2 offset=p-(i==0?vec2(6.28,-5.91):vec2(-5.49,.43));
       float along=clamp(-dot(offset,R.xz)/max(dot(R.xz,R.xz),.001),0.,6.85/angle);
       float dist=length(offset+along*R.xz);
       reflected=mix(reflected,vec3(.15,.125,.096),1.-smoothstep(.43,.62,dist));
       lamps*=smoothstep(.46,.55,dist);
     }
     reflected=reflected*(.14+.85*sun)+vec3(1.7,1.32,.93)*lamps;
     float fresnel=.12+.88*pow(1.-max(dot(V,N),0.),3.);
     vec3 col=mix(vec3(.028,.065,.069)*(.34+sun*.8),reflected,fresnel);
     col+=(1.-.7*sun)*vec3(1.,.81,.56)*(.98*exp(-d*6.)+.17*exp(-d*1.95));
     col+=vec3(.85,.8,.72)*(.25*ripple+.44*exp(-d*2.4))*abs(noise.x);
     col*=1.-.49*smoothstep(10.6,11.03,length(p));
     gl_FragColor=vec4(col,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`});
}

