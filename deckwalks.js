/* The two walks outside the east ramp of the Learning Centre: stone avenue in front of the DoAA and DoSA offices (south) and slab walk along the back wall of ramp and CSED (north),
   with the pink cross paths, striped planting bed, trees, lamps, hose boxes and service units. Metres. x east, y north, z up.
   Source: the user's own clips 8 and 9 of 28 December 2026 (reference only). Widths and places along the walls come from the clips by eye height 1.6 m and the horizon,
     checked against the mapped footways (cross paths fall within 2 m of the map).
   Seen: grey slabs in running bond, avenue about 10 m wide with a row of trees in pebble squares near the wall and another on the lawn edge beside black lamp posts; pink aggregate branches;
     red hose boxes; north walk 4.6 m wide with a ragged lawn edge; red panel wall that rises from the tip of the ramp, low glazed recess, second recess with a grey cabinet, two air-conditioning units;
     bed in slanting stripes of dark red, yellow, purple and grey-green between two pink paths; round clipped tree on the lawn.
   Estimated: exact number of trees, stripes beyond the middle of the bed, plants. Building works in the clips (red metal sheets, cables) are left out. */
(()=>{
const G=window.GROUNDS_PLAN,D=window.DEANS_PLAN,W=D.W,NW=[[516.2,94.9],[393.7,110.1],[367.8,106.5],[293.7,96.1],[264.6,92]],f=G.along(NW),wd=4.6;
/* f runs west; the lawn is on its right: positive offsets here mean outward */const out=(d,o)=>f(d,-o).slice(0,2);
const band=(a,b,o0,o1)=>{const l=[],r=[];for(let d=a;d<=b+.01;d+=2){l.push(out(Math.min(d,b),o0));r.unshift(out(Math.min(d,b),o1))}return[...l,...r]},PINK=[[[391.7,113],[391.6,138.2]],[[381.2,111.5],[377.7,138.2]],[[445.2,106],[424.8,138.2]]].map(p=>G.along(p)).concat([G.along([[446.2,62.6],[439.4,43],[431.5,24.2]]),G.along([[488.6,69],[503.3,34.3]])]);
const pb=(g,o)=>[g(0,-o),g(g.len,-o),g(g.len,o),g(0,o)].map(p=>p.slice(0,2)),RIGHT=-10.2,rect=(a,b,c,d)=>[W(a,c),W(b,c),W(b,d),W(a,d)];
const SQ=[56,64.5,73,81.5].map((u,i)=>[u,-4+i%2*.25]),PEB=[[89.5,-4.6],[117,-4.2],[117,-.6],[89.5,-.6]],PT=[[92,-3.2],[97.5,-2.6],[102.6,-3.3],[108,-2.7],[113.6,-3.2]];
const LT=[];for(let u=62,i=0;u<119;u+=7.6,i++)if(Math.abs(u-89)>2.6)LT.push([u,-12.1-(i%2)*.7]);
window.DECKWALKS_PLAN={f,out,band,wd,W,PINK,RIGHT,SQ,PEB,LT,PT,BED:[[389.8,115.4],[389.7,138],[379.8,138],[383,114.3]],keep:[],
 pave:[rect(-3.5,121,RIGHT,0),rect(66,97,-.1,1.2),band(0,f.len,-.2,wd+.4),...PINK.map(g=>pb(g,1.9)),[[389.8,115.4],[389.7,138],[379.8,138],[383,114.3]],...LT.map(([u,v])=>rect(u-1,u+1,v-1,v+1))],
 clear:[band(0,f.len,-.2,8),rect(40,124,-34,2),...PINK.map(g=>pb(g,3)),[[376,112],[394,112],[394,139],[376,139]],[[318,118],[345,118],[345,134],[318,134]]],
 trees:[...SQ.map(([u,v],i)=>[...W(u,v),.54+i%3*.03,0]),...PT.map(([u,v],i)=>[...W(u,v),.57+i%2*.04,0]),...LT.map(([u,v],i)=>[...W(u,v),.61+i*5%4*.025,0]),[484.6,104.8,.5,0],[404,124,.34,0],[412,130,.3,0],[366,128,.3,0],[358,125.6,.32,0]],shrubs:[],patch(){return this}};
})();

