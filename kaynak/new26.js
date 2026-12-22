/* ===== B26: casus ===== */
function sil26(x,y,s,t,rim){ // sirti donuk, yuzu golgede obali silueti (yuz YOK)
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ell(0,4,86,12,'rgba(0,0,0,.4)');
  poly([[-70,0],[-62,-120],[-46,-170],[-30,-182],[30,-182],[46,-170],[62,-120],[70,0]],'#0b0912');
  circ(0,-212,38,'#07060c');
  poly([[-44,-226],[44,-226],[34,-262],[-34,-262]],'#0e0b13');
  ctx.fillStyle='#17121a';ctx.beginPath();ctx.moveTo(-64,-176);ctx.quadraticCurveTo(0,-142,64,-176);ctx.lineTo(56,-150);ctx.quadraticCurveTo(0,-118,-56,-150);ctx.closePath();ctx.fill();
  ctx.fillStyle='#2a1c12';ctx.fillRect(-52,-92,104,10);
  if(rim){ctx.strokeStyle='rgba(255,150,70,'+(.55+.2*Math.sin(t*9))+')';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-70,0);ctx.lineTo(-62,-120);ctx.lineTo(-46,-170);ctx.lineTo(-30,-182);ctx.stroke();ctx.beginPath();ctx.arc(0,-212,38,Math.PI*.9,Math.PI*1.3);ctx.stroke();}
  ctx.restore();}
function campN26(t){nightBG(t,1000,true);ger(160,1240,.95,0);ger(930,1250,1.0,0);}
function hook26(t,u){zoom(1.32-.22*easeOut(u),1250,()=>{campN26(t);
    ger(820,1230,1.7,0);
    ctx.fillStyle='#050408';ctx.fillRect(786,1130,68,104);
    sil26(820+Math.sin(t*4)*10,1236,.55,t,true);
    fire(250,1640,1.6,t,1);
    borte(420,1520,2.3,t,false,0);});
  ctx.fillStyle='rgba(140,30,10,.14)';ctx.fillRect(0,0,W,H);}
