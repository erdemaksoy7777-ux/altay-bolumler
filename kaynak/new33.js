/* ===== B33: oncu atlilar geri donmedi - harita rotasi (TREND 1) ===== */
const RT33=[[230,1560],[330,1470],[450,1440],[560,1330],[640,1210],[720,1130],[800,1060]];
function routePt33(p){const n=RT33.length-1,f=clamp(p)*n,i=Math.min(n-1,Math.floor(f)),k=f-i;return [lerp(RT33[i][0],RT33[i+1][0],k),lerp(RT33[i][1],RT33[i+1][1],k)];}
function mapPaper33(){
  ctx.fillStyle=lg(0,0,0,1920,[[0,'#2a1a10'],[1,'#1a100a']]);ctx.fillRect(-80,-80,W+160,H+160);
  ctx.save();ctx.translate(540,1330);ctx.rotate(-.04);ctx.translate(-540,-1330);
  rr(70,880,940,900,28);ctx.fillStyle=lg(0,880,0,1780,[[0,'#dcc28e'],[.6,'#c9a96f'],[1,'#b38a55']]);ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#6a4a28';ctx.stroke();
  ctx.fillStyle=rg(540,1330,200,640,[[0,'rgba(0,0,0,0)'],[1,'rgba(70,40,10,.38)']]);ctx.fillRect(70,880,940,900);
  // nehir
  ctx.strokeStyle='#5f7f8f';ctx.lineWidth=18;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(110,1250);ctx.bezierCurveTo(300,1330,520,1180,700,1290);ctx.bezierCurveTo(820,1360,900,1330,980,1380);ctx.stroke();
  // iki tepe (komur cizgisi)
  ctx.strokeStyle='#2a1c12';ctx.lineWidth=10;
  [[640,1290,150],[800,1180,120]].forEach(h=>{ctx.beginPath();ctx.arc(h[0],h[1],h[2],Math.PI*1.05,Math.PI*1.95);ctx.stroke();for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(h[0]+i*34,h[1]-h[2]*.8+Math.abs(i)*14);ctx.lineTo(h[0]+i*34+10,h[1]-h[2]*.55+Math.abs(i)*14);ctx.stroke();}});
  // oba
  poly([[150,1600],[230,1470],[310,1600]],'#2a1c12');poly([[210,1600],[230,1540],[250,1600]],'#c9a96f');
  ctx.restore();
}
function routeDraw33(p,t,stopped){
  ctx.save();ctx.translate(540,1330);ctx.rotate(-.04);ctx.translate(-540,-1330);
  ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#d92b1d';ctx.lineWidth=18;ctx.setLineDash([]);ctx.beginPath();
  const steps=40;for(let i=0;i<=steps;i++){const q=routePt33(p*i/steps);if(i===0)ctx.moveTo(q[0],q[1]);else ctx.lineTo(q[0],q[1]);}ctx.stroke();
  const e=routePt33(p);circ(e[0],e[1],stopped?14:20,'#ff6a4a');
  if(stopped){ctx.strokeStyle='#2a1c12';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(e[0]-26,e[1]-26);ctx.lineTo(e[0]+26,e[1]+26);ctx.moveTo(e[0]+26,e[1]-26);ctx.lineTo(e[0]-26,e[1]+26);ctx.stroke();}
  ctx.restore();
}
function hook33(t,u){const p=clamp(t/.9);zoom(1.04,1300,()=>{mapPaper33();routeDraw33(easeOut(p),t,false);
    armIn(-60,1900,150,1760,'#3a2a52');circ(150,1750,50,'#b47a52');armIn(1140,1900,930,1760,'#3a2a52');circ(930,1750,50,'#b47a52');
    ctx.save();ctx.beginPath();ctx.rect(0,0,W,885);ctx.clip();portrait(540,800,.62,Object.assign({},BEYM,{look:.3*Math.sin(t*4),mood:-1,robe:'#3a2418'}));ctx.restore();});
  ctx.fillStyle='rgba(255,170,80,.08)';ctx.fillRect(0,0,W,H);}
function mapstop33(t,u){zoom(1.25+.25*u,1100,()=>{mapPaper33();routeDraw33(1,t,true);
    ctx.save();ctx.globalAlpha=.5*(1-u);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.restore();
    armIn(-60,1900,150,1760,'#3a2a52');circ(150,1750,50,'#b47a52');});
  ctx.fillStyle='rgba(120,30,10,.12)';ctx.fillRect(0,0,W,H);}
