
/* ---------- 10. Gurten marble run: place planks so the marble reaches the cup ---------- */
// level: start {x,y,dir}, goal cup centre {x,y}, planks available, fixed walls [x,y,w,h,angle], pegs [x,y,r]
const KLEVELS=[
 {s:[70,110,1],c:[380,590],n:2,walls:[],pegs:[]},
 {s:[410,110,-1],c:[240,330],n:3,walls:[[240,375,120,14,0],[120,520,200,14,.2],[360,560,200,14,-.2]],pegs:[[240,200,10]]},
 {s:[410,110,-1],c:[90,590],n:3,walls:[[240,470,18,300,0]],pegs:[]},
 {s:[70,110,1],c:[400,590],n:3,walls:[],pegs:[[170,330,9],[230,370,9],[290,330,9],[350,370,9],[200,430,9],[260,470,9],[320,430,9]]},
 {s:[240,100,1],c:[410,590],n:3,walls:[[410,460,110,14,0],[150,560,14,140,0]],pegs:[]},
 // levels 6-14: harder, in rising order (each checked with the real physics: solvable with 1-2 planks, rare by chance)
 {s:[240,100,1],c:[60,600],n:3,walls:[[300,500,14,200,0]],pegs:[[150,260,9],[250,260,9],[350,260,9],[100,330,9],[200,330,9],[300,330,9],[400,330,9],[150,400,9],[250,400,9],[350,400,9]]},
 {s:[70,110,1],c:[420,600],n:3,walls:[[240,420,14,230,0]],pegs:[[120,300,9],[180,360,9]]},
 {s:[240,100,1],c:[420,330],n:3,walls:[[330,400,14,180,0],[120,380,200,14,.15],[360,540,160,14,0],[420,250,100,14,0]],pegs:[[200,230,9],[280,260,9],[160,300,9],[360,250,9]]},
 {s:[70,110,1],c:[60,420],n:3,walls:[[110,320,110,14,0],[200,430,14,200,0],[330,470,14,240,0]],pegs:[[140,200,9],[260,250,9]]},
 {s:[410,110,-1],c:[420,600],n:3,walls:[[300,300,14,200,0],[420,470,110,14,0],[160,420,200,14,-.1]],pegs:[[360,200,9],[230,230,9],[120,300,9]]},
 {s:[240,100,1],c:[60,600],n:3,walls:[[240,300,14,200,0],[130,500,14,180,0],[350,420,160,14,.12]],pegs:[[180,200,9],[300,200,9],[240,520,10]]},
 {s:[410,110,-1],c:[240,570],n:3,walls:[[240,470,170,14,0],[240,330,14,100,0]],pegs:[[330,230,10]]},
 {s:[70,110,1],c:[100,590],n:3,walls:[[200,330,330,14,0]],pegs:[]},
 {s:[410,110,-1],c:[70,400],n:3,walls:[[240,330,14,150,0],[90,300,120,14,0]],pegs:[]}];
