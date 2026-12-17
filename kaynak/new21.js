/* ===== B21: kis bitti, yabanci ===== */
const STR={robe:'#27303a',hat:'#120f12',fur:'#5a4630',beard:'#241610',mood:0,look:1,skin:'#b8805a'};
function ashfall(t,n){const r=rng(215);for(let i=0;i<n;i++){const sp=.4+r(),x=((r()*1300+Math.sin(t*2+i)*30-t*60*sp)%1300+1300)%1300-100,y=(r()*1920+t*150*sp)%1920;
  ell(x,y,3+r()*7,2+r()*4,r()<.2?'rgba(255,150,60,.9)':'rgba(40,34,34,.75)',r()*3);}}
function smoke21(x,y,t,s){for(let i=0;i<7;i++){const p=(t*.35+i/7)%1;softPuff(x+Math.sin(t+i)*30*s+p*60*s,y-p*520*s,(60+150*p)*s,.3*(1-p));}}
function ruin(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,4,150,18,'rgba(0,0,0,.4)');
  ell(0,-8,135,30,'#1c1614');ctx.strokeStyle='#120d0b';ctx.lineWidth=14;ctx.lineCap='round';
  for(const a of [-2,-1,0,1,2]){ctx.beginPath();ctx.moveTo(a*55,0);ctx.lineTo(a*28+Math.sin(a*3)*20,-95-(a%2)*30);ctx.stroke();}
  for(let i=0;i<9;i++)circ(-100+i*25,-6-(i%3)*7,4+2*Math.sin(t*9+i),'rgba(255,120,40,.85)');ctx.restore();smoke21(x,y-40*s,t+x,s);}
function dawnBG(t){drawSky([[0,'#26284e'],[.5,'#7a5266'],[.82,'#d98a58'],[1,'#f4c58a']],1150);mountains(1140,230,'#4a3f66',21,0,'#d9d6e8',1920);
  ctx.fillStyle=lg(0,1100,0,1920,[[0,'#5a4a46'],[1,'#1d1718']]);ctx.fillRect(-80,1100,W+160,900);}
function ash21(t,u){zoom(1.06+.2*u,1000,()=>{dawnBG(t);ruin(190,1230,1.5,t);ruin(920,1190,1.2,t*1.2);
    borte(560,1010,1.75,t,false,0);smoke21(120,1900,t,1.6);});ashfall(t,120);
  ctx.fillStyle='rgba(200,80,20,'+(.1+.05*Math.sin(t*11))+')';ctx.fillRect(0,0,W,H);}
function dig21(t,u){zoom(1.15+.18*easeOut(u),1350,()=>{dawnBG(t);ruin(540,1560,2.6,t);
    ctx.save();ctx.translate(430,1110);ctx.rotate(.2+.05*Math.sin(t*9));borte(0,0,1.15,t,false,0);ctx.restore();
    armIn(560,1330,690+40*Math.sin(t*9),1520,'#8f2f22');armIn(300,1340,520-40*Math.sin(t*9),1540,'#8f2f22');});ashfall(t,90);}
function barn21(t,u){zoom(1.02+.14*easeOut(u),1300,()=>{dawnBG(t);ger(540,1200,1.5,0);
    for(let r=0;r<3;r++)for(let i=0;i<6-r;i++)sack(170+i*150+r*75,1600-r*120,1.0,true);
    for(let i=0;i<4;i++)person(140+i*270,1780,2.6,PAL[i%PAL.length],HATS[i%4],t*6+i,1,null);});}
function ashes21(t,u){zoom(1.2-.16*easeOut(u),1300,()=>{dawnBG(t);ruin(230,1330,1.7,t);ruin(830,1290,1.5,t*1.1);ruin(540,1600,2.2,t*.9);
    person(360,1780,2.6,PAL[5],HATS[1],t*2,1,null);person(760,1800,2.4,PAL[1],HATS[2],t*2+1,-1,null);});ashfall(t,110);}
function springBG(t){drawSky([[0,'#3f7fd0'],[.6,'#9fd0f0'],[1,'#fff0c8']],1100);sunGlow(850,720,420,.95);mountains(1100,260,'#5a6f9a',8,0,'#ffffff',1920);
  drawGround(1090,0,false);grass(1090,0,31,60,false);
  ctx.fillStyle='#7fc4e8';ctx.beginPath();ctx.moveTo(420,1100);ctx.bezierCurveTo(700,1300,100,1550,520,1920);ctx.lineTo(800,1920);ctx.bezierCurveTo(360,1540,850,1300,500,1100);ctx.fill();
  const r=rng(9);for(let i=0;i<30;i++){const x=r()*1080,y=1250+r()*650;circ(x,y,7+2*Math.sin(t*5+i),r()<.5?'#ffd23f':'#fff');}}
