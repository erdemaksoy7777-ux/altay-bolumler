/* ===== Ara icerik 22.12: gercek tarih bilgisi (1206 kurultayi, dokuz flamali ak bayrak) ===== */
function akBayrak(px,py,s,t){ // direk + beyaz bayrak + dokuz flama
  ctx.fillStyle='#4a3020';ctx.fillRect(px-5*s,py-10*s,10*s,1400*s);
  circ(px,py-18*s,10*s,'#e8c14a');poly([[px-9*s,py-22*s],[px+9*s,py-22*s],[px,py-64*s]],'#e8c14a');
  const fw=240*s,fh=150*s,N=16,top=[],bot=[];
  for(let i=0;i<=N;i++){const u=i/N,wv=Math.sin(u*5-t*6)*18*s*u;top.push([px+u*fw,py+wv]);bot.push([px+u*fw,py+fh+wv*1.1]);}
  ctx.beginPath();top.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));for(let i=N;i>=0;i--)ctx.lineTo(bot[i][0],bot[i][1]);ctx.closePath();
  ctx.fillStyle='#f6f3ea';ctx.fill();
  for(let i=0;i<N;i++){const sh=Math.sin(i*.9-t*6)*.5+.5;poly([top[i],top[i+1],bot[i+1],bot[i]],'rgba(120,110,90,'+(.18*sh)+')');}
  for(let k=0;k<9;k++){ // dokuz flama, bayragin alt kenarindan sarkar
    const j=Math.round(k*N/8),b=bot[Math.min(N,j)],L=(120+18*(k%3))*s;ctx.beginPath();ctx.moveTo(b[0]-9*s,b[1]);
    for(let q=1;q<=10;q++){const v=q/10;ctx.lineTo(b[0]+Math.sin(v*4-t*7+k)*14*s*v+v*30*s,b[1]+v*L);}
    for(let q=10;q>=0;q--){const v=q/10;ctx.lineTo(b[0]+Math.sin(v*4-t*7+k)*14*s*v+v*30*s+(1-v)*16*s+3*s,b[1]+v*L);}
    ctx.closePath();ctx.fillStyle=k%2?'#ffffff':'#ece6d6';ctx.fill();ctx.strokeStyle='rgba(90,80,60,.35)';ctx.lineWidth=2*s;ctx.stroke();}
}
function arCrowd(t,lift){
  ring(t,12,540,1560,420,110,2.0,null,null,lift);
}
function arHook(t,u){
  const k=easeOut(seg(u,0,.7));
  zoom(1.04+.08*u,1150,()=>{steppe(t,1150,false);
    for(const g of [[110,1250,.7],[960,1240,.75],[300,1190,.45],[790,1185,.45],[520,1160,.35]])ger(g[0],g[1],g[2],0);
    const py=lerp(980,660,k);akBayrak(540,py,1.5,t);arCrowd(t,true);});
  ctx.fillStyle='rgba(255,200,120,.06)';ctx.fillRect(0,0,W,H);
}
function arBanner(t,u){
  ctx.fillStyle=lg(0,0,0,H,[[0,'#2a4f9a'],[.7,'#8fb4e6'],[1,'#e8d9b0']]);ctx.fillRect(0,0,W,H);
  sunGlow(820,520,520,.7);
  zoom(1.0+.1*u,900,()=>{akBayrak(170,700,3.0,t);});
}
function arCrowdB(t,u){
  zoom(1.15+.1*u,1350,()=>{steppe(t,1100,true);ger(160,1200,.6,0);ger(930,1195,.65,0);
    akBayrak(540,860,1.2,t);
    ring(t,14,540,1480,460,150,2.3,null,null,true);});
  ctx.fillStyle='rgba(80,30,10,.12)';ctx.fillRect(0,0,W,H);
}
function arEnd(t,u){zoom(1.03+.06*u,1000,()=>{steppe(t,1150,true);ger(200,1260,.8,0);ger(890,1250,.8,0);akBayrak(540,900,1.3,t);});ctx.fillStyle='rgba(8,8,30,.3)';ctx.fillRect(0,0,W,H);}
function draw(T){
  ctx.clearRect(0,0,W,H);ctx.globalAlpha=1;
  let i=CUT.length-1;while(T<CUT[i])i--;
  const a0=CUT[i],a1=i+1<CUT.length?CUT[i+1]:DUR_ALL,u=seg(T,a0,a1);
  const punch=1.025+.07*(1-easeOut(seg(T,a0,a0+.3))),sk=i===0?6*(1-.7*seg(T,0,1)):0;
  ctx.save();ctx.translate(540+Math.sin(T*83)*sk,960+Math.cos(T*97)*sk);ctx.scale(punch,punch);ctx.translate(-540,-960);
  if(i===0)arHook(T,u);else if(i===1)arBanner(T,u);else if(i===2)arCrowdB(T,u);else arEnd(T,u);
  ctx.restore();
  ctx.fillStyle=rg(540,960,380,1200,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.5)']]);ctx.fillRect(0,0,W,H);
  hud(T+1);
  const pl=1+.03*Math.sin(T*8);
  if(i===0){ctx.save();ctx.translate(540,470);ctx.scale(pl,pl);ctx.translate(-540,-470);bigText('1206',400,170,'#ffd23f',1);bigText('BÜYÜK KURULTAY',560,104,'#ffffff',1);ctx.restore();}
  if(i===1){bigText('AK BAYRAK',420,124,'#ffffff',1);bigText('DOKUZ FLAMALI',555,96,'#ffd23f',1);
    const k=clamp(seg(T,a0+.5,a0+.9));ctx.globalAlpha=k;rr(240,1600,600,96,48);ctx.fillStyle='rgba(10,8,24,.7)';ctx.fill();ctx.globalAlpha=1;bigText("Kurultayda dikildi",1648,54,'#ffffff',k);}
  if(i===2){bigText('TÜM MOĞOLLAR TANIDI:',420,78,'#ffffff',1);ctx.save();ctx.translate(540,560);ctx.scale(pl,pl);ctx.translate(-540,-560);bigText('CENGİZ HAN',560,128,'#ffd23f',1);ctx.restore();
    ctx.globalAlpha=.9;rr(70,1690,940,80,40);ctx.fillStyle='rgba(10,8,24,.72)';ctx.fill();ctx.globalAlpha=1;bigText('Kaynak: Moğolların Gizli Tarihi (çev. U. Onon)',1730,40,'#e8e0c8',1);}
  if(i===3){ctx.save();ctx.translate(540,480);ctx.scale(pl,pl);ctx.translate(-540,-480);bigText('DEVAMI BUGÜN',410,112,'#ffffff',1);bigText('18:00 · GÜN '+HUDV.day,550,124,'#ffd23f',1);ctx.restore();
    const k=easeBack(seg(T,a0+.4,a0+.7));if(k>0){ctx.save();ctx.translate(540,700);ctx.scale(k,k);rr(-170,-48,340,96,48);ctx.fillStyle='#d9261c';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#fff';ctx.stroke();ctx.font='900 50px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('Takip et',0,3);ctx.restore();}}
  if(i===0)cap8(T,1640);
  ctx.fillStyle='#ffd23f';ctx.fillRect(0,0,W*T/DUR_ALL,10);
  let a=0;CUT.slice(1).forEach(c=>{if(T>=c)a=Math.max(a,.45*(1-seg(T,c,c+.14)));});
  if(a>0){ctx.fillStyle='rgba(255,235,200,'+a+')';ctx.fillRect(0,0,W,H);}
}
