import * as T from 'three';

// All enhanced modes share the existing color pass. Lite allocates no detail or AO maps.
export function visuals(renderer,query,portable) {
 const profiles={original:0,lite:1,natural:2,rich:3};
 let preferred=Object.hasOwn(profiles,query.get('look'))?query.get('look'):'rich';
 let current,previous=preferred==='original'?('rich'):preferred;
 const profile={value:0},grain={value:null},contact={value:null},ready={value:0};
 const lut=new Uint8Array(16**3*4);
 // Display-referred grading after AgX. Preserve neutral plaster and open shadow detail.
 for(let i=0;i<4096;i++){
   const rgb=[i&15,(i>>4)&15,i>>8].map(x=>x/15);
   const l=rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
   rgb.forEach((x,j)=>{
     let a=x+.65*x*(1-x)*(2*x-1);
     a+=.009*(1-x)**3+(x-l)*.032;
     a+=([.019,.004,-.022][j]*l+[-.025,.003,.041][j]*(1-l))*4*l*(1-l);
     lut[4*i+j]=Math.round(255*T.MathUtils.clamp(a,0,1));
   });lut[4*i+3]=255;
 }
 const grade=new T.Data3DTexture(lut,16,16,16);
 grade.minFilter=grade.magFilter=T.LinearFilter;grade.needsUpdate=true;
 const box=document.createElement('div');
 box.style.cssText='position:absolute;left:12px;top:82px;display:flex;align-items:center;gap:4px;padding:4px;background:#171817d9;border-radius:6px;color:white;font:12px system-ui';
 box.innerHTML='<select aria-label="Graphics preset" style="font:inherit;color:white;background:#303432;border:0;border-radius:3px;padding:5px"><option value="original">Original</option><option value="lite">Lite</option><option value="natural">Natural</option><option value="rich">Rich</option></select><button style="color:#29231e;background:#fff;font:inherit;min-height:28px;padding:3px 7px" title="Compare with original (V)">Before</button>';
 const select=box.firstChild,button=box.lastChild;
 document.querySelector('#hud').append(box);
 const place=document.querySelector('#place');
 const anchor=()=>{box.style.top=(place.offsetTop+place.offsetHeight+8)+'px';box.style.left=place.offsetLeft+'px'};
 new ResizeObserver(anchor).observe(place);anchor();
 let requested=false,loading,pass,out,useN8=false,failed=false;
 const set=key=>{
   if(!Object.hasOwn(profiles,key))return;
   if(key!=='original')previous=key;
   current=key;profile.value=profiles[key];select.value=key;
   button.textContent=key==='original'?'After':'Before';
   if(profile.value>=2&&!requested){
     requested=true;
     const loader=new T.TextureLoader();
     Promise.all(['grain','contact'].map(n=>loader.loadAsync(new URL(n+'.png',import.meta.url).href)))
      .then(([g,c])=>{g.wrapS=g.wrapT=T.RepeatWrapping;grain.value=g;contact.value=c;ready.value=1})
      .catch(()=>console.warn('Detail maps unavailable. Keeping the base materials.'));
   }
 };
 const toggle=()=>set(current==='original'?previous:'original');
 select.onchange=()=>{set(select.value);select.blur()};button.onclick=()=>{toggle();button.blur()};
 set(preferred);
 // Only explicitly requested diagnostic runs load N8AO. Reuse scene depth and avoid another geometry pass.
 async function n8(enabled,scene,camera){
   if(enabled&&!pass&&!failed){
    loading??=import('./n8.js').then(({N8AOPostPass})=>{
      const p=new N8AOPostPass(scene,camera,4,4);
      p.setQualityMode('Performance');p.configuration.halfRes=true;p.configuration.gammaCorrection=false;
      p.configuration.aoRadius=1.6;p.configuration.intensity=2;p.configuration.transparencyAware=false;
      p.setDisplayMode('AO');p.renderToScreen=false;pass=p;
      out=new T.WebGLRenderTarget(4,4,{depthBuffer:false});
    }).catch(e=>{failed=true;console.warn('AO fallback',e)});
    await loading;
   }
   useN8=enabled&&!!pass&&!failed;return useN8;
 }
 function renderAO(main){
   if(!useN8||profile.value<2)return null;
   try{
     if(out.width!==main.width||out.height!==main.height){
       out.setSize(main.width,main.height);pass.setSize(main.width,main.height);
     }
     pass.setDepthTexture(main.depthTexture);pass.render(renderer,main,out);return out.texture;
   }catch(e){failed=true;useN8=false;console.warn('AO fallback',e);return null}
 }
 const counts={ktx:0,jpg:0};
 const canCompress=current!=='original'&&current!=='lite'&&query.get('ktx')!=='0'&&
   ['WEBGL_compressed_texture_s3tc','WEBGL_compressed_texture_astc','WEBGL_compressed_texture_etc'].some(n=>renderer.extensions.has(n));
 const loader=canCompress?import('three/addons/loaders/KTX2Loader.js').then(({KTX2Loader})=>
  new KTX2Loader().setTranscoderPath(new URL('basis/',import.meta.url).href).setWorkerLimit(2).detectSupport(renderer)
 ).catch(()=>null):null;
 let left=11;
 async function albedo(key,apply){
  try{
   const k=await loader;
   if(k){
    const t=await k.loadAsync(new URL('ktx/'+key+'.ktx2',import.meta.url).href);
    t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=portable?4:8;
    apply(t);counts.ktx++;return;
   }
  }catch(e){console.warn('Using JPEG for '+key,e)}
  finally{if(--left===0&&loader)loader.then(k=>k?.dispose())}
  counts.jpg++;apply(null)
 }
 return {profile,grade:{value:grade},maps:{vxProfile:profile,vxGrain:grain,vxContact:contact,vxReady:ready},
 set,toggle,box,counts,renderAO,n8,albedo,get current(){return current}};
}

