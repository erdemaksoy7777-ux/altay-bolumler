/* ===== B17: salgin, ilac kime ===== */
function yurtIn(t){ // ger ici: koyu kece, kafes, ocak isigi
  ctx.fillStyle=lg(0,0,0,H,[[0,'#2b1b14'],[.55,'#3a2418'],[1,'#130b07']]);ctx.fillRect(-80,-80,W+160,H+160);
  ctx.strokeStyle='rgba(190,140,90,.28)';ctx.lineWidth=9;
  for(let i=-8;i<20;i++){ctx.beginPath();ctx.moveTo(i*110,250);ctx.lineTo(i*110+520,1250);ctx.moveTo(i*110+520,250);ctx.lineTo(i*110,1250);ctx.stroke();}
  ctx.fillStyle='#7a1e18';ctx.fillRect(-80,1180,W+160,40);ctx.fillStyle='#e8c14a';for(let i=0;i<24;i++)poly([[i*48,1188],[i*48+16,1200],[i*48,1212],[i*48-16,1200]],'#e8c14a');
  const f=.34+.05*Math.sin(t*11)+.03*Math.sin(t*23);ctx.fillStyle=rg(900,1500,40,900,[[0,'rgba(255,150,60,'+f+')'],[1,'rgba(255,150,60,0)']]);ctx.fillRect(-80,-80,W+160,H+160);
}
function childFace(x,y,s,t,open){ // ates icinde yatan cocuk
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  rr(-230,-175,460,300,90);ctx.fillStyle='#d9cdb4';ctx.fill();ctx.lineWidth=7;ctx.strokeStyle='#a8977a';ctx.stroke();
  const br=Math.sin(t*9)*5;
  ell(0,-6,128,142,'#cf8f68');ell(0,-96,134,70,'#241610');for(let i=-3;i<=3;i++)ell(i*36,-70,22,34,'#241610',i*.18);
  ell(-70,38,42,28,'rgba(220,40,30,.55)');ell(70,38,42,28,'rgba(220,40,30,.55)');
  for(const k of [-1,1]){if(open){ell(k*48,-4,24,11,'#f1e6da');circ(k*48,-2,9,'#1a0f08');ctx.fillStyle='#cf8f68';ctx.fillRect(k*48-28,-18,56,10);}
    ctx.strokeStyle='#3a2014';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(k*24,open?-12:-4);ctx.quadraticCurveTo(k*48,open?-20:12,k*74,open?-10:-4);ctx.stroke();
    ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(k*22,-34);ctx.lineTo(k*76,-24);ctx.stroke();}
  ctx.strokeStyle='#a0603e';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(2,6);ctx.lineTo(-8,42);ctx.lineTo(8,44);ctx.stroke();
  ell(0,84+br*.4,26,13+br*.8,'#5a1c14');
  ctx.save();ctx.translate(0,-66);ctx.rotate(-.05);rr(-110,-26,220,52,20);ctx.fillStyle='#c9d8e6';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#8aa0b8';ctx.stroke();ctx.restore();
  for(let i=0;i<6;i++){const ph=(t*.8+i*.19)%1,sx=[-104,96,-80,112,40,-30][i],sy=-30+ph*120;ctx.globalAlpha=1-ph;ell(sx,sy,8,13,'#bfe4ff');ctx.globalAlpha=1;}
  ctx.fillStyle='#6e2a22';ctx.beginPath();ctx.moveTo(-330,470);ctx.lineTo(-290,190);ctx.quadraticCurveTo(0,90+br,290,190);ctx.lineTo(330,470);ctx.closePath();ctx.fill();
  ctx.fillStyle='#e8c14a';for(let i=-5;i<=5;i++)poly([[i*52,208],[i*52+17,236],[i*52,264],[i*52-17,236]],'#e8c14a');
  ctx.restore();
}
function mat(x,y,s,t,robe,ph){ // yerde yatan hasta
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,30,210,40,'rgba(0,0,0,.45)');rr(-190,-6,380,52,22);ctx.fillStyle='#8a7350';ctx.fill();
  const b=Math.sin(t*5+ph)*6;ell(-140,-24,46,44,'#c98d63');ell(-150,-48,48,26,'#22150e');ell(-126,-14,13,9,'rgba(220,40,30,.6)');
  ctx.strokeStyle='#2a1208';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-146,-30);ctx.lineTo(-124,-28);ctx.stroke();
  ctx.fillStyle=robe;ctx.beginPath();ctx.moveTo(-96,28);ctx.quadraticCurveTo(-60,-60-b,60,-44-b);ctx.quadraticCurveTo(150,-30,180,30);ctx.closePath();ctx.fill();ctx.restore();
}
function flask(x,y,s,t){ // ilac testisi
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.globalAlpha=.45+.15*Math.sin(t*6);ctx.fillStyle=rg(0,0,20,230,[[0,'rgba(120,255,160,.9)'],[1,'rgba(120,255,160,0)']]);ctx.fillRect(-240,-240,480,480);ctx.globalAlpha=1;
  ctx.fillStyle='#8a5a34';ctx.beginPath();ctx.moveTo(-34,-110);ctx.lineTo(-30,-60);ctx.bezierCurveTo(-130,-30,-130,110,0,116);ctx.bezierCurveTo(130,110,130,-30,30,-60);ctx.lineTo(34,-110);ctx.closePath();ctx.fill();
  ctx.lineWidth=7;ctx.strokeStyle='#e8c14a';ctx.stroke();rr(-42,-138,84,30,10);ctx.fillStyle='#3a2414';ctx.fill();
  ctx.fillStyle='#e8c14a';ctx.fillRect(-96,4,192,14);ell(-42,-18,14,30,'rgba(255,255,255,.3)',.4);ctx.restore();
}
function hook17(t,u){
  zoom(1.0+.16*easeOut(u),1200,()=>{yurtIn(t);childFace(540,1150,2.0,t,false);
    armIn(1250,780,800-40*easeOut(u),980,'#1f4a95');});
  ctx.fillStyle='rgba(160,20,10,.14)';ctx.fillRect(0,0,W,H);
}
function eyes17(t,u){
  zoom(1.0+.2*easeOut(u),1100,()=>{yurtIn(t);childFace(540,1150,3.0,t,true);});
  ctx.fillStyle='rgba(160,20,10,.2)';ctx.fillRect(0,0,W,H);
}
function tent17(t,u){
  zoom(1.04+.14*easeOut(u),1300,()=>{yurtIn(t);childFace(330,1340,1.1,t,false);altay(820,1150,1.0,-1,t);fire(900,1650,1.7,t,1);});
  ctx.fillStyle='rgba(60,10,30,.2)';ctx.fillRect(0,0,W,H);
}
function leave17(t,u){
  zoom(1.0+.12*u,1300,()=>{campBG(t,true);train(t,330+u*420,1330,1.35,1);
    for(let i=0;i<7;i++)foot(80+i*130,1700-i*40,1.5-i*.09,.8);});
  ctx.fillStyle='rgba(20,30,90,.24)';ctx.fillRect(0,0,W,H);snow(t,140,-200,.8);
}
function look17(t,u){
  zoom(1.0+.22*easeOut(u),1100,()=>{campBG(t,true);train(t,860,1220,.8,1);merch(540,1120,2.3,-1,{mood:1});});
  ctx.fillStyle='rgba(70,10,30,.34)';ctx.fillRect(0,0,W,H);snow(t,110,-120,.7);
}
function sick17(t,u){
  zoom(1.0+.14*easeOut(u),1300,()=>{yurtIn(t);
    mat(330,1140,1.3,t,'#3d5a7a',0);mat(770,1300,1.45,t,'#7a3a2e',2);mat(360,1500,1.7,t,'#4a6a44',4);mat(760,1700,1.9,t,'#6a4a7a',1);});
  ctx.fillStyle='rgba(20,60,40,.18)';ctx.fillRect(0,0,W,H);
}
function healer17(t,u){
  zoom(1.02+.18*easeOut(u),1100,()=>{yurtIn(t);
    portrait(540,1130,2.2,{robe:'#4a3a5a',hat:'#7a1e18',fur:'#e6e0d4',mood:-1,look:u>.5?1:-1,skin:'#b47a58'});
    ctx.strokeStyle='#d8d4cc';ctx.lineWidth=40;ctx.lineCap='round';for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(540+k*250,960);ctx.quadraticCurveTo(540+k*300,1200,540+k*250,1420);ctx.stroke();}});
  ctx.fillStyle='rgba(20,10,30,.2)';ctx.fillRect(0,0,W,H);
}
function bottle17(t,u){
  zoom(1.0+.2*easeOut(u),1150,()=>{yurtIn(t);flask(540,1120-50*easeOut(u),2.6,t);
    armIn(-100,1600,400,1430,'#4a3a5a');armIn(1180,1600,690,1430,'#4a3a5a');});
}
function half17(t,u){ // on kisi, ilac yalniz besine
  zoom(1.0+.1*u,1300,()=>{campBG(t,true);
    for(let i=0;i<10;i++){const row=i<5?0:1,k=i%5,x=130+k*205,y=1300+row*330;
      if(row===0){ctx.globalAlpha=.6+.3*Math.sin(t*6);ell(x,y+40,95,26,'rgba(120,255,160,.75)');ctx.globalAlpha=1;}
      person(x,y,2.0,row===0?PAL[i%PAL.length]:'#3a3a44',row===0?HATS[i%4]:'#202028',t*3+i,1,null);
      if(row===0&&u>.2+k*.1)flask(x,y-260,.38,t);}});
  ctx.fillStyle='rgba(10,10,40,.12)';ctx.fillRect(0,0,W,H);snow(t,70,-60,.5);
}
function ridge17(t,u){ridge8(t,u);ctx.fillStyle='rgba(150,20,10,.2)';ctx.fillRect(0,0,W,H);}
function pick17(t,u){
  zoom(1.05+.14*easeOut(u),1100,()=>{yurtIn(t);altay(540,1060,1.3,Math.sin(t*3),t);flask(540,1500,1.5,t);armIn(-90,1700,390,1560,'#1f4a95');armIn(1170,1700,690,1560,'#1f4a95');});
}
function kids17(t,u){
  zoom(1.0+.14*easeOut(u),1150,()=>{yurtIn(t);childFace(320,1100,1.15,t,true);childFace(790,1290,1.15,t+1,false);flask(560,960,.9,t);});
}
function warr17(t,u){
  zoom(1.0+.14*easeOut(u),1250,()=>{yurtIn(t);mat(350,1180,1.5,t,'#1f3a6e',0);mat(720,1390,1.7,t,'#5a1c14',3);spear(130,1400,1.1,-.25);spear(950,1350,1.1,.22);flask(720,1000,.8,t);});
  ctx.fillStyle='rgba(20,30,90,.2)';ctx.fillRect(0,0,W,H);
}
function mother17(t,u){
  zoom(1.04+.16*easeOut(u),1150,()=>{yurtIn(t);portrait(700,1060,1.75,{robe:'#7a2e3e',hat:'#3a1a1a',fur:'#d9cdb4',mood:-1,look:-1,skin:'#c98d63'});childFace(350,1370,1.05,t,false);
    for(const k of [-1,1]){const ph=(t*.9+(k>0?.5:0))%1;ell(700+k*80,1010+ph*200,10,17,'rgba(190,228,255,'+(1-ph)+')');}});
  ctx.fillStyle='rgba(20,10,60,.2)';ctx.fillRect(0,0,W,H);
}
function split17(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>{yurtIn(t);childFace(540,1090,1.15,t,true);});panel(540,()=>{yurtIn(t);mat(540,1130,1.3,t,'#1f3a6e',0);spear(690,1200,.8,.2);});
  ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1440,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1444);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');flask(540,1260,.8,t);}
function chip17(t){if(t<3.45||t>5.85)return;const a=seg(t,3.45,3.65)*(1-seg(t,5.65,5.85));ctx.globalAlpha=a;rr(150,720,780,78,39);ctx.fillStyle='rgba(31,95,196,.93)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.stroke();
  ctx.font='900 44px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('O ADAM: BEYİN CASUSUYDU',540,761);ctx.globalAlpha=1;}
