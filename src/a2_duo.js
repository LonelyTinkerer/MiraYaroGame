
/* ---------- playing in twos: on one device taking turns, or phone to phone (PeerJS) ---------- */
let R=Math.random; // seeded per game, so both players get the same course
const RNG=()=>R();
const duo={mode:null,game:null,args:null,seed:0,turn:0,res:{},p1:'yaro',shownAt:0,banner:0,inGame:false};
const net={peer:null,conn:null,host:false,code:'',status:'',pos:null,round:0,score:{}};
const meKey=()=>duo.mode==='net'?(net.host?'h':'g'):save.who;
function send(t,o){if(net.conn&&net.conn.open)net.conn.send(Object.assign({t,r:net.round},o||{}))}
function leave(){const p=net.peer;Object.assign(net,{peer:null,conn:null,status:'',pos:null});if(p)try{p.destroy()}catch(e){}if(duo.mode==='net')duo.mode=null}
function wire(c){net.conn=c;
 c.on('open',()=>{if(!net.host)send('hi',{who:save.who})});
 c.on('data',m=>{if(net.conn===c)onData(m)});
 c.on('close',()=>{if(net.conn===c&&duo.mode==='net'){duo.mode=null;go(lobbyScene('Verbindung verloren. Neu verbinden!'))}})}
const framed=(()=>{try{return window.self!==window.top}catch(e){return true}})();
function connect(host,code){leave();net.host=host;net.code=code;
 if(framed){net.status='Zwei Handys gehen nur auf eurer eigenen Webseite.';return}
 if(typeof Peer==='undefined'){net.status='Dieser Browser kann nicht verbinden.';return}
 net.host=host;net.code=code;net.status=host?'Warte auf das andere Handy …':'Verbinde …';
 const id='yaromira-wabern-'+code;let p;try{p=host?new Peer(id):new Peer()}catch(e){net.status='Dieser Browser kann nicht verbinden.';return}
 net.peer=p;
 p.on('open',()=>{if(!host)wire(p.connect(id,{reliable:true}))});
 p.on('connection',c=>{if(net.conn&&net.conn.open)return c.close();wire(c)});
 p.on('error',e=>{if(net.peer!==p)return;net.status=e.type==='peer-unavailable'?'Kein Spiel mit diesem Code!':e.type==='unavailable-id'?'Code besetzt, nochmal versuchen.':'Keine Verbindung. Internet prüfen.'})}
let heard=0;
setInterval(()=>{if(duo.mode!=='net')return;send('ping');if(Date.now()-heard>12000){duo.mode=null;go(lobbyScene('Verbindung verloren. Neu verbinden!'))}},2000);
document.addEventListener('visibilitychange',()=>{heard=Date.now()});
addEventListener('pagehide',()=>{if(net.peer)net.peer.destroy()});
function onData(m){heard=Date.now();
 if(m.t==='hi'){if(net.host)send('welcome',{who:save.who});return joined()}
 if(m.t==='welcome'){save.who=other(m.who==='mira'?'mira':'yaro');persist();return joined()}
 if(m.t==='req'&&net.host)return launch(m.game,m.args);
 if(m.t==='start'){net.round=m.r;return startGame(m.game,m.args,m.seed)}
 if(m.t==='where'){net.pos=m;return}
 if(m.t==='fin'&&m.r===net.round){duo.res[net.host?'g':'h']={v:m.v,label:m.label,low:m.low,who:other(save.who)};return}}
function joined(){if(duo.mode==='net')return;duo.mode='net';heard=Date.now();net.score={h:0,g:0};fanfare();go(mapScene())}

// every game calls this once when a round is over
function result(v,low,label){if(!duo.mode||!duo.inGame||duo.res[meKey()])return;
 duo.res[meKey()]={v,low,label,who:save.who};duo.shownAt=performance.now();
 if(duo.mode==='net')send('fin',{v,low,label})}
function better(a,b){if(!a||!b)return 0;if(a.v===b.v)return 0;return(a.low?a.v<b.v:a.v>b.v)?1:-1}
function drawDuo(){
 if(duo.banner>0){const who=WHO[save.who].name;g.globalAlpha=Math.min(1,duo.banner);rr(90,300,300,90,20,'rgba(255,255,255,.95)','#e8413c',4);face(save.who,140,345,.7);text(duo.mode==='local'?who+' ist dran!':'Du bist '+who,265,345,26,'#14304a');g.globalAlpha=1}
 const mine=duo.res[meKey()];if(!mine||performance.now()-duo.shownAt<1800)return;
 btns.push({x:0,y:0,w:W,h:H,fn(){}}); // block the game's own buttons
 g.fillStyle='rgba(20,48,74,.55)';g.fillRect(0,0,W,H);
 rr(40,190,400,340,22,'#fff','#14304a',4);
 if(duo.mode==='local'){const a=duo.res[duo.p1],b=duo.res[other(duo.p1)];
  if(!b){text('Jetzt ist '+WHO[other(duo.p1)].name+' dran!',240,232,26,'#e8413c');face(duo.p1,110,320,.8);text(WHO[duo.p1].name+': '+a.label,290,320,20,'#14304a');face(other(duo.p1),240,410,.9);
   button(WHO[other(duo.p1)].name+' spielt ▶',70,460,220,50,()=>{save.who=other(duo.p1);startGame(duo.game,duo.args,duo.seed)},'#e8413c',20);button('Karte',300,460,110,50,toMap,'#2f7fb5',18);return}
  const w=better(a,b);if(w)net.score[w>0?duo.p1:other(duo.p1)]=(net.score[w>0?duo.p1:other(duo.p1)]||0)+(duo.counted?0:1);duo.counted=true;
  text(w===0?'Unentschieden!':WHO[w>0?duo.p1:other(duo.p1)].name+' gewinnt!',240,232,30,'#e8413c');
  [duo.p1,other(duo.p1)].forEach((k,i)=>{const r=duo.res[k];face(k,100,300+i*80,.7);text(WHO[k].name+': '+r.label,270,300+i*80,20,'#14304a')});
  text('Siege: Yaro '+(net.score.yaro||0)+' : '+(net.score.mira||0)+' Mira',240,445,16,'#c2571a');
  button('Nochmal',70,470,165,46,()=>{const s=duo.p1;save.who=other(s);launch(duo.game,duo.args)},'#e8413c',20);button('Karte',245,470,165,46,toMap,'#2f7fb5',20);return}
 // phone to phone
 const me=mine,them=duo.res[net.host?'g':'h'],ok=n=>n?n.label:'spielt noch …';
 const w=better(me,them);if(them&&!duo.counted){if(w>0)net.score[meKey()]++;if(w<0)net.score[net.host?'g':'h']++;duo.counted=true}
 text(!them?'Warte …':w===0?'Unentschieden!':w>0?'Du gewinnst!':WHO[other(save.who)].name+' gewinnt!',240,232,30,'#e8413c');
 face(save.who,100,300,.7);text('Du: '+ok(me),270,300,20,'#14304a');face(other(save.who),100,380,.7);text(WHO[other(save.who)].name+': '+ok(them),270,380,20,'#14304a');
 text('Siege: Du '+net.score[meKey()]+' : '+net.score[net.host?'g':'h'],240,445,16,'#c2571a');
 button('Nochmal',70,470,165,46,()=>launch(duo.game,duo.args),'#e8413c',20);button('Karte',245,470,165,46,toMap,'#2f7fb5',20)}

