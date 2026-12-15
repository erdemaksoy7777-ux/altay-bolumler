/* ===== B19: kis habercisi ===== */
function storm19(t,u){
  zoom(1.0+.2*easeOut(u),1150,()=>{campBG(t,true);ger(170,1230,.95,0);ger(920,1240,1.0,0);
    ctx.fillStyle='rgba(230,240,255,'+(.12+.06*Math.sin(t*9))+')';ctx.fillRect(0,0,W,H);});
  snow(t,320,-420,1.0);snow(t*1.3,160,-300,.8);
}
function face19(t,u){
  zoom(1.28+.2*easeOut(u),1020,()=>{dark18('#3a4a6a');altay(540,1180,1.9,Math.sin(t*7)*.5,t);});
  ctx.fillStyle='rgba(30,50,110,.28)';ctx.fillRect(0,0,W,H);snow(t,380,-600,1.0);snow(t*1.5,200,-480,.9);
}
function granary19(t,u){ // bos ambar, bos cuvallar
  zoom(1.0+.16*easeOut(u),1200,()=>{yurtIn(t);
    ctx.fillStyle='#4a2c18';ctx.fillRect(120,1280,840,40);
    for(let i=0;i<4;i++){const x=220+i*190,y=1250,h=60+((i*37)%50);
      ctx.fillStyle='#b99a62';ctx.beginPath();ctx.moveTo(x-70,y);ctx.quadraticCurveTo(x-80,y-h,x-20,y-h-40);ctx.lineTo(x+20,y-h-40);ctx.quadraticCurveTo(x+80,y-h,x+70,y);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#6a5030';ctx.lineWidth=6;ctx.stroke();}
    ell(540,1060,150,34,'#2a1a10');ctx.fillStyle='#d9c48a';for(let i=0;i<7;i++)circ(470+i*20,1060,8,'#d9c48a');
    armIn(1220,1600,760,1300,'#8f2f22');});
  ctx.fillStyle='rgba(20,30,90,.22)';ctx.fillRect(0,0,W,H);
}
function ambush19(t,u){
  zoom(1.02+.16*easeOut(u),1300,()=>{night18(t);const k=easeOut(seg(u,0,.6));
    for(let i=0;i<5;i++){const x=110+i*215,y=1470+(i%2)*80;spear(x+60,y-60-k*60,.8,(i<2?.35:-.35));person(x,y,2.8,['#1f3a6e','#2e4a3a','#5a1c14'][i%3],'#202028',t*5+i,i<2?1:-1,null);}
    shade18(540,1000,.5,t,0);});
  ctx.fillStyle='rgba(10,20,80,.28)';ctx.fillRect(0,0,W,H);snow(t,140,-220,.8);
}
function blood19(t,u){
  zoom(1.02+.2*easeOut(u),1250,()=>{night18(t);
    ctx.fillStyle='#e8eefc';ctx.fillRect(0,1500,W,420);
    for(let i=0;i<5;i++)ell(180+i*180,1620+(i%2)*90,70+i*8,24,'rgba(150,15,15,.8)');
    spear(300,1560,1.3,1.35);spear(760,1580,1.3,-1.3);fire(900,1400,1.6,t,1);});
  ctx.fillStyle='rgba(150,20,10,'+(.2+.06*Math.sin(t*9))+')';ctx.fillRect(0,0,W,H);snow(t,100,-120,.7);
}
function warn19(t,u){
  zoom(1.0+.18*easeOut(u),1150,()=>{yurtIn(t);borte(540,1180,1.7,t,false,0);
    ctx.fillStyle='#4a2c18';for(let i=0;i<3;i++)ctx.fillRect(160+i*30,1470-i*26,260,22);});
  ctx.fillStyle='rgba(20,30,90,.2)';ctx.fillRect(0,0,W,H);
}
function letter19(t,u){
  zoom(1.0+.2*easeOut(u),1150,()=>{dark18('#5a3a20');scroll18(540,1180,2.0,.04);
    armIn(-100,1620,170,1350,'#14100e');armIn(1180,1620,910,1350,'#14100e');
    ctx.fillStyle='rgba(255,210,63,'+(.2+.15*Math.sin(t*10))+')';ell(540,1180,320,230,ctx.fillStyle);});
  fire(980,1750,1.6,t,.8);
}
function door19(t,u){
  const k=easeOut(seg(u,0,.8));
  zoom(1.05+.14*easeOut(u),1150,()=>{yurtIn(t);
    ctx.fillStyle='#8a5a34';ctx.fillRect(290,600,500,830);ctx.fillStyle='#e6edff';ctx.fillRect(320,630,440,800);
    for(let i=0;i<6;i++)ell(380+i*60,1380+(i%2)*14,60,26,'#fff');
    ctx.fillStyle='#5a2a1a';ctx.fillRect(320+260*k,630,440-260*k,800);});
  snow(t,200,-420,1.0);
}
function horizon19(t,u){
  zoom(1.0+.14*easeOut(u),1100,()=>{campBG(t,true);ger(260,1240,.9,0);
    ctx.fillStyle='rgba(235,242,255,.85)';ctx.beginPath();ctx.moveTo(0,760);ctx.bezierCurveTo(300,520+Math.sin(t*3)*30,700,900,1080,640);ctx.lineTo(1080,1000);ctx.lineTo(0,1000);ctx.closePath();ctx.fill();
    for(let i=0;i<4;i++)person(150+i*190,1560+(i%2)*60,2.4,PAL[i%PAL.length],HATS[i%4],t*5+i,1,null);});
  snow(t,260,-520,1.0);
}
function wall19(t,u){
  zoom(1.1+.25*easeOut(u),1100,()=>{dark18('#8aa0c8');
    for(let i=0;i<9;i++)ell(130+i*100,900+Math.sin(t*4+i)*60,160,300,'rgba(240,246,255,.55)');});
  snow(t,420,-700,1.0);snow(t*1.4,200,-520,.9);
}
function ask19(t,u){
  zoom(1.08+.14*easeOut(u),1100,()=>{night18(t);altay(540,1120,1.45,Math.sin(t*3),t);
    armIn(-90,1750,340,1570,'#1f4a95');armIn(1170,1750,740,1570,'#1f4a95');});
  ctx.fillStyle='rgba(10,10,50,.2)';ctx.fillRect(0,0,W,H);snow(t,150,-200,.8);
}
function hunt19(t,u){
  zoom(1.0+.14*easeOut(u),1300,()=>{campBG(t,true);
    for(let i=0;i<4;i++){const x=120+i*230+u*160,y=1500+(i%2)*70;spear(x+70,y-60,.9,.1);person(x,y,3.0,PAL[i%PAL.length],HATS[i%4],t*6+i,1,null);}});
  ctx.fillStyle='rgba(20,30,90,.2)';ctx.fillRect(0,0,W,H);snow(t,200,-360,.9);
}
function empty19(t,u){ // korumasiz oba, uzaktan golge
  zoom(1.1-.08*easeOut(u),1150,()=>{night18(t);shade18(820,1060,.55,t,-1);});
  ctx.fillStyle='rgba(10,20,80,.3)';ctx.fillRect(0,0,W,H);snow(t,140,-200,.8);
}
function wood19(t,u){
  zoom(1.0+.16*easeOut(u),1300,()=>{campBG(t,true);
    for(let i=0;i<4;i++){const x=140+i*230+u*200,y=1520+(i%2)*60;person(x,y,3.0,PAL[(i+2)%PAL.length],HATS[i%4],t*6+i,1,null);
      ctx.fillStyle='#5a3a22';ctx.fillRect(x-40,y-210,150,18);ctx.fillRect(x-30,y-232,130,16);}});
  ctx.fillStyle='rgba(20,30,90,.2)';ctx.fillRect(0,0,W,H);snow(t,200,-360,.9);
}
function bare19(t,u){ // bos ambar, bos
  zoom(1.14-.1*easeOut(u),1200,()=>{yurtIn(t);
    ctx.fillStyle='#4a2c18';ctx.fillRect(120,1300,840,34);
    ell(540,1080,170,38,'#2a1a10');ell(540,1200,260,60,'rgba(0,0,0,.35)');});
  ctx.fillStyle='rgba(30,10,10,.22)';ctx.fillRect(0,0,W,H);
}
function split19(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{campBG(t,true);for(let i=0;i<3;i++){spear(360+i*150,1400,.9,.15);person(280+i*150,1500,2.0,PAL[i%PAL.length],HATS[i%4],t*5+i,1,null);}});
  panel(540,()=>{campBG(t,true);for(let i=0;i<3;i++){person(340+i*140,1500,2.0,PAL[(i+1)%PAL.length],HATS[i%4],t*5+i,1,null);ctx.fillStyle='#5a3a22';ctx.fillRect(310+i*140,1300,150,16);}});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
