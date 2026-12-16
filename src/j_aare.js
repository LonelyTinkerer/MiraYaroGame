
/* ---------- 11. Aare-Überfahrt: Frogger on the Aare, over the joggers' path and the river to the Dählhölzli zoo ---------- */
// per level: 5 river lanes (rows 1-5) and 3 jogger lanes (rows 7-9): [dir, speed in tiles/s, pattern]
// pattern items: M=Luftmatratze, B=leeres Boot, O=besetztes Boot (nicht draufspringen!), R=Jogger; 2nd value = gap after it
const ALEVELS=[
 {name:'Sonntagsspaziergang',time:45,
  river:[[1,1.2,[['M',1],['O',1],['B',1],['M',1]]],[-1,.9,[['B',1],['M',1],['M',1],['O',2]]],[1,1.5,[['M',1],['M',1],['O',1],['M',1.5]]],[-1,1,[['B',1],['O',1],['B',1.5],['M',1]]],[1,1.3,[['M',1],['B',1],['O',1],['M',1]]]],
  run:[[-1,1.6,[['R',2.6],['R',1.6],['R',3.4]]],[1,2.3,[['R',3.2],['R',2.2]]],[-1,1.9,[['R',1.9],['R',3.8],['R',2.4]]]]},
 {name:'Eichholz-Stosszeit',time:42,
  river:[[1,1.5,[['M',1],['O',1],['B',1],['O',1],['M',1]]],[-1,1.2,[['B',1],['M',1],['O',1],['M',2]]],[1,1.8,[['M',1.2],['O',1],['M',1],['O',1],['M',1]]],[-1,1.3,[['B',1],['O',1],['B',1.5],['O',1]]],[1,1.7,[['M',1],['B',1],['O',1.5],['M',1]]]],
  run:[[-1,2.1,[['R',1.8],['R',2.6],['R',1.4]]],[1,2.9,[['R',2.4],['R',1.8]]],[-1,2.4,[['R',1.5],['R',2.8],['R',1.8]]]]},
 {name:'Hitzewelle',time:40,
  river:[[-1,1.7,[['M',1.2],['O',1],['M',1.2],['O',1],['B',1.2]]],[1,1.4,[['M',1.5],['O',1],['M',1],['O',1.5]]],[-1,2,[['B',1.3],['O',1],['M',1.3],['O',1],['M',1.3]]],[1,1.5,[['M',1],['O',1],['M',1.5],['O',1],['M',1]]],[-1,1.9,[['B',1.3],['O',1.2],['M',1.3],['O',1]]]],
  run:[[1,2.3,[['R',1.4],['R',1.2],['R',2.4]]],[-1,3.1,[['R',1.8],['R',1.4]]],[1,2.6,[['R',1.2],['R',1.8],['R',1.2],['R',2.6]]]]},
 {name:'Hochwasser',time:38,
  river:[[1,2.2,[['M',1.4],['O',1],['M',1.4],['B',1.2],['O',1]]],[-1,1.8,[['M',1.5],['O',1.2],['B',1.2],['O',1.2]]],[1,2.5,[['B',1.4],['O',1],['M',1.5],['O',1]]],[-1,2,[['M',1.4],['O',1],['M',1.4],['O',1],['M',1.4]]],[1,2.6,[['B',1.5],['O',1.2],['M',1.5],['O',1.2]]]],
  run:[[-1,2.8,[['R',1.3],['R',1.2],['R',2.2]]],[1,3.5,[['R',1.5],['R',1.3]]],[-1,3,[['R',1.2],['R',1.6],['R',1.2],['R',2.2]]]]},
 {name:'Marzili-Marathon',time:36,
  river:[[-1,2.5,[['M',1.5],['O',1.1],['M',1.5],['O',1.1],['B',1.3]]],[1,2.2,[['M',1.6],['O',1.2],['B',1.4],['O',1.2]]],[-1,2.9,[['B',1.6],['O',1.1],['M',1.6],['O',1.1]]],[1,2.4,[['M',1.5],['O',1.1],['M',1.5],['O',1.1],['M',1.5]]],[-1,3,[['B',1.6],['O',1.2],['M',1.6],['O',1.2]]]],
  run:[[1,3.2,[['R',1.2],['R',1.1],['R',1.9]]],[-1,3.9,[['R',1.4],['R',1.1]]],[1,3.4,[['R',1.1],['R',1.4],['R',1.1],['R',1.9]]]]}];
