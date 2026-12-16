
/* ---------- title ---------- */
function bgWabern(t){ // sky, Gurten, Aare
 g.fillStyle='#8fd0f2';g.fillRect(0,0,W,H);
 g.beginPath();g.moveTo(-20,470);g.bezierCurveTo(80,300,250,250,520,330);g.lineTo(520,470);g.closePath();g.fillStyle='#7fb069';g.fill();
 for(const[x,y]of[[120,350],[150,335],[180,322],[210,315],[240,312]])pine(x,y,1.1);
 
 g.fillStyle='#9fd37a';g.fillRect(0,440,W,H);
 g.beginPath();g.moveTo(-20,700);g.bezierCurveTo(150,620,300,740,520,640);g.lineTo(520,760);g.lineTo(-20,760);g.closePath();g.fillStyle='#4fb0d6';g.fill();
 for(let i=0;i<8;i++){const x=(i*70+t*30)%540-30;stroke([[x,690+Math.sin(i)*10],[x+24,688+Math.sin(i)*10]],'rgba(255,255,255,.6)',3)}}
function titleScene(){let t=0;return{draw(dt){t+=dt;bgWabern(t);
 text('YARO & MIRA',240,60,48,'#ffd23f','center','#14304a');text('in Wabern',240,110,30,'#fff','center','#14304a');
 text('Wer spielt heute?',240,185,22,'#14304a','center','#fff');
 ['yaro','mira'].forEach((k,i)=>{const x=130+i*220,sel=save.who===k;rr(x-95,220,190,310,20,sel?'#fff7d1':'rgba(255,255,255,.75)',sel?'#e8413c':'#fff',sel?6:3);
  kid(k,x,475,1.6,sel?t*7:0);text(WHO[k].name,x,505,26,'#14304a');
  btns.push({x:x-95,y:220,w:190,h:310,fn(){save.who=k;persist()}})});
 button('Alleine',40,575,185,66,()=>{duo.mode=null;leave();go(mapScene())},'#2f7fb5',24);button('Zu zweit',255,575,185,66,()=>go(modeScene()),'#e8413c',24)},
 key(k){if(k==='ArrowLeft')save.who='yaro';if(k==='ArrowRight')save.who='mira';if(k==='Enter'||k===' ')go(mapScene())}}}

/* ---------- map of Wabern ---------- */
const PLACES=[
 {id:'politik',name:'Bundeshaus',x:150,y:110},
 {id:'pool',name:'Marzili',x:340,y:150},
 {id:'schule',name:'Schulhaus',x:95,y:265},
 {id:'resto',name:'Camping Eichholz',x:330,y:380},
 {id:'karate',name:'Karate-Dojo',x:95,y:410},
 {id:'glace',name:'Gelateria di Berna',x:335,y:193},
 {id:'velo',name:'Aare-Velo',x:310,y:425},
 {id:'versteck',name:'Versteckis',x:95,y:555},
 {id:'gitarre',name:'Viktoriastr. 43',x:250,y:545},
 {id:'kajak',name:'Aare-Kajak',x:395,y:575},
 {id:'kugel',name:'Gurten-Kugelbahn',x:95,y:640},
 {id:'aare',name:'Dählhölzli',x:405,y:255}];
let mapPos={x:250,y:575};
function medal(id){const v=save.best[bkey(id)];if(v===undefined)return'Noch nicht gespielt';
 return id==='kajak'?'Rekord '+v.toFixed(1)+' s':id==='karate'?'Rekord '+v+' Punkte':id==='schule'?'Rekord '+v.toFixed(1)+' s':id==='gitarre'?'Rekord '+v+' Töne':id==='versteck'?'Rekord '+v.toFixed(1)+' s':id==='velo'?'Rekord '+v+' Schoggi':id==='resto'?'Rekord '+v+' Sachen':id==='politik'?(v>=7?'Geschafft!':'Bis Schritt '+v):id==='glace'?'Rekord '+v+' Kugeln':id==='pool'?'Bester Sieg '+poolTxt(v):id==='kugel'?'Rekord '+v+' Versuche':id==='aare'?'Rekord '+v+' Punkte':''}
