/* ===== B31: haberci atindan dustu, savas geliyor (jargonsuz acilis, flassiz 0-4 sn) ===== */
const BEYM={robe:'#4a5a2e',hat:'#2a1a10',fur:'#6a5236',beard:'#241610',mood:-1,look:0,skin:'#b47a52'};
const BEYF={robe:'#3a2a52',hat:'#0e0c14',fur:'#2a2018',beard:'#0c0a08',mood:-1,look:0,skin:'#9a6a48'};
function rider31(x,y,s,rot,col){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  rr(-52,-30,104,170,40);ctx.fillStyle=col||'#4a5a2e';ctx.fill();
  circ(0,-70,48,'#b47a52');rr(-50,-125,100,50,24);ctx.fillStyle='#2a1a10';ctx.fill();
  ctx.strokeStyle=col||'#4a5a2e';ctx.lineWidth=34;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-110,-70);ctx.stroke();ctx.beginPath();ctx.moveTo(40,0);ctx.lineTo(110,60);ctx.stroke();
  circ(-114,-76,20,'#b47a52');circ(112,64,20,'#b47a52');
  ctx.strokeStyle='#1a1410';ctx.lineWidth=30;ctx.beginPath();ctx.moveTo(-26,130);ctx.lineTo(-40,230);ctx.moveTo(26,130);ctx.lineTo(60,220);ctx.stroke();
  ctx.restore();}
function hook31(t,u){const v=.25+.75*u;zoom(1.14-.06*easeOut(u),1300,()=>{bg29('#6a2e20',t);
    tug29(900,1250,.8,t,'#c4281d');
    horse(lerp(60,620,easeOut(v)),1560,1.9,1,{body:'#3a2a20',rim:'rgba(255,200,120,.8)',phase:t*10,amp:.8});
    dustRise(t,lerp(60,620,easeOut(v))-120,1600,7,1.6);
    rider31(lerp(380,760,v),1500-420*Math.sin(Math.PI*Math.min(1,v*1.1)),1.5,-.6+v*3.4,'#4a5a2e');});
  ctx.fillStyle='rgba(150,30,20,.12)';ctx.fillRect(0,0,W,H);}
function down31(t,u){zoom(1.1+.12*u,1250,()=>{bg29('#4a2418',t);dustRise(t,300,1750,8,1.8);dustRise(t,820,1760,8,1.8);
    armIn(1300,1900,lerp(900,760,easeOut(u)),1020,'#4a5a2e');circ(lerp(900,760,easeOut(u)),1000,50,'#b47a52');
    portrait(430,1050,2.0,Object.assign({},BEYM,{look:.6,mood:-1}));});
  ctx.fillStyle='rgba(150,30,20,.14)';ctx.fillRect(0,0,W,H);}