function emptyHorse33(x,y,s,dir,t,amp){horse(x,y,s,dir,{body:'#2a1e16',rim:'rgba(255,200,120,.8)',phase:t*10,amp:amp,rider:null});
  ctx.strokeStyle='#4a3020';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x-30*s*dir,y-110*s);ctx.lineTo(x-90*s*dir,y-40*s);ctx.stroke();}
function hill33(t,u){const v=easeOut(u);zoom(1.04+.08*u,1300,()=>{springBG(t);
    ctx.fillStyle='#4e8a3e';ctx.beginPath();ctx.moveTo(-80,1500);ctx.quadraticCurveTo(300,1180,640,1260);ctx.quadraticCurveTo(900,1330,1160,1500);ctx.lineTo(1160,1920);ctx.lineTo(-80,1920);ctx.fill();
    for(let i=0;i<14;i++){const x=40+i*80,w=Math.sin(t*5+i)*14;ctx.strokeStyle='#2f6a2a';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x,1700+(i%3)*40);ctx.lineTo(x+w,1620+(i%3)*40);ctx.stroke();}
    emptyHorse33(lerp(1000,420,v),1640,1.7,-1,t,.8);dustRise(t,lerp(1000,420,v)+160,1700,6,1.4);});
  ctx.fillStyle='rgba(255,170,80,.08)';ctx.fillRect(0,0,W,H);}
