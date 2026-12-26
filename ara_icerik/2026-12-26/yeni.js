/* ===== Ara icerik 26.12: Altay karakter karti (GÜN 30 = 60 günün yarısı) ===== */
function row(t,t0,y,lab,val,vc){const k=easeBack(seg(t,t0,t0+.3));if(t<t0)return;
  ctx.save();ctx.translate(540,y);ctx.scale(k,k);rr(-450,-72,900,144,44);ctx.fillStyle='rgba(12,16,42,.94)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#e8c14a';ctx.stroke();
  ctx.textBaseline='middle';ctx.font='900 46px '+FONT;ctx.textAlign='left';ctx.fillStyle='#ffd23f';ctx.fillText(lab,-406,4);
  const lw=ctx.measureText(lab).width;ctx.font='900 52px '+FONT;const vw=ctx.measureText(val).width,room=812-lw-40;
  ctx.textAlign='right';ctx.fillStyle=vc||'#fff';ctx.save();ctx.translate(406,4);if(vw>room)ctx.scale(room/vw,1);ctx.fillText(val,0,0);ctx.restore();ctx.restore();}
function tHook(t,u){zoom(1.0+.16*easeOut(u),1250,()=>{dusk28('#3a2a4a');
    flagPole(190,700,1500,1.6);flag(198,700,360,240,t,24);
    altay(560,1580,2.0,.5+.5*Math.sin(t*2.4),t);});
  ctx.fillStyle='rgba(30,10,60,.16)';ctx.fillRect(0,0,W,H);}
function tCard(t,u){const k=easeOut(seg(u,0,.25));
  zoom(1.02+.06*u,1200,()=>{springBG(t);ger(170,1260,.8,0);ger(910,1250,.85,0);
    ring(t,9,540,1740,380,90,2.0,'#2a2438','#14101c',true);
    const py=lerp(1400,760,k);flagPole(540,py,1500,1.6);flag(548,py-30,300,210,t,22);});
  ctx.fillStyle='rgba(8,8,30,.32)';ctx.fillRect(0,0,W,H);}
function tLine(t,u){sMarch(t,u);ctx.fillStyle='rgba(8,8,30,.28)';ctx.fillRect(0,0,W,H);}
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
  if(i===0){ctx.save();ctx.translate(540,470);ctx.scale(pl,pl);ctx.translate(-540,-470);bigText('BİR KAFİLEDEN',410,118,'#ffffff',1);bigText('BEYLİĞE!',550,128,'#ffd23f',1);ctx.restore();
    cap8(T,1660);}
  if(i===1){bigText('ALTAY KİM?',420,128,'#ffd23f',1);
    row(T,4.1,1180,'YIL','1206');row(T,4.8,1345,'BEYLİĞİ','MAVİ TUĞ');row(T,5.6,1510,'KARARLARI','SİZİN OYUNUZ','#ffd23f');}
  if(i===2){bigText('60 GÜNLÜK YOL',420,118,'#ffffff',1);
    row(T,7.0,760,'GÜN 1','KAFİLE YOLA ÇIKTI');row(T,7.9,925,'GÜN 10','MAVİ TUĞ DİKİLDİ');row(T,8.9,1090,'GÜN 60','İMPARATORLUK?','#ffd23f');}
  if(i===3){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('DEVAMI BUGÜN',410,112,'#ffffff',1);bigText('18:00 · GÜN '+HUDV.day,550,124,'#ffd23f',1);ctx.restore();
    const k=easeBack(seg(T,a0+.4,a0+.7));if(k>0){ctx.save();ctx.translate(540,700);ctx.scale(k,k);rr(-170,-48,340,96,48);ctx.fillStyle='#d9261c';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 50px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('Takip et',0,3);ctx.restore();}}
  ctx.fillStyle='#ffd23f';ctx.fillRect(0,0,W*T/DUR_ALL,10);
  let a=0;CUT.slice(1).forEach(c=>{if(T>=c)a=Math.max(a,.45*(1-seg(T,c,c+.14)));});
  if(a>0){ctx.fillStyle='rgba(255,235,200,'+a+')';ctx.fillRect(0,0,W*1,H);}
}
