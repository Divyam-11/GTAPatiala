/* Tall gate between the library and G Block with the plaza round it, and the road from the main gate to Hostels O and D with its new lanes (December 2026).
   Metres, x east, y north, z up.
   Sources
     Tall gate: vlog of 3 December 2026, 285-297 s (youtube.com/watch?v=sS7wh7-IDZY: board-marked concrete blades, flat steel lattice roof, red library wall behind, white bollards on a chain, pale pavers, grass
       strip and tree); vlog of about June 2026, 606-692 s (youtube.com/watch?v=YfhOeOSlLbQ: red plaza below the library with yellow tactile line and stone bed, bollard row across its east end, ground
       under the roof, pale stone walk along the south side, round bollards, sandy tree bank, grey paver road round a planted oval).
     Its position is worked out from the camera line of the December vlog against the library's south wall (about 2 m accuracy); the satellite view still shows the old roundabout there.
     Hostel road: the line is OpenStreetMap's. Its new lanes are NOT seen on any clip found; they are drawn by comparison with the finished part of the same road (vlogs of 25 December 2026,
       youtube.com/watch?v=FQD9InWXQLs, and June 2026, 182-262 s: red track with white lines, planted bed, ochre walk with a yellow strip along one edge, bollards at crossings).
     Junction with the SBI road: drone clip of about 20 December 2026 (youtube.com/shorts/AkDQGztwJKI: islands with striped kerbs and two-armed lamps, zebra crossings, white lines).
     Hostel yards: vlog of November 2026, 46-82 s (youtube.com/watch?v=FU22TpQplws: pale interlocking pavers, striped kerbs, clipped hedge, steel benches, tall lamp); lawns and drives of Hostels O and D: 2026 satellite view.
   Estimated: gate height (about 11 m) and member sizes, number of blades (two rows of four), all widths on the hostel road. */
