import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Metres. Local +Z faces the customer. Bake fittings once, then instance each assembly.
export function makeProps({THREE:T, mergeGeometries, world, canvas, readingKit, ...context}){
  const V=(...p)=>new T.Vector3(...p), up=V(0,1,0);
  const dark=0x202326, black=0x101317, steel=0xb8bec0, chrome=0xdeddda, red=0xc53328;
  const solid=new T.MeshStandardMaterial({vertexColors:true,roughness:.43,side:T.DoubleSide});
  const metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.26,metalness:.61});
  const glass=new T.MeshStandardMaterial({vertexColors:true,roughness:.07,metalness:.3,transparent:true,opacity:.16,depthWrite:false});
  const glow=new T.MeshBasicMaterial({vertexColors:true});
  // Shared atlas for packets and bottle wraps.
  const [wraps,ink]=canvas(1024,1024);
  const flavors=['Cola','Lime','Mango','Spring','Berry','Cherry','Paprika','Herbs','Classic','Mint','Salt','Chilli'];
  const palette=['#a32225','#39783e','#ea8e19','#168e9c','#215589','#862342'];
  flavors.forEach((flavor,i)=>{
    ink.save();
    ink.translate(i%4*256,Math.floor(i/4)*340);
    const grad=ink.createLinearGradient(0,0,256,0);
    grad.addColorStop(0,'#281c19');grad.addColorStop(.3,palette[i%6]);
    grad.addColorStop(.7,palette[i%6]);grad.addColorStop(1,'#231818');
    ink.fillStyle=grad;ink.fillRect(0,0,256,340);
    ink.fillStyle='#fff1cb';ink.textAlign='center';
    ink.font='bold 23px sans-serif';ink.fillText(i<6?'CHILLED':'CRISPS',128,64);
    ink.font='italic bold 52px Georgia';ink.fillText(flavor,128,152,229);
    ink.strokeStyle='#ffd49d';ink.lineWidth=4;
    ink.beginPath();ink.moveTo(34,180);ink.quadraticCurveTo(114,155,222,177);ink.stroke();
    if(i>=6){
      for(let k=0;k<3;k++){
        ink.fillStyle=['#ffbf42','#ffe9a2','#efac3d'][k];
        ink.beginPath();ink.ellipse(95+k*31,227+14*Math.sin(k*4),42,22,k-.9,0,Math.PI*2);ink.fill();
      }
    }
    ink.font='18px sans-serif';ink.fillStyle='#fff6d0';ink.fillText(i<6?'330 ml':'NET WT 50 g',128,305);
    ink.restore();
  });
  const map=new T.CanvasTexture(wraps);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const print=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.32});
  function wrap(add,x,y,z,w,h,depth,index){
    const g=new T.PlaneGeometry(w,h,10,4);
    const {position,uv}=g.attributes;
    for(let k=0;k<uv.count;k++){
      const u=uv.getX(k),v=uv.getY(k),a=(u-.5)*2.54;
      position.setXYZ(k,Math.sin(a)*w*.523,(v-.5)*h,depth*Math.cos(a));
      uv.setXY(k,(index%4+.01+.98*u)/4,1-(Math.floor(index/4)+.99-.98*v)*340/1024);
    }
    g.computeVertexNormals();
    add(g,0xffffff,x,y,z,print);
  }
  const catalog=[],localBatches=[];
  const seatGroup=new T.Group();
  world.add(seatGroup);
  const taskSeats=readingKit({...context,THREE:T,mergeGeometries,world:seatGroup,canvas});
  function model(name,build){
    const groups=new Map(), matrices=[];
    function add(g,color,x,y,z,material=solid){
      g.translate(x,y,z);
      const c=new T.Color(color), data=new Float32Array(g.attributes.position.count*3);
      for(let i=0;i<data.length;i+=3)c.toArray(data,i);
      g.setAttribute('color',new T.BufferAttribute(data,3));
      if(!groups.has(material))groups.set(material,[]);
      groups.get(material).push(g.index?g.toNonIndexed():g);
    }
    function box(c,x,y,z,w,h,d,r=0,m=solid){
      add(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),c,x,y,z,m);
    }
    function pole(c,a,b,r,s=r,m=metal,n=8){
      const start=V(...a),end=V(...b),dir=end.clone().sub(start);
      const g=new T.CylinderGeometry(s,r,dir.length(),n);
      g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,dir.normalize()));
      add(g,c,...start.lerp(end,.5).toArray(),m);
    }
    function turned(c,x,y,z,points,m=solid,n=16){
      add(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),n),c,x,y,z,m);
    }
    function label(x,y,z,w,h,draw){
      const [img,pen]=canvas(512,Math.round(512*h/w));
      draw(pen,img.height);
      const map=new T.CanvasTexture(img);
      map.colorSpace=T.SRGBColorSpace;
      map.anisotropy=4;
      const mat=new T.MeshBasicMaterial({map,vertexColors:true});
      add(new T.PlaneGeometry(w,h),0xffffff,x,y,z,mat);
    }
    build({add,box,pole,turned,label});
    catalog.push({name,groups,matrices});
    return (F,h=0,scale=[1,1,1])=>{
      const [x,y]=F.at(0,0);
      matrices.push(new T.Matrix4().makeRotationY(F.A).scale(V(...scale)).setPosition(x,h,-y));
    };
  }
  // Skip distant small fittings and chairs, retaining the original bounds for frustum culling.
  let lastCell='';
  function update(position){
    const cell=[position.x>>1,position.y>>1,position.z>>1].join(',');
    if(cell===lastCell)return;
    lastCell=cell;
    const center=new T.Vector3();
    for(const {mesh,matrices,range} of localBatches){
      let n=0;
      for(const matrix of matrices){
        center.setFromMatrixPosition(matrix);
        if(center.distanceToSquared(position)<=range*range)mesh.setMatrixAt(n++,matrix);
      }
      mesh.count=n;
      mesh.visible=n>0;
      mesh.instanceMatrix.needsUpdate=true;
    }
  }
  function finish(){
    taskSeats.finish();
    for(const mesh of seatGroup.children){
      mesh.computeBoundingSphere();
      const matrices=Array.from({length:mesh.count},(_,i)=>{
        const m=new T.Matrix4();
        mesh.getMatrixAt(i,m);
        return m;
      });
      localBatches.push({mesh,matrices,range:34});
    }
    for(const {name,groups,matrices} of catalog){
      if(!matrices.length)continue;
      for(const [mat,parts] of groups){
        const mesh=new T.InstancedMesh(mergeGeometries(parts),mat,matrices.length);
        matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));
        mesh.name=name;
        mesh.receiveShadow=mat===solid||mat===metal;
        if(mat===glass)mesh.renderOrder=6;
        const parent=name.startsWith('Waterbody')?context.LC.kioskRoot:world;
        parent.add(mesh);
        mesh.computeBoundingSphere();
        localBatches.push({mesh,matrices,range:parent===world?52:44});
      }
    }
    catalog.length=0;
  }

  const drinks=[0xcc3a2d,0x659845,0xe0a331,0x2a8794,0x325781,0xa43542];
  function bottle({turned,add},x,y,z,k){
    const tint=drinks[k%drinks.length];
    const body=[0x472420,0x508336,0xef9828,0x9cd4ca,0x7cacc1,0x673230][k%6];
    turned(body,x,y,z,[[0,0],[.035,0],[.041,.013],[.039,.047],[.037,.137],[.04,.166],[.033,.19],[.017,.212],[.014,.239],[0,.24]],solid,10);
    turned(tint,x,y,z,[[.039,.055],[.039,.137]],solid,10);
    wrap(add,x,y+.096,z,.076,.081,.041,k%6);
    turned(tint,x,y,z,[[.018,.232],[.018,.251],[0,.251]],solid,10);
  }
  const fridge=model('Waterbody • glass door merchandiser',parts=>{
    const {box,pole,label}=parts;
    // Recessed liner with five wire shelves and a real gap behind each door.
    box(dark,0,1.11,-.29,1.16,2.15,.18,.035);
    box(0x384243,0,1.16,-.19,1.084,1.73,.022);
    for(let i=0;i<14;i++)box(0x697173,(i-6.5)*.072,1.15,-.17,.008,1.65,.009);
    box(dark,0,.166,0,1.16,.264,.74,.026);
    box(black,0,.165,.372,1.05,.194,.018,.008);
    for(let i=0;i<9;i++)box(0x495056,0,.09+i*.019,.386,1.015,.006,.018,0,metal);
    box(dark,0,2.13,0,1.16,.24,.74,.024);
    label(0,2.13,.373,1.065,.178,(g,h)=>{
      const gradient=g.createLinearGradient(0,0,512,h);
      gradient.addColorStop(0,'#133440');gradient.addColorStop(1,'#277888');
      g.fillStyle=gradient;g.fillRect(0,0,512,h);
      g.fillStyle='#eefbfe';g.textAlign='center';g.font='italic bold 49px Georgia';g.fillText('Cold Drinks',256,h*.72);
    });
    for(const s of [-1,1]){
      box(dark,.555*s,1.15,0,.05,1.76,.74,.014);
      box(0xedfdff,.516*s,1.15,.274,.016,1.66,.026,0,glow);
      for(const x of [.018,.529])box(black,s*x,1.15,.372,.034,1.73,.05,.006);
      for(const h of [.32,1.982])box(black,s*.272,h,.373,.526,.051,.055,.008);
      box(0xa4d2de,s*.274,1.15,.36,.5,1.64,.008,0,glass);
      pole(chrome,[s*.061,.84,.458],[s*.061,1.53,.458],.014);
      for(const h of [.86,1.51])pole(steel,[s*.061,h,.369],[s*.061,h,.459],.014);
      for(const z of [-.24,.24])box(black,s*.46,.025,z,.08,.05,.09);
    }
    for(let i=0;i<5;i++){
      const h=.378+.323*i;
      box(steel,0,h,0,1.06,.018,.55,0,metal);
      box(chrome,0,h,.28,1.06,.03,.018);
      for(let j=0;j<10;j++){
        const x=(j-4.5)*.102;
        if((i*5+j*9)%19!==7)bottle(parts,x,h+.01,.195,i+Math.floor(j/3));
        if(j%3===1)bottle(parts,x,h+.01,.072,i+Math.floor(j/3));
        box(0xebe3d4,x,h,.292,.054,.018,.008);
      }
    }
  });
  const bakery=model('Waterbody • pastry display',parts=>{
    const {box,add,pole,turned}=parts;
    box(dark,0,.176,0,1.95,.35,.85,.045);
    box(steel,0,.174,.427,1.88,.268,.016,.008,metal);
    for(let i=0;i<34;i++)box(black,-.84+.051*i,.164,.437,.016,.157,.008);
    box(chrome,0,1.009,-.232,1.94,.032,.405,.014,metal);
    const arc=Array.from({length:17},(_,i)=>V(0,.365+.648*Math.sin(i*Math.PI/32),-.034+.464*Math.cos(i*Math.PI/32)));
    const cover=new T.PlaneGeometry(1.91,1,1,16);
    const pos=cover.attributes.position;
    for(let i=0;i<pos.count;i++){
      const p=arc[16-Math.floor(i/2)];
      pos.setXYZ(i,pos.getX(i),p.y,p.z);
    }
    cover.computeVertexNormals();
    add(cover,0xcae1e3,0,0,0,glass);
    for(const s of [-1,1]){
      add(new T.TubeGeometry(new T.CatmullRomCurve3(arc),18,.016,7,false),steel,.952*s,0,0,metal);
      pole(steel,[.952*s,.34,-.412],[.952*s,1,-.412],.018);
    }
    for(let row=0;row<3;row++){
      const h=.375+row*.21,z=.04-row*.061;
      box(steel,0,h,z,1.9,.018,.55,0,metal);
      box(0xffe1ae,0,h-.01,z+.268,1.86,.012,.016,0,glow);
      for(let j=0;j<8;j++){
        const x=(j-3.5)*.225+.009*Math.sin(j*4+row);
        const depth=z+.042*Math.cos(j*2+row);
        if(row===0){
          const paper=new T.CylinderGeometry(.064,.049,.061,48,1,true);
          const p=paper.attributes.position;
          for(let n=1;n<p.count;n+=2){
            p.setX(n,p.getX(n)*.94);p.setZ(n,p.getZ(n)*.94);
          }
          paper.computeVertexNormals();
          add(paper,j%3?0xe6c498:0x925135,x,h+.04,depth);
          turned(j%3?0x673119:0xc87a39,x,h+.009,depth,[[.058,.052],[.071,.065],[.068,.079],[.05,.097],[0,.104]]);
          for(let n=0;n<7;n++){
            const a=n*2.4+j,r=.019*Math.sqrt(n);
            add(new T.DodecahedronGeometry(.007),j%3?0xf1cb83:0x462018,x+r*Math.cos(a),h+.113-r*.13,depth+r*Math.sin(a));
          }
        }else if(row===1){
          add(new T.TorusGeometry(.055,.028,8,20).rotateX(Math.PI/2),0xba6529,x,h+.039,depth);
          const icing=new T.TorusGeometry(.055,.030,12,20).rotateX(Math.PI/2);
          const p=icing.attributes.position;
          for(let n=0;n<p.count;n++){
            const a=Math.atan2(p.getZ(n),p.getX(n));
            p.setY(n,Math.max(p.getY(n),.005+.007*Math.sin(7*a+j)+.004*Math.cos(11*a)));
          }
          icing.computeVertexNormals();
          add(icing,[0x582317,0xf8d3ac,0xaf5235][j%3],x,h+.039,depth);
        }else for(let k=-2;k<=2;k++){
          add(new T.SphereGeometry(.05,8,6).scale(.65,1-k*k*.135,1.34).rotateY(k*.37),k%2?0xc87628:0xe6a858,x+.035*k,h+.054,depth+.012*k*k);
        }
      }
    }
    for(let i=0;i<9;i++)bottle(parts,(i-4)*.196,1.026,-.234,i);
  });
  const rack=model('Waterbody • wire snack stand',({box,pole,add})=>{
    for(const x of [-.232,.232])for(const z of [-.104,.104])pole(dark,[x,0,z],[x,1.14,z],.008);
    for(let i=0;i<4;i++){
      const h=.03+i*.277;
      for(let k=0;k<5;k++)pole(steel,[-.232,h,k*.05-.1],[.232,h,k*.05-.1],.004);
      pole(dark,[-.232,h+.063,.11],[.232,h+.063,.11],.006);
      for(let j=0;j<3;j++){
        const x=(j-1)*.147;
        const index=(i*3+j)%4;
        const seal=[0xa32225,0x39783e,0xea8e19,0x168e9c][index];
        // Pinch both sheets together at the edges. Vary the wrinkles per bag.
        for(const side of [-1,1]){
          const g=new T.PlaneGeometry(.136,.227,14,18);
          const {position,uv}=g.attributes;
          for(let k=0;k<uv.count;k++){
            const u=uv.getX(k),v=uv.getY(k),px=side*(2*u-1),py=2*v-1;
            const puff=Math.sqrt(Math.max(0,(1-px*px)*(1-py*py)));
            const fold=.003*Math.sin(px*18+py*8+i)+.002*Math.cos(px*32+py*3+j);
            position.setXYZ(k,px*(.067-.004*puff),py*.103,
              side*puff*(.046+fold*(.55+Math.abs(py)))-.02*py);
            const cell=6+index;
            uv.setXY(k,(cell%4+.01+.98*u)/4,1-(Math.floor(cell/4)+.99-.98*v)*340/1024);
          }
          g.computeVertexNormals();
          add(g,0xffffff,x,h+.118,.02,print);
          box(seal,x,h+.118+side*.109,.02-side*.021,.136,.013,.004);
        }
      }
    }
  });
  const pantry=model('Waterbody • service shelves',({box,turned,pole})=>{
    box(0x464442,0,.425,0,2.88,.85,.68,.022);
    box(chrome,0,.884,0,2.94,.069,.715,.016,metal);
    for(let i=0;i<5;i++){
      const x=(i-2)*.568;
      box(0x999897,x,.462,.352,.56,.772,.022,.009,metal);
      pole(dark,[x-.115,.76,.4],[x+.115,.76,.4],.012);
      for(const s of [-1,1])pole(dark,[x+s*.1,.76,.353],[x+s*.1,.76,.4],.01);
    }
    for(let i=0;i<2;i++){
      const h=1.51+i*.448;
      box(steel,0,h,-.135,2.82,.032,.38,.008,metal);
      box(0xffdb99,0,h-.021,.042,2.69,.014,.018,0,glow);
      for(let j=0;j<13;j++){
        const height=.158+.074*(1+Math.sin(9*j+7*i)),x=(j-6)*.203;
        const c=[0xd7d1c0,0x8a5432,0x50311f,0xa67e54][(j+3*i)%4];
        turned(c,x,h+.016,-.112,[[.065,0],[.077,.012],[.077,height-.025],[.066,height],[0,height]],solid,12);
        turned(steel,x,h+.016,-.112,[[.076,height],[.076,height+.021],[0,height+.021]],metal,12);
        box(0xf4edce,x,h+.085,-.035,.085,.049,.005);
      }
    }
    for(let i=0;i<6;i++)for(let j=0;j<4+i%3;j++){
      turned(0xebe4d8,-1.19+i*.17,.917+j*.041,.058,[[.035,0],[.053,.104],[.056,.107],[.056,.112],[.05,.113],[.049,.094]],solid,12);
    }
    box(dark,.695,.956,0,1.04,.072,.537,.028);
    box(steel,.695,1.212,-.139,1.024,.451,.26,.042,metal);
    box(dark,.695,1.419,0,1.065,.144,.539,.03);
    for(const x of [.393,.698,1.003]){
      turned(steel,x,1.27,.145,[[0,0],[.056,0],[.064,.077]],metal);
      pole(dark,[x,1.302,.163],[x+.08,1.302,.345],.015,.02);
      for(const k of [-1,0,1])box(0xffddb5,x+k*.047,1.41,.272,.017,.016,.01,0,glow);
    }
  });
  const till=model('Waterbody • register',({box,pole,label})=>{
    box(black,0,.025,0,.405,.05,.3,.019);
    pole(dark,[0,.035,-.06],[0,.246,0],.038);
    box(dark,0,.313,0,.444,.284,.046,.021);
    label(0,.313,.024,.403,.235,(g,h)=>{
      g.fillStyle='#142834';g.fillRect(0,0,512,h);
      g.fillStyle='#f7eace';g.font='bold 35px sans-serif';g.fillText('Waterbody Cafe',26,56);
      g.fillStyle='#6dc9ae';g.fillRect(25,76,455,4);
      g.font='27px sans-serif';g.fillText('Welcome',26,143);
      g.fillStyle='#d5e6ef';g.font='21px sans-serif';g.fillText('Cash   /   Card   /   UPI',26,h-30);
    });
    box(0x495056,.34,.06,.038,.167,.12,.216,.024);
    box(black,.34,.123,.038,.12,.012,.17);
    for(let i=0;i<3;i++)for(let j=0;j<4;j++)box(j===3?0x57b27a:steel,.311+i*.029,.132,j*.026+.017,.021,.009,.016);
  });

  const bin=model('LC • hooded litter bin',({turned,box,add})=>{
    const green=0x13715b;
    turned(green,0,0,0,[[0,.01],[.19,.01],[.204,.024],[.23,.71],[.244,.725],[.244,.762],[.218,.77],[.21,.69],[.195,.48],[0,.48]],solid,28);
    turned(dark,0,0,0,[[0,.56],[.209,.56],[.213,.74],[.223,.75]],solid,28);
    for(const s of [-1,1])box(green,s*.206,.81,0,.04,.18,.138,.018);
    add(new T.SphereGeometry(.239,24,8,0,Math.PI*2,0,Math.PI/2).scale(1,.67,1),green,0,.877,0);
    turned(green,0,0,0,[[.24,.857],[.244,.865],[.24,.887]],solid,28);

      for(const x of [-.026,0,.026])box(chrome,x,.52,.225,.011,.073,.004);
      box(chrome,0,.576,.226,.094,.009,.003);
  });
  const cafeBin=model('Cà Phê • brushed bin',({turned})=>{
    turned(steel,0,0,0,[[.144,0],[.168,.01],[.177,.027],[.187,.566],[.189,.586],[.18,.597]],metal,26);
    turned(0x234d38,0,0,0,[[.183,.566],[.198,.579],[.197,.604],[.188,.621],[.158,.649],[.114,.657],[.109,.647],[.107,.562]],solid,28);
    turned(black,0,0,0,[[0,.463],[.16,.463],[.155,.598]],solid,24);
  });
  const buckets=model('LC • fire sand stand',({box,pole,turned,add})=>{
    for(const s of [-1,1]){
      pole(red,[s*.49,.02,0],[s*.49,1.32,0],.018,.018,solid);
      box(red,s*.49,.027,0,.063,.044,.5);
    }
    for(const y of [.55,1.19]){
      box(red,0,y,0,1.02,.045,.034);
      for(const x of [-.235,.235]){
        turned(red,x,y-.51,0,[[0,0],[.095,.03],[.147,.27],[.154,.274],[.154,.296],[.138,.296],[.128,.21],[0,.21]],solid,20);
        turned(0xc19968,x,y-.292,0,[[0,.025],[.13,.012]],solid,18);
        add(new T.TorusGeometry(.15,.007,5,18,Math.PI).scale(1,1.39,1),dark,x,y-.206,0,metal);
        for(const s of [-1,1])box(0xffe8d2,x,y-.332,.133*s,.096,.033,.009);
      }
    }
  });
  const door=model('LC • glazed entry leaf',({box,pole})=>{
    for(const s of [-1,1]){
      box(steel,s*.425,1.45,0,.047,2.9,.071,.005,metal);
      for(const h of [.22,1.42,2.63])pole(chrome,[s*.448,h,0],[s*.448,h+.108,0],.013);
    }
    for(const [h,width] of [[.076,.152],[2.871,.058]])box(steel,0,h,0,.84,width,.07,.006,metal);
    for(const s of [-1,1]){
      pole(dark,[.332,.71,.114*s],[.332,1.64,.114*s],.019,.019,solid,12);
      for(const h of [.785,1.563]){
        pole(steel,[.332,h,0],[.332,h,.116*s],.014);
        pole(chrome,[.332,h,.022*s],[.332,h,.039*s],.029);
      }
    }
  });
  const mount=model('LC • handrail anchor',({turned})=>{
    turned(steel,0,0,0,[[.059,0],[.059,.012],[.056,.017],[.027,.022],[.025,.073],[.018,.078],[.018,.982],[.027,.99]],metal,10);
  });
  const station=model('CSED • workstation',({add,box,pole,label})=>{
    box(dark,0,.013,0,.231,.023,.179,.011);
    pole(steel,[0,.024,-.025],[0,.29,-.025],.021);
    box(black,0,.303,0,.553,.347,.041,.016);
    label(0,.311,.021,.522,.297,(g,h)=>{
      const gradient=g.createLinearGradient(0,0,512,h);
      gradient.addColorStop(0,'#193351');gradient.addColorStop(1,'#448d9b');
      g.fillStyle=gradient;g.fillRect(0,0,512,h);
      g.fillStyle='#142338';g.fillRect(0,h-17,512,17);
      g.fillStyle='#deeffa';g.font='21px sans-serif';g.fillText('C S E D',211,h*.54);
      for(let i=0;i<5;i++)g.fillRect(12,12+i*39,16,16);
    });
    box(0x67cfa4,.247,.144,.022,.009,.004,.003,0,glow);
    box(dark,-.037,.012,.276,.411,.019,.148,.008);
    for(let j=0;j<5;j++)box(0x434549,-.038,.023,.222+j*.026,.385,.007,.021);
    add(new T.SphereGeometry(.04,10,6).scale(.8,.59,1.29),dark,.223,.017,.274);
    pole(steel,[.223,.038,.26],[.223,.038,.278],.004);
  });
  const lectureSeat=model('Lecture theatre • folding seat',({box,pole})=>{
    const orange=0xcb5d2a;
    box(orange,0,.457,0,.514,.068,.421,.032);
    box(orange,-.224,.673,0,.063,.445,.513,.03);
    for(const s of [-1,1]){
      pole(steel,[-.124,.01,s*.181],[-.12,.43,s*.181],.018);
      pole(dark,[-.12,.38,s*.181],[-.245,.768,s*.181],.014);
      pole(steel,[-.19,.026,s*.18],[.131,.026,s*.18],.022);
    }
  });
  const writingDesk=model('Lecture theatre • writing desk',({box,pole})=>{
    box(0xb97943,0,.779,0,.415,.049,1.657,.02);
    box(0xd49a65,-.207,.778,0,.009,.024,1.624,.004);
    box(0x99402a,.146,.607,0,.032,.26,1.579,.013);
    for(const side of [-1,1]){
      const z=side*.73;
      pole(steel,[.023,.02,z],[.082,.753,z],.024);
      pole(dark,[-.158,.038,z],[.149,.038,z],.023);
      pole(dark,[-.157,.735,z],[.149,.735,z],.02);
    }
  });
  function lab(F,z,length,width,n,so){
    // Recess metal trestles beneath the eased work surface.
    const {put,bx}=context;
    const [x,y]=F.at(0,0);
    put('white',new RoundedBoxGeometry(length,.049,width,1,.017).rotateY(F.A).translate(x,z+.725,-y));
    bx(F,'metal',0,0,z+.635,length-.1,.113,.073);
    for(const u of [0,-length/2+.086,length/2-.086]){
      bx(F,'metal',u,0,z+.658,.05,width-.1,.046);
      for(const s of [-1,1]){
        bx(F,'metal',u,s*(width/2-.08),z+.026,.048,.048,.638);
        bx(F,'dark',u,s*(width/2-.08),z,.055,.055,.029);
      }
    }
    so(F,0,0,length,width,z,z+.8);
    for(let i=0;i<n;i++)for(const s of [-1,1]){
      const u=(i+.5-n/2)*length/n;
      station(F.sub(u,s*.22,s>0?Math.PI:0),z+.75);
      taskSeats.chair(F,u,s*1.02,z,-s*Math.PI/2);
    }
  }
  function makeCafeChair(h){
    return model('Cà Phê • tubular chair',({add,pole,box})=>{
      box(0x285342,0,h,0,.438,.06,.436,.03);
      for(const s of [-1,1]){
        for(const k of [-1,1])pole(black,[k*.2,.004,s*.199],[k*.16,h,s*.171],.012,.014,solid);
        pole(black,[-.158,h,s*.17],[-.168,h+.29,s*.168],.012,.012,solid);
      }
      const arc=Array.from({length:15},(_,i)=>V(-.239*Math.sin(i*Math.PI/14),h+.29,.239*Math.cos(i*Math.PI/14)));
      add(new T.TubeGeometry(new T.CatmullRomCurve3(arc),20,.021,8,false),dark,0,0,0);
      if(h>.6)pole(black,[.186,.262,-.19],[.186,.262,.19],.013);
    });
  }
  const lowChair=makeCafeChair(.45),highChair=makeCafeChair(.68);
  const table=model('Cà Phê • pedestal table',({box,turned})=>{
    box(0xb17846,0,.739,0,.7,.048,.7,.021);
    turned(dark,0,0,0,[[0,0],[.264,0],[.265,.021],[.251,.033],[.08,.052],[.045,.078],[.04,.648],[.08,.692],[.18,.716]],solid,24);
  });
  return {finish,update,cafeBin,door,mount,lab,bin,buckets,lectureSeat,writingDesk,table,lowChair,highChair,
    counter(F){
      fridge(F.sub(8.9,3.73),.05);
      fridge(F.sub(10.23,3.73),.05);
      bakery(F.sub(5.72,.56),1.04);
      rack(F.sub(7.065,.32),1.04);
      till(F.sub(10.49,.246,.12),1.04);
      pantry(F.sub(5.94,3.86),.05);
    }
  };
}

