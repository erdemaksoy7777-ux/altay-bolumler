/* ===== B30: kurultay, sartli bey kilicini kavradi (katilimcinin gozunden) ===== */
function sword30(x,y,s,ang,pull){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);
  rr(-34,60+pull,68,560,30);ctx.fillStyle='#4a2c18';ctx.fill();rr(-34,60+pull,68,70,26);ctx.fillStyle='#c9a13a';ctx.fill();
  rr(-18,420+pull,36,200,18);ctx.fillStyle='#6a4228';ctx.fill();
  rr(-120,-10,240,48,22);ctx.fillStyle='#d8b445';ctx.fill();rr(-120,-10,240,16,8);ctx.fillStyle='#f3dc86';ctx.fill();
  rr(-30,-200,60,200,26);ctx.fillStyle='#2e1b10';ctx.fill();for(let i=0;i<6;i++){ctx.fillStyle='#5a3a22';ctx.fillRect(-30,-190+i*32,60,8);}
  circ(0,-214,36,'#d8b445');ctx.restore();}
function fist30(cx,cy,s,white,t){sword30(cx,cy+40*s,1.25*s,0,0);
  const sk='#a8704a';for(let i=0;i<4;i++){rr(cx-140*s,cy-170*s+i*66*s,280*s,62*s,30*s);ctx.fillStyle=shade(sk,1-i*.04);ctx.fill();
    circ(cx-128*s,cy-140*s+i*66*s,34*s,white?'#e9d2b8':shade(sk,1.1));circ(cx+120*s,cy-140*s+i*66*s,28*s,shade(sk,.85));}
  ell(cx+150*s,cy+130*s,60*s,100*s,shade(sk,.9),.5);
  if(white)for(let i=0;i<4;i++){ctx.fillStyle='rgba(255,245,230,.5)';ctx.beginPath();ctx.arc(cx-128*s,cy-140*s+i*66*s,20*s+Math.sin(t*20+i)*2,0,Math.PI*2);ctx.fill();}}
function altayEdge30(t){armIn(-150,2000,60,1760,'#2a3a6a');circ(60,1750,62,'#b47a52');}
function hook30(t,u){zoom(1.16-.08*easeOut(u),1250,()=>{bg29('#6a2e20',t);
    tug29(170,1250,1.0,t,'#2a2a30');tug29(910,1250,1.0,t+.5,'#c4281d');
    portrait(540,1010,2.15,Object.assign({},BEYS,{look:0,mood:-1}));
    sword30(430,1500+10*easeOut(u),1.3,.35,0);ctx.fillStyle='rgba(0,0,0,.0)';
    const fx=470,fy=1480;for(let i=0;i<3;i++){rr(fx-100,fy-70+i*52,200,48,22);ctx.fillStyle='#a8704a';ctx.fill();}
    altayEdge30(t);});
  ctx.fillStyle='rgba(150,30,20,.12)';ctx.fillRect(0,0,W,H);}
function grip30(t,u){zoom(1.1+.25*u,1300,()=>{bg29('#4a2418',t);fist30(540,1250,1.25,false,t);});
  ctx.fillStyle='rgba(150,30,20,.14)';ctx.fillRect(0,0,W,H);}
function gift30(t,u){zoom(1.06+.12*u,1250,()=>{bg29('#3a2a1a',t);
    portrait(540,1000+50*easeOut(seg(u,0,.5)),2.0,Object.assign({},BEYG,{look:Math.sin(t*4)*.3,mood:1}));
    ell(540,1650,300,70,BEYG.fur,0);sack(720,1630,1.9,false);armIn(1200,1900,900,1600,'#2f6a4a');});
  ctx.fillStyle='rgba(30,70,40,.12)';ctx.fillRect(0,0,W,H);}