(()=>{
const{mk,RC}=window.HOSTELS_PLAN,G=window.GROUNDS_PLAN,n=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const T=mk([376.4,-66.1],.121),at=G.at;/* frame of the roof: u along the library road, v north */
const O={t0:5.05,t1:8.45,w0:8.6,w1:10.5,w2:11.1,hw:3.2};/* hostel road, metres north of the centre line */
window.AVENUE_PLAN={T,O,ROOF:[22.9,8.3],US:[-20.5,-12.3,-4.1,4.1,12.3,20.5],VS:[-4.7,4.7],ISLE:[T.at(-1.5,-16.4),3.8,2.6],keep:[],pave:[],clear:[],trees:[],shrubs:[],
 patch(C){const R=C.roads,LN=window.LANES_PLAN,q=LN.q,find=(x,y,X,Y,k='service')=>R.find(r=>r.k===k&&r.p.some(p=>n(p,[x,y])<1.2)&&r.p.some(p=>n(p,[X,Y])<1.2)),cut=(L,x)=>{const i=L.findIndex((p,i)=>i&&(L[i-1][0]-x)*(p[0]-x)<=0),a=L[i-1],b=L[i],t=(x-a[0])/(b[0]-a[0]);return[i,[x,a[1]+(b[1]-a[1])*t]]};
  /* ---------- tall gate: the old roundabout goes, cars turn east of the roof ---------- */
  {const i=R.findIndex(r=>r.k==='service'&&n(r.p[0],r.p.at(-1))<.5&&r.p.some(p=>n(p,[382.2,-53.1])<1.2));if(i>=0)R.splice(i,1);else console.warn('roundabout not found')}
  const sb=LN.SB;sb.p=[...sb.p.slice(0,sb.p.findIndex(p=>n(p,[386.5,-91.1])<1.5)+1),T.at(8.2,-15.5)];
  const nl=R.find(r=>r.own&&r.w===7&&n(r.p[0],LN.N[0])<1);{const[i,p]=cut(nl.p,273);const rest=nl.p.slice(i);nl.p=[...nl.p.slice(0,i),p];R.push({k:'footway',w:5,own:1,nl:1,p:[p,...rest]})}
  /* paver square south of the gate, where cars turn; no road past the gate any more (user's clip 41, 28 December 2026) */
  this.DRIVE=[at(19.2,-9.9),T.at(-2,-23.6),T.at(-13.6,-23.6),T.at(-13.6,-9.58),T.at(11.7,-9.58),T.at(11.7,-20.4),at(19.2,-3.9)];
  this.FORE=[];{const a=[],b=[];for(const x of[336,340,344,349.6]){a.push(q(x,-3.7));b.unshift(q(x,8.8))}this.FORE=[...a,...b]}
  /* ---------- hostel road ---------- */
  const ga=LN.GA,[i,p]=cut(ga.p,414.7),west=ga.p.slice(i).filter(z=>z[0]<414.6);ga.p=[...ga.p.slice(0,i),[414.7,-313.2]];void p;
  const r=this.W={k:'service',w:6.4,own:1,nl:1,p:[[414.7,-313.2],...west].reverse().map(z=>[...z])};R.push(r);const g=this.g=RoadCurves.curve(r.p,14),D=this.D=x=>{let a=0,b=g.len;for(let i=0;i<40;i++){const m=(a+b)/2;g(m)[0]<x?a=m:b=m}return a};
  this.d0=D(-585);this.d1=D(403);const line=(o,X=[])=>{const l=[];for(let d=this.d0;d<this.d1;d+=9)l.push(g(d,o).slice(0,2));l.push(g(this.d1,o).slice(0,2));return l};
  const wd=R.filter(z=>z.k==='service'&&z.p.some(p=>n(p,[-593.3,-444.8])<1)&&z!==r)[0],end=[-594.5,-431.8],near=LN.WK.flatMap(w=>[w.r.p[0],w.r.p.at(-1)]).sort((a,b)=>n(a,[412,-303])-n(b,[412,-303]))[0];void wd;
  const tr=this.TR={k:'cycleway',w:3.4,own:1,p:[end,...line((O.t0+O.t1)/2),[420.8,-305.4]]},wk=this.WK={k:'footway',w:2.5,own:1,walk:'ochre',p:[[...end],...line((O.w0+O.w2)/2),[...near]]};R.push(tr,wk);
  /* side roads and paths share a point with both lanes, so that people can change over */
  const X=(a,b,c,d)=>{const r1=[b[0]-a[0],b[1]-a[1]],s=[d[0]-c[0],d[1]-c[1]],k=r1[0]*s[1]-r1[1]*s[0];if(Math.abs(k)<1e-9)return null;const t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/k,u=((c[0]-a[0])*r1[1]-(c[1]-a[1])*r1[0])/k;return t>.001&&t<.999&&u>.001&&u<.999?[a[0]+r1[0]*t,a[1]+r1[1]*t]:null};this.side=[];
  for(const z of R){if(z===r||z===tr||z===wk||z.redrawn||z.k==='track')continue;let hit=0;for(const l of[tr,wk])for(let i=1;i<z.p.length;i++)for(let j=1;j<l.p.length;j++){const c=X(z.p[i-1],z.p[i],l.p[j-1],l.p[j]);if(c){z.p.splice(i,0,c);l.p.splice(j,0,[...c]);hit=1;j++}}if(hit)this.side.push(z)}
  /* hostel drives: pale pavers with striped kerbs */
  this.HD=R.filter(z=>z.k==='service'&&!z.own&&z.p.some(p=>p[1]<-300&&p[0]<190)&&!z.p.some(p=>p[1]>-262&&p[0]<0)&&z.p.every(p=>p[0]<200&&p[0]>-612&&p[1]<-215&&p[1]>-452));for(const z of this.HD){z.own=1;z.nl=1}
  this.LAWN=[[[-370.4,-400.8],[-316.6,-394.6],[-317.2,-386.4],[-370.4,-386.4]],[[-588.6,-430.9],[-531.6,-423.8],[-532.2,-416.3],[-589.4,-423.3]]];
  const strip=(o0,o1)=>{const o=[];for(let d=0;d<g.len-1;d+=26){const l=[],q=[];for(let e=d;e<=Math.min(g.len,d+27);e+=3){l.push(g(e,o0).slice(0,2));q.unshift(g(e,o1).slice(0,2))}o.push([...l,...q])}return o};
  this.LAND=[[[402,-301.9],[410.4,-301.9],[411.4,-309.9],[402.3,-311.3]],[[416.7,-303.6],[419,-303.4],[418.9,-305.1],[421.6,-307.2],[423.6,-306.9],[423.6,-309.1],[417.2,-310]]];
  this.pave=[...this.LAND,this.DRIVE,this.FORE,...strip(-3.3,11.3)];this.keep=[...T.P?[]:[]];for(const u of this.US)for(const v of this.VS)this.keep.push(T.P(RC(u-.6,u+.6,v-1.7,v+1.7)));
  this.clear=[...strip(-5.4,14.6),[[336,-24],[412,-14],[412,-92],[362,-92],[359,-56],[336,-40]],...this.LAWN];
  const segD=(p,a,c)=>{const dx=c[0]-a[0],dy=c[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)},inp=(x,y,P)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r},free=(p,m)=>!R.some(z=>!z.redrawn&&z.p.some((a,i)=>i&&segD(p,z.p[i-1],a)<z.w/2+m))&&!C.buildings.some(b=>inp(p[0],p[1],b.o)||b.o.some((a,i)=>segD(p,a,b.o[(i+1)%b.o.length])<2.6)),inside=p=>inp(p[0],p[1],C.boundary)&&!C.boundary.some((a,i)=>segD(p,a,C.boundary[(i+1)%C.boundary.length])<1);this.free=free;
  const T1=[];for(let d=6,i=0;d<g.len-22;d+=9.4,i++){for(const[o,k,t]of[[-4.7,.52,i%3?1:0],[13.4+(i%3)*.5,.6,i%4===3?1:i%7===2?2:0]]){if(o>0&&i%5===4)continue;const p=g(d+(o>0?3:0),o).slice(0,2);if(free(p,.9)&&inside(p)&&!this.LAWN.some(L=>inp(p[0],p[1],L)))T1.push([...p,k+(i%5)*.03,t])}}
  this.trees=[...T1,[...this.ISLE[0],.6,2],[...q(343,7),.5,0],[...q(347,7),.46,0]];
  return this}};
})();

