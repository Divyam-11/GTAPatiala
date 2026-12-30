import {libraryFinish} from './library-surface.js?v=4';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

// All dimensions in metres. The existing wall remains the distant representation.
export function detailLC({THREE:T,LC,C,world,realise,hash,mats,inPoly,courtFloor}){
 const standard=opts=>new T.MeshStandardMaterial(opts);
 const stone=realise(standard({color:0xffffff,roughness:.85}),'sand',{size:2.3,k:.4,bump:.37});
 // The teaching wings and the library share the same Agra stone.
 const facade=realise(standard({color:0xc57760}),'sand',{size:2.9,k:.31,bump:.32,gloss:.88});
 if(!LC.libraryShell)for(const mesh of LC.cladding)mesh.material=facade;
 const bronze=standard({color:0x6a3028,metalness:.68,roughness:.34});
 const pane=standard({color:0x55737e,metalness:.48,roughness:.095,envMapIntensity:2.4,transparent:true,opacity:.56,side:T.DoubleSide,depthWrite:false,
   emissive:0xffb66c,emissiveIntensity:0});
 const trim=realise(standard({color:0xc68869}),'sand',{k:.6,bump:.45});
 const strip=standard({color:0xffedd3,emissive:0xffc684});
 const steel=standard({color:0x807970,metalness:.78,roughness:.28});
 const unit=new T.BoxGeometry(),soft=new RoundedBoxGeometry(1,1,1,1,.055);
 const groups=[],axis=new T.Vector3(0,1,0),q=new T.Quaternion(),v=new T.Vector3(),size=new T.Vector3();
 const finish=(rows,mat,geo=unit,cast=true)=>{
   if(!rows.length)return;
   const mesh=new T.InstancedMesh(geo,mat,rows.length);
   rows.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);if(color)mesh.setColorAt(i,color)});
   mesh.castShadow=cast;mesh.receiveShadow=true;mesh.name='LC / '+mat.name;
   return mesh;
 };
 stone.name='Sandstone blades';pane.name='Vision glass';trim.name='Coping';bronze.name='Anodized framing';
 strip.name='Door lighting';steel.name='Hardware';
 // Chamfer only the long edges so the screens cost 28 triangles per blade.
 const profile=new T.Shape();
 [[-.46,-.5],[.46,-.5],[.5,-.48],[.5,.48],[.46,.5],[-.46,.5],[-.5,.48],[-.5,-.48]]
   .forEach(([x,y],i)=>profile[i?'lineTo':'moveTo'](x,y));
 profile.closePath();
 const blade=new T.ExtrudeGeometry(profile,{depth:1,bevelEnabled:false}).translate(0,0,-.5).rotateX(Math.PI/2);
 // Ground court serves CSED, LT and the pool. Only the library threshold
 // and covered walk join it. The deck and outer paths keep their own finishes.
 const shell=LC.libraryShell;
 const lowerCourt=courtFloor.material;
 const entrances=[shell?.materials.lbslab,shell?.apron].filter(Boolean);
 for(const m of [lowerCourt,...entrances]){
   m.map=null;
   m.color.setHex(0xaaa49e);
   m.roughness=.74;
   delete m.userData.scan;
   realise(m,'conc',{size:2.8,k:.26,bump:.19,gloss:.91});
 }
 if(shell)libraryFinish(T,LC,realise,blade);
 for(const m of entrances){
   const base=m.onBeforeCompile,key=m.customProgramCacheKey();
   m.customProgramCacheKey=()=>key+'-ground-slabs';
   m.onBeforeCompile=(shader,renderer)=>{
     base(shader,renderer);
     panelSurface(shader,false,true);
   };
 }
 for(const {F,l,D,top,base,bands,block} of LC.screenFaces){
   const fins=[],rails=[],glass=[],caps=[],lights=[],hardware=[];
   const box=(batch,u,out,z,w,d,h,color,angle=0)=>{
     const [x,y]=F.at(u,-out);
     batch.push([new T.Matrix4().compose(v.set(x,z+h/2,-y),q.setFromAxisAngle(axis,F.A+angle),size.set(w,h,d)),color]);
   };
   // Course heights belong to each elevation, independent of the wall texture.
   for(const [bottom,high,count] of bands){
     const cut=D.map(([u,w,z,h])=>[u,w+.35,z,h+1.22]);
     for(const [a,b,z,end] of LC.pieces(l,bottom,high,cut)){
       const width=b-a,h=end-z,mid=(a+b)/2;
       if(width<.18||h<.08)continue;
       const bays=Math.max(1,Math.round(width/1.56)),bay=width/bays;
       for(let j=0;j<bays;j++){
         const x=a+(j+.5)*bay;
         box(glass,x,.025,z,bay,.036,h,new T.Color().setScalar(.54+hash(j,high)*.9));
         box(rails,x-bay/2,.066,z,.049,.064,h);
       }
       const n=Math.max(1,Math.round(width/(block==='lib' ? .51 : .43))),spacing=width/n;
       for(let row=0;row<count;row++){
         const lo=Math.max(z,bottom+row*(high-bottom)/count);
         const hi=Math.min(end,bottom+(row+1)*(high-bottom)/count);
         if(hi-lo<.08)continue;
         box(rails,mid,.17,lo,width,.34,.045);
         for(let j=0;j<n;j++){
           const k=hash(j+Math.floor(F.A*100),row+high),x=a+(j+.5)*spacing;
           const angle=(k-.5)*1.8+.18*Math.sin(j*.33+row);
           const color=new T.Color(0xc17763).multiplyScalar(.76+hash(j,lo)*.48);
           box(fins,x,.265,lo+.035,spacing*.675,.073,hi-lo-.05,color,angle);
         }
       }
       box(rails,mid,.17,end-.032,width,.34,.032);
     }
   }
   box(caps,l/2,0,top-.12,l+.05,.59,.14);
   box(rails,l/2,.025,top-.165,l,.08,.045);
   if(base){
     box(caps,l/2,.07,4.02,l,.23,.095);
     for(let u=.21;u<l;u+=.752){
       if(D.some(([x,w,s])=>s===0&&Math.abs(x-u)<w+.4))continue;
       box(rails,u,.055,.02,.048,.12,3.99);
     }
   }
   for(const [u,w,z,h,named] of D){
     if(block==='csed'&&named===0)continue; // plain opening: csedground.js puts its own front there
     for(const side of [-1,1]){
       box(rails,u+side*(w-.045),.04,z,.075,.23,h-z);
       box(hardware,u+side*(w-.83),-.79,z+.78,.032,.038,.95);
       for(const dz of [.81,1.69])box(hardware,u+side*(w-.83),-.834,z+dz,.032,.1,.032);
     }
     box(rails,u,.31,h+.015,2*w+.59,.35,.068);
     box(lights,u,.37,h-.009,2*w-.12,.047,.025);
     box(hardware,u,.17,z+.005,2*w,.32,.014);
   }
   const group=new T.Group();
   for(const obj of [finish(fins,stone,blade),finish(rails,bronze),finish(glass,pane,unit,false),
     finish(caps,trim,soft),finish(lights,strip,unit,false),finish(hardware,steel,soft)])if(obj)group.add(obj);
   world.add(group);groups.push({F,l,group});
 }
 // Folded leaves with darker roots and sunlit tips, clustered in the four light wells.
 const garden=new T.Group(),leaves=[],edging=[];
 const leaf=new T.BufferGeometry();
 leaf.setAttribute('position',new T.Float32BufferAttribute([
   0,0,0,-.12,.52,.1,0,.56,.15,.12,.52,.1,0,.8,.58
 ],3));
 leaf.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);leaf.computeVertexNormals();
 leaf.setAttribute('color',new T.Float32BufferAttribute([
   .18,.21,.12,.69,.72,.54,.91,.93,.86,.57,.62,.53,1,1,.94
 ],3));
 const green=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.73});
 green.name='Court understory';
 for(const [index,poly] of LC.beds.entries()){
   const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]);
   const x0=Math.min(...xs),y0=Math.min(...ys),dx=Math.max(...xs)-x0,dy=Math.max(...ys)-y0;
   poly.forEach(([x,y],i)=>{
     const [a,b]=poly[(i+1)%poly.length],len=Math.hypot(a-x,b-y);
     const n=Math.ceil(len/1.15);
     for(let j=0;j<n;j++){
       const t=(j+.5)/n;
       edging.push([new T.Matrix4().compose(v.set(x+t*(a-x),.075,-y-t*(b-y)),
         q.setFromAxisAngle(axis,Math.atan2(b-y,a-x)),size.set(len/n-.009,.16,.16))]);
     }
   });
   for(let i=0;i<dx*dy*4;i++){
     const x=x0+dx*hash(i,index+11),y=y0+dy*hash(i,index+71);
     if(!inPoly(x,y,poly))continue;
     const height=.18+.42*hash(i,43),tint=new T.Color(0x355026).lerp(new T.Color(0x96a848),hash(i,33));
     for(let j=0;j<10;j++){
       const h=height*(.55+.65*hash(i,j));
       leaves.push([new T.Matrix4().compose(v.set(x,.012,-y),q.setFromAxisAngle(axis,j*2.4+i),
         size.set(h*.74,h,h*(.46+hash(j,i)))),tint]);
     }
   }
 }
 garden.add(finish(leaves,green,leaf,false),finish(edging,trim,soft));world.add(garden);
 // Bake sky obstruction from the actual cutouts. Red tracks overhead cover,
 // green tracks broad wall proximity and blue captures tight contact at the foot.
 const canvas=()=>{const c=document.createElement('canvas');c.width=c.height=1024;return c.getContext('2d')};
 const mask=canvas(),source=canvas();
 mask.fillStyle='black';mask.fillRect(0,0,1024,1024);mask.globalCompositeOperation='lighter';
 function layer(polys,color,blur){
   source.clearRect(0,0,1024,1024);source.beginPath();
   for(const poly of polys){
     poly.forEach(([x,y],i)=>source[i?'lineTo':'moveTo']((x-212)*4,(y+100)*4));source.closePath();
   }
   source.fillStyle=color;source.fill('evenodd');mask.filter='blur('+blur+'px)';
   mask.drawImage(source.canvas,0,0);
 }
 layer([LC.flat,...LC.holes],'red',13);
 layer(C.parts,'#00ff00',28);layer(C.parts,'blue',2);
 const occlusion=new T.CanvasTexture(mask.canvas);occlusion.flipY=false;
 const used=new Set();
 for(const mat of [stone,trim,facade,mats.labbase,LC.paving.material,LC.columns.material,
     courtFloor.material,LC.soffit.material,LC.kit.M.concrete[0],LC.kit.M.red[0],LC.kit.M.stonef[0]]){
   if(!mat.userData.scan||used.has(mat))continue;
   used.add(mat);
   const scan=mat.onBeforeCompile,paving=mat===LC.paving.material||mat===courtFloor.material;
   const wallPanel=mat===facade, steps=mat===LC.kit.M.red[0];
   mat.customProgramCacheKey=()=>mat===lowerCourt?'lc-ground-v1':steps?'lc-step-v1':paving?'lc-plaza-v2':wallPanel?'lc-clad-v2':'lc-stone-v2';
   mat.onBeforeCompile=(shader,renderer)=>{
     scan(shader,renderer);
     if(wallPanel||paving||steps)panelSurface(shader,wallPanel,mat===lowerCourt);
     if(steps)shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
       vec2 stair=vec2(wP.x,-wP.z)-vec2(349.25,43.25);
       if(abs(wN.y)<.4 && wP.y<8.4){
         float edge=fract(wP.y*6.+.001)/6.;
         float nosing=1.-smoothstep(0.,.019,.166667-edge);
         float base=1.-smoothstep(0.,.036,edge);
         float side=abs(dot(stair,vec2(-.139,.990)));
         if(side<11. && length(stair)<28.){
           float seat=fract(2.*wP.y+.001)*.5;
           if(side<7.94-.193*stair.x){
             nosing=1.-smoothstep(0.,.022,.5-seat);
             base=1.-smoothstep(0.,.078,seat);
           }
           diffuseColor.rgb*=.9+.4*nosing-.36*base;
         }
       }
       #include <normal_fragment_begin>`);
     shader.uniforms.lcMask={value:occlusion};
     shader.fragmentShader='uniform sampler2D lcMask;\n'+shader.fragmentShader.replace(
       '#include <lights_fragment_end>',`#include <lights_fragment_end>
       {
         vec2 plan=vec2(wP.x,-wP.z);
         vec2 uvLC=(plan-vec2(212.,-100.))/256.;
         vec3 occ=texture2D(lcMask,clamp(uvLC,0.,1.)).rgb;
         float shelter=occ.r*(1.-smoothstep(8.08,8.48,wP.y));
         float wall=occ.g*(1.-smoothstep(8.,33.,wP.y));
         float foot=occ.b*max(1.-smoothstep(0.,1.6,abs(wP.y-8.5)),1.-smoothstep(0.,1.1,wP.y));
         reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.46,.37,.32),shelter)
           *mix(vec3(1.),vec3(.81,.65,.57),wall)*(1.-.54*foot);
         reflectedLight.indirectSpecular*=1.-.65*shelter;
         float r=length(plan-vec2(380.2,46.2));
         float under=shelter*(1.-smoothstep(20.,34.,r));
         reflectedLight.indirectDiffuse*=1.+under*.32;
         if(wP.y<.04 && under>.001){
           float contact=1.-smoothstep(11.37,11.84,r);
           reflectedLight.indirectDiffuse*=1.-.69*contact;
           vec3 eye=normalize(cameraPosition-wP);
           vec2 upper=plan-eye.xz*vec2(1.,-1.)*(6.94/max(.1,eye.y));
           vec2 local=mat2(.9917,-.1285,.1285,.9917)*(upper-vec2(330.,30.));
           float blur=clamp(.055/max(eye.y,.03),.13,1.1);
           vec2 lamp=abs(fract((local-vec2(.1,1.))/vec2(10.,9.)+.5)-.5)*vec2(10.,9.);
           float glow=exp(-length(vec2(lamp.x,max(lamp.y-1.,0.)))/blur);
           reflectedLight.indirectSpecular+=under*vec3(1.,.79,.56)*(.125*glow+.026*exp(-abs(r-11.8)));
         }

       }`);
   };
 }
 // Dark stone kick plates with a recessed shadow line at the bottom.
 const kick=realise(standard({color:0x504e4c,roughness:.57}),'conc',{size:1.1,k:.57,bump:.26});
 kick.name='Column skirting';
 const bases=[];
 for(const [x,y] of LC.pierPoints){
   for(const [width,h,z,tint] of [[1.53,.03,.015,0x787472],[1.565,.129,.0945,0xffffff]]){
     const matrix=new T.Matrix4().makeRotationY(.13).scale(new T.Vector3(width,h,width)).setPosition(x,z,-y);
     bases.push([matrix,new T.Color(tint)]);
   }
 }
 world.add(finish(bases,kick,soft,false));
 return {
   span:130,
   light(night){strip.emissiveIntensity=.55+3*night;pane.emissiveIntensity=.045*night},
   update(camera,sun){
     const {x,y,z}=camera.position;
     if(LC.waterFX){
       LC.waterFX.cull(camera.position);
       const {drops,flow,reflections}=LC.waterFX, distance=Math.hypot(x-380.2,z+46.2);
       drops.visible=flow.visible=y<10&&distance<68;
       reflections.visible=y<7&&distance<34;
     }
     let nearest=Infinity;
     for(const {F,l,group} of groups){
       const [u,d]=F.inv(x,-z),distance=Math.hypot(d,Math.max(0,-u,u-l),Math.max(0,y-33));
       nearest=Math.min(nearest,distance);
  
     }
     garden.visible=nearest<105;
     this.span=nearest<(this.span===72?52:45)?72:130;
     sun.shadow.normalBias=this.span===72?.022:.06;
     sun.shadow.bias=this.span===72?-.000085:-.0003;
   }
 };
}