function stand31(t,u){zoom(1.06+.1*u,1280,()=>{bg29('#3a2418',t);
    ctx.save();ctx.translate(200,1500);ctx.rotate(-1.15);tug29(0,0,1.1,t,'#c4281d');ctx.restore();
    ctx.strokeStyle='rgba(232,193,74,.35)';ctx.lineWidth=8;ctx.setLineDash([26,22]);ctx.beginPath();ctx.ellipse(700,1640,330,90,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
    altay(540,1380,2.0,.5+.2*Math.sin(t*4),t);});
  ctx.fillStyle='rgba(30,10,60,.12)';ctx.fillRect(0,0,W,H);}
function arrow31(t,u){const k=easeOut(seg(u,0,.6));zoom(1.04+.1*u,1280,()=>{bg29('#4a2418',t);
    portrait(310,1040,1.6,Object.assign({},BEYM,{look:.8,mood:-1}));
    armIn(-100,1900,lerp(200,640,k),1380,'#4a5a2e');circ(lerp(200,640,k),1370,48,'#b47a52');
    ctx.save();ctx.translate(lerp(240,690,k),1340);ctx.rotate(-.3);for(let i=0;i<7;i++){ctx.fillStyle='#ddd';ctx.fillRect(-34+i*11,-220,6,260);poly([[-40+i*11,-232],[-24+i*11,-232],[-32+i*11,-196]],i%2?'#f3f3f3':'#c43b3b');}ctx.restore();
    altayEdge30(t);});
  ctx.fillStyle='rgba(120,30,10,.14)';ctx.fillRect(0,0,W,H);}
function tent31(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);poly([[-120,0],[0,-170],[120,0]],col);poly([[-30,0],[0,-70],[30,0]],'#1a1008');ctx.restore();}
function camps31(t,u){zoom(1.04+.1*u,1300,()=>{springBG(t);
    [[160,1290],[380,1330],[620,1300],[860,1340],[300,1440],[760,1450]].forEach((c,i)=>tent31(c[0],c[1],(1-.7*seg(u,.1+i*.08,.9))*.9,['#d9c8a0','#c8b890'][i%2]));
    tug29(540,1500,1.3*(.6+.4*easeOut(u)),t,'#c4281d');
    for(let i=0;i<5;i++)horse(lerp(60+i*200,300+i*120,easeOut(u)),1620+(i%2)*50,.7,1,{body:['#241a14','#3a2a20','#34261c'][i%3],rim:'rgba(255,200,120,.8)',phase:t*7+i,amp:.35,rider:{robe:'#202028',hat:'#101018'}});
    dustRise(t,540,1750,8,1.6);});
  ctx.fillStyle='rgba(255,140,60,.1)';ctx.fillRect(0,0,W,H);}
function firesBG31(t,k){ctx.fillStyle=lg(0,0,0,1920,[[0,'#07050f'],[.45,'#1a1030'],[.7,'#3a1a18'],[1,'#120a08']]);ctx.fillRect(-80,-80,W+160,H+160);
  mountains(1050,200,'#1a1424',5,0,null,1920);
  const r=rng(31);for(let i=0;i<46;i++){const x=r()*1160-40,y=1080+r()*700,sz=(.4+.9*(y-1050)/700),f=.7+.3*Math.sin(t*9+i*1.7);
    ctx.fillStyle=rg(x,y,0,70*sz,[[0,'rgba(255,200,110,'+(.95*f*k)+')'],[1,'rgba(255,120,40,0)']]);ctx.fillRect(x-80*sz,y-80*sz,160*sz,160*sz);circ(x,y,5*sz,'#ffe9a8');}}
function foe31(t,u){const k=easeOut(u);zoom(1.04+.08*u,1250,()=>{ctx.fillStyle='#120a08';ctx.fillRect(-80,-80,W+160,H+160);
    ctx.fillStyle=rg(300,1500,0,900,[[0,'rgba(255,170,70,.55)'],[1,'rgba(255,120,40,0)']]);ctx.fillRect(-80,500,W+160,1500);
    portrait(640,1130-90*k,2.0,BEYF);
    ctx.fillStyle='rgba(8,6,16,.35)';ctx.fillRect(-80,0,W+160,H);
    ctx.save();ctx.translate(180,1640);ell(0,0,110,150,'#4a5a2e');circ(0,-190,50,'#b47a52');ctx.restore();tug29(130,1700,.8,t,'#c4281d');});
  ctx.fillStyle='rgba(120,40,10,.14)';ctx.fillRect(0,0,W,H);}
function fires31(t,u){zoom(1.03+.1*u,1250,()=>{firesBG31(t,1);
    for(let i=0;i<5;i++)horse(150+i*190,1640+(i%2)*70,.8,-1,{body:'#0c0a10',phase:t*6+i,amp:.25,rider:{robe:'#0c0a10',hat:'#0c0a10'}});});
  ctx.fillStyle='rgba(120,30,10,.12)';ctx.fillRect(0,0,W,H);}
function look31(t,u){zoom(1.04+.08*u,1250,()=>{firesBG31(t,1);altay(330,1430,1.9,.35+.1*Math.sin(t*3),t);});
  ctx.fillStyle='rgba(30,10,60,.1)';ctx.fillRect(0,0,W,H);}