/* called from lanes.js, with that file's tools, before its surfaces are laid */
window.AVENUE_LANES=L=>{const P=window.AVENUE_PLAN,{O,g,D,W,TR,WK}=P,{strip,track,walk,kerb,top,floor,board,bollard,spans,meets,marks,slope,tall,PA,RAMP,H,b,F0,triPoly,FN,hs,LC,frame}=L,G=window.GROUNDS_PLAN,self=[W,TR,WK],hw=O.hw;
/* carriageway: white lines at both edges and down the middle, striped kerbs, sandy verge on the forest side */
strip('asph',g,0,g.len,-hw,hw);strip('sand',g,0,g.len,-hw-1.5,-hw);const wide=[D(377),D(412)];strip('asph',g,...wide,-4.55,-hw);
for(const[s,t]of spans(1,wide[0],d=>!meets(g(d,-hw-.3),self,.2)))kerb('bw',g,s,t,-hw-.18,-hw,.18);for(const[s,t]of spans(...wide,d=>!meets(g(d,-4.8),self,.2)))kerb('bw',g,s,t,-4.73,-4.55,.18);
/* planted bed, red track, ochre walk: down to the ground wherever a road or path crosses */
const rows=[],balls=[],S=spans(P.d0,P.d1,d=>[3.4,4.4,5.4,6.8,8.2,9.8,11].every(o=>!meets(g(d,o),self,.75,1)),9);let c=P.d0;
for(const[s,t]of[...S,[P.d1,P.d1]]){if(s-c>.4)strip('brick',g,c,s,hw,O.w2+.15,1.5);c=t}
for(const[s,t]of S){kerb('bw',g,s,t,hw,hw+.18,.18);board('bw',g,s,hw+.18,O.t0-.12,.18,1);board('bw',g,t,hw+.18,O.t0-.12,.18,-1);top('soil',g,s+.12,t-.12,hw+.18,O.t0-.12,()=>.1);floor(g,s,t,hw,O.t0-.12,.16,0);
 kerb('cream',g,s,t,O.t0-.12,O.t0,.16);track(g,s,t,O.t0,O.t1);const z=slope(s,t);for(const[p,q]of[[s,s+RAMP],[t-RAMP,t]])top('cream',g,p,q,O.t1,O.w0,z);kerb('cream',g,s+RAMP,t-RAMP,O.t1,O.w0,H+.004);
 walk(g,s,t,O.w0,O.w1,'ochre');const k=[s+RAMP,t-RAMP];top('tact',g,s,t,O.w1,O.w1+.3,z,k);top('brown',g,s,t,O.w1+.3,O.w2,z,k);kerb('cream',g,s+RAMP,t-RAMP,O.w2,O.w2+.15,.16);floor(g,s,t,O.t0-.12,O.w2+.15);
 for(const[d,e]of[[s,1],[t,-1]])for(const o of[5.4,6.75,8.1,9.15,10.6])bollard(...g(d-e*.5,o).slice(0,2));
 for(let d=s+1.2;d<t-6.4;d+=8.8){rows.push([g(d,4.1).slice(0,2),g(d+5.2,4.1).slice(0,2),.7,.6+hs()*.2]);const p=g(d+7,4.05);balls.push([p[0],p[1],.36,.38])}
 for(let d=s+(t-s<24?(t-s)/2:7);d<t-4;d+=31){const p=g(d,4.1);tall(p[0],p[1],p[2]+Math.PI/2)}}
/* zebra crossings where the side roads come in */
const exclude=[],zeb=d=>{exclude.push([d-.45,d+3.25]);for(let o=-hw+.35;o+.5<=hw-.16;o+=.95)strip('white',g,d,d+2.8,o,o+.5)};P.zeb=[];for(const z of P.side){if(z.k!=='service')continue;let m=1e9,e=0;for(const p of z.p)for(let d=2;d<g.len-6;d+=1.5){const q=g(d,4),h=Math.hypot(q[0]-p[0],q[1]-p[1]);if(h<m){m=h;e=d}}if(m<9&&e>P.d0+6&&e<P.d1-40&&P.zeb.every(v=>Math.abs(v-e)>24)){P.zeb.push(e);zeb(e+z.w/2+1.2)}}
/* islands before the SBI junction */
for(const[x0,x1]of[[381,387.4],[395.6,402.4]]){const a=D(x0),e=D(x1);kerb('bw',g,a,e,-1.2,-1.02,.2);kerb('bw',g,a,e,-.08,.1,.2);board('bw',g,a,-1.02,-.08,.2,1);board('bw',g,e,-1.02,-.08,.2,-1);top('grass',g,a+.12,e-.12,-1.02,-.08,()=>.17);floor(g,a,e,-1.2,.1,.2,0);const p=g((a+e)/2,-.55);tall(p[0],p[1],p[2]+Math.PI/2);for(let k=0;k<3;k++){const q=g(a+1+k*(k===1?1.4:2.2),-.55);balls.push([q[0],q[1],.4,.3])}}
{const d=D(390);exclude.push([D(380),D(403)]);for(let o=-4.2;o+.5<=hw-.16;o+=.95)strip('white',g,d,d+2.8,o,o+.5);
 marks(g,2,g.len-6,-hw+.22,hw-.22,self,{only:[[0,wide[0]]],exclude});
 for(const [a,e] of spans(wide[0]+1,wide[1]-4,t=>(t<d-.45||t>d+3.25)&&!meets(g(t,-4.33),self,.45,1),1.5))
   strip('white',g,a,e,-4.4,-4.26);
}
/* at the SBI road: paved landings on both sides and a zebra between the two ends of the lanes; the road narrows evenly to its old width */
for(const Q of P.LAND)PA.brick.push(...triPoly(Q,[]));{const f=G.along([[411.9,-306.6],[416.9,-306]]);for(let d=.3;d<4.6;d+=.95)strip('white',f,d,d+.5,-1.4,1.4,1)}PA.asph.push(...triPoly([g(wide[1]-.2,-4.55).slice(0,2),[419.5,-315.6],g(wide[1]-.2,-2.6).slice(0,2)],[]));
/* hostel drives and yards; no kerb where a forecourt joins the drive */
const yard=window.HOSTELS_PLAN.pave,inP=(p,Q)=>{let r=false;for(let i=0,j=Q.length-1;i<Q.length;j=i++){const a=Q[i],e=Q[j];if((a[1]>p[1])!==(e[1]>p[1])&&p[0]<(e[0]-a[0])*(p[1]-a[1])/(e[1]-a[1])+a[0])r=!r}return r},court=p=>yard.some(Q=>inP(p,Q));
for(const z of P.HD){const f=G.along(z.p),h=z.w/2+.25;strip('hpav',f,0,f.len,-h,h,2);for(const s of[-1,1])for(const[a,e]of spans(.5,f.len-.5,d=>!meets(f(d,s*(h+.1)),[z],.25,1)&&!L.blocked(f(d,s*(h+.1)))&&!court(f(d,s*(h+.1)))&&!court(f(d,s*(h+1.4))),2.5))kerb('bw',f,a,e,s>0?h:-h-.16,s>0?h+.16:-h,.16)}
/* front lawns with a clipped hedge, steel benches and a tall lamp */
for(const Q of P.LAWN){PA.lawn2.push(...triPoly(Q,[]));Q.forEach((a,i)=>{const e=Q[(i+1)%Q.length],l=Math.hypot(e[0]-a[0],e[1]-a[1]),f=G.along([a,e]);kerb('bw',f,.4,l-.4,-.16,0,.16);if(l>20)for(let d=3;d<l-8;d+=9.5)rows.push([f(d,.85).slice(0,2),f(d+7.4,.85).slice(0,2),.8,.62])});
 const[a,,,e]=Q,top2=G.along([Q[3],Q[2]]);for(let d=9;d<top2.len-4;d+=13){const p=top2(d,1.1),E=frame(p[0],p[1],p[2]);b.b(E,'hsteel',-.9,.9,-.24,.24,.42,.46);b.b(E,'hsteel',-.9,.9,-.28,-.24,.5,.92);for(const u of[-.75,.7])b.b(E,'hblk',u,u+.05,-.2,.2,0,.42);b.sb(E,-.9,.9,-.28,.24,0,.5)}void a;void e;const m=Q.reduce((s,p)=>[s[0]+p[0]/4,s[1]+p[1]/4],[0,0]);tall(m[0],m[1],0);for(let k=0;k<7;k++)balls.push([m[0]+(k-3)*6.2+1.4,m[1]+(k-3)*.8,.5,.5])}
LC.leafy(rows,balls,'hostel road beds')};

