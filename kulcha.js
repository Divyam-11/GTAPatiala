/* Amritsari Kulcha Zone ("Aahar point near main parking"), opposite E Block: kiosk at the north end of a long roofed seating shelter, chaap stall and snacks cart under a black sheet roof, tables under umbrellas and a tree.
   Metres, x east, y north, z up. Local frame K = LC.kul (origin and turn in BLOCKS_PLAN.KO, KA): u along the shelter towards the snack building (north), front at v = 0, open yard at v < 0, back at v > 0.
   Sources, newest first; where they disagree the newer one is used
     the user's clip 51 (28 December 2026): kiosk, shelter, colours, seating and yard as they are now
     satellite view 2026 (Google Maps): place, turn and width of the roof strip, two umbrellas in front of it, big tree at its north end, sandy paved yard
     clip of the shop's own page, 4 September 2025 (instagram.com/amritsarikulchazone): one long roof with a deep cream edge, white folded ceiling, two rows of red posts with worn paint, brick benches with red edge and dark top round
       dark tables, white wall with notices at the far end, cream wall behind the far bays and greenery behind the near ones, faded sign, orange and cream step, glazed stall, coloured umbrellas, brown plastic tables and chairs, dark cast chairs
     Google Maps clip March 2023, photos January 2023 and August 2022: menu board under the counter, corrugated kitchen, gilded stall with white scrollwork, yellow and red snacks cart, small sign on the back beam, blue bin
   The black counter with script letters and green turf on the same page is the shop's branch at another university, not this one.
   Estimated: number of bays (four), depth of the roof (3.9), inside of the kiosk and of the kitchen, back of the kitchen. */
