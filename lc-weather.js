// Physical dimensions are in metres. Use the same surface orientation as the scan shader.
const grain = `
uniform sampler2D lcCement;
float lcHash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float lcGrain(vec2 p){return texture2D(lcCement,p).g-.694;}
`;

const slab = `
  // Stagger adjacent courses, then shift individual end joints without opening gaps.
  vec2 run=lcBasis*sUv;
  vec2 footprint=max(fwidth(run),vec2(.00001));
  float bed=lcGrain(run*.119);
  float grit=lcGrain(run*.811);
  float chip=lcGrain(run*3.27);
  vec2 pos=run+vec2(grit,chip)*.009;
  float row=floor(pos.y/.317);
  float lengthM=.91+.38*lcHash(vec2(row,42.));
  float along=pos.x/lengthM+lcHash(vec2(row,13.));
  float endID=floor(along+.5);
  float endOffset=.37*(lcHash(vec2(endID,row))-.5);
  vec2 distanceM=vec2((along-endID-endOffset)*lengthM,mod(pos.y+.1585,.317)-.1585);
  vec2 slabID=vec2(endID-step(along,endID+endOffset),row);
  float slabTone=lcHash(slabID);
  float finish=lcHash(slabID+39.7);
  vec2 sizeUV=run*vec2(.38,.61);
  vec3 speckle=textureGrad(lcCement,sizeUV+vec2(slabTone,finish),dFdx(sizeUV),dFdy(sizeUV)).rgb;
  vec2 gap=abs(distanceM);
  float width=.00145+max(0.,-chip-.055)*.025;
  vec2 cut=(1.-smoothstep(vec2(width*.47),vec2(width)+.63*footprint,gap))*min(vec2(1.),.004/footprint);
  float grout=max(cut.x,cut.y);
  vec2 rim=sign(distanceM)*(1.-smoothstep(vec2(width),vec2(.0065)+footprint*.45,gap))
          *min(vec2(1.),.009/footprint);
  float scuff=smoothstep(.014,.114,bed+.27*grit);
  float damp=smoothstep(.042,.113,-bed-.38*grit-.12*chip);
  vec3 aggregate=speckle-vec3(.748,.694,.63);
  diffuseColor.rgb*=clamp(1.+aggregate*.92+bed*.75+grit*.48+chip*.27,.53,1.38);
  diffuseColor.rgb*=vec3(1.,1.,1.)+vec3(.21,.24,.29)*(slabTone-.5)+vec3(.06,.01,-.045)*(finish-.5);
  diffuseColor.rgb*=1.-.65*grout-.21*damp+.058*scuff+.064*(rim.x+rim.y);
  roughnessFactor=clamp(.48+.18*finish+grit*.65+.14*grout-.21*damp-.09*scuff,.26,.87);
  lcPerturb=transpose(lcBasis)*(rim*.34+vec2(grit,chip)*.18);
`;

const concrete = `
  vec2 stC=sUv;
  vec2 fp=max(fwidth(stC),vec2(.00001));
  float broad=lcGrain(stC*.134);
  float pores=lcGrain(stC*.407);
  float dust=lcGrain(stC*1.31);
  float vertical=1.-smoothstep(.3,.77,abs(normalize(wN).y));
  float wash=lcGrain(stC*vec2(1.34,.053))+.46*lcGrain(stC*vec2(4.63,.12));
  vec2 sheet=vec2(2.44,1.22);
  vec2 form=stC+pores*.014;
  vec2 seam=mod(form+.5*sheet,sheet)-.5*sheet;
  vec2 line=(1.-smoothstep(vec2(.0014),vec2(.005)+.55*fp,abs(seam)))*min(vec2(1.),.009/fp);
  float board=lcHash(floor(form/sheet))-.5;
  vec2 tie=mod(stC,vec2(1.22,.61))-vec2(.61,.305);
  float radius=length(tie);
  float aa=max(fp.x,fp.y);
  float tieHole=(1.-smoothstep(.009,.014+aa*.45,radius))*min(1.,.024/aa);
  float drip=(1.-smoothstep(.004,.019+fp.x,abs(tie.x+.012*pores)))*smoothstep(-.24,0.,tie.y)*step(tie.y,0.);
  float floorLine=1.-smoothstep(.025,.39+broad,abs(wP.y));
  float weather=vertical*(.72*wash+.084*board-.19*drip-.68*tieHole-.23*max(line.x,line.y));
  float baseDust=vertical*floorLine*(.24-.62*wash);
  diffuseColor.rgb*=clamp(1.+pores*1.59+dust*.47+broad*.92+weather-baseDust,.21,1.4);
  diffuseColor.rgb*=1.-.17*vertical*(1.-smoothstep(.006,.065+abs(pores)*.29,abs(wP.y)));
  roughnessFactor=clamp(.77+pores*.93+wash*.49,.47,.98);
  lcPerturb=vec2(pores,dust)*.29+vertical*(line*sign(seam)*.21+tieHole*tie*25.);
`;

