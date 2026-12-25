// Wake-lasso: fixed-timestep trail sampling, closure detection, anti-farm safeguards.
import{pointInPolygon,polygonArea}from'./world.js';
export class Lasso{
 constructor(){this.trail=[];this.cooldown=0;this.lastSample=null;}
 reset(){this.trail=[];this.lastSample=null;}
 sample(x,y){ // sampled at fixed sim cadence + min distance, never per render frame
  if(this.lastSample&&Math.hypot(x-this.lastSample.x,y-this.lastSample.y)<14)return null;
  const p={x,y};this.lastSample=p;this.trail.push(p);
  if(this.trail.length>220)this.trail.splice(0,this.trail.length-220); // cap, retire oldest
  if(this.cooldown>0)return null;
  // closure: head returns near an earlier point with enough loop between
  for(let i=0;i<this.trail.length-24;i++){const q=this.trail[i];
   if(Math.hypot(x-q.x,y-q.y)<34){const poly=this.trail.slice(i);
    if(polygonArea(poly)<9000)return null; // min area: no tiny-loop farming
    this.cooldown=90;const closed=poly.slice();this.reset();return closed;}}
  return null;}
 tick(){if(this.cooldown>0)this.cooldown--;}
 contains(poly,x,y){ // bbox reject before point-in-polygon
  let minx=1e9,maxx=-1e9,miny=1e9,maxy=-1e9;
  for(const p of poly){minx=Math.min(minx,p.x);maxx=Math.max(maxx,p.x);miny=Math.min(miny,p.y);maxy=Math.max(maxy,p.y);}
  if(x<minx||x>maxx||y<miny||y>maxy)return false;
  return pointInPolygon(x,y,poly);}
}