window.KULCHA=ctx=>{const{THREE,LC,world,canvas,tex}=ctx,K=LC.kit,{bx,bs,so,q3,P3,sign,put,M}=K,F=LC.kul,PI=Math.PI,H2=PI/2;
const root=new THREE.Group();root.name='Amritsari Kulcha Zone';world.add(root);const to=sign.to;sign.to=root;const S=o=>new THREE.MeshStandardMaterial({roughness:.8,side:2,...o});let seed=4242;const hs=()=>(seed=seed*16807%2147483647)/2147483647;
/* ---------- pictures ---------- */
const pic=(w,h,f)=>{const[c,g]=canvas(w,h);const R=(col,x,y,a,b)=>{g.fillStyle=col;g.fillRect(x,y,a,b)},T=(t,x,y,s,col,al='center',wt=700)=>{g.fillStyle=col;g.font=`${wt} ${s}px Archivo,sans-serif`;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y)};f(g,R,T);const t=tex(c);return t};
const curl=(g,x,y,sx,sy,col)=>{g.save();g.translate(x,y);g.scale(sx,sy);g.strokeStyle=col;g.lineWidth=5;for(const[a,b,r]of[[0,0,26],[34,10,17],[8,36,17]]){g.beginPath();for(let t=0;t<9;t+=.3){const q=r*(1-t/10);g.lineTo(a+Math.cos(t)*q,b+Math.sin(t)*q)}g.stroke()}g.restore()};
const dirt=(g,w,h,n,c,a)=>{for(let i=0;i<n;i++){g.globalAlpha=a*hs();g.fillStyle=c[hs()*c.length|0];g.beginPath();g.ellipse(hs()*w,hs()*h,2+hs()*w*.05,2+hs()*h*.06,hs()*3,0,7);g.fill()}g.globalAlpha=1};
const brown='#3a1f14',tan=(g,R,w,h)=>{R('#c98a4e',0,0,w,h);dirt(g,w,h,60,['#e0a868','#a86a34'],.16)};
/* name board, menu and shield in dark brown on tan; the shield on dark board with the name in cream */
const front=pic(768,512,(g,R,T)=>{tan(g,R,768,512);T('AMRITSARI',384,150,118,brown);T('KULCHA',384,268,112,brown);T('ZONE',384,382,108,brown);g.strokeStyle='#7a4a26';g.lineWidth=8;g.strokeRect(6,6,756,500)});
const menu=pic(1024,768,(g,R,T)=>{tan(g,R,1024,768);T('AMRITSARI KULCHA ZONE',512,58,62,'#2c1a10');const C=[['KULCHA','Aloo Kulcha','Gobi Kulcha','Mix Kulcha','Aloo Onion Kulcha','Paneer Kulcha','Chur Chur Kulcha','Aloo Methi Kulcha','Mix Veg Kulcha','Dry Fruit Kulcha','','SOYA CHAAP','Malai Chaap','Afghani Chaap','Achari Chaap','Lemon Chaap'],['MUSHROOM','Malai Tikka','Lemon Tikka','Chilli Gravy','','PANEER','Paneer Tikka','Chilli Paneer','Malai Paneer','','POTATO','Finger Chips','Honey Chilli','Chilli Potato'],['SNACKS','Spring Roll','Noodles','Fried Rice','Manchurian','','DRINKS','Lassi','Butter Milk','Cold Coffee','Tea','','EXTRAS','Butter','Raita','Chutney']];C.forEach((c,i)=>c.forEach((t,k)=>{const h=t&&t===t.toUpperCase();T(t,60+i*320,136+k*38,h?26:23,'#3a2212','left',h?800:600);if(t&&!h)R('#5a3a20',268+i*320,132+k*38,40,5)}));g.strokeStyle='#6b3f1e';g.lineWidth=12;g.strokeRect(6,6,1012,756)});
const shield=pic(384,768,(g,R,T)=>{tan(g,R,384,768);g.fillStyle='#35160f';g.beginPath();g.moveTo(40,90);g.quadraticCurveTo(192,10,344,90);g.lineTo(350,520);g.quadraticCurveTo(330,650,192,744);g.quadraticCurveTo(54,650,34,520);g.closePath();g.fill();g.strokeStyle='#8a5530';g.lineWidth=8;g.stroke();for(const s of[-1,1]){curl(g,192+s*96,560,s*.9,.9,'#c9935a');curl(g,192+s*96,150,s*.8,-.8,'#c9935a')}g.fillStyle='#b5602a';g.beginPath();g.ellipse(192,230,84,70,0,0,7);g.fill();g.fillStyle='#e0a050';for(let i=0;i<12;i++){g.beginPath();g.ellipse(192+Math.cos(i*.52)*52,230+Math.sin(i*.52)*42,12,8,i,0,7);g.fill()}T('AMRITSARI',192,366,54,'#f0dcb8');T('KULCHA',192,430,58,'#f0dcb8');T('ZONE',192,496,58,'#f0dcb8')});
/* gilded stall front: pressed gold left and right, copper in the middle with white scrolls */
const scroll=pic(1024,640,(g,R)=>{R('#c08f35',0,0,1024,640);const H=['#f3dc8c','#8d6a1c','#6f7a2a','#e0b850','#5a4a18'];for(const x0 of[0,734])for(let i=0;i<46;i++){g.globalAlpha=.35+.4*hs();g.strokeStyle=H[hs()*5|0];g.lineWidth=5+hs()*16;const x=x0+hs()*290,y=hs()*640,r=14+hs()*70;g.save();g.beginPath();g.rect(x0,0,290,640);g.clip();g.beginPath();g.ellipse(x,y,r,r*.55,hs()*3,0,4+hs()*2);g.stroke();g.restore()}g.globalAlpha=1;R('#a8673c',290,0,444,640);dirt(g,1024,640,30,['#c98a58','#7c4524'],.18);R('#e8cf84',284,0,8,640);R('#e8cf84',732,0,8,640);R('#e8cf84',0,316,1024,8);for(const y of[160,480]){g.strokeStyle='#f4f1e8';g.lineWidth=7;for(const s of[-1,1]){curl(g,512+s*110,y,s*1.3,.8,'#f4f1e8');g.beginPath();g.moveTo(512,y+52);g.bezierCurveTo(512+s*60,y+70,512+s*120,y+8,512+s*200,y+40);g.stroke()}g.beginPath();g.ellipse(512,y,34,44,0,0,7);g.stroke()}});
const food=(g,x,y,r,k)=>{g.fillStyle='#f4ead6';g.beginPath();g.ellipse(x,y,r*1.25,r,0,0,7);g.fill();g.fillStyle=['#b5602a','#c23b22','#a9742c','#7d3a1c'][k%4];g.beginPath();g.ellipse(x,y,r,r*.76,0,0,7);g.fill();for(let i=0;i<14;i++){g.fillStyle=['#e8b34a','#4f7a2c','#f0d9b0'][i%3];g.fillRect(x+(hs()-.5)*r*1.4,y+(hs()-.5)*r,4,4)}};
/* dark wall with six-sided food pictures */
const hexa=pic(768,640,(g,R)=>{R('#2b211e',0,0,768,640);dirt(g,768,640,30,['#43332c','#1a1311'],.4);let k=0;for(let j=0;j<4;j++)for(let i=0;i<5;i++){const x=90+i*150+(j&1)*75,y=90+j*150;if(x>720)continue;const c=['#7a3b2a','#355a6b','#84542c','#6b3448','#4f6238'][k++%5];g.fillStyle=c;g.beginPath();for(let q=0;q<6;q++)g.lineTo(x+Math.sin(q*1.0472)*62,y+Math.cos(q*1.0472)*62);g.closePath();g.fill();g.strokeStyle='#91705a';g.lineWidth=5;g.stroke();food(g,x,y,30,k)}});
const post=pic(128,1024,(g,R)=>{R('#7e2b23',0,0,128,1024);dirt(g,128,1024,60,['#9a3d30','#5d1d18'],.35);/* worn paint: a few long chips near the foot and one patch higher up, older green below */for(const[y0,n,s]of[[960,7,1],[250,5,1.5],[600,3,.6]])for(let i=0;i<n;i++){const y=y0+(hs()-.5)*110,x=20+hs()*90;g.globalAlpha=.75;g.fillStyle=hs()<.7?'#7d9a86':'#a89c84';g.beginPath();for(let k=0;k<9;k++)g.lineTo(x+Math.cos(k*.7)*(2+hs()*9)*s,y+Math.sin(k*.7)*(4+hs()*17)*s);g.fill()}g.globalAlpha=1});
const tile=pic(512,512,(g,R)=>{R('#a8876f',0,0,512,512);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const k=hs()*14-7|0;R(`rgb(${[214+k,188+k,164+k]})`,x*128+2,y*128+2,124,124)}dirt(g,512,512,60,['#8d6a50','#efe0cc'],.2)});
const wall=(base,streak)=>pic(512,256,(g,R)=>{R(base,0,0,512,256);dirt(g,512,256,60,streak,.14);for(let i=0;i<26;i++){g.globalAlpha=.05+hs()*.1;g.fillStyle=streak[0];g.fillRect(hs()*512,0,3+hs()*10,60+hs()*190)}g.globalAlpha=1});
const pave=pic(512,512,(g,R)=>{R('#857663',0,0,512,512);for(let y=0;y<16;y++)for(let x=-1;x<8;x++){const k=hs()*24-12,b=[[164,147,122],[153,136,113],[174,157,131],[146,127,104]][hs()*4|0];R(`rgb(${b.map(v=>v+k|0)})`,x*64+(y&1)*32+1,y*32+1,62,30)}dirt(g,512,512,70,['#b9a07c','#7d6a50'],.3)});
const castT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.strokeStyle='#1d1a19';g.lineWidth=16;g.beginPath();g.moveTo(10,250);g.quadraticCurveTo(0,20,128,12);g.quadraticCurveTo(256,20,246,250);g.closePath();g.stroke();g.lineWidth=9;for(const s of[-1,1]){for(const[y,r]of[[70,30],[130,34],[196,30]]){g.beginPath();g.arc(128+s*50,y,r,0,7);g.stroke()}g.beginPath();g.moveTo(128,250);g.quadraticCurveTo(128+s*46,130,128,30);g.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const weave=pic(128,128,(g,R)=>{R('#4d3729',0,0,128,128);for(let y=0;y<16;y++)for(let x=0;x<16;x++)R((x+y)&1?'#8d6a50':'#6f4f3b',x*8,y*8,7,7)});
const brick=pic(512,512,(g,R)=>{R('#4d1814',0,0,512,512);for(let y=0;y<10;y++)for(let x=-1;x<4;x++){const k=hs()*24-12,b=[[138,44,38],[124,38,34],[150,52,44]][hs()*3|0],X=x*170+(y&1)*85+4,Y=y*51.2+4,w=160,h=42;R(`rgb(${b.map(v=>v+k|0)})`,X,Y,w,h);g.fillStyle='rgba(255,190,170,.16)';g.fillRect(X,Y,w,6+hs()*6);g.fillStyle='rgba(30,4,4,.3)';g.fillRect(X,Y+h-9,w,9);for(let q=0;q<5;q++){g.fillStyle=q&1?'rgba(40,8,8,.22)':'rgba(236,150,130,.14)';g.beginPath();g.ellipse(X+hs()*w,Y+hs()*h,6+hs()*16,3+hs()*7,hs()*3,0,7);g.fill()}}});
Object.assign(M,{ksign:[S({map:front,roughness:.6,emissive:0xffe6b0,emissiveMap:front,emissiveIntensity:0}),0],kmenu:[S({map:menu,roughness:.55}),0],kshield:[S({map:shield,roughness:.55}),0],khex:[S({map:hexa,roughness:.4}),0],ktan:[S({color:0xc98a4e,roughness:.6}),1],ktile:[S({map:tile,roughness:.35}),1.6],kris:[S({color:0x9a5640,roughness:.45}),1],kwhite:[S({map:wall('#e6e7e6',['#a9aaa8','#fafafa'])}),3],kfri:[S({color:0xdfe7ea,roughness:.2,emissive:0xcfe4ee,emissiveIntensity:.08}),1],kscroll:[S({map:scroll,roughness:.35,metalness:.25}),0],kpost:[S({map:post}),0],kcream:[S({map:wall('#f0d696',['#a8915a','#fbeec4'])}),3],kplas:[S({map:wall('#e2d8c4',['#978d78','#f6efe0'])}),3],kceil:[S({map:wall('#efece6',['#c3beb4','#fff']),emissive:0xfff1d8,emissiveIntensity:.1}),4],
 kpave:[S({map:pave,roughness:.95}),2.6],kbrick:[S({map:brick}),1.5],kred:[S({color:0x9c3a34,roughness:.65}),1],kgran:[S({color:0x3a3a3c,roughness:.55}),1],kblk:[S({color:0x1d1a18,roughness:.95}),1],kgold:[S({color:0xb08a3c,roughness:.3,metalness:.65}),1],ksteel:[S({color:0xb7babc,roughness:.35,metalness:.55}),1],kglass:[S({color:0xaebdbd,transparent:true,opacity:.18,roughness:.08,depthWrite:false}),1],
 kbrown:[S({color:0x7d5a42,roughness:.65}),1],kweave:[S({map:weave,color:0xffdcc0,roughness:.7}),.22],kcast:[S({color:0x25201e,roughness:.5,metalness:.2}),1],kcastb:[S({map:castT,alphaTest:.4,roughness:.5}),0],kora:[S({color:0xc4693a,roughness:.6}),1],kcrm:[S({color:0xe6d3ad,roughness:.6}),1],kgrey:[S({color:0x8d8a83,roughness:.9}),4],kblue:[S({color:0x1f45b8,roughness:.5}),1],kgrn:[S({color:0x1f8a5c,roughness:.5}),1],knavy:[S({color:0x232f6b,roughness:.45}),1],kteal:[S({color:0x1f8f96,roughness:.5}),1],kpgr:[S({color:0x5d8f2e,roughness:.5}),1],kclay:[S({color:0xa86742,roughness:.95}),1],
 kur:[S({color:0xd9402f,emissive:0x2c0906}),1],kug:[S({color:0x4aa884,emissive:0x0b1f18}),1],kuy:[S({color:0xe9c22f,emissive:0x2c2306}),1],kub:[S({color:0x4b52a8,emissive:0x0c0e24}),1],ktube:[new THREE.MeshStandardMaterial({color:0xf6f8ff,emissive:0xf2f6ff,emissiveIntensity:1.2}),1]});
Object.assign(LC.scan??={},{kcream:['plas',{k:.6}],kplas:['plas',{k:.6}]});
/* ---------- parts ---------- */
const box=(m,a,b,c,d,z0,z1)=>bx(F,m,(a+b)/2,(c+d)/2,z0,b-a,d-c,z1-z0),sb=(m,a,b,c,d,z0,z1)=>bs(F,m,(a+b)/2,(c+d)/2,z0,b-a,d-c,z1-z0),sol=(a,b,c,d,z0,z1)=>so(F,(a+b)/2,(c+d)/2,b-a,d-c,z0,z1),at=(G,u,v,z)=>P3(G.at(u,v),z);
/* picture on a wall: towards -v, seen from the yard */
const card=(G,m,a,b,v,z0,z1)=>q3(m,at(G,a,v,z0),at(G,b,v,z0),at(G,b,v,z1),at(G,a,v,z1));
const rod=(G,m,a,b,r,n=6)=>{const p=new THREE.Vector3(...at(G,...a)),q=new THREE.Vector3(...at(G,...b)),d=q.clone().sub(p),g=new THREE.CylinderGeometry(r,r,d.length(),n,1);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()));p.add(q).multiplyScalar(.5);g.translate(p.x,p.y,p.z);put(m,g)};
const cyl=(G,m,u,v,r0,r1,z0,z1,n=18)=>{const g=new THREE.CylinderGeometry(r1,r0,z1-z0,n),p=G.at(u,v);g.translate(p[0],(z0+z1)/2,-p[1]);put(m,g)};

