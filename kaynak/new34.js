/* ===== B34: pusu - nal ritmi + sert kesme (TREND 1) ===== */
function bushes34(t,dark,y0){ctx.fillStyle=lg(0,0,0,1920,[[0,'#10180f'],[1,'#050805']]);ctx.fillRect(-80,-80,W+160,H+160);
  for(let r=0;r<3;r++)for(let i=0;i<10;i++){const x=-40+i*125+(r%2)*60,y=(y0||700)+r*330+(i%3)*30,w=Math.sin(t*3+i+r)*10;ctx.fillStyle=['#1b3a1c','#14301a','#0d2414'][r];ctx.beginPath();ctx.ellipse(x+w,y,130,110,0,0,Math.PI*2);ctx.fill();}}
function eye34(t,u){zoom(1.1+.14*u,960,()=>{bushes34(t,1,400);
    const cx=540,cy=900;ctx.fillStyle='#050505';ctx.fillRect(130,cy-150,820,300);
    ctx.fillStyle='#e9dfc6';ctx.beginPath();ctx.ellipse(cx,cy,230,95,0,0,Math.PI*2);ctx.fill();
    const lx=Math.sin(t*9)*40;circ(cx+lx,cy,78,'#6a4a22');circ(cx+lx,cy,38,'#050505');circ(cx+lx-18,cy-20,12,'#fff');
    ctx.strokeStyle='#050505';ctx.lineWidth=26;ctx.beginPath();ctx.ellipse(cx,cy,238,102,0,Math.PI*1.02,Math.PI*1.98);ctx.stroke();
    ctx.fillStyle='#14301a';ctx.beginPath();ctx.ellipse(130,cy+30,150,150,0,0,Math.PI*2);ctx.ellipse(950,cy+30,150,150,0,0,Math.PI*2);ctx.fill();});
  ctx.fillStyle='rgba(255,170,80,.06)';ctx.fillRect(0,0,W,H);}
