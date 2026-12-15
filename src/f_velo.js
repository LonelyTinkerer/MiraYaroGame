
/* ---------- 6. bike ride along the Aare ---------- */
function bike(k,x,y,t,s){g.save();g.translate(x,y);g.scale(s,s);const sp=t*10;
 for(const wx of[-34,34]){circ(wx,-22,22,null,INK,5);circ(wx,-22,22,null,'#555',2);for(let i=0;i<4;i++){const a=sp+i*Math.PI/4;line(wx+Math.cos(a)*20,-22+Math.sin(a)*20,wx-Math.cos(a)*20,-22-Math.sin(a)*20,'#999',1.2)}}
 stroke([[-34,-22],[-6,-24],[22,-56],[-14,-56],[-6,-24]],k==='yaro'?'#e8413c':'#8e5cc4',5);stroke([[22,-56],[34,-22]],k==='yaro'?'#e8413c':'#8e5cc4',5);stroke([[18,-62],[28,-70],[36,-66]],INK,4);rr(-24,-64,22,7,3,INK);
 const pd=Math.sin(sp)*10;line(-6,-24,-6+pd,-24+Math.cos(sp)*10,INK,3);
 g.save();g.translate(-6,-50);g.rotate(.15);
 const c=WHO[k];line(-6,-4,4+pd*.6,26,INK,13);line(-6,-4,4+pd*.6,26,c.legs,8);line(6,-4,6-pd*.6,26,INK,13);line(6,-4,6-pd*.6,26,c.legs,8);
 rr(-16,-44,30,40,10,c.top,INK,2.5);line(8,-36,34,-16,INK,11);line(8,-36,34,-16,c.top,7);circ(35,-15,5,SKIN,INK,2);
 g.translate(0,-66);g.scale(.75,.75);head(k);g.beginPath();g.arc(0,-12,34,Math.PI*1.05,-.05);g.fillStyle='#2f9e44';g.fill();g.strokeStyle=INK;g.lineWidth=2.5;g.stroke();g.restore();
 g.restore()}
