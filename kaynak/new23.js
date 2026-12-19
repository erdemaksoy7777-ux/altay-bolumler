/* ===== B23: ilk pazar, bicak ===== */
const GENC23={robe:'#3b3226',hat:'#2a1f16',fur:'#6a5236',beard:null,mood:-1,look:0,skin:'#b8805a'};
function tezgah23(x,y,s,col,ware,tilt){ctx.save();ctx.translate(x,y);ctx.rotate(tilt||0);ctx.scale(s,s);
  ctx.fillStyle='#4a2f1a';ctx.fillRect(-150,-250,14,250);ctx.fillRect(136,-250,14,250);
  poly([[-190,-240],[190,-240],[160,-300],[-160,-300]],col);
  for(let i=0;i<6;i++)poly([[-190+i*63.3,-240],[-126.7+i*63.3,-240],[-126.7+i*63.3,-205],[-158+i*63.3,-188],[-190+i*63.3,-205]],i%2?'#efe3c4':col);
  rr(-170,-90,340,30,8);ctx.fillStyle='#7a5230';ctx.fill();ctx.fillStyle='#4a2f1a';ctx.fillRect(-150,-60,14,60);ctx.fillRect(136,-60,14,60);
  if(ware===0){for(let i=0;i<4;i++)ell(-110+i*72,-112,38,20,['#6a5236','#8a6a46','#5a4630','#7a6040'][i]);}
  if(ware===1){for(let i=0;i<5;i++)poly([[-130+i*62,-90],[-100+i*62,-90],[-108+i*62,-140],[-122+i*62,-140]],'#e8e8ee');}
  if(ware===2){for(let i=0;i<4;i++){rr(-120+i*66,-122,50,32,6);ctx.fillStyle='#6a7380';ctx.fill();}}
  ctx.restore();}
function marketBG(t,empty){springBG(t);const cols=['#a23b2e','#2d6cdf','#c58a1b','#3d7a4a'];
  for(let i=0;i<4;i++)tezgah23(120+i*280,1210+(i%2)*40,.8+(i%2)*.15,cols[i],empty?-1:i%3,0);
  if(!empty)for(let i=0;i<9;i++)person(60+i*125+Math.sin(t*2+i)*14,1480+(i%3)*70,2.0+(i%2)*.4,PAL[i%PAL.length],HATS[i%4],t*5+i,i%2?1:-1,null);}
