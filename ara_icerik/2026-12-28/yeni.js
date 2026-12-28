/* ===== Ara icerik 28.12: 'Sen olsan?' mini ikilem (dusman atesleri her yerde: bu gece ne yapardin?) ===== */
function cardA(t){ // A/B secenek karti (24.12 duzeni)
  if(t<TIM.card)return;const p=easeBack(seg(t,TIM.card,TIM.card+.35));const O=window.B16.opts;
  ctx.save();ctx.translate(540,1560);ctx.scale(.85+.15*p,.85+.15*p);ctx.translate(-540,-1560);ctx.globalAlpha=clamp(p);
  const y=1330;rr(60,y,960,440,40);ctx.fillStyle='rgba(12,16,42,.94)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#e8c14a';ctx.stroke();ctx.textBaseline='middle';
  [['A',O[0],O[1],'#1f5fc4',y+30,TIM.a,t>=TIM.a&&t<TIM.b],['B',O[2],O[3],'#a63c2e',y+185,TIM.b,t>=TIM.b&&t<TIM.call]].forEach(o=>{
    const k=Math.min(1,easeBack(seg(t,o[5],o[5]+.3)));if(k<=0)return;ctx.save();ctx.translate(540,o[4]+69);ctx.scale(k,k);ctx.translate(-540,-(o[4]+69));
    rr(105,o[4],870,138,50);ctx.fillStyle=o[3];ctx.fill();if(o[6]){ctx.lineWidth=8;ctx.strokeStyle='#ffd23f';ctx.stroke();}
    circ(172,o[4]+69,42,'#fff');ctx.font='900 56px '+FONT;ctx.fillStyle=o[3];ctx.textAlign='center';ctx.fillText(o[0],172,o[4]+72);
    ctx.textAlign='left';ctx.font='900 54px '+FONT;ctx.fillStyle='#fff';ctx.fillText(o[1],236,o[4]+46);ctx.font='700 36px '+FONT;ctx.fillStyle='#ffe9a8';ctx.fillText(o[2],236,o[4]+101);ctx.restore();});
  if(t>=TIM.call){const pl=1+.06*Math.sin(t*8);ctx.save();ctx.translate(540,y+380);ctx.scale(pl,pl);ctx.textAlign='center';ctx.font='900 50px '+FONT;ctx.fillStyle='#ffd23f';ctx.fillText('A mı, B mi? Yorumlara yaz',0,0);ctx.restore();}
  ctx.restore();
}
function hookF(t,u){zoom(1.18-.1*easeOut(u),1350,()=>{firesBG31(t,1);altay(540,1800,2.3,.15+.5*easeOut(seg(u,0,.6))+.06*Math.sin(t*4),t);});
  ctx.fillStyle='rgba(120,30,10,.12)';ctx.fillRect(0,0,W,H);}
function nightF(t,u){zoom(1.03+.1*u,1250,()=>{firesBG31(t,1);
    for(let i=0;i<5;i++)horse(120+i*210+60*u,1600+(i%2)*90,1.15,-1,{body:'#0c0a10',phase:t*6+i,amp:.25,rider:{robe:'#0c0a10',hat:'#0c0a10'}});});
  ctx.fillStyle='rgba(120,30,10,.12)';ctx.fillRect(0,0,W,H);}
function askF(t,u){zoom(1.04+.08*u,1250,()=>{firesBG31(t,.8);altay(540,1760,1.8,.6+.3*Math.sin(t*3),t);});
  ctx.fillStyle='rgba(30,10,60,.18)';ctx.fillRect(0,0,W,H);}
function endF(t,u){zoom(1.04+.06*u,1250,()=>{firesBG31(t,.9);altay(540,1680,2.0,.5,t);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);}
function draw(T){
  ctx.clearRect(0,0,W,H);ctx.globalAlpha=1;
  let i=CUT.length-1;while(T<CUT[i])i--;
  const a0=CUT[i],a1=i+1<CUT.length?CUT[i+1]:DUR_ALL,u=seg(T,a0,a1);
  const punch=1.025+.07*(1-easeOut(seg(T,a0,a0+.3))),sk=i===0?9*(1-.6*seg(T,0,1)):i===1?5:0;
  ctx.save();ctx.translate(540+Math.sin(T*83)*sk,960+Math.cos(T*97)*sk);ctx.scale(punch,punch);ctx.translate(-540,-960);
  const low=i===2;if(low){ctx.fillStyle='#17161f';ctx.fillRect(-80,1500,W+160,500);ctx.translate(0,-270);}
  if(i===0)hookF(T,u);else if(i===1)nightF(T,u);else if(i===2)askF(T,u);else endF(T,u);
  ctx.restore();
  ctx.fillStyle=rg(540,960,380,1200,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.55)']]);ctx.fillRect(0,0,W,H);
  hud(T+1);
  const pl=1+.03*Math.sin(T*8);
  if(i===0){ctx.save();ctx.translate(540,470);ctx.scale(pl,pl);ctx.translate(-540,-470);bigText('DÜŞMAN ATEŞLERİ',420,108,'#ffffff',1);bigText('HER YERDE!',560,130,'#ff6a4a',1);ctx.restore();}
  if(i===1){bigText('GECE ÇÖKTÜ',430,120,'#ffffff',1);bigText('SAVAŞ YAKIN!',565,116,'#ffd23f',1);}
  if(i===2){bigText('SEN OLSAN?',430,128,'#ffd23f',1);bigText('Bu gece ateşler ne olsun?',560,72,'#ffffff',1);}
  if(i===3){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('DEVAMI BUGÜN',410,112,'#ffffff',1);bigText('18:00 · GÜN '+HUDV.day,550,124,'#ffd23f',1);ctx.restore();
    const k=easeBack(seg(T,a0+.4,a0+.7));if(k>0){ctx.save();ctx.translate(540,700);ctx.scale(k,k);rr(-170,-48,340,96,48);ctx.fillStyle='#d9261c';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 50px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('Takip et',0,3);ctx.restore();}}
  if(i===2)cardA(T);if(i===0)cap8(T,1640);
  ctx.fillStyle='#ffd23f';ctx.fillRect(0,0,W*T/DUR_ALL,10);
  let a=0;CUT.slice(1).forEach(c=>{if(T>=c)a=Math.max(a,.45*(1-seg(T,c,c+.14)));});
  if(a>0){ctx.fillStyle='rgba(255,235,200,'+a+')';ctx.fillRect(0,0,W,H);}
}
