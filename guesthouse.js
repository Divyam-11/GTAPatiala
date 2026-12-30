/* New Guest House, south-west of Nescafe and the print shop, with the paver car park behind the shops (December 2026). Shown finished.
   Metres, x east, y north, z up. Own frame T: u runs west along the north front from its east corner, v goes into the building (south), so the front faces -v.
   Sources
     The user's clips of 28 December 2026: clip 45 (9 s, 19-24.6 s) north front with balconies, framed roof terrace, two-storey red wing at the west end, paver car park, tall lamp;
       clip 46 (46-47.4 s) red east wall with grey strips, two dark window slots, floor lines, top slits, and the first balcony bays with their railings.
     Position: OpenStreetMap "building: construction" (east wall, north-east corner). Both clips give the same corner and the same wall plane within about 1 m.
     Height: ground floor, seven balcony floors and a framed terrace, counted in both clips; 3.5 m a floor is an estimate, all heights follow from it.
     Depth 24 m and the places of the strips and slots on the red wall: worked out from the perspective of clip 46, about 1 m.
   No picture found, so assumed: south side (same as the north), west wall (same as the east), depth of the wing, main entrance with canopy and sign, lobby, lift and stair doors, planting.
   Left out: scaffolding, green nets, blue and grey sheets, earth and steel heaps (building work). */
(()=>{
const{mk,RC}=window.HOSTELS_PLAN,L=30.7,D=24,T=mk([393,-253.4],Math.atan2(-.1395,-.9902));
const LOT=[[347.4,-190.6],[373.4,-187.1],[374.2,-203],[377.8,-226.4],[389.5,-229.4],[393.2,-229.2],[396,-248],[395.6,-249.7],[393.4,-250.2],T.at(-.2,-3.2),T.at(L+11.6,-3.2),[350.4,-250],[347.6,-222]],
 RING=[T.at(-2.6,-3.2),T.at(L+11.6,-3.2),T.at(L+11.6,D+2.4),T.at(-2.6,D+2.4)];
window.GUESTHOUSE_PLAN={T,L,D,LOT,RING,OUT:RC(0,L,0,D),WING:RC(L,L+11,2,19),keep:[],pave:[LOT,RING],clear:[RING,T.P(RC(-3,L+13,-4,D+3))],trees:[],shrubs:[],
 /* cars of the clip: two rows behind the shops */CARS:[...[0,1,2,3].map(i=>[[361.2+i*2.9,-199.4+i*.4],.14]),...[0,1,2,3,4].map(i=>[[351.6+i*2.9,-213.6+i*.4],.14+(i%2)*Math.PI])],
 patch(C){const R=window.ROADS_PLAN,i=C.areas.findIndex(a=>a.k==='ground');if(i>=0)C.areas.splice(i,1);
  R.cars=[...R.cars.filter(c=>!(c[0][0]>390&&c[0][0]<400&&c[0][1]<-247&&c[0][1]>-262)),...this.CARS];
  const a=T.at(15.4,-24),z=T.at(15.4,0);C.buildings.push(this.b={n:'New Guest House',s:'shared',l:9,e:1,o:T.P(this.OUT),h:[],spot:{x:a[0],y:a[1],z:0,yaw:Math.atan2(-(z[0]-a[0]),z[1]-a[1])}},{n:'',s:'shared',l:2,o:T.P(this.WING),h:[]});return this}};
})();

