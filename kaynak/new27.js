/* ===== B27: elci ve hediye sandigi ===== */
const ENV27={robe:'#8a2f4a',hat:'#e9dfc6',fur:'#c9b08a',beard:'#241810',mood:1,look:0,skin:'#b47a52'};
function hilt27(x,y,s,rot){ // kilic kabzasi (kin yok): sap, balcak, topuz
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  rr(-16,-10,32,150,10);ctx.fillStyle='#2a1a10';ctx.fill();
  ctx.strokeStyle='#8a6a3a';ctx.lineWidth=5;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-16,i*28);ctx.lineTo(16,i*28+14);ctx.stroke();}
  rr(-70,-26,140,24,10);ctx.fillStyle='#d1a73a';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#7a5a14';ctx.stroke();
  circ(0,152,24,'#d1a73a');ctx.stroke();
  poly([[-12,-26],[12,-26],[10,-110],[-10,-110]],'#dfe6f2');
  ctx.restore();}
function spring27(t){springBG(t);ger(150,1230,.85,0);ger(930,1220,.8,0);}
function hook27(t,u){zoom(1.2-.14*easeOut(u),1250,()=>{spring27(t);
    portrait(540,1190+Math.sin(t*3)*4,1.85,Object.assign({},ENV27,{look:0}));
    hilt27(250,1560,1.4,-.55);});
  ctx.fillStyle='rgba(140,30,10,.12)';ctx.fillRect(0,0,W,H);}