const sandstone = `
  float fleck=lcGrain(sUv*.85);
  float lcMottle=lcGrain(sUv*.093);
  float runs=lcGrain(sUv*vec2(.76,.043))+.39*lcGrain(sUv*vec2(3.53,.105));
  float rain=smoothstep(.012,.137,-runs-.26*lcMottle);
  float low=1.-smoothstep(0.,.24+abs(runs)*1.75,abs(wP.y));
  float trace=1.-smoothstep(.0,.32,mod(-wP.y,1.21));
  diffuseColor.rgb*=clamp(1.+fleck*.86+lcMottle*.95-.19*rain*(.55+.45*trace)-.26*low,.49,1.26);
  diffuseColor.rgb+=vec3(.038,.023,.017)*smoothstep(.062,.139,lcMottle+.34*fleck);
  roughnessFactor=clamp(roughnessFactor+.64*fleck-.11*rain,.39,.96);
  lcPerturb=vec2(fleck,runs)*.135;
`;

export function finishSurfaces(T,LC,courtFloor,realise){
  const cement=new T.TextureLoader().load('tex/lc-cement.png');
  // Sample as unconverted channel data so the neutral value is the photographed midtone.
  cement.wrapS=cement.wrapT=T.MirroredRepeatWrapping;
  cement.anisotropy=2;
  const applied=new Set();
  function coat(material,kind,detail,angle=0){
    if(!material || applied.has(material))return;
    applied.add(material);
    if(!material.userData.scan)realise(material,'conc',{k:.21,bump:.22});
    const base=material.onBeforeCompile;
    const program=material.customProgramCacheKey();
    const c=Math.cos(angle),s=Math.sin(angle);
    material.customProgramCacheKey=()=>program+'-lc-weather-'+kind;
    material.onBeforeCompile=(shader,renderer)=>{
      base(shader,renderer);
      shader.uniforms.lcCement={value:cement};
      shader.uniforms.lcBasis={value:new Float32Array([c,-s,s,c])};
      shader.fragmentShader=grain+'uniform mat2 lcBasis;\n'+shader.fragmentShader
        .replace('#include <normal_fragment_begin>',`
          vec2 lcPerturb=vec2(0.);
          {${detail}}
          #include <normal_fragment_begin>`)
        .replace('#include <lights_physical_fragment>',`
          normal=normalize(normal+mat3(viewMatrix)*(sT*lcPerturb.x+sBt*lcPerturb.y));
          #include <lights_physical_fragment>`);
    };
  }
  const M=LC.kit.M;
  const library=LC.libraryShell;
  const lib=library?.materials;
  function pave(mat,color,angle){
    if(!mat)return;
    mat.map=null;
    // The new paving supplies its own colour, relief and roughness.
    mat.defines={...mat.defines,LC_SLAB:1};
    mat.color.setHex(color);
    coat(mat,'slabs',slab,angle);
  }
  pave(courtFloor.material,0xa59e93,.1288);
  pave(LC.paving.material,0xc48166,.1288);
  pave(M.cfloor[0],0xaaa59b,LC.cs.A);
  pave(M.stonef[0],0x97918a,.1288);
  pave(M.libGround?.[0],0x99958d,LC.lib.A);
  pave(M.libFloor?.[0],0xc4bfb7,LC.lib.A);
  pave(lib?.lbslab,0x898580,LC.lib.A+Math.PI/2);
  pave(library?.apron,0x898580,LC.lib.A+Math.PI/2);
  for(const mat of [LC.columns.material,LC.soffit.material,M.concrete[0],M.libConcrete?.[0],lib?.lbconc,lib?.lbboard]){
    coat(mat,'cast',concrete);
  }
  for(const mat of [...LC.cladding.map(mesh=>mesh.material),lib?.lbwall,lib?.lbred,M.red[0]]){
    coat(mat,'sandstone',sandstone);
  }
  for(const key of ['mstone','mpanel','mflap','mflapu']){
    coat(M[key]?.[0],'counter',`
      float grainFine=lcGrain(sUv*1.3);
      float smudge=lcGrain(sUv*.63);
      diffuseColor.rgb*=1.+.69*grainFine+.53*smudge;
      roughnessFactor=clamp(roughness+.86*smudge+.28*grainFine,.22,.86);
      lcPerturb=vec2(grainFine,smudge)*.11;
    `);
  }
}

