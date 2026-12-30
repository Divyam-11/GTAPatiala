/* Faculty Club Lounge with the offices of the Dean of Academic Affairs and the Dean of Student Affairs: the building under the east ramp of the Learning Centre.
   Metres, x east, y north, z up. Local frame F: origin at the inner corner of plaza and ramp, u along the front (east), v into the building.
   Sources
     inside and front: official 360 tour, https://tiet360.in/lounge/index.htm (eight viewpoints, about 2022-23): closed wall of tall red panels in the west, glass front with three
       double doors standing back at an angle in the east, sandstone paving with trees in square beds, cafe, help desk, dean offices round a planted court, faculty auditorium
     plan: architects' ground floor plan of the Learning Laboratory (ArchDaily 954893) - wall lines, court, door pairs, auditorium
     place and name: the user, December 2026. There are no lantern posts on the lawn in front; they stand only behind the building on the R and D gate path (grounds.js, east.js).
   east end: the user's clip 8 of 28 December 2026: dark slate wall, two pale columns, cane plant, red flower pots before the glass
   court and wing: the user's clips 10 and 11 of 28 December 2026 and the same plan: the tall glass wall runs straight from the washroom corner to the plaza; the offices are the narrow strip behind it, the rest is an open covered walk (court.js)
   Estimated: division of the office wing, exact furniture places, tree positions, wording of the small signs, the rooms north of the court (closed).
   window.RAMPKIT holds the wall and glazing parts shared with westramp.js. */