/* ---------- shelter ---------- */
const L0=-14.9,L1=1.5,D=3.9,ZF=2.42,ZT=3.22,PU=[-1.55,-4.65,-7.75,-10.85,-13.95],PV=[.44,3.3];
box('kgrey',L0,L1,.12,D-.1,0,.06);sol(L0,L1,.12,D-.1,0,.06);
box('kwhite',L0,L1,0,.14,ZF,ZT);box('kwhite',L0,L1,D-.14,D,ZF,ZT);for(const[a,b]of[[L0,L0+.14],[L1-.14,L1]])box('kwhite',a,b,.14,D-.14,ZF,ZT);box('kgrey',L0+.14,L1-.14,.14,D-.14,ZT-.2,ZT-.1);sol(L0,L1,0,D,ZF+.02,ZT);
/* folded ceiling: every bay rises to a low point in the middle, beams over the posts */
{const E=[L0+.14,...PU.slice().reverse(),L1-.14].filter((v,i,a)=>!i||v-a[i-1]>.5),z=ZF+.17,top=ZF+.56;for(let i=0;i+1<E.length;i++){const a=E[i],b=E[i+1],c=[(a+b)/2,D/2,top],P=[[a,.14,z],[b,.14,z],[b,D-.14,z],[a,D-.14,z]];for(let k=0;k<4;k++){const p=P[k],q=P[(k+1)%4],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([...at(F,...q),...at(F,...p),...at(F,...c)],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,.5,1],2));g.computeVertexNormals();put('kceil',g)}}
 for(const u of PU)box('kceil',u-.11,u+.11,.14,D-.14,ZF+.06,ZF+.2)}
