
/* ---------- 5. hide and seek in the streets of Wabern ---------- */
function versteckScene(){const WW=900,WH=1200,HS=[[180,'Kirchstrasse'],[560,'Viktoriastrasse'],[960,'Eichholzstrasse']],VS=[[140,'Seftigenstrasse'],[470,'Gossetstrasse'],[800,'Aareweg']],SW=40;
 const HOME={x:620,y:528};const them=other(save.who);
 const streets=[...HS.map(([y])=>({x:60,y:y-SW,w:800,h:SW*2})),...VS.map(([x])=>({x:x-SW,y:60,w:SW*2,h:1080}))];
 const walk=(x,y)=>streets.some(s=>x>=s.x+10&&x<=s.x+s.w-10&&y>=s.y+10&&y<=s.y+s.h-10);
 const KINDS=['baum','hecke','auto','tonne','brunnen','velo','busch','bank'];
 const spots=[];
 HS.forEach(([y],i)=>[260,350,580,700].forEach((x,j)=>spots.push({x,y:y+(j%2?-30:30),k:KINDS[(i*4+j)%8]})));
 VS.forEach(([x],i)=>[330,760,1080].forEach((y,j)=>spots.push({x:x+((i+j)%2?-30:30),y,k:KINDS[(i*3+j+2)%8]})));
 const hide=spots.filter(s=>Math.hypot(s.x-HOME.x,s.y-HOME.y)>250)[R()*spots.filter(s=>Math.hypot(s.x-HOME.x,s.y-HOME.y)>250).length|0];
 const houses=[];
 const xs=[60,...VS.map(v=>v[0]),860],ys=[60,...HS.map(h=>h[0]),1140];
 for(let a=0;a<xs.length-1;a++)for(let b=0;b<ys.length-1;b++){const x0=xs[a]+(a?SW+16:0),x1=xs[a+1]-SW-16,y0=ys[b]+(b?SW+16:0),y1=ys[b+1]-SW-16;if(x1-x0<60||y1-y0<60)continue;
  const nx=Math.max(1,Math.floor((x1-x0)/150)),ny=Math.max(1,Math.floor((y1-y0)/150));for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const w=(x1-x0)/nx,h=(y1-y0)/ny;houses.push({x:x0+i*w+w*.18,y:y0+j*h+h*.18,w:w*.64,h:h*.64,c:['#e8d5b5','#f2e6c9','#dfc7a6','#f6efe0'][(a+b+i+j)%4],r:['#b5523a','#8a3b28','#6c6f78'][(a*2+b+i)%3]})}}
 let P={x:HOME.x,y:HOME.y+40},O=null,state='count',time=-3,t=0,tgt=null,checked=new Set(),msg='',mt=0,rec=false,giggle=0;
 const route=()=>{const s=hide,pts=[];let x=s.x,y=s.y;const nearH=HS.find(([hy])=>Math.abs(hy-y)<50),nearV=VS.find(([vx])=>Math.abs(vx-x)<50);
  if(nearV&&!nearH){x=nearV[0];pts.push({x,y})}else{y=nearH[0];pts.push({x,y});if(y!==560){x=VS.reduce((b,[v])=>Math.abs(v-x)<Math.abs(b-x)?v:b,VS[0][0]);pts.push({x,y})}}
  if(y!==560){pts.push({x,y:560})}pts.push({x:HOME.x,y:560});pts.push({x:HOME.x,y:HOME.y});return pts};
 const say=s=>{msg=s;mt=1.4};
 const cam=()=>({x:Math.max(0,Math.min(WW-W,P.x-W/2)),y:Math.max(0,Math.min(WH-(H-52),P.y-380))-52});
 function drawSpot(s,found){const{x,y,k}=s;const wig=(s===hide&&state==='seek'&&giggle>0)?Math.sin(t*40)*3:0;g.save();g.translate(x+wig,y);
  const peek=s===hide&&(state!=='seek'||found);if(peek&&state!=='seek'){}else if(s===hide&&state==='seek'&&Math.hypot(P.x-x,P.y-y)<110)face(them,14,-22,.3);
  if(k==='baum')tree(0,18,1.3);else if(k==='hecke'){rr(-30,-14,60,28,12,'#3a8a46','#245a2e',2);for(let i=-20;i<=20;i+=12)circ(i,-12,7,'#4aa055')}
  else if(k==='auto')car(-28,-14,56,28,'#3b82c4');else if(k==='tonne'){rr(-12,-16,24,30,4,'#2f9e44',INK,2);rr(-14,-20,28,7,3,'#237a33',INK,2)}
  else if(k==='brunnen'){ell(0,4,24,14,'#9aa4ad',INK,2);ell(0,2,18,9,'#6ec6ea');rr(-4,-22,8,24,2,'#9aa4ad',INK,1.5);stroke([[2,-20],[10,-12],[12,0]],'#6ec6ea',2)}
  else if(k==='velo'){circ(-14,6,10,null,INK,3);circ(14,6,10,null,INK,3);stroke([[-14,6],[-2,-8],[14,6],[4,-10],[-2,-8]],'#e8413c',3)}
  else if(k==='busch'){circ(-10,0,14,'#4aa055','#245a2e',2);circ(10,-2,14,'#3a8a46','#245a2e',2);circ(0,-12,12,'#4aa055');for(const[a,b]of[[-8,-6],[8,2],[2,-14]])circ(a,b,2.5,'#e8413c')}
  else{rr(-26,-4,52,8,2,'#a0663a',INK,1.5);rr(-26,-14,52,6,2,'#a0663a',INK,1.5);line(-20,4,-20,12,INK,3);line(20,4,20,12,INK,3)}
  g.restore()}
 return{_s:()=>({state,hide,P,O,time}),_tp(x,y){P.x=x;P.y=y},down(p){tgt=p},move(p){tgt=p},up(){tgt=null},
 draw(dt){t+=dt;giggle=Math.max(0,giggle-dt);if(state!=='won'&&state!=='lost')time+=dt;
  if(state==='count'&&time>=0){state='seek';beep(900,.25);say('Wo ist '+WHO[them].name+'?')}
  if(state==='seek'||state==='race'){
   let dx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),dy=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);const c=cam();
   if(tgt){const wx=tgt.x+c.x,wy=tgt.y+c.y,ddx=wx-P.x,ddy=wy-P.y,d=Math.hypot(ddx,ddy);if(d>8){dx=ddx/d;dy=ddy/d}}
   const l=Math.hypot(dx,dy);if(l){const sp=210*dt;dx=dx/l*sp;dy=dy/l*sp;if(walk(P.x+dx,P.y))P.x+=dx;if(walk(P.x,P.y+dy))P.y+=dy;P.step=(P.step||0)+dt*12}
   if(state==='seek'){if(Math.random()<dt*.15&&Math.hypot(P.x-hide.x,P.y-hide.y)<300){giggle=.6;beep(900,.05,'sine');beep(1100,.05,'sine',.08)}
    for(const s of spots)if(!checked.has(s)&&Math.hypot(P.x-s.x,P.y-s.y)<38){checked.add(s);if(s===hide){state='race';O={x:s.x,y:s.y,path:route(),step:0};say('Gefunden! Schnell nach Hause!');fanfare()}else{say('Hier ist niemand …');beep(300,.08)}}}
   if(state==='race'){const q=O.path[0];if(q){const ddx=q.x-O.x,ddy=q.y-O.y,d=Math.hypot(ddx,ddy),sp=150*dt;if(d<=sp){O.x=q.x;O.y=q.y;O.path.shift()}else{O.x+=ddx/d*sp;O.y+=ddy/d*sp}O.step+=dt*12}
    if(Math.hypot(P.x-HOME.x,P.y-HOME.y)<34){state='won';rec=record('versteck',Math.round(time*10)/10);fanfare();result(time,true,time.toFixed(1)+' s')}
    else if(!O.path.length){state='lost';sad();result(1e6+time,true,'zu langsam')}}}
  const c=cam();g.save();g.translate(-c.x,-c.y);
  g.fillStyle='#9fd37a';g.fillRect(0,0,WW,WH);g.fillStyle='#4fb0d6';g.fillRect(860,0,60,WH);for(let y=0;y<WH;y+=60)stroke([[870,y+(t*30)%60],[885,y+(t*30)%60-4]],'rgba(255,255,255,.6)',2);
  for(const s of streets)rr(s.x,s.y,s.w,s.h,4,'#c9c3b8');for(const s of streets)rr(s.x+6,s.y+6,s.w-12,s.h-12,4,'#8f939a');
  for(const[x]of VS.slice(0,1)){line(x-6,60,x-6,1140,'#55595f',2);line(x+6,60,x+6,1140,'#55595f',2)}
  for(const[y,n]of HS){g.setLineDash([12,12]);line(60,y,860,y,'#fff',2);g.setLineDash([]);text(n,300,y-SW-10,13,'#5b4632','center','#fff')}
  for(const[x,n]of VS){g.save();g.translate(x+SW+10,820);g.rotate(-Math.PI/2);text(n,0,0,13,'#5b4632','center','#fff');g.restore()}
  for(const h of houses){rr(h.x+4,h.y+4,h.w,h.h,4,'rgba(0,0,0,.15)');rr(h.x,h.y,h.w,h.h,4,h.r,INK,2);line(h.x+6,h.y+h.h/2,h.x+h.w-6,h.y+h.h/2,'rgba(0,0,0,.25)',2)}
  // the chalet at Viktoriastrasse 43 (home base)
  rr(HOME.x-70,HOME.y-120,140,100,4,'#9fd37a');chalet(HOME.x,HOME.y-8,1.2);rr(HOME.x-26,HOME.y-6,52,16,4,'#fff',INK,1.5);text('Nr. 43',HOME.x,HOME.y+3,11,'#14304a');
  if(state==='race')ell(HOME.x,HOME.y+12,30+Math.sin(t*8)*4,12,null,'#ffd23f',4);
  const tr=((t*60)%1300)-100;g.save();g.translate(VS[0][0],tr);rr(-14,-50,28,100,8,'#e8413c',INK,2);rr(-10,-40,20,14,3,'#bfe3f5',INK,1.5);rr(-10,20,20,14,3,'#bfe3f5',INK,1.5);text('9',0,0,14);g.restore();
  for(const s of spots){if(checked.has(s)&&s!==hide)circ(s.x+22,s.y-22,9,'#fff',INK,1.5),text('✗',s.x+22,s.y-21,12,'#e8413c');}
  const drawO=()=>{if(O)kid(them,O.x,O.y+20,.45,O.step)};
  for(const s of spots)drawSpot(s);
  if(state==='race'||state==='lost'||state==='won')drawO();
  kid(save.who,P.x,P.y+20,.45,P.step||0);
  g.restore();
  if(state==='count'){g.fillStyle='rgba(20,48,74,.9)';g.fillRect(0,52,W,H-52);text('Augen zu!',240,220,40,'#ffd23f');text(String(Math.ceil(-time)),240,340,120);face(save.who,240,500,1.6);text(WHO[them].name+' versteckt sich …',240,610,22)}
  topbar('Versteckis','⏱ '+Math.max(0,time).toFixed(0)+' s');
  if(mt>0){mt-=dt;text(msg,240,90,22,'#e8413c','center','#fff')}
  if(state==='seek'&&time<6)text('Halte den Finger, wohin du laufen willst',240,700,15,'#14304a','center','#fff');
  if(state==='race')text('Lauf zum Chalet, Nr. 43!',240,700,18,'#e8413c','center','#fff');
  if(state==='won')panel('Angeschlagen!',['Du warst zuerst zu Hause!',time.toFixed(1)+' Sekunden',rec?'★ Neuer Rekord! ★':'Rekord '+save.best[bkey('versteck')].toFixed(1)+' s'],[['Nochmal',()=>launch('versteck')],['Karte',toMap]]);
  if(state==='lost')panel('Zu langsam!',[WHO[them].name+' war zuerst','beim Chalet und ruft:','«Eins, zwei, drei – frei!»'],[['Nochmal',()=>launch('versteck')],['Karte',toMap]],them)}}}