window.DECKWALKS=ctx=>{const P=window.DECKWALKS_PLAN,{THREE,LC,T,flat,triPoly,tex,canvas,world}=ctx,Q=LC.gk,U=LC.hk,{B,MT,frame,mkT,pl}=U,{strip,cw,fm,speck}=Q,{f,out,W,PINK,RIGHT,wd}=P,DP=window.DEANS_PLAN,PI=Math.PI;
const root=new THREE.Group();root.name='walks by the east ramp';world.add(root);const b=new B(),F=frame(DP.O[0],DP.O[1],DP.A),F0=frame(0,0,0),W0=mkT([0,0],0);let seed=77;const hs=()=>(seed=seed*16807%2147483647)/2147483647,S=o=>new THREE.MeshStandardMaterial({roughness:.88,...o});
const rect=(a,b2,c,d)=>[W(a,c),W(b2,c),W(b2,d),W(a,d)],lay=(t,m,z,s,n)=>{m.name='dw '+n;flat(cw(t),m,z,s)},slab=LC.slabs;
/* ---------- paving ---------- */
flat(cw(triPoly([[-3.5,RIGHT],[121.5,RIGHT],[121.5,-1.4],[119.5,0],[96.6,0],[96.6,1.1],[72.5,1.1],[72.5,0],[66,0],[66,-7.4],[-3.5,-7.4]].map(p=>W(...p)))),slab,-77.95,2.7);
{const t=[];/* slabs up to a ragged edge */for(let d=17;d<f.len-.01;){const e=Math.min(f.len,d+.27*(1+(hs()*3|0))),o=wd-.1+hs()*.22+(hs()<.1?.3:0),q=[out(d,-.3),out(e,-.3),out(e,o),out(d,o)];t.push(q[0],q[3],q[2],q[0],q[2],q[1]);d=e}for(const d of[f.len-29.35-74.83-26.15])t.push(out(d-.01,0),out(d-.01,wd),out(d+.01,wd));flat(cw(t),slab,-80.35,2.7)}
const pink=fm(tex(speck(512,'#a56a60',['#8d4f49','#c99a8c','#b0776c','#e2c6ba','#744540'],15000,2.3)[0])),jt=S({color:0xcfc7bd}),edge=fm(T.paver,{color:0xdba991}),pk=[],jn=[],ed=[];
pk.push(...triPoly([out(-2,-.2),out(17.6,-.2),out(17.6,wd),out(8,wd+.4),out(-2,wd+2.4)]));
for(const g of PINK){pk.push(...strip(g,0,g.len,-1.55,1.55));for(const s of[-1,1])ed.push(...strip(g,0,g.len,s*1.55,s*1.85));for(let d=3;d<g.len;d+=5)jn.push(...strip(g,d,d+.14,-1.55,1.55))}
lay(pk,pink,-80.42,2.4,'pink aggregate');lay(ed,edge,-80.415,1.6,'path edges');lay(jn,jt,-80.41,1,'joints');
/* earth under the trees on the lawn side, pebble bed near the tip */
{const e=[];for(let u=121;u>=-2;u-=1.5)e.push(W(u,-14.6+Math.sin(u*.41)*.7+Math.sin(u*1.13)*.45+hs()*.35));lay(triPoly([W(-2,RIGHT),W(121,RIGHT),...e]),fm(T.dirt,{color:0xd9d2cc}),-80.46,3,'dry earth')}
b.f(F,'dpeb',P.PEB,.05);const frameSq=(u,v,h=.95)=>{for(const[a,e,c,d]of[[-h,h,-h,-h+.05],[-h,h,h-.05,h],[-h,-h+.05,-h+.05,h-.05],[h-.05,h,-h+.05,h-.05]])b.b(F,'dcol',u+a,u+e,v+c,v+d,0,.035);b.f(F,'dpeb',[[u-h,v-h],[u+h,v-h],[u+h,v+h],[u-h,v+h]],.055)};for(const[u,v]of P.SQ)frameSq(u,v,1);
/* ---------- lamps, hose boxes ---------- */
const add=(k,m,s=1)=>{m.name=k;MT[k]=[m,s]};add('dwfoot',S({color:0x6e655a}));add('dwblk',S({color:0x1d1e20,roughness:.6}));add('dwglow',S({color:0xfff3d8,emissive:0xffd9a0,emissiveIntensity:0}));add('dwwhite',S({color:0xe6e5e0,roughness:.6}));add('dwcab',S({color:0x9aa3a4,roughness:.5,metalness:.2}));add('dwfan',S({color:0x3b3e41}));add('dwlid',S({color:0xa39d94}));add('dwred',S({color:0xb0241f,roughness:.55}));
{const d=LC.day;LC.day=(a,n)=>{d(a,n);MT.dwglow[0].emissiveIntensity=5*n}}
const post=(x,y,h=4.1)=>{PROP('L1',x,y,DP.A,{h});b.b(frame(x,y,DP.A),'dwfoot',-.27,.27,-.27,.27,0,.17);/* square stone foot */b.sb(F0,x-.2,x+.2,y-.2,y+.2,0,h);LC.gk.lamps.push([x,y,0])};
for(let u=44;u<120;u+=8.4)post(...W(u+(Math.abs(u-88)<2.6?3:0),RIGHT-.6));for(const[x,y]of[[434.4,118.4],[388.6,140.4],[394.6,121],[374.6,121],[350,118],[328,115]])post(x,y);
const hose=(x,y,a)=>{const E=frame(x,y,a);PROP.at(E,'F1');PROP.at(E,'F2',.95,0,-PI/2);b.sb(E,-.38,.38,-.15,.15,.0,1.35);b.sb(E,.8,1.1,-.14,.14,0,1.2)};
hose(...W(87.4,-2.6),DP.A);hose(486.8,105.6,2.4);hose(338,117.6,.2);hose(316,113.6,.2);
/* ---------- wall along the back of the ramp: red panels, two recesses ---------- */
{const p=f(0),E=frame(p[0],p[1],p[2]),len=Math.hypot(122.5,15.2)-61.6,o=.335,top=d=>{const q=E.at(d,0),v=(q[0]-DP.O[0])*Math.cos(DP.A)+(q[1]-DP.O[1])*Math.sin(DP.A);return DP.deck(v)+1},dx=x=>(516.2-x)/Math.cos(Math.atan2(15.2,122.5)),H=[[dx(473.4),2.1,.35,1.85],[dx(467.4),.8,0,2.9]];
 /* E runs west, its left (+v) is south; the outside face is at -v */const q=(m,...a)=>b.q(m,...a.map(([d,v,z])=>[...E.at(d,v),z]));
 for(const[a,c,z0,z1]of LC.pieces(len,0,3,H)){const s=Math.max(a,.2);if(c-s<.02)continue;for(let d=s;d<c-.01;d+=3){const e=Math.min(c,d+3),h=x=>z1>=3?Math.max(.6,top(x)):z1;/* above an opening the piece reaches the top */
   q('dband',[d,-o,z0],[e,-o,z0],[e,-o,h(e)],[d,-o,h(d)]);if(z1>=3)q('dband',[d,-o,h(d)],[e,-o,h(e)],[e,.05,h(e)],[d,.05,h(d)])}b.sb(E,s,c,-o,-.02,z0,Math.min(z1>=3?9:z1,Math.max(.6,top(s))))}
 for(const[c,h,z0,z1]of H){const k=.95;q('dband',[c-h,-o,z0],[c-h,k,z0],[c-h,k,z1],[c-h,-o,z1]);q('dband',[c+h,k,z0],[c+h,-o,z0],[c+h,-o,z1],[c+h,k,z1]);q('dsoff',[c-h,-o,z1],[c-h,k,z1],[c+h,k,z1],[c+h,-o,z1]);if(z0>.1)q('dcol',[c-h,-o,z0],[c+h,-o,z0],[c+h,k,z0],[c-h,k,z0]);
  q(z0>.1?'dback':'ddark',[c-h,k,z0],[c+h,k,z0],[c+h,k,z1],[c-h,k,z1]);if(z0>.1)for(let u=c-h+.7;u<c+h;u+=.7)b.b(E,'dalu',u-.025,u+.025,k-.06,k,z0,z1);b.sb(E,c-h,c+h,k,k+.15,z0,z1);b.sb(E,c-h-.15,c-h,-.1,k+.15,0,z1);b.sb(E,c+h,c+h+.15,-.1,k+.15,0,z1)}
 /* cooler, cabinet, two outdoor units with pipes */const X=(d,o1)=>E.sub(d,-o1);
 {const Z=X(dx(474.6),1);b.b(Z,'dwfan',-.45,.45,-.35,.35,.35,1.15);for(const u of[-.4,.37])for(const v of[-.3,.27])b.b(Z,'dwblk',u,u+.04,v,v+.04,0,.35);for(let z=.45;z<1.1;z+=.1)b.b(Z,'dwblk',-.4,.4,-.37,-.35,z,z+.03);b.sb(Z,-.45,.45,-.35,.35,0,1.15)}
 {const Z=X(dx(467.5),0);PROP.at(Z,'U1',0,.15);b.sb(Z,-.45,.45,-.1,.4,0,1.7)}
 for(const[x,z]of[[464.6,1.5],[463.2,1.5]]){const Z=X(dx(x),.85);PROP.at(Z,'U2',0,0,0,{h:z*.8});b.sb(Z,-.45,.45,-.17,.17,0,z);for(let i=0;i<0;i++){const a=i/14*2*PI,e=(i+1)/14*2*PI,r=.3,zc=.95,p3=(u,w)=>[...Z.at(u,-.178),w];b.q('dwfan',p3(0,zc),p3(Math.cos(a)*r,zc+Math.sin(a)*r),p3(Math.cos(e)*r,zc+Math.sin(e)*r),p3(0,zc))};}
 b.b(E,'dwblk',dx(466.4),dx(462.6),-o-.08,-o,.55,.63);
 /* covers in the paving and on the lawn */for(const[x,o1,w,l]of[[461.5,1.6,1.1,.6],[458.8,2.8,.9,.6],[441,1.3,1.2,.7],[425,1.5,.9,.6],[411,2.6,1.4,.7],[407.6,3.4,1,.7]])b.b(X(dx(x),o1),'dwlid',-w/2,w/2,-l/2,l/2,0,.022);for(const[x,y]of[[452,113],[449.6,115.6],[455.5,116.4],[431,113.4],[418,117]])PROP('U5',x,y,.4,{s:.6});/* long grating at the foot of the wall by the outdoor units */for(let i=0;i<8;i++)PROP.at(X(dx(467)+.5+i,1.75),'U3',0,0,0,{sz:1.4});}
/* south face from the red return to the tip (clip 8, 5 to 36 s): solid block, then a low recess under the band with an outdoor unit, a low window and a darker red wall */
{const zb=u=>u<72.5?0:u<76.5?1.75-(u-72.5)*.1575:u<89.5?1.12:u<96.5?1.12*(96.5-u)/7:0,q=(m,...a)=>b.q(m,...a.map(([x,v,z])=>[...F.at(x,v),z])),t=x=>Math.max(.6,DP.deck(x)+.96),o=-.09,k=1,m=MT.dband[0].clone();m.color.setRGB(.74,.52,.48);add('dwred2',m,6);
 const cut=[68.5,70.5,72.5,74.5,76.5];for(let u=79.1;u<89.6;u+=2.6)cut.push(u);cut.push(91.8,94.2,96.5);for(let u=99.4;u<119.3;u+=2.86)cut.push(Math.min(119.4,u));if(cut.at(-1)<119.4)cut.push(119.4);
 for(let i=0;i<cut.length-1;i++){const u=cut[i],e=cut[i+1],a=u<72.5?0:zb(u),c=e<=72.5?0:zb(e);q('dband',[u,o,a],[e,o,c],[e,o,t(e)],[u,o,t(u)]);q('dband',[u,o,t(u)],[e,o,t(e)],[e,.05,t(e)],[u,.05,t(u)]);if(u>=72.5&&u<96.5){q('dband',[u,k,a],[e,k,c],[e,o,c],[u,o,a]);if(u>=76.5)q('dwred2',[u,k,0],[e,k,0],[e,k,c],[u,k,a])}b.sb(F,u,e,o,.3,0,t(e))}
 q('dband',[72.5,o,0],[72.5,k,0],[72.5,k,1.75],[72.5,o,1.75]);
 /* window */q('dcol',[72.5,k-.12,0],[76.5,k-.12,0],[76.5,k-.12,.3],[72.5,k-.12,.3]);q('dcol',[72.5,k-.12,.3],[76.5,k-.12,.3],[76.5,k,.3],[72.5,k,.3]);q('dback',[72.5,k,.3],[76.5,k,.3],[76.5,k,1.12],[72.5,k,1.75]);for(const u of[72.5,75.3,76.43])b.b(F,'dcol',u,u+.07,k-.07,k,.3,zb(u+.07));b.b(F,'dcol',72.5,76.5,k-.07,k,.3,.37);
 /* outdoor unit */{const Z=F.sub(73.25,.45);PROP.at(Z,'U2',0,0,0,{h:1.05});b.sb(Z,-.42,.42,-.16,.16,0,1.05);const G=(r,n,mm,y)=>{return;for(let i=0;i<n;i++){const a=i/n*2*PI,e=(i+1)/n*2*PI,p=(x,w)=>[...Z.at(x-.06,y),w];b.q(mm,p(0,.58),p(Math.cos(a)*r,.58+Math.sin(a)*r),p(Math.cos(e)*r,.58+Math.sin(e)*r),p(0,.58))}};G(.32,18,'dwfan',-.165);G(.09,10,'dwwhite',-.17)}}
/* ---------- planting ---------- */
const tinted=(name,rows,balls,rgb,k=1)=>{if(!rows.length&&!balls.length)return;LC.leafy(rows,balls,name);const m=world.children.at(-1),q=new THREE.MeshLambertMaterial({map:m.material.map,alphaTest:.34,side:2});q.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.3,.55,.15))*vec3(${rgb.map(v=>v.toFixed(2)).join(',')}),${k.toFixed(2)});`).replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};q.customProgramCacheKey=()=>'tint'+rgb+k;q.name=name;m.material=q};
{const bed=P.BED,inP=(x,y)=>{let r=false;for(let i=0,j=bed.length-1;i<bed.length;j=i++){const a=bed[i],e=bed[j];if((a[1]>y)!==(e[1]>y)&&x<(e[0]-a[0])*(y-a[1])/(e[1]-a[1])+a[0])r=!r}return r},col=[[2.6,.95,.7],[4.6,3.7,.35],[1.5,.6,1.15],[2.6,3.1,2.3],[4.6,3.7,.35],[1.5,.6,1.15]],R=col.map(()=>[]),an=-.62,cx=Math.cos(an),sx=Math.sin(an);lay(triPoly(bed),fm(T.dirt,{color:0x8f7258}),-80.43,3,'bed');
 for(let s=-22;s<34;s+=.62){const k=((Math.floor((s+22)/3.1))%6+6)%6;let a=null;for(let t=-22;t<=22;t+=.35){const x=386-s*sx+t*cx,y=116+s*cx+t*sx,h=inP(x,y);if(h&&!a)a=[x,y];if((!h||t>21.6)&&a){const e=[x-.35*cx,y-.35*sx];if(Math.hypot(e[0]-a[0],e[1]-a[1])>.6)R[k].push([a,e,k===3?.22:.3,.66]);a=null}}}
 R.forEach((r,i)=>tinted('striped bed '+i,r,[],col[i],.92))}
/* round clipped tree on the lawn, slim one beside it */
{const t=(x,y,h,r)=>{b.cyl(F0,'dcol',x,y,.17,.13,0,h,9);b.sb(F0,x-.2,x+.2,y-.2,y+.2,0,h);const o=[[x,y,h+r*.78,r*.8]];for(let i=0;i<9;i++){const a=i*2.4,z=1-(i+.5)/4.5,k=Math.sqrt(1-z*z);o.push([x+Math.cos(a)*k*r*.62,y+Math.sin(a)*k*r*.62,h+r*.8+z*r*.62,r*.45])}return o};tinted('round tree',[],[...t(331,126,2.3,3),...t(322,122,2.1,2.1)],[1.35,1.75,.8],.6)}
b.done().put(root,W0,{n:'walks by the ramp'});
pl('DoAA pathway under the trees',W0,W(38,-7.5),W(110,-7));pl('Walk behind CSED, towards the health centre',W0,out(33,2.6),out(100,2.6));pl('Striped flower bed behind CSED',W0,[398,117.5],[384,124]);};
