/* ===== B32: kac askerim var? tahmin et -> cevap cok az ===== */
function row32(t,n,x0,dx,y,s,dir){for(let i=0;i<n;i++)horse(x0+i*dx,y+(i%2)*40,s,dir,{body:['#241a14','#3a2a20','#34261c'][i%3],rim:'rgba(255,200,120,.8)',phase:t*7+i,amp:.3,rider:{robe:'#202028',hat:'#101018'}});}
function stick32(x,y,rot,s,notches){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);rr(-30,-260,60,520,26);ctx.fillStyle='#6a4228';ctx.fill();
  ctx.strokeStyle='#f1e2b8';ctx.lineWidth=9;ctx.lineCap='round';for(let i=0;i<notches;i++){ctx.beginPath();ctx.moveTo(-26,-210+i*54);ctx.lineTo(26,-210+i*54);ctx.stroke();}ctx.restore();}
function hook32(t,u){zoom(1.1-.05*u,1300,()=>{springBG(t);
    row32(t,5,160,190,1330,.62,-1);
    dustRise(t,540,1500,8,1.5);
    altay(540,1500,2.1,.2+.2*Math.sin(t*5),t);
    stick32(860,1640,.35+.1*Math.sin(t*9),.9,Math.min(4,1+Math.floor(u*4)));});
  ctx.fillStyle='rgba(255,170,80,.08)';ctx.fillRect(0,0,W,H);}
function tally32(t,u){zoom(1.06+.1*u,1250,()=>{springBG(t);
    portrait(430,1060,1.9,Object.assign({},BEYM,{look:.5+.3*Math.sin(t*4),mood:-1,robe:'#2a3a6a'}));
    stick32(760,1600,-.25,1.1,3);
    armIn(1250,1950,800,1560,'#2a3a6a');circ(800,1545,44,'#b47a52');});
  ctx.fillStyle='rgba(120,40,10,.12)';ctx.fillRect(0,0,W,H);}
function ans32(t,u){zoom(1.02+.1*u,1450,()=>{springBG(t);
    row32(t,3,140,170,1380,.9,-1);
    ctx.fillStyle='rgba(30,10,60,.0)';ctx.fillRect(0,0,W,H);
    dustRise(t,860,1560,8,1.8);
    ctx.save();ctx.globalAlpha=.55*seg(u,.2,.7);ctx.strokeStyle='#ffd23f';ctx.lineWidth=8;ctx.setLineDash([22,20]);ctx.beginPath();ctx.moveTo(700,1300);ctx.lineTo(1060,1300);ctx.stroke();ctx.restore();});
  ctx.fillStyle='rgba(30,10,60,.1)';ctx.fillRect(0,0,W,H);}
function count32(t,u){zoom(1.04+.1*u,1250,()=>{springBG(t);
    stick32(300,1500,-.2,1.2,3);
    portrait(700,1040,1.7,Object.assign({},BEYG,{look:Math.sin(t*3)*.5,mood:-1}));
    row32(t,2,560,200,1650,.55,-1);});
  ctx.fillStyle='rgba(255,170,80,.08)';ctx.fillRect(0,0,W,H);}
function scout32(t,u){const v=easeOut(u);zoom(1.04+.08*u,1300,()=>{firesBG31(t,.8);
    horse(lerp(1000,420,v),1560,1.7,-1,{body:'#2a1e16',rim:'rgba(255,200,120,.8)',phase:t*10,amp:.7,rider:{robe:'#4a5a2e',hat:'#2a1a10'}});
    dustRise(t,lerp(1000,420,v)+200,1620,7,1.6);});
  ctx.fillStyle='rgba(120,30,10,.12)';ctx.fillRect(0,0,W,H);}
function broke32(t,u){zoom(1.05+.1*u,1250,()=>{springBG(t);
    ctx.fillStyle='#3a2616';rr(300,1380,480,150,40);ctx.fill();
    for(let i=0;i<10;i++){const x=340+i*44,br=i%2===0;ctx.fillStyle='#ddd';ctx.fillRect(x,br?1250:1190,10,br?130:190);poly([[x-6,br?1250:1190],[x+16,br?1250:1190],[x+5,br?1214:1154]],'#c43b3b');}
    for(let i=0;i<5;i++){ctx.save();ctx.translate(250+i*140,1680+(i%2)*40);ctx.rotate(.6+i*.8);ctx.fillStyle='#ddd';ctx.fillRect(-4,-70,9,140);ctx.restore();}
    armIn(1250,1900,900,1500,'#2a3a6a');circ(880,1480,46,'#b47a52');});
  ctx.fillStyle='rgba(120,40,10,.12)';ctx.fillRect(0,0,W,H);}
