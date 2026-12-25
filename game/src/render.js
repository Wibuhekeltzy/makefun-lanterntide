// Render: dusk sea, light mask, golden wake, parchment HUD, minimap with 12 islands.
export function draw(ctx,W,H,state){
 const{boat,world,lasso,shot}=state;
 const camX=shot?0:boat.x-W/2, camY=shot?0:boat.y-H/2;
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2350');g.addColorStop(.55,'#123a5e');g.addColorStop(1,'#0a2e4a');
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // stars + moon
 ctx.fillStyle='#ffe9a8';ctx.beginPath();ctx.arc(W-140,80,34,0,7);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.8)';
 for(let i=0;i<90;i++){ctx.fillRect((i*173)%W,(i*97)%260,2,2);}
 const X=x=>x-camX, Y=y=>y-camY;
 // islands
 for(const isl of world.islands){const x=X(isl.x),y=Y(isl.y);if(x<-260||x>W+260||y<-260||y>H+260)continue;
  ctx.fillStyle='#e8d8a8';ctx.beginPath();ctx.ellipse(x,y,isl.r,isl.r*.62,0,0,7);ctx.fill();
  ctx.fillStyle=`hsl(${isl.hue} 45% 32%)`;ctx.beginPath();ctx.ellipse(x,y-8,isl.r*.82,isl.r*.5,0,0,7);ctx.fill();
  ctx.fillStyle='#fff3c4';for(let k=0;k<6;k++)ctx.fillRect(x-isl.r*.5+k*isl.r*.18,y-14+((k*37)%22),7,9);
  ctx.fillStyle='#ffffff';ctx.font='bold 15px Georgia';ctx.textAlign='center';ctx.fillText(isl.name.toUpperCase(),x,y+isl.r*.62+18);}
 // activities
 for(const a of world.acts){if(a.done)continue;const x=X(a.x),y=Y(a.y);if(x<-60||x>W+60||y<-60||y>H+60)continue;
  ctx.save();ctx.translate(x,y);
  if(a.kind==='crate'){ctx.fillStyle='#b5772e';ctx.fillRect(-14,-14,28,28);ctx.strokeStyle='#ffd75e';ctx.lineWidth=3;ctx.strokeRect(-14,-14,28,28);}
  else if(a.kind==='fish'){ctx.fillStyle='#7ef0d4';ctx.beginPath();ctx.ellipse(0,0,20,9,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(30,-10);ctx.lineTo(30,10);ctx.fill();}
  else if(a.kind==='wraith'){ctx.fillStyle='rgba(190,220,255,.9)';ctx.beginPath();ctx.arc(0,-4,15,Math.PI,0);ctx.lineTo(15,18);ctx.lineTo(5,10);ctx.lineTo(-5,18);ctx.lineTo(-15,10);ctx.closePath();ctx.fill();}
  else{ctx.strokeStyle='#8a5a33';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-22,10);ctx.quadraticCurveTo(0,24,24,8);ctx.stroke();ctx.beginPath();ctx.moveTo(0,10);ctx.lineTo(0,-24);ctx.stroke();}
  ctx.restore();}
 // lighthouses
 for(const l of world.lights){const x=X(l.x),y=Y(l.y);if(x<-200||x>W+200||y<-260||y>H+200)continue;
  if(l.lit){const bg=ctx.createRadialGradient(x,y-46,4,x,y-46,190);bg.addColorStop(0,'rgba(255,214,90,.85)');bg.addColorStop(1,'rgba(255,214,90,0)');ctx.fillStyle=bg;ctx.beginPath();ctx.arc(x,y-46,190,0,7);ctx.fill();}
  ctx.fillStyle='#f4ead2';ctx.fillRect(x-11,y-52,22,56);ctx.fillStyle='#c33b3b';ctx.fillRect(x-11,y-40,22,11);ctx.fillRect(x-11,y-18,22,11);
  ctx.fillStyle=l.lit?'#ffd75e':'#3a4066';ctx.beginPath();ctx.arc(x,y-58,10,0,7);ctx.fill();}
 // golden wake-lasso trail
 const trail=shot==='start'?state.demoLoop:lasso.trail;
 if(trail.length>1){ctx.strokeStyle='#ffd75e';ctx.lineWidth=7;ctx.lineCap='round';ctx.shadowColor='#ffbe2e';ctx.shadowBlur=18;
  ctx.beginPath();trail.forEach((p,i)=>i?ctx.lineTo(X(p.x),Y(p.y)):ctx.moveTo(X(p.x),Y(p.y)));ctx.stroke();ctx.shadowBlur=0;
  const a=trail[0],b=trail[trail.length-1];
  for(const p of[a,b]){ctx.fillStyle='#fff3c4';ctx.beginPath();ctx.arc(X(p.x),Y(p.y),9,0,7);ctx.fill();}}
 // boat with lamp + V wake + ripple rings
 const bx=X(boat.x),by=Y(boat.y);
 ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=3;
 for(let r=26;r<70;r+=16){ctx.beginPath();ctx.ellipse(bx,by+8,r,r*.36,0,0,7);ctx.stroke();}
 ctx.save();ctx.translate(bx,by);ctx.rotate(boat.ang);
 ctx.fillStyle='#7a4a24';ctx.beginPath();ctx.moveTo(34,0);ctx.lineTo(-24,-17);ctx.lineTo(-16,0);ctx.lineTo(-24,17);ctx.closePath();ctx.fill();
 ctx.fillStyle='#f4ead2';ctx.beginPath();ctx.moveTo(4,0);ctx.lineTo(-8,-30);ctx.lineTo(-8,4);ctx.closePath();ctx.fill();
 const lg=ctx.createRadialGradient(18,0,2,18,0,80);lg.addColorStop(0,'rgba(255,220,110,.95)');lg.addColorStop(1,'rgba(255,220,110,0)');
 ctx.fillStyle=lg;ctx.beginPath();ctx.arc(18,0,80,0,7);ctx.fill();
 ctx.fillStyle='#ffd75e';ctx.beginPath();ctx.arc(18,0,8,0,7);ctx.fill();ctx.restore();
 drawHUD(ctx,W,H,state);
}
function parchment(ctx,x,y,w,h){ctx.fillStyle='rgba(38,28,18,.88)';ctx.strokeStyle='#c9a45c';ctx.lineWidth=2;
 ctx.beginPath();ctx.roundRect(x,y,w,h,12);ctx.fill();ctx.stroke();}