function veloScene(){const GY=520,LEN=9000,X=110;let d=0,v=250,y=0,vy=0,air=false,t=0,lives=3,choc=0,state='ready',count=2,objs=[],hurt=0,flash='',ft=0,rec=false;
 for(let wd=700;wd<LEN-300;wd+=220+R()*200){const r=R();objs.push(r<.55?{d:wd,k:['stein','wurzel','pfuetze','enten'][R()*4|0]}:{d:wd,k:'schoggi',h:R()<.5?40:130})}
 const swim=Array.from({length:7},(_,i)=>({x:i*130,y:600+(i%3)*35,k:i%3===1?'boot':'schwimmer'}));
 function jump(){if(state==='play'&&!air){vy=-620;air=true;beep(520,.06,'triangle')}}
 return{key(k){if(k===' '||k==='ArrowUp'||k==='Enter')jump()},down(){jump()},
 draw(dt){t+=dt;hurt=Math.max(0,hurt-dt);
  if(state==='ready'){count-=dt;if(count<=0)state='play'}
  if(state==='play'){v=Math.min(420,v+dt*4);d+=v*dt;if(air){vy+=1650*dt;y+=vy*dt;if(y>=0){y=0;vy=0;air=false}}
   for(const o of objs){const sx=X+(o.d-d);if(o.done)continue;
    if(o.k==='schoggi'){if(Math.abs(sx-X)<30&&Math.abs((-y)-(o.h))<45){o.done=true;choc++;beep(1200,.06,'sine');beep(1500,.06,'sine',.06)}}
    else if(Math.abs(sx-X)<(o.k==='pfuetze'||o.k==='enten'?34:24)&&y>-30){o.done=true;if(hurt<=0){lives--;hurt=1.2;v=Math.max(200,v-80);beep(120,.3,'sawtooth');flash=o.k==='enten'?'Quaak! Vorsicht Enten!':o.k==='pfuetze'?'Platsch!':'Rumpel!';ft=1;if(lives<=0){state='over';sad();result(Math.round(d/LEN*100),false,Math.round(d/LEN*100)+' % Strecke')}}}}
   if(d>=LEN){state='done';rec=record('velo',choc,true);fanfare();result(1000+choc,false,'Ziel, '+choc+' Schoggi')}}
  for(const s of swim){s.x-=(18+(s.k==='boot'?10:0))*dt+v*dt*.15;if(s.x<-80)s.x+=W+160}
  // sky, Gurten, trees
  g.fillStyle='#9fd8f5';g.fillRect(0,0,W,H);
  g.beginPath();g.moveTo(0,330);for(let x=0;x<=W;x+=20)g.lineTo(x,330-60*Math.sin((x+d*.05)/260)-30);g.lineTo(W,420);g.lineTo(0,420);g.fillStyle='#7fb069';g.fill();
  g.fillStyle='#9fd37a';g.fillRect(0,400,W,GY-400);
  for(let i=0;i<10;i++){const x=((i*110-d*.5)%1100+1100)%1100-60;tree(x,470,1.8+(i%3)*.3)}
  if(d<900){const x=X+300-d;rr(x,360,90,50,4,'#c98d55',INK,2);poly([[x-6,362],[x+45,330],[x+96,362]],'#7a3b22',INK,2);text('Eichholz',x+45,392,13)}
  if(LEN-d<700){const x=X+(LEN-d)+40;rr(x,380,200,30,4,'#7fd4f0','#fff',4);text('Marzili',x+100,365,22,'#e8413c','center','#fff');rr(x+60,240,80,40,2,'#e9dfc9',INK,2);g.beginPath();g.arc(x+100,240,16,Math.PI,0);g.fillStyle='#4f9a7c';g.fill()}
  rr(0,GY,W,26,0,'#e2cf9a');for(let i=0;i<14;i++){const x=((i*40-d)%560+560)%560-40;line(x,GY+12,x+14,GY+12,'#c9b37a',3)}
  g.fillStyle='#4fb0d6';g.fillRect(0,GY+26,W,H);for(let i=0;i<16;i++){const x=((i*53-t*60)%520+520)%520-20;stroke([[x,GY+50+(i%5)*35],[x+16,GY+46+(i%5)*35]],'rgba(255,255,255,.6)',2.5)}
  for(const s of swim){if(s.k==='boot'){ell(s.x,s.y,40,14,'#ffd23f',INK,2.5);circ(s.x-12,s.y-14,8,SKIN,INK,1.5);circ(s.x+12,s.y-14,8,SKIN,INK,1.5)}else{ell(s.x,s.y+4,22,7,'rgba(255,255,255,.4)');circ(s.x,s.y,9,SKIN,INK,2);ell(s.x+20,s.y+2,11,6,'#e8413c',INK,1.5)}}
  text('Aare',420,700,16,'#fff','center','#2b6a8a');
  for(const o of objs){const sx=X+(o.d-d);if(sx<-60||sx>W+60||(o.done&&o.k==='schoggi'))continue;
   if(o.k==='stein')ell(sx,GY-4,18,14,'#8a8f96',INK,2);
   else if(o.k==='wurzel')stroke([[sx-26,GY+2],[sx-10,GY-12],[sx+6,GY-6],[sx+24,GY+2]],'#6b4429',8);
   else if(o.k==='pfuetze')ell(sx,GY+6,34,7,'#5aa8d0',INK,1.5);
   else if(o.k==='enten'){for(let i=0;i<3;i++){const ex=sx-22+i*20,s=i?.7:1;ell(ex,GY-8*s,10*s,8*s,i?'#ffd23f':'#7a5a3a',INK,1.5);circ(ex+8*s,GY-16*s,5*s,i?'#ffd23f':'#2f8a4a',INK,1.5);poly([[ex+12*s,GY-17*s],[ex+18*s,GY-15*s],[ex+12*s,GY-13*s]],'#f28c28')}}
   else{const yy=GY-o.h-10;rr(sx-14,yy-9,28,18,3,'#6b3a1e',INK,2);rr(sx-14,yy-9,14,18,3,'#e8413c');text('S',sx+6,yy+1,10)}}
  g.save();if(hurt>0)g.globalAlpha=.5+Math.sin(hurt*30)*.4;bike(save.who,X,GY+y,state==='play'?d/30:0,.9);g.restore();
  topbar('Aare-Velo','Schoggi '+choc);for(let i=0;i<3;i++)text(i<lives?'♥':'♡',30+i*26,75,24,'#e8413c','center','#fff');
  rr(140,66,200,10,5,'rgba(255,255,255,.7)');rr(140,66,200*Math.min(1,d/LEN),10,5,'#e8413c');text('Eichholz',140,88,11,'#14304a','left');text('Marzili',340,88,11,'#14304a','right');
  if(ft>0){ft-=dt;text(flash,240,170,26,'#e8413c','center','#fff')}
  if(state==='ready'){text('Tippen = springen!',240,220,28,'#e8413c','center','#fff');text('Sammle Schoggi, spring über Steine,',240,262,18,'#14304a','center','#fff');text('Wurzeln, Pfützen und Enten.',240,286,18,'#14304a','center','#fff')}
  if(state==='done')panel('Im Marzili!',['Ganze Strecke geschafft!',choc+' Schoggi gesammelt',rec?'★ Neuer Rekord! ★':'Rekord '+save.best[bkey('velo')]+' Schoggi'],[['Nochmal',()=>launch('velo')],['Karte',toMap]]);
  if(state==='over')panel('Autsch!',['Velo kaputt …',Math.round(d/LEN*100)+' % geschafft',choc+' Schoggi'],[['Nochmal',()=>launch('velo')],['Karte',toMap]])}}}
