import {art} from './wheel-art.js';
import {navigation} from './navigator.js';
import {createAtlas} from './atlas.js?v=2';
const $=s=>document.querySelector(s);
export function fieldGuide(env){
 const {dlg,wheel,me,places,key,stick,go,hud,look,useDoor}=env;
 let atlas,waypoint,selected=0;
 const game={x:0,y:0};
 const panel=$('#timePanel'),clockButton=$('#clockButton'),slider=$('#time');
 function timePanel(open){
   panel.hidden=!open;
   clockButton.setAttribute('aria-expanded',String(open));
   if(open){
     document.exitPointerLock?.();
     for(const k in key)key[k]=false;
     slider.focus({preventScroll:true});
   }else if($('#daylight').contains(document.activeElement))$('#view').focus({preventScroll:true});
 }
 clockButton.onclick=()=>timePanel(panel.hidden);
 for(const btn of document.querySelectorAll('#presetsTime button')){
   btn.onclick=()=>{
     slider.value=btn.dataset.hour;
     slider.dispatchEvent(new Event('input',{bubbles:true}));
   };
 }
 addEventListener('pointerdown',e=>{
   if(!panel.hidden&&!e.target.closest('#daylight'))timePanel(false);
 },true);
 function release(){
   timePanel(false);
   document.exitPointerLock?.();
   for(const k in key)key[k]=false;
   stick.x=stick.y=0;
   $('#stick i').style.transform='';
 }
 const paint=navigation(env);
 function navigate(){
   if(waypoint&&Math.hypot(waypoint.x-me.x,waypoint.y-me.y)<5)waypoint=null;
   paint(waypoint);
 }
 function track(){
   navigate();
   $('#thumb [data-key="Space"] span').textContent=me.fly?'Up':'Jump';
   $('#thumb [data-key="KeyC"]').hidden=!me.fly;
 }
 function travel(p){go(p);dlg.close();hud()}
 function list(query=''){
   const root=$('#list'),alias=env.alias();
   const hits=places.filter(p=>(p.n+' '+(alias[p.n]||'')).toLowerCase().includes(query.toLowerCase().trim()));
   root.replaceChildren();
   for(const indoor of [true,false]){
     const group=hits.filter(p=>!!p.in===indoor);
     if(!group.length)continue;
     const h=document.createElement('h3');h.textContent=indoor?'Go inside':'Around campus';root.append(h);
     for(const p of group){
       const b=document.createElement('button');b.textContent=p.n;b.onclick=()=>travel(p);
       b.onmouseenter=b.onfocus=()=>atlas.highlight(p);
       b.onmouseleave=b.onblur=()=>atlas.highlight(null);
       root.append(b);
     }
   }
   root.scrollTop=0;
   if(!hits.length)root.textContent='No matching places.';
   atlas.filter(query.trim()?hits:null);
 }
 function browse(show){
   $('#places').classList.toggle('folded',!show);
   $('#browse').setAttribute('aria-expanded',String(show));
   if(show)$('#q').focus();
   else{$('#q').value='';list();$('#browse').focus()}
 }
 $('#browse').onclick=()=>browse($('#places').classList.contains('folded'));
 $('#fold').onclick=()=>browse(false);
 function openMap(showList=false){
   release();dlg.showModal();$('#close').focus();
   atlas??=createAtlas(env,travel,p=>{waypoint=p;track();dlg.close()});
   $('#unpin').hidden=!waypoint;
   $('#q').value='';
   $('#places').classList.toggle('folded',!showList);
   $('#browse').setAttribute('aria-expanded',String(showList));
   atlas.open(waypoint);list();
 }
 $('#unpin').onclick=()=>{waypoint=null;track();$('#unpin').hidden=true;atlas.open(null)};
 $('#q').oninput=e=>list(e.target.value);
 $('#close').onclick=()=>dlg.close();
 for(const d of [wheel,dlg])d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]')&&document.activeElement!==$('#time'))$('#view').focus()});
 for(const b of document.querySelectorAll('#thumb button')){
   b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);key[b.dataset.key]=true};
   b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>key[b.dataset.key]=false;
 }
 const actions=[
   ['Map','M','Campus atlas',()=>openMap()],
   ['Fly','F',()=>me.fly?'Return to ground':'Explore from above',()=>$('#bFly').click()],
   ['Camera','C','Capture this view',()=>$('#saveLibrary').click()],
   ['Names','L',()=>$('#bLabels').ariaPressed==='true'?'Hide place names':'Show place names',()=>$('#bLabels').click()],
   ['Daylight','T','Change time of day',()=>timePanel(true)],
   ['Report','P','Mark a problem',()=>$('#bMark').click()],
   ['Graphics','V',()=>env.profile()?'View original lighting':'Restore lighting',env.visual],
   ['Places','S','Find a destination',()=>openMap(true)]
 ];
 const count=actions.length,step=Math.PI*2/count;
 const polar=(a,r)=>[200+r*Math.sin(a),200-r*Math.cos(a)];
 const svg=$('#dial svg');
 // A rounded annular segment with a narrow gap between adjacent actions.
 function slice(a){
   const b=a-step/2+.012,c=a+step/2-.012,r=194,t=109;
   return 'M'+polar(b+.04,r)+' A194 194 0 0 1 '+polar(c-.04,r)+
     ' Q'+polar(c,r)+' '+polar(c,r-8)+' L'+polar(c,t+4)+
     ' Q'+polar(c,t)+' '+polar(c-.037,t)+' A109 109 0 0 0 '+polar(b+.037,t)+
     ' Q'+polar(b,t)+' '+polar(b,t+4)+' L'+polar(b,r-8)+' Q'+polar(b,r)+' '+polar(b+.04,r)+'Z';
 }
 svg.innerHTML=`<defs>
   <radialGradient id="frost" gradientUnits="userSpaceOnUse" cx="200" cy="200" r="195">
     <stop offset=".55" stop-color="#151829" stop-opacity=".64"/>
     <stop offset=".96" stop-color="#bfbcc7" stop-opacity=".21"/>
     <stop offset="1" stop-color="#f6f6ff" stop-opacity=".25"/>
   </radialGradient>
   <radialGradient id="picked" gradientUnits="userSpaceOnUse" cx="200" cy="200" r="195">
     <stop offset=".55" stop-color="#342135" stop-opacity=".8"/>
     <stop offset=".77" stop-color="#ffecf5" stop-opacity=".52"/>
     <stop offset=".91" stop-color="#ff99b9" stop-opacity=".82"/>
     <stop offset="1" stop-color="#fa4b94"/>
   </radialGradient>
 </defs>`+actions.map(([name,k],i)=>{
   const a=i*step,[x,y]=polar(a,151);
   return `<g role="button" tabindex="0" aria-label="${name}" data-action="${name}">
     <path class="sector" d="${slice(a)}"/>
     <g class="wheelObject" transform="translate(${x-20} ${y-20}) scale(.833)" stroke="#201c2e" stroke-width="2.15" stroke-linejoin="round" stroke-linecap="round" pointer-events="none">${art[name]}</g>
   </g>`;
 }).join('');
 const wedges=[...svg.querySelectorAll('[role]')];
 const guidePanel=$('#keyGuide'),dial=$('#dial');
 function select(i){
   selected=(i+count)%count;
   const [name,k,hint]=actions[selected];
   wedges.forEach((w,j)=>w.classList.toggle('selected',j===selected));
   $('#choice strong').textContent=name;
   $('#choice small').textContent=connected?'A':document.body.classList.contains('touch')?'':k;
   $('#choice span').textContent=typeof hint==='function'?hint():hint;
 }
 function showKeys(show){
   dial.hidden=show;guidePanel.hidden=!show;
   $('#keysTab').setAttribute('aria-pressed',String(show));
   $('#quickTab').setAttribute('aria-pressed',String(!show));
   if(show)$('#keysTab').focus();
   else wedges[selected].focus();
 }
 $('#quickTab').onclick=()=>showKeys(false);
 $('#keysTab').onclick=()=>showKeys(true);
 function activate(i){wheel.close();actions[i][3]()}
 wedges.forEach((w,i)=>{w.onpointerenter=w.onfocus=()=>select(i);w.onclick=()=>activate(i)});
 function controls(){
   release();
   const touch=document.body.classList.contains('touch');
   const rows=[['Move','W A S D','Stick','Left stick'],['Look around','Mouse','Drag','Right stick'],['Run','Shift','Run','RT'],[me.fly?'Rise / descend':'Jump',me.fly?'Space / C':'Space',me.fly?'Up / Down':'Jump',me.fly?'A / B':'A'],['Interact','E','Door prompt','X'],['Map','M','Places','View'],['Controls','Q','Controls','Menu']];
   $('#bindings').innerHTML=rows.map(([n,k,t,g])=>'<div>'+n+'<kbd>'+(connected?g:touch?t:k)+'</kbd></div>').join('');
   $('.wheelPlace span').textContent=$('#place b').textContent||'Thapar campus';
   $('.wheelTime span').textContent=$('#clock').textContent;
   $('.wheelTime use').setAttribute('href',$('#clockButton .phase:not([hidden]) use').getAttribute('href'));
   $('#wheelTabs kbd').textContent=connected?'RB':'R';
   wheel.showModal();select(0);showKeys(false);
 }
 $('#actions').onclick=controls;$('#resume').onclick=()=>wheel.close();
 wheel.onclick=e=>{if(e.target===wheel)wheel.close()};
 addEventListener('keydown',e=>{
   if(!panel.hidden&&(e.code==='Escape'||(e.code==='Enter'&&e.target===slider))){
     timePanel(false);e.preventDefault();e.stopImmediatePropagation();return;
   }
   if(wheel.open){
     if(e.code==='KeyR'){
       if(!e.repeat)showKeys(guidePanel.hidden);
       e.preventDefault();e.stopImmediatePropagation();return;
     }
     if(e.target.closest('#presets,#resume,#wheelTabs')&&e.code!=='KeyQ')return;
     if(!guidePanel.hidden&&e.code!=='KeyQ')return;
     if(e.repeat)return;
     const i=actions.findIndex(a=>e.code==='Key'+a[1]);
     if(i>=0)activate(i);
     else if(e.code==='KeyQ')wheel.close();
     else if(e.code.startsWith('Arrow')){select(selected+(['ArrowLeft','ArrowUp'].includes(e.code)?-1:1));wedges[selected].focus()}
     else if(e.code==='Enter'||e.code==='Space'){
       activate(selected);
     }else return;
   }else if(dlg.open&&e.target!==$('#q')&&e.code==='KeyM')dlg.close();
   else if(dlg.open&&e.target!==$('#q')&&e.code==='KeyS')browse($('#places').classList.contains('folded'));
   else if(env.playing()&&!document.querySelector('dialog[open]')&&e.code==='KeyT'){if(!e.repeat)timePanel(panel.hidden)}
   else return;
   e.preventDefault();e.stopImmediatePropagation();
 },true);
 let prev=[],connected=false;
 function pad(dt){
   game.x=game.y=0;game.up=game.run=game.down=false;
   const p=navigator.getGamepads&&Array.from(navigator.getGamepads()).find(p=>p?.mapping==='standard');
   if(connected!==!!p){
     connected=!!p;
     for(const [sel,k,g] of [['#actions','Q','☰'],['#bPlaces','M','⧉'],['#browse','S','Y'],['#close','Esc','B']]){
       $(sel+' kbd').textContent=connected?g:k;
     }
   }
   if(!p){prev=[];return}
   const down=p.buttons.map(b=>b.pressed),hit=down.map((v,i)=>v&&!prev[i]);prev=down;
   if(!document.hasFocus()||$('#mark').open)return;
   if($('#campusPhoto')){if(hit[1])$('#campusPhoto').close();return}
   const axis=i=>Math.abs(p.axes[i])>.18?p.axes[i]:0;
   if(!env.playing()){if(hit[0])$('#go').click();return}
   if(wheel.open){
     if(hit[1]||hit[9])wheel.close();
     else if(hit[5]||hit[4])showKeys(guidePanel.hidden);
     else if(!guidePanel.hidden){
       const presets=$('#presets select');
       if(hit[14]||hit[15]){
         presets.selectedIndex=(presets.selectedIndex+(hit[14]?-1:1)+presets.length)%presets.length;
         presets.dispatchEvent(new Event('change'));
       }
       if(hit[0])env.visual();
     }
     else if(hit[0])activate(selected);
     else if(Math.hypot(axis(0),axis(1))>.5)select(Math.round(Math.atan2(axis(0),-axis(1))/step));
   }else if(dlg.open){
     if(hit[1]||hit[8])dlg.close();
     else if(hit[3])browse($('#places').classList.contains('folded'));
     else if(hit[12]||hit[13]){
       if($('#places').classList.contains('folded'))browse(true);
       const rows=[...document.querySelectorAll('#list button')],i=rows.indexOf(document.activeElement);
       rows[Math.max(0,Math.min(rows.length-1,i+(hit[12]?-1:1)))]?.focus();
     }else if(hit[0]&&document.activeElement.closest('#list'))document.activeElement.click();
     else atlas.pad(axis(0),axis(1),axis(2),Number(down[7])-Number(down[6]),dt);
   }else if(!panel.hidden){
     if(hit[1]||hit[0])timePanel(false);
     else if(hit[14]||hit[15]){
       slider.value=String(+slider.value+(hit[14]?-1:1));
       slider.dispatchEvent(new Event('input',{bubbles:true}));
     }
   }else if(hit[8])openMap();
   else if(hit[9])controls();
   else{
     game.x=axis(0);game.y=axis(1);game.up=down[0];game.down=down[1];game.run=down[7];
     if(hit[2])useDoor();if(hit[3])$('#bFly').click();
     look(axis(2)*dt*2.4,axis(3)*dt*1.9);
   }
 }
 return {controls,openMap,track,navigate,pad,game};
}