function drawHUD(ctx,W,H,state){
 const s=state;
 parchment(ctx,16,16,430,118);ctx.fillStyle='#ffe9a8';ctx.textAlign='left';ctx.font='bold 27px Georgia';
 ctx.fillText('LANTERNTIDE',34,50);ctx.font='bold 19px Georgia';ctx.fillStyle='#ffffff';
 ctx.fillText(`LIGHTHOUSES ${s.lit}/7   OPS ${s.ops}/36   ACTS ${s.actsDone}/48`,34,82);
 ctx.font='17px Georgia';ctx.fillStyle='#cfe8ff';
 ctx.fillText(`Crates ${s.crates}  Fish ${s.fish}  Wraiths ${s.wraiths}  Wrecks ${s.wrecks}  Oil ${s.oil}`,34,110);
 // minimap: all 12 islands + 7 lighthouse icons
 parchment(ctx,W-276,16,260,196);ctx.fillStyle='#ffe9a8';ctx.font='bold 15px Georgia';ctx.fillText('ARCHIPELAGO MAP · 12 ISLANDS',W-258,40);
 for(const isl of s.world.islands){const x=W-146+isl.x/9,y=118+isl.y/9;
  ctx.fillStyle='#7ec850';ctx.beginPath();ctx.ellipse(x,y,13,8,0,0,7);ctx.fill();}
 for(const l of s.world.lights){const x=W-146+l.x/9,y=118+l.y/9;
  ctx.fillStyle=l.lit?'#ffd75e':'#8890b8';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();}
 ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(W-146+s.boat.x/9,118+s.boat.y/9,4,0,7);ctx.fill();
 // prompt
 ctx.textAlign='center';ctx.font='bold 40px Georgia';ctx.fillStyle='#ffd75e';
 ctx.shadowColor='#000';ctx.shadowBlur=8;
 ctx.fillText(s.lit>=7?'SEVEN BEAMS LIT — THE TIDE IS YOURS!':(s.shot==='start'?'CLOSE THE LOOP!':s.prompt),W/2,H-64);
 ctx.font='bold 20px Georgia';ctx.fillStyle='#ffffff';
 ctx.fillText('TRAP THE LOOT · BURN THE WRAITHS · LIGHT THE ISLES',W/2,H-32);ctx.shadowBlur=0;
 ctx.font='16px Georgia';ctx.fillStyle='rgba(255,255,255,.85)';ctx.textAlign='left';
 ctx.fillText('WASD / Arrows sail · your wake is a lasso of light · loop a dark lighthouse with oil to ignite it',18,H-14);
}
