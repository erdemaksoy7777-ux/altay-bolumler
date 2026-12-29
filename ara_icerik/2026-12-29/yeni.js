/* ===== Ara icerik 29.12: gercek tarih bilgisi (muhafiz birligi: 80 gece + 70 gunduz nobetcisi -> 10 bin; Gizli Tarih §191, §224-226) ===== */
function guardsNight(t,n,cx,cy,rx,ry,s,spin){ // cadirin cevresinde mizrakli nobetciler
  const g=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2+spin;g.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,a]);}
  g.sort((p,q)=>p[1]-q[1]).forEach((p,i)=>{const k=s*(.75+.25*(p[1]-cy+ry)/(2*ry));
    ctx.strokeStyle='#2a1c12';ctx.lineWidth=5*k;ctx.beginPath();ctx.moveTo(p[0]+16*k,p[1]);ctx.lineTo(p[0]+16*k,p[1]-150*k);ctx.stroke();
    poly([[p[0]+10*k,p[1]-150*k],[p[0]+22*k,p[1]-150*k],[p[0]+16*k,p[1]-176*k]],'#d8d2c0');
    person(p[0],p[1],k,i%2?'#2a3550':'#4a2f2a','#120f12',t*3+i,1);});
}
function arHook(t,u){
  zoom(1.14-.08*easeOut(u),1350,()=>{nightBG(t,1250,1);
    ger(540,1340,1.7,0);torch29(t,300,1250,.8);torch29(t,780,1250,.8);
    guardsNight(t,12,540,1420,430,120,1.6,t*.15);});
  ctx.fillStyle='rgba(120,40,10,.10)';ctx.fillRect(0,0,W,H);
}
function arFirst(t,u){
  zoom(1.05+.08*u,1300,()=>{nightBG(t,1250,1);ger(540,1360,1.3,0);
    for(let i=0;i<6;i++){const x=150+i*156,y=1560+(i%2)*40;ctx.strokeStyle='#2a1c12';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x+24,y);ctx.lineTo(x+24,y-230);ctx.stroke();
      poly([[x+15,y-230],[x+33,y-230],[x+24,y-268]],'#d8d2c0');person(x,y,1.5,i%2?'#2a3550':'#4a2f2a','#120f12',t*3+i,1);}
    torch29(t,120,1300,1);torch29(t,960,1300,1);});
  ctx.fillStyle='rgba(20,20,60,.15)';ctx.fillRect(0,0,W,H);
}
function arTenK(t,u){
  zoom(1.06+.1*u,1300,()=>{springBG(t);dustRise(t,540,1300,9,1.6);
    riderLine(t,7,1180,1300,40,1040,.4,.6,5,-1);
    riderLine(t,7,1330,1520,30,1050,.7,1.1,11,-1);
    riderLine(t,5,1580,1820,100,980,1.3,1.9,17,-1);
    tug29(160,1300,.8,t,'#c4281d');tug29(920,1300,.8,t+.5,'#2a2a30');});
  ctx.fillStyle='rgba(255,190,110,.06)';ctx.fillRect(0,0,W,H);
}
function arEnd(t,u){zoom(1.04+.06*u,1250,()=>{nightBG(t,1250,1);ger(540,1420,1.4,0);
    guardsNight(t,10,540,1500,380,100,1.3,t*.1);});
  ctx.fillStyle='rgba(8,6,20,.4)';ctx.fillRect(0,0,W,H);}
function pill2(num,lbl,y,k){if(k<=0)return;ctx.save();ctx.translate(540,y);ctx.scale(k,k);
  rr(-470,-60,940,120,60);ctx.fillStyle='rgba(12,16,42,.9)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#e8c14a';ctx.stroke();
  ctx.textBaseline='middle';ctx.font='900 70px '+FONT;ctx.textAlign='right';ctx.fillStyle='#ffd23f';ctx.fillText(num,-205,4);
  ctx.font='900 58px '+FONT;ctx.textAlign='left';ctx.fillStyle='#ffffff';const w=ctx.measureText(lbl).width,mx=620;
  if(w>mx){ctx.save();ctx.translate(-175,4);ctx.scale(mx/w,1);ctx.fillText(lbl,0,0);ctx.restore();}else ctx.fillText(lbl,-175,4);
  ctx.restore();}
function draw(T){
  ctx.clearRect(0,0,W,H);ctx.globalAlpha=1;
  let i=CUT.length-1;while(T<CUT[i])i--;
  const a0=CUT[i],a1=i+1<CUT.length?CUT[i+1]:DUR_ALL,u=seg(T,a0,a1);
  const punch=1.025+.07*(1-easeOut(seg(T,a0,a0+.3))),sk=i===0?6*(1-.7*seg(T,0,1)):0;
  ctx.save();ctx.translate(540+Math.sin(T*83)*sk,960+Math.cos(T*97)*sk);ctx.scale(punch,punch);ctx.translate(-540,-960);
  if(i===0)arHook(T,u);else if(i===1)arFirst(T,u);else if(i===2)arTenK(T,u);else arEnd(T,u);
  ctx.restore();
  ctx.fillStyle=rg(540,960,380,1200,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.5)']]);ctx.fillRect(0,0,W,H);
  hud(T+1);
  const pl=1+.03*Math.sin(T*8);
  if(i===0){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('150 MUHAFIZ',430,138,'#ffd23f',1);bigText('10 BİNE ÇIKTI!',600,112,'#ffffff',1);ctx.restore();}
  if(i===1){bigText('ÖNCE 150 KİŞİYDİ',420,96,'#ffffff',1);
    pill2('80','GECE NÖBETÇİSİ',600,easeBack(seg(T,a0+.2,a0+.5)));pill2('70','GÜNDÜZ NÖBETÇİSİ',760,easeBack(seg(T,a0+.8,a0+1.1)));}
  if(i===2){ctx.save();ctx.translate(540,420);ctx.scale(pl,pl);ctx.translate(-540,-420);bigText('SONRA 10 BİN!',420,120,'#ffd23f',1);ctx.restore();
    pill2('1000','GECE NÖBETÇİSİ',600,easeBack(seg(T,a0+.15,a0+.45)));pill2('1000','OKÇU',760,easeBack(seg(T,a0+.7,a0+1.0)));pill2('8000','GÜNDÜZ NÖBETÇİSİ',920,easeBack(seg(T,a0+1.25,a0+1.55)));
    ctx.globalAlpha=.9;rr(40,1690,1000,80,40);ctx.fillStyle='rgba(10,8,24,.72)';ctx.fill();ctx.globalAlpha=1;bigText('Kaynak: Moğolların Gizli Tarihi §191, §224–226 (çev. U. Onon)',1730,34,'#e8e0c8',1);}
  if(i===3){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('DEVAMI BUGÜN',410,112,'#ffffff',1);bigText('18:00 · GÜN '+HUDV.day,550,124,'#ffd23f',1);ctx.restore();
    const k=easeBack(seg(T,a0+.4,a0+.7));if(k>0){ctx.save();ctx.translate(540,700);ctx.scale(k,k);rr(-170,-48,340,96,48);ctx.fillStyle='#d9261c';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 50px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('Takip et',0,3);ctx.restore();}}
  if(i===0)cap8(T,1640);
  ctx.fillStyle='#ffd23f';ctx.fillRect(0,0,W*T/DUR_ALL,10);
  let a=0;CUT.slice(1).forEach(c=>{if(T>=c)a=Math.max(a,.45*(1-seg(T,c,c+.14)));});
  if(a>0){ctx.fillStyle='rgba(255,235,200,'+a+')';ctx.fillRect(0,0,W,H);}
}
