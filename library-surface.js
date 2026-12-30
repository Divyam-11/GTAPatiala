// Filter joints in physical units. All shade distances are in the library frame.
// The canopy and Opposite wall are evaluated analytically, without a reflection pass.
const common = `
uniform vec4 libFrame;
vec2 libraryXY(vec3 p){
  vec2 d=vec2(p.x,-p.z)-libFrame.xy;
  return vec2(dot(d,libFrame.zw),dot(d,vec2(-libFrame.w,libFrame.z)));
}
float port(float y,float pen){
  float d=min(abs(y-16.9)-1.80,abs(y-25.45)-3.85);
  return 1.-smoothstep(-pen,pen,d);
}
float outsideLight(vec2 p){
  float endLight=1.-smoothstep(-.6,7.,min(p.y,33.-p.y));
  float east=port(p.y,.38+abs(77.6-p.x)*.41)*smoothstep(69.,79.,p.x);
  return max(endLight,east);
}
`;

const panel = `
  vec2 lp=libraryXY(wP);
  vec2 orient=vec2(dot(wN.xz,vec2(libFrame.z,-libFrame.w)),dot(wN.xz,vec2(-libFrame.w,-libFrame.z)));
  vec2 st=abs(wN.y)>.7?lp:vec2(abs(orient.x)>.98?lp.y:(abs(orient.y)>.98?lp.x:sUv.x),wP.y);
  vec2 dims=vec2(.82,.72), grid=st/dims;
  vec2 pix=max(fwidth(st),vec2(.00001));
  vec2 gap=(.5-abs(fract(grid)-.5))*dims;
  vec2 joint=(1.-smoothstep(vec2(.001),.0035+pix*.6,gap))*min(vec2(1.),.008/pix);
  vec2 h=fract(floor(grid)*vec2(.1031,.0973));
  h+=dot(h,h.yx+33.33);
  vec2 ran=fract(vec2(h.x*h.y,(h.x+h.y)*h.y));
  vec2 sampleUV=st/2.15+ran;
  vec3 tint=textureGrad(libStone,sampleUV,dFdx(st)/2.15,dFdy(st)/2.15).rgb;
  float rain=texture2D(libStone,st*vec2(.42,.019)).r;
  float dirt=1.-smoothstep(.04,.65,abs(wP.y));
  diffuseColor.rgb*=tint*vec3(.97,.91,.99)*(1.+(ran.x-.5)*.19+(rain-.45)*.6);
  diffuseColor.rgb*=1.-.71*max(joint.x,joint.y);
  diffuseColor.rgb*=1.-dirt*(.26+.25*ran.y);
  vec2 lip=sign(.5-fract(grid))*(1.-smoothstep(vec2(.002),vec2(.009),gap))*(1.-smoothstep(.003,.021,pix));
  diffuseColor.rgb*=1.+.12*lip.x+.19*lip.y;
`;

const floorLight = `
  vec2 plan=libraryXY(wP);
  float doorDistance=min(abs(plan.y-16.55)-.95,0.);
  float westDist=length(vec2(max(plan.x-69.6,0.),doorDistance));
  float eastDist=length(vec2(max(76.97-plan.x,0.),min(0.,min(abs(plan.y-16.9)-1.8,abs(plan.y-25.45)-3.85))));
  float contact=min(westDist,eastDist);
  float edge=smoothstep(.0,.9,contact);
  float light=outsideLight(plan);
  reflectedLight.indirectDiffuse*=mix(vec3(.37,.34,.32),vec3(.98),light)*(.59+.41*edge);
  reflectedLight.indirectSpecular*=.25+.53*light;
  // A blurred reflection of the vertical framing across the brushed stone.
  vec3 eyeRay=normalize(wP-cameraPosition);
  vec2 slope=libraryXY(wP+eyeRay)-plan;
  float travel=max(0.,plan.x-69.46)/max(-slope.x,.02);
  float y=plan.y+travel*slope.y, z=-travel*eyeRay.y;
  float spread=.035+.036*travel;
  float width=y<13.7?1.7433:(y<19.4?1.9:1.72);
  float line=abs(fract((y-13.7)/width+.5)-.5)*width;
  float frame=(1.-smoothstep(.0,spread,line))*.045/spread;
  float vis=smoothstep(.0,.35,-slope.x)*smoothstep(3.,3.6,y)*(1.-smoothstep(24.,25.,y))*(1.-smoothstep(3.,6.6,z));
  reflectedLight.indirectSpecular+=vec3(.13,.12,.105)*vis*(.14+frame);
`;

