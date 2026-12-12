/* ===== B16: ilk kervan, takas, muhur ===== */
const MERCH={robe:'#2f6f4a',hat:'#c9b08a',fur:'#e9dfc6',beard:'#1c120c',mood:1,skin:'#b47a52'};
function merch(x,y,s,look,o){portrait(x,y,s,Object.assign({},MERCH,{look:look},o||{}));}
function camel(x,y,s,t,dir){ctx.save();ctx.translate(x,y);ctx.scale(s*(dir||-1),s);ell(0,4,90,12,'rgba(0,0,0,.3)');
  ctx.strokeStyle='#8a6238';ctx.lineWidth=15;ctx.lineCap='round';[-50,-24,30,54].forEach((lx,i)=>{const sw=Math.sin(t*8+i*1.6)*14;ctx.beginPath();ctx.moveTo(lx,-78);ctx.lineTo(lx+sw,-4);ctx.stroke();});
  ell(0,-100,78,40,'#b08050');ell(-30,-136,30,34,'#b08050');ell(28,-136,30,34,'#b08050');
  ctx.lineWidth=30;ctx.strokeStyle='#b08050';ctx.beginPath();ctx.moveTo(62,-100);ctx.quadraticCurveTo(100,-100,102,-170);ctx.stroke();ell(114,-176,28,18,'#b08050');circ(118,-181,4,'#140c06');
  rr(-52,-168,104,62,18);ctx.fillStyle='#7a1e18';ctx.fill();ell(-22,-176,30,24,'#8a6a3a');ell(24,-178,30,24,'#a8844a');ctx.fillStyle='#e8c14a';ctx.fillRect(-52,-118,104,9);ctx.restore();}
