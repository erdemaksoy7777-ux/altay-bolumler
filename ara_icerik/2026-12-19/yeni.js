/* ===== Ara icerik 19.12: Börte karakter karti ===== */
function row(t,t0,y,lab,val){const k=easeBack(seg(t,t0,t0+.3));if(t<t0)return;
  ctx.save();ctx.translate(540,y);ctx.scale(k,k);rr(-440,-72,880,144,44);ctx.fillStyle='rgba(12,16,42,.94)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#e8c14a';ctx.stroke();
  ctx.textBaseline='middle';ctx.font='900 50px '+FONT;ctx.textAlign='left';ctx.fillStyle='#ffd23f';ctx.fillText(lab,-396,4);
  ctx.textAlign='right';ctx.fillStyle='#fff';ctx.font='900 54px '+FONT;ctx.fillText(val,396,4);ctx.restore();}
function cardS(t,u){zoom(1.02+.08*u,1000,()=>{springBG(t);ger(140,1220,.8,0);ger(950,1210,.75,0);
    ctx.save();ctx.translate(540,1090);ctx.rotate(Math.sin(t*2)*.012);borte(0,0,1.9,t,false,.6*seg(u,.1,.3));ctx.restore();});}
function wind(t){
  // ruzgar: sagdan sola akan cizgiler (avciya dogru)
  ctx.lineCap='round';const r=rng(12);for(let i=0;i<16;i++){const y=760+r()*760,x=1300-((t*(700+r()*500)+r()*1700)%1700),L=120+r()*160;
    ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=5+r()*4;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+L*.3,y-16,x+L*.6,y+16,x+L,y);ctx.stroke();}
}
function secretS(t,u){zoom(1.02+.16*easeOut(u),1150,()=>{steppe(t,1000,false);herd(t,620,1060,7,40,.8,1);
    wind(t);
    ctx.save();ctx.translate(250+90*u,1500);person(0,0,3.6,'#8f2f22','#a8301f',Math.sin(t*3)*.4,1,null);
    ctx.strokeStyle='#4a2c14';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(70,-330);ctx.quadraticCurveTo(160,-200,70,-60);ctx.stroke();ctx.restore();
    const g=rng(8);for(let i=0;i<26;i++){const x=g()*1100,y=1600+g()*300;ctx.strokeStyle='#b08a3a';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-40+Math.sin(t*6+i)*14,y-120-g()*80);ctx.stroke();}});
  leaves(t,40,.6);}
function endS2(t,u){zoom(1.03+.06*u,1100,()=>{campBG(t,true);for(const g of [[190,1250,.9],[890,1250,.9]])ger(g[0],g[1],g[2],0);fire(540,1500,1.9,t,1);
    borte(540,1430,1.25,t,false,.4);});ctx.fillStyle='rgba(8,8,30,.14)';ctx.fillRect(0,0,W,H);}
const FS=[aim15,cardS,secretS,endS2];
function draw(T){
  ctx.clearRect(0,0,W,H);ctx.globalAlpha=1;
  let i=CUT.length-1;while(T<CUT[i])i--;
  const a0=CUT[i],a1=i+1<CUT.length?CUT[i+1]:DUR_ALL,u=seg(T,a0,a1),fn=FS[i];
  const punch=1.025+.07*(1-easeOut(seg(T,a0,a0+.3))),sk=i===0?9*(1-.6*seg(T,0,1)):0;
  ctx.save();ctx.translate(540+Math.sin(T*83)*sk,960+Math.cos(T*97)*sk);ctx.scale(punch,punch);ctx.translate(-540,-960);fn(T,u);ctx.restore();
  ctx.fillStyle=rg(540,960,380,1200,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.55)']]);ctx.fillRect(0,0,W,H);
  hud(T+1);
  const pl=1+.03*Math.sin(T*8);
  if(i===0){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('BÖRTE OKUNU',420,122,'#ffffff',1);bigText('KARDEŞİNE ÇEVİRDİ!',555,96,'#ff6a4a',1);ctx.restore();
    rr(390,650,300,66,33);ctx.fillStyle='rgba(16,12,34,.85)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#e8c14a';ctx.stroke();ctx.font='800 36px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ffe9a8';ctx.fillText('15. BÖLÜM',540,685);}
  if(i===1){bigText('BÖRTE KİM?',400,132,'#ffd23f',1);
    row(T,3.0,1260,'GÖREVİ','OBANIN AVCISI');row(T,3.8,1425,'BASKINDA','OKLARI YAĞDI');row(T,4.7,1590,'AV SIRRI','?');}
  if(i===2){bigText('AV SIRRI:',420,112,'#ffffff',1);if(T>=6.9)bigText('RÜZGÂRA KARŞI',560,116,'#ffd23f',1);if(T>=7.5)bigText('YAKLAŞIR',695,116,'#ffd23f',1);}
  if(i===3){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('DEVAMI BUGÜN',410,112,'#ffffff',1);bigText('18:00 · GÜN '+HUDV.day,550,124,'#ffd23f',1);ctx.restore();
    const k=easeBack(seg(T,a0+.4,a0+.7));if(k>0){ctx.save();ctx.translate(540,700);ctx.scale(k,k);rr(-170,-48,340,96,48);ctx.fillStyle='#d9261c';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 50px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('Takip et',0,3);ctx.restore();}}
  ctx.fillStyle='#ffd23f';ctx.fillRect(0,0,W*T/DUR_ALL,10);
  let a=0;CUT.slice(1).forEach(c=>{if(T>=c)a=Math.max(a,.45*(1-seg(T,c,c+.14)));});
  if(a>0){ctx.fillStyle='rgba(255,235,200,'+a+')';ctx.fillRect(0,0,W,H);}
}
