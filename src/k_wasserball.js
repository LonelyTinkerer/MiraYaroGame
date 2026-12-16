
/* ---------- 12. Gelateria di Berna (Marzili): pick ice cream tower or water polo ---------- */
function gelateriaMenu(){let t=0;
 function card(y,col,title,lines,draw,fn){rr(40,y,400,200,20,'rgba(255,255,255,.94)',col,5);text(title,300,y+40,26,col);lines.forEach((l,i)=>text(l,300,y+82+i*24,15,'#14304a'));draw(110,y+100);button('Spielen ▶',220,y+136,170,48,fn,col,20);btns.push({x:40,y,w:400,h:130,fn})}
 return{draw(dt){t+=dt;
  g.fillStyle='#9fd8f5';g.fillRect(0,0,W,H);g.fillStyle='#d9ecf2';g.fillRect(0,560,W,H);rr(20,600,440,90,14,'#45c1ec','#fff',6);
  for(let i=0;i<6;i++)stroke([[40+i*72+Math.sin(t+i)*6,645],[70+i*72+Math.sin(t+i)*6,645]],'rgba(255,255,255,.6)',3);
  // the gelateria: striped awning
  rr(120,70,240,46,6,'#fff7e8',INK,2.5);for(let i=0;i<8;i++)rr(120+i*30,70,15,46,0,i%2?'#fff':'#2f9e44');rr(120,70,240,46,6,null,INK,2.5);
  text('Gelateria di Berna',240,93,22,'#e8413c','center','#fff');text('im Marzili',240,132,15,'#14304a','center','#fff');
  card(160,'#e8413c','Glace-Turm',['Staple Kugel auf Kugel,','so hoch du kannst!',save.best[bkey('glace')]!==undefined?'Rekord '+save.best[bkey('glace')]+' Kugeln':''],(x,y)=>{poly([[x-20,y+10],[x+20,y+10],[x,y+60]],'#e0a35a',INK,2.5);circ(x,y-6,18,'#ff9fc0',INK,2);circ(x-4,y-36,16,'#f6e7c1',INK,2);circ(x+2,y-62,14,'#7a4a2b',INK,2)},()=>launch('glace'));
  card(380,'#2f7fb5','Wasserball',[WHO[save.who].name+' gegen '+WHO[other(save.who)].name,'im Marzili-Bad. Wer hat zuerst 7?',save.best[bkey('pool')]!==undefined?'Bester Sieg '+poolTxt(save.best[bkey('pool')]):''],(x,y)=>{rr(x-50,y-50,100,80,14,'#39a9dc','#fff',4);circ(x,y-10,22,'#fff',INK,2.5);[['#e8413c',0],['#ffd23f',2.1],['#2f7fb5',4.2]].forEach(([c,a])=>{g.beginPath();g.moveTo(x,y-10);g.arc(x,y-10,21,a+t*2,a+t*2+1.05);g.fillStyle=c;g.fill()})},()=>launch('pool'));
  kid(save.who,420,710,.55,0);topbar('Gelateria di Berna')}}}
const poolTxt=v=>'7 : '+(7-v); // best = biggest win margin

/* ---------- water polo pong in the Marzili pool (from the Skigame) ---------- */
function poolScene(){const WIN=7,PW=96,me={x:240},op={x:240};let ball={x:240,y:370,vx:0,vy:0},sc=[0,0],wait=1.5,dir=1,tx=null,T=0,won=null,done=0,rec=false;
 function serve(){ball={x:240,y:370,vx:(RNG()-.5)*260,vy:260*dir}}
 function point(i){sc[i]++;beep(i?160:900,.2);dir=i?1:-1;wait=1.2;ball={x:240,y:370,vx:0,vy:0};
  if(sc[i]>=WIN){won=i;if(!i){fanfare();rec=record('pool',sc[0]-sc[1],true)}else sad();result(sc[0]-sc[1],false,sc[0]+' : '+sc[1])}}
 function swimmer(k,x,y){g.save();g.translate(x,y);g.beginPath();g.ellipse(0,8,PW/2,17,0,0,7);g.fillStyle=WHO[k].shirt;g.fill();g.strokeStyle=INK;g.lineWidth=3;g.stroke();g.translate(0,-10);g.scale(.62,.62);head(k);g.restore()}
 return{_s:()=>({ball,sc,won,me,op}),down(p){tx=p.x},move(p){tx=p.x},up(){tx=null},
 draw(dt){T+=dt;
  const d=keys.ArrowLeft?-1:keys.ArrowRight?1:0;if(d)me.x+=d*420*dt;else if(tx!==null)me.x+=Math.max(-600*dt,Math.min(600*dt,tx-me.x));me.x=Math.max(40+PW/2,Math.min(440-PW/2,me.x));
  const goal=ball.vy<0?ball.x+Math.sin(T*1.7)*38:240;op.x+=Math.max(-190*dt,Math.min(190*dt,goal-op.x));op.x=Math.max(88,Math.min(392,op.x));
  if(won===null){
   if(wait>0){wait-=dt;if(wait<=0)serve()}
   else{ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
    if(ball.x<58||ball.x>422){ball.x=Math.max(58,Math.min(422,ball.x));ball.vx*=-1;beep(300,.04)}
    for(const[p,y,s]of[[me,610,1],[op,130,-1]])if(s*ball.vy>0&&s*(ball.y-(y-s*26))>=0&&s*(ball.y-y)<18&&Math.abs(ball.x-p.x)<PW/2+12){
     ball.vy=-s*Math.min(620,Math.abs(ball.vy)*1.07);ball.vx=(ball.x-p.x)*6+rnd(-30,30);beep(500,.05)}
    if(ball.y>680)point(1);else if(ball.y<60)point(0)}}
  else done+=dt;
  g.fillStyle='#d9c7a8';g.fillRect(0,0,W,H);rr(30,70,420,610,26,'#39a9dc','#fff',8);
  for(let y=100;y<660;y+=36){g.beginPath();for(let x=44;x<=436;x+=14)g.lineTo(x,y+Math.sin(x/24+y+T*2.4)*5);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;g.stroke()}
  g.setLineDash([14,12]);line(40,370,440,370,'#fff',5);g.setLineDash([]);
  text(String(sc[1]),410,335,44,'#fff','center','#14304a');text(String(sc[0]),410,408,44,'#ffd23f','center','#14304a');
  swimmer(other(save.who),op.x,130);swimmer(save.who,me.x,610);
  circ(ball.x,ball.y,18,'#fff',INK,2.5);[['#e8413c',0],['#ffd23f',2.1],['#2f7fb5',4.2]].forEach(([c,a])=>{g.beginPath();g.moveTo(ball.x,ball.y);g.arc(ball.x,ball.y,17,a+T*4,a+T*4+1.05);g.fillStyle=c;g.fill()});
  topbar('Wasserball im Marzili','bis '+WIN);
  if(wait>0&&won===null&&sc[0]+sc[1]===0)text('Finger ziehen = schwimmen',240,480,20,'#fff','center','#14304a');
  if(won!==null&&done>.8)panel(won?WHO[other(save.who)].name+' gewinnt!':'Du gewinnst!',[sc[0]+' : '+sc[1],won?'Nächstes Mal klappt’s!':rec?'★ Bester Sieg! ★':'Was für ein Match!'],[['Nochmal',()=>launch('pool')],['Zurück',()=>go(gelateriaMenu())]])}}}