for(const u of PU)for(const v of PV){const s=.13;sol(u-s,u+s,v-s,v+s,0,ZF);for(let k=0;k<4;k++)card(F.sub(u,v,k*H2),'kpost',-s,s,-s,.06,ZF+.08)}
/* benches and tables of rough red brick, wider at the top than at the foot, with dark stone tops */
for(let i=0;i<4;i++){const c=(PU[i]+PU[i+1])/2,a=c-1.08,b=c+1.08;for(const v of[.98,2.78]){PROP.at(F,'S9',c,v,v>2?PI:0);sol(a-.03,b+.03,v-.28,v+.28,0,.53)}PROP.at(F,'T3',c,1.88,i%2?PI:0);sol(a+.07,b-.07,1.47,2.29,0,.85);box('ktube',c-.55,c+.55,D/2-.03,D/2+.03,ZF+.3,ZF+.34)}
/* dark wall with six-sided pictures behind the bay next to the kiosk */
sb('kblk',PU[0]-3,PU[0]+.1,D-.34,D-.22,0,ZF+.1);card(F,'khex',PU[0]-2.95,PU[0]+.05,D-.35,.3,ZF);

/* ---------- kiosk ---------- */
const W=1.3;
sb('kplas',-W-.14,-W,.5,3.42,0,ZF+.1);sb('kplas',W,W+.14,.5,3.42,0,ZF+.1);sb('kplas',-W,W,3.3,3.42,0,ZF+.1);
/* front shut with tan boards: menu below, name above, a ledge between them, brown shields on both sides */
sb('ktan',-W-.14,3.9,.42,.56,0,ZF+.62);card(F,'kmenu',-.98,.62,.405,.24,1.36);card(F,'ksign',-.98,.62,.405,1.44,ZF+.02);for(const u of[-1,.6])box('kbrown',u,u+.04,.38,.42,.22,ZF+.04);box('ksteel',-1,.64,.22,.42,1.38,1.42);card(F,'kshield',.78,1.68,.405,.42,2.3);card(F,'kshield',-1.42,-1.02,.405,.42,2.3);
/* glass-door fridge under the edge of the roof */
{const a=-2.24,b=-1.5,c=-.02,d=.62;PROP.at(F,'M6',(a+b)/2,(c+d)/2,0,{h:2,sx:1.12});sol(a,b,c,d,0,2.02)}
sign(F.sub(-3.1,D-.36,0),'AMRITSARI KULCHA ZONE',0,0,ZF-.2,1.9,.2,0,'#35160f','#e9d9b0');
/* tiled platform with a brown edge, about 23 cm high, under the boards and the stall */
const PH=.23;{const a=-1.4,b=4.9,c=-1.5,d=.42;box('kris',a,b,c,d,0,PH-.03);box('ktile',a-.02,b+.02,c-.02,d,PH-.03,PH);sol(a,b,c,d,0,PH)}