window.GUESTHOUSE=ctx=>{const P=window.GUESTHOUSE_PLAN,{T,L,D}=P,{THREE,LC,world,canvas,tex,C}=ctx,U=LC.hk,{B,MT,label,words,frame,RC,h2,FN,zone,pl,mkT}=U,PI=Math.PI,H2=PI/2;
const root=new THREE.Group();root.name='New Guest House';world.add(root);
const F=frame(0,0,0),b=new B(),V=(E,u,v,z)=>[...E.at(u,v),z],S=o=>new THREE.MeshStandardMaterial({roughness:.85,...o});
const add=(k,m,s,scan,o)=>{m.name=k;MT[k]=[m,s];if(scan)LC.scan[k]=[scan,o||{}]};
add('gst_conc',S({color:0xa39f9f}),3,'conc',{k:.4});add('gst_wall',S({color:0xb0adad}),3,'plas',{k:.3,wall:1});add('gst_brk',S({color:0xc4705f}),2.4,'brick',{k:.38,bump:.5,wall:1});add('gst_line',S({color:0x7d4336}),3,'plas',{k:.4});
add('gst_wh',S({color:0xe4e2dc}),3,'plas',{k:.2,bump:.2,wall:1});add('gst_fr',S({color:0x2b2d30,roughness:.5}),1);add('gst_pav',S({color:0xa8a198}),2,'pave',{k:.8});add('gst_room',S({color:0xe9e4da}),3);add('gst_oak',S({color:0x8d6742}),2,'oak',{k:.6});add('gst_rug',S({color:0x7b3a34}),1);
/* balcony windows: eight pictures of four panes with a dark frame; every third room is lit at night */
{const N=256,[c,g]=canvas(N*4,N*2),[e,k]=canvas(N*4,N*2);k.fillStyle='#000';k.fillRect(0,0,N*4,N*2);
 for(let i=0;i<8;i++){const x=i%4*N,y=(i>>2)*N,G=g.createLinearGradient(0,y,0,y+N);G.addColorStop(0,'#c6caca');G.addColorStop(.55,'#a3a9aa');G.addColorStop(1,'#6c7374');g.fillStyle=G;g.fillRect(x,y,N,N);
  const lit=i%3===1;if(lit){k.fillStyle='#ffd9a0';k.fillRect(x,y,N,N)}
  /* pale curtains, drawn to different widths */const w=[70,0,120,36,95,20,150,55][i],cur=(a,l)=>{for(let q=0;q<l;q+=9){const s=h2(q,i)*26|0;g.fillStyle=`rgba(${226-s},${222-s},${214-s},.85)`;g.fillRect(x+a+q,y,8,N);if(lit){k.fillStyle=`rgba(${200-s*3},${150-s*2},90,.8)`;k.fillRect(x+a+q,y,8,N)}}};cur(0,w);cur(N-w*.6,w*.6);
  for(const o of[g,k]){o.fillStyle=o===g?'#24272a':'#000';for(let q=0;q<=4;q++)o.fillRect(x+Math.min(N-9,Math.max(0,q*N/4-4)),y,9,N);o.fillRect(x,y,N,8);o.fillRect(x,y+N-10,N,10)}}
 add('gst_win',S({map:tex(c),emissive:0xffffff,emissiveMap:tex(e),emissiveIntensity:0,roughness:.22,envMapIntensity:.75}),0)}
const win=(E,k,u0,u1,z0,z1,v)=>{k=((k%8)+8)%8;const i=k%4,j=k>>2,e=.002;b.w(E,'gst_win',u0,u1,z0,z1,v,[i/4+e,1-(j+1)/2+e,(i+1)/4-e,1-j/2-e])};

/* ---------- levels ---------- */
const G=.45,Z=[G,...Array.from({length:8},(_,i)=>4.05+3.5*i)],ROOF=Z[8],TOP=30.2,FIN=31.95,EW=.35,N=7,W=(L-2*EW)/N,BD=1.5,x=k=>EW+k*W,IN=.03/* slab ends stop inside the end walls */,LB=[2,5]/* lobby bays */;
/* ---------- balcony front, used north and south ---------- */
const front=(E,north)=>{
 for(let k=0;k<=N;k++){const c=x(k),a=Math.max(IN,c-.2),z=Math.min(L-IN,c+.2);b.b(E,'gst_conc',a,z,-.08,.36,0,ROOF);if(k&&k<N)b.b(E,'gst_wall',c-.1,c+.1,.36,BD,Z[1],ROOF);b.sb(E,a,z,-.08,.36,0,Z[1]);
  /* fins and cross beams of the terrace */b.b(E,'gst_conc',Math.max(IN,c-.14),Math.min(L-IN,c+.14),-.08,.8,ROOF,FIN);if(k&&k<N)b.b(E,'gst_conc',c-.1,c+.1,.8,4,FIN-.62,FIN-.4)}
 for(let f=1;f<=8;f++){b.b(E,'gst_conc',IN,L-IN,-.04,BD,Z[f]-.36,Z[f]);b.b(E,'gst_conc',0,L,-.1,-.004,Z[f]-.4,Z[f]+.03)}
 for(let f=1;f<8;f++)for(let k=0;k<N;k++){const u0=x(k)+.1,u1=x(k+1)-.1,z=Z[f],s=Math.floor(h2(k*7.3+(north?0:50),f*3.1)*97),first=f===1,v=first?.42:BD,wu=u0+(k%2?.32:.5),we=u1-(k%2?.5:.32),za=first?z+.5:z+.06,zb=z+2.72;
  /* rear wall of the balcony round its window */b.w(E,'gst_fr',x(k),x(k+1),z,z+3.14,v+.09);b.w(E,'gst_wall',x(k),wu,z,z+3.14,v);b.w(E,'gst_wall',we,x(k+1),z,z+3.14,v);b.w(E,'gst_wall',wu,we,zb,z+3.14,v);win(E,s,wu,we,za,zb,v+.05);
  if(first){b.b(E,'gst_wh',wu,we,v-.1,v+.05,z,za);b.b(E,'gst_wh',wu-.06,we+.06,v-.16,v+.04,za-.06,za)}else{b.b(E,'gst_fr',wu,we,v,v+.05,z,za);b.rail(E,u0+.1,u1-.1,z,.1,1.05)}
  if(!first&&h2(k,f*9)<.35){b.b(E,'hsheet',k%2?u1-.4:u0+.02,k%2?u1-.02:u0+.4,BD-.75,BD-.05,z+.05,z+.62)}}
 b.sb(E,EW,L-EW,-.04,BD,Z[1]-.4,ROOF);
 /* grey inner faces of the end walls */b.w(E.sub(EW+.006,0,H2),'gst_wall',0,BD,G,ROOF);b.w(E.sub(L-EW-.006,BD,-H2),'gst_wall',0,BD,G,ROOF);
 /* terrace: low kerb with railing, windows set back, slatted roof */b.b(E,'gst_wh',EW,L-EW,0,.16,ROOF,ROOF+.42);b.b(E,'gst_conc',IN,L-IN,-.06,.26,FIN-.62,FIN-.2);for(let k=0;k<N;k++){b.rail(E,x(k)+.14,x(k+1)-.14,ROOF+.42,.08,.68);win(E,k*3+1,x(k)+.4,x(k+1)-.4,ROOF+.1,ROOF+2.6,3.98)}
 for(let v=.62;v<4;v+=.42)b.b(E,'gst_conc',EW,L-EW,v,v+.09,FIN-.4,FIN-.2)};
const S1=F.sub(L,D,PI);front(F,true);front(S1,false);

/* ---------- red end walls ---------- */
const STR=[[4.15,5],[19.3,20.2]],SLOT=[[8.6,9.85],[15.3,16.5]],TS=[12.35,12.95];
const end=(E,at,z0=0)=>{/* at: depth v -> place along this wall */const R=(p,q)=>{const a=at(p),c=at(q);return a<c?[a,c]:[c,a]},cut=[...STR,...SLOT].sort((a,c)=>a[0]-c[0]);let v=.3;
 const red=(p,q)=>{const[a,c]=R(p,q);const hs=p<TS[0]&&q>TS[1];if(hs){const[t0,t1]=R(...TS);b.b(E,'gst_brk',a,t0,0,EW,z0,TOP);b.b(E,'gst_brk',t1,c,0,EW,z0,TOP);b.b(E,'gst_brk',t0,t1,0,EW,z0,Z[6]+.7);for(const f of[6,7]){b.w(E,'gst_fr',t0,t1,Z[f]+.7,Z[f]+2.5,.22);b.b(E,'gst_brk',t0,t1,0,EW,Z[f]+2.5,f<7?Z[7]+.7:TOP)}}else b.b(E,'gst_brk',a,c,0,EW,z0,TOP);
  for(let f=1;f<=8;f++)if(Z[f]>z0+.3)b.b(E,'gst_line',a,c,-.025,.02,Z[f]-.2,Z[f]-.02)};
 for(const s of[...cut,[D-.3,D]]){red(v,s[0]);v=s[1]}
 for(const s of STR){const[a,c]=R(...s);b.b(E,'gst_conc',a,c,.02,EW,z0,TOP)}
 for(const s of SLOT){const[a,c]=R(...s);b.w(E,'gst_fr',a,c,z0,TOP,.26);for(let f=0;f<8;f++){if(Z[f]<z0-.1)continue;win(E,f+(s[0]>9?3:0),a+.1,c-.1,Z[f]+.62,Z[f]+2.75,.22);b.b(E,'gst_conc',a+.02,c-.02,.1,.28,Z[f]-.3,Z[f]+.3);for(const q of[a+.04,c-.1])b.b(E,'gst_fr',q,q+.06,.06,.24,Z[f]+.3,f<7?Z[f+1]-.3:ROOF);b.b(E,'gst_fr',a+.05,c-.05,.08,.24,Z[f]+1.65,Z[f]+1.71)}b.b(E,'gst_brk',a,c,0,EW,ROOF+.2,TOP)}
 b.b(E,'gst_conc',.0,D,-.05,EW+.05,TOP,TOP+.12);for(const p of[[0,.3],[D-.3,D]]){const[a,c]=R(...p);b.b(E,'gst_conc',a,c,0,EW,z0,TOP)}b.sb(E,0,D,0,EW,z0,TOP);
 /* rain pipes beside the second slot */for(const q of[17.9,18.2]){const[a]=R(q,q+.1);b.cyl(E,'hfr',a,-.07,.055,.055,z0+.1,ROOF,7,false)}};
end(F.sub(0,D,-H2),v=>D-v);end(F.sub(L,0,H2),v=>v,0);

/* ---------- core, roof, plinth ---------- */
const lu0=x(LB[0]),lu1=x(LB[1]),LV=10,CE=Z[1]-.45;
b.sb(F,EW,lu0,BD,D-BD,0,Z[1]);b.sb(F,lu1,L-EW,BD,D-BD,0,Z[1]);b.sb(F,lu0,lu1,LV,D-BD,0,Z[1]);b.sb(F,EW,L-EW,BD,D-BD,Z[1]-.4,ROOF);b.b(F,'gst_conc',lu0,lu1,BD,LV,CE+.04,Z[1]-.02);
b.f(F,'hroof',RC(0,L,0,D),ROOF+.004);b.so(F,RC(0,L,0,D),ROOF-.4,ROOF,{top:1});
/* terrace rooms */{const a=1.2,c=L-1.2,p=4,q=D-4,z=FIN-.35;b.b(F,'gst_wh',a,c,p,q,ROOF,z);b.b(F,'gst_conc',a-.1,c+.1,p-.1,q+.1,z,z+.22);b.f(F,'hroof',RC(a,c,p,q),z+.225);b.so(F,RC(a,c,p,q),ROOF,z+.22,{});
 b.b(F,'gst_wh',12.6,18.4,9,14.6,z+.2,z+2.6);b.b(F,'gst_conc',12.4,18.6,8.8,14.8,z+2.6,z+2.78);b.so(F,RC(12.6,18.4,9,14.6),z,z+2.78,{});for(const u of[4,6,24.4])b.tank(F,u,12.4,z+.22);b.solar(F,20,29,6,10.6,z+.2);b.solar(F,2.2,11,15.6,19.4,z+.2)}
/* plinth, steps, ramp */b.bs(F,'hslab',IN,L-IN,-.1,BD,0,G);b.bs(S1,'hslab',IN,L-IN,-.1,BD,0,G);
const cu=(lu0+lu1)/2,e0=cu-3.3,e1=cu+3.3;b.bs(F,'hslab',e0,e1,-2.6,-.1,0,G);b.bs(F,'hslab',e0,e1,-2.95,-2.6,0,.3);b.bs(F,'hslab',e0,e1,-3.3,-2.95,0,.15);
{const a=e1,c=e1+5.6,y=u=>G*Math.max(0,Math.min(1,(c-u)/(c-a)));b.q('hslab',V(F,a,-1.6,G),V(F,c,-1.6,.02),V(F,c,-.1,.02),V(F,a,-.1,G));b.q('hslab',V(F,a,-1.6,0),V(F,c,-1.6,0),V(F,c,-1.6,.02),V(F,a,-1.6,G));b.so(F,RC(a,c,-1.6,-.1),0,G,{yf:y});for(let i=0;i<=4;i++){const u=a+i*(c-a)/4;b.cyl(F,'hsteel',u,-1.55,.025,.025,y(u),y(u)+.95,6)}const r=o=>[V(F,a,-1.58,G+o),V(F,c,-1.58,o),V(F,c,-1.52,o),V(F,a,-1.52,G+o)];b.q('hsteel',...r(.95));b.q('hsteel',...r(.5))}

/* ---------- ground floor: glazed bays behind the columns ---------- */
const ground=(E,skip)=>{for(let k=0;k<N;k++){if(skip&&k>=LB[0]&&k<LB[1])continue;const u0=x(k),u1=x(k+1),v=BD;b.w(E,'gst_fr',u0,u1,G,Z[1]-.36,v+.09);b.w(E,'gst_wall',u0,u1,G+2.85,Z[1]-.36,v);b.w(E,'gst_wall',u0,u0+.4,G,G+2.85,v);b.w(E,'gst_wall',u1-.4,u1,G,G+2.85,v);b.b(E,'gst_wh',u0+.4,u1-.4,v-.08,v+.02,G,G+.45);win(E,k*5+2,u0+.4,u1-.4,G+.45,G+2.85,v+.04);b.b(E,'gst_fr',u0+.4,u1-.4,v-.02,v+.05,G+1.62,G+1.68);b.b(E,'hlamp',(u0+u1)/2-.18,(u0+u1)/2+.18,.7,.95,Z[1]-.4,Z[1]-.365)}};
ground(F,true);ground(S1,false);
/* lobby glass with a double door, leaves folded inwards */
{const v=BD,zt=G+2.75,post=u=>b.b(F,'gst_fr',u-.04,u+.04,v,v+.1,G,CE),d0=cu-1.05,d1=cu+1.05;const pane=(p,q)=>{b.b(F,'hgl',p+.04,q-.04,v+.045,v+.055,G+.1,CE);b.b(F,'gst_fr',p,q,v,v+.1,G,G+.1);b.b(F,'gst_fr',p,q,v,v+.1,zt-.05,zt+.03);b.sb(F,p,q,v,v+.1,G,CE)};
 const st=[];for(let k=LB[0];k<LB[1];k++){const a=x(k),c=x(k+1);if(a<cu&&c>cu){st.push([a,d0],[d1,c])}else st.push([a,(a+c)/2],[(a+c)/2,c])}for(const[p,q]of st){post(p);post(q);pane(p,q)}b.b(F,'gst_fr',d0,d1,v,v+.1,zt-.05,zt+.03);b.b(F,'hgl',d0,d1,v+.045,v+.055,zt+.03,CE);b.sb(F,d0,d1,v,v+.1,zt-.05,CE);
 for(const s of[0,1]){const e=F.sub(s?d1-.04:d0+.04,v+.1,H2);b.b(e,'hgl',.04,.96,-.006,.006,G+.1,zt-.1);for(const[p,q]of[[0,.05],[.95,1]])b.b(e,'gst_fr',p,q,-.02,.02,G+.02,zt-.05);b.b(e,'gst_fr',0,1,-.02,.02,G+.02,G+.1);b.b(e,'hsteel',.86,.89,-.06,.06,G+.8,G+1.4);b.sb(e,0,1,-.03,.03,G,zt)}}
/* canopy */b.b(F,'gst_conc',e0-.2,e1+.2,-3.6,-.08,3.42,3.66);b.b(F,'gst_brk',e0-.24,e1+.24,-3.66,-3.56,3.36,3.98);b.b(F,'gst_fr',e0-.24,e1+.24,-3.68,-3.54,3.98,4.03);for(const u of[e0+.3,e1-.3]){b.cyl(F,'gst_conc',u,-2.3,.17,.17,G,3.42,14,false);b.sb(F,u-.17,u+.17,-2.47,-2.13,G,3.42);b.cyl(F,'hlamp',u<cu?u+1:u-1,-1.8,.12,.12,3.39,3.42,10)}b.sb(F,e0-.2,e1+.2,-3.66,-.08,3.36,3.98);

/* ---------- lobby (assumed) ---------- */
{const a=lu0+.1,c=lu1-.1,v0=BD+.1,v1=LV,m='gst_room',w=(E,l)=>b.w(E,m,0,l,G,CE);b.f(F,'htile',RC(a,c,BD,v1),G+.004);b.b(F,'htile',a-.1,c+.1,BD,v1,0,G);b.sb(F,a-.1,c+.1,BD,v1,0,G);b.f(F,'hwh',RC(a,c,BD,v1),CE,false);w(F.sub(a,BD,H2),v1-BD);w(F.sub(c,v1,-H2),v1-BD);b.w(F,m,a,c,G,CE,v1-.02);
 for(const E of[F.sub(a-.1,v1,-H2),F.sub(c+.1,BD,H2)])b.sb(E,0,v1-BD,0,.12,G,CE);
 /* desk with a timber wall behind it */const du=a+4.2;b.b(F,'gst_oak',du-2.2,du+2.2,v1-.1,v1-.03,G,CE);b.bs(F,'gst_oak',du-1.8,du+1.8,7.2,7.62,G,G+1.05);b.b(F,'hstonek',du-1.9,du+1.9,7.12,7.7,G+1.05,G+1.1);for(const s of[-.8,.7]){b.prop('H33',F,du+s,7.42,G+1.1,Math.PI,{in:1});FN.chair(b,F,du+s,8.3,G,PI,'hblk')}for(let i=0;i<4;i++)b.cyl(F,'hbrown'in MT?'hbrown':'hblk',du-1.2+i*.8,v1-.14,.17,.17,G+2.3,G+2.32,12);
 /* two lifts and the stair door */for(const u of[a+8.6,a+10.4]){b.b(F,'hsteel',u-.62,u+.62,v1-.08,v1-.02,G,G+2.3);b.b(F,'hchw',u-.5,u+.5,v1-.1,v1-.07,G,G+2.18);b.b(F,'hblk',u-.006,u+.006,v1-.105,v1-.09,G,G+2.18);b.b(F,'hlamp',u-.14,u+.14,v1-.1,v1-.07,G+2.38,G+2.48)}b.b(F,'hblk',a+9.44,a+9.56,v1-.05,v1-.02,G+1,G+1.3);
 b.pic(F.sub(c,v1,-H2),'brown',0,1.6,2.6,G,G+2.15,-.02);
 /* two seating groups on rugs */for(const[u,v]of[[a+2.6,4.1],[a+10,4.4]]){b.f(F,'gst_rug',RC(u-1.9,u+1.9,v-1.5,v+1.5),G+.012);FN.sofa(b,F,u,v+1.15,G,0,2.1);FN.sofa(b,F,u-1.5,v-.2,G,H2,1.3);FN.sofa(b,F,u+1.5,v-.2,G,-H2,1.3);b.sb(F,u-.4,u+.4,v-.32,v+.02,G,G+.36);b.prop('H28',F,u,v-.15,G,0,{in:1,sx:1.15,sy:1,sz:1.1})}
 for(const[u,v]of[[a+.6,2.3],[c-.6,2.3],[a+6.9,9.3]]){b.prop('H43',F,u,v,G,u,{in:1});b.sb(F,u-.25,u+.25,v-.25,v+.25,G,G+1)}
 for(let i=0;i<4;i++)for(const v of[3.4,6,8.4])b.cyl(F,'hlamp',a+1.6+i*3.2,v,.09,.09,CE-.02,CE,10);b.cyl(F,'hblk',cu,4.6,.01,.01,CE-.7,CE,5);b.cyl(F,'hlamp',cu,4.6,.42,.42,CE-.86,CE-.7,18)}

/* ---------- red two-storey wing at the west end ---------- */
{const E=F.sub(L,2,0),l=11,d=17,R=7.6,t=9.05,z=[G,4.05];b.sb(E,0,l,0,d,0,R);b.so(E,RC(0,l,0,d),R-.3,R,{top:1});b.f(E,'hroof',RC(0,l,.3,d-.3),R+.004);
 for(const[Q,n]of[[E,0],[E.sub(l,d,PI),1]]){const m=(p,q)=>n?[l-q,l-p]:[p,q];
  for(const s of[[0,4.3],[5.4,9.2]]){const[p,q]=m(...s);b.b(Q,'gst_brk',p,q,-.12,.25,0,t);b.b(Q,'gst_line',p,q,-.145,-.1,z[1]-.2,z[1]-.02);b.b(Q,'gst_conc',p-.03,q+.03,-.15,.28,t,t+.1)}
  {const[p,q]=m(4.3,5.4);b.w(Q,'gst_wall',p,q,0,R+.9,.45);for(const s of[p,q])b.w(Q.sub(s,s===p?.45:.25,s===p?-H2:H2),'gst_wall',0,.2,0,R+.9);for(const y of z){win(Q,5,p+.15,q-.15,y+.75,y+2.6,.42);b.b(Q,'gst_conc',p,q,.1,.5,y+2.85,y+3.05)}}
  {const[p,q]=m(9.2,11);b.w(Q,'gst_wall',p,q,0,R,1.1);for(const y of z)win(Q,n+3,p+.2,q-.35,y+.1,y+2.6,1.06);for(const y of[z[1]-.3,R-.3])b.b(Q,'gst_conc',p,q,-.1,1.2,y,y+.3);const s=n?p:q-.35;b.b(Q,'gst_conc',s,s+.35,-.12,.3,0,R+.6);b.rail(Q,p,q-.02,z[1],.02,1)}
  b.sb(Q,0,l,-.12,.3,0,t)}
 /* west side: three bays of windows between red piers */const Q=E.sub(l,0,H2);b.b(Q,'gst_brk',1.1,d-1.1,0,.25,R,t-.5);for(let k=0;k<4;k++){const u=1.1+k*(d-3.4)/3;b.b(Q,'gst_brk',u,u+1.2,-.05,.25,0,t-.5);if(k<3)for(const y of z){const p=u+1.2,q=1.1+(k+1)*(d-3.4)/3;b.w(Q,'gst_wall',p,q,y-.45,y+.7,.12);b.w(Q,'gst_wall',p,q,y+2.7,y+3.55,.12);win(Q,k*2+(y>1?1:0),p,q,y+.7,y+2.7,.2);b.b(Q,'gst_conc',p-.05,q+.05,-.1,.2,y+.62,y+.7)}}b.sb(Q,0,d,-.05,.3,0,t-.5)}

/* ---------- planting along the front ---------- */
for(const[p,q]of[[.6,e0-.6],[e1+6.2,L-.5]])if(q-p>1.5){const n=Math.max(1,Math.round((q-p)/4.2));for(let i=0;i<n;i++){const a=p+i*(q-p)/n+.12,c=p+(i+1)*(q-p)/n-.12;FN.bed0(b,F,RC(a,c,-1.75,-.45),0,.42)}}
b.done().put(root,T,{n:'New Guest House',b:P.b});

/* ---------- paving, kerbs, tall lamp ---------- */
const g=new B(),O=frame(0,0,0);g.f(O,'gst_pav',P.LOT,.045);g.so(O,P.LOT,0,.045,{});g.f(O,'gst_pav',P.RING,.043);g.so(O,P.RING,0,.043,{});
{const K=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),E=frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])),n=Math.max(1,Math.round(l/.9));for(let i=0;i<n;i++)g.kb(E,i%2?'kbk':'kwh',i*l/n,(i+1)*l/n,-.07,.07,0,.17)},A=P.LOT;K(A[11],A[12]);K(A[12],A[0]);K(A[1],A[2]);K(A[2],A[3]);
 /* square of soil round each tree that stands in the car park */const inp=(x,y,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[j];if((a[1]>y)!==(c[1]>y)&&x<(c[0]-a[0])*(y-a[1])/(c[1]-a[1])+a[0])r=!r}return r};LC.guestTrees=[];for(const t of ctx.trees||[])if(inp(t[0],t[1],A)){LC.guestTrees.push(t);const E=frame(t[0],t[1],.14);g.b(E,'hsoil',-.95,.95,-.95,.95,.02,.07);for(const[a,c,e,f]of[[-1.05,1.05,-1.05,-.95],[-1.05,1.05,.95,1.05],[-1.05,-.95,-.95,.95],[.95,1.05,-.95,.95]])g.kb(...(c-a>f-e?[E,'kcc',a,c,e,f]:[E.sub(c,e,Math.PI/2),'kcc',0,f-e,0,c-a]),0,.14,{step:1})}
 const E=frame(371.6,-203.4,.14);g.bs(E,'gst_conc',-.45,.45,-.45,.45,0,.3);g.cyl(E,'hsteel',0,0,.17,.09,.3,11.4,8,false);g.sb(E,-.17,.17,-.17,.17,.3,8);for(const s of[-1,1]){g.b(E,'hsteel',s>0?0:-1.3,s>0?1.3:0,-.035,.035,11.3,11.37);g.b(E,'hlamp',s*1.2-.26,s*1.2+.26,-.12,.12,11.24,11.31)}LC.guestLamp=[371.6,-203.4]}