function tip34(t,u){zoom(1.12+.1*u,1000,()=>{bushes34(t,1,500);
    const sh=Math.sin(t*40)*4;armIn(-60,1500+sh,420,1180,'#2a2a30');circ(440,1170,64,'#a8704a');
    ctx.save();ctx.translate(560,1050+sh);ctx.rotate(-.28);ctx.fillStyle='#8a8a92';ctx.beginPath();ctx.moveTo(300,0);ctx.lineTo(0,-34);ctx.lineTo(-40,0);ctx.lineTo(0,34);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#4a3020';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-640,0);ctx.stroke();ctx.restore();});
  ctx.fillStyle='rgba(255,170,80,.06)';ctx.fillRect(0,0,W,H);}
function riders34(t,u){const v=easeOut(u);zoom(1.04+.08*u,1250,()=>{springBG(t);
    ctx.fillStyle='#3d7a32';ctx.beginPath();ctx.moveTo(-80,1450);ctx.quadraticCurveTo(540,1300,1160,1450);ctx.lineTo(1160,1920);ctx.lineTo(-80,1920);ctx.fill();
    for(let i=0;i<4;i++)horse(lerp(-100,780,v)+i*190-300+i*20,1450+(i%2)*110,1.0+.1*(i%2),1,{body:'#1a1210',rim:'rgba(255,200,120,.8)',phase:t*13+i,amp:.9,rider:{robe:'#202028',hat:'#101018'}});
    dustRise(t,lerp(-60,600,v),1700,8,1.8);});
  ctx.fillStyle='rgba(255,170,80,.06)';ctx.fillRect(0,0,W,H);}
function head34(t,u){zoom(1.06+.1*u,1100,()=>{springBG(t);
    const k=easeOut(seg(u,0,.4));
    portrait(540,1150-60*(1-k)+60,1.8,Object.assign({},BEYG,{look:.5*Math.sin(t*2),mood:-1,robe:'#2f4a6a'}));
    ctx.fillStyle='rgba(8,10,6,.0)';ctx.fillRect(0,0,W,H);});
  ctx.fillStyle='rgba(30,10,60,.12)';ctx.fillRect(0,0,W,H);}
function archers34(t,u){zoom(1.04+.07*u,1300,()=>{drawSky([[0,'#3a4a7a'],[.5,'#a8806a'],[1,'#ffc080']],1000);sunGlow(300,1000,420,.9);mountains(1000,240,'#3a2a4a',8,0,'#ffffff',1920);
    ctx.fillStyle='#16260f';ctx.beginPath();ctx.moveTo(-80,1180);ctx.quadraticCurveTo(540,1060,1160,1180);ctx.lineTo(1160,1920);ctx.lineTo(-80,1920);ctx.fill();
    for(let i=0;i<6;i++){const x=80+i*190+Math.sin(t*2+i)*5,y=1420+(i%2)*60,k=1.5+.15*(i%2);ctx.save();ctx.translate(x,y);ctx.scale(k,k);
      ctx.fillStyle='#04060a';ctx.beginPath();ctx.ellipse(0,0,50,80,0,Math.PI,0);ctx.fill();ctx.beginPath();ctx.arc(0,-92,34,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.moveTo(-26,-110);ctx.lineTo(0,-150);ctx.lineTo(26,-110);ctx.fill();
      ctx.strokeStyle='#04060a';ctx.lineWidth=7;ctx.beginPath();ctx.arc(54,-34,76,-1.2,1.2);ctx.stroke();ctx.restore();}
    ctx.fillStyle='#0c1a0a';for(let i=0;i<9;i++){ctx.beginPath();ctx.ellipse(i*140,1700+(i%2)*40,120,80,0,0,Math.PI*2);ctx.fill();}});
  ctx.fillStyle='rgba(120,30,10,.1)';ctx.fillRect(0,0,W,H);}
function crawl34(t,u){const v=easeOut(u);zoom(1.04+.08*u,1250,()=>{springBG(t);
    for(let i=0;i<12;i++){const x=60+i*95,y=1560+(i%3)*50;ctx.fillStyle=i%2?'#2f6a2a':'#3d7a32';ctx.beginPath();ctx.ellipse(x,y,70,46,0,0,Math.PI*2);ctx.fill();}
    altay(lerp(160,520,v),1560,1.4,.3,t);borte(lerp(0,380,v)+160,1600,1.2,t*.3,false,0);
    horse(900,1480,.9,-1,{body:'#2a1e16',phase:t*2,amp:.1,rider:null});});
  ctx.fillStyle='rgba(30,10,60,.1)';ctx.fillRect(0,0,W,H);}
function hush34(t,u){zoom(1.06+.1*u,1250,()=>{springBG(t);borte(540,1500,2.6,t*.3,false,0);
    ctx.fillStyle='#b47a52';ctx.save();ctx.translate(560,960);ctx.rotate(.3);rr(-16,-110,32,150,16);ctx.fill();ctx.restore();});
  ctx.fillStyle='rgba(30,10,60,.12)';ctx.fillRect(0,0,W,H);}
function ask34(t,u){zoom(1.04+.08*u,1250,()=>{springBG(t);altay(540,1520,1.8,.6+.3*Math.sin(t*3),t);});
  ctx.fillStyle='rgba(30,10,60,.12)';ctx.fillRect(0,0,W,H);}
function spread34(t,u){const v=easeOut(u);zoom(1.04+.08*u,1250,()=>{springBG(t);
    ctx.fillStyle='#223020';ctx.beginPath();ctx.moveTo(-80,1400);ctx.quadraticCurveTo(540,1180,1160,1400);ctx.lineTo(1160,1920);ctx.lineTo(-80,1920);ctx.fill();
    for(let i=0;i<5;i++){const x=lerp(520,150+i*190,v),y=1560-(i%2)*70-v*50;ctx.fillStyle='#07080c';ctx.beginPath();ctx.ellipse(x,y,48,80,0,Math.PI,0);ctx.fill();circ(x,y-86,34,'#07080c');}
    altay(300,1640,1.2,.5,t);});
  ctx.fillStyle='rgba(255,170,80,.08)';ctx.fillRect(0,0,W,H);}
function moon34(t,u){zoom(1.04+.08*u,1250,()=>{drawSky([[0,'#0a0a24'],[.6,'#2a2250'],[1,'#6a466a']],1100);
    const my=lerp(1150,760,easeOut(u));circ(760,my,120,'#f2ead0');circ(720,my-20,100,'#e4dbbc');
    mountains(1100,240,'#1a1428',8,0,'#ffffff',1920);ctx.fillStyle='#10160f';ctx.fillRect(-80,1180,W+160,740);
    for(let i=0;i<6;i++){const x=120+i*150,y=1500+(i%2)*60;ctx.fillStyle='#050608';ctx.beginPath();ctx.ellipse(x,y,44,70,0,Math.PI,0);ctx.fill();circ(x,y-76,30,'#050608');}
    altay(300,1700,1.3,.4,t);});
  ctx.fillStyle='rgba(30,10,60,.16)';ctx.fillRect(0,0,W,H);}
function turn34(t,u){const v=easeOut(u);zoom(1.04+.08*u,1250,()=>{springBG(t);
    ctx.fillStyle='#5a8a3e';ctx.fillRect(-80,1500,W+160,500);
    ctx.fillStyle='#8a6a40';ctx.beginPath();ctx.moveTo(180,1920);ctx.lineTo(430,1920);ctx.quadraticCurveTo(360,1620,860,1470);ctx.lineTo(780,1470);ctx.quadraticCurveTo(250,1600,180,1920);ctx.fill();
    for(let i=0;i<3;i++){const p=clamp(v*1.3-i*.2);horse(lerp(120,820,p),lerp(1760,1500,p),1.2-.3*p,1,{body:'#3a2a20',phase:t*8+i,amp:.5,rider:{robe:'#4a5a2e',hat:'#2a1a10'}});}
    dustRise(t,300,1750,6,1.2);});
  ctx.fillStyle='rgba(255,170,80,.08)';ctx.fillRect(0,0,W,H);}
function tired34(t,u){zoom(1.04+.08*u,1250,()=>{drawSky([[0,'#3a4a7a'],[.5,'#a8806a'],[1,'#ffc080']],1100);sunGlow(300,1050,380,.9);mountains(1100,240,'#3a2a4a',8,0,'#ffffff',1920);
    ctx.fillStyle='#4e6a38';ctx.fillRect(-80,1100,W+160,820);
    ctx.fillStyle='#8a6a40';ctx.beginPath();ctx.moveTo(300,1920);ctx.lineTo(800,1920);ctx.quadraticCurveTo(640,1500,455,1110);ctx.lineTo(405,1110);ctx.quadraticCurveTo(520,1500,300,1920);ctx.fill();
    horse(lerp(600,480,u),1640,1.5,1,{body:'#3a2a20',phase:t*3,amp:.15,rider:{robe:'#4a5a2e',hat:'#2a1a10'}});});
  ctx.fillStyle='rgba(30,10,60,.1)';ctx.fillRect(0,0,W,H);}
function end34(t,u){zoom(1.04+.06*u,1250,()=>{firesBG31(t,.9);});
  ctx.fillStyle='rgba(8,6,20,.62)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.45,.9);if(a>0){ctx.globalAlpha=a;zoom(1.0,1300,()=>{ctx.save();ctx.translate(0,190);portrait(540,1250,1.0,Object.assign({},BEYS,{look:.3,mood:-1,robe:'#07080c'}));
    ctx.fillStyle='rgba(8,6,20,.45)';ctx.fillRect(0,0,W,H);ctx.restore();});ctx.globalAlpha=1;}}

function archersB34(t,u){ctx.save();ctx.translate(W,0);ctx.scale(-1,1);archers34(t,1-u);ctx.restore();}
