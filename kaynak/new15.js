/* ===== B15: yakalanan delikanli, meclis, Borte'nin yayi ===== */
const YOUTH={robe:'#6b5a4a',hat:'#241a14',fur:'#6a5236',mood:-1,skin:'#cd9168'};
const ELD={robe:'#5a5a66',hat:'#cfc8bc',fur:'#e6e0d4',beard:'#e9e6de',mood:0,skin:'#b9845e'};
function ropes(x,y,w,s){ctx.strokeStyle='#c9a36a';ctx.lineCap='round';for(let k=0;k<3;k++){ctx.lineWidth=22*s;ctx.beginPath();ctx.moveTo(x-w,y+k*52*s);ctx.quadraticCurveTo(x,y+k*52*s+34*s,x+w,y+k*52*s-8*s);ctx.stroke();
  ctx.lineWidth=4*s;ctx.strokeStyle='#8a6a3a';ctx.stroke();ctx.strokeStyle='#c9a36a';}}
function youth(x,y,s,look,t,shiv){const dx=shiv?Math.sin(t*47)*5:0;portrait(x+dx,y,s,Object.assign({},YOUTH,{look:look}));ropes(x+dx,y+250*s,185*s,s*.8);
  if(shiv){ell(x+dx+120*s,y-60*s+((t*90)%60),9*s,16*s,'rgba(190,220,255,.9)');}}
function hook15(t,u){
  zoom(1.02+.2*easeOut(u),1100,()=>{campBG(t,true);fire(110,1560,1.5,t,1);
    borte(850,1000,.95,t,false,0);
    youth(430,1180,1.9,Math.sin(t*2.6),t,true);});
  ctx.fillStyle='rgba(20,30,80,.18)';ctx.fillRect(0,0,W,H);snow(t,170,-200,.85);
}
function judgeA15(t,u){
  zoom(1.2+.16*easeOut(u),950,()=>{campBG(t,true);fire(860,1560,1.8,t,1);
    altay(560,1120,1.4,1,t);});
  ctx.fillStyle='rgba(20,40,110,.2)';ctx.fillRect(0,0,W,H);snow(t,120,-120,.7);
}
function leave15(t,u){
  zoom(1.05+.08*u,1200,()=>{campBG(t,true);ger(200,1150,.8,0);
    for(let i=0;i<5;i++)foot(300+i*110,1560-i*26,1.9-i*.12,.9);
    borte(560+360*easeOut(u),1180,1.15-.3*u,t,false,0);
    altay(150,1250,.85,1,t);});
  ctx.fillStyle='rgba(10,20,70,.32)';ctx.fillRect(0,0,W,H);snow(t,200,-240,.9);
}
function elder(x,y,s,look,o){portrait(x,y,s,Object.assign({},ELD,{look:look},o||{}));}
function elders15(t,u){
  zoom(1.0+.14*easeOut(u),1150,()=>{campBG(t,true);ger(540,1000,1.0,0);
    elder(200,1120,1.05,1,{robe:'#4a3a2a'});elder(880,1120,1.05,-1,{robe:'#2e4a4a'});elder(540,1060,1.3,0,{robe:'#5a2a2a'});
    fire(540,1620,1.9,t,1);});
  ctx.fillStyle='rgba(255,130,40,'+(.12+.05*Math.sin(t*9))+')';ctx.fillRect(0,0,W,H);snow(t,70,-40,.5);
}
function weak15(t,u){
  zoom(1.05+.12*u,1200,()=>{campBG(t,true);fire(540,1450,1.2,t,1);
    altay(540,1190,.55,1,t);
    elder(100,1300,1.55,1,{robe:'#4a3a2a',mood:0});elder(990,1300,1.55,-1,{robe:'#2e4a4a'});});
  ctx.fillStyle='rgba(60,20,60,.26)';ctx.fillRect(0,0,W,H);snow(t,120,-80,.6);
}
function split15(t,u){const panel=(x,fn)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,540,H);ctx.clip();ctx.translate(x+270-540,0);fn();ctx.restore();};
  panel(0,()=>judgeA15(t,.3+.4*u));panel(540,()=>elders15(t,.4+.4*u));ctx.fillStyle='#e8c14a';ctx.fillRect(536,0,8,H);
  const lab=(s,x,col)=>{circ(x,1090,56,col);ctx.lineWidth=6;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 70px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(s,x,1094);};
  lab('A',270,'#1f5fc4');lab('B',810,'#a63c2e');}
function ask15(t,u){
  zoom(1.0+.2*easeOut(u),1050,()=>{campBG(t,true);fire(920,1500,1.8,t,1);
    elder(520,1130,2.2,.8,{robe:'#5a2a2a',mood:0});});
  ctx.fillStyle='rgba(255,130,40,.14)';ctx.fillRect(0,0,W,H);snow(t,60,-40,.5);
}
function herd15(t,u){
  zoom(1.05+.12*u,1250,()=>{campBG(t,true);
    for(let i=0;i<3;i++)ger(760+i*120,1090-i*16,.42,0);flagPole(700,940,190,1.3);ctx.fillStyle='#b4281c';poly([[705,930],[860,955],[705,1000]],'#b4281c');
    for(let i=0;i<14;i++){const k=((i/14+u*.35)%1),y=lerp(1850,1150,k),x=lerp(170,800,k)+(i%2?1:-1)*lerp(90,18,k);sheep(x,y,lerp(5.2,1.2,k),1,t*12+i);}});
  ctx.fillStyle='rgba(20,30,90,.2)';ctx.fillRect(0,0,W,H);blizzard(t,150,.8);
}
function tremble15(t,u){
  zoom(1.0+.22*easeOut(u),1000,()=>{campBG(t,true);youth(540,1090,2.45,-1,t,true);});
  ctx.fillStyle='rgba(30,50,130,.3)';ctx.fillRect(0,0,W,H);snow(t,150,-160,.8);
}
function aim15(t,u){
  const k=easeOut(seg(u,0,.7));
  zoom(1.06+.14*easeOut(u),1100,()=>{campBG(t,true);fire(80,1560,1.4,t,1);
    youth(285,1230,1.2,1,t,true);
    borte(860,1160,1.2,t,true,0);bowShot(630,1060,1.12,t,.35+.65*k,0);});
  ctx.fillStyle='rgba(150,20,10,.18)';ctx.fillRect(0,0,W,H);snow(t,170,-220,.85);
}
function aimclose15(t,u){zoom(1.04+.07*u,1100,()=>aim15(t,.75+.25*u));}
function face15(t,u){face9(t,u);}
function draw15(t,u){
  const k=easeOut(seg(u,0,.7));
  zoom(1.08+.14*easeOut(u),1100,()=>{campBG(t,true);fire(920,1500,1.5,t,1);
    borte(640,1170,1.35,t,true,0);bowShot(350,1070,1.15,t,k,0);});
  ctx.fillStyle='rgba(150,20,10,.2)';ctx.fillRect(0,0,W,H);snow(t,170,-220,.85);
}
function bowclose15(t,u){
  zoom(1.0+.14*easeOut(u),1060,()=>{campBG(t,true);
    altay(150,1180,.75,1,t);
    borte(850,1190,1.35,t,true,0);bowShot(560,1060,1.4,t,1,0);});
  ctx.fillStyle='rgba(150,20,10,.28)';ctx.fillRect(0,0,W,H);snow(t,120,-120,.8);
}
