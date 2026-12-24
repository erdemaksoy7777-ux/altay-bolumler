/* ===== B28: komsu beyin evlilik teklifi (gelin baslik) ===== */
const ENV28={robe:'#8a2f4a',hat:'#e9dfc6',fur:'#c9b08a',beard:'#241810',mood:1,look:0,skin:'#b47a52'};
function hd28(x,y,s,rot,glow){ // kirmizi gelin basligi: koni, altin seritler, sarkan boncuk
  ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.scale(s,s);
  if(glow){ctx.fillStyle=rg(0,-120,10,360,[[0,'rgba(255,200,90,'+(.55*glow)+')'],[1,'rgba(255,200,90,0)']]);ctx.fillRect(-380,-480,760,760);}
  ctx.beginPath();ctx.moveTo(-110,0);ctx.bezierCurveTo(-112,-120,-60,-230,-8,-300);ctx.bezierCurveTo(52,-230,112,-120,110,0);ctx.closePath();
  ctx.fillStyle=lg(-110,0,110,0,[[0,'#7a120f'],[.5,'#c4281d'],[1,'#8c1712']]);ctx.fill();
  ctx.lineWidth=7;ctx.strokeStyle='#e8c14a';ctx.stroke();
  for(let i=1;i<4;i++){const yy=-i*62,w=108-i*22;ctx.beginPath();ctx.moveTo(-w,yy);ctx.quadraticCurveTo(0,yy+16,w,yy);ctx.stroke();}
  rr(-122,-18,244,40,18);ctx.fillStyle='#e8c14a';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#7a5a14';ctx.stroke();
  for(let i=-5;i<=5;i++){circ(i*21,2,8,i%2?'#fff1c8':'#c9302a');}
  for(let i=-4;i<=4;i++){ctx.strokeStyle='#e8c14a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(i*26,22);ctx.lineTo(i*26,62+(i%2)*14);ctx.stroke();circ(i*26,66+(i%2)*14,8,'#ffe9a8');}
  circ(-8,-304,12,'#fff1c8');
  ctx.restore();}
function dusk28(c){ctx.fillStyle=rg(540,1150,60,1300,[[0,c||'#7a3a22'],[.5,'#2a1618'],[1,'#07050c']]);ctx.fillRect(-80,-80,W+160,H+160);
  ctx.fillStyle=rg(120,1000,0,420,[[0,'rgba(255,170,80,.35)'],[1,'rgba(255,170,80,0)']]);ctx.fillRect(-300,600,840,800);
  ctx.fillStyle=rg(960,1000,0,420,[[0,'rgba(255,170,80,.3)'],[1,'rgba(255,170,80,0)']]);ctx.fillRect(540,600,840,800);}
function hook28(t,u){zoom(1.2-.1*easeOut(u),1300,()=>{dusk28();
    borte(540,1680,2.5,t,false,-1);
    hd28(700,1880-40*easeOut(u),1.5,-.12,.7+.3*Math.sin(t*8));
    armIn(1330,2060,820,1900,'#8a2f4a');});
  ctx.fillStyle='rgba(150,30,20,.14)';ctx.fillRect(0,0,W,H);}
function hand28(t,u){zoom(1.1+.12*u,1300,()=>{dusk28();
    borte(500-30*u,1680,2.5,t,false,-1);
    const hx=lerp(700,560,easeOut(u)),hy=lerp(1880,1520,easeOut(u));
    hd28(hx,hy,1.5+.1*u,-.12+.12*u,.8);
    armIn(1320,1990,hx+90,hy+80,'#8a2f4a');});
  ctx.fillStyle='rgba(150,30,20,.14)';ctx.fillRect(0,0,W,H);}
function chest28(t,u){zoom(1.04+.1*u,1300,()=>{spring28(t);
    const k=easeOut(seg(u,.1,.7))*30;
    chestD(540,1560,1.6,0);
    ctx.fillStyle='#050408';ctx.fillRect(540-190*1.6,1560-38*1.6-k*1.2,380*1.6,22*1.6+k*1.2);
    ctx.fillStyle='rgba(255,210,90,'+(.6*seg(u,.2,.8))+')';ctx.fillRect(540-170*1.6,1560-30*1.6-k*1.6,340*1.6,k*1.2);
    hd28(540,1560-60*1.6-k*1.6,1.3*seg(u,.3,1),0,.5*seg(u,.4,1));
    person(240,1700,3.0,'#6b2d2a','#2a1c12',t*5,1,null);person(840,1700,3.0,'#6b2d2a','#2a1c12',t*5+1,-1,null);});
  ctx.fillStyle='rgba(120,20,10,.1)';ctx.fillRect(0,0,W,H);}
function spring28(t){springBG(t);ger(150,1230,.85,0);ger(930,1220,.8,0);}
function lift28(t,u){zoom(1.0+.14*u,1250,()=>{dusk28('#6a3a28');
    hd28(540,1760-420*easeOut(u),2.2,Math.sin(t*3)*.05,1);
    armIn(-120,1900,380+80*easeOut(u),1700-420*easeOut(u),'#1f4a95');
    portrait(850,1050,1.1,Object.assign({},ENV28,{look:-1.2}));
    for(let i=0;i<14;i++){const p=(t*.7+i/14)%1;circ(120+i*70+Math.sin(t*3+i)*20,1900-p*1300,3+(i%3),'rgba(255,220,130,'+(.8*(1-p))+')');}});
  ctx.fillStyle='rgba(120,20,10,.1)';ctx.fillRect(0,0,W,H);}
function envoy28(t,u){zoom(1.08+.16*u,1100,()=>{spring28(t);
    portrait(540,1060,2.0,Object.assign({},ENV28,{look:Math.sin(t*5)*.6,mood:1}));
    armIn(-120,1640,300-80*Math.sin(t*6),1180,'#8a2f4a');armIn(1200,1640,780+80*Math.sin(t*6),1180,'#8a2f4a');
    for(let i=0;i<10;i++){const p=(t*.9+i/10)%1,xx=80+i*100;ell(xx,200+p*1500,10,26,i%2?'#e8c14a':'#c4281d',p*6);}});
  ctx.fillStyle='rgba(120,20,10,.08)';ctx.fillRect(0,0,W,H);}
function flags28(t,u){zoom(1.02+.1*u,1250,()=>{springBG(t);
    flagPole(300,1060,700,2.4);flag(300,1070,360,240,t,26);
    flagPole(780,1060,700,2.4);ctx.save();ctx.translate(1560,0);ctx.scale(-1,1);flag(780,1070,360,240,t+.4,26);ctx.restore();
    for(let i=0;i<4;i++)horse(150+i*270,1740+(i%2)*40,.9,1,{body:['#3a2a20','#2a2018','#4a3828','#34261c'][i],rim:'rgba(255,232,170,.8)',phase:t*5+i,amp:.2,rider:{robe:'#8a2f4a',hat:'#e9dfc6'}});});
  ctx.fillStyle='rgba(120,20,10,.06)';ctx.fillRect(0,0,W,H);}
function altay28(t,u){zoom(1.1+.15*u,1250,()=>{dusk28('#5a2a2a');altay(540,1520,2.0,.4+.5*Math.sin(t*4),t);
    hd28(180,1850,.9,-.2,.4);});
  ctx.fillStyle='rgba(30,10,60,.2)';ctx.fillRect(0,0,W,H);}
function flat28(t,u){zoom(1.2+.08*u,1300,()=>{dusk28('#2a1a24');borte(540,1680,2.6,t*.2,false,0);
    ctx.fillStyle='rgba(10,10,30,.28)';ctx.fillRect(0,0,W,H);});
  ctx.fillStyle='rgba(20,20,60,.22)';ctx.fillRect(0,0,W,H);}
function ask28(t,u){zoom(1.04+.08*u,1250,()=>{spring28(t);
    hd28(230,1760,.8,-.2,.3);
    portrait(850,1230,1.0,Object.assign({},ENV28,{look:-1.2}));
    altay(540,1600,1.5,.6+.3*Math.sin(t*3),t);});}
function think28(t,u){zoom(1.25+.2*easeOut(u),1020,()=>{dusk28('#3a2a3a');altay(540,1290,1.9,Math.sin(t*5)*.5,t);});
  ctx.fillStyle='rgba(30,10,60,.25)';ctx.fillRect(0,0,W,H);}
function reachA28(t,u){zoom(1.04+.1*u,1300,()=>{dusk28('#6a3a28');
    const hx=lerp(700,420,easeOut(u));
    hd28(hx,1620,1.6,-.1,.8);
    armIn(-160,1520,lerp(120,hx-100,easeOut(u)),1560,'#1f4a95');
    borte(850,1500,1.1+.4*u,t,false,-1);});
  ctx.fillStyle='rgba(120,20,10,.1)';ctx.fillRect(0,0,W,H);}
function refuse28(t,u){zoom(1.04+.08*u,1250,()=>{spring28(t);
    const x=lerp(540,1240,easeOut(u));
    hd28(x,1640,1.4,.1*u,.5);
    portrait(lerp(480,260,u),1060,1.5,Object.assign({},ENV28,{mood:-1,look:1}));
    person(x-320,1700,3.0,'#6b2d2a','#2a1c12',t*5,1,null);});
  ctx.fillStyle='rgba(120,20,10,.12)';ctx.fillRect(0,0,W,H);}
function war28(t,u){zoom(1.02+.1*u,1250,()=>{springBG(t);
    for(let i=0;i<4;i++)horse(1000-u*900-i*180,1500+(i%2)*90,1.2+(i%2)*.15,-1,{body:['#3a2a20','#2a2018','#4a3828','#34261c'][i],rim:'rgba(255,232,170,.8)',phase:t*5+i,amp:.5,rider:{robe:'#202028',hat:'#101018'}});
    dustRise(t,300,1700,6,1.4);dustRise(t,720,1720,6,1.4);});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function split28(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{dusk28('#6a3a28');hd28(540,1640,1.5,0,.8);armIn(-140,1500,300,1560,'#1f4a95');});
  panel(540,()=>{spring28(t);portrait(540,1100,1.6,Object.assign({},ENV28,{mood:-1,look:1}));});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function end28(t,u){zoom(1.04+.06*u,1250,()=>{dusk28('#4a2418');
    borte(540,1680,2.2,t*.2,false,0);hd28(800,1830,1.0,-.25,.4);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.55,.95);if(a>0){ctx.globalAlpha=a;hook28(t,0);ctx.globalAlpha=1;}}