const AMATT=['#ff8fb1','#ffd23f','#4fb0d6','#8fd860','#f28c28'],ASHIRT=['#e8413c','#f28c28','#2f9e44','#8e5cc4','#ffd23f','#2f7fb5'],AHAIR=['#4a2f1d','#c98d3a','#222'];
function aareScene(){const C=10,T=48,OY=76,SLOTS=[1,3,6,8],HOP=.11,WD={M:2,B:3,O:3,R:.7};
 let lv=1,score=0,lives=3,state='ready',ready=2,t=0,filled=SLOTS.map(()=>false),timeLeft=45,best=10,hop=null,dyingT=0,cause='',msg='',levelT=0,rec=false,lanes=[],laneOf={},sx=0;
 const P={x:4,row:10,face:1};
 const cfg=()=>ALEVELS[Math.min(lv,ALEVELS.length)-1],mult=()=>lv>ALEVELS.length?1+.1*(lv-ALEVELS.length):1;
 function mk(row,dir,speed,spec,phase){const items=[];let x=0,i=0;do{for(const[type,gap]of spec){items.push({type,x0:x,w:WD[type],k:i++});x+=WD[type]+gap}}while(x<C+6);return{row,dir,speed,len:x,items,off:phase}}
 function load(){lanes=[];cfg().river.forEach((r,i)=>lanes.push(mk(1+i,r[0],r[1],r[2],i*2.3)));cfg().run.forEach((r,i)=>lanes.push(mk(7+i,r[0],r[1],r[2],i*2)));laneOf={};lanes.forEach(l=>laneOf[l.row]=l)}
 const ipos=(l,it)=>((it.x0+l.off)%l.len+l.len)%l.len-3;
 function respawn(){P.x=4;P.row=10;hop=null;best=10;timeLeft=cfg().time;state='play'}
 function die(c){if(state!=='play')return;cause=c;lives--;state='dying';dyingT=1.1;hop=null;sad();
  msg={runner:'Autsch! Ein Jogger!',water:'Platsch! Die Aare…',boat:'Das Boot ist besetzt!',drift:'Abgetrieben…',time:'Zeit um!',fence:'Gatter zu! Such ein offenes Tor'}[c]}
 function over(){state='over';rec=record('aare',score,true);result(score,false,score+' Punkte')}
 function move(dx,dy){if(state!=='play'||hop)return;const row=P.row+dy;if(row<0||row>10)return;let x=P.x+dx;if(x<-.01||x>C-.99)return;
  if(!(row>=1&&row<=5))x=Math.round(x);if(dx)P.face=dx;hop={t:0,fx:P.x,fy:P.row,tx:x,ty:row};P.row=row;beep(520,.05,'triangle')}
 function land(){P.x=hop.tx;hop=null;if(P.row<best){best=P.row;score+=10}
  if(P.row===0){const c=Math.round(P.x),i=SLOTS.indexOf(c);if(i<0||filled[i])return die('fence');
   filled[i]=true;score+=50+Math.ceil(timeLeft)*2;fanfare();
   if(filled.every(Boolean)){score+=200;state='level';levelT=2.2}else respawn();return}
  hazards(0)}
 function hazards(dt){const r=P.row,cx=P.x+.5;
  if(r>=7&&r<=9){for(const it of laneOf[r].items){const p=ipos(laneOf[r],it);if(Math.abs(p+it.w/2-cx)<it.w/2+.3)return die('runner')}}
  else if(r>=1&&r<=5){const l=laneOf[r];let hit=null,px=0;for(const it of l.items){px=ipos(l,it);if(cx>=px-.12&&cx<=px+it.w+.12){hit=it;break}}
   if(!hit)return die('water');if(hit.type==='O')return die('boat');
   P.x+=l.dir*l.speed*mult()*dt;if(P.x<-.45||P.x>C-.55)die('drift')}}
 function again(){load();lives=3;score=0;lv=1;filled=SLOTS.map(()=>false);state='ready';ready=2;respawn();state='ready'}
 load();
 return{key(k){const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[k];if(m)move(...m);if(k===' '&&state==='play')move(0,-1)},
 up(p,dx,dy){if(Math.hypot(dx,dy)<18)return move(0,-1);Math.abs(dx)>Math.abs(dy)?move(Math.sign(dx),0):move(0,Math.sign(dy))},
 draw(dt){t+=dt;
  for(const l of lanes)l.off+=l.dir*l.speed*mult()*dt;
  if(state==='ready'){ready-=dt;if(ready<=0)respawn()}
  else if(state==='play'){timeLeft-=dt;if(timeLeft<=0){timeLeft=0;die('time')}else if(hop){hop.t+=dt/HOP;if(hop.t>=1)land()}else hazards(dt)}
  else if(state==='dying'){dyingT-=dt;if(dyingT<=0){if(lives<=0)over();else respawn()}}
  else if(state==='level'){levelT-=dt;if(levelT<=0){lv++;filled=SLOTS.map(()=>false);load();ready=2;respawn();state='ready'}}
  g.fillStyle='#9fd37a';g.fillRect(0,0,W,H);
  g.save();g.translate(0,OY);
  // river
  g.fillStyle='#4fb0d6';g.fillRect(0,T,W,T*5);
  for(const l of lanes){if(l.row>5)continue;for(let i=0;i<5;i++){const x=(((i*2.9+l.off*.6+l.row*1.3)%(C+2))+C+2)%(C+2)-1,y=l.row*T+T/2+Math.sin(t*2+i+l.row)*4+((i%3)-1)*10;stroke([[x*T,y],[x*T+12,y-4],[x*T+24,y]],'rgba(255,255,255,.55)',2.5)}}
  // far bank: Tierpark Dählhölzli
  g.fillStyle='#8cc56a';g.fillRect(0,0,W,T);for(let i=0;i<C;i++)circ(i*T+24,12+(i%2)*10,15,'#2f8a4a','#1d5e31',1.5);
  SLOTS.forEach((c,i)=>{rr(c*T+3,3,T-6,T-3,6,'#bfe3a0','#8a5428',3);if(filled[i])face(save.who,c*T+T/2,T/2+3,.4);else bear(c*T+T/2,T/2+6,.9)});
  // middle bank
  g.fillStyle='#8cc56a';g.fillRect(0,6*T,W,T);line(0,6*T+36,W,6*T+36,'#d9c79a',8);for(const x of[60,190,330,440])tree(x,6*T+24,.8);
  // jogger path
  g.fillStyle='#e9d8a6';g.fillRect(0,7*T,W,T*3);g.strokeStyle='#d6c58f';g.lineWidth=2;g.setLineDash([12,12]);for(const r of[8,9]){g.beginPath();g.moveTo(0,r*T);g.lineTo(W,r*T);g.stroke()}g.setLineDash([]);
  // start bank
  g.fillStyle='#9fd37a';g.fillRect(0,10*T,W,T);tree(30,10*T+30,.9);pine(448,10*T+38,.9);rr(90,10*T+22,34,6,2,'#8a5428',INK,1.5);line(95,10*T+28,95,10*T+38,INK,3);line(119,10*T+28,119,10*T+38,INK,3);
  // lane items
  for(const l of lanes)for(const it of l.items){const p=ipos(l,it);if(p>C||p+it.w<0)continue;const cy=l.row*T+T/2;
   if(it.type==='R')runner((p+it.w/2)*T,cy+20,l.dir,it.k,t);
   else if(it.type==='M'){const x=p*T,w=it.w*T-6,c=AMATT[it.k%5];rr(x+2,cy-15,w,32,12,'rgba(0,0,0,.18)');rr(x,cy-18,w,32,12,c,INK,2.5);rr(x+5,cy-13,w-10,22,8,'rgba(255,255,255,.35)');for(let i=1;i<3;i++)line(x+w*i/3,cy-14,x+w*i/3,cy+10,INK,1.5);circ(x+w-9,cy-8,3,'#fff',INK,1.5)}
   else boat(p*T,cy,it.w*T,it.type==='O',t,it.k)}
  // the player
  let px,py;if(hop){const e=Math.min(1,hop.t);px=(hop.fx+(hop.tx-hop.fx)*e)*T+T/2;py=(hop.fy+(hop.ty-hop.fy)*e)*T+T/2-Math.sin(e*Math.PI)*12}else{px=P.x*T+T/2;py=P.row*T+T/2}
  if(state==='dying'){const k=1.1-dyingT;
   if(cause==='water'||cause==='drift'){for(let i=0;i<3;i++){const r=(k*40+i*10)%34+4;g.globalAlpha=Math.max(0,1-r/38);circ(px,py+10,r,null,'#fff',3)}g.globalAlpha=1;if(k<.45)kid(save.who,px,py+20+k*40,.35*(1-k),0)}
   else{g.save();g.translate(px,py);g.rotate(k*9);g.globalAlpha=Math.max(0,1-k*.9);kid(save.who,0,20,.35,0);g.restore();text('★',px-18,py-24-k*10,20,'#ffd23f',null,INK)}}
  else if(state!=='level')kid(save.who,px,py+20,.35,hop?performance.now()/60:0);
  g.restore();
  // hud
  topbar('Aare-Überfahrt','Punkte '+score);
  rr(0,52,W,24,0,'#1d3f5c');for(let i=0;i<3;i++)text(i<lives?'♥':'♡',20+i*22,65,18,'#e8413c');
  text('Level '+lv+' · '+cfg().name,200,65,13,'#fff');rr(352,60,118,10,5,'rgba(255,255,255,.25)');const f=Math.max(0,timeLeft/cfg().time);rr(352,60,Math.max(0,118*f),10,5,f>.3?'#54a867':'#e8413c');
  if(state==='ready'){rr(60,OY+230,360,100,18,'rgba(255,255,255,.95)','#14304a',4);text('Level '+lv,240,OY+262,28,'#e8413c');text(cfg().name,240,OY+292,20,'#14304a');text('Nicht auf besetzte Boote!',240,OY+316,14,'#c2571a')}
  if(state==='dying'){text(msg,240,OY+T*6+24,22,'#e8413c','center','#fff')}
  if(state==='level'){rr(50,OY+190,380,130,20,'rgba(255,255,255,.96)','#14304a',4);text('Dählhölzli erreicht!',240,OY+226,26,'#2f9e44');text('Alle Tore geschafft  +200',240,OY+260,18,'#14304a');text('Weiter: '+ALEVELS[Math.min(lv+1,ALEVELS.length)-1].name,240,OY+292,16,'#c2571a')}
  if(state==='over')panel('Aus der Aare gefischt!',[score+' Punkte','Level '+lv,rec?'★ Neuer Rekord! ★':'Rekord '+save.best[bkey('aare')]],[['Nochmal',()=>launch('aare')],['Karte',toMap]]);
  else{text('Wischen oder Pfeile: hüpfen',240,616,13,'#14304a','center','#fff');[['◀',-1,0],['▲',0,-1],['▼',0,1],['▶',1,0]].forEach(([a,dx,dy],i)=>button(a,12+i*116,634,108,62,()=>move(dx,dy),i%3===1?'#e8413c':'#2f7fb5',28))}}}}
