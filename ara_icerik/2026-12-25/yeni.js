/* ===== Ara icerik 25.12: gercek tarih bilgisi (1206: 95 binligin komutanlari, onlu ordu duzeni) ===== */
function arHook(t,u){
  zoom(1.06+.14*easeOut(u),1250,()=>{springBG(t);dustRise(t,540,1260,9,1.6);
    riderLine(t,6,1120,1260,60,1020,.45,.7,5,-1);
    riderLine(t,6,1300,1520,40,1040,.8,1.3,11,-1);
    riderLine(t,4,1600,1840,120,960,1.6,2.3,17,-1);});
  ctx.fillStyle='rgba(255,190,110,.07)';ctx.fillRect(0,0,W,H);
}
function arDecimal(t,u){
  zoom(1.04+.08*u,1300,()=>{dark18('#7a4a2c');
    for(let r=0;r<3;r++)for(let i=0;i<4;i++)horse(130+i*240+(r%2)*50,1300+r*210,.85+r*.18,1,{body:['#7a5236','#8e6242','#6a4630'][(i+r)%3],mane:'#0e0a08',rim:'rgba(255,215,150,.95)',phase:t*8+i+r,amp:.6,rider:{robe:r%2?'#27303a':'#4a2f2a',hat:'#120f12'}});
    torch29(t,90,1150,1);torch29(t,990,1150,1);});
  ctx.fillStyle='rgba(60,20,10,.12)';ctx.fillRect(0,0,W,H);
}
function arAppoint(t,u){
  zoom(1.12+.1*u,1350,()=>{bg29('#5a2a20',t);
    tug29(540,1330,1.6,t,'#c4281d');tug29(230,1250,.9,t+.4,'#2a2a30');tug29(850,1250,.9,t+.8,'#e8c14a');
    ring(t,14,540,1500,460,150,2.3,null,null,true);});
  ctx.fillStyle='rgba(120,30,10,.1)';ctx.fillRect(0,0,W,H);
}
function arEnd(t,u){zoom(1.04+.06*u,1250,()=>{bg29('#4a2418',t);
    tug29(300,1400,1.1,t,'#c4281d');tug29(780,1400,1.1,t+.5,'#2a2a30');riderLine(t,4,1560,1800,140,940,1.0,1.6,23,-1);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);}
function tierPill(lbl,num,y,k){if(k<=0)return;ctx.save();ctx.translate(540,y);ctx.scale(k,k);
  rr(-360,-62,720,124,62);ctx.fillStyle='rgba(12,16,42,.9)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#e8c14a';ctx.stroke();
  ctx.textBaseline='middle';ctx.font='900 78px '+FONT;ctx.textAlign='right';ctx.fillStyle='#ffd23f';ctx.fillText(num,-40,4);
  ctx.textAlign='left';ctx.fillStyle='#ffffff';ctx.fillText(lbl,0,4);ctx.restore();}
function draw(T){
  ctx.clearRect(0,0,W,H);ctx.globalAlpha=1;
  let i=CUT.length-1;while(T<CUT[i])i--;
  const a0=CUT[i],a1=i+1<CUT.length?CUT[i+1]:DUR_ALL,u=seg(T,a0,a1);
  const punch=1.025+.07*(1-easeOut(seg(T,a0,a0+.3))),sk=i===0?6*(1-.7*seg(T,0,1)):0;
  ctx.save();ctx.translate(540+Math.sin(T*83)*sk,960+Math.cos(T*97)*sk);ctx.scale(punch,punch);ctx.translate(-540,-960);
  if(i===0)arHook(T,u);else if(i===1)arDecimal(T,u);else if(i===2)arAppoint(T,u);else arEnd(T,u);
  ctx.restore();
  ctx.fillStyle=rg(540,960,380,1200,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.5)']]);ctx.fillRect(0,0,W,H);
  hud(T+1);
  const pl=1+.03*Math.sin(T*8);
  if(i===0){ctx.save();ctx.translate(540,470);ctx.scale(pl,pl);ctx.translate(-540,-470);bigText('95 BİNLİK!',430,168,'#ffd23f',1);bigText('1206 KURULTAYI',600,96,'#ffffff',1);ctx.restore();}
  if(i===1){bigText('ORDU ONLU DÜZENDE',420,92,'#ffffff',1);
    tierPill('ONLUK','10',600,easeBack(seg(T,a0+.15,a0+.45)));tierPill('YÜZLÜK','100',760,easeBack(seg(T,a0+.75,a0+1.05)));tierPill('BİNLİK','1000',920,easeBack(seg(T,a0+1.35,a0+1.65)));}
  if(i===2){ctx.save();ctx.translate(540,470);ctx.scale(pl,pl);ctx.translate(-540,-470);bigText('95 BİNLİĞE',430,150,'#ffd23f',1);bigText('KOMUTAN ATANDI',590,96,'#ffffff',1);ctx.restore();
    ctx.globalAlpha=.9;rr(50,1690,980,80,40);ctx.fillStyle='rgba(10,8,24,.72)';ctx.fill();ctx.globalAlpha=1;bigText('Kaynak: Moğolların Gizli Tarihi §202 (çev. U. Onon)',1730,38,'#e8e0c8',1);}
  if(i===3){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('DEVAMI BUGÜN',410,112,'#ffffff',1);bigText('18:00 · GÜN '+HUDV.day,550,124,'#ffd23f',1);ctx.restore();
    const k=easeBack(seg(T,a0+.4,a0+.7));if(k>0){ctx.save();ctx.translate(540,700);ctx.scale(k,k);rr(-170,-48,340,96,48);ctx.fillStyle='#d9261c';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 50px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('Takip et',0,3);ctx.restore();}}
  if(i===0)cap8(T,1640);
  ctx.fillStyle='#ffd23f';ctx.fillRect(0,0,W*T/DUR_ALL,10);
  let a=0;CUT.slice(1).forEach(c=>{if(T>=c)a=Math.max(a,.45*(1-seg(T,c,c+.14)));});
  if(a>0){ctx.fillStyle='rgba(255,235,200,'+a+')';ctx.fillRect(0,0,W,H);}
}