/* ---------- kitchen, stall and cart under the black roof ---------- */
{const R=[[1.36,-.75,3.14],[5.5,-.75,2.66],[5.5,3.5,2.5],[1.36,3.5,2.98]];q3('kblk',...R.map(p=>at(F,...p)));q3('kblk',...R.map(p=>at(F,p[0],p[1],p[2]-.05)).reverse());for(let i=0;i<4;i++){const p=R[i],q=R[(i+1)%4];q3('kblk',at(F,p[0],p[1],p[2]-.06),at(F,q[0],q[1],q[2]-.06),at(F,...q),at(F,...p))}
 const cor=(G,l,z0,z1)=>{q3('bcorr',at(G,0,0,0),at(G,l,0,0),at(G,l,0,z1),at(G,0,0,z0),1,1)};cor(F.sub(1.44,.8,0),2.56,3,2.72);cor(F.sub(4,.8,H2),2.6,2.72,2.6);cor(F.sub(4,3.4,PI),2.56,2.6,2.9);sol(1.44,4,.78,3.42,0,2.8);
 for(const v of[-.6,3.35])rod(F,'ksteel',[5.36,v,0],[5.36,v,2.6],.028);rod(F,'ksteel',[1.5,-.62,2.98],[5.36,-.62,2.62],.025);
 q3('bcorr',at(F,4.75,3.36,0),at(F,5.4,3.36,0),at(F,5.4,3.36,2.45),at(F,4.75,3.36,2.5));}
{/* gilded glass stall on castors */
 const c=2.72,a=c-.72,b=c+.72,v0=-.95,v1=-.2,z=PH;for(const u of[a+.1,b-.1])for(const v of[v0+.09,v1-.09])cyl(F,'kgrey',u,v,.055,.055,z,z+.11,10);box('kgold',a,b,v0,v1,z+.1,z+.86);card(F,'kscroll',a+.01,b-.01,v0-.006,z+.12,z+.85);for(const[G,l]of[[F.sub(b+.006,v0,H2),v1-v0],[F.sub(a-.006,v1,-H2),v1-v0]])card(G,'kscroll',0,l,0,z+.12,z+.85);
 for(const u of[a+.02,b-.02])for(const v of[v0+.02,v1-.02])box('kgold',u-.022,u+.022,v-.022,v+.022,z+.86,z+1.98);for(const y of[z+.86,z+1.4,z+1.95]){box('kgold',a,b,v0,v0+.035,y,y+.035);box('kgold',a,b,v1-.035,v1,y,y+.035);for(const u of[a,b-.035])box('kgold',u,u+.035,v0+.035,v1-.035,y,y+.035)}for(const u of[a+.01,b-.018])box('kglass',u,u+.008,v0+.04,v1-.04,z+.9,z+1.95);box('kglass',a+.04,b-.04,v0+.012,v0+.02,z+.9,z+1.95);box('ksteel',a+.03,b-.03,v0+.05,v1-.05,z+.86,z+.89);box('ksteel',a+.06,b-.06,v0+.2,v1-.08,z+1.4,z+1.42);box('kgold',a-.02,b+.02,v0-.02,v1+.02,z+1.98,z+2.02);
 for(let i=0;i<4;i++)cyl(F,'ksteel',a+.24+i*.32,-.5,.12,.14,z+.89,z+.99+(i===3?.1:0),14);for(let i=0;i<5;i++)cyl(F,['kclay','kcrm','kora','kclay','kug'][i],a+.2+i*.26,-.45,.07,.08,z+1.42,z+1.52,10);sol(a,b,v0,v1,0,z+2)}