(()=>{
const O=[399.4,65.6],A=Math.atan2(17,118.6),c=Math.cos(A),s=Math.sin(A),W=(u,v)=>[O[0]+u*c-v*s,O[1]+u*s+v*c],LEN=119.8;
const deck=u=>8.5*Math.max(0,Math.min(1,1-u/LEN)),low=u=>Math.min(4.2,deck(u)-1.6),L2=u=>6.7+(u-16.9)*.3511,north=u=>43.8-u*.267,K0=u=>1.1+(u-36)*.3387;
window.DEANS_PLAN={O,A,W,LEN,deck,low,L2,K0,north,
 HALL:[[16.9,6.7],[22.2,.35],[36,.35],[36,1.1],[54.6,7.4],[54.6,18.6],[52.5,19.2]],WING:[[1,.35],[22.2,.35],[16.9,6.7],[1,1.12]],AUD:[[54.6,7.4],[65.1,11.1],[65.1,15.2],[54.6,18.6]],
 NORTH:[[.8,22.1],[33.4,12.5],[52.5,19.2],[65.1,15.2],[65.1,north(65.1)],[.8,north(.8)]],
 HOLE:[W(.9,20.8),W(32.6,12.6),W(16.7,7.1)],QV:u=>1.12+(u-1)*.351,GV:u=>20.5-(u-.95)*.8652,
 keep:[],pave:[[[-.6,-7.4],[66,-7.4],[66,11],[54.6,7.4],[54.6,18.6],[52.5,19.2],[33.4,12.5],[.8,22.1],[-.6,22.1]].map(p=>W(...p))],clear:[[[398,22],[454,30],[456,75],[399,65]]],trees:[],shrubs:[],patch(){
  const p=[[398,14],[454,14],[454,75],[399,66]],inside=(x,y)=>{let r=false;for(let i=0,j=3;i<4;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
  for(const k in window)if(/_PLAN$/.test(k)&&k!=='DEANS_PLAN'){const P=window[k];if(Array.isArray(P?.trees))P.trees=P.trees.filter(t=>!inside(t[0],t[1]))}
  /* trees in the paving and along the edge of the lawn */
  this.SQ=[[5,-4.4],[13,-4.4],[21,-4.4],[29,-4.4],[38,-4.2],[47,-3.6]];this.SQ.forEach(([u,v],i)=>this.trees.push([...W(u,v),.5+i%3*.035,0]));
  for(let i=0;i<8;i++)this.trees.push([...W(3+i*7.4,-12.1-(i%2)*.7),.57+i*5%4*.03,0]);
  return this}};
})();

/* walls, glazing, doors and small parts for the rooms under both ramps. deck(u,v) is the height of the ramp surface */
window.RAMPKIT=(ctx,F,b,deck)=>{const{THREE,LC,tex,canvas}=ctx,{MT,frame}=LC.hk,H=4.2,FULL=[0,0,1,1],PI=Math.PI;
const S=o=>new THREE.MeshStandardMaterial({roughness:.9,...o}),add=(k,m,q=1,scan)=>{if(MT[k])return;m.name=k;MT[k]=[m,q];if(scan)LC.scan[k]=scan};
const picture=(w,h,f)=>{const[c,g]=canvas(w,h);f(g,w,h);return tex(c)};
if(!MT.dband){let seed=91;const hs=()=>(seed=seed*16807%2147483647)/2147483647,rep=t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
/* tall red panels, 0.75 m wide, with staggered joints and rain streaks: 6 x 6 m */
const panels=(()=>{const[c,g]=canvas(1024,1024);g.fillStyle='#8f5a50';g.fillRect(0,0,1024,1024);for(let i=0;i<8;i++){let y=-(i*5%7)*46;while(y<1024){const h=[196,294,392,196][hs()*4|0],v=(hs()-.5)*13;g.fillStyle=`rgb(${156+v|0},${96+v*.8|0},${84+v*.75|0})`;g.fillRect(i*128+1.5,y+1.5,125,h-3);y+=h}}
 for(let i=0;i<70;i++){const x=hs()*1024,y=hs()*600,h=200+hs()*220,l=g.createLinearGradient(0,y,0,y+h);l.addColorStop(0,'rgba(70,32,28,0)');l.addColorStop(.25,'rgba(70,32,28,.1)');l.addColorStop(1,'rgba(70,32,28,0)');g.fillStyle=l;g.fillRect(x,y,3+hs()*16,h)}for(let i=0;i<9000;i++){g.globalAlpha=hs()*.07;g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*1024,hs()*1024,2,2)}g.globalAlpha=1;const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
add('dband',S({map:panels}),6);add('dcol',S({color:0xcdc4b2}),3,['conc',{k:.5}]);add('cblnd',S({color:0xe4e7da,roughness:.8,emissive:0xe4e7da,emissiveIntensity:.12}));add('cboard',S({color:0xe0d3b8}),3,['conc',{k:.42}]);add('dwall',S({color:0xb7aa9b}),3,['plas',{k:.5}]);add('dgrey',S({color:0x8d877d}),3,['conc',{k:.7}]);add('ddark',S({color:0x474341}),3,['plas',{k:.45}]);add('dsoff',S({color:0xa39b8e}),3,['conc',{k:.8}]);
add('dalu',S({color:0xc9c8c3,roughness:.42,metalness:.35}));add('ddoor',S({color:0xd8d2c6,roughness:.6}));add('dceil',S({color:0xe8e5de,emissive:0xffe3bd,emissiveIntensity:0}));add('dbox',S({color:0xe4e1d8}));
/* long stones in running bond: grey-brown inside, pink-grey sandstone outside */
const flags=(base,v0,line,w,h)=>rep(picture(1024,1024,g=>{g.fillStyle=line;g.fillRect(0,0,1024,1024);for(let y=0;y<1024/h;y++)for(let x=-1;x<=1024/w;x++){const v=(hs()-.5)*v0,X=x*w+(y*.37%1)*w;g.fillStyle=`rgb(${base.map(c=>c+v|0)})`;for(const o of[0,X+w>1024?-1024:1024])g.fillRect(X+o+1,y*h+1,w-2,h-2)}for(let i=0;i<9000;i++){g.globalAlpha=hs()*.07;g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*1024,hs()*1024,2,2)}g.globalAlpha=1}));
add('dfloor',S({roughness:.42,emissive:0xffdcb0,emissiveIntensity:0,map:flags([146,136,124],16,'#6b6359',256,128)}),4.8);add('dpave',S({roughness:.86,map:flags([152,144,136],20,'#5e5852',512,102.4)}),6);
add('dtim',S({roughness:.5,map:rep(picture(512,512,g=>{for(let i=0;i<4;i++){const v=hs()*14|0;g.fillStyle=`rgb(${92+v},${54+v*.7|0},${33+v*.5|0})`;g.fillRect(i*128,0,128,512);for(let k=0;k<40;k++){g.globalAlpha=.1+.12*hs();g.fillStyle=hs()<.6?'#2b160b':'#a56c42';g.fillRect(i*128+hs()*126,0,1+hs()*2,512)}g.globalAlpha=1;g.fillStyle='#241208';g.fillRect(i*128,0,3,512)}}))}),4.8);
add('dbat',S({roughness:.6,map:rep(picture(512,64,g=>{g.fillStyle='#3a2212';g.fillRect(0,0,512,64);for(let i=0;i<8;i++){g.fillStyle=['#a86f43','#b57a4b','#9d653b'][i%3];g.fillRect(i*64+14,0,40,64);g.fillStyle='rgba(255,220,180,.25)';g.fillRect(i*64+14,0,4,64)}}))}),1.1);
add('dtfr',S({color:0x8a5530,roughness:.5}));add('dfrost',S({color:0xdbe5e1,roughness:.3}));add('dredp',S({color:0xb3262b,roughness:.5,side:2}));add('dorg',S({color:0xd9661f,roughness:.75}));add('dgsof',S({color:0x3d4146,roughness:.85}));add('dsofr',S({color:0xa8232a,roughness:.7}));add('dolv',S({color:0x6a6a3e,roughness:.85}));
add('dshell',S({color:0xf4f3ef,roughness:.4,side:2}));add('dbeech',S({color:0xc49a6a,roughness:.6}));add('dduct',S({color:0xd8d6cf,roughness:.5,metalness:.15}));add('dpipe',S({color:0xa2241f,roughness:.5}));add('dlouv',S({color:0x3b3532,roughness:.7}));/* loose cream river stones, 5 to 12 cm (clip 8, 22 s) */{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let q=9;const r=()=>(q=q*16807%2147483647)/2147483647;g.fillStyle='#4a3c2c';g.fillRect(0,0,512,512);const K=['#d8c9a8','#cbb78f','#e4dac0','#b8a27c','#c9bfa8','#a8967a','#ddcfae'];for(let i=0;i<620;i++){const x=r()*512,y=r()*512,l=14+r()*16,w=l*(.6+r()*.3),t=r()*3.14,k=K[r()*7|0];for(const X of[x-512,x,x+512])for(const Y of[y-512,y,y+512]){if(X<-32||X>544||Y<-32||Y>544)continue;g.save();g.translate(X,Y);g.rotate(t);g.fillStyle='rgba(30,20,10,.55)';g.beginPath();g.ellipse(3,4,l*1.04,w*1.06,0,0,7);g.fill();const d=g.createRadialGradient(-l*.3,-w*.3,1,0,0,l*1.1);d.addColorStop(0,'#fff6df');d.addColorStop(.35,k);d.addColorStop(1,'#7d6a4c');g.fillStyle=d;g.beginPath();g.ellipse(0,0,l,w,0,0,7);g.fill();g.restore()}}
const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;add('dpeb',S({color:0xe8e2d6,map:t}),1.7)}add('dblue',S({color:0x2a5fa8,roughness:.5}));add('dlid',S({color:0x3c6b57,roughness:.8}));
add('dlit',S({color:0xfff4e2,emissive:0xffe9cc,emissiveIntensity:.8}));add('dback',S({color:0x1d2326,roughness:.12,metalness:.35}));for(const[i,c]of[[0,0x3f5f2a],[1,0x5f7f35]])add('dleaf'+i,S({color:c,side:2,roughness:.7}));
const day=LC.day;LC.day=(d,n)=>{day(d,n);MT.dlit[0].emissiveIntensity=.85+1.2*n;MT.dceil[0].emissiveIntensity=.34*n+.1*d;MT.dfloor[0].emissiveIntensity=.13*n}}
const board=(L,w=1024,h=128,bg='#6f1f22',fg='#f4efe6')=>picture(w,h,g=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';L.forEach((t,i)=>{let z=h/(L.length+.35)*(i?.62:.7);g.font=`600 ${z}px Arial`;while(g.measureText(t).width>w-50)g.font=`600 ${--z}px Arial`;g.fillText(t,w/2,h*(i+.55)/L.length)})});
const show=(k,t,E,u0,u1,z0,z1,v,o={})=>{if(!MT[k]||t)add(k,S({map:t,roughness:.75,...o}));b.w(E,k,u0,u1,z0,z1,v,FULL)};
const edge=(p,q)=>{const a=F.at(...p),e=F.at(...q),l=Math.hypot(e[0]-a[0],e[1]-a[1]),E=frame(a[0],a[1],Math.atan2(e[1]-a[1],e[0]-a[0]));E.l=l;E.ue=d=>p[0]+(q[0]-p[0])*d/l;E.ve=d=>p[1]+(q[1]-p[1])*d/l;return E};
const lid=(E,d,z=99)=>Math.min(z,deck(E.ue(d),E.ve(d))-.4);
/* plain wall between d0 and d1, up to the slab, with openings [centre, half width, sill, head] below 4.2 m; m on the -v side, m2 on the other */
const wall=(E,m,d0,d1,holes=[],v=0,t=.2,m2='dceil')=>{for(const[a,e,z0,z1]of LC.pieces(E.l,0,H,holes)){const x0=Math.max(a,d0),x1=Math.min(e,d1);if(x1-x0<.02)continue;const top=z1>=H,f=d=>top?lid(E,d):Math.min(z1,lid(E,d)),q=(d,w,z)=>[...E.at(d,w),z];b.q(m,q(x0,v,z0),q(x1,v,z0),q(x1,v,f(x1)),q(x0,v,f(x0)));b.q(m2,q(x1,v+t,z0),q(x0,v+t,z0),q(x0,v+t,f(x0)),q(x1,v+t,f(x1)));b.sb(E,x0,x1,v,v+t,z0,Math.min(z1,lid(E,x1)))}
 for(const[c,h,z0,z1]of holes)if(c>d0&&c<d1){b.b(E,m2,c-h-.03,c-h,v,v+t,z0,z1);b.b(E,m2,c+h,c+h+.03,v,v+t,z0,z1);b.b(E,m2,c-h,c+h,v,v+t,z1-.02,z1)}};
/* aluminium glazing as in the footage: bars about 1.4 m apart, one cross bar at door height, concrete head; doors are pairs standing open */
const glaze=(E,d0,d1,doors=[],glass='hgl',al='dalu',above='dwall')=>{const n=Math.max(1,Math.round((d1-d0)/1.42)),Z=3.92,hit=d=>doors.some(k=>Math.abs(d-k)<.97);
 b.b(E,'dcol',d0,d1,-.04,.24,Z,H);if(lid(E,d0)>H+.05){const q=(d,z)=>[...E.at(d,0),z];b.q(above,q(d0,H),q(d1,H),q(d1,lid(E,d1)),q(d0,lid(E,d0)))}
 for(let i=0;i<=n;i++){const d=d0+(d1-d0)*i/n,lo=hit(d)?2.2:0;b.b(E,al,d-.03,d+.03,.03,.13,lo,Z)}b.b(E,al,d0,d1,.03,.13,2.18,2.25);b.b(E,al,d0,d1,.03,.13,Z-.06,Z);
 let a=d0;for(const k of[...doors,null]){const e=k===null?d1:k-.95;if(e-a>.05){b.b(E,al,a,e,.03,.13,0,.1);b.w(E,glass,a,e,.1,2.18,.08,FULL);b.sb(E,a,e,.0,.16,0,2.25)}if(k!==null){for(const s of[-1,1]){b.b(E,al,k+s*.95-.035,k+s*.95+.035,.02,.14,0,2.2);const G=E.sub(k+s*.9,.1,s<0?1.35:Math.PI-1.35);b.b(G,al,0,.88,-.025,.025,.02,.12);b.b(G,al,0,.88,-.025,.025,2.06,2.16);b.b(G,al,0,.07,-.025,.025,.12,2.06);b.b(G,al,.81,.88,-.025,.025,.12,2.06);b.w(G,'hgl',.07,.81,.12,2.06,0,FULL);b.b(G,'hsteel',.74,.77,-.07,.07,.85,1.35)}a=k+.95}}
 b.w(E,glass,d0,d1,2.25,Z-.06,.08,FULL);b.sb(E,d0,d1,0,.16,2.25,H)};
const door=(E,c,h,m='ddoor',z=2.35,pair=true)=>{b.b(E,m,c-h,c+h,-.03,.02,.02,z);b.b(E,'dalu',c-h-.06,c-h,-.05,.03,0,z+.06);b.b(E,'dalu',c+h,c+h+.06,-.05,.03,0,z+.06);b.b(E,'dalu',c-h,c+h,-.05,.03,z,z+.06);if(pair)b.b(E,'hblk',c-.008,c+.008,-.036,-.03,.02,z);for(const s of pair?[-1,1]:[1])b.b(E,'hsteel',c+s*(pair?.1:h-.12)-.02,c+s*(pair?.1:h-.12)+.02,-.1,-.05,.8,1.5)};
/* red six-sided sign as on the doors in the tour, facing -v */
const hexa=(E,u,z,v=-.02,r=.17)=>{const p=i=>[...E.at(u+Math.sin(i*PI/3)*r*.9,v),z+Math.cos(i*PI/3)*r*1.15];b.q('dredp',p(3),p(2),p(1),p(0));b.q('dredp',p(3),p(0),p(5),p(4))};
/* frosted glass in timber frames, two panes high; doors [centre, half width] are timber leaves standing open to the +v side */
const tglass=(E,d0,d1,doors=[],Z=3.5)=>{const cut=doors.map(([c,h])=>[c,h,0,2.35]);for(const[a,e,z0,z1]of LC.pieces(E.l,0,Z,cut)){const x0=Math.max(a,d0),x1=Math.min(e,d1);if(x1-x0<.05)continue;b.b(E,'dfrost',x0,x1,-.015,.015,z0,z1);b.sb(E,x0,x1,-.06,.06,z0,z1);const n=Math.max(1,Math.round((x1-x0)/1.15));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;b.b(E,'dtfr',x-.035,x+.035,-.05,.05,z0,z1)}for(const z of z0?[z0,z1-.07]:[0,2.32,z1-.07])if(z<z1-.04)b.b(E,'dtfr',x0,x1,-.05,.05,z,z+.07)}
 for(const[c,h]of doors)if(c>d0&&c<d1){const G=E.sub(c-h,.05,1.45);b.b(G,'dtfr',0,2*h,-.025,.025,.02,2.3);b.b(G,'hsteel',2*h-.14,2*h-.1,-.08,.08,.95,1.15)}};
const tube=(m,p,q,r,n=12)=>{const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...d),x=d.map(c=>c/l),s=Math.hypot(x[0],x[1]),a=s<1e-4?[1,0,0]:[-x[1]/s,x[0]/s,0],e=[x[1]*a[2]-x[2]*a[1],x[2]*a[0]-x[0]*a[2],x[0]*a[1]-x[1]*a[0]],pt=(o,i)=>{const w=i/n*2*PI;return[0,1,2].map(k=>o[k]+(a[k]*Math.cos(w)+e[k]*Math.sin(w))*r)};for(let i=0;i<n;i++)b.q(m,pt(p,i),pt(q,i),pt(q,i+1),pt(p,i+1))};
/* tufts of strap leaves */
const plant=(u,v,z,k,n=11)=>{const o=F.at(u,v);for(let j=0;j<n;j++){const a=j*2.4+u*3,c=Math.cos(a),s=Math.sin(a),l=k*(.75+.17*(j%4)),sp=.45+.18*(j%3),w=.016+.013*k,P=[];for(let i=0;i<=4;i++){const t=i/4,r=l*sp*t*(.55+.45*t),h=z+l*(1.55*t-.72*t*t*(1+.25*(j%3))),e=w*(i===4?.05:[.45,1,.95,.6][i]);P.push([[o[0]+c*r+s*e,o[1]+s*r-c*e,h],[o[0]+c*r-s*e,o[1]+s*r+c*e,h]])}for(let i=0;i<4;i++)b.q('dleaf'+(j&1),P[i][0],P[i][1],P[i+1][1],P[i+1][0])}};
/* red hose box on two legs and a standpipe beside it */
const hydrant=(u,v,a=0,gap=2.6)=>{const E=F.sub(u,v,a);PROP.at(E,'F1',0,0,0,{sx:1.25});b.sb(E,-.4,.4,-.15,.15,0,1.3);PROP.at(E,'F2',gap,0,-PI/2);b.sb(E,gap-.12,gap+.12,-.12,.12,0,1.2)};
/* red stone band with its slab edge: panels down to z0(u) */
const band=(u0,u1,z0,st=2)=>{const q=(m,...a)=>b.q(m,...a.map(([u,v,z])=>[...F.at(u,v),z])),zt=x=>deck(x,0)+.955;for(let u=u0;u<u1-.01;u+=st){const e=Math.min(u1,u+st),a=z0(u+.001),c=z0(e-.001);q('dband',[u,-.07,a],[e,-.07,c],[e,-.07,zt(e)],[u,-.07,zt(u)]);q('dband',[u,-.07,zt(u)],[e,-.07,zt(e)],[e,.02,zt(e)],[u,.02,zt(u)]);q('dsoff',[e,.34,c],[u,.34,a],[u,.34,deck(u,0)-.4],[e,.34,deck(e,0)-.4]);if(a>.05){q('dband',[u,.34,a],[e,.34,c],[e,-.07,c],[u,-.07,a]);b.sb(F,u,e,-.07,.34,c,deck(u,0)-1.2)}else b.sb(F,u,e,-.07,.34,0,deck(e,0)-.4)}};
return{S,add,picture,board,show,edge,lid,wall,glaze,door,hexa,tglass,tube,plant,hydrant,band,H,FULL}};

window.DEANS=ctx=>{const P=window.DEANS_PLAN,{THREE,LC,flat,triPoly,world}=ctx,U=LC.hk,{B,MT,frame,RC,mkT,pl}=U,{deck,low,L2,K0,HALL,WING,AUD,NORTH}=P,PI=Math.PI;
const F=frame(P.O[0],P.O[1],P.A),W0=mkT([0,0],0),b=new B(),root=new THREE.Group();root.name='Faculty Club Lounge';world.add(root);
const R=window.RAMPKIT(ctx,F,b,u=>deck(u)),{S,add,picture,board,show,edge,lid,wall,glaze,door,hexa,tglass,tube,plant,hydrant,band,FULL}=R,p3=(u,v,z)=>[...F.at(u,v),z];
/* ---------- front: closed panel wall down to the paving, then the band over the glass front ---------- */
band(0,36,()=>0);band(36,68.5,low);
b.q('dband',p3(0,.34,0),p3(0,-.07,0),p3(0,-.07,9.455),p3(0,.34,8.1));
b.q('dband',p3(36,-.07,0),p3(36,1.1,0),p3(36,1.1,deck(36)-.4),p3(36,-.07,deck(36)-.4));b.q('dceil',p3(35.8,1.1,0),p3(35.8,.34,0),p3(35.8,.34,deck(36)-.4),p3(35.8,1.1,deck(36)-.4));b.q('dband',p3(36,1.1,0),p3(35.8,1.1,0),p3(35.8,1.1,deck(36)-.4),p3(36,1.1,deck(36)-.4));b.sb(F,35.8,36,-.07,1.1,0,5.4);
b.q('dceil',p3(35.8,.35,0),p3(.95,.35,0),p3(.95,.35,deck(.95)-.41),p3(35.8,.35,deck(35.8)-.41));
/* east end as in the user's clip 8 of 28 December 2026 (0 to 5 s): pale column, slanting dark slate wall behind it, second column with a cane plant, short red return */
const PK=[[54.6,7.4],[56.6,4],[68.5,.42]],pk=u=>4-(u-56.6)*.3008;
{const lean=(u0,u1,v0,v1,du,dv)=>{const z=deck((u0+u1)/2+du)-.4,B0=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]],T0=B0.map(([u,v])=>[u+du,v+dv]);for(let i=0;i<4;i++){const k=(i+1)%4;b.q('dcol',p3(...B0[i],0),p3(...B0[k],0),p3(...T0[k],z),p3(...T0[i],z))}b.sb(F,u0,u1,v0,v1,0,z)};lean(53.7,54.9,1.9,2.8,-.12,0);lean(63.3,64.5,.45,1.15,-.1,0);
 const z=low(68.5);b.q('dband',p3(68.5,.45,0),p3(68.5,-.07,0),p3(68.5,-.07,z),p3(68.5,.45,z));b.q('dband',p3(68.5,.45,z),p3(68.5,.34,z),p3(68.5,.34,deck(68.5)-.4),p3(68.5,.45,deck(68.5)-.4))}