function spring21(t,u){zoom(1.0+.16*easeOut(u),1200,()=>{springBG(t);ger(180,1220,.8,0);ger(930,1210,.75,0);
    for(let i=0;i<3;i++)person(690+i*120,1420+i*30,2.0,PAL[i],HATS[i],t*4+i,-1,null);
    horse(-60+u*380,1620,1.5,1,{body:'#7a5836',phase:t*9,amp:1});});}
function rider21(t,u){const k=easeOut(u);zoom(1.02+.1*u,1200,()=>{springBG(t);
    horse(330+k*120,1300+k*330,1.2+k*1.6,1,{body:'#2c2422',mane:'#0e0a08',phase:t*11,amp:1,rider:{robe:STR.robe,hat:STR.hat}});});
  ctx.fillStyle='rgba(10,10,30,.12)';ctx.fillRect(0,0,W,H);}
function bigBow(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.lineCap='round';
  ctx.strokeStyle='#8a4a1e';ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(0,-330);ctx.bezierCurveTo(190,-250,60,-80,120,0);ctx.bezierCurveTo(60,80,190,250,0,330);ctx.stroke();
  ctx.strokeStyle='#e8c14a';ctx.lineWidth=30;ctx.beginPath();ctx.moveTo(116,-44);ctx.lineTo(116,44);ctx.stroke();
  ctx.strokeStyle='#f4ead0';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,-330);ctx.lineTo(0,330);ctx.stroke();
  ctx.fillStyle='#c0261c';for(const d of [-1,1])poly([[0,d*300],[-46,d*300+70],[-6,d*300+60]],'#c0261c');ctx.restore();}
function bow21(t,u){zoom(1.0+.25*easeOut(u),1100,()=>{springBG(t);horse(470,1720,4.6,1,{body:'#2c2422',mane:'#0e0a08',phase:0,amp:0,pack:'#6e5430'});
    bigBow(520+8*Math.sin(t*6),1120,1.35,-.35+.04*Math.sin(t*5));});
  ctx.fillStyle='rgba(20,10,30,.16)';ctx.fillRect(0,0,W,H);}
function shock21(t,u){zoom(1.2+.25*easeOut(u),900,()=>{springBG(t);borte(540,1030,1.9,t,false,0);});
  ctx.fillStyle='rgba(60,10,30,.22)';ctx.fillRect(0,0,W,H);}
function guest21(t,u){zoom(1.02+.14*easeOut(u),1150,()=>{yurtIn(t);portrait(540,1080,1.8,Object.assign({},STR,{mood:1,look:Math.sin(t*3)}));
    bread(350,1520,1.3);fire(850,1560,1.6,t,1);});}
function spy21(t,u){zoom(1.2+.3*easeOut(u),1040,()=>{dark18('#3a1a14');portrait(540,1100,2.0,Object.assign({},STR,{mood:1,look:Math.sin(t*5)*1.8}));});
  ctx.fillStyle='rgba(20,0,40,.3)';ctx.fillRect(0,0,W,H);
  ctx.fillStyle=lg(0,0,1080,0,[[0,'rgba(0,0,0,.85)'],[.5,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.6)']]);ctx.fillRect(0,0,W,H);}
function chain21(t,u){zoom(1.02+.18*easeOut(u),1350,()=>{dawnBG(t);tiedMan(540,1700,5.2,t,true);
    for(const x of [150,930]){spear(x+60,1500,1.0,x<500?.1:-.1);person(x,1660,3.2,'#5a1c14','#202028',t*3+x,x<500?1:-1,null);}});}
function mute21(t,u){zoom(1.25+.3*easeOut(u),1060,()=>{dark18('#2a2438');portrait(540,1100,2.0,Object.assign({},STR,{mood:1,look:0}));
    ctx.strokeStyle='#c9a36a';ctx.lineWidth=34;ctx.lineCap='round';for(const y of [1390,1450]){ctx.beginPath();ctx.moveTo(150,y);ctx.lineTo(930,y+30);ctx.stroke();}});
  ctx.fillStyle='rgba(10,20,60,.22)';ctx.fillRect(0,0,W,H);}
function split21(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{yurtIn(t);portrait(540,1080,1.3,Object.assign({},STR,{mood:1}));fire(560,1450,1,t,1);});
  panel(540,()=>{dawnBG(t);tiedMan(540,1500,3.6,t,true);});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
