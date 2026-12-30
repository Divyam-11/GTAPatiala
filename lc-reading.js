// Library study furniture in metres. Local +X faces the desk, +Y is up.
export function readingKit({THREE:T,mergeGeometries,world,canvas,tex,portable}) {
  const V=(...a)=>new T.Vector3(...a), up=V(0,1,0);
  const parts=[], seats=[], shadows=[];
  const add=(g,color)=>{
    const c=new T.Color(color), data=new Float32Array(g.attributes.position.count*3);
    for(let i=0;i<data.length;i+=3)c.toArray(data,i);
    g.setAttribute('color',new T.BufferAttribute(data,3));
    parts.push(g.index?g.toNonIndexed():g);
  };
  function rod(a,b,r,color,n=7){
    const v=b.clone().sub(a),g=new T.CylinderGeometry(r,r,v.length(),portable?5:n,1,portable&&r<.026);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize()));
    add(g.translate(...a.clone().lerp(b,.5).toArray()),color);
  }
  const black=0x27292c, trim=0x383b3f;
  // Compress a sphere into a softly squared upholstered cushion.
  const seat=new T.SphereGeometry(1,portable?10:16,portable?6:8), p=seat.attributes.position;
  const curve=x=>Math.sign(x)*Math.pow(Math.abs(x),.49);
  for(let i=0;i<p.count;i++)p.setXYZ(i,.233*curve(p.getX(i)),.047*curve(p.getY(i)),.235*curve(p.getZ(i)));
  seat.computeVertexNormals();
  add(seat.translate(0,.453,0),trim);
  rod(V(0,.08,0),V(0,.42,0),.029,black,10);
  rod(V(0,.22,0),V(0,.36,0),.031,0xa8aaad);
  for(let i=0;i<5;i++){
    const a=i*Math.PI*.4, x=.291*Math.cos(a),z=.291*Math.sin(a);
    rod(V(0,.135,0),V(x,.074,z),.022,black);
    rod(V(x,.076,z),V(x,.035,z),.017,trim);
    rod(V(x-.024,.034,z),V(x+.024,.034,z),.034,black,9);
  }
  const back=(u,t)=>V(-.236-.065*t+.051*u*u+.029*Math.sin(t*5),.49+.5*t-.021*u**6,u*(.205+.026*Math.sin(t*2.5)));
  for(const side of [-1,1]){
    rod(V(0,.405,side*.15),V(-.06,.64,side*.257),.02,black);
    rod(V(-.15,.64,side*.257),V(.123,.64,side*.257),.024,trim);
    rod(V(-.15,.43,side*.16),back(side,0),.021,black);
    for(let j=0;j<5;j++){
      rod(back(side,j/5),back(side,(j+1)/5),.018,black);
      rod(back(j*.4-1,(side+1)/2),back(j*.4-.6,(side+1)/2),.018,black);
    }
  }
  const frame=mergeGeometries(parts), net=new T.PlaneGeometry(2,1,portable?4:8,portable?4:6);
  const np=net.attributes.position;
  for(let i=0;i<np.count;i++)np.setXYZ(i,...back(np.getX(i),np.getY(i)+.5).toArray());
  net.computeVertexNormals();
  const [cloth,c]=canvas(256,256);
  c.fillStyle='#272929';c.fillRect(0,0,256,256);
  c.fillStyle='#747779';
  for(let i=0;i<256;i+=4){c.fillRect(i,0,1,256);c.fillRect(0,i,256,1)}
  function batch(g,m,list){
    if(!list.length)return;
    const o=new T.InstancedMesh(g,m,list.length);
    list.forEach((matrix,i)=>o.setMatrixAt(i,matrix));
    o.receiveShadow=true;world.add(o);
  }
  return {
    contact(F,u,v,z,size){
      const [x,y]=F.at(u,v);
      shadows.push(new T.Matrix4().makeScale(size,1,size).setPosition(x,z||.02,-y));
    },
    chair(F,u,v,z,angle){
      const [x,y]=F.at(u,v);
      const m=new T.Matrix4().makeRotationY(F.A+angle+.12*Math.sin(8*x+y)).setPosition(x,z||.02,-y);
      seats.push(m);shadows.push(m);
    },
    finish(){
      batch(frame,new T.MeshStandardMaterial({vertexColors:true,roughness:.58}),seats);
      batch(net,new T.MeshStandardMaterial({map:tex(cloth),side:T.DoubleSide,transparent:true,opacity:.79,depthWrite:false}),seats);
      const [img,g]=canvas(128,128), gradient=g.createRadialGradient(64,64,0,64,64,64);
      gradient.addColorStop(0,'rgba(22,16,9,.54)');gradient.addColorStop(1,'rgba(22,16,9,0)');
      g.fillStyle=gradient;g.fillRect(0,0,128,128);
      batch(new T.PlaneGeometry(1.12,1.12).rotateX(-Math.PI/2).translate(0,.005,0),
        new T.MeshBasicMaterial({map:tex(img),transparent:true,depthWrite:false}),shadows);
    }
  };
}
