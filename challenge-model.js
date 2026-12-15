'use strict';
(()=>{
const A=window.KWArcade,ids=['pinball','boxpuzzle','pong'],count=60,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const themes=['Svemirska postaja','Čarobni vrt','Ledeni svijet','Otok blaga','Grad robota','Zlatna galaksija'];
const info=[['Pinball Universe','🎰','Odbij kuglicu fliperima, pogodi odbojnike i osvoji bodove.','Fliper, odbojnici i svjetleći stolovi','Pokreni kuglicu. Pritisni lijevi ili desni fliper kada se kuglica približi. Pogodi odbojnike i dosegni cilj.','#7761bd'],['Box Puzzle World','📦','Guraj kutije na označena mjesta bez blokiranja prolaza.','Kutije, planiranje i prostorna logika','Pomiči se strelicama ili povlačenjem. Guraj po jednu kutiju na cilj. Kutije ne možeš vući. Poništi potez ili zatraži pomoć.','#bd9166'],['Pong Arena','🏓','Odbij lopticu platformom i osvoji poene protiv računala ili prijatelja.','Refleksi, odbijanje i lokalna igra za dvoje','Pomiči platformu prstom ili tipkovnicom. Odbij lopticu i pošalji je pokraj protivnika. U igri za dvoje svaki igrač upravlja svojom platformom.','#3999a8']];
ids.forEach((id,i)=>{const [name,emoji,description,subtitle,help,color]=info[i];A.ids.push(id);A.counts[id]=count;A.catalog.push({id,name,emoji,description,subtitle,help,color,category:'Arcade & Classics',fields:[['arcadeMode','Način igre',[['adventure','Avantura'],['classic','Klasična igra'],['endless','Beskrajno'],['relax','Opušteno'],...(id==='pong'?[['duel','Igra za dvoje']]:[])]],['arcadeLevel','Razina',Array.from({length:count},(_,j)=>[String(j+1),`${j+1} · ${themes[Math.floor(j/10)]}`])],['difficulty','Težina',[['easy','Lagana'],['normal','Srednja'],['hard','Teška']]]],defaults:{arcadeMode:'adventure',arcadeLevel:'1',difficulty:'easy'}});});
const dirs=[[1,0],[-1,0],[0,1],[0,-1]],W=8,H=8;
function neighbor(k,dx,dy){let x=k%W+dx,y=Math.floor(k/W)+dy;return x>=0&&x<W&&y>=0&&y<H?y*W+x:-1}
function reachable(pos,walls,boxes){const map=new Map([[pos,[]]]),q=[pos];for(let i=0;i<q.length;i++){let p=q[i];for(const d of dirs){let k=neighbor(p,...d);if(k>=0&&!walls.has(k)&&!boxes.has(k)&&!map.has(k)){map.set(k,[...map.get(p),d]);q.push(k)}}}return map;}
function move(b,state,dx,dy){const p=neighbor(state.pos,dx,dy);if(p<0||b.walls.has(p))return null;const boxes=new Set(state.boxes);let push=false;if(boxes.has(p)){let k=neighbor(p,dx,dy);if(k<0||b.walls.has(k)||boxes.has(k))return null;boxes.delete(p);boxes.add(k);push=true;}return{pos:p,boxes,push};}
const won=(b,s)=>[...s.boxes].every(k=>b.goals.has(k));
function solve(b,state,limit=25000){const q=[{pos:state.pos,boxes:new Set(state.boxes),path:[]}],seen=new Set();for(let i=0;i<q.length&&i<limit;i++){const s=q[i],reach=reachable(s.pos,b.walls,s.boxes),key=[...s.boxes].sort((a,b)=>a-b).join(',')+':'+Math.min(...reach.keys());if(seen.has(key))continue;seen.add(key);if(won(b,s))return s.path;for(const k of s.boxes)for(const d of dirs){const [dx,dy]=d,to=neighbor(k,dx,dy),from=neighbor(k,-dx,-dy);if(to<0||!reach.has(from)||b.walls.has(to)||s.boxes.has(to))continue; // avoid non-goal static corners
if(!b.goals.has(to)&&dirs.some(([x,y])=>x!==0&&b.walls.has(neighbor(to,x,y)))&&dirs.some(([x,y])=>y!==0&&b.walls.has(neighbor(to,x,y))))continue;const boxes=new Set(s.boxes);boxes.delete(k);boxes.add(to);q.push({pos:k,boxes,path:[...s.path,...reach.get(from),d]});}}return null;}
const cache=new Map();
function box(n){n=A.level('boxpuzzle',n);if(cache.has(n))return clone(cache.get(n));const r=A.rng(n*2531+81);for(let attempt=0;attempt<500;attempt++){let walls=new Set();for(let k=0;k<64;k++)if(k%8===0||k%8===7||Math.floor(k/8)===0||Math.floor(k/8)===7)walls.add(k);for(let j=0;j<Math.floor((n-1)/10);j++){let k=(2+Math.floor(r()*4))*8+2+Math.floor(r()*4);walls.add(k);}let cells=Array.from({length:64},(_,i)=>i).filter(k=>!walls.has(k)&&k%8>=2&&k%8<=5&&Math.floor(k/8)>=2&&Math.floor(k/8)<=5);let goals=new Set();while(goals.size<(n<=20?2:3))goals.add(cells[Math.floor(r()*cells.length)]);let boxes=new Set(goals),pos=9;let reversed=0;for(let t=0;t<10+Math.floor(n/3);t++){const reach=reachable(pos,walls,boxes),choices=[];for(const k of boxes)for(const [dx,dy] of dirs){let a=neighbor(k,dx,dy),c=neighbor(a,dx,dy);if(a>=0&&c>=0&&reach.has(a)&&!walls.has(c)&&!boxes.has(c))choices.push([k,a,c]);}if(!choices.length)break;const [k,a,c]=choices[Math.floor(r()*choices.length)];boxes.delete(k);boxes.add(a);pos=c;reversed++;}if(reversed<4||[...boxes].every(k=>goals.has(k))||[...boxes].filter(k=>!goals.has(k)).length<2)continue;const b={w:8,h:8,walls,goals,start:pos,boxes};const solution=solve(b,{pos,boxes},10000);if(solution&&solution.length>=Math.min(15,5+Math.floor(n/6))){b.solution=solution;cache.set(n,b);return clone(b);}}throw Error('Box generation failed '+n);}
function clone(b){return {...b,walls:new Set(b.walls),goals:new Set(b.goals),boxes:new Set(b.boxes),solution:b.solution.map(d=>d.slice())};}
// Original Playlunia playfield, units are logical pixels and seconds.
const PIN_W=360,PIN_H=540,PIN_R=6.5;
const pinLayouts=[[[94,145,22],[224,145,22],[159,208,23]],[[80,126,21],[239,126,21],[159,177,23]],[[110,122,22],[216,192,22],[105,229,19]],[[83,175,21],[238,175,21],[160,112,23]],[[94,136,20],[224,136,20],[159,200,23],[160,83,16]],[[91,130,21],[229,130,21],[159,190,22],[159,84,17]]];
const pinPalettes=[['#07172c','#172d59','#4ce0ff','#fac86a'],['#092e29','#1f5946','#91f1a4','#ffe188'],['#10294d','#286088','#a0efff','#e6fbff'],['#352317','#765138','#ffe27d','#60e1d4'],['#1c243b','#344e61','#7be9e2','#f6ac6c'],['#30204e','#63418a','#ffdd75','#c4a4ff']];
function table(n,difficulty='easy'){
 n=A.level('pinball',n);const theme=Math.floor((n-1)/10),rank=difficulty==='hard'?2:difficulty==='normal'?1:0,r=A.rng(n*719),bumpers=pinLayouts[theme].map(([x,y,radius])=>({x:clamp(x+(r()-.5)*8,100,224),y:y+(r()-.5)*8,r:radius}));
 const rails=[{a:[12,88],b:[30,44]},{a:[30,44],b:[66,15]},{a:[66,15],b:[255,15]},{a:[255,15],b:[302,24]},{a:[302,24],b:[330,48]},{a:[330,48],b:[348,88]},{a:[12,88],b:[12,510]},{a:[312,108],b:[312,540]},
 {a:[48,96],b:[43,147]},{a:[43,147],b:[49,203]},{a:[276,96],b:[281,147]},{a:[281,147],b:[275,203]},
 {a:[39,396],b:[39,478]},{a:[39,478],b:[85,493]},{a:[285,396],b:[285,478]},{a:[285,478],b:[239,493]},
 {a:[39,396],b:[65,435]},{a:[285,396],b:[259,435]}];
 const slings=[{a:[66,390],b:[91,438],c:[60,450]},{a:[258,390],b:[233,438],c:[264,450]}];
 const targets=[{x:86,y:282},{x:162,y:270},{x:238,y:282}];
 const lanes=[{x:79,y:62},{x:159,y:51},{x:239,y:62}];
 const orbit=[{x:32,y:126},{x:291,y:126}];
 return {theme,palette:pinPalettes[theme],bumpers,rails,slings,targets,lanes,orbit,target:5+Math.floor((n-1)/5),gravity:310+rank*34+(n-1)*.65,lives:rank===0?5:3,saves:rank===0?2:rank===1?1:0,flipperLength:rank===0?66:rank===1?65:64};
}
function pinFlipper(t,i,v){const x=i?239:85,y=493,dir=i?-1:1,angle=.41-v*1.04,len=t.flipperLength;return {x,y,tx:x+dir*Math.cos(angle)*len,ty:y+Math.sin(angle)*len,angle:Math.atan2(Math.sin(angle),dir*Math.cos(angle)),len};}
function pinLaunch(t,k,power=.62){return{x:334,y:500,r:PIN_R,vx:0,vy:0,launch:0,power:clamp(power,.28,1),cool:0,sl:0,stuck:0};}
// Finite-width segment collisions, with moving surface velocity for the flippers.
function pinContact(ball,cx,cy,r,e,svx=0,svy=0){let dx=ball.x-cx,dy=ball.y-cy,d=Math.hypot(dx,dy),min=r+ball.r;if(d>=min)return null;if(d<1e-7){dx=0;dy=-1;d=1;}const nx=dx/d,ny=dy/d;ball.x=cx+nx*(min+.03);ball.y=cy+ny*(min+.03);const vn=(ball.vx-svx)*nx+(ball.vy-svy)*ny;if(vn>=0)return null;ball.vx-=(1+e)*vn*nx;ball.vy-=(1+e)*vn*ny;return{nx,ny,speed:-vn};}
function pinSegment(ball,a,b,r,e,omega=0){const dx=b[0]-a[0],dy=b[1]-a[1],f=clamp(((ball.x-a[0])*dx+(ball.y-a[1])*dy)/(dx*dx+dy*dy),0,1),cx=a[0]+f*dx,cy=a[1]+f*dy;return pinContact(ball,cx,cy,r,e,-omega*(cy-a[1]),omega*(cx-a[0]));}
function pinStep(ball,t,flips,dt){
 const events=[];
 if(ball.launch!==null){
  // Guide the ball through the right-hand shooter lane; launch strength changes its exit velocity.
  const duration=.76-ball.power*.23, p=clamp((ball.launch+=dt)/duration,0,1);
  if(p<.74){const u=p/.74;ball.x=334;ball.y=500-415*u;}else{const u=(p-.74)/.26;ball.x=334-92*u*u;ball.y=85-49*Math.sin(u*Math.PI/2);}
  if(p>=1){ball.launch=null;ball.vx=-125-ball.power*185;ball.vy=30+ball.power*65;events.push({type:'launch'});}
  return events;
 }
 const oldX=ball.x,oldY=ball.y;
 ball.cool=Math.max(0,ball.cool-dt);ball.sl=Math.max(0,ball.sl-dt);
 const drag=Math.pow(.997,dt*60);ball.vx*=drag;ball.vy=ball.vy*drag+t.gravity*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
 for(const r of t.rails)pinSegment(ball,r.a,r.b,3.8,.52);
 for(let i=0;i<t.bumpers.length;i++){const b=t.bumpers[i],c=pinContact(ball,b.x,b.y,b.r,.69);if(c&&c.speed>18&&ball.cool===0){const boost=Math.min(110,45+c.speed*.20);ball.vx+=boost*c.nx;ball.vy+=boost*c.ny;ball.cool=.12;events.push({type:'bumper',i});}}
 for(let i=0;i<t.targets.length;i++){const b=t.targets[i],c=pinSegment(ball,[b.x-14,b.y],[b.x+14,b.y],5,.62);if(c&&c.speed>20&&ball.cool===0){ball.cool=.11;events.push({type:'target',i});}}
 for(let i=0;i<t.slings.length;i++){const s=t.slings[i];for(const [a,b] of [[s.a,s.b],[s.b,s.c],[s.c,s.a]]){const c=pinSegment(ball,a,b,4,.63);if(c&&c.speed>25&&ball.sl===0){ball.vx+=c.nx*55;ball.vy+=c.ny*55;ball.sl=.15;events.push({type:'sling',i});}}}
 for(let i=0;i<2;i++){const f=pinFlipper(t,i,flips[i].value),omega=flips[i].velocity*(i?1.04:-1.04);const c=pinSegment(ball,[f.x,f.y],[f.tx,f.ty],6.1,.42,omega);if(c&&Math.abs(omega)>3&&flips[i].velocity>0&&c.speed>40)events.push({type:'flipper',i});}
 for(let i=0;i<t.lanes.length;i++){const l=t.lanes[i];if(oldY<l.y&&ball.y>=l.y&&Math.abs(ball.x-l.x)<23)events.push({type:'lane',i});}
 for(let i=0;i<t.orbit.length;i++){const l=t.orbit[i];if((oldY<l.y)!==(ball.y<l.y)&&Math.abs(ball.x-l.x)<15)events.push({type:'orbit',i});}
 // Outer safety rails; the bottom stays open (centre drain and both outlanes).
 if(ball.x<ball.r+7){ball.x=ball.r+7;ball.vx=Math.abs(ball.vx)*.48;}if(ball.x>312-ball.r){ball.x=312-ball.r;ball.vx=-Math.abs(ball.vx)*.48;}if(ball.y<ball.r+8){ball.y=ball.r+8;ball.vy=Math.abs(ball.vy)*.52;}
 const speed=Math.hypot(ball.vx,ball.vy);if(speed>930){ball.vx*=930/speed;ball.vy*=930/speed;}
 // Avoid a ball resting forever on a post or in a dead pocket. This is a small, visible nudge, not a flipper kick.
 const held=flips.some(f=>f.value>.7)&&ball.y>465&&ball.y<515;
 ball.stuck=speed<25&&!held?ball.stuck+dt:0;
 if(ball.stuck>1.8){ball.stuck=0;ball.vx=(ball.x<162?1:-1)*95;ball.vy=-95;events.push({type:'nudge'});}
 return events;
}
function pongConfig(n,difficulty='easy'){n=A.level('pong',n);const rank=difficulty==='hard'?2:difficulty==='normal'?1:0;return {theme:Math.floor((n-1)/10),goal:3+Math.floor((n-1)/15),speed:175+n*1.8+rank*23,width:90-rank*12-Math.floor((n-1)/20)*4,ai:90+n*1.25+rank*33};}
function pongStep(ball,pads,c,dt){const ox=ball.x,oy=ball.y;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;if(ball.x<ball.r){ball.x=ball.r;ball.vx=Math.abs(ball.vx)}if(ball.x>360-ball.r){ball.x=360-ball.r;ball.vx=-Math.abs(ball.vx)}for(let i=0;i<2;i++){const y=i===0?382:18,sign=i===0?-1:1,face=y+sign*(ball.r+6);if(ball.vy*sign<0&&(oy-face)*sign>=0&&(ball.y-face)*sign<=0&&Math.abs(ball.x-pads[i])<=c.width/2+ball.r){ball.y=face;const v=Math.min(490,Math.hypot(ball.vx,ball.vy)*1.045);let angle=clamp((ball.x-pads[i])/(c.width/2),-.92,.92)*1.05;ball.vx=Math.sin(angle)*v;ball.vy=sign*Math.cos(angle)*v;}}return ball.y>410?1:ball.y<-10?0:-1;}
window.KWChallenge={ids,themes,box,move,won,solve,neighbor,table,pinLaunch,pinStep,pinFlipper,PIN_W,PIN_H,PIN_R,pongConfig,pongStep};
})();