function modeScene(){return{draw(){bgWabern(0);rr(0,0,W,52,0,'#14304a');button('Zurück',8,8,80,36,()=>go(titleScene()),'#2f7fb5',16);text('Zu zweit spielen',280,27,21);
 face('yaro',150,130,1.2);face('mira',330,130,1.2);
 rr(40,200,400,150,20,'rgba(255,255,255,.92)','#e8413c',4);text('Am gleichen Gerät',240,232,24,'#e8413c');text('Abwechselnd spielen, gleiche Strecke,',240,264,16,'#14304a');text('wer ist besser?',240,286,16,'#14304a');
 button('Los geht’s',140,300,200,42,()=>{duo.mode='local';net.score={};go(mapScene())},'#e8413c',20);
 rr(40,380,400,150,20,'rgba(255,255,255,.92)','#2f7fb5',4);text('Zwei Handys',240,412,24,'#2f7fb5');text('Jeder auf seinem Handy, gleichzeitig.',240,444,16,'#14304a');text(framed?'Geht nur auf eurer eigenen Webseite.':'Braucht Internet.',240,466,16,framed?'#e8413c':'#14304a');
 button('Verbinden',140,480,200,42,()=>go(lobbyScene()),'#2f7fb5',20)}}}
function lobbyScene(note){let typed='',mode='menu';leave();
 return{draw(){g.fillStyle='#8fd0f2';g.fillRect(0,0,W,H);rr(0,0,W,52,0,'#14304a');button('Zurück',8,8,80,36,()=>{leave();go(modeScene())},'#2f7fb5',16);text('Zwei Handys',280,27,21);
  face('yaro',150,135,1.3);face('mira',330,135,1.3);
  if(framed){rr(30,210,420,330,20,'#fff','#2f7fb5',4);text('Hier geht das leider nicht',240,245,24,'#e8413c');
   ['Diese Seite läuft in einem geschützten','Fenster. Darin dürfen sich zwei Handys','nicht direkt verbinden.','','Spielt «Am gleichen Gerät», oder öffnet','das Spiel auf eurer eigenen Webseite','(z. B. GitHub Pages). Dort erscheint','hier der Code zum Verbinden.'].forEach((l,i)=>text(l,240,290+i*26,16,'#14304a'));
   button('Am gleichen Gerät spielen',70,560,340,60,()=>{duo.mode='local';net.score={};go(mapScene())},'#e8413c',22);return}
  if(note&&mode==='menu')text(note,240,200,18,'#c0271f','center','#fff');
  if(mode==='menu'){text('Ein Handy eröffnet, das andere tritt bei',240,240,20,'#14304a');
   button('Spiel eröffnen',90,280,300,70,()=>{mode='host';connect(true,String(1000+Math.random()*9000|0))},'#e8413c',26);
   button('Mit Code beitreten',90,380,300,70,()=>{mode='join'},'#2f7fb5',26);if(net.status)text(net.status,240,500,16,'#14304a')}
  else if(mode==='host'){text('Sag den Code dem anderen Handy:',240,260,22,'#14304a');text(net.code||'',240,350,90,'#ffd23f','center','#14304a');text(net.status,240,440,18,'#14304a');if(net.status.startsWith('Keine')||net.status.startsWith('Code')||net.status.startsWith('Dieser'))button('Nochmal versuchen',110,480,260,54,()=>connect(true,String(1000+Math.random()*9000|0)),'#e8413c',20)}
  else{rr(120,210,240,66,14,'#fff','#14304a',3);text(typed.padEnd(4,'–').split('').join(' '),240,245,34,'#14304a');
   ['1','2','3','4','5','6','7','8','9','⌫','0','OK'].forEach((k,i)=>button(k,105+(i%3)*95,300+(i/3|0)*75,80,62,()=>{if(k==='⌫')typed=typed.slice(0,-1);else if(k==='OK'){if(typed.length===4)connect(false,typed)}else if(typed.length<4)typed+=k},k==='OK'?'#54a867':'#2f7fb5',26));
   text(net.status,240,625,18,'#14304a')}}}}
