/* ===== Ara icerik 21.12: 'Sen olsan?' mini ikilem (Börte yaya) ===== */
function endA(t,u){zoom(1.03+.06*u,1100,()=>{campBG(t,true);for(const g of [[190,1250,.9],[890,1250,.9]])ger(g[0],g[1],g[2],0);fire(540,1500,1.9,t,1);
    borte(540,1430,1.25,t,false,.4);});ctx.fillStyle='rgba(8,8,30,.14)';ctx.fillRect(0,0,W,H);}
function cardA(t){ // A/B secenek karti (kaynak card8 duzeni, alt satir yok)
  if(t<TIM.card)return;const p=easeBack(seg(t,TIM.card,TIM.card+.35));const O=window.B16.opts;
  ctx.save();ctx.translate(540,1560);ctx.scale(.85+.15*p,.85+.15*p);ctx.translate(-540,-1560);ctx.globalAlpha=clamp(p);
  const y=1330;rr(60,y,960,440,40);ctx.fillStyle='rgba(12,16,42,.94)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#e8c14a';ctx.stroke();ctx.textBaseline='middle';
  [['A',O[0],O[1],'#1f5fc4',y+30,TIM.a,t>=TIM.a&&t<TIM.b],['B',O[2],O[3],'#a63c2e',y+185,TIM.b,t>=TIM.b&&t<TIM.call]].forEach(o=>{
    const k=easeBack(seg(t,o[5],o[5]+.3));if(k<=0)return;ctx.save();ctx.translate(540,o[4]+69);ctx.scale(k,k);ctx.translate(-540,-(o[4]+69));
    rr(105,o[4],870,138,50);ctx.fillStyle=o[3];ctx.fill();if(o[6]){ctx.lineWidth=8;ctx.strokeStyle='#ffd23f';ctx.stroke();}
    circ(172,o[4]+69,42,'#fff');ctx.font='900 56px '+FONT;ctx.fillStyle=o[3];ctx.textAlign='center';ctx.fillText(o[0],172,o[4]+72);
    ctx.textAlign='left';ctx.font='900 54px '+FONT;ctx.fillStyle='#fff';ctx.fillText(o[1],236,o[4]+46);ctx.font='700 36px '+FONT;ctx.fillStyle='#ffe9a8';ctx.fillText(o[2],236,o[4]+101);ctx.restore();});
  if(t>=TIM.call){const pl=1+.06*Math.sin(t*8);ctx.save();ctx.translate(540,y+380);ctx.scale(pl,pl);ctx.textAlign='center';ctx.font='900 50px '+FONT;ctx.fillStyle='#ffd23f';ctx.fillText('A mı, B mi? Yorumlara yaz',0,0);ctx.restore();}
  ctx.restore();
}
function draw(T){
  ctx.clearRect(0,0,W,H);ctx.globalAlpha=1;
  let i=CUT.length-1;while(T<CUT[i])i--;
  const a0=CUT[i],a1=i+1<CUT.length?CUT[i+1]:DUR_ALL,u=seg(T,a0,a1);
  const punch=1.025+.07*(1-easeOut(seg(T,a0,a0+.3))),sk=i===0?9*(1-.6*seg(T,0,1)):i===1?7:0;
  ctx.save();ctx.translate(540+Math.sin(T*83)*sk,960+Math.cos(T*97)*sk);ctx.scale(punch,punch);ctx.translate(-540,-960);
  const low=i===2;if(low){ctx.fillStyle='#17161f';ctx.fillRect(-80,1500,W+160,500);ctx.translate(0,-270);}
  if(i===0)hook25(T,u);else if(i===1)ridge25(T,u);else if(i===2)hook25(T,.6+.4*u);else endA(T,u);
  ctx.restore();
  ctx.fillStyle=rg(540,960,380,1200,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.55)']]);ctx.fillRect(0,0,W,H);
  hud(T+1);
  const pl=1+.03*Math.sin(T*8);
  if(i===0){ctx.save();ctx.translate(540,470);ctx.scale(pl,pl);ctx.translate(-540,-470);bigText('BÖRTE',420,130,'#ffffff',1);bigText('YAYA KALDI!',560,120,'#ff6a4a',1);ctx.restore();}
  if(i===1){bigText('ATLILAR',430,120,'#ffffff',1);bigText('YAKLAŞIYOR!',565,116,'#ff6a4a',1);}
  if(i===2){bigText('SEN OLSAN?',430,128,'#ffd23f',1);bigText('Tek atın var',560,80,'#ffffff',1);}
  if(i===3){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('DEVAMI BUGÜN',410,112,'#ffffff',1);bigText('18:00 · GÜN '+HUDV.day,550,124,'#ffd23f',1);ctx.restore();
    const k=easeBack(seg(T,a0+.4,a0+.7));if(k>0){ctx.save();ctx.translate(540,700);ctx.scale(k,k);rr(-170,-48,340,96,48);ctx.fillStyle='#d9261c';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 50px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('Takip et',0,3);ctx.restore();}}
  if(i===2)cardA(T);if(i===0)cap8(T,1640);
  ctx.fillStyle='#ffd23f';ctx.fillRect(0,0,W*T/DUR_ALL,10);
  let a=0;CUT.slice(1).forEach(c=>{if(T>=c)a=Math.max(a,.45*(1-seg(T,c,c+.14)));});
  if(a>0){ctx.fillStyle='rgba(255,235,200,'+a+')';ctx.fillRect(0,0,W,H);}
}