function riverPath(){g.beginPath();g.moveTo(430,740);g.bezierCurveTo(470,560,400,470,460,330);g.bezierCurveTo(500,220,430,140,470,40);g.lineTo(530,40);g.lineTo(530,740);g.closePath()}
function mapScene(){let target=null,t=0,me=mapPos,sent=0;duo.inGame=false;
 const to=p=>{target=p;beep(600,.05)};
 return{draw(dt){t+=dt;
  g.fillStyle='#bfe3a0';g.fillRect(0,0,W,H);
  // Bern old town at the top, behind the river bend
  g.fillStyle='#d9cdb6';g.fillRect(0,52,W,40);for(let i=0;i<14;i++){rr(i*36,58+(i%3)*4,30,30,2,'#e8dcc4',INK,1);poly([[i*36-2,60+(i%3)*4],[i*36+15,48+(i%3)*4],[i*36+32,60+(i%3)*4]],'#b5523a',INK,1)}
  // Gurten hill bottom left
  g.beginPath();g.moveTo(-10,720);g.bezierCurveTo(20,640,120,620,190,720);g.closePath();g.fillStyle='#6fa35a';g.fill();for(const[x,y]of[[40,690],[70,670],[100,668],[130,682]])pine(x,y,.8);text('Gurten',90,705,13,'#fff','center','#2b5a2a');
  // the Aare
  riverPath();g.fillStyle='#4fb0d6';g.fill();g.strokeStyle='#3b93b8';g.lineWidth=3;g.stroke();
  for(let i=0;i<10;i++){const y=(720-((t*40+i*75)%700)),x=470+Math.sin(y/70)*14;stroke([[x-6,y],[x+6,y-4]],'rgba(255,255,255,.7)',2)}
  text('Aare',452,470,14,'#fff','center','#2b6a8a');
  // bike path along the river
  g.beginPath();g.moveTo(405,740);g.bezierCurveTo(440,560,375,470,430,330);g.bezierCurveTo(470,220,400,140,440,52);g.strokeStyle='#e9d8a6';g.lineWidth=6;g.setLineDash([10,6]);g.stroke();g.setLineDash([]);
  // Seftigenstrasse with tram 9
  g.beginPath();g.moveTo(200,740);g.bezierCurveTo(190,560,220,400,190,250);g.bezierCurveTo(175,160,230,120,230,90);g.strokeStyle='#c8c2b6';g.lineWidth=14;g.stroke();g.strokeStyle='#888';g.lineWidth=1.5;g.setLineDash([6,6]);g.stroke();g.setLineDash([]);
  const tf=(t*.04)%1,ty=740-tf*650;rr(188+Math.sin(tf*6)*6,ty,22,40,6,'#e8413c',INK,2);text('9',199+Math.sin(tf*6)*6,ty+14,11);
  text('Seftigenstrasse',172,505,11,'#5b4632','center','#fff');
  // Viktoriastrasse and houses of Wabern
  stroke([[200,520],[330,515],[400,520]],'#c8c2b6',9);text('Viktoriastrasse',300,505,11,'#5b4632','center','#fff');
  const house=(x,y)=>{rr(x-9,y,18,13,2,'#e8d5b5',INK,1.2);poly([[x-12,y+1],[x,y-9],[x+12,y+1]],'#b5523a',INK,1.2)};
  for(const[x,y]of[[150,520],[150,480],[240,470],[260,630],[300,640],[230,650],[160,620],[300,480],[140,350],[240,370],[250,330],[240,220]])house(x,y);
  for(const[x,y]of[[30,330],[25,480],[40,620],[380,240],[290,210],[20,180],[400,680],[350,690]])tree(x,y,.9);
  chalet(250,546,.55);
  // Bundeshaus: dome
  rr(90,90,120,32,2,'#e9dfc9',INK,2);rr(130,72,40,22,2,'#e9dfc9',INK,2);g.beginPath();g.arc(150,72,17,Math.PI,0);g.fillStyle='#4f9a7c';g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke();line(150,55,150,46,INK,2);rr(150,44,10,6,1,'#e8413c');for(let i=0;i<6;i++)rr(98+i*18,100,8,14,1,'#8aa7c0',INK,1);
  // Marzili pools, with a water polo ball
  rr(300,118,80,36,8,'#7fd4f0','#fff',3);circ(320+Math.sin(t*2)*10,134,5,'#ff8fb1',INK,1.2);ell(355,133,8,5,'#ffd23f');circ(368,128,5,'#fff',INK,1.2);
  // Gelateria di Berna: little shop with striped awning and a big cone, right next to the Marzili pools
  g.save();g.translate(118,-262);rr(272,382,34,24,2,'#fff7e8',INK,1.5);for(let i=0;i<6;i++)rr(268+i*7,374,7,9,0,i%2?'#fff':'#2f9e44');rr(268,374,42,9,2,null,INK,1.2);rr(284,394,10,12,1,'#6b4429');poly([[312,384],[322,384],[317,402]],'#e0a35a',INK,1.2);circ(317,380,6,'#ff9fc0',INK,1.2);g.restore();
  // school
  rr(68,230,56,36,3,'#f0c87a',INK,2);poly([[62,232],[96,212],[130,232]],'#b5523a',INK,2);circ(96,224,5,'#fff',INK,1.5);for(let i=0;i<3;i++)rr(74+i*16,240,10,10,1,'#bfe3f5',INK,1);
  // Eichholz camping: tents and a restaurant
  g.save();g.translate(0,137);poly([[300,268],[314,248],[328,268]],'#e8413c',INK,1.5);poly([[338,272],[350,254],[362,272]],'#ffd23f',INK,1.5);rr(368,248,30,22,2,'#c98d55',INK,1.5);poly([[364,250],[383,238],[402,250]],'#7a3b22',INK,1.5);g.restore();
  // Tierpark Dählhölzli across the Aare: gate, bear, little boat
  rr(446,196,30,22,3,'#bfe3a0','#8a5428',2);bear(461,206,.7);rr(441,222,40,5,2,'#c98d55',INK,1.5);ell(462,255,22,7,'#c98d55',INK,2);rr(452,245,10,8,2,'#ff8fb1',INK,1.2);
  // dojo
  rr(68,380,56,30,2,'#fafafa',INK,2);poly([[60,384],[96,362],[132,384]],'#2b2b31',INK,2);text('空手',96,396,11,'#e8413c');
  // places
  PLACES.forEach(p=>{const y=p.y+30;g.font='900 15px "Trebuchet MS",sans-serif';const bw=Math.max(144,g.measureText(p.name).width+16);rr(p.x-bw/2,y,bw,40,10,'#fff','#14304a',2.5);text(p.name,p.x,y+14,15,'#14304a');text(medal(p.id),p.x,y+30,11,'#c2571a');btns.push({x:p.x-72,y:p.y-34,w:144,h:104,fn:()=>to(p)});p.bw=bw});
  PLACES.forEach(p=>btns.push({x:p.x-p.bw/2,y:p.y+30,w:p.bw,h:40,fn:()=>to(p)})); // the labels themselves win over neighbouring tap areas
  if(target){const dx=target.x-me.x,dy=target.y+26-me.y,d=Math.hypot(dx,dy),s=280*dt;if(d<=s){mapPos={x:target.x,y:target.y+26};const id=target.id;target=null;launch(id);return}me.x+=dx/d*s;me.y+=dy/d*s}
  if(duo.mode==='net'){if((sent-=dt)<=0){sent=.1;send('where',{x:me.x,y:me.y})}if(net.pos)kid(other(save.who),net.pos.x+22,net.pos.y,.5,0)}
  kid(save.who,me.x,me.y,.5,target?t*14:0);
  rr(0,0,W,52,0,'#14304a');text(duo.mode?'Zu zweit – wohin?':'Wabern – wohin?',190,27,21);button(duo.mode?'Stopp':'Spieler',390,8,82,36,()=>{leave();duo.mode=null;go(titleScene())},'#2f7fb5',16);
  text(duo.mode==='net'?'Zusammen! Tippt auf einen Ort':duo.mode==='local'?'Abwechselnd spielen: tippe auf einen Ort':'Tippe auf einen Ort',330,710,13,'#14304a','center','#fff')}}}
const GAMES={politik:politikScene,glace:glaceScene,pool:poolScene,schuleLv:schuleScene,resto:restoScene,karate:karateScene,velo:veloScene,versteck:versteckScene,gitarre:gitarreScene,kajak:kajakScene,kugel:kugelScene,aare:aareScene};
function launch(id,a){if(id==='schule')return go(schuleMenu());
 const seed=Math.random()*1e9|0;
 if(duo.mode==='net'){if(!net.host)return send('req',{game:id,args:a});net.round++;send('start',{game:id,args:a,seed})}
 if(duo.mode==='local')duo.p1=save.who;
 startGame(id,a,seed)}
function startGame(id,a,seed){R=rng(seed);Object.assign(duo,{game:id,args:a,seed,res:duo.mode==='local'&&save.who!==duo.p1?duo.res:{},counted:false,inGame:true,banner:duo.mode?2.2:0});go(GAMES[id](a))}
function toMap(){go(mapScene())}