// Joints have a physical width. Fade the bevel below one pixel to limit shimmer.
function panelSurface(shader,wall,ground=false){
 shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
   vec2 lcCoord=sUv;
   vec2 lcSize=vec2(.84,.42);
   float lcContrast=.26;
   ${ground?`
    lcSize=vec2(1.35,.27);
    lcContrast=.19;
    lcCoord=mat2(-.1285,-.9917,.9917,-.1285)*lcCoord;
   `:wall?`
    lcSize=vec2(.49,wP.y > 28.0 ? .43:1.21);
    lcContrast=wP.y > 28.0 ? .53:.26;
   `:`
    if(abs(wN.y)>.7)lcCoord=mat2(.9917,-.1285,.1285,.9917)*lcCoord;
   `}
   vec2 lcScale=max(fwidth(lcCoord),vec2(.0001));
   vec2 lcUV=lcCoord/lcSize;
   ${ground?'lcUV.x+=fract(floor(lcUV.y)*.618034);':wall?'lcUV.y+=.5*mod(floor(lcUV.x),2.);':'lcUV.x+=.5*mod(floor(lcUV.y),2.);'}
   vec2 lcCell=floor(lcUV);
   vec3 lcSeed=fract(lcCell.xyx*vec3(.1031,.103,.0973));
   lcSeed+=dot(lcSeed,lcSeed.yzx+33.33);
   vec2 lcRand=fract((lcSeed.xx+lcSeed.yz)*lcSeed.zy);
   vec2 lcEdge=(.5-abs(fract(lcUV)-.5))*lcSize;
   vec2 lcJoint=1.-smoothstep(vec2(.001),vec2(.004)+lcScale*.6,lcEdge);
   lcJoint*=min(vec2(1.),.009/lcScale);
   vec2 lcSlope=sign(fract(lcUV)-.5)*(1.-smoothstep(vec2(.002),vec2(.009),lcEdge))
                 *(1.-smoothstep(vec2(.004),vec2(.026),lcScale));
   vec2 lcSample=lcCoord*.38+lcRand*3.;
   vec3 lcStone=textureGrad(sD,lcSample,dFdx(lcCoord)*.38,dFdy(lcCoord)*.38).rgb/sAvg;
   diffuseColor.rgb*=mix(vec3(1.),clamp(lcStone,.52,1.48),.47);
   diffuseColor.rgb*=1.+(lcRand.x-.5)*lcContrast+vec3(.04,.16,.22)*(lcRand.y-.5);
   diffuseColor.rgb*=1.-.65*max(lcJoint.x,lcJoint.y);
   roughnessFactor=clamp(roughnessFactor*.85+.13*lcRand.y+.13*lcJoint.y,${wall?".46":".69"},.94);
   #include <normal_fragment_begin>`).replace('#include <lights_physical_fragment>',`
   ${ground?'lcSlope=mat2(-.1285,.9917,-.9917,-.1285)*lcSlope;':''}
   normal=normalize(normal+mat3(viewMatrix)*(sT*lcSlope.x+sBt*lcSlope.y)*.48);
   #include <lights_physical_fragment>`);
}
