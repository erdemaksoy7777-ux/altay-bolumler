/* ===== B22: yuzlerce atli, goc eden boy ===== */
const BEY={robe:'#27303a',hat:'#120f12',fur:'#5a4630',beard:'#241610',mood:0,look:1,skin:'#b8805a'};
function riderLine(t,n,y0,y1,x0,x1,s0,s1,seed,dir){const r=rng(seed);for(let i=0;i<n;i++){const k=i/(n-1),x=lerp(x0,x1,r()),y=lerp(y0,y1,k),s=lerp(s0,s1,k);
  horse(x,y,s,dir||1,{body:i%3?'#2c2422':'#4a3626',mane:'#0e0a08',phase:t*11+i,amp:1,rider:{robe:i%2?'#27303a':'#4a2f2a',hat:'#120f12'}});}}
function dustRise(t,x,y,n,s){for(let i=0;i<n;i++){const p=(t*.5+i/n)%1;softPuff(x+Math.sin(i*5+t)*120*s,y-p*160*s,(120+160*p)*s,.28*(1-p));}}
function hook22(t,u){zoom(1.1+.12*u,1150,()=>{springBG(t);dustRise(t,540,1250,9,1.6);
    riderLine(t,5,1110,1260,80,1000,.5,.8,3,-1);
    borte(330,1060,1.9,t,false,0);
    riderLine(t,5,1320,1700,200,900,1.0,2.2,8,-1);});
  ctx.fillStyle='rgba(30,10,10,.14)';ctx.fillRect(0,0,W,H);}
function horde22(t,u){zoom(1.0+.14*easeOut(u),1150,()=>{springBG(t);dustRise(t,300,1300,10,1.8);
    for(let k=0;k<3;k++)riderLine(t,7,1040+k*130,1120+k*130,-100+u*160,1180+u*160,.45+k*.12,.55+k*.12,20+k,-1);});
  ctx.fillStyle='rgba(20,10,30,.14)';ctx.fillRect(0,0,W,H);}
function flag22(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#4a2f1a';ctx.fillRect(-7,-520,14,520);
  ctx.fillStyle='#b22d1f';ctx.beginPath();ctx.moveTo(7,-520);for(let i=0;i<=10;i++)ctx.lineTo(7+i*20,-520+Math.sin(t*8+i*.7)*14+i*2);for(let i=10;i>=0;i--)ctx.lineTo(7+i*20,-420+Math.sin(t*8+i*.7)*14+i*2);ctx.fill();
  ctx.fillStyle='#e8c14a';circ(60,-470,16,'#e8c14a');ctx.restore();}
function bey22(t,u){rider21(t,u);flag22(860,1450,1.1,t);}
function tug22(t,u){zoom(1.04+.16*easeOut(u),1150,()=>{yurtIn(t);
    portrait(540,1080,1.8,{robe:'#5a3a2a',hat:'#2a1c14',fur:'#6a5236',beard:'#2a1a12',mood:-1,look:Math.sin(t*3)*.6,skin:'#c0875e'});
    ctx.save();ctx.translate(540,1080);ctx.scale(1.8,1.8);rr(-122,-112,244,48,14);ctx.fillStyle='#e8e0d0';ctx.fill();
    circ(92,-88,17,'#a0201a');ctx.strokeStyle='#a0201a';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(92,-70);ctx.lineTo(98,-48);ctx.stroke();ctx.restore();});
  ctx.fillStyle='rgba(60,10,10,.18)';ctx.fillRect(0,0,W,H);}
function tents22(t,u){zoom(1.0+.15*u,1150,()=>{springBG(t);
    for(let r=0;r<3;r++)for(let i=0;i<5-r;i++)ger(120+i*220+r*100,1130+r*120,.55+r*.2,0);
    smoke21(300,1200,t,1.2);smoke21(780,1180,t+1,1.1);});}
function camp22(t,u){zoom(1.02+.1*u,1300,()=>{springBG(t);
    for(let i=0;i<7;i++)person(60+i*150-(1-u)*140,1480+(i%3)*90,2.2+(i%2)*.5,PAL[i%PAL.length],HATS[i%4],t*5+i,1,null);
    horse(-60+u*500,1700,1.7,1,{body:'#7a5836',phase:t*9,amp:1,pack:'#6e5430'});});}
function ask22(t,u){zoom(1.3+.2*easeOut(u),1020,()=>{dark18('#3a2a18');altay(540,1180,1.9,Math.sin(t*7)*.6,t);});}
function accept22(t,u){zoom(1.02+.14*u,1250,()=>{springBG(t);ger(170,1220,.9,0);ger(930,1210,.85,0);
    for(let i=0;i<6;i++)person(120+i*170+u*120,1400+(i%2)*110,2.3,PAL[(i+2)%PAL.length],HATS[i%4],t*6+i,1,null);
    horse(80+u*420,1720,1.5,1,{body:'#2c2422',phase:t*9,amp:1});});}
function short22(t,u){zoom(1.2-.12*easeOut(u),1350,()=>{campBG(t,false);
    for(let i=0;i<6;i++)sack(230+(i%3)*260+(i>2?120:0),1420+(i>2?150:0),1.9,i/6>u*.9);});
  ctx.fillStyle='rgba(120,30,10,.14)';ctx.fillRect(0,0,W,H);}
function gate22(t,u){zoom(1.02+.15*u,1300,()=>{dawnBG(t);
    for(let x=100;x<1000;x+=170){spear(x+50,1500,1.1,.04);person(x,1650,3.1,'#5a1c14','#202028',t*3+x,1,null);}
    riderLine(t,5,1010,1150,100,1000,.5,.7,31,-1);});}
function foe22(t,u){zoom(1.1+.25*easeOut(u),1150,()=>{springBG(t);horse(540,1700,3.4+.8*u,-1,{body:'#2c2422',mane:'#0e0a08',phase:t*11,amp:1,rider:{robe:'#4a2f2a',hat:'#120f12'}});});
  ctx.fillStyle='rgba(120,10,10,.2)';ctx.fillRect(0,0,W,H);dustRise(t,540,1800,6,1.5);}
function split22(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{springBG(t);ger(300,1250,1.0,0);for(let i=0;i<3;i++)person(380+i*140,1560,2.4,PAL[(i+3)%PAL.length],HATS[i%4],t*5+i,1,null);});
  panel(540,()=>{dawnBG(t);for(let i=0;i<3;i++){spear(430+i*130,1500,1.0,.05);person(380+i*140,1650,2.8,'#5a1c14','#202028',t*3+i,1,null);}});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
