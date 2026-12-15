
/* ---------- 1. Aare kayak slalom ---------- */
function kajakScene(){const LEN=7200,rand=R,rr2=(a,b)=>a+rand()*(b-a);
 let x=240,d=0,v=0,time=0,state='ready',count=2.5,pen=0,flash='',ft=0,stun=0,nrec=false,tx=null,t=0;
 const bank=wd=>({l:60+Math.sin(wd/600)*30+Math.sin(wd/230)*12,r:420+Math.sin(wd/500+1)*28+Math.sin(wd/170)*10});
 const gates=[];for(let i=0,gx=240;i<20;i++){const wd=450+i*330,b=bank(wd);gx=Math.max(b.l+60,Math.min(b.r-60,gx+(i%2?1:-1)*rr2(60,140)));gates.push({d:wd,x:gx,done:0,up:i%5===4})}
 const rocks=[];for(let i=0;i<26;i++){const wd=600+i*255+rr2(-60,60),b=bank(wd);let rx=rr2(b.l+25,b.r-25);const gt=gates.find(q=>Math.abs(q.d-wd)<70);if(gt&&Math.abs(rx-gt.x)<80)rx=gt.x+(rx<gt.x?-90:90);rocks.push({d:wd,x:rx,r:rr2(14,22),kind:i%4===1?'schwimmer':i%4===3?'ast':'stein',vx:rr2(-20,20),hit:false})}
 const say=s=>{flash=s;ft=1.1};
 return{down(p){tx=p.x},move(p){tx=p.x},up(){tx=null},
 draw(dt){t+=dt;
  if(state==='ready'){count-=dt;if(count<=0){state='run';beep(900,.3)}}
  if(state==='run'){time+=dt;stun=Math.max(0,stun-dt);
   const target=stun>0?80:keys.ArrowDown?400:keys.ArrowUp?150:280;v+=(target-v)*Math.min(1,dt*2);d+=v*dt;
   let dir=keys.ArrowLeft?-1:keys.ArrowRight?1:0;if(tx!==null&&Math.abs(tx-x)>6)dir=Math.sign(tx-x);x+=dir*230*dt;
   const b=bank(d);if(x<b.l+18){x=b.l+18;if(!stun){stun=.6;v=80;say('Ufer! Autsch');beep(120,.2,'sawtooth')}}if(x>b.r-18){x=b.r-18;if(!stun){stun=.6;v=80;say('Ufer! Autsch');beep(120,.2,'sawtooth')}}
   for(const q of gates)if(!q.done&&d>=q.d){if(Math.abs(x-q.x)<46){q.done=1;say(q.up?'Rotes Tor ✓':'✓');beep(800,.08)}else{q.done=2;pen+=3;say('Tor verpasst +3 s');beep(160,.2)}}
   for(const o of rocks){if(o.kind==='schwimmer'){o.x+=o.vx*dt;const bb=bank(o.d);if(o.x<bb.l+20||o.x>bb.r-20)o.vx*=-1}
    if(!o.hit&&Math.abs(o.d-d)<o.r+10&&Math.abs(o.x-x)<o.r+12){o.hit=true;pen+=2;stun=1;v=50;say(o.kind==='schwimmer'?'Pardon! +2 s':'Bumm! +2 s');beep(100,.3,'sawtooth')}}
   if(d>=LEN){state='done';nrec=record('kajak',Math.round((time+pen)*10)/10);fanfare();result(time+pen,true,(time+pen).toFixed(1)+' s')}}
  const Y=wd=>230+wd-d;
  // grass and river, drawn in horizontal strips
  g.fillStyle='#8cc56a';g.fillRect(0,0,W,H);
  g.beginPath();for(let y=-10;y<=H+10;y+=10){const b=bank(d+y-230);y<0?g.moveTo(b.l,y):g.lineTo(b.l,y)}for(let y=H+10;y>=-10;y-=10){const b=bank(d+y-230);g.lineTo(b.r,y)}g.closePath();g.fillStyle='#3fa4cf';g.fill();g.strokeStyle='#d9c79a';g.lineWidth=8;g.stroke();
  for(let i=0;i<22;i++){const y=((i*67-d*1.15)%760+760)%760-20,b=bank(d+y-230),xx=b.l+30+((i*131)%Math.max(10,b.r-b.l-60));stroke([[xx,y],[xx+14,y-3],[xx+26,y]],'rgba(255,255,255,.55)',2.5)}
  for(let i=0;i<30;i++){const wd=i*260,y=((wd-d)%1560+1560)%1560-80,b=bank(d+y-230);tree(i%2?b.l-28:b.r+28,y,1.1)}
  for(const q of gates){const y=Y(q.d);if(y<-60||y>H+40)continue;const c=q.done===1?'#54a867':q.done===2?'#999':q.up?'#e8413c':'#2f9e44';
   line(q.x-60,y-46,q.x+60,y-46,'#444',2);for(const s of[-1,1]){const px=q.x+s*46;line(px,y-46,px,y-12,'#444',1);for(let k=0;k<4;k++)line(px,y-12-k*8,px,y-4-k*8,k%2?'#fff':c,6)}}
  if(Y(LEN)<H+40){const y=Y(LEN);for(let i=0;i<24;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#111':'#fff';g.fillRect(i*20,y+j*12,20,12)}text('ZIEL Eichholz',240,y-22,26,'#e8413c','center','#fff')}
  for(const o of rocks){const y=Y(o.d);if(y<-50||y>H+50)continue;
   if(o.kind==='stein'){ell(o.x,y,o.r,o.r*.75,'#8a8f96',INK,2);ell(o.x-4,y-4,o.r*.4,o.r*.25,'#b5bac0')}
   else if(o.kind==='ast'){g.save();g.translate(o.x,y);g.rotate(.3);rr(-o.r*1.6,-5,o.r*3.2,10,5,'#7a5230',INK,2);line(o.r*.5,-4,o.r,-14,'#7a5230',4);g.restore()}
   else{ell(o.x,y+4,16,10,'rgba(255,255,255,.4)');circ(o.x,y,9,SKIN,INK,2);g.beginPath();g.arc(o.x,y-2,9,Math.PI,0);g.fillStyle=o.hit?'#999':'#ffd23f';g.fill();ell(o.x+16,y+3,8,4,'#e8413c',INK,1.5)}}
  // the kayak
  g.save();g.translate(x,230);const lean=(keys.ArrowLeft||(tx!==null&&tx<x-6))?-.18:(keys.ArrowRight||(tx!==null&&tx>x+6))?.18:0;g.rotate(lean+(stun>0?Math.sin(stun*20)*.3:0));
  ell(0,0,14,46,save.who==='yaro'?'#e8413c':'#8e5cc4',INK,2.5);ell(0,-4,9,13,'#2b2b31');
  const pa=Math.sin(t*8)*.6;g.save();g.rotate(Math.PI/2+pa*.4);line(-40,0,40,0,'#555',4);ell(-42,0,8,4,'#ffd23f',INK,1.5);ell(42,0,8,4,'#ffd23f',INK,1.5);g.restore();
  circ(0,-4,10,'#ffd23f',INK,2);face(save.who,0,-22,.38);g.restore();
  topbar('Aare-Kajak','⏱ '+(time+pen).toFixed(1)+' s');rr(10,60,460*Math.min(1,d/LEN),7,3,'#2f9e44');
  if(state!=='done')dpad(240,672,['ArrowLeft','ArrowRight']);
  if(state==='run'&&d<800)text('Finger dahin halten, wo du paddeln willst',240,620,15,'#14304a','center','#fff');
  if(ft>0){ft-=dt;text(flash,240,120,26,'#e8413c','center','#fff')}
  if(state==='ready'){text(Math.ceil(count)+'',240,380,90,'#e8413c','center','#fff');text('Paddle durch die Tore!',240,450,24,'#14304a','center','#fff')}
  if(state==='done'){const me=time+pen;panel('Im Ziel!',[me.toFixed(1)+' Sekunden','Strafzeit '+pen+' s',nrec?'★ Neuer Rekord! ★':'Rekord '+save.best[bkey('kajak')].toFixed(1)+' s'],[['Nochmal',()=>launch('kajak')],['Karte',toMap]])}}}}

/* ---------- 2. karate with Mira ---------- */
const BELTS=[['Weiss','#fff'],['Gelb','#ffd23f'],['Orange','#f28c28'],['Grün','#3fa663'],['Blau','#2f7fb5'],['Braun','#7a4a2b'],['Schwarz','#222']];
function karateScene(){const MX=130,GY=560;let objs=[],t=0,spawn=1.6,score=0,lives=3,state='ready',count=2,act=null,at=0,flash='',ft=0,rec=false,speed=230,parts=[],hurt=0;
 const kinds=['low','high','board'],NEED={low:'jump',high:'duck',board:'hit'};
 function doAct(a){if(state!=='play'||act)return;act=a;at=0;beep(a==='hit'?700:a==='jump'?500:300,.08,'triangle')}
 const dur={jump:.62,duck:.55,hit:.32};
 return{_s:()=>({objs,score,lives,state}),key(k){if(k==='ArrowUp'||k===' ')doAct('jump');if(k==='ArrowDown')doAct('duck');if(k==='ArrowRight'||k==='Enter')doAct('hit')},
 draw(dt){t+=dt;
  if(state==='ready'){count-=dt;if(count<=0)state='play'}
  if(act){at+=dt;if(at>dur[act])act=null}
  hurt=Math.max(0,hurt-dt);
  if(state==='play'){spawn-=dt;if(spawn<=0){const k=kinds[R()*3|0];objs.push({k,x:W+40,done:false});spawn=Math.max(.55,1.5-score*.03)*(0.8+R()*.5)}
   speed=230+score*7;
   for(const o of objs){o.x-=speed*dt;
    if(!o.done&&o.x<MX+30){o.done=true;if(act===NEED[o.k]){score++;o.ok=true;beep(880,.07);if(o.k==='board'){for(let i=0;i<8;i++)parts.push({x:o.x,y:GY-80,vx:rnd(60,260),vy:rnd(-300,-80),r:rnd(0,6),c:'#c98d55'});flash='Hiya!';ft=.6}
      if(score%10===0&&score/10<BELTS.length){flash=BELTS[score/10|0][0]+'er Gurt!';ft=1.4;fanfare()}}
     else{lives--;hurt=.6;o.bad=true;beep(120,.3,'sawtooth');flash=o.k==='low'?'Springen!':o.k==='high'?'Ducken!':'Schlagen!';ft=1;if(lives<=0){state='over';rec=record('karate',score,true);sad();result(score,false,score+' Punkte')}}}}
   objs=objs.filter(o=>o.x>-80)}
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=900*dt}parts=parts.filter(p=>p.y<H);
  // dojo
  g.fillStyle='#f3e3c3';g.fillRect(0,0,W,H);for(let i=0;i<6;i++){rr(i*84-10,90,70,140,2,'#fff8e8','#8a5428',3);line(i*84+25,90,i*84+25,230,'#c9a878',1.5);line(i*84-10,160,i*84+60,160,'#c9a878',1.5)}
  rr(150,250,180,46,6,'#fff','#8a5428',3);text('空手道',240,274,26,'#e8413c');
  g.fillStyle='#c9e3a8';g.fillRect(0,GY,W,H);for(let i=0;i<8;i++)rr(i*62,GY,60,160,2,i%2?'#bfdc96':'#cbe7a6','#9cba78',2);
  const belt=BELTS[Math.min(BELTS.length-1,score/10|0)];
  // Mira
  let y=GY,sq=1;if(act==='jump'){const f=at/dur.jump;y=GY-Math.sin(f*Math.PI)*120}
  g.save();if(hurt>0)g.globalAlpha=.5+Math.sin(hurt*40)*.4;
  if(act==='duck'){g.save();g.translate(MX,GY);g.scale(1,.62);kid(save.who,0,0,.9,0,belt[1]);g.restore()}
  else if(act==='hit'){kid(save.who,MX,y,.9,0,belt[1]);g.save();g.translate(MX,y);g.scale(.9,.9);line(10,-48,62,-62,INK,13);line(10,-48,62,-62,'#fafafa',8);circ(64,-62,6,SKIN,INK,2);g.restore();text('Hiya!',MX+70,y-150,22,'#e8413c','center','#fff')}
  else kid(save.who,MX,y,.9,act==='jump'?0:Math.sin(t*3)*.2,belt[1]);
  g.restore();
  for(const o of objs){if(o.ok&&o.k==='board')continue;g.save();g.translate(o.x,0);if(o.ok)g.globalAlpha=.4;
   if(o.k==='low'){g.save();g.translate(0,GY-22);g.rotate(-t*6);circ(0,0,22,'#e8413c',INK,3);line(-22,0,22,0,'#fff',4);line(0,-22,0,22,'#fff',4);g.restore()}
   else if(o.k==='high'){line(0,0,0,GY-150,'#555',2);rr(-18,GY-150,36,58,14,'#2f7fb5',INK,3);line(-14,GY-120,14,GY-120,'#fff',3)}
   else{rr(-8,GY-112,16,70,3,'#c98d55',INK,3);for(let i=0;i<3;i++)line(-5,GY-100+i*22,5,GY-96+i*22,'#8a5428',2)}
   g.restore()}
  for(const p of parts)rr(p.x,p.y,10,22,2,p.c,INK,1.5);
  topbar('Karate mit '+WHO[save.who].name,'Punkte '+score);for(let i=0;i<3;i++)text(i<lives?'♥':'♡',30+i*26,75,24,'#e8413c','center','#fff');
  rr(320,62,150,26,8,'#fff',INK,2);rr(326,68,30,14,3,belt[1],INK,1.5);text(belt[0]+'er Gurt',412,76,14,'#14304a');
  if(state!=='over'){hold('▲ Springen',12,630,146,70,'ArrowUp','#2f9e44',20);hold('▼ Ducken',167,630,146,70,'ArrowDown','#2f7fb5',20);hold('Schlag! ▶',322,630,146,70,'ArrowRight','#e8413c',20)}
  if(ft>0){ft-=dt;text(flash,300,330,30,'#e8413c','center','#fff')}
  if(state==='ready'){text('Ball rollt: springen',240,360,22,'#14304a');text('Sandsack: ducken',240,392,22,'#14304a');text('Brett: Schlag!',240,424,22,'#14304a')}
  if(state==='over')panel('Osu!',[score+' Punkte',belt[0]+'er Gurt',rec?'★ Neuer Rekord! ★':'Rekord '+save.best[bkey('karate')]],[['Nochmal',()=>launch('karate')],['Karte',toMap]])}}}