function marble(x,y,r){circ(x,y,r,'#3a7bd5',INK,2);circ(x-r*.35,y-r*.35,r*.35,'rgba(255,255,255,.75)');circ(x+r*.2,y+r*.3,r*.25,'#e8413c')}
function kugelScene(){const M=Matter,PL=110,PH=12,MR=11,BAR=640;
 let lv=0,planks=[],sel=null,drag=null,mode='edit',eng=null,ball=null,rt=0,calm=0,tries=0,lvTries=0,stars=[],t=0,flash='',ft=0,done=false,rec=false,acc=0;
 const L=()=>KLEVELS[lv];
 function reset(){planks=[];sel=null;mode='edit';lvTries=0}
 function run(){if(mode!=='edit')return;tries++;lvTries++;mode='run';rt=0;calm=0;acc=0;
  eng=M.Engine.create();const opt={isStatic:true,friction:.02,restitution:.25};const add=b=>M.Composite.add(eng.world,b);
  for(const p of planks)add(M.Bodies.rectangle(p.x,p.y,PL,PH,Object.assign({angle:p.a},opt)));
  for(const[x,y,w,h,a]of L().walls)add(M.Bodies.rectangle(x,y,w,h,Object.assign({angle:a},opt)));
  for(const[x,y,r]of L().pegs)add(M.Bodies.circle(x,y,r,opt));
  const[cx,cy]=L().c;add(M.Bodies.rectangle(cx,cy+22,76,10,opt));add(M.Bodies.rectangle(cx-36,cy,8,52,opt));add(M.Bodies.rectangle(cx+36,cy,8,52,opt));
  const[sx,sy,dir]=L().s;add(M.Bodies.rectangle(sx-dir*14,sy+MR+6,70,8,Object.assign({angle:dir*.25},opt)));
  ball=M.Bodies.circle(sx,sy,MR,{friction:.005,frictionAir:.002,restitution:.35,density:.004});M.Body.setVelocity(ball,{x:dir*1.6,y:0});add(ball);beep(600,.06,'triangle')}
 function stop(ok){if(ok){stars[lv]=lvTries<=1?3:lvTries<=3?2:1;fanfare();flash='Treffer!';ft=1.3;mode='hit';rt=0}else{mode='edit';flash='Daneben! Nochmal';ft=1.2;beep(160,.25,'sawtooth')}}
 const hitPlank=p=>planks.findLast(q=>{const dx=p.x-q.x,dy=p.y-q.y,c=Math.cos(-q.a),s=Math.sin(-q.a),lx=dx*c-dy*s,ly=dx*s+dy*c;return Math.abs(lx)<PL/2+8&&Math.abs(ly)<PH/2+14});
 return{
 down(p){if(mode!=='edit')return;const q=hitPlank(p);if(q){sel=q;drag={q,ox:q.x-p.x,oy:q.y-p.y,moved:false,sx:p.x,sy:p.y};return}
  if(p.y>BAR&&p.x<200&&planks.length<L().n){const n={x:p.x,y:p.y-40,a:.3};planks.push(n);sel=n;drag={q:n,ox:0,oy:-40,moved:true,sx:p.x,sy:p.y}}},
 move(p){if(!drag)return;if(Math.hypot(p.x-drag.sx,p.y-drag.sy)>6)drag.moved=true;if(drag.moved){drag.q.x=Math.max(20,Math.min(460,p.x+drag.ox));drag.q.y=Math.max(70,p.y+drag.oy)}},
 up(){if(!drag)return;const q=drag.q;if(!drag.moved){q.a=Math.round((q.a+Math.PI/12)/(Math.PI/12))*(Math.PI/12);if(q.a>Math.PI/2)q.a-=Math.PI;beep(700,.04)}else if(q.y>BAR-10){planks=planks.filter(o=>o!==q);sel=null;beep(300,.05)}drag=null},
 key(k){if(k===' '||k==='Enter')run();if(sel&&mode==='edit'){if(k==='ArrowLeft')sel.a-=Math.PI/12;if(k==='ArrowRight')sel.a+=Math.PI/12}},
 _s:()=>({lv,mode,tries,planks,done}),_set(ps){planks=ps.map(p=>({...p}))},
 draw(dt){t+=dt;
  if(mode==='run'){acc=Math.min(.1,acc+dt);for(;acc>=1/120;acc-=1/120)M.Engine.update(eng,1000/120);rt+=dt;
   const[cx,cy]=L().c,b=ball.position;
   if(Math.abs(b.x-cx)<30&&b.y>cy-26&&b.y<cy+20){calm=ball.speed<1.2?calm+dt:0;if(calm>.35)stop(true)}
   else if(b.y>H+30||b.x<-40||b.x>W+40||rt>12)stop(false)}
  if(mode==='hit'){rt+=dt;if(rt>1.4){if(lv<KLEVELS.length-1){lv++;reset()}else if(!done){done=true;rec=record('kugel',tries);result(tries,true,tries+' Versuche')}}}
  // Gurten: sky, Alps, meadow, wooden frame of the marble run
  g.fillStyle='#a9dcf5';g.fillRect(0,0,W,H);poly([[0,230],[60,170],[110,210],[170,150],[230,205],[300,140],[360,200],[420,160],[480,210],[480,260],[0,260]],'#c4d3e3');for(const[x,y]of[[60,170],[170,150],[300,140],[420,160]])poly([[x-16,y+16],[x,y],[x+16,y+16]],'#fff');
  g.fillStyle='#9fd37a';g.fillRect(0,250,W,H);for(const x of[20,460])pine(x,640,1.4);
  for(const x of[40,440]){rr(x-6,70,12,560,3,'#b98048',INK,1.5)}rr(40,66,400,10,3,'#b98048',INK,1.5);
  const[sx,sy,dir]=L().s,[cx,cy]=L().c;
  // start chute and cup
  g.save();g.translate(sx-dir*14,sy+MR+6);g.rotate(dir*.25);rr(-35,-4,70,8,3,'#8a5428',INK,1.5);g.restore();
  rr(cx-40,cy-26,8,52,2,'#c98d55',INK,1.5);rr(cx+32,cy-26,8,52,2,'#c98d55',INK,1.5);rr(cx-38,cy+17,76,10,2,'#c98d55',INK,1.5);ell(cx,cy+5,26,12,'rgba(255,210,63,.35)');text('ZIEL',cx,cy-38,14,'#e8413c','center','#fff');
  for(const[x,y,w,h,a]of L().walls){g.save();g.translate(x,y);g.rotate(a);rr(-w/2,-h/2,w,h,3,'#7a8794',INK,2);g.restore()}
  for(const[x,y,r]of L().pegs)circ(x,y,r,'#e8413c',INK,2);
  for(const p of planks){g.save();g.translate(p.x,p.y);g.rotate(p.a);rr(-PL/2,-PH/2,PL,PH,4,p===sel&&mode==='edit'?'#ffd23f':'#d9953f',INK,2);for(let i=-40;i<=40;i+=20)line(i,-3,i+8,-3,'rgba(90,50,20,.4)',2);g.restore()}
  if(mode==='run'||mode==='hit')marble(ball.position.x,ball.position.y,MR);else marble(sx,sy,MR);
  // toolbar
  rr(0,BAR,W,H-BAR,0,'#5b3a1e');
  const left=L().n-planks.length;rr(12,BAR+10,180,62,10,left?'#c98d55':'#8a6a4a','#fff',2);g.save();g.translate(70,BAR+40);g.rotate(.3);rr(-36,-6,72,12,4,'#d9953f',INK,2);g.restore();text('× '+left,150,BAR+41,22);
  if(mode==='edit')button('Los! ▶',300,BAR+12,168,58,run,'#e8413c',24);
  if(mode==='edit'&&planks.length)button('⟲',204,BAR+12,86,58,()=>{planks=[];sel=null},'#2f7fb5',26);
  topbar('Kugelbahn Gurten','Level '+(lv+1)+'/'+KLEVELS.length);
  text('Versuche '+tries,240,108,14,'#14304a','center','#fff');
  if(mode==='edit'&&lv===0&&!planks.length&&tries===0){bubble('Zieh ein Brett aus der Kiste unten. Tippen dreht es. Zurück in die Kiste = weg.',150,420,300,15,null)}
  kid(save.who,445,BAR-2,.42,mode==='hit'?t*10:0);
  if(ft>0){ft-=dt;text(flash,240,150,28,'#e8413c','center','#fff')}
  if(done)panel('Super Bahn!',['Alle '+KLEVELS.length+' Level geschafft','in '+tries+' Versuchen','★ '+stars.reduce((a,b)=>a+b,0)+' von '+KLEVELS.length*3+(rec?' · Rekord!':'')],[['Nochmal',()=>launch('kugel')],['Karte',toMap]])}}}