/* ---------- deep concrete ribs under the ramp ---------- */
const rib=(u,v0,v1,h=.55)=>{const z=deck(u+.15)-.41;if(v1>v0+.4&&z-h>1.5)b.b(F,'dsoff',u-.14,u+.14,v0,v1,z-h,z+.06)};
for(let u=23.2;u<54.4;u+=1.45)rib(u,u<36?.36:.34,L2(u)-.02);for(let u=1.7;u<15;u+=1.75)rib(u,P.QV(u)+.2,P.GV(u)-.3,.5);for(let u=55.2;u<65;u+=1.45){rib(u,.34,u<56.6?7.4-(u-54.6)*1.7:pk(u),.4);rib(u,7.4+(u-54.6)*.352+.2,18.6-(u-54.6)*.3238)}
/* ---------- walls ---------- */
const D=edge([22.2,.35],[16.9,6.7]),K=edge([36,1.1],[54.6,7.4]),Q=edge([33.4,12.49],[1,1.12]),N2=edge([52.5,19.2],[33.4,12.49]),NR=N2.sub(N2.l,.2,PI),E2=edge([54.6,18.6],[52.5,19.2]),T=edge([54.6,7.4],[54.6,18.6]),CF=edge(AUD[0],AUD[1]),CE=edge(AUD[1],AUD[2]),CN=edge(AUD[2],AUD[3]),NE=edge(NORTH[3],NORTH[4]);
/* glass front with three double doors */
const KD=[4.4,10,15.6];glaze(K,0,K.l,KD,'hgl','dalu','dsoff');for(const k of KD)for(const s of[-1,1])hexa(K,k+s*1.42,1.5,.06);
/* tall glass wall to the planted court, from the washroom corner to the plaza: top edge falls with the ramp, three double doors at the lounge, roller blinds before the offices */
{const doors=[21,25.3,29.6].map(u=>Q.l-(u-1)/.9435).sort((a,e)=>a-e),n=Math.round(Q.l/1.38),st=Q.l/n,q=(d,v,z)=>[...Q.at(d,v),z],top=d=>Math.min(lid(Q,d)-.35,5.75-.105*(Q.ue(d)-13.4)),hit=d=>doors.some(k=>Math.abs(d-k)<.97);
 for(let i=0;i<=n;i++){const d=i*st;b.b(Q,'dalu',d-.03,d+.03,.03,.13,hit(d)?2.3:0,top(d))}
 for(let i=0;i<n;i++){const a=i*st,e=a+st,ta=top(a),te=top(e);b.q('hgl',q(a,.08,2.36),q(e,.08,2.36),q(e,.08,te),q(a,.08,ta));b.q('dalu',q(a,.02,ta-.07),q(e,.02,te-.07),q(e,.02,te),q(a,.02,ta));b.q('dalu',q(e,.14,te-.07),q(a,.14,ta-.07),q(a,.14,ta),q(e,.14,te));b.q('cboard',q(a,.0,ta),q(e,.0,te),q(e,.0,lid(Q,e)),q(a,.0,lid(Q,a)));b.q('dwall',q(e,.2,te),q(a,.2,ta),q(a,.2,lid(Q,a)),q(e,.2,lid(Q,e)));if(Math.min(ta,te)>5.2)b.b(Q,'dalu',a,e,.03,.13,4.9,4.96);
  if(Q.ue(e)<16.7&&Q.ue(e)>1.4)b.b(Q,'cblnd',a+.05,e-.05,.2,.215,.35+(i*7%4)*.3,4.35)}
 b.b(Q,'dalu',0,Q.l,.03,.13,2.29,2.36);let a=0;
 for(const k of[...doors,null]){const e=k===null?Q.l:k-.95;b.b(Q,'dcol',a,e,-.05,.16,0,.1);b.b(Q,'dalu',a,e,.03,.13,.1,.15);b.w(Q,'hgl',a,e,.15,2.29,.08,FULL);b.sb(Q,a,e,0,.16,0,2.3);if(k!==null){for(const s of[-1,1]){b.b(Q,'dalu',k+s*.95-.035,k+s*.95+.035,.02,.14,0,2.3);const G=Q.sub(k+s*.9,.1,s<0?1.35:PI-1.35);b.b(G,'dalu',0,.88,-.025,.025,.02,.12);b.b(G,'dalu',0,.88,-.025,.025,2.12,2.24);b.b(G,'dalu',0,.07,-.025,.025,.12,2.12);b.b(G,'dalu',.81,.88,-.025,.025,.12,2.12);b.w(G,'hgl',.07,.81,.12,2.12,0,FULL);b.b(G,'hsteel',.74,.77,-.07,.07,.65,1.6);hexa(G,.44,1.5,-.03)}a=k+.95}}
 b.sb(Q,0,Q.l,0,.16,2.36,4.2)}
