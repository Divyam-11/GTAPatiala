/* CSED ground floor hall and corridor, and the library's front under the plaza opposite the pool.
   Metres. F = LC.cs (interiors.js): u along the north side eastwards, v north. S along the south-west window wall from the west (inside +v), E along the south-east face from the corner (inside +v).
   Sources
     the user's clips 14 (pool), 15 (corridor) and 16 (hall) of 28 December 2026
     architects' ground-floor plan (archdaily.com/954893, reflected ceiling plan 00): wall 11 m long beside the hall, pier by the main doors, thick wall between corner and doors, blades of the window wall every 1.15 m, planted strip in front of it
   Estimated: heights (from the clips, about 5 percent), depth of piers and blades, what grows in the strip, place of the painted wall along the corridor and everything written on boards (own neutral text and drawing).
   The window bays themselves (LC.csWin, LC.csRow, LC.csPier) and the big stair are in interiors.js. */
window.CSEDHALL=ctx=>{const{THREE,LC,C,world,tex,canvas}=ctx,K=LC.kit,{frame,bx,bs,so,q3,P3,poly,sign,put,M}=K,F=LC.cs,PI=Math.PI,Q=C.parts[0],CT=21.2;
const root=new THREE.Group();root.name='CSED hall';world.add(root);const to=sign.to;sign.to=root;let seed=4711;const hs=()=>(seed=seed*16807%2147483647)/2147483647,St=o=>new THREE.MeshStandardMaterial({roughness:.8,side:2,...o}),pic=(w,h,f)=>{const[c,g]=canvas(w,h);f(g,w,h);return tex(c)};
Object.assign(LC.scan,{cxwood:['oak',{k:.45}],cxfin:['plas',{k:.35,bump:.3}],cxdoor:['oak',{k:.6}],cxsoil:['soil',{}]});
/* own painting for the corridor: flowers under a blue sky; not a copy of the real one */
const mural=pic(1024,768,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h*.55);l.addColorStop(0,'#5aa7dc');l.addColorStop(1,'#cfe8ef');g.fillStyle=l;g.fillRect(0,0,w,h);g.fillStyle='#7fb556';g.beginPath();g.moveTo(0,h*.42);g.bezierCurveTo(w*.3,h*.25,w*.6,h*.5,w,h*.34);g.lineTo(w,h);g.lineTo(0,h);g.fill();g.fillStyle='#4d8f3f';g.fillRect(0,h*.62,w,h*.38);for(let i=0;i<260;i++){const y=h*(.42+.56*Math.sqrt(hs())),r=6+26*(y/h-.4),x=hs()*w;g.fillStyle=['#e0356f','#f06a9a','#d92b3f','#f7a6c1','#f3d34a'][i%5];for(let k=0;k<5;k++){g.beginPath();g.arc(x+Math.cos(k*1.257)*r*.6,y+Math.sin(k*1.257)*r*.6,r*.5,0,7);g.fill()}g.fillStyle='#ffe9a0';g.beginPath();g.arc(x,y,r*.28,0,7);g.fill()}});
const notice=pic(512,384,(g,w,h)=>{g.fillStyle='#fbfaf7';g.fillRect(0,0,w,h);g.fillStyle='#c63a2c';g.beginPath();g.moveTo(0,h);g.lineTo(0,h*.55);g.lineTo(w*.2,h);g.fill();g.beginPath();g.moveTo(w,h);g.lineTo(w,h*.7);g.lineTo(w*.7,h);g.fill();g.fillStyle='#e39a3c';g.fillRect(0,0,12,h*.5);g.fillStyle='#3a3f55';for(let i=0;i<6;i++){g.fillRect(90,54+i*42,16,16);g.fillRect(124,56+i*42,150+(i*71%130),11)}});
for(const[k,m,s]of[['cxcon',St({color:0xb9b5aa,roughness:.88,map:LC.plainMap}),3],['cxwhite',St({color:0xeeede9}),1],['cxwood',St({color:0x4a2a1c,roughness:.55}),2],['cxred',St({color:0x5f2527,roughness:.5}),1],['cxfin',St({color:0x95504d}),2.6],['cxdoor',St({color:0x6e4427,roughness:.45}),2],['cxfrost',St({color:0xd3dedb,roughness:.35}),1],['cxgrey',St({color:0x8b8a86}),1],['cxmat',St({color:0x4c4a49,roughness:1}),1],['cxyel',St({color:0xc98f35,roughness:.5}),1],['cxdark',St({color:0x2b2d30,roughness:.6}),1],['cxpane',St({color:0x3b4b52,roughness:.12,metalness:.35}),1],['cxpanel',St({color:0x55676e,roughness:.12,metalness:.35}),1],['cxmural',St({map:mural}),0],['cxnote',St({map:notice}),0],['cxsoil',St({color:0x5b4634,roughness:1}),2],['cxseat',St({color:0xf2f0eb,roughness:.4}),1]])if(!M[k]){m.name=k;M[k]=[m,s]}
const P=Q.map(p=>F.inv(...p)),edge=(a,b)=>[F.sub(...a,Math.atan2(b[1]-a[1],b[0]-a[0])),Math.hypot(b[0]-a[0],b[1]-a[1])],[S,sl]=edge(P[1],P[2]),[E,el]=edge(P[2],P[3]);
const pane=(G,m,u0,u1,v,z0,z1)=>{const V=(u,z)=>P3(G.at(u,v),z);q3(m,V(u0,z0),V(u1,z0),V(u1,z1),V(u0,z1))};
/* ---------- hall: piers, beams and red window frames on the inside ---------- */
const frames=(G,u,w,z0,z1,bar,m='cxred')=>{const n=Math.max(1,Math.round(2*w/1.08));for(let i=0;i<=n;i++)bx(G,m,u-w+2*w*i/n,.43,z0,.075,.15,z1-z0);for(const z of[z0,bar,z1-.08])bx(G,m,u,.43,z,2*w+.07,.17,z===bar?.15:.08)};
for(const[u,w]of LC.csPier)bs(S,'cxcon',u,.95,0,2*w,.95,CT-.03);
for(const[u,w]of LC.csRow){frames(S,u,w,.24,3.44,2.45);frames(S,u,w,4.33,7.62,6.55);for(const[a,b]of[[8.9,12.3],[13.1,16.5],[17.35,20.75]])frames(S,u,w,a,b,b-.95);for(const[z,h]of[[3.45,.88],[7.62,1.25],[12.3,.8],[16.5,.85],[20.75,.42]])bx(S,'cxcon',u,.82,z,2*w+.04,.6,h)}
for(const[z,h]of[[3.45,.88],[7.62,1.25]])bx(S,'cxcon',sl-44.5,.82,z,4.5,.6,h);
/* the long wall beside the hall, the pier by the doors, the ribbed timber wall between corner and doors */
bs(F,'cxcon',56.3,-16.15,0,.62,10.9,CT-.03);bx(F,'cxgrey',56.3,-16.15,.02,.66,10.94,.12);
bs(E,'cxcon',9.7,1.5,0,.62,2,CT-.03);so(E,4.9,.72,8.9,.44,0,7.6);bx(E,'cxwood',4.9,.62,0,8.9,.2,7.62);for(let t=.65;t<9.3;t+=.43)bx(E,'cxwood',t,.8,0,.075,.2,7.62);bx(E,'cxcon',4.95,1.12,3.45,8.8,.46,.8);bx(E,'cxcon',4.95,.8,7.62,8.8,.6,1.25);
{const[u,w,a,b]=LC.csWin[2][0];frames(E,u,w,a-.02,b+.02,6.55);bx(E,'cxcon',u,.82,7.62,2*w+.6,.6,1.25)}
/* ---------- outside: red blades in front of the window wall, planted strip ---------- */
{const c=sl-44.5,gap=2.35;for(let u=.55;u<sl-.3;u+=1.15){const door=Math.abs(u-c)<gap;bx(S.sub(u,-.52,(hs()-.5)*.12),'cxfin',0,0,door?4.4:.03,.15,.92,door?3.45:7.82)}
 for(const[a,b]of[[.4,c-gap],[c+gap,sl-.4]]){so(S,(a+b)/2,-.5,b-a,.95,0,3.2);bx(S,'cxfin',(a+b)/2,-.3,2.44,b-a,.5,.14);bx(S,'cxfin',(a+b)/2,-.3,.02,b-a,.5,.2)}
 for(const z of[3.6,7.7])bx(S,'cxfin',sl/2,-.3,z,sl-.8,.5,.16);
 const a=c+gap+2.4,b=sl-3.4;bs(S,'cxgrey',(a+b)/2,-1.32,0,b-a,.14,.36);bs(S,'cxgrey',(a+b)/2,-3.05,0,b-a,.14,.36);for(const u of[a,b])bs(S,'cxgrey',u,-2.18,0,.14,1.87,.36);bx(S,'cxsoil',(a+b)/2,-2.18,.02,b-a-.1,1.7,.26);so(S,(a+b)/2,-2.18,b-a-.1,1.7,0,.29);
 const low=[],high=[],tr=[];for(let u=a+.5;u<b-.4;u+=.62+hs()*.3){const r=.3+hs()*.24;low.push([...S.at(u,-1.7-hs()*.95),.3+r*.7,r]);if(hs()<.34){const q=S.at(u,-2+(hs()-.5)*.5),h=1.5+hs()*1.5;tr.push([q,h]);high.push([q[0],q[1],h,.42+hs()*.22],[q[0]+.25,q[1]+.1,h-.5,.34])}}
 LC.nv.crown(low,.17,150,'strip by the hall, low',[1.15,1.45,.6],.15,root);LC.nv.crown(high,.15,150,'strip by the hall, young trees',[1.0,1.35,.6],.2,root);for(const[q,h]of tr){const g=new THREE.CylinderGeometry(.025,.045,h-.2,6);g.translate(q[0],(h+.2)/2,-q[1]);put('cxdoor',g)}}
