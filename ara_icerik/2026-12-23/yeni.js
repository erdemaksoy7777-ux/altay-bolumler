/* ===== Ara icerik 23.12: Tuğrul karakter karti ===== */
const TUGO={robe:'#6b5a4a',hat:'#2a2018',fur:'#5a4630',beard:'#3a2a1c',mood:-1,look:-.8};
function row(t,t0,y,lab,val){const k=easeBack(seg(t,t0,t0+.3));if(t<t0)return;
  ctx.save();ctx.translate(540,y);ctx.scale(k,k);rr(-440,-72,880,144,44);ctx.fillStyle='rgba(12,16,42,.94)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#e8c14a';ctx.stroke();
  ctx.textBaseline='middle';ctx.font='900 50px '+FONT;ctx.textAlign='left';ctx.fillStyle='#ffd23f';ctx.fillText(lab,-396,4);
  ctx.textAlign='right';ctx.fillStyle='#fff';ctx.font='900 54px '+FONT;ctx.fillText(val,396,4);ctx.restore();}
function tHook(t,u){zoom(1.0+.18*easeOut(u),1050,()=>{obaBG(t,true);fire(180,1450,1.8,t,1);
    portrait(580,1120,1.75,Object.assign({},TUGO,{look:-.8+1.4*Math.sin(t*2.2)*.5}));
    sack(860,1700,1.3);});
  ctx.fillStyle='rgba(255,120,40,'+(.1+.06*Math.sin(t*9))+')';ctx.fillRect(0,0,W,H);snow(t,90,-60,.6);}
function tCard(t,u){zoom(1.02+.08*u,1300,()=>{campBG(t,true);ger(540,1200,1.4,0);fire(540,1560,1.9,t,1);
    person(780,1640,2.0,'#7a5a3a','#3a2a1a',0,-1,null);tiedMan(300,1640,3.0,t,false);});
  ctx.fillStyle='rgba(8,8,30,.25)';ctx.fillRect(0,0,W,H);snow(t,70,-40,.5);}
function tEyes(t,u){zoom(1.2+.2*easeOut(u),1000,()=>{dark18('#2a1c18');
    portrait(540,1260,1.9,{robe:'#5a3a2a',hat:'#2a1c14',fur:'#6a5236',beard:'#2a1a12',mood:-1,look:1.6*easeOut(seg(u,.25,.6)),skin:'#c0875e'});
    ctx.save();ctx.translate(540,1260);ctx.scale(1.9,1.9);rr(-122,-112,244,48,14);ctx.fillStyle='#e8e0d0';ctx.fill();circ(92,-88,17,'#a0201a');ctx.restore();});
  ctx.fillStyle='rgba(60,10,10,.16)';ctx.fillRect(0,0,W,H);}
function tEnd(t,u){zoom(1.03+.06*u,1100,()=>{springBG(t);ger(190,1250,.9,0);ger(890,1250,.9,0);fire(250,1560,1.6,t,1);
    person(400,1600,2.4,'#5a3a2a','#2a1c14',0,1,null);});ctx.fillStyle='rgba(8,8,30,.3)';ctx.fillRect(0,0,W,H);}
function draw(T){
  ctx.clearRect(0,0,W,H);ctx.globalAlpha=1;
  let i=CUT.length-1;while(T<CUT[i])i--;
  const a0=CUT[i],a1=i+1<CUT.length?CUT[i+1]:DUR_ALL,u=seg(T,a0,a1);
  const punch=1.025+.07*(1-easeOut(seg(T,a0,a0+.3))),sk=i===0?8*(1-.6*seg(T,0,1)):0;
  ctx.save();ctx.translate(540+Math.sin(T*83)*sk,960+Math.cos(T*97)*sk);ctx.scale(punch,punch);ctx.translate(-540,-960);
  [tHook,tCard,tEyes,tEnd][i](T,u);ctx.restore();
  ctx.fillStyle=rg(540,960,380,1200,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.5)']]);ctx.fillRect(0,0,W,H);
  hud(T+1);
  const pl=1+.03*Math.sin(T*8);
  if(i===0){ctx.save();ctx.translate(540,470);ctx.scale(pl,pl);ctx.translate(-540,-470);bigText('ERZAĞI',410,130,'#ffffff',1);bigText('TUĞRUL ÇALDI!',550,116,'#ff6a4a',1);ctx.restore();
    rr(390,665,300,66,33);ctx.fillStyle='rgba(16,12,34,.85)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#e8c14a';ctx.stroke();ctx.font='800 36px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ffe9a8';ctx.fillText('10. BÖLÜM',540,700);
    cap8(T,1640);}
  if(i===1){bigText('TUĞRUL KİM?',400,128,'#ffd23f',1);
    row(T,3.0,760,'SUÇU','ERZAK ÇALDI');row(T,3.8,925,'NEDENİ','OĞLU AÇTI');row(T,4.7,1090,'HALKIN OYU','AFFET');}
  if(i===2){bigText('YARALI DÖNDÜ,',400,110,'#ffffff',1);if(T>=6.9)bigText('GÖZLERİYLE',535,116,'#ffd23f',1);if(T>=7.5)bigText('UYARDI!',665,116,'#ffd23f',1);}
  if(i===3){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('DEVAMI BUGÜN',410,112,'#ffffff',1);bigText('18:00 · GÜN '+HUDV.day,550,124,'#ffd23f',1);ctx.restore();
    const k=easeBack(seg(T,a0+.4,a0+.7));if(k>0){ctx.save();ctx.translate(540,700);ctx.scale(k,k);rr(-170,-48,340,96,48);ctx.fillStyle='#d9261c';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 50px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('Takip et',0,3);ctx.restore();}}
  ctx.fillStyle='#ffd23f';ctx.fillRect(0,0,W*T/DUR_ALL,10);
  let a=0;CUT.slice(1).forEach(c=>{if(T>=c)a=Math.max(a,.45*(1-seg(T,c,c+.14)));});
  if(a>0){ctx.fillStyle='rgba(255,235,200,'+a+')';ctx.fillRect(0,0,W,H);}
}