/* north wall of the lounge: battens between concrete piers, with the big screen */
wall(N2,'dwall',0,N2.l,[],0,.2,'dbat');for(const d of[.4,6.7,13.3,19.6])b.bs(N2,'dsoff',d-.4,d+.4,.2,.55,0,lid(N2,d+.4));wall(E2,'dwall',0,E2.l,[],0,.2,'dtim');
show('dtv',picture(512,288,g=>{const l=g.createLinearGradient(0,0,512,288);l.addColorStop(0,'#0f2438');l.addColorStop(1,'#31577a');g.fillStyle=l;g.fillRect(0,0,512,288);g.fillStyle='#ffffffcc';g.font='600 34px Arial';g.textAlign='center';g.fillText('Faculty Club Lounge',256,154)}),NR,NR&&N2.l-11.6,N2.l-8.3,1.35,3.2,-.09,{emissive:0x5f83a8,emissiveIntensity:.25});b.b(NR,'hblk',N2.l-11.66,N2.l-8.24,-.085,-.01,1.29,3.26);
/* timber wall to the auditorium with two double doors standing open, white bulkhead above */
const AD=[2.3,8.9];wall(T,'dceil',0,T.l,AD.map(d=>[d,.86,0,2.35]),0,.2,'dtim');{const q=(d,z)=>[...T.at(d,.215),z];b.q('dceil',q(T.l,2.95),q(0,2.95),q(0,lid(T,0)),q(T.l,lid(T,0)))}for(const d of AD)for(const s of[-1,1]){const E=T.sub(d+s*.86,.0,s<0?-1.5:PI+1.5);b.b(E,'dtim',0,.84,-.025,.025,.02,2.32);b.b(E,'hsteel',.7,.74,-.07,.07,.9,1.2)}
add('dslate',S({roughness:1,envMapIntensity:.3,color:0xffffff,map:picture(512,512,g=>{let q=7;const r=()=>(q=q*16807%2147483647)/2147483647;g.fillStyle='#2a292a';g.fillRect(0,0,512,512);for(let i=0;i<16;i++){const v=r()*5|0;g.fillStyle=`rgb(${58+v},${57+v},${60+v})`;g.fillRect(i*32+1,0,30,512)}for(let i=0;i<5000;i++){g.globalAlpha=.06*r();g.fillStyle=r()<.5?'#000':'#fff';g.fillRect(r()*512,r()*512,1+r()*2,1+r()*5)}g.globalAlpha=1})}),3);{const m=MT.dband[0].clone();m.color.setRGB(.5,.36,.33);add('dbandd',m,6)}{const t=MT.dslate[0].map;t.wrapS=t.wrapT=THREE.RepeatWrapping}
const PA1=edge(PK[0],PK[1]),PA2=edge(PK[1],PK[2]);wall(PA1,'dbandd',0,PA1.l,[],0,.2,'ddark');wall(PA2,'dslate',0,PA2.l,[],0,.2,'ddark');
/* auditorium shell */
wall(CF,'ddark',0,CF.l);door(CF,1.4,.5,'ddoor',2.1,false);wall(CE,'ddark',0,CE.l);wall(CN,'dwall',0,CN.l);wall(NE,'dwall',0,NE.l);
/* ---------- floors and paving ---------- */
/* grey slabs about 1.35 x 0.27 m laid across the walk (user's clips 8 and 9 of 28 December 2026) */const slab=MT.dpave[0].clone();slab.name='dslabs';slab.map=slab.map.clone();slab.map.rotation=Math.PI/2-P.A;slab.map.needsUpdate=true;LC.slabs=slab;flat(triPoly([[-3.5,-7.4],[68.6,-7.4],[68.6,.45],[56.7,4.05],[54.7,7.45],[36,1.1],[36,0],[-3.5,0]].map(p=>F.at(...p))),slab,-77.9,2.7);flat(triPoly([[-.1,22.3],[30.4,13.45],[33.4,14.7],[33.45,12.5],[1,1.15],[-.1,.35]].map(p=>F.at(...p))),slab,-77.85,2.7);
b.f(F,'dfloor',HALL,.035);b.f(F,'dfloor',WING,.036);b.f(F,'dfloor',AUD,.036);b.f(F,'dceil',WING,4.4,false);b.f(F,'dceil',WING,4.45);
for(const[u,v]of P.SQ){for(const[a,e,c,d]of[[-.9,.9,-.9,-.85],[-.9,.9,.85,.9],[-.9,-.85,-.85,.85],[.85,.9,-.85,.85]])b.b(F,'dcol',u+a,u+e,v+c,v+d,0,.035);b.f(F,'dpeb',RC(u-.86,u+.86,v-.86,v+.86),.05)}LC.oldHijal=P.W(38,-4.2);
plant(65.4,.95,.02,1.75,30);plant(66,.62,.02,1.4,24);plant(62.8,1.4,.02,1.3,20);
/* red flower pots before the glass front */
for(const[u,v,k]of[[37.9,.25,1],[38.35,-.02,.8],[38.75,-.1,.9],[39.1,.2,1.1],[39.5,-.25,.85],[39.85,.02,.9],[40.2,-.35,.9],[40.6,-.12,.85],[40.95,-.45,1.1],[42.7,.62,.85],[43.05,.45,1],[43.45,.7,.85],[43.85,.58,.95],[44.2,.8,1]]){b.cyl(F,'dredp',u,v,.13,.18,0,.3,12);b.cyl(F,'hsoil',u,v,.16,.16,.27,.275,12);plant(u,v,.27,.95*k,18);plant(u+.03,v-.02,.27,.6*k,12);b.sb(F,u-.16,u+.16,v-.16,v+.16,0,.75)}
hydrant(38.4,-10.6);
/* ---------- furniture ---------- */
const chair=(E,u,v,m='hblk')=>{b.prop(m==='hblk'?'H14':'H15',E,u,v,0,0,{in:1,...(m==='hblk'?{}:{col:MT[m][0].color})})};
const desk=(u,v,a)=>{const E=F.sub(u,v,a);b.b(E,'hoak',-.8,.8,-.38,.38,.71,.75);for(const x of[-.78,.74])b.b(E,'dbox',x,x+.04,-.36,.36,0,.71);b.b(E,'dbox',-.74,.74,-.34,-.31,.3,.71);b.prop('H33',E,0,-.02,.75,PI,{in:1});b.b(E,'dbox',.38,.62,-.1,.22,.75,.8);chair(E,0,.72);chair(E,-.35,-.78,'hsofa');b.sb(E,-.8,.8,-.38,.38,0,.8)};
const shelf=(E,u0,u1,v)=>{b.bs(E,'dbox',u0,u1,v,v+.42,0,1.95);for(let x=u0+.45;x<u1;x+=.45)b.b(E,'dalu',x-.006,x+.006,v-.006,v,.05,1.9)};

