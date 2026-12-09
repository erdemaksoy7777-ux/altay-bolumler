/* ===== B13: demirci sahneleri ===== */
function anvilD(x,y,s,heat){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ell(0,150,190,34,'rgba(0,0,0,.5)');
  rr(-95,20,190,140,12);ctx.fillStyle=lg(-95,0,95,0,[[0,'#3a2616'],[.5,'#5a3b22'],[1,'#2e1e12']]);ctx.fill();
  poly([[-170,-150],[130,-150],[190,-128],[130,-96],[62,-86],[62,-34],[110,14],[-110,14],[-62,-34],[-62,-86],[-140,-100],[-170,-120]],lg(0,-150,0,14,[[0,'#8b93a6'],[.18,'#4c5262'],[1,'#242733']]));
  rr(-168,-152,300,16,8);ctx.fillStyle='rgba(255,255,255,.28)';ctx.fill();
  if(heat>0){ctx.globalAlpha=heat;ctx.fillStyle=rg(-10,-150,0,230,[[0,'rgba(255,150,50,.75)'],[1,'rgba(255,90,20,0)']]);ctx.fillRect(-260,-380,520,460);ctx.globalAlpha=1;}
  ctx.restore();
}
function forgeD(x,y,s,t,lit){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  rr(-190,-330,380,330,18);ctx.fillStyle=lg(-190,-330,190,0,[[0,'#4a4038'],[1,'#2a221c']]);ctx.fill();
  for(let i=0;i<6;i++)for(let j=0;j<4;j++){ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;ctx.strokeRect(-190+i*63+(j%2)*20,-330+j*82,63,82);}
  ctx.beginPath();ctx.ellipse(0,-150,112,100,0,Math.PI,0);ctx.lineTo(112,-60);ctx.lineTo(-112,-60);ctx.closePath();ctx.fillStyle='#0b0706';ctx.fill();
  if(lit){ctx.fillStyle=rg(0,-90,0,200,[[0,'rgba(255,200,90,.95)'],[.35,'rgba(255,110,30,.8)'],[1,'rgba(120,20,0,0)']]);ctx.fillRect(-190,-300,380,300);
    for(let i=0;i<5;i++){const fl=Math.sin(t*13+i*1.7)*10;poly([[-70+i*35,-62],[-60+i*35+fl,-130-i%2*30],[-40+i*35,-62]],i%2?'#ffd23f':'#ff7a18');}}
  else{for(let i=0;i<7;i++)ell(-70+i*24,-66,18,8,'#2c2724');}
  ctx.restore();
  if(lit){ctx.globalAlpha=.55;ctx.fillStyle=rg(x,y-90*s,0,520*s,[[0,'rgba(255,140,40,.45)'],[1,'rgba(255,100,20,0)']]);ctx.fillRect(x-520*s,y-600*s,1040*s,900*s);ctx.globalAlpha=1;}
}
function swordD(x,y,s,rot,heat,broken){
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  const L=broken?160:300;
  poly([[-16,0],[16,0],[9,-L],[0,-L-26],[-9,-L]],heat>0?lg(0,0,0,-L,[[0,'#ffb347'],[.5,'#ff5a1f'],[1,'#ffd9a0']]):lg(-16,0,16,0,[[0,'#8a8f9c'],[.5,'#d6dbe6'],[1,'#7a8090']]));
  if(heat>0){ctx.globalAlpha=heat*.6;ctx.fillStyle=rg(0,-L/2,0,200,[[0,'rgba(255,170,60,.8)'],[1,'rgba(255,90,20,0)']]);ctx.fillRect(-200,-L-100,400,L+200);ctx.globalAlpha=1;}
  ctx.fillStyle='#e8c14a';ctx.fillRect(-52,0,104,18);ctx.fillStyle='#3a2414';ctx.fillRect(-14,18,28,100);
  ctx.restore();
}
function coinPile(x,y,s,n){const r=rng(5);for(let i=0;i<n;i++){const a=r()*Math.PI*2,d=r()*120*s*(1-i/(n*1.6)),cx=x+Math.cos(a)*d,cy=y-i*2.4*s+Math.sin(a)*d*.25;
  ell(cx,cy+4*s,38*s,15*s,'#9a6a14');ell(cx,cy,38*s,15*s,'#e8b83a');ell(cx-8*s,cy-3*s,16*s,5*s,'rgba(255,245,190,.7)');}}