export function libraryFinish(T,LC,realise,blade){
  const {root,materials,apron}=LC.libraryShell;
  const frame=new T.Vector4(...LC.lib.at(0,0),Math.cos(LC.lib.A),Math.sin(LC.lib.A));
  const stone=new T.TextureLoader().load('tex/lc-agra.png');
  stone.wrapS=stone.wrapT=T.RepeatWrapping;
  stone.colorSpace=T.SRGBColorSpace;
  stone.anisotropy=4;
  const apply=(m,kind,scan,settings,detail,shade)=>{
    realise(m,scan,settings);
    const base=m.onBeforeCompile;
    m.customProgramCacheKey=()=>'library-v1-'+kind;
    m.onBeforeCompile=(s,r)=>{
      base(s,r);
      s.uniforms.libFrame={value:frame};
      s.uniforms.libStone={value:stone};
      s.fragmentShader=common+'uniform sampler2D libStone;\n'+s.fragmentShader
        .replace('#include <normal_fragment_begin>',detail+'\n#include <normal_fragment_begin>')
        .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n{'+shade+'}');
    };
  };
  const wall=new T.MeshStandardMaterial({roughness:.85});
  for(const mesh of LC.cladding)mesh.material=wall;
  for(const m of [wall,materials.lbwall,materials.lbred]){
    apply(m,'sandstone','sand',{size:2.15,k:.35,bump:.46,gloss:1.04},panel,`
      vec2 p=libraryXY(wP);
      float recess=step(-1.,p.y)*step(p.y,34.)*smoothstep(69.,69.5,p.x)*(1.-smoothstep(76.9,77.9,p.x))*(1.-smoothstep(7.3,8.,wP.y));
      float shade=mix(.39,.86,outsideLight(p))*(1.-.41*smoothstep(5.6,7.45,wP.y));
      float base=1.-.24*(1.-smoothstep(0.,.37,abs(wP.y-8.5)))*smoothstep(20.,24.,p.y);
      reflectedLight.indirectDiffuse*=base*mix(1.14,shade,recess);
    `);
  }
  apply(materials.lbconc,'soffit','conc',{k:.74,bump:.52},'',`
    vec2 p=libraryXY(wP);
    float rib=abs(fract((p.y-1.9)/1.18+.5)-.5)*1.18;
    float recess=smoothstep(6.88,7.51,wP.y);
    float edge=1.-smoothstep(.09,.43,rib);
    float light=(.36+.38*outsideLight(p))*(1.-.38*edge*recess)*(1.-.32*recess);
    reflectedLight.indirectDiffuse*=vec3(1.,.91,.82)*light;
    reflectedLight.indirectSpecular*=.24;
  `);
  apply(materials.lbboard,'formwork','conc',{k:.6,bump:.45,wall:1},'','');
  apply(materials.lbslab,'walkway','floor',{k:.56,bump:.46,gloss:.67},'',floorLight);
  apply(apron,'apron','floor',{k:.56,bump:.46,gloss:.82},'','');
  root.traverse(o=>{if(o.isInstancedMesh&&o.material.name==='lbfin')o.geometry=blade});
  const glass=materials.lbclear;
  glass.color.setHex(0x557775);
  glass.opacity=.29;glass.roughness=.085;glass.metalness=.48;
  glass.envMapIntensity=.45;
  glass.customProgramCacheKey=()=>'library-lobby-glass';
  glass.onBeforeCompile=s=>{
    s.uniforms.libFrame={value:frame};
    s.vertexShader='varying vec3 lobbyPos;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nlobbyPos=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=common+'varying vec3 lobbyPos;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 eye=libraryXY(cameraPosition),p=libraryXY(lobbyPos);
      vec3 dir=normalize(vec3(p-eye,lobbyPos.y-cameraPosition.y));
      float travel=(77.1-p.x)/max(-dir.x,.01);
      vec2 hit=vec2(p.y,lobbyPos.y)+dir.yz*travel;
      float openSky=port(hit.x,.14)*(1.-smoothstep(4.52,4.78,hit.y));
      openSky=max(openSky,1.-smoothstep(-.4,.3,hit.x));
      vec3 garden=mix(vec3(.09,.15,.062),vec3(.46,.61,.7),smoothstep(.9,3.8,hit.y));
      vec3 reflected=mix(vec3(.155,.065,.038),garden,openSky);
      float weight=step(69.44,eye.x)*smoothstep(-.03,.14,-dir.x);
      outgoingLight=mix(outgoingLight,reflected,.74*weight);
      diffuseColor.a+=weight*(.23*pow(1.-abs(dir.x),3.)+.09*openSky);
      #include <opaque_fragment>`);
  };
}