/* white shell chair on splayed timber legs, facing the table at angle a */
const shell=(u,v,a)=>{b.prop('H07',F,u,v,0,a,{in:1})};
/* the single white chair in the court is in props.js */
const table=(u,v,r=.55,n=4,a0=.4)=>{b.prop('H27',F,u,v,0,a0,{in:1,sx:r/.6,sy:1,sz:r/.6});b.sb(F,u-r*.7,u+r*.7,v-r*.7,v+r*.7,0,.75);for(let i=0;i<n;i++){const a=i/n*2*PI+a0;shell(u+Math.cos(a)*(r+.32),v+Math.sin(a)*(r+.32),a-PI/2)}};
const sofa=(u,v,a,w,m)=>{const E=F.sub(u,v,a);b.prop(w>1.4?'H11':'H17',E,0,0,0,0,{in:1,sx:w>1.4?(w+.24)/1.9:(w+.1)/.94,col:MT[m][0].color});b.sb(E,-w/2,w/2,-.4,.42,0,.8)};
const low2=(u,v,a=0)=>{const E=F.sub(u,v,a);b.sb(E,-.45,.45,-.28,.28,.36,.4);b.prop('H28',E,0,0,0,0,{in:1})};
/* areca palm in a white cube pot */
const palm=(u,v,k=1)=>{b.sb(F,u-.24,u+.24,v-.24,v+.24,0,.46);b.prop('H44',F,u,v,0,Math.round(v*7)%4*PI/2,{in:1,s:k*.92})};
/* lounge: tables, six-sided red bench by the doors, sofas before the timber wall */
[[38.6,6.4],[39.4,9.6],[40.2,13],[43.6,11.2],[44.6,14.6],[47.6,8.4],[47.6,12],[48.6,15.8],[51,10.4],[37.4,11.4]].forEach(([u,v],i)=>table(u,v,i%3===1?.68:.55,i%3===1?5:4,.3+i*.5));
{const E=F.sub(43.7,7);b.cyl(E,'dsofr',0,0,1.5,1.5,.1,.44,6);b.cyl(E,'dsofr',0,0,.82,.72,.44,.9,6);b.cyl(E,'hblk',0,0,1.35,1.35,0,.1,6);b.so(E,[...Array(6)].map((_,i)=>[Math.cos(i*PI/3)*1.5,Math.sin(i*PI/3)*1.5]),0,.9)}
sofa(53.6,12,-PI/2,1.7,'dorg');sofa(53.6,14.1,-PI/2,1.7,'dorg');low2(52.2,13,PI/2);
/* palms and red belt between lounge and cafe */
{const L=[3.6,4.8,6,9.4,10.6,11.8];for(const v of L)palm(35.2,v,.95+v*7%3*.08);for(const[a,e]of[[3.1,6.5],[8.9,12.3]]){for(const v of[a,e]){b.cyl(F,'hblk',35.75,v,.16,.16,0,.03,12);b.cyl(F,'hsteel',35.75,v,.03,.03,.03,.98,8)}b.b(F,'dsofr',35.745,35.755,a,e,.86,.92);b.sb(F,35.7,35.8,a,e,0,.95)}}
/* cafe along the closed front */
b.bs(F,'dbat',26.6,33.4,2.7,3.3,0,1.04);b.b(F,'dshell',26.5,33.5,2.6,3.4,1.04,1.1);b.bs(F,'dtim',26.6,33.4,.38,.98,0,.9);b.b(F,'dshell',26.6,33.4,.36,1.02,.9,.95);
{const C2=F.sub(33.6,.37,PI);show('dcafe',picture(1024,300,g=>{g.fillStyle='#2f1c11';g.fillRect(0,0,1024,300);for(let i=0;i<14;i++){g.fillStyle=i%2?'#3a2415':'#291709';g.fillRect(i*74,0,72,300)}g.fillStyle='#f1e4cf';g.font='italic 700 128px Georgia,serif';g.textAlign='center';g.fillText('Le café',420,178);for(const[x,r]of[[80,52],[760,66],[930,46]]){g.fillStyle='#efe9df';g.beginPath();g.arc(x,160,r,0,7);g.fill();g.fillStyle='#6b3d1d';g.beginPath();g.arc(x,160,r*.78,0,7);g.fill();g.fillStyle='#c99a63';g.beginPath();g.arc(x-r*.1,150,r*.36,0,7);g.fill();g.strokeStyle='#efe9df';g.lineWidth=9;g.beginPath();g.arc(x+r*1.1,160,r*.35,-1.4,1.4);g.stroke()}}),C2,.2,7,1.55,3.4,-.02);
 for(const x of[.6,2.2])b.b(C2,'dtim',x,x+1.3,-.32,-.03,1.42,1.46)}
