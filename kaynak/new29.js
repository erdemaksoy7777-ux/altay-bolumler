/* ===== B29: kurultay cagrisi, hediyeyle gelen / sartla gelen ===== */
const BEYG={robe:'#2f6a4a',hat:'#e9dfc6',fur:'#c9b08a',beard:'#3a2616',mood:1,look:0,skin:'#b47a52'};
const BEYS={robe:'#6a2f2f',hat:'#1d1814',fur:'#5a4630',beard:'#14100c',mood:-1,look:0,skin:'#a8704a'};
function torch29(t,x,y,s){const f=.8+.2*Math.sin(t*23+x)+.1*Math.sin(t*37);ctx.fillStyle=rg(x,y,10,520*s,[[0,'rgba(255,190,90,'+(.55*f)+')'],[1,'rgba(255,170,70,0)']]);ctx.fillRect(x-600,y-600,1200,1200);}
function bg29(c,t){dusk28(c);torch29(t,120,900,1);torch29(t,960,950,1);}
function tug29(x,y,s,t,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='#3a2616';ctx.fillRect(-7,-420,14,420);circ(0,-430,22,'#e8c14a');
  rr(-70,-380,140,16,8);ctx.fillStyle='#4a3020';ctx.fill();
  for(let i=-3;i<=3;i++){ctx.strokeStyle=col||'#c4281d';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(i*20,-366);ctx.quadraticCurveTo(i*24+Math.sin(t*5+i)*10,-290,i*30+Math.sin(t*6+i)*16,-190);ctx.stroke();}
  ctx.restore();}
function hook29(t,u){zoom(1.2-.1*easeOut(u),1250,()=>{bg29('#6a2e20',t);
    tug29(260,1300,1.0,t,'#c4281d');tug29(820,1300,1.0,t+.5,'#2a2a30');tug29(540,1360,1.5,t+1,'#c4281d');
    for(let i=0;i<4;i++)horse(120+i*280-(1-easeOut(u))*60,1560+(i%2)*50,.8,-1,{body:['#2a2018','#3a2a20','#34261c','#241a14'][i],rim:'rgba(255,200,120,.8)',phase:t*6+i,amp:.3,rider:{robe:'#202028',hat:'#101018'}});
    altay(540,1700,2.3,.3+.3*Math.sin(t*4),t);});
  ctx.fillStyle='rgba(150,30,20,.12)';ctx.fillRect(0,0,W,H);}
function push29(t,u){zoom(1.1+.2*u,1300,()=>{bg29('#5a2a20',t);
    tug29(540,1800,1.8+.4*u,t,'#c4281d');tug29(180,1400,1.2,t+.4,'#2a2a30');tug29(900,1400,1.2,t+.8,'#2a2a30');
    for(let i=0;i<3;i++)horse(240+i*300,1700+(i%2)*60,1.1+.3*u,-1,{body:'#241a14',rim:'rgba(255,200,120,.8)',phase:t*7+i,amp:.4,rider:{robe:'#202028',hat:'#101018'}});});
  ctx.fillStyle='rgba(150,30,20,.14)';ctx.fillRect(0,0,W,H);}
function hands29(t,u){zoom(1.14+.14*u,1250,()=>{bg29('#5a2a22',t);altay(540,1560,2.1,.5*Math.sin(t*5),t);
    const k=easeOut(u);armIn(-140,1700,lerp(120,330,k),1380,'#2f6a4a');armIn(1220,1700,lerp(960,760,k),1380,'#6a2f2f');
    circ(lerp(120,330,k),1370,56,'#b47a52');circ(lerp(960,760,k),1370,56,'#a8704a');});
  ctx.fillStyle='rgba(120,20,10,.1)';ctx.fillRect(0,0,W,H);}
function faces29(t,u){zoom(1.1+.12*u,1150,()=>{bg29('#4a2418',t);
    portrait(290,1120,1.5,Object.assign({},BEYG,{look:.9+.3*Math.sin(t*4)}));portrait(800,1120,1.5,Object.assign({},BEYS,{look:-.9}));
    ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);});
  ctx.fillStyle='rgba(120,20,10,.1)';ctx.fillRect(0,0,W,H);}
function gift29(t,u){zoom(1.06+.12*u,1250,()=>{bg29('#3a2a1a',t);
    portrait(540,1000+60*easeOut(seg(u,0,.5)),2.0,Object.assign({},BEYG,{look:Math.sin(t*4)*.3}));
    ell(540,1640,300,70,BEYG.fur,0);ell(430,1600,170,60,'#d8c29c',0);sack(720,1630,1.8,false);});
  ctx.fillStyle='rgba(30,70,40,.12)';ctx.fillRect(0,0,W,H);}