function knuckle30(t,u){zoom(1.5+.2*u,1250,()=>{bg29('#3a1a1a',t);fist30(540,1240,1.3,true,t);});
  ctx.fillStyle='rgba(120,20,10,.18)';ctx.fillRect(0,0,W,H);}
function alliance30(t,u){zoom(1.1+.12*u,1300,()=>{bg29('#4a2a1a',t);
    const k=easeOut(u);tug29(540,1500,1.6,t,'#c4281d');
    armIn(-120,1800,lerp(100,360,k),1400,'#2f6a4a');armIn(1200,1800,lerp(980,740,k),1400,'#4a5a8a');armIn(540,2100,540,lerp(1700,1500,k),'#6a2f6a');
    circ(lerp(100,360,k),1390,58,'#b47a52');circ(lerp(980,740,k),1390,58,'#a8704a');circ(540,lerp(1700,1480,k),58,'#c18a62');});
  ctx.fillStyle='rgba(120,60,10,.1)';ctx.fillRect(0,0,W,H);}
function tugs30(t,u){zoom(1.04+.1*u,1300,()=>{springBG(t);
    for(let i=0;i<7;i++){const a=Math.PI*(.12+.76*i/6);tug29(540+Math.cos(a)*430,1250+Math.sin(a)*190+60-120*easeOut(u),.75+.12*Math.sin(a),t+i*.3,['#c4281d','#2a2a30','#e8c14a'][i%3]);}
    dustRise(t,300,1700,6,1.2);dustRise(t,780,1710,6,1.2);});
  ctx.fillStyle='rgba(255,140,60,.1)';ctx.fillRect(0,0,W,H);}
function eyes30(t,u){zoom(1.02+.1*u,1200,()=>{bg29('#3a2a3a',t);
    const cfg=[[200,860,.9,BEYG],[540,780,1.0,BEYS],[880,860,.9,BEYG],[290,1360,1.05,BEYS],[790,1360,1.05,BEYG]];
    cfg.forEach((c,i)=>portrait(c[0],c[1],c[2],Object.assign({},c[3],{look:0,mood:i%2?-1:0})));
    altayEdge30(t);});
  ctx.fillStyle='rgba(30,10,60,.12)';ctx.fillRect(0,0,W,H);}
function leave30(t,u){zoom(1.06+.08*u,1250,()=>{bg29('#3a1a1a',t);
    portrait(lerp(540,930,easeOut(u)),1050,2.0,Object.assign({},BEYS,{look:-1,mood:-1}));
    sword30(lerp(430,820,easeOut(u)),1500,1.2,.3,0);});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function doorBG30(t,open){ctx.fillStyle='#1a1410';ctx.fillRect(-80,-80,W+160,H+160);
  const g=lg(0,500,0,1700,[[0,'#bfe0ff'],[.6,'#fff0c8'],[1,'#8aa860']]);rr(300,520,480,1180,18);ctx.fillStyle=g;ctx.fill();
  const w=480*(1-open);ctx.fillStyle='#3a2616';ctx.fillRect(300,520,w,1180);ctx.fillStyle='#5a3a22';for(let i=0;i<8;i++)ctx.fillRect(300,540+i*150,w,10);
  ctx.fillStyle=rg(540,1100,50,700,[[0,'rgba(255,240,200,.25)'],[1,'rgba(255,240,200,0)']]);ctx.fillRect(-80,300,W+160,1500);}
function door30(t,u){zoom(1.05+.08*u,1250,()=>{doorBG30(t,seg(u,0,.45));
    const bx=lerp(300,620,easeOut(seg(u,.2,.9)));ctx.fillStyle='#0c0a10';ell(bx,1330,70,84,'#0c0a10');
    poly([[bx-110,1700],[bx-80,1400],[bx+80,1400],[bx+110,1700]],'#0c0a10');rr(bx-80,1270,160,60,30);ctx.fillStyle='#0c0a10';ctx.fill();
    ctx.strokeStyle='#0c0a10';ctx.lineWidth=18;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bx+60,1480);ctx.lineTo(bx+120,1680);ctx.stroke();});
  ctx.fillStyle='rgba(255,220,150,.08)';ctx.fillRect(0,0,W,H);}
