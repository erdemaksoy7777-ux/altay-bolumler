/* ===== B14: calinti suru sahneleri ===== */
function penFence(y,broken,t){ctx.strokeStyle='#3a2414';ctx.lineCap='round';
  for(let i=0;i<10;i++){const x=40+i*112;if(broken&&i>=3&&i<=6){ctx.save();ctx.translate(x,y+40);ctx.rotate((i%2?1:-1)*(1.1+.04*Math.sin(t*3+i)));ctx.lineWidth=30;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-190);ctx.stroke();ctx.restore();continue;}
    ctx.lineWidth=34;ctx.beginPath();ctx.moveTo(x,y+60);ctx.lineTo(x,y-200);ctx.stroke();}
  ctx.lineWidth=22;for(const dy of [-150,-60]){ctx.beginPath();ctx.moveTo(0,y+dy);ctx.lineTo(370,y+dy+6);ctx.stroke();ctx.beginPath();ctx.moveTo(760,y+dy);ctx.lineTo(1080,y+dy+4);ctx.stroke();}}
function stolenHerd(t,x0,y,s,n){const r=rng(31);for(let i=0;i<n;i++){const x=x0+(i%5)*70*s+r()*40,yy=y+Math.floor(i/5)*40*s+r()*14;sheep(x,yy,s*(.9+r()*.3),1,t*14+i);}}
function raiders(t,x,y,s,dir,n){for(let i=0;i<n;i++){const xx=x-dir*i*210*s,yy=y+(i%2)*40*s;horse(xx,yy,s,dir,{body:['#140d0b','#22160f'][i%2],phase:t*13+i*2,amp:1,rider:{robe:'#1a1016',hat:'#07060a'}});
  fire(xx+dir*60*s,yy-190*s,.4*s,t+i,1);}}
