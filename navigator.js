// Local metre coordinates: east, north. The map is drawn heading-up.
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function roadNetwork(roads,blocked){
  // Sample the curved paths and join crossings, including junctions where
  // the source polylines don't share a vertex.
  const nodes=[],cells=new Map();
  const link=(a,b,d)=>{a.edges.push([b,d]);b.edges.push([a,d])};
  for(const path of roads){
    let prev;
    for(let i=1;i<path.length;i++){
      const [x,y]=path[i-1],dx=path[i][0]-x,dy=path[i][1]-y;
      const count=Math.max(1,Math.ceil(Math.hypot(dx,dy)/3));
      for(let j=i===1?0:1;j<=count;j++){
        const p={x:x+dx*j/count,y:y+dy*j/count,edges:[],path};
        if(blocked(p.x,p.y)){prev=null;continue}
        const u=Math.floor(p.x/3),v=Math.floor(p.y/3),id=u*4096+v;
        if(prev)link(prev,p,distance(prev,p));
        for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
          for(const q of cells.get(id+4096*a+b)||[]){
            if(q.path===path)continue;
            const d=distance(p,q);
            if(d<2.6)link(p,q,d);
          }
        }
        if(!cells.has(id))cells.set(id,[]);
        cells.get(id).push(p);nodes.push(p);prev=p;
      }
    }
  }
  // Solve from the destination once. Each frame can then pick up a new
  // route from the player's current position without another full search.
  function target(goal){
    const heap=[];
    function update(p,d,next){
      p.cost=d;p.next=next;
      let i=heap.length;
      while(i>0){
        const parent=(i-1)>>1;
        if(heap[parent].d<=d)break;
        heap[i]=heap[parent];i=parent;
      }
      heap[i]={p,d};
    }
    for(const p of nodes){p.cost=Infinity;p.next=null}
    let radius=Infinity;
    for(const p of nodes)radius=Math.min(radius,distance(p,goal));
    for(const p of nodes){
      const d=distance(p,goal);
      if(d<radius+10)update(p,d*3,null);
    }
    while(heap.length){
      const {p,d}=heap[0],last=heap.pop();
      if(heap.length){
        let i=0;
        while(2*i+1<heap.length){
          let j=2*i+1;
          if(heap[j+1]?.d<heap[j].d)j++;
          if(last.d<=heap[j].d)break;
          heap[i]=heap[j];i=j;
        }
        heap[i]=last;
      }
      if(d!==p.cost)continue;
      for(const [q,len] of p.edges)if(q.cost>d+len)update(q,d+len,p);
    }
  }
  function route(start,goal){
    const direct=distance(start,goal);
    if(direct<10)return [goal];
    let best=Infinity,join;
    for(const p of nodes){
      if(!Number.isFinite(p.cost))continue;
      const score=p.cost+3*Math.sqrt((start.x-p.x)**2+(start.y-p.y)**2);
      if(score<best){best=score;join=p}
    }
    if(!join||distance(join,start)>Math.min(65,direct*.8))return [goal];
    const out=[];
    for(let q=join;q;q=q.next)out.push(q);
    out.push(goal);
    return out;
  }
  return {target,route};
}
export function navigation({C,me,RoadCurves,plan,blocked}){
  const map=document.querySelector('#mini'),canvas=map.querySelector('canvas'),g=canvas.getContext('2d');
  const stone=getComputedStyle(map).getPropertyValue('--stone').trim()||'#a63f28';
  const north=map.querySelector('.north'),pin=map.querySelector('.gpsPin'),readout=map.querySelector('output');
  let graph,goal,route=[],from,prevYaw,prevX,prevY,air;
  const place=(el,x,y)=>{
    el.style.left=x/6+'%';el.style.top=y/4.64+'%';
  };
  return function paint(to){
    const changed=to!==goal||air!==me.fly;
    if(!changed&&prevYaw===me.yaw&&prevX===me.x&&prevY===me.y)return;
    prevYaw=me.yaw;prevX=me.x;prevY=me.y;air=me.fly;
    if(changed){
      goal=to;from=null;
      pin.hidden=readout.hidden=!goal;
      if(goal&&!air){
        graph??=roadNetwork(C.roads.map(r=>RoadCurves.get(r.p)?.points||r.p),blocked);
        graph.target(goal);
      }
    }
    const scale=7,c=Math.cos(me.yaw),s=Math.sin(me.yaw);
    // Canvas transform origin and camera pitch match the CSS perspective.
    g.setTransform(1,0,0,1,0,0);
    g.fillStyle='#949498';g.fillRect(0,0,1320,1160);
    g.translate(660,1044);g.rotate(me.yaw);g.scale(scale/2,scale/2);
    g.drawImage(plan,-(me.x+780)*2,-(480-me.y)*2);
    const side=Math.max(Math.abs(s)/292,Math.abs(c)/224);
    place(north,300+s/side,232-c/side);
    if(!goal)return;
    if(!from||distance(me,from)>1.8){
      route=air?[goal]:graph.route(me,goal);
      from={x:me.x,y:me.y};
    }
    g.setTransform(1,0,0,1,660,1044);
    g.beginPath();g.moveTo(0,0);
    let total=0,last=me,edge=null,ex=0,ey=0;
    for(const p of route){
      total+=distance(p,last);last=p;
      const dx=p.x-me.x,dy=p.y-me.y;
      const x=(dx*c+dy*s)*scale,y=(dx*s-dy*c)*scale;
      g.lineTo(x,y);
      // Clamp the first exit to the projected viewport, including turns
      // behind the player where perspective projection would invert.
      if(!edge){
        const den=1-y*.682/720;
        const k=Math.max(den,Math.abs(x)/285,-y*.731/360,y*.731/81);
        ex=x/k;ey=y*.731/k;
        if(k>den)edge=[ex,ey];
      }
    }
    g.lineJoin=g.lineCap='round';
    for(const [w,col] of [[36,'#6b271840'],[26,'#ffead0'],[21,stone]]){
      g.lineWidth=w;g.strokeStyle=col;g.stroke();
    }
    const [px,py]=edge||[ex,ey];place(pin,300+px,371.2+py);
    readout.textContent=total>=1000?(total/1000).toFixed(2)+' km':Math.round(total)+' m';
    readout.classList.toggle('flip',px< -90&&py< -275);
  };
}
