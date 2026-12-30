/* Walk from the back of TSLAS to the Department (School) of Energy & Environment, with its side branch, the hall beside it and the garden rows.
   Metres, x east, y north, z up.
   Source: 2026 satellite view (Google Maps, 30.35665 N 76.37205 E), measured from the roof corners of TSLAS, the Energy building and the Instrument Laboratory:
     straight walk about 3.4 m wide with trees and hedges on both sides, branch to the west along the south side of a dark-roofed hall of about 15 x 15 m,
     bare plot and small hut further west, rows of small round bushes south of the Instrument Laboratory, sandy garden with trees west of the walk.
   Estimated, because no photo from the ground was found: paving, kerbs, hedge height, lamps, benches, and the walls and height of the hall and the hut. */
(()=>{
const MAIN=[[583,211.2],[582.6,216],[582.8,224],[582.7,230.7],[581.4,236],[580.3,241],[579.7,248],[578.4,252.6],[575.9,255.6]],SIDE=[[580.9,238.6],[572,237.4],[560,236],[552.4,235.6],[548.6,238],[547.4,241.5],[546.6,246.2]];
const len=L=>L.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-L[i][0],p[1]-L[i][1]),0);
/* point at distance d along a line, o metres to the left; the turn at each corner is rounded off */
const along=L=>(d,o=0)=>{const at=t=>{let k=Math.max(0,t);for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(k<=l||i===L.length-2){const e=Math.min(1,k/l);return[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e]}k-=l}},T=len(L),p=at(d),a=at(Math.max(0,d-1.2)),b=at(Math.min(T,d+1.2)),A=Math.atan2(b[1]-a[1],b[0]-a[0]);return[p[0]-Math.sin(A)*o,p[1]+Math.cos(A)*o,A]};
const band=(L,h,d0=0,d1=len(L),o=0)=>{const g=along(L),n=Math.max(1,Math.ceil((d1-d0)/.8)),a=[],b=[];for(let i=0;i<=n;i++){const d=d0+(d1-d0)*i/n;a.push(g(d,o-h).slice(0,2));b.unshift(g(d,o+h).slice(0,2))}return[...a,...b]};
const HALL=[[554.5,238.1],[569.7,240.3],[567.8,254.8],[552.8,252.7]],HUT=[[533,226.4],[538.8,227],[539,233.4],[533.6,233.8]],g=along(MAIN),LM=len(MAIN),t=[];
for(let d=4,i=0;d<LM-7;d+=5.6,i++)for(const s of[-1,1]){if(s>0&&d>23&&d<33)continue;const p=g(d+(s>0?1.8:0),s*3.75);t.push([p[0],p[1],.27+(i*7%5)*.028,(i+(s>0))%4===0?2:0])}
window.ENERGY_PLAN={MAIN,SIDE,along,len,band,LM,HW:1.7,HS:1.25,HALL,HUT,SOIL:[[564,217.4],[571,216.6],[578.4,218.2],[578.2,227.6],[570,228.8],[563.6,226.6]],PLOT:[[540.4,216],[555,218.6],[556.2,231.8],[541,230.4]],
 keep:[HALL,HUT],pave:[band(MAIN,1.95),band(SIDE,1.5)],clear:[band(MAIN,3.1),band(SIDE,2),HALL,HUT,[[593.5,224],[623.5,227],[622.5,234.5],[593.5,234]]],
 trees:[...t,[566.4,219.6,.4,0],[572.2,224.6,.34,2],[568,226.4,.3,0],[575.4,220.6,.32,0],[573.6,251.4,.3,3],[571.4,249,.34,3],[590,226.4,.4,0],[591,219,.42,0],[546,224,.44,0],[558.8,229.8,.4,2]],shrubs:[],
 patch(C){C.roads.push({k:'footway',w:3.4,p:MAIN.map(p=>[...p]),own:1,nl:1},{k:'footway',w:2.5,p:SIDE.map(p=>[...p]),own:1,nl:1});{/* trees planted earlier behind TSLAS that would stand on the walk */const E=window.EAST_PLAN,L=[...Array(60)].map((_,i)=>g(i));E.trees=E.trees.filter(q=>!L.some(p=>Math.hypot(p[0]-q[0],p[1]-q[1])<3.4))}for(const o of[HALL,HUT])C.buildings.push({n:'',s:'shared',l:1,o:o.map(p=>[...p]),h:[]});return this}};
})();

