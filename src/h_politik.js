
/* ---------- 8. Bundeshaus: convince the politician (free chocolate for all kids) ---------- */
const TALK=[ // [argument, answer] - the first option of each step is the right one; its answer leads to the next question
 [['Grüessech! Wir haben eine super Idee für die Schweiz.','Eine Idee? Schön. Aber Ideen kosten meistens Geld. Wer soll das bezahlen?'],
  ['Gratis-Schoggi, und zwar sofort!','Sofort? In Bern geht gar nichts sofort. Auf Wiedersehen!'],
  ['Sie haben aber eine komische Krawatte.','Die hat mir meine Grossmutter gestrickt! Hinaus!']],
 [['Die Schoggifabriken spenden ein bisschen. Das ist gute Werbung für sie.','Hm, Werbung mögen die Fabriken. Aber ist Schoggi nicht ungesund?'],
  ['Sie bezahlen das aus Ihrem Sackgeld!','Mein Sackgeld reicht nicht mal für mein Mittagessen.'],
  ['Wir drucken einfach mehr Geld.','Da lacht ja die Nationalbank!']],
 [['Nur ein Stück pro Woche, und dazu gibt es einen Apfel.','Ein Stück pro Woche, mit Apfel … vernünftig. Aber warum soll das Parlament Ja sagen?'],
  ['Zähneputzen wird sowieso überschätzt.','Mein Zahnarzt sieht das ganz anders.'],
  ['Schoggi ist Gemüse. Sie kommt von der Kakaobohne!','Netter Versuch. Nein.']],
 [['Schweizer Schoggi ist weltberühmt. Alle Kinder sollen sie kennen!','Stolz auf die Schweiz, das gefällt den Leuten. Aber was sagen die Eltern dazu?'],
  ['Sonst schreien wir hier ganz laut!','Im Bundeshaus schreien schon genug Leute.'],
  ['Sonst werden Sie nicht mehr gewählt!','Drohen? Das finde ich gar nicht nett.']],
 [['Wir haben 200 Unterschriften von Eltern aus Wabern gesammelt.','200 Unterschriften! Beeindruckend. Aber wie kommt die Schoggi zu den Kindern?'],
  ['Die Eltern müssen das ja nicht wissen.','Heimlichkeiten? Das gibt nur Ärger.'],
  ['Die Eltern essen sowieso alles selber.','Dann bleibt ja nichts für die Kinder übrig.']],
 [['Jeden Freitag in der Schule, nach dem Rechnen.','Am Freitag nach dem Rechnen … das motiviert! Und wie soll das Gesetz heissen?'],
  ['Mit dem Helikopter über ganz Bern abwerfen!','Schoggiregen auf dem Bundesplatz? Viel zu gefährlich.'],
  ['Mit der Post, in grossen Lastwagen.','Bis die ankommt, ist sie geschmolzen.']],
 [['Das Wabern-Schoggi-Gesetz – erfunden von Yaro und Mira!','Abgemacht! Ich bringe es morgen ins Parlament. Gratis-Schoggi für alle Kinder!'],
  ['Gesetz Nummer 12 345.','Klingt langweilig. Das liest niemand.'],
  ['Das Ich-will-Schoggi-Gesetz.','Hm, etwas gar ehrlich.']]];
