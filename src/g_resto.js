const rect=(x,y,w,h,ch)=>({r:[x,y,w,h,ch||0]}),pts=(...v)=>({p:v});
function stroke(a,c,w){g.beginPath();a.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()}
// every food: collision parts (around 0,0) and its drawing
const DISH=[
 {name:'Glace',parts:[pts([-12,-6],[12,-6],[0,30]),rect(0,-20,34,30,12)],draw(){poly([[-14,-6],[14,-6],[0,32]],'#e0a35a',INK,2.5);stroke([[-8,2],[6,14]],'#a8692a',2);stroke([[8,2],[-4,18]],'#a8692a',2);circ(-6,-16,12,'#ff9fc0',INK,2);circ(8,-18,12,'#f6e7c1',INK,2);circ(1,-28,10,'#7a4a2b',INK,2)}},
 {name:'Wassermelone',parts:[pts([-46,-14],[46,-14],[30,10],[0,18],[-30,10])],draw(){g.beginPath();g.moveTo(-46,-14);g.lineTo(46,-14);g.quadraticCurveTo(40,18,0,18);g.quadraticCurveTo(-40,18,-46,-14);g.closePath();g.fillStyle='#3a9c55';g.fill();g.strokeStyle=INK;g.lineWidth=2.5;g.stroke();g.beginPath();g.moveTo(-40,-14);g.lineTo(40,-14);g.quadraticCurveTo(34,12,0,12);g.quadraticCurveTo(-34,12,-40,-14);g.fillStyle='#ef4f5e';g.fill();for(const[x,y]of[[-20,-6],[-6,0],[10,-6],[24,-2],[2,-10]])ell(x,y,2,3,INK)}},
 {name:'Burger',parts:[rect(0,0,80,44,14)],draw(){g.beginPath();g.ellipse(0,-6,40,16,0,Math.PI,0);g.fillStyle='#d9953f';g.fill();g.strokeStyle=INK;g.lineWidth=2.5;g.stroke();rr(-42,-8,84,8,4,'#5aa83a',INK,1.5);rr(-38,0,76,10,4,'#6b3a1e',INK,1.5);rr(-40,8,80,6,2,'#ffd23f');rr(-38,12,76,10,5,'#d9953f',INK,2);for(const x of[-18,0,16])ell(x,-14,2,1.2,'#fff3c4')}},
 {name:'Bratwurst',parts:[rect(0,0,116,28,13)],draw(){rr(-58,-14,116,28,14,'#b4552b',INK,2.5);stroke([[-46,-7],[0,-10],[46,-7]],'#e39a63',4);for(let x=-32;x<=32;x+=21)stroke([[x-5,8],[x+5,-4]],'#5e2410',4);for(const s of[-1,1])stroke([[s*58,0],[s*66,0]],INK,3)}},
 {name:'Rösti',parts:[rect(0,0,96,30,10)],draw(){rr(-48,-15,96,30,11,'#e2a23a',INK,2.5);for(let i=0;i<26;i++){const x=-42+(i*37)%84,y=-10+(i*13)%21;stroke([[x-6,y],[x+6,y+(i%3)-1]],i%2?'#ffd873':'#a5661c',2)}g.beginPath();g.ellipse(4,-14,24,7,0,Math.PI,0);g.fillStyle='#fff';g.fill();circ(4,-18,7,'#ffc21c',INK,1)}},
 {name:'Baguette',parts:[rect(0,0,150,26,13)],draw(){rr(-75,-13,150,26,13,'#d9953f',INK,2.5);for(let x=-48;x<=48;x+=24){g.beginPath();g.ellipse(x,-2,12,4.5,-.6,0,7);g.fillStyle='#f6dca6';g.fill();g.strokeStyle='#9a5f1f';g.lineWidth=1.5;g.stroke()}}},
 {name:'Gipfeli',parts:[pts([-52,22],[-30,22],[-18,-8],[-34,-12]),rect(0,-10,48,24,6),pts([30,22],[52,22],[34,-12],[18,-8])],draw(){g.beginPath();g.moveTo(-52,22);g.quadraticCurveTo(-40,-22,0,-23);g.quadraticCurveTo(40,-22,52,22);g.lineTo(30,22);g.quadraticCurveTo(20,0,0,2);g.quadraticCurveTo(-20,0,-30,22);g.closePath();g.fillStyle='#d98a2b';g.fill();g.strokeStyle=INK;g.lineWidth=2.5;g.stroke();for(const[x,a]of[[-30,-.7],[-11,-.25],[11,.25],[30,.7]])stroke([[x-Math.sin(a)*13,-9+Math.abs(x)*.25+Math.cos(a)*11],[x+Math.sin(a)*13,-9+Math.abs(x)*.25-Math.cos(a)*11]],'#8a4d12',3);stroke([[-28,-12],[0,-18],[28,-12]],'#ffc96b',3)}},
 {name:'Sirup',parts:[pts([-18,-34],[18,-34],[14,34],[-14,34])],draw(){poly([[-18,-34],[18,-34],[14,34],[-14,34]],'rgba(230,245,255,.85)',INK,2.5);poly([[-16,-18],[16,-18],[13,31],[-13,31]],'#e8413c');for(const[x,y]of[[-6,4],[5,16],[2,-8],[-4,22]])circ(x,y,2.5,'rgba(255,255,255,.8)');stroke([[4,8],[14,-46]],'#e8413c',5);stroke([[-12,-28],[-10,26]],'rgba(255,255,255,.7)',3)}},
 {name:'Pommes',parts:[pts([-28,-2],[28,-2],[19,36],[-19,36]),rect(0,-18,46,32,2)],draw(){for(let i=0;i<7;i++){const x=-22+i*7.3,h=30+(i*7)%12;g.save();g.translate(x,4);g.rotate((i-3)*.05);rr(-3.5,-h-6+(i%2)*3,7,h+6,2,i%2?'#ffd84a':'#f5c02c',INK,1.2);g.restore()}poly([[-28,-2],[-14,4],[0,6],[14,4],[28,-2],[19,36],[-19,36]],'#d7261e',INK,2.5);rr(-13,14,26,10,5,'#fff')}},
 {name:'Schoggikuchen',parts:[pts([-42,22],[42,22],[42,-18],[-42,-18])],draw(){rr(-42,-18,84,40,4,'#5b3020',INK,2.5);for(const y of[-6,9])rr(-40,y,80,5,1,'#f4e3c6');rr(-43,-20,86,9,3,'#3a1a10',INK,1.5);for(const x of[-22,20]){circ(x,-24,7,'#c4122f',INK,1.5);stroke([[x,-30],[x+6,-37]],'#3c7a2a',2)}}}];