function train(t,x,y,s,dir){for(let i=0;i<3;i++)camel(x-dir*i*230*s,y+(i%2)*30*s,s*(1-i*.06),t+i,dir);}
function hook16(t,u){
  zoom(1.02+.18*easeOut(u),1100,()=>{campBG(t,false);train(t,330,1180,1.25,1);
    merch(690,1190,1.75,-1,{mood:-1});
    armIn(1200,1540,700-60*easeOut(u),1500,'#2f6f4a');sack(360,1600,3.0,true);});
  ctx.fillStyle='rgba(120,40,10,.12)';ctx.fillRect(0,0,W,H);snow(t,130,-180,.8);
}
function caravan16(t,u){
  zoom(1.0+.14*easeOut(u),1300,()=>{campBG(t,false);ger(880,1150,.8,0);train(t,120+u*380,1420,2.0,1);
    for(let i=0;i<3;i++)sack(240+i*300,1780,1.6,true);});
  ctx.fillStyle='rgba(255,190,90,.12)';ctx.fillRect(0,0,W,H);snow(t,120,-160,.8);
}
function horses16(t,u){
  zoom(1.05+.16*easeOut(u),1300,()=>{campBG(t,true);
    [[200,1350,1.7,'#3d2b20'],[900,1370,1.75,'#7a5836'],[520,1560,2.9,'#5a3a26']].forEach((h,i)=>horse(h[0],h[1],h[2],i==1?-1:1,{body:h[3],rim:'rgba(255,214,150,.8)',phase:t*5+i,amp:.35}));
    armIn(1220,1180,860-100*easeOut(u),1190,'#2f6f4a');});
  ctx.fillStyle='rgba(140,20,10,.16)';ctx.fillRect(0,0,W,H);snow(t,120,-140,.8);
}
function exile16(t,u){
  zoom(1.0+.14*u,1250,()=>{campBG(t,true);for(let i=0;i<7;i++)foot(230+i*90,1780-i*80,1.8-i*.13,.9);
    person(lerp(600,860,u),lerp(1440,1230,u),lerp(2.8,1.8,u),'#6b5a4a','#241a14',t*7,1,null);
    altay(230,1180,.95,1,t);});
  ctx.fillStyle='rgba(10,20,70,.3)';ctx.fillRect(0,0,W,H);blizzard(t,170,.8);
}
function borte16(t,u){
  zoom(1.08+.14*easeOut(u),1100,()=>{campBG(t,true);fire(900,1520,1.6,t,1);borte(500,1190,1.6,t,false,1);});
  ctx.fillStyle='rgba(20,30,90,.18)';ctx.fillRect(0,0,W,H);snow(t,110,-120,.7);
}
function ambar16(t,u){
  zoom(1.0+.14*easeOut(u),1150,()=>{smithBG(t,false);rr(-40,1330,1160,60,12);ctx.fillStyle='#5a3a22';ctx.fill();
    for(let i=0;i<3;i++){const x=210+i*330;ell(x,1335,150,22,'rgba(0,0,0,.45)');
      ctx.beginPath();ctx.moveTo(x-140,1330);ctx.quadraticCurveTo(x-120,1190,x-40,1210);ctx.quadraticCurveTo(x-55,1130,x+(i-1)*14,1140);ctx.quadraticCurveTo(x+80,1150,x+40,1215);ctx.quadraticCurveTo(x+150,1230,x+140,1330);ctx.closePath();ctx.fillStyle=['#a8844a','#b8945a','#9a7a44'][i];ctx.fill();ctx.lineWidth=7;ctx.strokeStyle='#5a4020';ctx.stroke();
      ctx.beginPath();ctx.moveTo(x-48,1208);ctx.lineTo(x+46,1214);ctx.lineWidth=14;ctx.strokeStyle='#3a2414';ctx.stroke();ctx.beginPath();ctx.moveTo(x-70,1270);ctx.lineTo(x+20,1310);ctx.moveTo(x+40,1260);ctx.lineTo(x+90,1300);ctx.lineWidth=5;ctx.strokeStyle='#6a5030';ctx.stroke();}
    armIn(-100,900,330+130*easeOut(u),1140,'#1f4a95');});
  ctx.fillStyle='rgba(30,50,130,.22)';ctx.fillRect(0,0,W,H);snow(t,70,-40,.5);
}
function face16(t,u){
  zoom(1.0+.2*easeOut(u),1050,()=>{campBG(t,false);train(t,900,1200,.8,-1);merch(540,1100,2.25,Math.sin(t*2)*.4,{mood:0});});
  ctx.fillStyle='rgba(120,60,10,.14)';ctx.fillRect(0,0,W,H);snow(t,100,-100,.7);
}
function meet16(t,u){
  zoom(1.05+.12*easeOut(u),1150,()=>{campBG(t,true);fire(540,1600,1.9,t,1);
    altay(270,1130,1.0,1,t);merch(810,1160,1.35,-1,{mood:1});});
  ctx.fillStyle='rgba(255,130,40,.14)';ctx.fillRect(0,0,W,H);snow(t,90,-60,.6);
}
function eyes16(t,u){
  zoom(1.0+.28*easeOut(u),980,()=>{campBG(t,true);merch(540,1070,3.1,Math.sin(t*4),{mood:1});});
  ctx.fillStyle='rgba(60,10,30,.34)';ctx.fillRect(0,0,W,H);snow(t,110,-80,.7);
}
function bag16(t,u){
  zoom(1.0+.18*easeOut(u),1300,()=>{campBG(t,true);
    horse(620,1700,4.0,1,{body:'#4a2a1c',pack:'#8a6a3a',phase:0,amp:0});
    sack(520,1330,2.4,true);armIn(1220,1100,760-160*easeOut(u),1160,'#2f6f4a');sealOn(500,1170-60*easeOut(u),.8);});
  ctx.fillStyle='rgba(90,20,30,.24)';ctx.fillRect(0,0,W,H);snow(t,110,-90,.7);
}
function give16(t,u){
  zoom(1.0+.12*u,1300,()=>{campBG(t,true);
    for(let i=0;i<3;i++){const x=520+u*520+i*210-260,y=1330+i*40;horse(x,y,1.3-i*.08,1,{body:['#5a3a26','#3d2b20','#7a5836'][i],phase:t*10+i,amp:1});}
    merch(130,1150,.8,1,{mood:1});
    for(let i=0;i<3;i++)sack(230+i*230,1740,1.9,true);});
  ctx.fillStyle='rgba(20,30,90,.18)';ctx.fillRect(0,0,W,H);snow(t,130,-160,.8);
}
function walkA16(t,u){
  zoom(1.05+.12*u,1350,()=>{campBG(t,true);for(let i=0;i<6;i++)foot(140+i*120,1800-i*60,1.6-i*.12,.9);
    for(let i=0;i<4;i++)person(180+i*230+u*120,1520+(i%2)*90,2.5-(i%2)*.3,PAL[i],HATS[i%4],t*5+i,1,i%2?'#8a6a3a':null);});
  ctx.fillStyle='rgba(20,30,90,.32)';ctx.fillRect(0,0,W,H);blizzard(t,220,1);
}
function chase16(t,u){
  zoom(1.05+.14*easeOut(u),1300,()=>{campBG(t,true);train(t,900+u*260,1230,1.0,1);
    for(let i=0;i<3;i++){const x=-60+u*420+i*230,y=1470+(i%2)*110;horse(x,y,1.5,1,{body:['#5a3a26','#2a1f1c','#7a5836'][i],phase:t*13+i,amp:1,rider:{robe:i==1?'#1f4a95':PAL[i],hat:HATS[i]}});spear(x+20,y-60,.7,.8);}});
  ctx.fillStyle='rgba(170,20,10,.24)';ctx.fillRect(0,0,W,H);blizzard(t,160,.8);
}
function split16(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>give16(t,.3+.4*u));panel(540,()=>chase16(t,.3+.4*u));ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1090,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1094);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function chip16(t){if(t<3.75||t>5.35)return;const a=seg(t,3.75,3.95)*(1-seg(t,5.15,5.35));ctx.globalAlpha=a;rr(250,720,580,78,39);ctx.fillStyle='rgba(31,95,196,.93)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.stroke();
  ctx.font='900 44px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('BÖRTE OKU İNDİRDİ',540,761);ctx.globalAlpha=1;}