function trail33(t,u){zoom(1.04+.1*u,1300,()=>{springBG(t);
    ctx.fillStyle='#5a8a3e';ctx.fillRect(-80,1500,W+160,500);
    for(let i=0;i<9;i++){const x=80+i*110,y=1760-i*26;ctx.fillStyle='rgba(40,28,16,.8)';ctx.beginPath();ctx.ellipse(x,y,22,12,-.3,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(x+50,y+30,22,12,-.3,0,Math.PI*2);ctx.fill();}
    altay(380,1620,1.9,.2+.3*Math.sin(t*4),t);
    portrait(800,1180,1.1,Object.assign({},BEYG,{look:-.5,mood:-1}));});
  ctx.fillStyle='rgba(30,10,60,.1)';ctx.fillRect(0,0,W,H);}
function rider33(t,u){const v=easeOut(u);zoom(1.04+.08*u,1300,()=>{firesBG31(t,.6);
    horse(lerp(60,600,v),1700,2.4,1,{body:'#3a2a20',rim:'rgba(255,214,150,.95)',phase:t*8,amp:.35,rider:{robe:'#4a5a2e',hat:'#2a1a10'}});
    dustRise(t,lerp(60,600,v)-160,1760,7,1.8);});
  ctx.fillStyle='rgba(30,10,60,.16)';ctx.fillRect(0,0,W,H);}
function pale33(t,u){zoom(1.06+.1*u,1250,()=>{firesBG31(t,.5);
    portrait(540,1080,1.9,Object.assign({},BEYM,{look:.4*Math.sin(t*3),mood:-1,skin:'#e8dccb',robe:'#4a5a2e'}));});
  ctx.fillStyle='rgba(60,70,110,.2)';ctx.fillRect(0,0,W,H);}
function point33(t,u){zoom(1.05+.08*u,1250,()=>{firesBG31(t,.55);
    portrait(420,1060,1.6,Object.assign({},BEYM,{look:.7,mood:-1,skin:'#e8dccb',robe:'#4a5a2e'}));
    armIn(1250,1950,860,1280,'#4a5a2e');circ(850,1265,48,'#e8dccb');});
  ctx.fillStyle='rgba(30,10,60,.14)';ctx.fillRect(0,0,W,H);}
function army33(t,u){zoom(1.03+.08*u,1300,()=>{springBG(t);
    ctx.fillStyle='#223020';ctx.beginPath();ctx.moveTo(-80,1500);ctx.quadraticCurveTo(300,1360,640,1400);ctx.quadraticCurveTo(900,1440,1160,1500);ctx.lineTo(1160,1920);ctx.lineTo(-80,1920);ctx.fill();
    const k=seg(u,0,.5);for(let i=0;i<22;i++){const x=40+i*48+(i%2)*10,h=1380-(i%3)*26-k*60;ctx.save();ctx.globalAlpha=.55+.45*k;spear(x,1500,.38+(i%3)*.04,Math.sin(t*2+i)*.03);ctx.restore();}
    tug29(540,1260-k*40,.7,t,'#6a1010');});
  ctx.fillStyle='rgba(120,30,10,.2)';ctx.fillRect(0,0,W,H);}
function ask33(t,u){zoom(1.04+.08*u,1250,()=>{firesBG31(t,.8);altay(540,1520,1.8,.6+.3*Math.sin(t*3),t);});
  ctx.fillStyle='rgba(30,10,60,.12)';ctx.fillRect(0,0,W,H);}
function sneak33(t,u){zoom(1.04+.08*u,1250,()=>{springBG(t);
    for(let i=0;i<12;i++){const x=60+i*95,y=1560+(i%3)*50;ctx.fillStyle=i%2?'#2f6a2a':'#3d7a32';ctx.beginPath();ctx.ellipse(x,y,70,46,0,0,Math.PI*2);ctx.fill();}
    const v=easeOut(u);for(let i=0;i<3;i++){const x=lerp(100,440,v)+i*230,y=1530+(i%2)*60;horse(x,y,.75,1,{body:'#2a1e16',phase:t*4+i,amp:.25,rider:{robe:'#202028',hat:'#101018'}});}
    dustRise(t,300,1700,5,.8);});
  ctx.fillStyle='rgba(255,170,80,.08)';ctx.fillRect(0,0,W,H);}
function dusk33(t,u){zoom(1.04+.08*u,1250,()=>{drawSky([[0,'#2a2250'],[.5,'#a8466a'],[1,'#ffb060']],1100);sunGlow(560,lerp(900,1120,u),460,.95);mountains(1100,240,'#3a2a4a',8,0,'#ffffff',1920);
    ctx.fillStyle='#1e2a1c';ctx.fillRect(-80,1100,W+160,820);
    horse(lerp(260,620,u),1560,1.2,1,{body:'#1a1210',phase:t*4,amp:.3,rider:{robe:'#101018',hat:'#08080c'}});
    horse(lerp(60,420,u),1640,1.1,1,{body:'#1a1210',phase:t*4+2,amp:.3,rider:{robe:'#101018',hat:'#08080c'}});});
  ctx.fillStyle='rgba(30,10,60,.14)';ctx.fillRect(0,0,W,H);}
function gallop33(t,u){const v=easeOut(u);zoom(1.04+.08*u,1250,()=>{springBG(t);
    horse(lerp(200,880,v),1480,1.3,1,{body:'#2a1e16',rim:'rgba(255,200,120,.8)',phase:t*12,amp:.9,rider:{robe:'#4a5a2e',hat:'#2a1a10'}});
    horse(lerp(0,700,v),1640,1.1,1,{body:'#3a2a20',rim:'rgba(255,200,120,.8)',phase:t*12+1,amp:.9,rider:{robe:'#4a5a2e',hat:'#2a1a10'}});
    dustRise(t,lerp(0,560,v),1700,8,1.8);});
  ctx.fillStyle='rgba(255,170,80,.08)';ctx.fillRect(0,0,W,H);}
function dust33(t,u){zoom(1.04+.1*u,1250,()=>{springBG(t);
    ctx.fillStyle='#4e8a3e';ctx.beginPath();ctx.moveTo(-80,1400);ctx.quadraticCurveTo(540,1250,1160,1400);ctx.lineTo(1160,1920);ctx.lineTo(-80,1920);ctx.fill();
    for(let i=0;i<10;i++)softPuff(100+i*100,1500-(i%3)*60-u*140,(240+60*(i%3))*(.6+.9*u),.55);
    portrait(820,1000,.8,Object.assign({},BEYS,{look:-.6,mood:-1}));});
  ctx.fillStyle='rgba(120,30,10,.16)';ctx.fillRect(0,0,W,H);}
function end33(t,u){zoom(1.04+.06*u,1250,()=>{firesBG31(t,.9);});
  ctx.fillStyle='rgba(8,6,20,.62)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.45,.9);if(a>0){ctx.globalAlpha=a;zoom(1.0,1300,()=>{ctx.save();ctx.translate(0,190);mapPaper33();routeDraw33(1,t,true);
    softPuff(800,1000-30*Math.sin(t*3),150,.5);softPuff(790,930-30*Math.sin(t*3+1),110,.4);ctx.restore();});ctx.globalAlpha=1;}}