/* ---------- tables, chairs, umbrellas ---------- */
const table=(u,v,r=0,w=1.2,d=.82)=>{const G=F.sub(u,v,r);bx(G,'kbrown',0,0,.7,w,d,.035);bx(G,'kbrown',0,0,.645,w-.08,d-.08,.055);for(const s of[-1,1])for(const t of[-1,1])rod(G,'kbrown',[s*(w/2-.1),t*(d/2-.08),0],[s*(w/2-.3),t*(d/2-.2),.66],.032,5);so(G,0,0,w,d,0,.73);return G};
const arm=(G,u,v,r)=>{/* brown moulded chair with woven back */const E=G.sub(u,v,r);PROP.at(E,'B6');so(E,0,.02,.5,.52,0,.5)};
const cast=(G,u,v,r)=>{/* black cast iron chair with open scroll back */const E=G.sub(u,v,r);PROP.at(E,'S1');so(E,0,.02,.5,.5,0,.5)};
const ring=(G,f,L)=>L.forEach(([u,v,r])=>f(G,u,v,r));
/* r = 0 has the back towards +v */
/* moulded plastic chair in one colour; steel table with a thin top */
const plas=(G,u,v,r,col)=>{const E=G.sub(u,v,r);PROP.at(E,'S4',0,0,0,{col});so(E,0,.02,.52,.52,0,.5)},
 steel=(u,v,r=0,w=1.5,d=.8)=>{const G=F.sub(u,v,r);PROP.at(G,'T4',0,0,0,{sx:w/1.2,sz:d/.75});so(G,0,0,w,d,0,.76);return G},BLUE='#1a86a8',GREEN='#7cb03a',BROWN='#7a5140';
