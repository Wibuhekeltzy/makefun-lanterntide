// LANTERNTIDE main: fixed 60Hz sim, sailing, lasso reactions, ignite, ending, shot modes.
import{buildWorld}from'./world.js';
import{Lasso}from'./lasso.js';
import{draw}from'./render.js';
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const q=new URLSearchParams(location.search),shot=q.get('shot')||'';
const world=buildWorld(7);
const state={world,lasso:new Lasso(),shot,boat:{x:430,y:330,ang:-2.5,vx:0,vy:0},
 lit:1,ops:3,actsDone:0,crates:0,fish:0,wraiths:0,wrecks:0,oil:3,prompt:'Sail a circle — close the golden loop!',demoLoop:[]};
// demo first frame: big golden oval with a gap, crates+fish inside, boat approaching gap
for(let i=0;i<=40;i++){const t=0.35+i/40*(Math.PI*2-0.7);
 state.demoLoop.push({x:600+Math.cos(t)*330,y:370+Math.sin(t)*205});}
if(shot==='start'){ // hand-place proof inside loop
 const inside=[['crate',500,330],['crate',640,430],['fish',580,300],['wraith',700,350]];
 inside.forEach(([k,x,y],i)=>{world.acts[i].kind=k;world.acts[i].x=x;world.acts[i].y=y;});
 world.lights[1].x=170;world.lights[1].y=250;world.lights[1].lit=false;
 state.boat={x:965,y:300,ang:2.75,vx:0,vy:0};}
if(shot==='play'){state.lit=4;state.ops=21;state.actsDone=26;state.crates=8;state.fish=7;state.wraiths=6;state.wrecks=5;state.oil=5;
 world.lights.forEach((l,i)=>l.lit=i<4);state.boat={x:640,y:400,ang:-0.6,vx:0,vy:0};
 for(let i=0;i<=34;i++){const t=i/34*Math.PI*1.7;state.lasso.trail.push({x:640+Math.cos(t)*260,y:400+Math.sin(t)*165});}
 state.prompt='Loop closed! +3 crates, wraith burned, wreck revealed';}
if(shot==='end'){state.lit=7;state.ops=36;state.actsDone=48;state.crates=12;state.fish=12;state.wraiths=12;state.wrecks=12;state.oil=9;
 world.lights.forEach(l=>l.lit=true);world.acts.forEach(a=>a.done=true);state.boat={x:640,y:430,ang:-1.2,vx:0,vy:0};}
const keys={};addEventListener('keydown',e=>{if(e.key.startsWith('Arrow'))e.preventDefault();keys[e.key.toLowerCase()]=true;});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
function react(poly){let got=[];
 for(const a of world.acts){if(a.done)continue;
  if(state.lasso.contains(poly,a.x,a.y)){a.done=true;state.actsDone++;state.ops=Math.min(36,state.ops+1);
   if(a.kind==='crate'){state.crates++;state.oil++;got.push('crate +1 oil');}
   if(a.kind==='fish'){state.fish++;got.push('fish');}
   if(a.kind==='wraith'){state.wraiths++;got.push('wraith burned');}
   if(a.kind==='wreck'){state.wrecks++;state.oil+=2;got.push('wreck revealed +2 oil');}}}
 for(const l of world.lights){if(!l.lit&&state.oil>0&&state.lasso.contains(poly,l.x,l.y)){
  l.lit=true;state.lit++;state.oil--;state.ops=Math.min(36,state.ops+3);got.push('LIGHTHOUSE LIT '+state.lit+'/7');}}
 state.prompt=got.length?'Loop closed! '+got.join(' · '):'Loop closed — nothing inside. Trap loot, wraiths, wrecks!';
 try{localStorage.setItem('lanterntide-save',JSON.stringify({lit:state.lit,ops:state.ops,actsDone:state.actsDone}));}catch(e){}}
let acc=0,last=performance.now();
function frame(now){requestAnimationFrame(frame);
 let dt=Math.min(100,now-last);last=now;acc+=dt;
 while(acc>=1000/60){acc-=1000/60; // fixed timestep sim
  if(!shot){const b=state.boat;
   if(keys['arrowleft']||keys['a'])b.ang-=0.045;
   if(keys['arrowright']||keys['d'])b.ang+=0.045;
   const braking=keys['arrowdown']||keys['s']; // brake/reverse: tighten a loop without overshooting the gap
   const thrust=braking?-0.08:(keys['arrowup']||keys['w'])?0.16:0.05;
   b.vx+=Math.cos(b.ang)*thrust;b.vy+=Math.sin(b.ang)*thrust;
   const drag=braking?0.88:0.94;b.vx*=drag;b.vy*=drag;b.x+=b.vx;b.y+=b.vy;
   state.lasso.tick();
   const closed=state.lasso.sample(b.x,b.y);
   if(closed)react(closed);}}
 draw(ctx,cv.width,cv.height,state);}
requestAnimationFrame(frame);