function hook14(t,u){
  zoom(1.04+.14*easeOut(u),1200,()=>{campBG(t,true);
    raiders(t,520+u*260,1130,.55,1,3);stolenHerd(t,640+u*240,1150,1.5,10);
    penFence(1400,true,t);
    altay(300,1210,1.2,.9,t);
    sheep(830,1720,9,-1,t*2);});
  ctx.fillStyle='rgba(15,25,80,.2)';ctx.fillRect(0,0,W,H);snow(t,200,-220,.9);
}
function theft14(t,u){
  zoom(1.15+.12*u,1300,()=>{campBG(t,true);stolenHerd(t,60+u*420,1330,3.2,12);raiders(t,420+u*420,1260,1.15,1,2);});
  ctx.fillStyle='rgba(90,20,10,.18)';ctx.fillRect(0,0,W,H);snow(t,160,-260,.8);
}
function chase14(t,u){
  zoom(1.05+.14*easeOut(u),1300,()=>{campBG(t,true);
    for(let i=0;i<4;i++){const x=-100+u*520+i*250,y=1340+(i%2)*120,s=1.1+(i%2)*.35;horse(x,y,s,1,{body:['#5a3a26','#3d2b20','#7a5836','#2a1f1c'][i],phase:t*13+i,amp:1,rider:{robe:i==3?'#1f4a95':PAL[i%PAL.length],hat:HATS[i%4]}});}});
  ctx.fillStyle='rgba(10,20,60,.28)';ctx.fillRect(0,0,W,H);blizzard(t,220,1);
}
function ambush14(t,u){
  zoom(1.05+.22*easeOut(u),1200,()=>{campBG(t,true);
    for(let i=0;i<4;i++){const x=140+i*270,y=1330+(i%2)*60;person(x,y,2.4,'#14101c','#07060a',0,i<2?1:-1,null);spear(x+40,y+40,.8,(i-1.5)*.12);eyes(x,y-190,1.1,.6+.4*Math.sin(t*8+i),'#ff5a3a');
      poly([[x-190,y+260],[x-150,y-40],[x-20,y-100],[x+130,y-20],[x+180,y+260]],'#1b1e38');}});
  ctx.fillStyle='rgba(140,20,10,.22)';ctx.fillRect(0,0,W,H);snow(t,120,-80,.6);
}
function wait14(t,u){
  zoom(1.1+.1*u,1350,()=>{drawSky([[0,'#1a1c44'],[.6,'#8a4a52'],[1,'#f0a860']],1000);sunGlow(760,1000,360,.5+.4*u);snowG(t,1000,false);
    ger(200,1200,.9,0);ger(900,1180,.95,0);fire(540,1520,2.0,t,1);ring(t,5,540,1580,340,70,2.1,null,null,false);});
  ctx.fillStyle='rgba(255,140,60,.12)';ctx.fillRect(0,0,W,H);snow(t,60,-40,.5);
}
function gone14(t,u){
  zoom(1.0+.16*easeOut(u),1300,()=>{campBG(t,false);penFence(1330,true,0);
    for(let i=0;i<16;i++){const k=i/15,y=lerp(1860,1080,Math.pow(k,.7)),x=540+k*k*420+(i%2?1:-1)*lerp(60,8,k),s=lerp(2.2,.35,Math.pow(k,.7));foot(x,y,s,.9*(1-seg(u,.3+k*.4,.6+k*.4)*.9));}});
  ctx.fillStyle='rgba(20,30,90,.2)';ctx.fillRect(0,0,W,H);blizzard(t,260,1);
}
function split14(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>chase14(t,.3+.4*u));panel(540,()=>wait14(t,.3+.5*u));ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1090,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1094);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function cast14(t,u){
  zoom(1.05+.14*easeOut(u),1300,()=>{smithBG(t,true);
    rr(220,1380,640,260,30);ctx.fillStyle='#3a2c24';ctx.fill();ell(540,1450,210,100,'#17100c');
    ctx.globalAlpha=seg(u,0,.5);ell(540,1450,170,80,'#ff7a1e');wolfHead(540,1440,1.05,'#ffe08a','#7a1e18');ctx.globalAlpha=1;
    ctx.save();ctx.translate(820,1100);ctx.rotate(-.6*easeOut(seg(u,0,.35)));rr(-120,-80,210,150,50);ctx.fillStyle='#55505a';ctx.fill();ctx.restore();
    ctx.strokeStyle='#ffb347';ctx.lineWidth=26*(1-seg(u,.6,.9));ctx.beginPath();ctx.moveTo(710,1120);ctx.quadraticCurveTo(590,1180,560,1420);if(ctx.lineWidth>1&&u<.9)ctx.stroke();
    sparks(t,560,1420,30,1.7,8);armIn(1200,1000,900,1090,'#3a2c22');});
  ctx.fillStyle='rgba(255,120,30,.16)';ctx.fillRect(0,0,W,H);
}
function boot(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  const col='rgba(14,20,52,.92)';ell(0,-70,72,110,col);ell(4,96,54,62,col);ell(2,20,46,60,col);
  ctx.strokeStyle='rgba(190,205,255,.55)';ctx.lineWidth=9;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-48,-130+i*34);ctx.lineTo(48,-130+i*34);ctx.stroke();}
  wolfHead(4,96,.34,'rgba(200,215,255,.5)','rgba(14,20,52,.9)');ctx.restore();}
function boot14(t,u){
  zoom(1.0+.3*easeOut(u),1280,()=>{ctx.fillStyle=lg(0,0,0,H,[[0,'#8d97c4'],[1,'#c9d2ee']]);ctx.fillRect(-80,-80,W+160,H+160);
    for(let i=0;i<5;i++)sheep(160+i*200,900+(i%2)*60,1.2,1,0);
    boot(540,1300,2.3,.18);boot(240,1780,1.4,-.1);});
  ctx.fillStyle='rgba(20,30,90,.18)';ctx.fillRect(0,0,W,H);snow(t,120,-140,.8);
}