window.AVENUE=ctx=>{const P=window.AVENUE_PLAN,{THREE,LC,C,T:TX,flat,triPoly,tex,canvas,world}=ctx,U=LC.hk,{B,MT,frame,RC,FN,pl}=U,G=window.GROUNDS_PLAN,LN=window.LANES_PLAN,PI=Math.PI,H2=PI/2,E=frame(P.T.O[0],P.T.O[1],P.T.A),F0=frame(0,0,0),b=new B();
const root=new THREE.Group();root.name='tall gate';world.add(root);let seed=91;const hs=()=>(seed=seed*16807%2147483647)/2147483647,S=o=>new THREE.MeshStandardMaterial({roughness:.9,...o}),add=(k,m,s=1)=>{m.name='av '+k;MT[k]=[m,s]};
const pic=(w,h,f)=>{const[c,g]=canvas(w,h);f(g,w,h);const t=tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t},grit=(g,w,h,k,al)=>{for(let i=0;i<k;i++){g.globalAlpha=al*hs();g.fillStyle=hs()<.5?'#000':'#fff';g.fillRect(hs()*w,hs()*h,1+hs()*2,1+hs()*2)}g.globalAlpha=1};
/* board-marked concrete: narrow level boards, each a little different, with a grain and a dark joint */
/* cast in three lifts against upright boards; rain stains below each joint */
add('avc',S({color:0xffe6cf,map:pic(2048,2048,(g,w,h)=>{g.fillStyle='#b3a594';g.fillRect(0,0,w,h);for(let x=0;x<w;){const l=28+hs()*12;for(let j=0;j<3;j++){const k=(hs()-.5)*9;g.fillStyle=`rgb(${179+k|0},${165+k|0},${147+k*.9|0})`;g.fillRect(x,j*h/3,l+1,h/3+1)}g.fillStyle=`rgba(84,72,58,${.12+hs()*.3})`;g.fillRect(x,0,1.6,h);x+=l}
 for(let i=0;i<90;i++){const x=hs()*w,y=hs()*h,r=40+hs()*190,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,hs()<.5?'rgba(110,88,68,.16)':'rgba(236,226,210,.16)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
 for(const j of[1,2]){const y=j*h/3;for(let x=0;x<w;x+=6){const d=8+hs()*16;g.fillStyle=`rgba(86,72,60,${.3+hs()*.35})`;g.fillRect(x,y-d/2,6,d);if(hs()<.16){const L=60+hs()*300,q=g.createLinearGradient(0,y,0,y+L);q.addColorStop(0,'rgba(92,76,62,.3)');q.addColorStop(1,'rgba(92,76,62,0)');g.fillStyle=q;g.fillRect(x,y,4+hs()*14,L)}}}
 {const q=g.createLinearGradient(0,0,0,h*.1);q.addColorStop(0,'rgba(80,68,58,.42)');q.addColorStop(1,'rgba(80,68,58,0)');g.fillStyle=q;g.fillRect(0,0,w,h*.1);const r=g.createLinearGradient(0,h,0,h*.95);r.addColorStop(0,'rgba(80,68,58,.3)');r.addColorStop(1,'rgba(80,68,58,0)');g.fillStyle=r;g.fillRect(0,h*.95,w,h*.05)}grit(g,w,h,16000,.13)})}),9.3);add('avf',S({color:0x34373a,roughness:.8}));
add('avs',S({color:0x8d8f8e,roughness:.7,metalness:.1}));add('avg',S({color:0x6b6e6e,roughness:.7,metalness:.1}));add('avk',S({color:0xd8d4c8}));add('avb',S({color:0xeceae2,roughness:.6}));add('avr',S({color:0xb3261f,roughness:.5}));add('avst',S({color:0xb7ad9b}));
const bar=(p,q,w,m)=>{const a=[...E.at(p[0],p[1]),p[2]],c=[...E.at(q[0],q[1]),q[2]],d=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],l=Math.hypot(...d),u=d.map(v=>v/l),s0=Math.abs(u[2])>.95?[1,0,0]:[-u[1],u[0],0],k=Math.hypot(...s0),s=s0.map(v=>v/k*w),t=[u[1]*s[2]-u[2]*s[1],u[2]*s[0]-u[0]*s[2],u[0]*s[1]-u[1]*s[0]],X=(o,i,j)=>[o[0]+s[0]*i+t[0]*j,o[1]+s[1]*i+t[1]*j,o[2]+s[2]*i+t[2]*j],R=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){const g=R[i],h=R[(i+1)%4];b.q(m,X(a,...h),X(a,...g),X(c,...g),X(c,...h))}};