function chestD(x,y,s,coins){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,150,230,34,'rgba(0,0,0,.5)');
  rr(-210,-30,420,170,16);ctx.fillStyle='#5a3a1e';ctx.fill();ctx.lineWidth=7;ctx.strokeStyle='#2a1a0c';ctx.stroke();
  poly([[-210,-30],[-170,-150],[170,-150],[210,-30]],'#6e4724');ctx.fillStyle='#d1a73a';ctx.fillRect(-18,-30,36,60);ctx.fillRect(-210,20,420,12);
  ctx.fillStyle='#14100d';ctx.fillRect(-190,-38,380,22);ctx.restore();
  if(coins>0)coinPile(x,y-26*s,s*.9,coins);}
function sparks(t,x,y,n,sp,seed){const r=rng(seed||3);ctx.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const ph=((t*sp*(.6+r()))+r())%1,a=r()*Math.PI-Math.PI,v=140+r()*420;
  const px=x+Math.cos(a)*v*ph,py=y+Math.sin(a)*v*ph+600*ph*ph;ctx.globalAlpha=(1-ph)*.9;circ(px,py,3+r()*5*(1-ph),'#ffb347');}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}
function smithBG(t,lit){ctx.fillStyle=lg(0,0,0,H,[[0,'#1a1210'],[1,'#0b0807']]);ctx.fillRect(-80,-80,W+160,H+160);
  for(let i=0;i<9;i++){ctx.fillStyle='rgba(60,40,26,.55)';ctx.fillRect(-20+i*130,0,60,H);}
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,1480,W,440);}
const SMITH={robe:'#3a2c22',hat:'#1a1410',fur:'#5a4630',beard:'#2a1a10',mood:0,look:-1,skin:'#b8805a'};
function hook13(t,u){
  zoom(1.0+.16*easeOut(u),1250,()=>{smithBG(t,false);forgeD(300,1380,1.5,t,false);anvilD(760,1560,1.5,0);
    swordD(540,1180,.9,.5,0,true);armIn(1180,1290,860-80*easeOut(u),1240,'#1f4a95');});
  ctx.fillStyle='rgba(20,30,80,.28)';ctx.fillRect(0,0,W,H);snow(t,120,-60,.7);
}
function war13(t,u){blood12(t,u);}
function goldA13(t,u){
  zoom(1.05+.12*easeOut(u),1350,()=>{smithBG(t,false);coinPile(540,1560,2.3,34);
    armIn(1180,1330,720-90*easeOut(u),1400,'#6e1f1a');armIn(-100,1320,330+90*easeOut(u),1400,'#1f4a95');});
  ctx.fillStyle='rgba(255,190,70,.16)';ctx.fillRect(0,0,W,H);
}
function pouch13(t,u){
  zoom(1.08+.1*u,1400,()=>{smithBG(t,false);sack(540,1560,2.8,true);coinPile(540,1700,2.0,10+Math.floor(26*u));
    const r=rng(9);for(let i=0;i<14;i++){const ph=((t*1.4+r())%1),x=420+r()*240;ctx.globalAlpha=1-ph*.5;ell(x,1180+ph*480,30,12,'#e8b83a');}ctx.globalAlpha=1;});
  ctx.fillStyle='rgba(255,190,70,.14)';ctx.fillRect(0,0,W,H);
}
function vault13(t,u){
  zoom(1.1+.12*u,1450,()=>{smithBG(t,false);chestD(540,1560,2.3,Math.max(2,Math.floor(10*(1-u))));
    const r=rng(4);for(let i=0;i<6;i++){const ph=(t*.8+r())%1;ctx.globalAlpha=1-ph;ell(300+r()*480,1150+ph*400,24,10,'#e8b83a');}ctx.globalAlpha=1;});
  ctx.fillStyle='rgba(20,30,90,.34)';ctx.fillRect(0,0,W,H);
}
function persuade13(t,u){
  zoom(1.0+.14*easeOut(u),1050,()=>{smithBG(t,true);fire(160,1500,1.7,t,1);
    portrait(620,1100,1.6,Object.assign({},SMITH,{mood:u>.4?1:0,look:-.8+u}));
    armIn(1180,1500,860-120*easeOut(u),1380,'#1f4a95');});
  ctx.fillStyle='rgba(255,130,40,'+(.12+.05*Math.sin(t*9))+')';ctx.fillRect(0,0,W,H);
}
function late13(t,u){
  zoom(1.0+.08*u,1250,()=>{campBG(t,true);for(let i=0;i<4;i++)ger(150+i*260,1180+(i%2)*44,.8,0);
    for(let i=0;i<6;i++){const x=1250-((t*260+i*210)%1500),y=1140+(i%3)*40,s=.5+(i%3)*.08;spear(x+20,y-30,.4*s,-.7);
      horse(x,y,s,-1,{body:['#1a1210','#2a1a14'][i%2],phase:t*13+i,amp:1,rider:{robe:'#3a1414',hat:'#0a0b14'}});}});
  ctx.fillStyle='rgba(20,30,90,.4)';ctx.fillRect(0,0,W,H);blizzard(t,170,.9);
}
function split13(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>goldA13(t,.3+.5*u));panel(540,()=>persuade13(t,.3+.5*u));ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1090,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1094);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function caravan13(t,u){
  zoom(1.0+.1*u,1250,()=>{campBG(t,true);
    for(let i=0;i<3;i++){const x=1300-u*1100-i*330,y=1330+(i%2)*50;horse(x,y,.95-i*.08,-1,{body:['#3a2a20','#5a4030','#2a1c14'][i],phase:t*11+i,amp:1,rider:i==0?{robe:'#3a2c22',hat:'#1a1410'}:null});
      if(i>0){ell(x,y-150,110,56,'#6a5230');ell(x+40,y-170,70,40,'#8a6a3a');}}
    for(let i=0;i<3;i++)foot(300+i*160,1700-i*30,1.4,.7);});
  ctx.fillStyle='rgba(20,30,90,.3)';ctx.fillRect(0,0,W,H);blizzard(t,140,.8);
}
function forge13(t,u){
  const hit=Math.max(0,Math.sin(t*9.5));
  zoom(1.0+.1*u,1250,()=>{smithBG(t,true);forgeD(270,1400,1.55,t,true);anvilD(790,1580,1.45,.5+.5*hit);
    swordD(780,1220,.95,-.12,1,false);
    ctx.save();ctx.translate(960,1180-hit*70);ctx.rotate(-.9+hit*.8);ctx.fillStyle='#4a2f1a';ctx.fillRect(-12,-40,24,260);rr(-70,-70,150,60,10);ctx.fillStyle='#6b7080';ctx.fill();ctx.restore();
    sparks(t,780,1160,26,1.6,6);});
  ctx.fillStyle='rgba(255,120,30,'+(.16+.08*hit)+')';ctx.fillRect(0,0,W,H);
}
function army13(t,u){war12(t,u);ctx.fillStyle='rgba(255,210,90,.12)';ctx.fillRect(0,0,W,H);}
function pale13(t,u){
  zoom(1.0+.26*easeOut(u),1050,()=>{smithBG(t,true);fire(150,1450,1.6,t,1);
    portrait(560,1090,1.85,Object.assign({},SMITH,{mood:-1,look:-1,skin:'#d9c7b0'}));});
  ctx.fillStyle='rgba(60,80,160,.22)';ctx.fillRect(0,0,W,H);
}
function hide13(t,u){
  zoom(1.0+.12*u,1100,()=>{smithBG(t,true);
    portrait(420,1060,1.5,Object.assign({},SMITH,{mood:-1,look:-1,skin:'#d4bfa6'}));
    const k=easeOut(seg(u,.1,.8));wolfHead(820+90*k,1530-60*k,1.1,'#e8c14a','#7a1e18');
    armIn(1260,1620,900+160*k,1560-50*k,'#3a2c22');});
  ctx.fillStyle='rgba(10,10,40,.3)';ctx.fillRect(0,0,W,H);
}
function eyes13(t,u){
  zoom(1.0+.3*easeOut(u),980,()=>{smithBG(t,true);
    portrait(540,1040,2.7,Object.assign({},SMITH,{mood:-1,look:Math.sin(t*3),skin:'#d9c7b0'}));});
  ctx.fillStyle='rgba(60,10,30,.36)';ctx.fillRect(0,0,W,H);
}