function hand27(t,u){zoom(1.1+.2*u,1250,()=>{dark18('#4a3420');
    hilt27(520,1060,2.2,-.25);
    armIn(1220,1640-60*easeOut(u),600,1290-40*easeOut(u),'#8a2f4a');
    glint23(430,1150,70,Math.max(0,Math.sin(t*10)));});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function spy27(t,u){zoom(1.02+.1*u,1300,()=>{spring27(t);
    tiedMan(420,1660,3.0,t,true);
    person(820,1640,3.2,'#1f3a6e','#202028',t*3,-1,null);
    spear(960,1700,1.0,.05);});
  ctx.fillStyle='rgba(120,20,10,.1)';ctx.fillRect(0,0,W,H);}
function flee27(t,u){zoom(1.04+.1*u,1200,()=>{spring27(t);
    portrait(330,1040,1.35,Object.assign({},ENV27,{look:-1.6}));
    const x=560+520*u;person(x,1480,1.5,'#07060c','#07060c',t*9,1,null);
    for(let i=0;i<5;i++)ell(x-50-i*38,1485,22,6,'rgba(0,0,0,'+(.4-i*.07)+')');});
  ctx.fillStyle='rgba(120,20,10,.12)';ctx.fillRect(0,0,W,H);}
function smile27(t,u){zoom(1.1+.18*u,1050,()=>{spring27(t);
    portrait(540,1040,2.0,Object.assign({},ENV27,{look:Math.sin(t*4)*.7}));});
  ctx.fillStyle='rgba(120,20,10,.1)';ctx.fillRect(0,0,W,H);}
function bow27(t,u){zoom(1.05+.12*u,1100,()=>{spring27(t);
    portrait(540,1020+30*easeOut(u),1.95,Object.assign({},ENV27,{look:0}));
    armIn(1180,1930,640,1600+30*easeOut(u),'#8a2f4a');});}
function eyes27(t,u){zoom(1.0+.2*easeOut(u),1000,()=>{dark18('#4a2a2a');
    portrait(540,1150,4.3,Object.assign({},ENV27,{look:.4+1.4*easeOut(u),mood:0}));});
  ctx.fillStyle='rgba(30,10,60,.25)';ctx.fillRect(0,0,W,H);}
function chest27(t,u){zoom(1.04+.1*u,1250,()=>{spring27(t);
    const x=lerp(-120,540,easeOut(seg(u,0,.6)));
    chestD(x,1520+8*Math.sin(t*14)*(1-seg(u,.6,.7)),1.5,0);
    person(x-300,1640,3.2,'#6b2d2a','#2a1c12',t*5,1,null);
    person(x+300,1640,3.2,'#6b2d2a','#2a1c12',t*5+1,-1,null);});
  ctx.fillStyle='rgba(120,20,10,.1)';ctx.fillRect(0,0,W,H);}
function lock27(t,u){zoom(1.0+.15*u,1250,()=>{dark18('#3a2a1a');
    ctx.save();ctx.translate(540,1250);ctx.rotate(Math.sin(t*22)*.012*seg(u,.3,1));ctx.translate(-540,-1250);
    chestD(540,1380,3.0,0);ctx.restore();
    glint23(560,1330,80,Math.max(0,Math.sin(t*9)));});
  ctx.fillStyle='rgba(120,10,10,.16)';ctx.fillRect(0,0,W,H);}
function ask27(t,u){zoom(1.04+.08*u,1250,()=>{spring27(t);
    chestD(230,1720,.9,0);
    portrait(830,1240,1.0,Object.assign({},ENV27,{look:-1.2}));
    altay(540,1600,1.5,.6+.3*Math.sin(t*3),t);});}
function think27(t,u){zoom(1.25+.2*easeOut(u),1020,()=>{dark18('#3a2a3a');altay(540,1290,1.9,Math.sin(t*5)*.5,t);});
  ctx.fillStyle='rgba(30,10,60,.25)';ctx.fillRect(0,0,W,H);}
function reachA27(t,u){zoom(1.04+.1*u,1300,()=>{spring27(t);
    chestD(640,1600,1.6,0);
    armIn(-160,1500,lerp(200,470,easeOut(u)),1520,'#1f4a95');
    portrait(850,1000,.9,Object.assign({},ENV27,{look:-1.4}));});}
function refuse27(t,u){zoom(1.04+.08*u,1250,()=>{spring27(t);
    const x=lerp(540,1240,easeOut(u));
    chestD(x,1620,1.4,0);
    portrait(lerp(480,260,u),1060,1.5,Object.assign({},ENV27,{mood:-1,look:1}));
    person(x-300,1700,3.0,'#6b2d2a','#2a1c12',t*5,1,null);});
  ctx.fillStyle='rgba(120,20,10,.12)';ctx.fillRect(0,0,W,H);}
function war27(t,u){zoom(1.02+.1*u,1250,()=>{springBG(t);
    for(let i=0;i<4;i++)horse(1000-u*900-i*180,1500+(i%2)*90,1.2+(i%2)*.15,-1,{body:['#3a2a20','#2a2018','#4a3828','#34261c'][i],rim:'rgba(255,232,170,.8)',phase:t*5+i,amp:.5,rider:{robe:'#202028',hat:'#101018'}});
    dustRise(t,300,1700,6,1.4);dustRise(t,720,1720,6,1.4);});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function split27(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{spring27(t);chestD(540,1560,1.2,0);armIn(-140,1480,380,1520,'#1f4a95');});
  panel(540,()=>{spring27(t);portrait(540,1100,1.6,Object.assign({},ENV27,{mood:-1,look:1}));});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function end27(t,u){zoom(1.04+.06*u,1250,()=>{spring27(t);
    chestD(540,1380,1.5,0);const k=seg(u,.2,.8)*30;
    ctx.fillStyle='#050408';ctx.fillRect(540-190*1.5,1380-38*1.5-k,380*1.5,22*1.5+k);
    ctx.fillStyle='rgba(255,210,90,'+(.55*seg(u,.3,.8))+')';ctx.fillRect(540-170*1.5,1380-30*1.5-k*.6,340*1.5,k*.5);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.55,.95);if(a>0){ctx.globalAlpha=a;hook27(t,0);ctx.globalAlpha=1;}}