function shadow26(t,u){zoom(1.12+.22*u,1180,()=>{campN26(t);
    ger(540,1260,2.4,0);
    ctx.fillStyle='#050408';ctx.fillRect(478,1100,124,150);
    sil26(380+300*easeOut(u),1255,1.0,t,true);
    fire(160,1700,1.4,t,1);});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function horses26(t,u){zoom(1.02+.1*u,1250,()=>{springBG(t);
    for(let i=0;i<4;i++)horse(-120+i*260+u*340,1560+(i%2)*90,1.4,1,{body:['#9a6a3c','#6a4a30','#c8a06a','#7a5836'][i],rim:'rgba(255,232,170,.9)',phase:t*4+i,amp:.3});
    person(900-u*120,1480,4.2,'#6b2d2a','#2a1c12',t*3,-1,null);dustRise(t,300,1700,6,1.4);dustRise(t,720,1720,6,1.4);});}
function count26(t,u){zoom(1.04+.1*u,1150,()=>{dark18('#4a3410');
    portrait(780,900,1.3,{...KOMSU,mood:1,look:-1.6});
    const n=1+Math.floor(easeOut(u)*7);
    for(let i=0;i<n;i++)nugget24(160+i*100,1560-(i%2)*60,1.0,i*.6);
    sack(860,1640,1.6,true);
    glint23(300,1440,70,Math.max(0,Math.sin(t*10)));});
  ctx.fillStyle='rgba(120,20,10,.10)';ctx.fillRect(0,0,W,H);}
function grin26(t,u){zoom(1.12+.18*u,1050,()=>{dark18('#4a2a18');
    portrait(540,1010,1.95,{...KOMSU,mood:1,look:Math.sin(t*5)*.8});
    nugget24(220,1620,1.5,.3);glint23(250,1500,80,Math.max(0,Math.sin(t*9)));});
  ctx.fillStyle='rgba(120,20,10,.12)';ctx.fillRect(0,0,W,H);}
function track26(t,u){zoom(1.02+.12*u,1250,()=>{nightBG(t,950,false);
    const r=rng(6);for(let i=0;i<14;i++){const k=i/13,x=700-k*480+(r()-.5)*30,y=1180+k*520,s=.55+k*.9;ell(x,y,18*s,9*s,'rgba(8,6,16,.9)');ell(x+2,y-2,18*s,9*s,'rgba(255,190,110,.18)');}
    altay(300,1620,1.4,.8,t);fire(440,1480,1.0,t,1);});
  ctx.fillStyle='rgba(20,20,90,.18)';ctx.fillRect(0,0,W,H);}
function sil_s26(t,u){zoom(1.02+.14*u,1250,()=>{campN26(t);
    fire(540,1790,1.3,t,1);sil26(540,1740,3.4,t,true);});
  ctx.fillStyle='rgba(20,20,90,.16)';ctx.fillRect(0,0,W,H);}
function eyes26(t,u){zoom(1.3+.2*easeOut(u),1020,()=>{dark18('#3a2a3a');altay(540,1290,1.9,Math.sin(t*7)*.6,t);});
  ctx.fillStyle='rgba(30,10,60,.28)';ctx.fillRect(0,0,W,H);}
function ask26(t,u){zoom(1.04+.1*u,1250,()=>{campN26(t);
    fire(300,1790,1.3,t,1);sil26(300,1730,2.9,t,true);
    altay(800,1500,1.5,.6+.3*Math.sin(t*3),t);});
  ctx.fillStyle='rgba(20,20,90,.12)';ctx.fillRect(0,0,W,H);}
function catch26(t,u){zoom(1.02+.1*u,1250,()=>{nightBG(t,1000,true);
    sil26(560,1690,2.6,t,true);
    for(const d of [-1,1]){const x=560+d*(520-380*easeOut(u));spear(x+d*40,1450,1.1,d*.08);person(x,1680,3.6,'#1f3a6e','#202028',t*5,-d,null);}
    fire(150,1760,1.0,t,1);});}
function flee26(t,u){zoom(1.04+.06*u,1250,()=>{nightBG(t,1000,true);
    sil26(330,1700,2.6,t,true);person(180,1690,3.6,'#1f3a6e','#202028',t*3,1,null);
    person(380+620*u,1520,2.0,'#07060c','#07060c',t*9,1,null);
    for(let i=0;i<5;i++)ell(380+620*u-60-i*40,1530+i*2,24,7,'rgba(0,0,0,'+(.4-i*.07)+')');
    fire(120,1780,.9,t,1);});
  ctx.fillStyle='rgba(20,20,90,.16)';ctx.fillRect(0,0,W,H);}
function letter26(t,u){zoom(1.04+.1*u,1250,()=>{dark18('#4a3410');
    scroll18(540,1250,1.55,-.1+.06*Math.sin(t*3));
    sil26(220,1740+(1-easeOut(u))*160,2.0,t,true);
    glint23(760,1100,70,Math.max(0,Math.sin(t*9)));});}
function risk26(t,u){zoom(1.04+.1*u,1250,()=>{dark18('#3a2a2a');
    altay(300,1450,1.7,.5+.4*Math.sin(t*4),t);
    shade18(800,1330,1.2,t,Math.sin(t*3));});
  ctx.fillStyle='rgba(120,10,10,.14)';ctx.fillRect(0,0,W,H);}
function split26(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{nightBG(t,1000,true);sil26(300,1690,2.3,t,true);person(100,1680,3.2,'#1f3a6e','#202028',t*4,1,null);person(500,1680,3.2,'#1f3a6e','#202028',t*4+1,-1,null);});
  panel(540,()=>{dark18('#4a3410');scroll18(540,1300,1.2,-.1+.05*Math.sin(t*3));});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function end26(t,u){zoom(1.05+.08*u,1100,()=>{campN26(t);
    fire(540,1800,1.2,t,1);sil26(540,1700,3.2+.9*u,t,true);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.55,.95);if(a>0){ctx.globalAlpha=a;hook26(t,0);ctx.globalAlpha=1;}}