b.bs(F,'hblk',34.1,34.9,.4,1.1,0,2.05);b.w(F.sub(34.9,1.1,PI),'dback',.06,.74,.2,1.95,-.01,FULL);
for(const[u,w,m]of[[27.2,.7,'hblk'],[28.4,.55,'hsteel'],[29.6,.7,'hblk'],[31,.45,'dbox'],[32.2,.8,'hsteel']])b.b(F,m,u,u+w,.45,.9,.95,1.4);b.b(F,'hgl',29.2,31,2.72,3.2,1.1,1.55);b.b(F,'dbox',29.25,30.95,2.8,3.1,1.12,1.2);b.b(F,'hblk',32.2,32.55,2.95,3,1.12,1.42);
sofa(31.4,6.5,PI,2,'dorg');sofa(31.4,8.9,0,2,'dgsof');low2(31.4,7.7);sofa(27.2,6.4,PI,1.8,'dgsof');low2(27.2,7.6);
/* help desk before the frosted partition of the dean offices */
{const E=D.sub(0,0);b.bs(E,'dbat',3,7.4,-2.5,-1.9,0,1.04);b.b(E,'dshell',2.9,7.5,-2.6,-1.8,1.04,1.1);for(const d of[3.9,5.2,6.5]){b.prop('H33',E,d,-2.12,1.1,PI,{in:1});chair(E.sub(d,-1.15,PI),0,0)}
 show('dhelp',board(['HELP DESK','DoAA & DoSA OFFICES'],1024,230),E,3.3,7.1,3.62,4.45,-.07);
}
/* ---------- dean offices ---------- */
wall(D,'dceil',0,D.l,[[D.l/2,D.l/2,0,3.5]]);tglass(D,0,D.l,[[1.2,.52]]);hexa(D,2.1,1.55,-.07);
/* four small rooms between a passage along the closed front and the glass wall */
const PS=F.sub(0,1.9),ZP=4.4;PS.l=20.9;tglass(PS,8,20.9,[[9.7,.48],[12.9,.48],[17.4,.48]],ZP);{const E=edge([8,.36],[8,1.9]);tglass(E,0,E.l,[[.8,.46]],ZP)}
[['ADOSA','ADoSA',9.7],['ADOAA','ADoAA',12.9],['DOAA','DoAA',17.4]].forEach(([k,t,u])=>{show('dn'+k,board([t],256,110),PS,u+.66,u+1.24,1.55,1.8,-.055);hexa(PS,u+.95,1.32,-.056,.12)});show('dnDOSA',board(['DoSA'],256,110),PS,8.15,8.73,1.55,1.8,-.055);
for(const u of[8,11.3,14.6]){const e=P.QV(u)-.18;b.b(F,'dceil',u-.06,u+.06,1.95,e,0,ZP);b.sb(F,u-.08,u+.08,1.95,e,0,ZP)}
desk(16.6,4.2,PI);desk(13.1,3.75,PI);desk(10.2,3.05,PI/2);desk(4.4,1.35,PI/2);
sofa(18.7,2.5,PI,1.2,'dgsof');{const E=F.sub(14.68,4.2,PI/2);b.bs(E,'dtim',-1.2,.6,-.42,-.0,0,2.1)}b.bs(F,'dtim',11.4,11.8,2.2,3.4,0,1.95);b.bs(F,'dbox',7.4,7.9,2.2,3,0,1.8);
for(const u of[9.6,12.9,16.2,19])b.b(F,'dlit',u-.6,u+.6,1.05,1.15,4.36,4.4);for(const[u,v]of[[5.4,1.5],[9.7,3],[13,3.4],[16.6,3.6],[18.6,3]])b.b(F,'dlit',u-.6,u+.6,v-.06,v+.06,4.36,4.4);
/* ---------- under the hall ceiling: thin lights, ducts, sprinkler pipes ---------- */
for(let i=0;i<9;i++){const u=24.6+i*3.6,v0=u<36?1.4:K0(u)+1,v1=L2(u)-1,z=deck(u)-1.35;for(let v=v0;v+2.4<v1;v+=3.4){b.b(F,'dlit',u-.035,u+.035,v,v+2.4,z,z+.05);for(const e of[.2,2.2])b.b(F,'hblk',u-.006,u+.006,v+e-.006,v+e+.006,z+.05,z+.98)}}
const duct=(p,q,r)=>{const A0=F.at(...p),B0=F.at(...q),z=u=>deck(u)-1.4;tube('dduct',[...A0,z(p[0])],[...B0,z(q[0])],r,16)};duct([24,1.55],[36.6,2.6],.3);duct([36.6,2.6],[54.2,8.6],.3);duct([33.6,11.4],[54.2,18.1],.27);for(let i=0;i<6;i++){const t=(i+.5)/6,u=37+t*17,v=2.75+t*5.8,z=deck(u)-1.86;b.b(F,'dbox',u-.3,u+.3,v-.16,v+.16,z,z+.2)}
for(const[v,w]of[[3.9,.33],[8.2,.34]])tube('dpipe',[...F.at(24,v),deck(24)-1.08],[...F.at(54.2,v+(30)*w*.93),deck(54.2)-1.08],.035,6);
/* ---------- faculty auditorium ---------- */
{const lo=u=>7.4+(u-54.6)*.3524+.25,hi=u=>18.6-(u-54.6)*.3238-.25;
 for(let r=0;r<8;r++){const u=56.7+r*.81,a=lo(u)+.75,e=hi(u)-.75,n=Math.floor((e-a)/.56),s=(a+e)/2-n*.28;for(let i=0;i<n;i++)b.prop('H24',F,u+.16,s+(i+.5)*.56,0,PI/2,{in:1,sx:.96});b.sb(F,u-.14,u+.38,s,s+n*.56,0,.95)}
 b.bs(F,'dtim',63.75,64.9,lo(64.9)+.1,hi(64.9)-.1,0,.22);b.b(F,'dshell',64,64.45,12,14,.9,.95);for(const v of[12.1,13.85])b.b(F,'dtim',64.05,64.4,v,v+.05,.22,.9);b.sb(F,64,64.45,12,14,0,.95);shell(64.72,12.6,-PI/2);shell(64.72,13.4,-PI/2);
 for(const E of[CF,CN]){b.b(E,'dbat',.2,E.l-.2,.2,.25,.02,1.15);for(let d=.5;d<E.l-1.2;d+=1.3)b.b(E,'dbox',d,d+1.15,.2,.24,1.25,2.5);for(let d=.5;d<E.l-.4;d+=.32)b.b(E,'dtfr',d,d+.025,.2,.3,2.5,3.1)}
 b.w(CE.sub(CE.l,.21,PI),'dbox',.6,CE.l-.6,1.1,2.9,-.01,FULL);
 for(let k=0;k<7;k++){const u=54.8+k*1.47,e=u+1.47,z=k%2?3.34:3.1,y=k%2?3.1:3.34;b.q('dceil',p3(u,hi(u)+.2,z),p3(e,hi(e)+.2,y),p3(e,lo(e)-.2,y),p3(u,lo(u)-.2,z));b.b(F,'dlit',u+.7,u+.76,lo(u)+.8,hi(u)-1.2,3.16,3.2)}}