function politician(x,y,happy,t){g.save();g.translate(x,y);
 rr(-46,40,92,120,22,'#2b3a55',INK,3);poly([[-14,40],[0,70],[14,40]],'#fff',INK,2);poly([[-5,46],[5,46],[8,95],[0,104],[-8,95]],'#e8413c',INK,2);for(let i=0;i<3;i++)line(-6,58+i*14,6,64+i*14,'#fff',2);
 rr(-10,26,20,18,6,'#f2c6a2',INK,2);ell(0,0,32,38,'#f2c6a2',INK,2.5);
 g.beginPath();g.arc(0,-8,33,Math.PI*1.05,-.05);g.fillStyle='#9aa0a6';g.fill();circ(-30,-4,9,'#9aa0a6');circ(30,-4,9,'#9aa0a6');
 for(const s of[-1,1]){g.strokeStyle=INK;g.lineWidth=2.5;g.beginPath();g.arc(s*13,-2,9,0,7);g.stroke();circ(s*13,-2,3,INK);line(s*6,-16,s*22,-15+(happy?-3:0),'#6c6f78',4)}line(-4,-2,4,-2,INK,2);
 ell(0,10,4,6,'#e0a888');
 if(happy){g.beginPath();g.moveTo(-14,20);g.quadraticCurveTo(0,36,14,20);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#8a3b32';g.lineWidth=2.5;g.stroke()}else line(-10,24,10,24+Math.sin(t*2)*2,'#8a3b32',3);
 stroke([[-12,16],[-4,14],[0,16],[4,14],[12,16]],'#7a7f86',4);
 g.restore()}
function politikScene(){const N=TALK.length;
 const orders=TALK.map(()=>[0,1,2].sort(()=>R()-.5));
 let step=0,phase='intro',said=null,t=0,wait=0,choc=[];
 function pick(o){if(phase!=='ask')return;said=o;phase='answer';wait=0;beep(600,.08)}
 function next(){if(phase!=='answer')return;if(said!==0){phase='lost';record('politik',step,true);sad();result(step,false,'Schritt '+(step+1)+' von '+N)}else if(step===N-1){phase='won';wait=0;record('politik',N,true);fanfare();result(N,false,'überzeugt!')}else{step++;phase='ask';said=null}}
 return{
 key(k){if(phase==='intro'&&(k===' '||k==='Enter')){phase='ask';return}if(phase==='ask'&&'123'.includes(k))pick(orders[step][+k-1]);else if(phase==='answer'&&(k===' '||k==='Enter'))next()},
 draw(dt){t+=dt;wait+=dt;
  // office in the Bundeshaus
  g.fillStyle='#e9dfc9';g.fillRect(0,0,W,H);for(let i=0;i<3;i++){rr(30+i*150,70,120,190,60,'#bfe3f5','#8a7a5a',8);line(90+i*150,80,90+i*150,258,'#8a7a5a',4)}
  rr(330,96,60,60,4,'#e8413c',INK,2);rr(353,104,14,44,1,'#fff');rr(338,119,44,14,1,'#fff');
  rr(140,90,30,40,3,'#fff',INK,1.5);bear(155,112,.7);
  g.fillStyle='#8a2b2b';g.fillRect(0,420,W,H);
  politician(330,300,phase==='won'||(phase==='answer'&&said===0),t);
  rr(170,410,310,40,6,'#7a4a2b',INK,3);rr(190,396,60,16,3,'#fff',INK,1.5);
  face('yaro',70,430,.85);face('mira',150,445,.85);
  if(phase==='won'){if(choc.length<60&&Math.random()<.5)choc.push({x:rnd(0,W),y:40,v:rnd(80,200),r:rnd(-1,1)});for(const c of choc){c.y+=c.v*dt;c.r+=dt*3;g.save();g.translate(c.x,c.y);g.rotate(c.r);rr(-12,-8,24,16,3,'#6b3a1e',INK,1.5);g.fillStyle='#e8413c';g.fillRect(-12,-8,10,16);g.restore()}}
  topbar('Bundeshaus',(step+(phase==='won'?1:0))+' / '+N);
  if(phase==='intro'){rr(30,100,420,440,22,'rgba(255,255,255,.97)','#14304a',4);text('Eure Mission',240,138,30,'#e8413c');
   ['Yaro und Mira wollen, dass alle Kinder','in der Schweiz gratis Schoggi bekommen.','','Das kann nur das Parlament beschliessen.','Überzeugt den Politiker im Bundeshaus,','dass er euer Gesetz vorschlägt!','','Wählt jedes Mal die beste Antwort.','Seid höflich und vernünftig – eine','falsche Antwort, und er schickt euch weg.','Hört gut zu: Seine Antwort verrät,','was er als Nächstes wissen will.'].forEach((l,i)=>text(l,240,180+i*25,16,'#14304a'));
   rr(170,496,140,26,8,'#6b3a1e',INK,2);g.fillStyle='#e8413c';g.fillRect(170,496,50,26);text('Gratis-Schoggi',255,509,12);
   button('Los geht’s!',140,560,200,56,()=>{phase='ask'},'#e8413c',24)}
  else if(phase==='ask'){
   const prev=step?TALK[step-1][0][1]:'Grüessech, ihr zwei! Ich habe nur fünf Minuten Zeit. Was wollt ihr?';
   bubble(prev,150,70,310,16,330);
   rr(0,520,480,200,0,'#14304a');text(WHO[save.who].name+', was sagst du?',240,540,16,'#ffd23f');
   orders[step].forEach((o,i)=>{const y=556+i*52,str=TALK[step][o][0],l=wrap(str,440,15);rr(10,y,460,46,10,'#fff','#2f7fb5',3);l.forEach((s,j)=>text(s,240,y+23+(j-(l.length-1)/2)*17,15,'#14304a'));btns.push({x:10,y,w:460,h:46,fn:()=>pick(o)})})}
  else{const a=TALK[step][said];
   bubble(a[0],14,480,320,16,save.who==='yaro'?70:150);
   if(wait>.9)bubble(a[1],150,70,310,17,330);
   if(phase==='answer'&&wait>1.4)button('Weiter',140,640,200,52,next,'#e8413c',22);
   if(phase==='lost'){text('Das war wohl nichts …',240,600,20,'#fff','center','#14304a');button('Von vorne',60,640,200,52,()=>launch('politik'),'#e8413c',22);button('Karte',280,640,140,52,toMap,'#2f7fb5',20)}
   if(phase==='won'&&wait>3.5)panel('Gratis-Schoggi!',['Das Parlament sagt Ja!','Schoggi für alle Kinder','in der ganzen Schweiz!'],[['Nochmal',()=>launch('politik')],['Karte',toMap]])}}}}

/* ---------- 9. Gelateria di Berna (Marzili): tower of ice cream scoops ---------- */
const FLAV=[['#ff9fc0','Erdbeer'],['#f6e7c1','Vanille'],['#7a4a2b','Schoggi'],['#a8e07a','Pistazie'],['#ffd23f','Mango'],['#c9a0ff','Heidelbeer'],['#fff','Stracciatella']];
function glaceScene(){const R=26,BASE=600;let stack=[],cur=null,state='play',t=0,swing=0,sp=1.6,cam=0,fall=null,wait=0,rec=false,sway=0,sv=0,flash='',ft=0;
 const newScoop=()=>{cur={c:FLAV[RNG()*FLAV.length|0],y:0}};newScoop();
 const topY=()=>BASE-30-stack.length*(R*1.5);
 const topX=()=>stack.length?stack[stack.length-1].x:240;
 function drop(){if(state!=='play'||cur.falling)return;cur.falling=true;cur.x=240+Math.sin(swing)*150;cur.vy=0;cur.y=topY()-200;beep(500,.05)}
 function check(){ // does the tower hold? centre of everything above each scoop must stay over it
  for(let i=-1;i<stack.length-1;i++){const below=i<0?240:stack[i].x,lim=i<0?R*.9:R*1.05;let sx=0,n=0;for(let j=i+1;j<stack.length;j++){sx+=stack[j].x;n++}if(Math.abs(sx/n-below)>lim)return i+1}return -1}
 return{_s:()=>({swing,n:stack.length,state,falling:!!(cur&&cur.falling)}),key(k){if(k===' '||k==='Enter'||k==='ArrowDown')drop()},down(){drop()},
 draw(dt){t+=dt;
  if(state==='play'){swing+=dt*sp;
   if(cur.falling){cur.vy+=1600*dt;cur.y+=cur.vy*dt;const ty=topY();if(cur.y>=ty){cur.y=ty;const tx0=topX(),off=cur.x-tx0;
     if(Math.abs(off)>R*1.25){state='fall';fall={i:stack.length,dir:Math.sign(off)};stack.push({x:cur.x,c:cur.c});wait=0;sad()}
     else{stack.push({x:cur.x,c:cur.c});sv+=off*.05;beep(300+stack.length*30,.08,'triangle');if(Math.abs(off)<6){flash='Perfekt!';ft=.8;stack[stack.length-1].x=tx0}
      const k=check();if(k>=0){state='fall';fall={i:k,dir:Math.sign(stack[stack.length-1].x-(k?stack[k-1].x:240))};wait=0;sad()}else{sp=Math.min(4.2,1.6+stack.length*.15);newScoop();if(stack.length%5===0){flash=stack.length+' Kugeln!';ft=1;fanfare()}}}}}}
  if(state==='fall'){wait+=dt;if(wait>1.2&&!rec){rec=true;record('glace',fall.i,true);result(fall.i,false,fall.i+' Kugeln')}}
  sv+=(-sway*6-sv*2)*dt;sway+=sv*dt;
  const want=Math.max(0,stack.length*R*1.5-240);cam+=(want-cam)*Math.min(1,dt*3);
  // Marzili: sky, Bundeshaus on the hill, pools, Aare
  g.fillStyle='#9fd8f5';g.fillRect(0,0,W,H);
  g.save();g.translate(0,cam*.3);
  g.beginPath();g.moveTo(0,300);g.bezierCurveTo(120,220,360,230,480,260);g.lineTo(480,420);g.lineTo(0,420);g.fillStyle='#7fb069';g.fill();
  rr(150,190,180,60,3,'#e9dfc9',INK,2);rr(215,160,50,34,3,'#e9dfc9',INK,2);g.beginPath();g.arc(240,160,24,Math.PI,0);g.fillStyle='#4f9a7c';g.fill();g.strokeStyle=INK;g.stroke();for(let i=0;i<7;i++)rr(160+i*24,205,12,26,2,'#8aa7c0',INK,1);
  g.fillStyle='#4fb0d6';g.fillRect(0,400,W,40);g.fillStyle='#d9ecf2';g.fillRect(0,440,W,H);rr(20,470,440,120,14,'#45c1ec','#fff',6);for(let i=0;i<6;i++)stroke([[40+i*72+Math.sin(t+i)*6,520],[70+i*72+Math.sin(t+i)*6,520]],'rgba(255,255,255,.6)',3);
  for(let i=0;i<5;i++){const x=40+i*90;rr(x,600,60,20,4,['#e8413c','#ffd23f','#2f7fb5','#2f9e44','#ff9fc0'][i],INK,1.5)}
  rr(318,436,150,30,6,'#fff7e8',INK,2);text('Gelateria di Berna',393,452,14,'#e8413c');
  g.restore();
  g.save();g.translate(0,cam);
  // cone held by the kid
  kid(save.who,120,BASE+100,.9,0);
  poly([[240-R,BASE-30],[240+R,BASE-30],[240,BASE+40]],'#e0a35a',INK,2.5);for(let i=-2;i<=2;i++){line(240+i*10-12,BASE-26,240+i*10+12,BASE+10,'#a8692a',1.5)}
  // the tower
  stack.forEach((s,i)=>{let x=s.x+sway*(i+1)*.4,y=BASE-30-i*R*1.5-R*.55;
   if(fall&&i>=fall.i){const a=Math.min(1.6,wait*wait*2)*fall.dir,px=fall.i?stack[fall.i-1].x:240,py=BASE-30-(fall.i-1)*R*1.5-R*.55,dx=x-px,dy=y-py;x=px+dx*Math.cos(a)-dy*Math.sin(a);y=py+dx*Math.sin(a)+dy*Math.cos(a)+Math.max(0,wait-.6)*wait*500}
   circ(x,y,R,s.c[0],INK,2.5);ell(x-8,y-9,7,4,'rgba(255,255,255,.5)');if(s.c[1]==='Stracciatella')for(let k=0;k<5;k++)circ(x-14+k*7,y+(k%2)*8-2,2,'#3a2414')});
  if(state==='play'){const sx=cur.falling?cur.x:240+Math.sin(swing)*150,sy=cur.falling?cur.y-R*.55:topY()-200-R*.55;
   if(!cur.falling){line(sx,sy-R-40,sx,sy-R+4,'#9aa4ad',5);ell(sx,sy-R+2,16,6,'#9aa4ad',INK,1.5)}
   circ(sx,sy,R,cur.c[0],INK,2.5);ell(sx-8,sy-9,7,4,'rgba(255,255,255,.5)')}
  g.restore();
  topbar('Gelateria di Berna','Kugeln '+stack.length);
  text(state==='play'?(cur?cur.c[1]:''):'',240,80,18,'#14304a','center','#fff');
  if(ft>0){ft-=dt;text(flash,240,130,28,'#e8413c','center','#fff')}
  if(stack.length===0&&state==='play')text('Tippen = Kugel fallen lassen',240,160,20,'#14304a','center','#fff');
  if(state==='fall'&&wait>1.8)panel('Platsch!',['Der Turm ist umgefallen!',fall.i+' Kugeln hielten',save.best[bkey('glace')]!==undefined?'Rekord '+save.best[bkey('glace')]+' Kugeln':''],[['Nochmal',()=>launch('glace')],['Zurück',()=>go(gelateriaMenu())]])}}}