function glint23(x,y,r,a){ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#fff';ctx.translate(x,y);poly([[0,-r],[r*.18,-r*.18],[r,0],[r*.18,r*.18],[0,r],[-r*.18,r*.18],[-r,0],[-r*.18,-r*.18]],'#fff');ctx.restore();ctx.globalAlpha=1;}
function hook23(t,u){zoom(1.08+.14*u,1180,()=>{marketBG(t,false);
    ctx.fillStyle='rgba(20,8,8,.35)';ctx.fillRect(0,900,W,1100);
    borte(480,1250,2.5,t,false,0);
    ctx.strokeStyle='#27303a';ctx.lineWidth=110;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(1200,1750);ctx.lineTo(900,1340);ctx.stroke();
    const s=1.15+.5*u;dagger18(900,1340,s,-.3);
    glint23(900-Math.sin(.3)*310*s,1340-Math.cos(.3)*310*s,70,Math.max(0,Math.sin(t*14)));});
  ctx.fillStyle='rgba(30,10,10,.14)';ctx.fillRect(0,0,W,H);}
function knife23(t,u){zoom(1.0+.35*easeOut(u),1250,()=>{marketBG(t,false);ctx.fillStyle='rgba(10,6,16,.6)';ctx.fillRect(-80,-80,W+160,H+160);
    const s=2.7+.5*u;dagger18(560,1760,s,-.18+.04*Math.sin(t*9));glint23(560+Math.sin(.18)*310*s*.4,1760-Math.cos(.18)*310*s,90,.5+.5*Math.sin(t*16));});
  ctx.fillStyle='rgba(120,10,10,.16)';ctx.fillRect(0,0,W,H);}
function eyes23(t,u){zoom(1.25+.2*easeOut(u),1000,()=>{dark18('#2a1c18');
    portrait(540,1050,1.9,{robe:'#5a3a2a',hat:'#2a1c14',fur:'#6a5236',beard:'#2a1a12',mood:-1,look:1.6*easeOut(seg(u,.25,.6)),skin:'#c0875e'});
    ctx.save();ctx.translate(540,1050);ctx.scale(1.9,1.9);rr(-122,-112,244,48,14);ctx.fillStyle='#e8e0d0';ctx.fill();circ(92,-88,17,'#a0201a');ctx.restore();});
  ctx.fillStyle='rgba(60,10,10,.16)';ctx.fillRect(0,0,W,H);}
function grab23(t,u){zoom(1.05+.1*u,1250,()=>{marketBG(t,false);ctx.fillStyle='rgba(20,10,10,.3)';ctx.fillRect(0,900,W,1100);
    const k=easeOut(seg(u,0,.4)),sw=Math.sin(t*20)*(1-k)*10;borte(330,1330,1.9,t,false,0);
    ctx.strokeStyle='#27303a';ctx.lineWidth=100;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(1150,1800);ctx.lineTo(760+sw,1250);ctx.stroke();
    dagger18(745+sw,1230,1.1,.5-.3*k);circ(768+sw,1255,44,'#d09a70');
    if(u<.35)glint23(768,1255,160*(1-u/.35),.8);});}
function market23(t,u){zoom(1.0+.12*u,1250,()=>{marketBG(t,false);});}
function fall23(t,u){zoom(1.04+.12*u,1300,()=>{marketBG(t,false);
    tezgah23(540,1560,1.9,'#a23b2e',1,easeOut(u)*1.15);
    const r=rng(5);for(let i=0;i<14;i++){const a=r()*2-1,p=u,x=540+a*500*p,y=1350-Math.sin(p*3.14)*360*(.4+r())+p*p*500;ctx.globalAlpha=1-.4*p;circ(x,y,14+r()*10,i%2?'#e8e8ee':'#ffd23f');}ctx.globalAlpha=1;
    dustRise(t,540,1650,5,1.4);});
  ctx.fillStyle='rgba(120,20,10,.14)';ctx.fillRect(0,0,W,H);}
function brawl23(t,u){zoom(1.02+.14*u,1250,()=>{marketBG(t,false);ctx.fillStyle='rgba(60,10,10,.22)';ctx.fillRect(0,900,W,1100);
    for(let i=0;i<7;i++)person(90+i*150+Math.sin(t*9+i)*34,1500+(i%3)*80,2.6+(i%2)*.4,PAL[(i+2)%PAL.length],HATS[i%4],t*9+i,i%2?1:-1,null);
    dustRise(t,300,1750,6,1.5);dustRise(t,800,1780,6,1.5);});}
function youth23(t,u){zoom(1.05+.12*u,1100,()=>{dark18('#3a2a18');
    portrait(540,1000,1.75,{...GENC23,look:Math.sin(t*5)*.5});
    sack(300,1760,2.2,false);dagger18(850,1540,1.3,.35+.05*Math.sin(t*10));});
  ctx.fillStyle='rgba(100,20,10,.16)';ctx.fillRect(0,0,W,H);}
function gold23(t,u){const k=easeOut(seg(u,0,.35));zoom(1.1+.25*u,1450,()=>{marketBG(t,false);ctx.fillStyle='rgba(8,6,12,.5)';ctx.fillRect(-80,-80,W+160,H+160);
    dagger18(600,lerp(500,1650,k),2.0+.6*u,lerp(-.9,1.35,k));
    if(u>.3)for(let i=0;i<8;i++){glint23(180+Math.sin(i*2.1+t*3)*120,1650+Math.cos(i*1.7)*90,26+10*Math.sin(t*8+i),.4+.4*Math.sin(t*10+i));}});}
function kneel23(t,u){zoom(1.04+.1*u,1150,()=>{dark18('#3a2a18');
    portrait(790,960,1.35,BEY);portrait(330,1320,1.5,GENC23);});
  ctx.fillStyle='rgba(100,20,10,.12)';ctx.fillRect(0,0,W,H);}
function accept23(t,u){zoom(1.02+.14*u,1250,()=>{springBG(t);ger(170,1220,.9,0);ger(930,1210,.85,0);
    riderLine(t,5,1150,1450,-250+u*700,500+u*700,.7,1.1,12,1);
    for(let i=0;i<5;i++)person(120+i*190,1650,2.3,PAL[(i+1)%PAL.length],HATS[i%4],t*4+i,1,null);});}
function forgive23(t,u){zoom(1.06+.1*u,1150,()=>{dark18('#4a3a20');altay(330,1500,1.4,Math.sin(t*3)*.4,t);portrait(800,1260,1.2,{...GENC23,mood:1});});}
function empty23(t,u){zoom(1.0+.1*u,1250,()=>{marketBG(t,true);
    const x=(t*260)%1300-100;ctx.strokeStyle='#8a6a3a';ctx.lineWidth=5;
    for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(x,1700-Math.abs(Math.sin(t*6))*40,38,i*.9+t*6,i*.9+t*6+3.4);ctx.stroke();}
    sack(780,1740,2.0,false);dustRise(t,300,1800,6,1.4);});
  ctx.fillStyle='rgba(30,20,10,.2)';ctx.fillRect(0,0,W,H);}
function ask23(t,u){zoom(1.12+.12*easeOut(u),1150,()=>{dark18('#3a2a18');altay(540,1520,1.7,Math.sin(t*7)*.6,t);});}
