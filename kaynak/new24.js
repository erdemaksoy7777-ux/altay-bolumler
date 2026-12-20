/* ===== B24: altin madeni ===== */
function nugget24(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.scale(s,s);
  poly([[-70,10],[-48,-44],[-6,-62],[40,-48],[72,-4],[58,38],[10,56],[-40,46]],'#e8a317');
  poly([[-48,-44],[-6,-62],[40,-48],[10,-20],[-30,-14]],'#ffd23f');
  poly([[10,-20],[40,-48],[72,-4],[58,38],[30,20]],'#c4800f');
  poly([[-30,-14],[10,-20],[30,20],[10,56],[-40,46],[-70,10]],'#f2b92a');
  poly([[-30,-34],[-6,-48],[8,-40],[-14,-26]],'rgba(255,255,230,.85)');ctx.restore();}
function pick24(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  ctx.fillStyle='#5a3a1c';ctx.fillRect(-9,-120,18,260);
  poly([[-120,-110],[-60,-140],[0,-130],[60,-140],[120,-110],[60,-112],[0,-104],[-60,-112]],'#8a93a3');
  poly([[-120,-110],[-60,-140],[0,-130],[0,-120],[-60,-124]],'#c4ccd8');ctx.restore();}
function mineBG24(t,dim){springBG(t);
  poly([[-120,1250],[160,860],[420,640],[660,560],[900,700],[1200,1250]],'#5b5048');
  poly([[660,560],[900,700],[1200,1250],[760,1250],[700,900]],'#3f352f');
  poly([[160,860],[420,640],[520,860],[300,1250],[-120,1250]],'#6c6055');
  ctx.fillStyle='#0a0806';ctx.beginPath();ctx.moveTo(420,1250);ctx.lineTo(420,1060);ctx.quadraticCurveTo(540,930,660,1060);ctx.lineTo(660,1250);ctx.fill();
  ctx.fillStyle='#6a4524';ctx.fillRect(404,1040,26,220);ctx.fillRect(650,1040,26,220);
  poly([[392,1040],[540,960],[688,1040],[688,1068],[540,990],[392,1068]],'#7a5230');
  const r=rng(77);for(let i=0;i<16;i++){const x=300+r()*480,y=760+r()*400;if(y>1010&&x>400&&x<680)continue;
    glint23(x,y,10+r()*14,.35+.5*Math.abs(Math.sin(t*5+i)));}
  if(dim){ctx.fillStyle='rgba(30,16,8,'+dim+')';ctx.fillRect(-80,-80,W+160,H+160);}}
function hook24(t,u){zoom(1.55-.5*easeOut(u),1300,()=>{dark18('#5a3a10');
    borte(540,1350,2.6,t,false,0);
    ctx.fillStyle='rgba(60,30,6,.35)';ctx.fillRect(-80,-80,W+160,H+160);
    ell(540,1560,420,230,'#c98d63');ell(220,1500,70,150,'#c98d63',.5);ell(860,1500,70,150,'#c98d63',-.5);
    nugget24(540,1400,3.4+.5*u,-.25);
    glint23(470,1330,100,Math.max(0,Math.sin(t*14)));glint23(640,1440,70,Math.max(0,Math.sin(t*11+1)));});
  ctx.fillStyle='rgba(255,200,60,.10)';ctx.fillRect(0,0,W,H);}
function mine24(t,u){zoom(1.25-.2*easeOut(u),1150,()=>{mineBG24(t,.12);
    riderLine(t,6,1060,1180,60,1020,.38,.55,31,1);});
  ctx.fillStyle='rgba(120,20,10,.12)';ctx.fillRect(0,0,W,H);}
function ring24(t,u){zoom(1.0-.12*u,1150,()=>{mineBG24(t,.22);
    riderLine(t,9,1000,1300,-100,1180,.45,.85,41,1);riderLine(t,7,1100,1400,-100,1180,.5,.9,43,-1);
    dustRise(t,300,1450,5,1.4);dustRise(t,800,1480,5,1.4);});
  ctx.fillStyle='rgba(120,20,10,.18)';ctx.fillRect(0,0,W,H);}
function genc24(t,u){zoom(1.04+.1*u,1100,()=>{dark18('#3a2a18');
    portrait(430,980,1.6,{...GENC23,look:Math.sin(t*5)*.6});
    ctx.fillStyle='rgba(15,8,6,.55)';ctx.fillRect(700,820,380,700);
    riderLine(t,5,1180,1500,640,1140,.55,.95,51,-1);});
  ctx.fillStyle='rgba(100,20,10,.16)';ctx.fillRect(0,0,W,H);}
function bey24(t,u){zoom(1.1+.16*u,1050,()=>{dark18('#4a2a18');
    portrait(540,1010,1.95,{...BEY,mood:-1,look:Math.sin(t*9)*.5});
    ctx.strokeStyle='#e8a317';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(380,1260);ctx.lineTo(700,1260);ctx.stroke();});
  ctx.fillStyle='rgba(120,20,10,.16)';ctx.fillRect(0,0,W,H);}