function cond29(t,u){zoom(1.06+.12*u,1250,()=>{bg29('#3a1a1a',t);
    portrait(480,1020,2.0,Object.assign({},BEYS,{look:.5*Math.sin(t*3)}));
    ctx.strokeStyle='#2a1a10';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(1180,1700);ctx.lineTo(lerp(900,640,easeOut(u)),1380);ctx.stroke();
    armIn(1260,1900,1000,1600,'#6a2f2f');});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function borte29(t,u){zoom(1.2+.08*u,1300,()=>{bg29('#2a1a24',t);borte(540,1680,2.6,t*.2,false,0);hd28(250,1860,1.2,-.5,.2);
    ctx.fillStyle='rgba(10,10,30,.28)';ctx.fillRect(0,0,W,H);});
  ctx.fillStyle='rgba(20,20,60,.22)';ctx.fillRect(0,0,W,H);}
function circle29(t,u){zoom(1.0+.1*u,1300,()=>{springBG(t);
    for(let i=0;i<7;i++){const a=Math.PI*(.12+.76*i/6);tug29(540+Math.cos(a)*430,1250+Math.sin(a)*190+60,.75+.12*Math.sin(a),t+i*.3,['#c4281d','#2a2a30','#e8c14a'][i%3]);}
    dustRise(t,300,1700,6,1.2);dustRise(t,780,1710,6,1.2);});
  ctx.fillStyle='rgba(255,140,60,.12)';ctx.fillRect(0,0,W,H);}
function ask29(t,u){zoom(1.04+.08*u,1250,()=>{bg29('#3a2a3a',t);
    portrait(220,1180,1.0,Object.assign({},BEYG,{look:1}));portrait(860,1180,1.0,Object.assign({},BEYS,{look:-1}));
    altay(540,1600,1.6,.6+.3*Math.sin(t*3),t);});
  ctx.fillStyle='rgba(30,10,60,.15)';ctx.fillRect(0,0,W,H);}
function think29(t,u){zoom(1.25+.2*easeOut(u),1020,()=>{bg29('#3a2a3a',t);altay(540,1290,1.9,Math.sin(t*5)*.5,t);});
  ctx.fillStyle='rgba(30,10,60,.25)';ctx.fillRect(0,0,W,H);}
function reachA29(t,u){zoom(1.04+.1*u,1250,()=>{bg29('#2a4a30',t);
    portrait(320,1080,1.6,Object.assign({},BEYG,{look:.4,mood:1}));
    portrait(lerp(780,980,easeOut(u)),1180,1.2,Object.assign({},BEYS,{mood:-1,look:1}));
    armIn(-100,1760,230,1500,'#2f6a4a');});
  ctx.fillStyle='rgba(40,90,50,.1)';ctx.fillRect(0,0,W,H);}
function refuse29(t,u){zoom(1.04+.1*u,1250,()=>{bg29('#4a2018',t);
    portrait(lerp(700,560,easeOut(u)),1060,1.7,Object.assign({},BEYS,{look:-.4,mood:-1}));
    portrait(220,1300,.9,Object.assign({},BEYG,{mood:-1,look:1}));});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function whisper29(t,u){zoom(1.02+.1*u,1250,()=>{bg29('#3a2a2a',t);
    ell(240,1720,200,50,BEYG.fur,0);
    armIn(-60,1800,lerp(240,-60,easeOut(seg(u,.2,.7))),1650,'#2f6a4a');
    portrait(420,1000,1.2,Object.assign({},BEYS,{look:.8}));portrait(760,1040,1.2,Object.assign({},BEYG,{look:-.8,mood:-1}));
    for(let i=0;i<6;i++){const p=(t*.6+i/6)%1;circ(300+i*90,1500-p*500,4,'rgba(255,220,130,'+(.7*(1-p))+')');}});
  ctx.fillStyle='rgba(120,20,10,.1)';ctx.fillRect(0,0,W,H);}
function split29(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{bg29('#2a4a30',t);portrait(540,1100,1.5,BEYG);});
  panel(540,()=>{bg29('#4a2018',t);portrait(540,1100,1.5,BEYS);});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function end29(t,u){zoom(1.04+.06*u,1250,()=>{bg29('#4a2418',t);
    tug29(300,1400,1.1,t,'#c4281d');tug29(780,1400,1.1,t+.5,'#2a2a30');altay(540,1700,1.9,0,t);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.55,.95);if(a>0){ctx.globalAlpha=a;hook29(t,0);ctx.globalAlpha=1;}}