function makeDish(k){const M=Matter,opt={friction:.9,frictionStatic:2.5,restitution:0,density:.001,slop:.02};
 const parts=DISH[k].parts.map(q=>{if(q.r){const[x,y,w,h,ch]=q.r;return M.Bodies.rectangle(x,y,w,h,Object.assign({},opt,ch?{chamfer:{radius:ch}}:{}))}
  const v=q.p.map(([x,y])=>({x,y})),c=M.Vertices.centre(v);return M.Bodies.fromVertices(c.x,c.y,[v],Object.assign({},opt))});
 const body=parts.length>1?M.Body.create({parts,friction:.9,frictionStatic:2.5,restitution:0,slop:.02}):parts[0];
 // offset between the centre of mass and the drawing origin
 if(parts.length>1)body.off={x:-body.position.x,y:-body.position.y};else if(DISH[k].parts[0].r)body.off={x:0,y:0};else{const c=M.Vertices.centre(DISH[k].parts[0].p.map(([x,y])=>({x,y})));body.off={x:-c.x,y:-c.y}}
 body.k=k;return body}
function drawDish(b){g.save();g.translate(b.position.x,b.position.y);g.rotate(b.angle);g.translate(b.off.x,b.off.y);DISH[b.k].draw();g.restore()}
/* ---------- 7. restaurant at Camping Eichholz: balance the dishes ---------- */
function restoScene(){const M=Matter,GOAL=10,TY=545,HALF=195,TIP=2100;
 const queue=DISH.map((_,i)=>i).sort(()=>R()-.5);
 const engine=M.Engine.create();engine.positionIterations=12;engine.velocityIterations=8;
 const plank=M.Bodies.rectangle(240,TY+8,HALF*2,16,{isStatic:true,friction:1,frictionStatic:3,chamfer:{radius:4}});M.Composite.add(engine.world,plank);
 let food=[],n=0,x=240,rot=0,th=0,om=0,state='play',why='',phase='aim',wait=0,calm=0,drag=null,acc=0,rec=false,cur=null,t=0;
 const current=()=>{if(!cur||cur.k!==queue[n%queue.length])cur=makeDish(queue[n%queue.length]);M.Body.setAngle(cur,rot*Math.PI/4);
  const top=Math.min(TY-Math.abs(Math.sin(th))*HALF,...food.map(b=>b.bounds.min.y));
  M.Body.setPosition(cur,{x,y:cur.position.y});const half=cur.bounds.max.y-cur.position.y;M.Body.setPosition(cur,{x,y:Math.max(170,top-half-16)});return cur};
 const moment=()=>food.reduce((a,b)=>a+(b.position.y<TY+40?b.mass*(b.position.x-240):0),0);
 function lose(w){if(state!=='play')return;state='lost';why=w;wait=0;beep(120,.4,'sawtooth');rec=record('resto',n,true);result(n,false,n+' Sachen')}
 function put(){if(state!=='play'||phase!=='aim'||n>=GOAL)return;const b=current();M.Composite.add(engine.world,b);food.push(b);cur=null;phase='settle';wait=0;calm=0;beep(350,.08)}
 function move(d){if(state==='play'&&phase==='aim')x=Math.max(45,Math.min(435,x+d))}
 function turn(){if(state==='play'&&phase==='aim'){rot=(rot+1)%8;beep(700,.04)}}
 function step(h){const target=moment()/TIP*.3;om+=((target-th)*18-om*5)*h;th+=om*h;
  M.Body.setAngle(plank,th,true);M.Body.setPosition(plank,{x:240-Math.sin(th)*8,y:TY+Math.cos(th)*8},true);M.Engine.update(engine,h*1000)}
 return{
 key(k){if(k==='ArrowLeft')move(-10);if(k==='ArrowRight')move(10);if(k==='ArrowUp')turn();if(k===' '||k==='Enter'||k==='ArrowDown')put()},
 down(p){if(p.y<600)drag={px:p.x,x,moved:false}},
 move(p){if(!drag)return;if(Math.abs(p.x-drag.px)>8)drag.moved=true;if(drag.moved)move(drag.x+p.x-drag.px-x)},
 up(){if(drag&&!drag.moved)turn();drag=null},
 draw(dt){t+=dt;if(state!=='play')wait+=dt;
  acc=Math.min(.1,acc+dt);for(;acc>=1/120;acc-=1/120)step(1/120);
  if(state==='play'){
   if(keys.ArrowLeft)move(-150*dt);if(keys.ArrowRight)move(150*dt);
   if(Math.abs(th)>.3)lose('Der Tisch ist gekippt!');
   const gone=food.find(b=>b.position.y>TY+75||b.position.x<-20||b.position.x>W+20);if(gone)lose(DISH[gone.k].name+' ist runtergefallen!');
   if(state==='play'&&phase==='settle'){wait+=dt;calm=food.every(b=>b.speed<.12&&b.angularSpeed<.006)&&Math.abs(om)<.02?calm+dt:0;
    if(calm>.6||wait>5){n++;phase='aim';rot=0;x=240;if(n>=GOAL){state='won';wait=0;fanfare();rec=record('resto',n,true);result(n,false,n+' Sachen')}}}}
  // camping by the Aare: trees, tents, river
  g.fillStyle='#a9dcf5';g.fillRect(0,0,W,H);g.beginPath();g.moveTo(0,360);g.bezierCurveTo(150,300,330,330,480,300);g.lineTo(480,420);g.lineTo(0,420);g.fillStyle='#7fb069';g.fill();
  g.fillStyle='#4fb0d6';g.fillRect(0,400,W,40);for(let i=0;i<8;i++){const xx=((i*70+t*25)%540)-30;stroke([[xx,415],[xx+18,412]],'rgba(255,255,255,.6)',2)}
  g.fillStyle='#9fd37a';g.fillRect(0,440,W,H);for(const[xx,c]of[[60,'#e8413c'],[400,'#ffd23f']]){poly([[xx-40,480],[xx,430],[xx+40,480]],c,INK,2);poly([[xx-8,480],[xx,452],[xx+8,480]],'#2b2b31')}tree(150,470,1.6);tree(330,465,1.4);
  for(let i=0;i<6;i++)line(30+i*84,140,72+i*84,152,'#fff',2);for(let i=0;i<7;i++){const fx=30+i*70;poly([[fx,130],[fx+20,130],[fx+10,150]],['#e8413c','#ffd23f','#2f7fb5','#2f9e44'][i%4])}
  poly([[226,TY+14],[254,TY+14],[274,612],[206,612]],'#7a4a2b',INK,3);
  g.save();g.translate(240,TY);g.rotate(th);rr(-HALF,0,HALF*2,16,5,'#c98d55',INK,3);for(let i=0;i<10;i++){g.fillStyle=i%2?'#2f7fb5':'#fff';g.fillRect(-HALF+2+i*36.6,1,36.6,6)}g.restore();
  food.forEach(drawDish);
  topbar('Restaurant Eichholz',n+' / '+GOAL);
  const aiming=state==='play'&&phase==='aim'&&n<GOAL;let pred=null;
  if(aiming){const b=current();g.setLineDash([5,7]);line(x,b.bounds.max.y+4,x,TY-4,'rgba(20,48,74,.35)',2);g.setLineDash([]);drawDish(b);pred=moment()+b.mass*(x-240);
   face(save.who,40,92,.7);text(DISH[b.k].name,240,78,22,'#14304a','center','#fff');text('Schieben, drehen, hinstellen',240,103,15,'#14304a','center','#fff')}
  const mx=v=>240+Math.max(-1.15,Math.min(1.15,v/TIP))*170;
  rr(44,620,392,16,8,'#d5231d');g.fillStyle='#e9a21c';g.fillRect(mx(-TIP),620,mx(TIP)-mx(-TIP),16);g.fillStyle='#3fa663';g.fillRect(mx(-TIP*.6),620,mx(TIP*.6)-mx(-TIP*.6),16);
  if(pred!==null)circ(mx(pred),628,8,'rgba(255,255,255,.5)',INK,2);circ(mx(moment()),628,9,'#fff',INK,3);text('Gleichgewicht',240,648,13,'#14304a');
  if(state==='play'){
   btns.push({x:12,y:662,w:76,h:50,key:'ArrowLeft'},{x:392,y:662,w:76,h:50,key:'ArrowRight'});for(const[l,bx]of[['◀',12],['▶',392]]){rr(bx,662,76,50,12,'#2f7fb5','#fff',3);text(l,bx+38,688,24)}
   button('⟳ Drehen',98,662,140,50,turn,'#2f7fb5',20);button('⬇ Stellen',248,662,134,50,put,'#e8413c',20)}
  if(state==='won'&&wait>.8)panel('En Guete!',['Alles auf dem Tisch!','Super Balance!'],[['Nochmal',()=>launch('resto')],['Karte',toMap]]);
  if(state==='lost'&&wait>1.6){const parts=why.split(' ist ');panel('Schepper!',[parts.length>1?parts[0]+' ist':why,parts[1]||'',n+' Sachen'+(rec?' ★ Rekord!':'')],[['Nochmal',()=>launch('resto')],['Karte',toMap]])}}}}