window.ENERGY=ctx=>{const P=window.ENERGY_PLAN,{THREE,LC,T,flat,triPoly,tex,canvas,world}=ctx,U=LC.hk,{B,MT,frame,RC,mkT,pl,FN}=U,{MAIN,SIDE,band,along,LM,HW,HS}=P,F0=frame(0,0,0),W0=mkT([0,0],0),b=new B(),PI=Math.PI;
const root=new THREE.Group();root.name='TSLAS to Energy walk';world.add(root);let seed=57;const hs=()=>(seed=seed*16807%2147483647)/2147483647,S=o=>new THREE.MeshStandardMaterial({roughness:.92,...o});
const pic=(f)=>{const[c,g]=canvas(512,512);f(g);const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const pav=Object.assign(S({map:pic(g=>{g.fillStyle='#6f6b63';g.fillRect(0,0,512,512);for(let y=0;y<8;y++)for(let x=-1;x<4;x++){const v=(hs()-.5)*22,X=x*128+(y&1)*64;g.fillStyle=`rgb(${[158+v,152+v,142+v].map(Math.round)})`;g.fillRect(X+2,y*64+2,124,60);if(x<0&&y&1)g.fillRect(X+514,y*64+2,124,60)}for(let i=0;i<9000;i++){g.globalAlpha=hs()*.13;g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*512,hs()*512,1+hs()*2,1+hs()*2)}g.globalAlpha=1})}),{name:'Energy walk pavers'}),soil=Object.assign(S({map:T.dirt,color:0xb89b80}),{name:'Energy walk soil'});
MT.ekerb=[S({color:0xc4beb0}),1];MT.ekerb[0].name='ekerb';MT.eroof=[S({color:0x4a4645,roughness:.95}),3];MT.eroof[0].name='eroof';LC.scan.ekerb=['conc',{k:.6}];LC.scan.eroof=['conc',{k:.5}];
const ls=P.len(SIDE),g=along(MAIN),s=along(SIDE);
for(const q of[P.SOIL,P.PLOT])flat(triPoly(q),soil,-79.4,4);
flat(triPoly(band(SIDE,HS)),pav,-78.62,1.5);flat(triPoly(band(MAIN,HW)),pav,-78.6,1.5);
/* kerbs; left open where the branch joins and at both ends */
const kerb=(L,o,d0,d1)=>{const f=along(L);for(let d=d0;d<d1-.05;d+=1.2){const a=f(d,o),c=f(Math.min(d1,d+1.2),o),l=Math.hypot(c[0]-a[0],c[1]-a[1]);b.kb(frame(a[0],a[1],Math.atan2(c[1]-a[1],c[0]-a[0])),'ekerb',0,l,-.07,.07,0,.09)}};
const J=27.6;kerb(MAIN,-HW,1.4,LM-3.4);kerb(MAIN,HW,1.4,J-1.9);kerb(MAIN,HW,J+1.9,LM-3.4);kerb(SIDE,-HS,2.4,ls-1.5);kerb(SIDE,HS,2.4,ls-1.5);
/* low edging line across the walk, seen in the satellite view: flush, so nobody trips */{const a=g(19.4);b.b(frame(a[0],a[1],a[2]+PI/2),'ekerb',-HW,HW,-.12,.12,0,.015)}
/* clipped hedges outside the kerbs */
const rows=[];const hedge=(o,d0,d1)=>{for(let d=d0;d<d1-1;d+=4){const a=g(d,o),c=g(Math.min(d1,d+4.05),o);rows.push([a.slice(0,2),c.slice(0,2),.62,.55]);const l=Math.hypot(c[0]-a[0],c[1]-a[1]);b.sb(frame(a[0],a[1],Math.atan2(c[1]-a[1],c[0]-a[0])),0,l,-.27,.27,0,.62)}};
hedge(-2.45,2.6,LM-7);hedge(2.45,2.6,J-3);hedge(2.45,J+3,LM-7);
/* rows of small round bushes south of the Instrument Laboratory */
const balls=[],K=frame(596,225.6,.1415);for(let v=0;v<3;v++)for(let u=0;u<7;u++){const p=K.at(u*3.65+(v&1)*.4+hs()*.3,v*3+hs()*.3),r=.58+hs()*.2;balls.push([p[0],p[1],r*.92,r])}
LC.leafy(rows,balls,'Energy walk hedges');for(const p of balls)b.sb(F0,p[0]-.45,p[0]+.45,p[1]-.45,p[1]+.45,0,1);
/* lamps and benches */
for(const[d,o]of[[9,-3.15],[22.5,3.15],[37,-3.15]]){const[x,y,A]=g(d,o),E=frame(x,y,A+(o<0?PI/2:-PI/2));b.cyl(F0,'hblk',x,y,.075,.05,0,4.3,10);b.b(E,'hblk',0,.95,-.035,.035,4.24,4.3);b.b(E,'hlamp',.45,.93,-.09,.09,4.18,4.24);b.sb(F0,x-.1,x+.1,y-.1,y+.1,0,4.3);LC.grLamps.push([x,y,A])}
/* hall with a dark flat roof, and the small hut */
const box=(O,h,door,o)=>{const[p,q]=O,A=Math.atan2(q[1]-p[1],q[0]-p[0]);O.forEach((a,i)=>{const c=O[(i+1)%4],l=Math.hypot(c[0]-a[0],c[1]-a[1]),E=frame(a[0],a[1],Math.atan2(c[1]-a[1],c[0]-a[0])),n=Math.max(1,Math.round(l/3.6)),w=l/n;b.w(E,'hbrick',0,l,0,1);b.w(E,'hwhite',0,l,1,h);b.b(E,'hslab',-.12,l+.12,-.12,.16,h-.32,h+.12);
  for(let k=0;k<n;k++){const x=(k+.5)*w;if(i===0&&k===door){b.pic(E,'shop',2,x-1.3,x+1.3,.05,2.6,-.03);b.b(E,'hslab',x-1.7,x+1.7,-1.1,0,2.8,2.95);continue}b.pic(E,'win',k+i*3+o,x-.85,x+.85,1.15,2.5,-.03);b.b(E,'hslab',x-1,x+1,-.32,0,2.62,2.72)}});b.f(F0,'eroof',O,h);b.so(F0,O,0,h+.12,{});void A};
box(P.HALL,4.3,2,0);box(P.HUT,3.1,0,3);
/* short paved step from the branch to the hall door */{const p=P.HALL[0],q=P.HALL[1],E=frame(p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0]));flat(triPoly(RC(8.2,11,-1.9,.05).map(e=>E.at(...e))),pav,-78.61,1.5)}
b.done().put(root,W0,{n:'TSLAS to Energy walk'});
pl('Walk from TSLAS to the Energy school',W0,[583,210.6],[581.4,236]);pl('Energy school: end of the walk from TSLAS',W0,[579.6,247.4],[582.6,216]);
};
