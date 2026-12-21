/* ===== B25: atlar ===== */
const KOMSU={robe:'#6b2d2a',hat:'#2a1c12',fur:'#7a5a36',beard:'#3a2616',mood:1,look:0,skin:'#b8805a'};
function hook25(t,u){zoom(1.32-.22*easeOut(u),1250,()=>{springBG(t);
    riderLine(t,5,1000,1100,120,300,.42,.55,71,-1);riderLine(t,5,1000,1100,780,960,.42,.55,72,-1);dustRise(t,230,1130,4,1.3);dustRise(t,830,1140,4,1.3);
    ctx.fillStyle='rgba(60,30,6,.18)';ctx.fillRect(-80,-80,W+160,H+160);
    borte(540,1460,2.3,t,false,0);});
  ctx.fillStyle='rgba(140,30,10,.14)';ctx.fillRect(0,0,W,H);}
function ridge25(t,u){zoom(1.04+.14*u,1150,()=>{springBG(t);
    riderLine(t,10,1000,1450,40,1040,.5,1.0,81,-1);dustRise(t,260,1450,5,1.5);dustRise(t,820,1480,5,1.5);});
  ctx.fillStyle='rgba(140,30,10,.16)';ctx.fillRect(0,0,W,H);}
function fence25(){ctx.fillStyle='#5a3a1c';for(let i=0;i<8;i++)ctx.fillRect(40+i*140,1360,18,170);ctx.fillRect(20,1400,1060,16);ctx.fillRect(20,1470,1060,16);}
function empty25(t,u){zoom(1.02+.1*u,1250,()=>{springBG(t);fence25();
    horse(280,1620,1.4,1,{body:'#6a4a30',phase:t*3,amp:.25});horse(600,1640,1.35,-1,{body:'#8a6a44',phase:t*3+1,amp:.25});
    borte(880,1380,1.15,t,false,0);});
  ctx.fillStyle='rgba(30,20,60,.14)';ctx.fillRect(0,0,W,H);}
function oba25(t,u){zoom(1.0+.14*u,1250,()=>{springBG(t);
    riderLine(t,7,1180,1700,80,1000,.75,1.35,91,1);dustRise(t,300,1750,6,1.5);dustRise(t,800,1780,6,1.5);});
  ctx.fillStyle='rgba(120,60,10,.10)';ctx.fillRect(0,0,W,H);}
function yaya25(t,u){zoom(1.02+.1*u,1250,()=>{springBG(t);
    riderLine(t,5,960,1080,60,1000,.3,.4,93,-1);
    person(400,1640,4.6,'#2f6f4a','#241a14',t*5,1,null);
    ctx.strokeStyle='#d9b678';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(500,1380);ctx.quadraticCurveTo(700,1440,800,1640);ctx.stroke();
    ctx.beginPath();ctx.ellipse(800,1660,40,18,0,0,Math.PI*2);ctx.stroke();
    fence25();});
  ctx.fillStyle='rgba(30,20,60,.18)';ctx.fillRect(0,0,W,H);}
function bey25(t,u){zoom(1.1+.16*u,1050,()=>{dark18('#4a2a18');
    portrait(540,1010,1.95,{...KOMSU,look:Math.sin(t*6)*.5});});
  ctx.fillStyle='rgba(120,20,10,.10)';ctx.fillRect(0,0,W,H);}
function rowh25(t,u){zoom(1.0+.1*u,1250,()=>{springBG(t);
    for(let i=0;i<5;i++)horse(130+i*200,1330+(i%2)*110,1.15+(i%2)*.15,i%2?-1:1,{body:['#9a6a3c','#c8a06a','#6a4a30','#b07a44','#8a5a30'][i],rim:'rgba(255,232,170,.9)',phase:t*4+i,amp:.3});
    for(let i=0;i<4;i++)glint23(180+i*230,1250+(i%2)*60,50,Math.max(0,Math.sin(t*9+i*2)));});}
function kese25(t,u){zoom(1.05+.1*u,1150,()=>{dark18('#4a2a18');
    portrait(780,930,1.3,{...KOMSU,look:-1.5});
    sack(300,1560,2.4,true);nugget24(520,1620,1.1,.3);nugget24(180,1660,.9,-.2);
    glint23(330,1440,70,Math.max(0,Math.sin(t*10)));});
  ctx.fillStyle='rgba(120,20,10,.10)';ctx.fillRect(0,0,W,H);}
function ask25(t,u){zoom(1.04+.1*u,1250,()=>{dark18('#3a2a18');
    portrait(800,950,1.3,{...KOMSU,mood:0,look:-1.5});
    altay(300,1500,1.6,.8,t);
    horse(620,1700,1.5,-1,{body:'#9a6a3c',phase:t*3,amp:.25});});
  ctx.fillStyle='rgba(100,20,10,.10)';ctx.fillRect(0,0,W,H);}
function buyA25(t,u){zoom(1.02+.1*u,1250,()=>{springBG(t);
    person(260,1650,3.4,'#2d6cdf','#1f3a6e',t*3,1,null);person(840,1650,3.4,'#6b2d2a','#2a1c12',t*3+1,-1,null);
    horse(550,1580,1.7,1,{body:'#9a6a3c',rim:'rgba(255,232,170,.9)',phase:t*3,amp:.3});
    sack(380,1800,1.6,true);});}
function gold25(t,u){zoom(1.04+.06*u,1300,()=>{dark18('#4a3410');
    const k=easeOut(seg(u,.1,.85)),n=10-Math.floor(k*8);
    for(let i=0;i<n;i++){const x=300+((i%5)-2)*110,y=1450+Math.floor(i/5)*110;nugget24(x,y,1.0-.1*k,i*.7);}
    sack(820,1700,1.5,false);glint23(380,1380,70,Math.max(0,Math.sin(t*10)));});}
function breed25(t,u){zoom(1.04+.08*u,1250,()=>{springBG(t);
    horse(430,1560,2.1,1,{body:'#7a5836',rim:'rgba(255,232,170,.9)',phase:t*3,amp:.25});
    foal(780,1620,1.5,t,0,-1);});}
function grow25(t,u){zoom(1.04+.06*u,1300,()=>{springBG(t);
    horse(330,1560,2.0,1,{body:'#7a5836',phase:t*3,amp:.25});
    foal(740,1660-70*u,1.2+1.0*u,t,0,-1);
    ctx.fillStyle='rgba(10,10,40,'+(.25*Math.abs(Math.sin(u*9)))+')';ctx.fillRect(-80,-80,W+160,H+160);});}
function split25(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{springBG(t);person(300,1650,3.0,'#2d6cdf','#1f3a6e',t*3,1,null);person(780,1650,3.0,'#6b2d2a','#2a1c12',t*3+1,-1,null);horse(540,1580,1.5,1,{body:'#9a6a3c',phase:t*3,amp:.3});});
  panel(540,()=>{springBG(t);horse(420,1580,1.8,1,{body:'#7a5836',phase:t*3,amp:.25});foal(720,1630,1.3,t,0,-1);});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function end25(t,u){zoom(1.05,1100,()=>{dark18('#2a1c10');
    for(let i=0;i<3;i++)person(260+i*270,1500+(i%2)*40,2.9,PAL[(i+4)%PAL.length],HATS[i%4],t*1.5+i,i==1?-1:1,null);
    fire(540,1760,.8,t,1);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.55,.95);if(a>0){ctx.globalAlpha=a;hook25(t,0);ctx.globalAlpha=1;}}
