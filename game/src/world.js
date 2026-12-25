// LANTERNTIDE world: 12 named islands, 7 lighthouses, 48 activities, 36 operations.
export function mulberry(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const ISLAND_NAMES=["Saltmere","Gullrest","Ember Cay","Fogmother","Tidechapel","Wreckholm","Lanternfall","Mistral","Coral Vow","Nightmarket","Stormsleep","Firstlight"];
export function buildWorld(seed){
 const rnd=mulberry(seed), islands=[], lights=[], acts=[];
 for(let i=0;i<12;i++){const ang=i/12*Math.PI*2, rad=420+(i%3)*360+rnd()*120;
  islands.push({id:i,name:ISLAND_NAMES[i],x:Math.cos(ang)*rad,y:Math.sin(ang)*rad*0.72,r:70+rnd()*55,hue:150+rnd()*90,port:i%3===0});}
 for(let i=0;i<7;i++){const isl=islands[(i*5)%12];lights.push({id:i,x:isl.x+isl.r*0.5,y:isl.y-isl.r*0.6,lit:i===0,island:isl.name});}
 const kinds=["crate","fish","wraith","wreck"];
 for(let i=0;i<48;i++){const isl=islands[i%12],ang=rnd()*6.28,d=isl.r+60+rnd()*150;
  acts.push({id:i,kind:kinds[i%4],x:isl.x+Math.cos(ang)*d,y:isl.y+Math.sin(ang)*d,done:false,island:isl.name});}
 return{islands,lights,acts,opsTotal:36,actsTotal:48};
}
export function pointInPolygon(px,py,poly){let inside=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){const xi=poly[i].x,yi=poly[i].y,xj=poly[j].x,yj=poly[j].y;
  if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))inside=!inside;}
 return inside;}
export function polygonArea(poly){let a=0;for(let i=0,j=poly.length-1;i<poly.length;j=i++)a+=(poly[j].x+poly[i].x)*(poly[j].y-poly[i].y);return Math.abs(a/2);}
