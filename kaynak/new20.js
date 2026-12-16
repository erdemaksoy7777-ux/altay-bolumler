/* ===== B20: kitlik ve baskin ===== */
function burn20(x,y,s,t){ger(x,y,s,0);fire(x-40*s,y-60*s,1.3*s,t+x,1);fire(x+60*s,y-110*s,.9*s,t*1.3+y,1);}
function arrows20(t,n,a){const r=rng(204);ctx.lineCap='round';for(let i=0;i<n;i++){const sp=.7+r(),x=((r()*1400-t*520*sp)%1400+1400)%1400-160,y=((r()*1900+t*1500*sp)%1900)-100;
  ctx.strokeStyle='rgba(235,210,160,'+a+')';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x+52,y-150);ctx.lineTo(x,y);ctx.stroke();poly([[x-14,y-4],[x-6,y+34],[x+12,y+4]],'#e6ecf5');}}
function raid20(t,u){
  zoom(1.08+.2*u,1250,()=>{campBG(t,true);burn20(190,1180,.9,t);ger(900,1200,.95,0);
    raiders(t,560+t*380,1600,3.0,1,3);});
  ctx.fillStyle='rgba(170,40,10,'+(.2+.08*Math.sin(t*14))+')';ctx.fillRect(0,0,W,H);snow(t,200,-520,.9);
}
function charge20(t,u){
  zoom(1.2+.18*u,1200,()=>{campBG(t,true);burn20(860,1180,1.1,t);raiders(t,480+u*240,1650,3.8,1,2);});
  ctx.fillStyle='rgba(150,30,10,.2)';ctx.fillRect(0,0,W,H);snow(t,180,-600,.9);
}
function alone20(t,u){ // savunmasiz oba: anne ve cocuk
  zoom(1.02+.18*easeOut(u),1150,()=>{yurtIn(t);
    portrait(420,1120,1.75,{robe:'#4a2a5a',hat:'#2a1018',fur:'#d9cdb4',mood:-1,look:1,skin:'#c98d63'});
    childFace(760,1370,1.0,t,true);});
  ctx.fillStyle='rgba(200,60,10,'+(.14+.1*Math.sin(t*11))+')';ctx.fillRect(0,0,W,H);
}
function smith20(t,u){
  zoom(1.05+.25*easeOut(u),1050,()=>{smithBG(t,true);fire(150,1450,1.6,t,1);
    portrait(560,1090,1.95,Object.assign({},SMITH,{mood:1,look:Math.sin(t*3)}));});
  ctx.fillStyle='rgba(90,10,10,.2)';ctx.fillRect(0,0,W,H);
}
function open20(t,u){ // demirci kapiyi aciyor, disarida mesaleler
  const k=easeOut(seg(u,0,.8));
  zoom(1.02+.16*easeOut(u),1150,()=>{yurtIn(t);
    ctx.fillStyle='#8a5a34';ctx.fillRect(290,600,500,830);ctx.fillStyle='#10163a';ctx.fillRect(320,630,440,800);
    for(let i=0;i<3;i++){person(400+i*130,1300,2.0,'#1a1016','#07060a',t*6+i,-1,null);fire(400+i*130,1010+(i%2)*40,.6,t+i,1);}
    ctx.fillStyle='#5a2a1a';ctx.fillRect(320+330*k,630,440-330*k,800);
    portrait(200,1180,1.15,Object.assign({},SMITH,{mood:1,look:1}));armIn(230,1500,330+330*k,1100,'#3a2616');});
  ctx.fillStyle='rgba(150,30,10,.14)';ctx.fillRect(0,0,W,H);
}
function ride20(t,u){
  zoom(1.02+.14*u,1300,()=>{campBG(t,true);burn20(900,1150,.7,t);
    for(let i=0;i<3;i++)horse(-60+u*520-i*240+200,1380+(i%2)*90,1.0,1,{body:['#5a3a26','#3d2b20','#7a5836'][i],phase:t*13+i,amp:1,rider:{robe:'#2e4a3a',hat:'#202028'}});
    horse(180+u*520,1620,1.9,1,{body:'#c08a58',mane:'#5a3418',phase:t*13,amp:1,rider:{robe:'#8f2f22',hat:'#a8301f'}});});
  ctx.fillStyle='rgba(10,20,60,.2)';ctx.fillRect(0,0,W,H);snow(t,200,-500,.9);
}
function bow20(t,u){
  zoom(1.08+.16*u,1050,()=>{night18(t);borte(600,1230,1.5,t,true,0);bowShot(330,1150,1.3,t,easeOut(seg(u,0,.7)),0);});
  ctx.fillStyle='rgba(160,60,10,.14)';ctx.fillRect(0,0,W,H);snow(t,140,-260,.8);
}
function rain20(t,u){
  zoom(1.0+.14*easeOut(u),1300,()=>{campBG(t,true);const k=easeOut(seg(u,.15,.7));
    for(let i=0;i<4;i++){const x=150+i*260-k*90,y=1500+(i%2)*100;ctx.save();ctx.translate(x,y);ctx.rotate(-k*(.35+i*.08));person(0,0,2.8,'#1a1016','#07060a',t*3+i,-1,null);ctx.restore();}
    arrows20(t,46,1);});
  ctx.fillStyle='rgba(10,20,60,.22)';ctx.fillRect(0,0,W,H);
}
function army20(t,u){war12(t,u);ctx.fillStyle='rgba(150,20,10,.24)';ctx.fillRect(0,0,W,H);snow(t,120,-200,.7);}
function dawn20(t,u){
  zoom(1.0+.14*easeOut(u),1100,()=>{drawSky([[0,'#1b1c4c'],[.45,'#6d3f6e'],[.8,'#e07a48'],[1,'#ffcf86']],1500);sunGlow(540,1180,300+420*u,.9);
    mountains(1400,240,'#3a2f68',8,60,null,1920);flagPole(380,620,900,1.6);flag(386,640,420,290,t,32);
    for(let i=0;i<5;i++){const x=130+i*205,y=1620+(i%2)*60;spear(x+60,y-60,.75,.05*(i-2));person(x,y,2.6,PAL[i%PAL.length],HATS[i%4],t*4+i,1,null);}});
  snow(t,90,-80,.6);
}
function vow20(t,u){
  zoom(1.18+.22*easeOut(u),1050,()=>{night18(t);burn20(930,1190,.7,t);altay(540,1150,1.7,Math.sin(t*4)*.4,t);});
  ctx.fillStyle='rgba(190,80,20,'+(.14+.06*Math.sin(t*10))+')';ctx.fillRect(0,0,W,H);snow(t,150,-300,.8);
}
function ask20(t,u){
  zoom(1.3+.2*easeOut(u),1020,()=>{dark18('#5a2a18');altay(540,1180,1.9,Math.sin(t*7)*.6,t);});
  snow(t,160,-260,.8);
}
function keep20(t,u){ // A: dolu ambar korunuyor
  zoom(1.02+.16*easeOut(u),1250,()=>{campBG(t,true);burn20(940,1150,.7,t);
    for(let i=0;i<6;i++)sack(230+(i%3)*260+(i>2?120:0),1560+(i>2?110:0),1.7,true);
    for(let i=0;i<3;i++){const x=200+i*340;spear(x+70,1300,.9,.1);person(x,1400,2.6,PAL[i%PAL.length],HATS[i%4],t*5+i,1,null);}});
  ctx.fillStyle='rgba(20,30,90,.18)';ctx.fillRect(0,0,W,H);snow(t,120,-200,.8);
}
function tents20(t,u){
  zoom(1.0+.2*easeOut(u),1200,()=>{campBG(t,true);burn20(210,1260,1.3,t);burn20(830,1230,1.2,t*1.2);burn20(520,1420,1.6,t*.9);});
  ctx.fillStyle='rgba(200,60,10,'+(.22+.08*Math.sin(t*12))+')';ctx.fillRect(0,0,W,H);
}
function flee20(t,u){ // B: aileler kaciyor
  zoom(1.02+.14*u,1300,()=>{campBG(t,true);burn20(150,1150,.8,t);
    for(let i=0;i<5;i++){const x=80+i*220+u*260,y=1480+(i%2)*120,s=i%2?2.0:2.9;person(x,y,s,PAL[(i+1)%PAL.length],HATS[i%4],t*9+i,1,null);}
    horse(330+u*300,1750,1.5,1,{body:'#7a5836',phase:t*11,amp:1});});
  ctx.fillStyle='rgba(20,30,90,.2)';ctx.fillRect(0,0,W,H);snow(t,260,-520,1.0);
}
function left20(t,u){ // erzak geride kaliyor
  zoom(1.2-.14*easeOut(u),1350,()=>{campBG(t,true);
    for(let i=0;i<6;i++)sack(230+(i%3)*260+(i>2?120:0),1420+(i>2?150:0),1.9,true);
    raiders(t,120+u*330,1330,1.2,1,2);});
  ctx.fillStyle='rgba(150,30,10,.18)';ctx.fillRect(0,0,W,H);snow(t,140,-200,.8);
}
function split20(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{campBG(t,true);for(let i=0;i<3;i++)sack(400+i*140,1400,1.4,true);burn20(540,1080,.8,t);});
  panel(540,()=>{campBG(t,true);for(let i=0;i<3;i++)person(380+i*140,1450,2.2,PAL[(i+1)%PAL.length],HATS[i%4],t*8+i,1,null);burn20(540,1080,.5,t);});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
