/* ===== B18: gizli mektup ===== */
function dark18(c){ctx.fillStyle=rg(540,1100,60,1250,[[0,c||'#4a2a1c'],[.55,'#1c1018'],[1,'#05040a']]);ctx.fillRect(-80,-80,W+160,H+160);}
function scroll18(x,y,s,rot){ // okunaksiz yazili parsomen
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(-206,-136,440,320);
  ctx.fillStyle=lg(-220,0,220,0,[[0,'#c4a96c'],[.15,'#ecdcae'],[.85,'#ecdcae'],[1,'#b89a5c']]);ctx.fillRect(-220,-150,440,300);
  ell(0,-150,232,22,'#b89a5c');ell(0,150,232,22,'#b89a5c');
  const r=rng(61);ctx.strokeStyle='#5a3d22';ctx.lineWidth=8;ctx.lineCap='round';
  for(let row=0;row<4;row++){let xx=-180;const yy=-90+row*56;while(xx<170){const w=26+r()*60;ctx.beginPath();ctx.moveTo(xx,yy);ctx.quadraticCurveTo(xx+w/2,yy-13+r()*26,Math.min(xx+w,185),yy);ctx.stroke();xx+=w+20;}}
  circ(120,105,34,'#8a1410');circ(120,105,18,'#b8281e');ctx.restore();
}
function dagger18(x,y,s,rot){
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  poly([[-34,-20],[34,-20],[20,-250],[0,-310],[-20,-250]],'#cfd8e6');poly([[0,-20],[34,-20],[20,-250],[0,-310]],'#8e9ab2');
  ctx.fillStyle='#e8c14a';ctx.fillRect(-78,-22,156,30);ctx.fillStyle='#4a2414';ctx.fillRect(-24,8,48,140);
  ctx.strokeStyle='#e8c14a';ctx.lineWidth=7;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-24,30+i*30);ctx.lineTo(24,46+i*30);ctx.stroke();}
  circ(0,162,30,'#e8c14a');ctx.restore();
}
function hook18(t,u){
  zoom(1.0+.18*easeOut(u),1150,()=>{dark18('#6a2a18');scroll18(540,1210,1.85,-.07);
    const k=easeOut(seg(t,0,.22));dagger18(560,1150-(1-k)*260,1.55,3.14+.16);
    armIn(-120,1560,180,1400,'#1f4a95');armIn(1200,1560,900,1400,'#1f4a95');});
  ctx.fillStyle='rgba(170,20,10,'+(.14+.08*Math.sin(t*12))+')';ctx.fillRect(0,0,W,H);
}
function eyes18(t,u){
  zoom(1.3+.2*easeOut(u),1020,()=>{dark18('#3a2a3a');altay(540,1180,1.9,Math.sin(t*7)*.6,t);});
  ctx.fillStyle='rgba(30,10,60,.28)';ctx.fillRect(0,0,W,H);
}
function shade18(x,y,s,t,look){ // kukuletali golge, yalniz gozler
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='#07060c';ctx.beginPath();ctx.moveTo(-260,520);ctx.quadraticCurveTo(-240,60,-130,-10);ctx.bezierCurveTo(-150,-250,150,-250,130,-10);ctx.quadraticCurveTo(240,60,260,520);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(120,140,220,.5)';ctx.lineWidth=7;ctx.stroke();ell(0,-60,84,100,'#000');
  const g=.7+.3*Math.sin(t*5);ctx.shadowColor='#ffb020';ctx.shadowBlur=30;for(const k of [-1,1])ell(k*36+look*14,-70,22,7,'rgba(255,190,60,'+g+')',k*.16);ctx.shadowBlur=0;
  ctx.restore();
}
function night18(t){campBG(t,true);ger(170,1230,.9,0);ger(920,1240,.95,0);}
function stab18(t,u){
  zoom(1.02+.16*easeOut(u),1150,()=>{night18(t);shade18(540,1150,1.6,t,0);dagger18(800,1360-60*easeOut(u),1.1,.5);armIn(900,1600,800,1420,'#0c0a12');});
  ctx.fillStyle='rgba(20,20,90,.22)';ctx.fillRect(0,0,W,H);snow(t,110,-160,.7);
}
function rise18(t,u){ // savascilar ayaga kalkiyor
  zoom(1.0+.14*easeOut(u),1300,()=>{night18(t);const k=easeOut(seg(u,0,.55));
    for(let i=0;i<5;i++){const x=130+i*205,y=1420+(i%2)*90+(1-k)*230;spear(x+60,y-40-k*90,.75,.06*(i-2));person(x,y,2.7,['#1f3a6e','#5a1c14','#2e4a3a'][i%3],'#202028',t*4+i,1,null);}
    fire(540,1700,1.5,t,1);});
  ctx.fillStyle='rgba(150,60,10,.12)';ctx.fillRect(0,0,W,H);snow(t,70,-80,.6);
}
function sulk18(t,u){ // anneler sirt donuyor
  zoom(1.02+.16*easeOut(u),1150,()=>{yurtIn(t);
    portrait(300,1180,1.45,{robe:'#4a2a5a',hat:'#2a1018',fur:'#d9cdb4',mood:-1,look:-1,skin:'#b47a58'});
    portrait(760,1120,1.7,{robe:'#7a2e3e',hat:'#3a1a1a',fur:'#d9cdb4',mood:-1,look:1,skin:'#c98d63'});});
  ctx.fillStyle='rgba(20,30,90,.26)';ctx.fillRect(0,0,W,H);
}
function thresh18(t,u){ // Borte mektubu esikte buluyor
  zoom(1.0+.16*easeOut(u),1250,()=>{yurtIn(t);
    ctx.fillStyle='#0d1030';ctx.fillRect(640,620,330,660);circ(860,740,46,'#f3eed0');
    ctx.strokeStyle='#8a5a34';ctx.lineWidth=40;ctx.strokeRect(640,620,330,660);
    borte(360,1150,1.0,t,false,0);
    ctx.fillStyle='rgba(255,220,130,'+(.25+.1*Math.sin(t*8))+')';ell(780,1340,190,70,ctx.fillStyle);
    scroll18(780,1330,.55,.14);});
  ctx.fillStyle='rgba(40,10,40,.16)';ctx.fillRect(0,0,W,H);
}
function nosign18(t,u){
  zoom(1.0+.2*easeOut(u),1150,()=>{dark18('#5a3a20');scroll18(540,1180,2.0,.04);
    armIn(-100,1620,170,1350,'#8f2f22');armIn(1180,1620,910,1350,'#8f2f22');
    ctx.strokeStyle='#b8281e';ctx.lineWidth=14;ctx.setLineDash([30,22]);ctx.strokeRect(610,1330,220,100);ctx.setLineDash([]);});
  fire(980,1750,1.6,t,.8);
}
function bey18(t,u){
  zoom(1.0+.14*easeOut(u),1100,()=>{campBG(t,true);flagPole(850,820,900,1.6);flag(857,840,200,150,t,18);
    portrait(430,1180,2.0,{robe:'#3a1a14',hat:'#14100e',fur:'#8a7a66',beard:'#1a120c',mood:1,look:1,skin:'#a8724c'});});
  ctx.fillStyle='rgba(150,20,10,.2)';ctx.fillRect(0,0,W,H);snow(t,110,-150,.7);
}
function tug18(t,u){
  zoom(1.0+.2*easeOut(u),1150,()=>{campBG(t,true);flagPole(240,800,1100,2.4);flag(250,830,640,430,t,42);
    const k=easeOut(seg(u,0,.7));armIn(1250,1650,lerp(1100,640,k),lerp(1600,1360,k),'#14100e');ell(lerp(1080,620,k),lerp(1590,1345,k),58,46,'#a8724c');});
  snow(t,110,-150,.7);
}
function gate18(t,u){ // iceriden biri kapiyi aciyor
  const k=easeOut(seg(u,0,.85));
  zoom(1.05+.14*easeOut(u),1150,()=>{yurtIn(t);
    const w=70+260*k;ctx.fillStyle='#8a5a34';ctx.fillRect(290,600,500,830);ctx.fillStyle='#10163a';ctx.fillRect(320,630,440,800);
    shade18(470+w*.2,1100,.85,t,1);
    ctx.fillStyle='#5a2a1a';ctx.fillRect(320+w,630,440-w,800);ctx.strokeStyle='#e8c14a';ctx.lineWidth=8;ctx.strokeRect(340+w,660,Math.max(10,400-w),740);
    ell(320+w+36,1040,18,18,'#e8c14a');armIn(120,1430,320+w,1090,'#1a1420');ell(320+w,1090,36,30,'#a8724c');});
  ctx.fillStyle='rgba(10,10,60,.22)';ctx.fillRect(0,0,W,H);
}
function who18(t,u){
  zoom(1.3+.3*easeOut(u),1020,()=>{dark18('#1a1a3a');shade18(540,1180,2.3,t,Math.sin(t*6));});
}
function ask18(t,u){
  zoom(1.08+.14*easeOut(u),1100,()=>{night18(t);altay(540,1120,1.45,Math.sin(t*3),t);scroll18(540,1530,.9,-.05);armIn(-90,1750,340,1570,'#1f4a95');armIn(1170,1750,740,1570,'#1f4a95');});
  ctx.fillStyle='rgba(10,10,50,.2)';ctx.fillRect(0,0,W,H);snow(t,90,-60,.6);
}
function trap18(t,u){
  zoom(1.0+.14*easeOut(u),1300,()=>{night18(t);
    for(let i=0;i<4;i++){const x=150+i*260,y=1500+(i%2)*120;spear(x+70,y-80,.9,(i<2?.5:-.5));person(x,y,3.0,'#141a30','#08080e',t*2+i,i<2?1:-1,null);}
    shade18(540,1080,.6,t,0);});
  ctx.fillStyle='rgba(10,20,70,.3)';ctx.fillRect(0,0,W,H);snow(t,120,-160,.7);
}
function blood18(t,u){
  zoom(1.02+.2*easeOut(u),1200,()=>{night18(t);fire(230,1450,2.4,t,1);fire(860,1480,2.6,t+.6,1);
    spear(360,1500,1.2,.62);spear(720,1500,1.2,-.62);});
  ctx.fillStyle='rgba(170,20,10,'+(.26+.08*Math.sin(t*9))+')';ctx.fillRect(0,0,W,H);
}
function flee18(t,u){
  zoom(1.0+.12*u,1300,()=>{campBG(t,true);ger(900,1180,.8,0);train(t,330+u*380,1330,1.4,1);
    for(let i=0;i<5;i++)person(120+i*150+u*200,1530+(i%2)*40,2.0,PAL[i%PAL.length],HATS[i%4],t*5+i,1,null);});
  ctx.fillStyle='rgba(20,30,90,.2)';ctx.fillRect(0,0,W,H);snow(t,130,-200,.8);
}
function left18(t,u){ // mavi tug geride kaliyor
  zoom(1.18-.16*easeOut(u),1150,()=>{campBG(t,true);ger(210,1260,.9,0);ger(880,1270,.9,0);flagPole(430,880,800,1.9);flag(438,905,380,260,t,30);
    for(let i=0;i<9;i++)foot(560+i*55,1700-i*45,1.6-i*.11,.8);});
  ctx.fillStyle='rgba(20,30,90,.28)';ctx.fillRect(0,0,W,H);snow(t,150,-220,.8);
}
function split18(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{night18(t);spear(400,1400,1.0,.4);spear(690,1400,1.0,-.4);shade18(540,1090,.85,t,0);});
  panel(540,()=>{campBG(t,true);flagPole(540,860,700,1.4);flag(546,880,190,140,t,18);train(t,600,1320,.75,1);});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