g.done().put(root,mkT([0,0],0),{n:'Car park behind Nescafe'});
/* name over the entrance */const X=frame(T.O[0],T.O[1],T.A);label(root,X,cu,-3.67,3.67,5.2,.5,words(null,'#f4f1ea',['GUEST HOUSE',.3,.52,800],['ਗੈਸਟ ਹਾਊਸ',.78,.36,600]),{clear:1,glow:.3});
/* rooms lit after dark */{const N=[['gst_room',.42],['htile',0]].filter(e=>e[1]);for(const[k]of N){MT[k][0].emissive.set(0xfff0d8);MT[k][0].emissiveIntensity=0}const d=LC.day;LC.day=(a,n)=>{d(a,n);for(const[k,v]of N)MT[k][0].emissiveIntensity=v*n;MT.gst_win[0].emissiveIntensity=n*.8}}
for(const k of['gst_room','gst_win'])LC.sn(MT[k][0]);LC.shade(root);world.traverse(o=>{if(o.isGroup&&o.name==='Nescafe and print shop')LC.shade(o)});
{const n=zone(T,lu0,lu1,BD,LV,0,CE,'New Guest House','Lobby is an estimate');LC.lights.push({['hs'+(n-1)]:1,h:3,p:[0,1,2,3,4,5].map(i=>T.at(lu0+(i%3+.5)*(lu1-lu0)/3,i<3?4:7.6))})}LC.grLamps?.push([371.6,-203.4,0],[...T.at(cu,-3.2),0]);
pl('New Guest House: front',T,[15.4,-24],[15.4,0]);pl('New Guest House: lobby',T,[cu,2.9],[cu-1.5,9],G,{in:1});pl('New Guest House: red side from the SBI road',T,[-21,-37.5],[-.5,-3]);pl('New Guest House: from the car park behind Nescafe',T,[19,-60],[17,0]);
};