/* ================================================== blades and lattice roof ================================================== */
const Z0=9.72,Z1=11.1,[RU,RV]=P.ROOF;
/* cast blades 2.9 m long, 0.45 thick, 9.3 high, three lifts with dark joints; three steel feet each (measured from clip 41 with data/vlog/fit41.py) */
P.VS.forEach(v=>P.US.forEach(u=>{const h=9.3,w=.23,l=1.45;b.b(E,'avc',u-w,u+w,v-l,v+l,0,h);b.sb(E,u-w,u+w,v-l,v+l,0,Z1);
 for(const s of[-1,0,1]){b.b(E,'avf',u-.13,u+.13,v+s*.95-.13,v+s*.95+.13,h,h+.05);b.cyl(E,'avf',u,v+s*.95,.075,.075,h,Z0-.12,8);b.b(E,'avf',u-.17,u+.17,v+s*.95-.17,v+s*.95+.17,Z0-.14,Z0-.06)}
 for(const s of[-1,1]){const x=u+s*w;b.b(E,'avf',Math.min(x,x+s*.07),Math.max(x,x+s*.07),v+.9,v+1.05,.05,.2)}}));
{const nu=28,nv=10,du=2*RU/nu,dv=2*RV/nv,lo=(i,j)=>[-RU+i*du,-RV+j*dv,Z0],hi=(i,j)=>[-RU+(i+.5)*du,-RV+(j+.5)*dv,Z1],w=.042;
 for(let j=0;j<=nv;j++)bar(lo(0,j),lo(nu,j),w,'avf');for(let i=0;i<=nu;i++)bar(lo(i,0),lo(i,nv),w,'avf');for(let j=0;j<nv;j++)bar(hi(0,j),hi(nu-1,j),w,'avf');for(let i=0;i<nu;i++)bar(hi(i,0),hi(i,nv-1),w,'avf');
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)for(const[a,c]of[[0,0],[1,0],[0,1],[1,1]])bar(hi(i,j),lo(i+a,j+c),.033,'avf');
 for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=lo(i,j);b.b(E,'avf',p[0]-.08,p[0]+.08,p[1]-.08,p[1]+.08,Z0-.08,Z0+.08);if(i<nu&&j<nv){const q=hi(i,j);b.b(E,'avf',q[0]-.08,q[0]+.08,q[1]-.08,q[1]+.08,Z1-.08,Z1+.08)}}
 for(const u of[-16.4,-8.2,0,8.2,16.4])for(const v of[-4.7,4.7]){b.b(E,'avf',u-.3,u+.3,v-.12,v+.12,Z0-.2,Z0-.1);b.b(E,'hlamp',u-.26,u+.26,v-.09,v+.09,Z0-.22,Z0-.2)}b.sb(E,-RU,RU,-RV,RV,Z0-.05,Z1+.05);LC.grLamps.push([...E.at(-8.2,0),0],[...E.at(8.2,0),0])}