/* by the shelter only single chairs stand about (clip of 28 December 2026); tables are on the grey yard to the north */
arm(F,-3,-2.7,2.5);cast(F,-.4,-2.7,2.9);cast(F,-9.4,-4.4,.5);
{const G=steel(8.6,-3.4,.15);ring(G,(g,u,v,r)=>plas(g,u,v,r,BLUE),[[-.95,.1,H2+.2],[-.3,.86,.1]]);plas(G,.4,-.84,PI,BROWN)}
{const G=steel(12.4,-4.6,-.25,1.3,.8);ring(G,(g,u,v,r)=>plas(g,u,v,r,GREEN),[[.9,0,-H2],[.1,.8,.1],[-.2,-.82,PI-.2]]);cast(G,-.95,.05,H2)}
{const G=table(6.9,-7.2,.2);ring(G,arm,[[-.9,0,H2+.1],[.2,.8,.15]]);ring(G,cast,[[.96,-.04,-H2]])}
/* round stone table on a thick foot */{const u=10.2,v=-7.6;PROP.at(F,'T5',u,v,.4);so(F,u,v,1.4,1.4,0,.76);arm(F,u-1.15,v,H2);cast(F,u+.1,v-1.15,PI);plas(F,u+1.1,v+.3,-H2+.2,BLUE)}
/* bins: tall blue one with a lid and a small red one by the tree at the shelter; yellow and green ones by the back wall; green one across the yard */
{const u=-7.9,v=-1.45;window.PH.at(F,'H56',u,v,0,{s:1.3,col:M.knavy?.[0]?.color??0x22355c});so(F,u,v,.56,.56,0,1.1);window.PH.at(F,'H56',u+.62,v+.1,0,{s:.92,col:M.kur?.[0]?.color??0xb3302a});so(F,u+.62,v+.1,.4,.4,0,.75);
 window.PH.at(F,'H56',6.1,1.5,0,{s:.85});window.PH.at(F,'H56',6.8,1.45,0,{s:.85,col:M.kteal?.[0]?.color??0x2a8a80});so(F,6.45,1.5,1.1,.5,0,.56);const G=F.sub(12.6,-9.2,.25);window.PH.at(G,'H05',0,0,0,{sx:1.25,sy:1.08,sz:1.3,col:M.kgrn?.[0]?.color??0x2f7d3d});so(G,0,0,.6,.66,0,.98)}