function knife24(t,u){zoom(1.0+.14*u,1200,()=>{mineBG24(t,.3);
    person(250,1660,3.6,'#27303a','#120f12',t*7,1,null);
    dagger18(690,1470,1.55+.25*u,.55);
    glint23(690+Math.sin(.55)*300*1.6,1470-Math.cos(.55)*300*1.6,80,Math.max(0,Math.sin(t*13)));});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function drop24(t,u){zoom(1.04+.08*u,1250,()=>{mineBG24(t,.4);
    for(let i=0;i<4;i++)person(150+i*250,1650,2.6,PAL[(i+1)%PAL.length],HATS[i%4],t*2,i%2?1:-1,null);
    for(let i=0;i<5;i++){const p=clamp(u*1.4-i*.1),y=1000+Math.pow(p,2)*620,x=130+i*220;
      pick24(x,y,1.0,-.6+p*(1.1+i*.15));}
    dustRise(t,540,1750,6,1.6);});}
function silent24(t,u){zoom(1.02+.1*u,1300,()=>{mineBG24(t,.5);
    for(let i=0;i<7;i++)person(60+i*160,1620+(i%2)*40,2.5,PAL[(i+2)%PAL.length],HATS[i%4],t*1.2+i,i<3?1:-1,null);
    for(let i=0;i<5;i++)pick24(140+i*200,1850,.55,1.5+i*.2);});
  ctx.fillStyle='rgba(10,8,20,.2)';ctx.fillRect(0,0,W,H);}
function face24(t,u){zoom(1.04+.1*u,1250,()=>{dark18('#3a2a18');
    portrait(800,950,1.3,{...BEY,mood:-1,look:-1.5});
    altay(300,1500,1.6,.8,t);
    nugget24(540,1560,1.7+.15*Math.sin(t*8),.3);
    glint23(520,1500,70,Math.max(0,Math.sin(t*12)));});
  ctx.fillStyle='rgba(100,20,10,.12)';ctx.fillRect(0,0,W,H);}
function workA24(t,u){zoom(1.02+.12*u,1250,()=>{mineBG24(t,0);
    for(let i=0;i<5;i++){person(100+i*210,1640,2.5,PAL[(i+1)%PAL.length],HATS[i%4],t*6+i,1,null);
      pick24(150+i*210,1450+Math.abs(Math.sin(t*6+i))*60,.55,-.5+Math.sin(t*6+i)*.7);}
    sack(900,1830,1.8,true);nugget24(760,1800,1.0,.3);nugget24(980,1780,.8,-.2);
    glint23(840,1740,50,Math.max(0,Math.sin(t*10)));});}
function raid24(t,u){zoom(1.0+.14*u,1250,()=>{mineBG24(t,.28);
    riderLine(t,9,1250,1650,-200+u*500,1300+u*500,.8,1.5,61,-1);
    dustRise(t,300,1750,6,1.5);dustRise(t,800,1780,6,1.5);});
  ctx.fillStyle='rgba(120,20,10,.2)';ctx.fillRect(0,0,W,H);}
function share24(t,u){zoom(1.02+.1*u,1250,()=>{springBG(t);
    person(300,1650,3.4,'#2d6cdf','#1f3a6e',t*3,1,null);person(780,1650,3.4,'#a23b2e','#2a1c12',t*3+1,-1,null);
    ctx.strokeStyle='#2d6cdf';ctx.lineWidth=34;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(330,1480);ctx.lineTo(520,1425);ctx.stroke();ctx.strokeStyle='#a23b2e';ctx.beginPath();ctx.moveTo(750,1480);ctx.lineTo(560,1425);ctx.stroke();
    circ(540,1420,46,'#d09a70');
    nugget24(540,1250,1.5+.1*Math.sin(t*6),.2);
    glint23(520,1210,80,Math.max(0,Math.sin(t*12)));});}
function half24(t,u){zoom(1.04+.06*u,1300,()=>{dark18('#4a3410');
    const k=easeOut(seg(u,.1,.8));
    for(let i=0;i<10;i++){const left=i<5,x=(left?330:770)+((i%5)-2)*62+(left?-k*20:k*20),y=1450+((i*37)%5)*20-(i%2)*30;
      nugget24(x,y,(left?1.0:1.0-.55*k),i*.7);}
    ctx.strokeStyle='#ffe9a8';ctx.lineWidth=8;ctx.setLineDash([22,16]);ctx.beginPath();ctx.moveTo(540,1050);ctx.lineTo(540,1800);ctx.stroke();ctx.setLineDash([]);
    glint23(300,1380,70,Math.max(0,Math.sin(t*10)));});}
function split24(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{mineBG24(t,0);for(let i=0;i<3;i++){person(380+i*140,1640,2.4,PAL[(i+3)%PAL.length],HATS[i%4],t*6+i,1,null);pick24(420+i*140,1480+Math.abs(Math.sin(t*6+i))*50,.5,-.5+Math.sin(t*6+i)*.7);}});
  panel(540,()=>{springBG(t);person(380,1650,3.0,'#2d6cdf','#1f3a6e',t*3,1,null);person(700,1650,3.0,'#a23b2e','#2a1c12',t*3+1,-1,null);circ(540,1430,40,'#d09a70');nugget24(540,1280,1.2,.2);});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function end24(t,u){zoom(1.05,1100,()=>{dark18('#2a1c10');
    for(let i=0;i<3;i++)person(260+i*270,1500+(i%2)*40,2.9,PAL[(i+4)%PAL.length],HATS[i%4],t*1.5+i,i==1?-1:1,null);
    fire(540,1760,.8,t,1);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.55,.95);if(a>0){ctx.globalAlpha=a;hook24(t,0);ctx.globalAlpha=1;}}