/* ---------- corridor beside the laboratories ---------- */
{const W=-8.4,cz=3.24,g0=33,g1=34.8;for(const[p,q]of[[1,g0],[g1,73.6]]){bx(F,'cxwhite',(p+q)/2,W+.1,0,q-p,.2,3.76);bx(F,'cxgrey',(p+q)/2,W-.012,.02,q-p,.025,.13)}
 const post=(u,h=cz)=>bx(F,'cxdoor',u,W-.05,.02,.1,.22,h-.02),leaf=u=>{post(u);post(u+1.02);bx(F,'cxdoor',u+.51,W-.01,.03,.94,.06,cz-.03);bx(F,'cxdoor',u+.51,W-.05,2.35,1,.2,.08);bx(F,'csteel',u+.88,W-.07,1,.03,.05,.3)};
 for(let u=2.6;u<72;u+=8.9)for(const[x,side]of[[u,1],[u+4.2,0]]){if(x+2>g0-.3&&x<g1+.3||x>67)continue;leaf(x);if(side){bx(F,'cxfrost',x+1.42,W-.02,.12,.72,.04,cz-.2);post(x+1.82);bx(F,'cxdoor',x+1.42,W-.05,.02,.8,.2,.1)}bx(F,'cxdoor',x+(side?.91:.51),W-.05,cz-.09,side?1.9:1.1,.22,.09);if(side||hs()<.4)bx(F,'cxmat',x+.51,W-.62,.024,.95,.6,.014)}
 for(const u of[6.1,15.2,23.9,42.2,51,59.8,68.6])if(!(u>g0-1&&u<g1+1)){bx(F,'csteel',u,W-.012,1.42,.98,.03,.74);const V=(x,z)=>P3(F.at(x,W-.03),z);q3('cxnote',V(u-.45,1.46),V(u+.45,1.46),V(u+.45,2.12),V(u-.45,2.12))}
 /* flat white ceiling with a row of short tubes and a dark air slot along the hall side */
 for(const[a,b,v]of[[1.2,14.35,-11.38],[14.35,23.25,-10.66],[23.25,63.4,-11.38],[63.4,73.55,-12.33]]){bx(F,'cxwhite',(a+b)/2,(W+v)/2,cz,b-a,W-v,.05);bx(F,'cxwhite',(a+b)/2,v+.02,cz,b-a,.05,.5);const s=v+(v<-12?1.3:.42);bx(F,'cxdark',(a+b)/2,s,cz-.012,b-a,.26,.02);for(const e of[-.15,.15])bx(F,'cxgrey',(a+b)/2,s+e,cz-.02,b-a,.025,.03)}
 for(let u=2.4;u<73;u+=3.1){bx(F,'light',u,-9.75,cz-.045,1.15,.1,.04);bx(F,'cxdark',u+1.5,-9.75,cz-.07,.05,.05,.07)}
 /* side of the stair block, end wall with a yellow door, painted wall, one loose chair */
 bx(F,'cxcon',70.1,-12.36,.02,9.24,.04,cz-.02);bx(F,'cxgrey',70.1,-12.34,.02,9.24,.03,.13);bx(F,'cxcon',65.38,-12.4,.02,.05,.14,cz);
 bx(F,'cxwhite',.72,-10,0,.1,3.2,cz);bx(F,'cxdark',.79,-10,.02,.06,1.24,2.42);bx(F,'cxyel',.82,-10,.04,.05,1.08,2.3);sign(F.sub(.8,-10,PI/2),'EXIT',0,-.05,2.72,.6,.2,0,'#b3261e');so(F,.7,-10,.14,3.2,0,cz);
 bs(F,'cxwhite',32.2,-10.68,0,4.9,.12,cz);{const V=(x,z)=>P3(F.at(x,-10.61),z);q3('cxmural',V(34.6,.14),V(29.8,.14),V(29.8,cz-.04),V(34.6,cz-.04));bx(F,'cxgrey',32.2,-10.61,.02,4.9,.02,.12)}
 const c=F.sub(63.4,-8.98,-PI/2+.15);bx(c,'cxseat',0,0,.44,.42,.42,.025);bx(c,'cxseat',-.21,0,.5,.03,.4,.4);for(const x of[-.18,.18])for(const y of[-.18,.18])bx(c,'csteel',x,y,.02,.022,.022,.43);so(c,0,0,.44,.44,0,.8)}
