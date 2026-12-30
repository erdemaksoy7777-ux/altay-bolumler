/* ===== Ara icerik 30.12: Komsu bey karakter karti (B12 muhur, B26 atlar, B28 gelin teklifi) ===== */
function row(t,t0,y,lab,val,vc){const k=easeBack(seg(t,t0,t0+.3));if(t<t0)return;
  ctx.save();ctx.translate(540,y);ctx.scale(k,k);rr(-450,-72,900,144,44);ctx.fillStyle='rgba(12,16,42,.94)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#e8c14a';ctx.stroke();
  ctx.textBaseline='middle';ctx.font='900 46px '+FONT;ctx.textAlign='left';ctx.fillStyle='#ffd23f';ctx.fillText(lab,-406,4);
  const lw=ctx.measureText(lab).width;ctx.font='900 52px '+FONT;const vw=ctx.measureText(val).width,room=812-lw-40;
  ctx.textAlign='right';ctx.fillStyle=vc||'#fff';ctx.save();ctx.translate(406,4);if(vw>room)ctx.scale(room/vw,1);ctx.fillText(val,0,0);ctx.restore();ctx.restore();}
function tHook(t,u){zoom(1.06+.16*easeOut(u),1150,()=>{dark18('#4a2a18');
    portrait(540,1120,1.95,{...KOMSU,mood:1,look:Math.sin(t*5)*.8});
    const k=easeBack(seg(t,.15,.6));sealOn(230,1560-30*Math.sin(t*3),1.15*k);
    glint23(250,1420,80,Math.max(0,Math.sin(t*9)));});
  ctx.fillStyle='rgba(120,20,10,.12)';ctx.fillRect(0,0,W,H);}
function tCard(t,u){zoom(1.02+.06*u,1150,()=>{dark18('#4a2a18');
    const k=easeOut(seg(u,0,.3));sealOn(540,lerp(1000,800,k),1.5);
    portrait(540,1770,.72,{...KOMSU,mood:1,look:Math.sin(t*4)*.6});});
  ctx.fillStyle='rgba(8,8,30,.30)';ctx.fillRect(0,0,W,H);}
function tLine(t,u){flags28(t,u);ctx.fillStyle='rgba(8,8,30,.40)';ctx.fillRect(0,0,W,H);}
function tEnd(t,u){zoom(1.03+.06*u,1250,()=>{springBG(t);ger(190,1250,.9,0);ger(890,1250,.9,0);
    flagPole(860,980,1200,1.4);altay(330,1720,1.7,.4,t);});ctx.fillStyle='rgba(8,6,20,.34)';ctx.fillRect(0,0,W,H);}
function draw(T){
  ctx.clearRect(0,0,W,H);ctx.globalAlpha=1;
  let i=CUT.length-1;while(T<CUT[i])i--;
  const a0=CUT[i],a1=i+1<CUT.length?CUT[i+1]:DUR_ALL,u=seg(T,a0,a1);
  const punch=1.025+.07*(1-easeOut(seg(T,a0,a0+.3))),sk=i===0?8*(1-.6*seg(T,0,1)):0;
  ctx.save();ctx.translate(540+Math.sin(T*83)*sk,960+Math.cos(T*97)*sk);ctx.scale(punch,punch);ctx.translate(-540,-960);
  [tHook,tCard,tLine,tEnd][i](T,u);ctx.restore();
  ctx.fillStyle=rg(540,960,380,1200,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.5)']]);ctx.fillRect(0,0,W,H);
  hud(T+1);
  const pl=1+.03*Math.sin(T*8);
  if(i===0){ctx.save();ctx.translate(540,470);ctx.scale(pl,pl);ctx.translate(-540,-470);bigText('DOST MU,',400,130,'#ffffff',1);bigText('DÜŞMAN MI?',550,130,'#ffd23f',1);ctx.restore();
    cap8(T,1790);}
  if(i===1){bigText('KOMŞU BEY KİM?',420,120,'#ffd23f',1);
    row(T,4.5,1180,'MÜHRÜ','KURT BAŞI');row(T,5.2,1345,'SATTIĞI','ATLAR');row(T,5.9,1510,'İSTEDİĞİ','AVCIMIZ','#ffd23f');}
  if(i===2){bigText('ÜÇ HAMLESİ',420,124,'#ffffff',1);
    row(T,7.5,760,'GÜN 12','MÜHRÜNÜ GÖSTERDİ');row(T,8.3,925,'GÜN 26','ATLARINI SATTI');row(T,9.1,1090,'GÜN 28','AVCIMIZI İSTEDİ','#ffd23f');}
  if(i===3){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('DEVAMI BUGÜN',410,112,'#ffffff',1);bigText('18:00 · GÜN '+HUDV.day,550,124,'#ffd23f',1);ctx.restore();
    const k=easeBack(seg(T,a0+.4,a0+.7));if(k>0){ctx.save();ctx.translate(540,700);ctx.scale(k,k);rr(-170,-48,340,96,48);ctx.fillStyle='#d9261c';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 50px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('Takip et',0,3);ctx.restore();}}
  ctx.fillStyle='#ffd23f';ctx.fillRect(0,0,W*T/DUR_ALL,10);
  let a=0;CUT.slice(1).forEach(c=>{if(T>=c)a=Math.max(a,.45*(1-seg(T,c,c+.14)));});
  if(a>0){ctx.fillStyle='rgba(255,235,200,'+a+')';ctx.fillRect(0,0,W*1,H);}
}