/* greenery behind the near bays */
{const p=(u,v)=>F.at(u,v);LC.leafy([[p(-7.6,D+.75),p(-1.2,D+.85),1.75,.8]],[...Array(9)].map((_,i)=>[...p(-7.4+i*.78,D+1+hs()*.4),1.75+hs()*.5,.55+hs()*.2]),'kulcha hedge');sol(-7.7,-1.1,D+.4,D+1.3,0,1.8)}

/* ---------- light and places ---------- */
const day=LC.day;LC.day=(d,n)=>{day(d,n);M.ksign[0].emissiveIntensity=.55*n;M.kceil[0].emissiveIntensity=.1+.32*n;M.ktube[0].emissiveIntensity=.9+1.6*n;for(const k of['kplas','kmenu','kred','kbrick','kwhite','kpost','ktan','kshield','khex','ktile'])lit[k].emissiveIntensity=.16*n};
const lit={};for(const k of['kplas','kmenu','kred','kbrick','kwhite','kpost','ktan','kshield','khex','ktile']){const m=lit[k]=M[k][0];m.emissiveMap=m.map;m.emissive.set(m.map?0xffe4b8:m.color.getHex());m.emissiveIntensity=0}
LC.kulName=(x,y,z)=>{const[u,v]=F.inv(x,y);if(z>3||u<L0-1||u>9||v<-9||v>D+.4)return null;return v>0&&u<-1.3?['Amritsari Kulcha Zone: roofed seating','Clip of 28 December 2026',0]:['Amritsari Kulcha Zone','Opposite E Block, by the main parking',0]};
const pl=(n,a,b)=>{const p=F.at(...a),q=F.at(...b);LC.places.push({n,x:p[0],y:p[1],z:0,yaw:Math.atan2(-(q[0]-p[0]),q[1]-p[1])})};
pl('Amritsari Kulcha Zone',[-2.2,-8.6],[-.6,0]);pl('Amritsari Kulcha Zone: roofed seating',[-1.9,2.02],[-14,1.9]);pl('Amritsari Kulcha Zone: chaap stall',[2.9,-3.1],[2.8,0]);
for(const k of['ksign','kmenu','kpost','kbrick','kwhite','kplas','ktan','kshield','khex','ktile'])LC.sn(M[k][0]);K.flush(root);LC.shade(root);root.traverse(o=>{if(o.material?.name==='kglass'){o.castShadow=false;o.renderOrder=5}});sign.to=to};
