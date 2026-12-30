import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const $=s=>document.querySelector(s),clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const labels=n=>n.replace(/ \(.*| – .*/,'').replace('Nava Nalanda Library','Library');
export function createAtlas({C,LC,me,places,trees,RoadCurves,FLOOR,ground,entrance,dlg},travel,mark){
 const canvas=$('#atlas canvas'),pins=$('#pins'),card=$('#destination');
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,6000);
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 scene.background=new T.Color(0x348fac);
 const hemi=new T.HemisphereLight(0xe2f7ff,0x608399,1.9),sun=new T.DirectionalLight(0xffefd7,2.05);
 sun.position.set(-500,560,250);scene.add(hemi,sun);
 // Draw the plan once in metre coordinates. The map's Y axis points north.
 const tile=document.createElement('canvas');tile.width=4000;tile.height=2880;
 const ctx=tile.getContext('2d');ctx.setTransform(2,0,0,-2,2000,1440);
 ctx.lineJoin=ctx.lineCap='round';
 function polygon(P,fill,stroke,w=1,closed=true){
   ctx.beginPath();for(const [x,y] of P)ctx.lineTo(x,y);if(closed)ctx.closePath();
   if(fill){ctx.fillStyle=fill;ctx.fill()}
   if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}
 }
 // Layered contour bands frame the surveyed campus boundary.
 const rim=C.boundary;
 ctx.fillStyle='#348fac';ctx.fillRect(-1000,-720,2000,1440);
 // Ripple the outer bands only, leaving the campus outline untouched.
 function contour(width){
   const path=[];
   rim.forEach(([x,y],i)=>{
     const [a,b]=rim[(i+1)%rim.length],steps=Math.ceil(Math.hypot(a-x,b-y)/8);
     for(let j=0;j<steps;j++){
       const u=x+(a-x)*j/steps,v=y+(b-y)*j/steps;
       const wave=Math.sin(u*.029+v*.034+width*.013)+.52*Math.sin(v*.071-u*.065);
       const d=width*.062*wave;
       path.push([u+d*Math.sign(u),v+d*Math.sign(v)]);
     }
   });
   return path;
 }
 for(const [w,col] of [[350,'#3997b1'],[238,'#409fb8'],[155,'#50aac1'],[101,'#64b7c5'],[58,'#84c6cc'],[25,'#b0d5cf'],[11,'#e4d6b2']]){
   polygon(w>25?contour(w):rim,null,col,w);
 }
 polygon(rim,'#81ad91','#e9dcbd',3);
 ctx.save();ctx.clip();
 for(const a of C.areas)polygon(a.p,({water:'#50b2ce',swimming_pool:'#50b2ce',track:'#c99e8d',parking:'#b2bdc5',motorcycle_parking:'#b9c1c2',construction:'#c2b8a4',basketball:'#8faaa4',tennis:'#83a896',volleyball:'#adbba7'})[a.k]||'#6ba084','#bcdac599',1);
 // Deterministic multi-scale texture gives lawns and groves subtle variation.
 let seed=143;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const layer=document.createElement('canvas');
 for(const size of [16,42,128,512]){
   layer.width=size;layer.height=Math.round(size*.6);
   const brush=layer.getContext('2d');
   for(let i=0;i<size;i++)for(let j=0;j<layer.height;j++){
     brush.fillStyle=random()>.5?'#365f55':'#d2e69c';brush.fillRect(i,j,1,1);
   }
   ctx.globalAlpha=size>100?.07:.15;ctx.drawImage(layer,-800,-500,1600,1000);
 }
 ctx.globalAlpha=1;
 for(const [x,y] of trees){
   ctx.fillStyle='#346e553b';ctx.beginPath();ctx.arc(x,y,4+random()*4,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#d9ecb32b';ctx.beginPath();ctx.arc(x-1,y+1,3,0,Math.PI*2);ctx.fill();
 }
 polygon(C.podium,'#b2bec8','#cee2d6');
 for(const b of C.buildings)polygon(b.o,'#b9c5cb','#b9c5cb99',12);
 for(const [col,extra] of [['#76928e80',2],['#e6e4d3',0]]){
   for(const r of C.roads)polygon(RoadCurves.get(r.p)?.points||r.p,null,r.k==='path'&&!extra?'#d5dfcb':col,Math.max(1.45,r.w*.8)+extra,false);
 }
 ctx.fillStyle='#4eb4d1';ctx.beginPath();ctx.arc(380.2,46.2,11.4,0,2*Math.PI);ctx.fill();
 ctx.restore();
 const blocks=[...C.buildings,...C.parts.map((o,i)=>({o,l:LC.top[i]/FLOOR,s:'landmark'}))];
 const chunks=[];
 for(const b of blocks){
   if(!b.o||b.o.length<3)continue;
   const z=Math.max(3,(Number(b.l)||1)*FLOOR);
   polygon(b.o.map(([x,y])=>[x+z*.52,y+z*.31]),'#43586855');
   const points=P=>P.map(([x,y])=>new T.Vector2(x,y));
   const shape=new T.Shape(points(b.o));
   shape.holes=(b.h||[]).filter(h=>h.length>2).map(h=>new T.Path(points(h)));
   const geo=new T.ExtrudeGeometry(shape,{depth:z,bevelEnabled:false});
   const a=geo.attributes.normal,colors=new Float32Array(a.count*3);
   const top=new T.Color(b.s==='landmark'?0xe4d5be:b.s==='house'?0xbfc8d5:0xd5d6df);
   const side=new T.Color(b.s==='landmark'?0xa79c8d:0x91a1bb);
   for(let i=0;i<a.count;i++)(a.getZ(i)>.9?top:side).toArray(colors,i*3);
   geo.setAttribute('color',new T.BufferAttribute(colors,3));chunks.push(geo);
 }
 const buildings=new T.Mesh(mergeGeometries(chunks),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
 buildings.rotation.x=-Math.PI/2;scene.add(buildings);
 for(const g of chunks)g.dispose();
 const tex=new T.CanvasTexture(tile);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const base=new T.Mesh(new T.PlaneGeometry(2000,1440),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
 base.rotation.x=-Math.PI/2;base.position.y=-.1;scene.add(base);

 let x=0,y=0,rot=0,tilt=.49,zoom=1,w,h,scale,queued=false,selection,focus,waypoint,filtered;
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0);
 const position=(px,py)=>new T.Vector3(px,0,-py).project(cam);
 function point(u,v){
   ray.setFromCamera(new T.Vector2(2*u/w-1,1-2*v/h),cam);
   const p=ray.ray.intersectPlane(plane,new T.Vector3());
   return [p.x,-p.z];
 }
 function camera(){
   const blend=Math.sin(rot)**2,aspect=Math.cos(tilt);
   scale=((1-blend)*Math.min(w/1640,h/1020/aspect)+blend*Math.min(w/920,h/1710/aspect))*zoom;
   cam.right=w/2/scale;cam.left=-cam.right;cam.top=h/2/scale;cam.bottom=-cam.top;
   cam.position.set(x+2000*Math.sin(rot)*Math.sin(tilt),2000*Math.cos(tilt),-y+2000*Math.cos(rot)*Math.sin(tilt));
   cam.up.set(-Math.sin(rot)*Math.cos(tilt),Math.sin(tilt),-Math.cos(rot)*Math.cos(tilt));
   cam.lookAt(x,0,-y);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 }
 const player=$('#mini .gpsPlayer').cloneNode(true);
 player.setAttribute('class','player');
 player.removeAttribute('aria-hidden');
 player.setAttribute('role','img');
 player.setAttribute('aria-label','You');
 function draw(){
   queued=false;if(!dlg.open||!w||!h)return;
   x=clamp(x,-780,780);y=clamp(y,-480,480);camera();renderer.render(scene,cam);
   $('#north i').style.transform='rotate('+Math.atan2(Math.sin(rot),Math.cos(rot)*Math.cos(tilt))+'rad)';
   $('#tilt').textContent=tilt?'2D':'3D';
   const m=[500,200,100,50,20,10,5,2,1].find(d=>d*scale<110)||1;
   $('#scale').textContent=m+' m';$('#scale').style.width=m*scale+'px';
   const nodes=[],used=[];
   const screen=p=>{const v=position(p.x,p.y);return [(v.x+1)*w/2,(1-v.y)*h/2]};
   const [mx,my]=screen(me);
   const a=me.yaw-rot;
   player.style.cssText='left:'+mx+'px;top:'+my+'px;transform:translate(-50%,-50%) rotate('+Math.atan2(-Math.sin(a),Math.cos(a)*Math.cos(tilt))+'rad)';
   nodes.push(player);used.push([mx,my,23]);
   const seen=new Set();
   for(const p of [focus,selection,waypoint,...(filtered||important)]){
     if(!p||seen.has(p)||!Number.isFinite(p.x+p.y))continue;
     seen.add(p);const [u,v]=screen(p);
     const active=p===focus||p===selection||p===waypoint||filtered?.length===1;
     if(u<0||u>w||v<0||v>h)continue;
     const text=p===waypoint?'◆ Waypoint':labels(p.n||'Map point');
     const major=priority(p)&&text.length<23;
     const size=clamp(w/75,12,16)+(major?4:0);
     ctx.font='700 '+size+'px "Barlow Condensed",sans-serif';
     const r=ctx.measureText(text.toUpperCase()).width/2+9;
     if(!active&&(u<r+4||u>w-r-6||v<34||v>h-6||u>w-r-80&&v<(w<=850?172:335)||v<85&&u<185||used.some(([i,j,k])=>Math.abs(i-u)<k+r+10&&Math.abs(j-v)<43)))continue;
     const pin=document.createElement('button');pin.textContent=text;pin.className=p===waypoint?'active waypoint':active?'active':'';pin.style.fontSize=size+'px';
     const lift=active&&Math.abs(mx-u)<r+20&&Math.abs(my-v)<38?32:0;
     pin.style.left=clamp(u,r+2,Math.max(r+2,w-r-2))+'px';pin.style.top=Math.max(26,v-lift)+'px';pin.onclick=()=>pick(p);
     nodes.push(pin);used.push([u,v,r]);
   }
   pins.replaceChildren(...nodes);
 }
 function repaint(){if(!queued){queued=true;requestAnimationFrame(draw)}}
 function resize(){
   if(!dlg.open)return;
   w=canvas.clientWidth;h=canvas.clientHeight;
   if(w&&h){renderer.setSize(w,h,false);camera();repaint()}
 }
 new ResizeObserver(resize).observe($('#atlas'));
 function pick(p){
   selection=p;card.hidden=!p;$('#scale').hidden=!!p;
     if(p){
     card.querySelector('b').textContent=p.n||'Map point';
     card.querySelector('span').textContent=Math.round(Math.hypot(p.x-me.x,p.y-me.y))+' m away';
   }
   repaint();
 }
 function reset(){x=y=0;rot=canvas.clientHeight>canvas.clientWidth*1.4?Math.PI/2:0;tilt=.49;zoom=1;pick(null);repaint()}
 function magnify(f,u=w/2,v=h/2){
   const [a,b]=point(u,v);zoom=clamp(zoom*f,.55,20);camera();
   const [c,d]=point(u,v);x+=a-c;y+=b-d;camera();repaint();
 }
 function pan(dx,dy){
   const [a,b]=point(0,0),[c,d]=point(dx,dy);x+=a-c;y+=b-d;repaint();
 }
 $('#plus').onclick=()=>magnify(1.45);$('#minus').onclick=()=>magnify(1/1.45);
 $('#turnL').onclick=()=>{rot-=Math.PI/8;repaint()};
 $('#turnR').onclick=()=>{rot+=Math.PI/8;repaint()};
 $('#north').onclick=()=>{rot=0;repaint()};
 $('#tilt').onclick=()=>{tilt=tilt?0:.49;repaint()};
 $('#home').onclick=reset;$('#dismiss').onclick=()=>pick(null);
 $('#travel').onclick=()=>travel(selection);$('#pin').onclick=()=>mark(selection);
 const pointers=new Map();let moved=false;
 const local=e=>{const r=canvas.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-clamp(e.deltaY,-150,150)*.0025),...local(e))};
 canvas.onpointerdown=e=>{
   canvas.setPointerCapture(e.pointerId);
   const p=local(e);pointers.set(e.pointerId,{p,start:p});moved=pointers.size>1||e.button!==0;
 };
 canvas.onpointermove=e=>{
   const t=pointers.get(e.pointerId);if(!t)return;
   const p=local(e),dx=p[0]-t.p[0],dy=p[1]-t.p[1];
   if(Math.hypot(p[0]-t.start[0],p[1]-t.start[1])>4)moved=true;
   if(!moved)return;
   if(pointers.size===2){
     const q=[...pointers.values()].find(v=>v!==t).p;
     const d=a=>Math.max(1,Math.hypot(a[0]-q[0],a[1]-q[1]));
     rot+=Math.atan2(p[1]-q[1],p[0]-q[0])-Math.atan2(t.p[1]-q[1],t.p[0]-q[0]);
     magnify(d(p)/d(t.p),(p[0]+q[0])/2,(p[1]+q[1])/2);
   }else if(e.buttons&2||e.shiftKey){rot+=dx*.007;tilt=clamp(tilt+dy*.005,0,1.15);repaint()}
   else pan(dx,dy);
   t.p=p;
 };
 canvas.onpointercancel=canvas.onlostpointercapture=e=>pointers.delete(e.pointerId);
 canvas.onpointerup=e=>{
   if(!pointers.delete(e.pointerId)||moved)return;
   const [u,v]=local(e);let [a,b]=point(u,v);
   const hit=ray.intersectObject(buildings,false)[0];
   if(hit){a=hit.point.x;b=-hit.point.z}
   if(Math.abs(a)>770||Math.abs(b)>470)return;
   const closest=important.find(p=>Math.hypot(p.x-a,p.y-b)<Math.min(12,9/scale));
   pick(entrance(a,b)||closest||ground(a,b));
 };
 const important=places.filter(p=>!p.in&&!p.room&&p.n&&!p.n.includes(':')&&!p.n.startsWith('Crossing /')).sort((a,b)=>priority(b)-priority(a));
 function priority(p){return /^(R&D gate|Learning Centre plaza|Athletic track|Nava Nalanda Library|Open Air Theatre|Hostel M|CSED|The Launchpad|West gate|Cricket Ground|Viyat Hall|Neeram Hall)/i.test(p.n)?1:0}
 return {
   open(pin){focus=null;waypoint=pin;reset();resize()},
   filter(hits){filtered=hits;repaint()},
   highlight(p){focus=p;repaint()},
   pad(a,b,r,z,dt){
     if(a||b)pan(-a*dt*400,-b*dt*400);
     if(r){rot+=r*dt*1.5;repaint()}
     if(z)magnify(Math.exp(z*dt*1.5));
   }
 };
}
