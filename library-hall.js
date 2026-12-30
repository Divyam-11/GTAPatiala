// Local materials for the four library floors. Keep the other campus interiors independent.
export function hallMaterials({THREE:T,LC,realise,canvas,tex},M) {
  const frame=new T.Vector4(...LC.lib.at(0,0),Math.cos(LC.lib.A),Math.sin(LC.lib.A));
  const mat=opts=>new T.MeshStandardMaterial(opts);
  const books=new T.TextureLoader().load('tex/lc-books.png');
  books.wrapS=T.RepeatWrapping;
  books.colorSpace=T.SRGBColorSpace;
  books.anisotropy=4;
  M.stackBooks=[mat({map:books,roughness:.67,side:T.DoubleSide}),0];
  M.stackEdge=[mat({color:0x332f2b,roughness:.44,metalness:.22}),1];
  M.libFrame=[mat({color:0x425966,roughness:.33,metalness:.48}),1];
  M.libStair=[mat({color:0xcac6bc}),1];
  M.libNose=[mat({color:0x8c8981,roughness:.48}),1];
  M.libGlass=[mat({color:0x2f637a,transparent:true,depthWrite:false,side:T.DoubleSide,
    opacity:.54,roughness:.12,metalness:.18,emissive:0x35779b}),0];
  M.libGlass[0].opacity=.71;
  M.libGlass[0].color.setHex(0x174e6c);
  M.libGlass[0].envMapIntensity=.29;
  M.libInner=[mat({color:0xb3afa5,side:T.DoubleSide}),1];
  M.libOak=[mat({color:0xc98a50,roughness:.49}),1];
  M.libTimber=[mat({color:0x815338,roughness:.62}),1];
  M.studyOak[0].map=null;
  M.studyOak[0].color.setHex(0xd79755);
  M.studyOak[0].onBeforeCompile=s=>{
    s.vertexShader='varying vec2 oakUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\noakUV=uv;');
    s.fragmentShader='varying vec2 oakUV;\n'+s.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\nfloat grain=oakUV.x+.003*sin(oakUV.y*16.+oakUV.x*12.);diffuseColor.rgb*=1.+.055*sin(grain*396.)+.029*sin(grain*1180.)+.041*sin(grain*88.+.8*sin(oakUV.y*7.));');
  };
  M.libFloor=[mat({map:M.tile[0].map,color:0xe2e0db}),2.4];
  M.libGround=[mat({map:M.stonef[0].map,color:0xbebbb9}),3.6];
  M.libConcrete=[mat({color:0xb7b7b1,map:M.concrete[0].map,side:T.DoubleSide}),5];
  // A low-frequency light field shared by all gallery levels. Red holds contact
  // occlusion, green is the warm pool under a strip, blue is skylight exposure.
  const [sheet,g]=canvas(1024,1024);
  g.fillStyle='black';g.fillRect(0,0,1024,1024);
  g.globalCompositeOperation='lighter';
  function pool(x,y,w,h,color){
    g.save();g.translate(x*12,y*12);g.scale(w*12,h*12);
    const fall=g.createRadialGradient(0,0,0,0,0,1);
    fall.addColorStop(0,color);fall.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=fall;g.fillRect(-1,-1,2,2);g.restore();
  }
  for(const shift of [0,512]){
    g.save();g.translate(0,shift);
    for(let i=0;i<16;i++)for(let j=0;j<7;j++)pool(2.6+4.8*i,4.4+5*j,3.4,4.7,'#007600');
    for(let i=0;i<7;i++)pool(41+4*i,21-1.1*i,10,11,'#00004b');
    for(const x of [18.6,28.5,38.5,48.4,58.6,68.5]){
      pool(x,8,1.6,1.7,'#d00000');
      pool(x,8,.77,.88,'#ff0000');
    }
    if(shift){
      for(let x=19.6;x<56;x+=2)for(let i=0;i<11;i++)pool(x,1.2+i*.48,.86,.86,'#a00000');
    }else{
      for(let i=0;i<16;i++)pool(57.4+i*.51,23.6,1,1.2,'#8c0000');
      for(let i=0;i<24;i++)pool(43+i,22.5-i*.276,3,3.5,'#260000');
    }
    g.restore();
  }
  const field=tex(sheet,false);
  field.flipY=false;
  field.wrapT=field.wrapS=T.ClampToEdgeWrapping;
  for(const [key,scan,settings] of [
    ['libConcrete','conc',{k:.65,bump:.39}],['libInner','conc',{k:.48,bump:.31}],
    ['libGround','floor',{k:.62,bump:.35,gloss:.68}],['libFloor','floor',{k:.29,bump:.17,gloss:.61}],
    ['libOak','oak',{k:.72,bump:.31,gloss:.83}],['libTimber','oak',{k:.72,bump:.41}],
    ['libStair','floor',{k:.36,bump:.21,gloss:.85}]
  ]){
    const m=M[key][0];
    realise(m,scan,settings);
    const base=m.onBeforeCompile;
    const floor=key==='libGround'||key==='libFloor';
    m.customProgramCacheKey=()=>'lc-hall-'+key;
    m.onBeforeCompile=(s,r)=>{
      base(s,r);
      s.uniforms.hallField={value:field};
      s.uniforms.hallFrame={value:frame};
      s.fragmentShader='uniform sampler2D hallField; uniform vec4 hallFrame;\n'+s.fragmentShader.replace(
        '#include <lights_fragment_end>',`#include <lights_fragment_end>
        {
          vec2 delta=vec2(wP.x,-wP.z)-hallFrame.xy;
          vec2 loc=vec2(dot(delta,hallFrame.zw),dot(delta,vec2(-hallFrame.w,hallFrame.z)));
          vec3 lightMap=texture2D(hallField,loc*(12./1024.)+vec2(0.,step(8.4,wP.y)*.5)).rgb;
          float beam=abs(fract((loc.x-1.)/1.6+.5)-.5)*1.6;
          float low=1.-smoothstep(6.5,9.,wP.y);
          float under=1.-smoothstep(-.99,-.08,wN.y);
          float ao=1.-under*(.38+.30*(1.-smoothstep(.1,.43,beam)));
          vec3 daylight=mix(vec3(.42,.36,.31),vec3(.77,.94,1.15),lightMap.b);
          vec3 warm=vec3(.72,.46,.24)*lightMap.g;
          float strip=abs(fract((loc.x-3.4)/4.8+.5)-.5)*4.8;
          float wash=(1.-smoothstep(.04,.88,strip))*under*lightMap.g;
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.41,.24,.12)*wash;
          reflectedLight.indirectDiffuse*=(daylight+warm)*ao*(1.-.24*low);
          reflectedLight.indirectSpecular*=ao*.53;
          ${floor?`
            float contact=1.-.73*lightMap.r;
            reflectedLight.indirectDiffuse*=contact;
            reflectedLight.indirectSpecular*=contact;
            vec3 ray=normalize(wP-cameraPosition);
            vec2 r=vec2(ray.x,-ray.z);
            float slope=dot(r,hallFrame.zw);
            float reach=mix(3.8,7.5,low)/max(.2,-ray.y);
            float stripe=abs(fract((loc.x+reach*slope-3.4)/4.8+.5)-.5)*4.8;
            float glow=1.-smoothstep(.03,.23+.054*reach,stripe);
            reflectedLight.indirectSpecular+=vec3(.074,.057,.038)*glow*lightMap.g*contact;
          `:''}
          ${key==='libTimber'?`
            float join=abs(fract(sUv.x/.14+.5)-.5)*.14;
            reflectedLight.indirectDiffuse*=.56+.44*smoothstep(.001,.005+fwidth(sUv.x),join);
          `:''}
        }`);
    };
  }
}