function runner(x,y,dir,k,t){const sw=Math.sin(t*11+k*1.7)*7,col=ASHIRT[k%6];
 for(const s of[-1,1]){line(x+s*3,y-14,x+s*(4+sw*dir),y-1,INK,8);line(x+s*3,y-14,x+s*(4+sw*dir),y-1,'#33507a',4.5)}
 for(const s of[-1,1]){line(x+s*7,y-26,x+s*(10+sw*.5*dir),y-16,INK,7);line(x+s*7,y-26,x+s*(10+sw*.5*dir),y-16,SKIN,3.5)}
 rr(x-8,y-31,16,19,5,col,INK,2);rr(x-8,y-24,16,3,0,'#fff');
 circ(x,y-39,8,SKIN,INK,2);g.beginPath();g.arc(x,y-40,8,Math.PI,0);g.fillStyle=AHAIR[k%3];g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke();rr(x-8,y-42,16,3,1,k%2?'#fff':'#ffd23f',INK,1);circ(x+dir*3,y-38,1.4,INK)}
function boat(x,cy,w,occ,t,k){const L=w-4,X=x+2,h=17;
 const hull=(ix,iL,ih,fill,st)=>{g.beginPath();g.moveTo(ix,cy);g.quadraticCurveTo(ix+iL*.06,cy-ih,ix+iL*.3,cy-ih);g.lineTo(ix+iL*.7,cy-ih);g.quadraticCurveTo(ix+iL*.94,cy-ih,ix+iL,cy);g.quadraticCurveTo(ix+iL*.94,cy+ih,ix+iL*.7,cy+ih);g.lineTo(ix+iL*.3,cy+ih);g.quadraticCurveTo(ix+iL*.06,cy+ih,ix,cy);g.closePath();g.fillStyle=fill;g.fill();if(st){g.strokeStyle=INK;g.lineWidth=st;g.stroke()}};
 hull(X+2,L,h,'rgba(0,0,0,.18)');hull(X,L,h,occ?'#e8413c':'#c98d55',2.5);hull(X+9,L-18,h-7,occ?'#a62d28':'#a8703b');
 if(!occ){line(X+L*.38,cy-9,X+L*.38,cy+9,INK,2.5);line(X+L*.62,cy-9,X+L*.62,cy+9,INK,2.5);line(X+L*.3,cy-6,X+L*.12,cy-26,INK,4);line(X+L*.3,cy-6,X+L*.12,cy-26,'#f3e7d0',2);line(X+L*.7,cy+6,X+L*.88,cy+26,INK,4);line(X+L*.7,cy+6,X+L*.88,cy+26,'#f3e7d0',2);return}
 const b=Math.sin(t*3+k)*1.2;
 [[.33,'#2f7fb5'],[.67,'#ffd23f']].forEach(([f,c])=>{const bx=X+L*f;rr(bx-7,cy-8+b,14,16,5,c,INK,2);circ(bx,cy-12+b,6.5,SKIN,INK,2);ell(bx,cy-16+b,11,3.2,'#f6d155',INK,1.5);rr(bx-5,cy-21+b,10,6,2,'#f6d155',INK,1.5)});
 circ(X+L/2,cy,8,'#fff',INK,2);circ(X+L/2,cy,5.5,'#e8413c');rr(X+L/2-4,cy-1.5,8,3,1,'#fff')}