/* ================================================== ground ================================================== */
const M=(name,o)=>Object.assign(S(o),{name}),blk=(base,j,nx,ny,d=16)=>pic(512,512,g=>{g.fillStyle=j;g.fillRect(0,0,512,512);const w=512/nx,h=512/ny;for(let r=0;r<ny;r++)for(let i=-1;i<nx;i++){const c=base[hs()*base.length|0],k=(hs()-.5)*d,x=(i+(r&1)*.5)*w;g.fillStyle=`rgb(${c.map(v=>v+k|0)})`;g.fillRect(x+1.5,r*h+1.5,w-3,h-3);if(i<0&&r&1)g.fillRect(x+513.5,r*h+1.5,w-3,h-3)}grit(g,512,512,8000,.15)});
const FL={grey:[M('av grey pavers',{map:blk([[158,154,146],[146,143,136],[170,166,157]],'#76736b',8,16)}),-80.19,1.8],red:[M('av red pavers',{map:blk([[172,92,74],[158,82,66],[184,104,84]],'#74402f',8,16)}),-80.185,1.8],agg:[M('av aggregate',{map:pic(512,512,g=>{g.fillStyle='#a8674e';g.fillRect(0,0,512,512);for(let i=0;i<9000;i++){g.fillStyle=['#c58a6d','#8d5340','#d9b79c','#6f4536','#b57558'][i%5];g.beginPath();g.arc(hs()*512,hs()*512,1+hs()*2.4,0,7);g.fill()}g.strokeStyle='rgba(70,44,34,.6)';g.lineWidth=3;g.strokeRect(0,0,512,512)})}),-80.18,4],slab:[M('av stone slabs',{map:blk([[204,196,178],[194,185,166],[213,206,190]],'#8f8772',4,6)}),-80.17,3],band:[M('av grey band',{color:0x9b9a94}),-80.175,1],yel:[M('av tactile',{map:pic(256,256,g=>{g.fillStyle='#d3a63c';g.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle='#ecca6c';g.beginPath();g.arc(i*32+16,j*32+16,9,0,7);g.fill();g.strokeStyle='#97751f';g.lineWidth=1.6;g.stroke()}})}),-80.16,.8],stone:[M('av river stones',{map:pic(512,512,g=>{g.fillStyle='#6f6a60';g.fillRect(0,0,512,512);for(let i=0;i<1500;i++){const k=130+hs()*95;g.fillStyle=`rgb(${k|0},${k*.96|0},${k*.88|0})`;g.beginPath();g.ellipse(hs()*512,hs()*512,6+hs()*9,5+hs()*6,hs()*3,0,7);g.fill()}})}),-80.17,2],sand:[M('av sandy bank',{map:TX.dirt,color:0xe2d2b0}),-80.165,5]},PA=Object.fromEntries(Object.keys(FL).map(k=>[k,[]]));Object.assign(LC.scan,{'av sandy bank':['soil',{abs:1}]});
const poly=(k,Q)=>PA[k].push(...triPoly(Q,[])),q=LN.q,run=(k,x0,x1,o0,o1)=>{for(let x=x0;x<x1-.01;x+=4){const y=Math.min(x1,x+4);poly(k,[q(x,o0),q(y,o0),q(y,o1),q(x,o1)])}};
poly('grey',P.DRIVE);
/* library forecourt: red pavers, grey cross bands, yellow line, stone bed with a drain along the wall */
run('red',336,349.6,-3.7,8.8);for(let x=338;x<349;x+=6)poly('band',[q(x,-3.7),q(x+.45,-3.7),q(x+.45,8.8),q(x,8.8)]);run('yel',337,349.6,3.6,3.95);run('stone',336,349.6,8.95,10.7);run('band',336,349.6,8.6,8.95);
const col=(x,y,h=.95)=>{b.cyl(F0,'avb',x,y,.12,.115,0,h-.04,14);b.cyl(F0,'avb',x,y,.115,.06,h-.04,h,14);b.sb(F0,x-.12,x+.12,y-.12,y+.12,0,h)};
const kerbRing=(L,z=.16,m='avk')=>L.forEach((a,i)=>{const c=L[(i+1)%L.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]),K=frame(a[0],a[1],Math.atan2(c[1]-a[1],c[0]-a[0]));b.kb(K,m,-.06,l+.06,-.08,.08,0,z)});
/* planted oval in the paver road */
{const[[x,y],rx,ry]=P.ISLE,g=[...Array(24)].map((_,i)=>[x+Math.cos(i/12*PI)*rx,y+Math.sin(i/12*PI)*ry]);poly('sand',g);kerbRing(g,.22,'avb');b.so(F0,g,0,.24);LC.leafy([],[[x-.9,y+1.9,.5,.5],[x+.8,y+2.2,.42,.45],[x+1.9,y-.9,.4,.42],[x-1.9,y-1,.4,.42],[x+.1,y-1.5,.36,.36],[x-2.2,y+.5,.36,.36]],'oval planting');world.children.at(-1).material=LC.gk.hedgeM.clone();world.children.at(-1).material.color.setRGB(1.9,1.8,.5)}
/* "only bicycle" board at the start of the red track */{const[x,y]=G.at(17.6,-2.6),K=frame(x,y,G.TA+H2);b.b(K,'hblk',-.03,.03,-.03,.03,0,2.3);U.label(root,K,0,-.05,2,.62,.62,U.words('#7a1f2a','#fff',['ONLY',.3,.26],['BICYCLE',.62,.24]));U.label(root,K.sub(0,0,PI),0,-.05,2,.62,.62,U.words('#7a1f2a','#fff',['ONLY',.3,.26],['BICYCLE',.62,.24]));b.sb(K,-.05,.05,-.05,.05,0,2.3)}
const cw=Q=>{for(let i=0;i<Q.length;i+=3){const[a,c,d]=[Q[i],Q[i+1],Q[i+2]];if((c[0]-a[0])*(d[1]-a[1])-(c[1]-a[1])*(d[0]-a[0])<0){Q[i+1]=d;Q[i+2]=c}}return Q};for(const k in FL)if(PA[k].length)flat(cw(PA[k]),...FL[k]);
b.done().put(root,window.HOSTELS_PLAN.mk([0,0],0),{n:'tall gate'});
const W=F0,g=P.g,D=P.D;pl('Tall gate between library and G Block',W,E.at(8.2,-14),E.at(6,0));pl('Under the tall gate',W,E.at(8.2,24),E.at(8.2,0));pl('Road to Hostel O',W,g(D(-296),7).slice(0,2),g(D(-330),7).slice(0,2));pl('Road to Hostel D',W,g(D(-505),7).slice(0,2),g(D(-545),7).slice(0,2));pl('Hostel road: SBI junction',W,g(D(374),9.6).slice(0,2),g(D(396),0).slice(0,2));
};