function ask30(t,u){zoom(1.04+.08*u,1250,()=>{doorBG30(t,1);altay(300,1650,1.9,.6+.3*Math.sin(t*3),t);});
  ctx.fillStyle='rgba(30,10,60,.15)';ctx.fillRect(0,0,W,H);}
function think30(t,u){zoom(1.25+.2*easeOut(u),1020,()=>{doorBG30(t,1);altay(540,1290,1.9,Math.sin(t*5)*.5,t);});
  ctx.fillStyle='rgba(30,10,60,.25)';ctx.fillRect(0,0,W,H);}
function ride30(t,u){zoom(1.04+.08*u,1250,()=>{springBG(t);
    horse(lerp(150,950,easeOut(u)),1560,1.7,1,{body:'#3a2a20',rim:'rgba(255,200,120,.8)',phase:t*8,amp:.5,rider:{robe:'#2a3a6a',hat:'#101018'}});
    dustRise(t,lerp(150,950,easeOut(u))-100,1600,6,1.4);});
  ctx.fillStyle='rgba(255,140,60,.1)';ctx.fillRect(0,0,W,H);}
function scatter30(t,u){zoom(1.05+.1*u,1250,()=>{bg29('#4a2018',t);
    const r=seg(u,.1,.9)*.9;ctx.save();ctx.translate(540,1900);ctx.rotate(r);ctx.translate(-540,-1900);tug29(540,1900,2.4,t,'#c4281d');ctx.restore();
    portrait(220,1080,1.2,Object.assign({},BEYG,{look:-1,mood:-1}));portrait(870,1100,1.2,Object.assign({},BEYS,{look:1,mood:-1}));
    dustRise(t,540,1750,8,1.6);});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function close30(t,u){zoom(1.04+.08*u,1250,()=>{doorBG30(t,1-easeOut(seg(u,.1,.8)));altay(300,1650,1.7,.6,t);});
  ctx.fillStyle='rgba(30,10,60,.18)';ctx.fillRect(0,0,W,H);}
function army30(t,u){zoom(1.02+.1*u,1250,()=>{springBG(t);
    for(let i=0;i<6;i++){tug29(150+i*160,1160+(i%2)*40,.55,t+i*.3,['#c4281d','#2a2a30'][i%2]);
      horse(lerp(80,0,u)+120+i*165,1450+(i%3)*60,.7+.08*(i%3),-1,{body:['#241a14','#3a2a20','#34261c'][i%3],rim:'rgba(255,200,120,.8)',phase:t*7+i,amp:.35,rider:{robe:'#202028',hat:'#101018'}});}
    dustRise(t,500,1700,8,1.6);});
  ctx.fillStyle='rgba(120,40,10,.14)';ctx.fillRect(0,0,W,H);}
function split30(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{springBG(t);horse(540+Math.sin(t*3)*20,1560,1.7,1,{body:'#3a2a20',rim:'rgba(255,200,120,.8)',phase:t*8,amp:.5,rider:{robe:'#2a3a6a',hat:'#101018'}});});
  panel(540,()=>{springBG(t);tug29(540,1500,1.6,t,'#c4281d');horse(300,1650,.9,-1,{body:'#241a14',phase:t*7,amp:.3,rider:{robe:'#202028',hat:'#101018'}});horse(780,1650,.9,-1,{body:'#34261c',phase:t*7+1,amp:.3,rider:{robe:'#202028',hat:'#101018'}});});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function end30(t,u){zoom(1.04+.06*u,1250,()=>{doorBG30(t,1);altay(300,1700,1.8,.4,t);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.55,.95);if(a>0){ctx.globalAlpha=a;hook30(t,0);ctx.globalAlpha=1;}}