/* ---------- library front under the plaza: three rows of red frames, shifted against each other (clip 14) ---------- */
{const L=C.parts[2],a=L[2],b=L[3],G=frame(...a,Math.atan2(b[1]-a[1],b[0]-a[0])),l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[5.9,10.1],Z=[.12,2.95,4.75,7.5];
 for(let r=0;r<3;r++){const segs=r<2?[[.5,d[0]],[d[1],l-.5]]:[[.5,l-.5]];for(const[p,q]of segs){const n=Math.round((q-p)/1.15),w=(q-p)/n,o=r===1?.5:0;
   for(let i=0;i<n+(o?0:1);i++){const u=p+(i+o)*w,k=(hs()-.5)*.5;bx(G.sub(u,-.27,k),'cxfin',0,0,Z[r]+.06,.16,.5,Z[r+1]-Z[r]-.1)}
   if(r===2)for(let i=0;i<n;i++)pane(G,hs()<.6?'cxpane':'cxpanel',p+i*w,p+(i+1)*w,-.03,Z[r],Z[r+1]);
   for(const z of[Z[r],Z[r+1]])bx(G,'cxfin',(p+q)/2,-.26,z-.07,q-p+.16,.54,.15)}}
 for(const u of d)bx(G,'cxfin',u,-.26,.02,.16,.54,4.7);for(const[p,q]of[[.4,d[0]],[d[1],l-.4]])so(G,(p+q)/2,-.26,q-p,.52,0,7.5)}
const pl=(n,a,b,o={})=>{const p=F.at(...a),q=F.at(...b);LC.places.push({n,x:p[0],y:p[1],z:0,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1]),...o})};
pl('CSED: hall by the window wall',[58.4,-20.4],[48,-34],{in:1,pitch:.12});pl('CSED: long corridor from the stair block',[72.4,-10.3],[50,-10],{in:1});
K.flush(root);sign.to=to;LC.shade(root);for(const m of[M.cpl[0],M.cfloor[0],M.concrete[0],M.white[0],LC.waterRim,LC.waterPier,LC.waterPlinth,LC.columns.material,LC.soffit.material])if(m)LC.sn(m);
/* neutral light in the shade is warm; bare concrete is a cool grey in the clips */for(const m of[M.concrete[0],LC.waterPier,LC.columns.material,LC.soffit.material]){m.color.r*=.86;m.color.b*=1.12}};