b.done().put(root,W0,{n:'Faculty Club Lounge'});
/* ---------- names, tour button, places ---------- */
const note=(Q,n,t)=>ctx.solid(Q.map(p=>F.at(...p)),[],0,.02,n,{ghost:true,l:1,note:t});
note([[17,-2.2],[58,-2.2],...HALL.slice(4)],'Faculty Club Lounge','Faculty lounge and café, help desk of the DoAA and DoSA offices');note(WING,'DoAA and DoSA offices','Deans of Academic and Student Affairs, beside the Faculty Club Lounge');note(AUD,'Faculty auditorium','Small auditorium behind the Faculty Club Lounge');
LC.inLounge=(x,y,z,strict)=>{if(z>3)return false;const[u,v]=F.inv(x,y);return u>.9&&u<65&&v>(!strict?-2.2:u<36?.3:u<54.6?K0(u):7.4+(u-54.6)*.352)&&v<(u<16.9?P.QV(u):u<54.6?L2(u)+.2:hiA(u))};LC.loungeName=(x,y)=>{const[u,v]=F.inv(x,y);return u>54.6?['Faculty auditorium','Behind the Faculty Club Lounge']:v<6.7-(u-16.9)*1.198?['DoAA and DoSA offices','Beside the Faculty Club Lounge']:u<35.5?['Faculty Club Lounge','Café and help desk of the DoAA and DoSA offices']:['Faculty Club Lounge','Rebuilt from the 360° tour']};LC.lights.push({lounge:1,h:3.1,p:[[24.5,7],[29.5,5.5],[31,10],[40,8],[46,12],[51,10]].map(p=>F.at(...p))});const hiA=u=>18.6-(u-54.6)*.3238;
const at=(u,v)=>F.at(u,v),I={in:1,tour:'lounge'};
pl('Faculty Club Lounge (DoAA and DoSA offices)',W0,at(52,-15),at(38,2));pl('Faculty Club Lounge: front doors',W0,at(47.6,-3),at(45.4,6),0,I);pl('Faculty Club Lounge: inside',W0,at(37.2,4.4),at(50,14.4),0,I);pl('Faculty Club Lounge: café',W0,at(33.6,6.2),at(29.6,1),0,I);pl('DoAA and DoSA help desk',W0,at(28.4,8.8),at(19.8,3.6),0,I);pl('Dean office',W0,at(18.6,3.6),at(15.4,4.2),0,I);pl('Faculty auditorium',W0,at(56.1,16),at(64,12.8),0,I);
};