function sword31(t,u){zoom(1.04+.08*u,1300,()=>{firesBG31(t,.7);altay(540,1500,2.0,.5,t);
    sword30(430,1760,1.3,.35,0);const fx=470,fy=1740;for(let i=0;i<3;i++){rr(fx-100,fy-70+i*52,200,48,22);ctx.fillStyle='#a8704a';ctx.fill();}});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function ask31(t,u){zoom(1.04+.08*u,1250,()=>{firesBG31(t,.8);altay(540,1400,2.0,.6+.3*Math.sin(t*3),t);});
  ctx.fillStyle='rgba(30,10,60,.18)';ctx.fillRect(0,0,W,H);}
function count31(t,u){zoom(1.04+.08*u,1250,()=>{springBG(t);
    for(let r=0;r<2;r++)for(let i=0;i<4;i++){ctx.save();ctx.translate(170+i*250,1420+r*120);ctx.rotate(-.05+r*.1);for(let j=0;j<6;j++){ctx.fillStyle='#ddd';ctx.fillRect(-30+j*10,-200,6,230);poly([[-36+j*10,-212],[-20+j*10,-212],[-28+j*10,-176]],j%2?'#f3f3f3':'#c43b3b');}ctx.fillStyle='#6a4228';ctx.fillRect(-40,-60,100,16);ctx.restore();}
    portrait(540,1010,1.3,Object.assign({},BEYG,{look:Math.sin(t*3)*.5,mood:0}));
    const n=Math.floor(8*seg(u,.1,.9));ctx.strokeStyle='#fff';ctx.lineWidth=10;ctx.lineCap='round';for(let i=0;i<n;i++){ctx.beginPath();ctx.moveTo(300+i*60,1000);ctx.lineTo(300+i*60,1090);ctx.stroke();}});
  ctx.fillStyle='rgba(255,170,80,.08)';ctx.fillRect(0,0,W,H);}
function dust31(t,u){zoom(1.04+.1*u,1250,()=>{springBG(t);
    const g=.5+.9*u;for(let i=0;i<9;i++){softPuff(120+i*105,1130-30*Math.sin(i),(160+60*(i%3))*g,.38);}
    for(let i=0;i<14;i++)horse(60+i*75,1160+(i%3)*14,.2*g,-1,{body:'#241a14',phase:t*8+i,amp:.2,rider:{robe:'#202028',hat:'#101018'}});
    ctx.save();ctx.translate(540,1520);poly([[-70,-150],[70,-150],[8,0],[70,150],[-70,150],[-8,0]],'rgba(255,240,200,.85)');ctx.fillStyle='#e8c14a';ctx.fillRect(-4,0,8,150*(1-.0));poly([[-60,150],[60,150],[0,70]],'#e8c14a');ctx.restore();});
  ctx.fillStyle='rgba(120,40,10,.12)';ctx.fillRect(0,0,W,H);}
function half31(t,u){zoom(1.05+.08*u,1250,()=>{springBG(t);
    horse(300,1600,1.5,1,{body:'#3a2a20',rim:'rgba(255,200,120,.8)',phase:0,amp:.05});horse(790,1620,1.4,-1,{body:'#34261c',phase:0,amp:.05});
    ctx.save();ctx.translate(540,1740);ctx.rotate(-.5);rr(-30,-130,60,260,24);ctx.fillStyle='#5a3b22';ctx.fill();ctx.fillStyle='#ddd';ctx.fillRect(-8,-190,6,70);ctx.fillRect(8,-170,6,50);ctx.restore();
    ctx.save();ctx.translate(540,1470);ctx.rotate(.5);rr(-24,-120,48,240,22);ctx.fillStyle='#4a2c18';ctx.fill();ctx.restore();});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function end31(t,u){zoom(1.04+.06*u,1250,()=>{firesBG31(t,.9);altay(330,1450,1.8,.4,t);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.55,.95);if(a>0){ctx.globalAlpha=a;hook31(t,0);ctx.globalAlpha=1;}}