function bow32(t,u){zoom(1.05+.1*u,1250,()=>{springBG(t);
    portrait(540,1050,1.8,Object.assign({},BEYM,{look:.3,mood:-1,robe:'#2a3a6a'}));
    ctx.strokeStyle='#6a4228';ctx.lineWidth=26;ctx.lineCap='round';ctx.beginPath();ctx.arc(540,1620,230,Math.PI*1.15,Math.PI*1.85);ctx.stroke();
    ctx.strokeStyle='#f1e2b8';ctx.lineWidth=6;ctx.beginPath();const sn=u>.45;
    if(!sn){ctx.moveTo(540+230*Math.cos(Math.PI*1.15),1620+230*Math.sin(Math.PI*1.15));ctx.lineTo(540+230*Math.cos(Math.PI*1.85),1620+230*Math.sin(Math.PI*1.85));}
    else{const x0=540+230*Math.cos(Math.PI*1.15),y0=1620+230*Math.sin(Math.PI*1.15),x1=540+230*Math.cos(Math.PI*1.85),y1=1620+230*Math.sin(Math.PI*1.85);ctx.moveTo(x0,y0);ctx.quadraticCurveTo(x0+90,y0+150,x0+60,y0+260);ctx.moveTo(x1,y1);ctx.quadraticCurveTo(x1-90,y1+150,x1-60,y1+260);}
    ctx.stroke();});
  ctx.fillStyle='rgba(120,30,10,.14)';ctx.fillRect(0,0,W,H);}
function spin32(t,u){const rot=-.08+.16*u;ctx.save();ctx.translate(540,1100);ctx.rotate(rot);ctx.translate(-540,-1100);
  zoom(1.14,1300,()=>{ctx.fillStyle='#1a1018';ctx.fillRect(-300,-300,W+600,H+600);springBG(t);
    altay(540,1480,2.1,.2,t);
    horse(lerp(840,1180,easeOut(u)),1700,1.2,1,{body:'#2a1e16',phase:t*8,amp:.5,rider:{robe:'#202028',hat:'#101018'}});
    horse(lerp(260,-120,easeOut(u)),1720,1.1,-1,{body:'#34261c',phase:t*8+2,amp:.5,rider:{robe:'#202028',hat:'#101018'}});});
  ctx.restore();ctx.fillStyle='rgba(30,10,60,.16)';ctx.fillRect(0,0,W,H);}
function leave32(t,u){zoom(1.04+.06*u,1250,()=>{springBG(t);
    const x=lerp(380,820,u);horse(x,1180,lerp(.9,.4,u),1,{body:'#2a1e16',rim:'rgba(255,200,120,.8)',phase:t*9,amp:.5,rider:{robe:'#202028',hat:'#101018'}});
    dustRise(t,x-100,1240,7,1.2);
    ctx.fillStyle='rgba(30,16,8,.35)';ctx.fillRect(0,1500,W,420);tug29(300,1720,.7,t,'#c4281d');});
  ctx.fillStyle='rgba(30,10,60,.14)';ctx.fillRect(0,0,W,H);}
function send32(t,u){const v=easeOut(u);zoom(1.04+.08*u,1250,()=>{springBG(t);
    horse(lerp(300,860,v),1500,1.3,1,{body:'#2a1e16',rim:'rgba(255,200,120,.8)',phase:t*10,amp:.6,rider:{robe:'#4a5a2e',hat:'#2a1a10'}});
    horse(lerp(80,640,v),1640,1.1,1,{body:'#3a2a20',rim:'rgba(255,200,120,.8)',phase:t*10+1,amp:.6,rider:{robe:'#4a5a2e',hat:'#2a1a10'}});
    dustRise(t,lerp(80,500,v),1700,8,1.6);});
  ctx.fillStyle='rgba(255,170,80,.08)';ctx.fillRect(0,0,W,H);}
function thin32(t,u){zoom(1.04+.08*u,1250,()=>{springBG(t);
    row32(t,Math.max(2,5-Math.floor(u*4)),150,200,1450,.8,-1);dustRise(t,540,1700,8,1.6);});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function fog32(t,u){zoom(1.04+.08*u,1250,()=>{springBG(t);
    tent31(300,1330,1,'#d9c8a0');tent31(720,1350,1,'#c8b890');
    for(let i=0;i<10;i++)softPuff(100+i*100,1100+(i%3)*90,(220+60*(i%3))*(.6+.8*u),.5);
    altay(540,1560,1.7,.6,t);});
  ctx.fillStyle='rgba(30,10,60,.16)';ctx.fillRect(0,0,W,H);}
function end32(t,u){zoom(1.04+.06*u,1250,()=>{firesBG31(t,.9);});
  ctx.fillStyle='rgba(8,6,20,.62)';ctx.fillRect(0,0,W,H);
  const a=seg(u,.55,.95);if(a>0){ctx.globalAlpha=a;hook32(t,0);ctx.globalAlpha=1;}}
