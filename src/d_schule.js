
/* ---------- 3. school: mental arithmetic ---------- */
const LEVELS=[['Plus & Minus bis 20','#2f9e44'],['Plus & Minus bis 100','#2f7fb5'],['Einmaleins','#e8413c'],['Alles gemischt','#8e5cc4']];
function schuleMenu(){let t=0;return{draw(dt){t+=dt;
 g.fillStyle='#f0c87a';g.fillRect(0,0,W,H);rr(30,80,420,170,10,'#2d5a3d','#8a5428',10);
 text('Rechnen!',240,130,40,'#fff');text('10 Aufgaben – so schnell du kannst',240,180,18,'#e8f4d8');text('Falsch = 5 Sekunden extra',240,210,16,'#e8f4d8');
 LEVELS.forEach(([n,c],i)=>{const k='schule'+i,v=save.best[bkey(k)];button(n,60,280+i*86,360,66,()=>launch('schuleLv',i),c,22);text(v===undefined?'':'Rekord '+v.toFixed(1)+' s',240,280+i*86+78,13,'#5b4632')});
 kid(save.who,420,700,.6,0);topbar('Schulhaus')}}}
function task(lv){const r=(a,b)=>a+Math.floor(R()*(b-a+1));if(lv===3)lv=r(0,2);
 if(lv===0){if(R()<.5){const a=r(1,15),b=r(1,20-a);return[a+' + '+b,a+b]}const a=r(5,20),b=r(1,a);return[a+' − '+b,a-b]}
 if(lv===1){if(R()<.5){const a=r(10,80),b=r(5,100-a);return[a+' + '+b,a+b]}const a=r(20,100),b=r(5,a);return[a+' − '+b,a-b]}
 const a=r(2,10),b=r(2,10);return[a+' × '+b,a*b]}
function schuleScene(lv){let n=0,time=0,pen=0,cur,opts,state='play',shake=0,good=0,rec=false;const N=10;
 function next(){cur=task(lv);const a=cur[1],s=new Set([a]);while(s.size<4){const d=a+Math.round((R()-.5)*(a<20?8:20));if(d>=0&&d!==a)s.add(d)}opts=[...s].sort(()=>R()-.5)}
 function pick(v){if(state!=='play')return;if(v===cur[1]){n++;good=.4;beep(880,.08,'triangle');if(n>=N){state='done';rec=record('schule'+lv,Math.round((time+pen)*10)/10);fanfare();result(time+pen,true,(time+pen).toFixed(1)+' s')}else next()}else{pen+=5;shake=.4;beep(140,.25,'sawtooth')}}
 next();
 return{key(k){if('1234'.includes(k))pick(opts[+k-1])},draw(dt){if(state==='play')time+=dt;shake=Math.max(0,shake-dt);good=Math.max(0,good-dt);
  g.fillStyle='#f0c87a';g.fillRect(0,0,W,H);
  g.save();if(shake)g.translate(Math.sin(shake*60)*8,0);rr(30,80,420,250,10,'#2d5a3d','#8a5428',10);
  text('Aufgabe '+Math.min(N,n+1)+' von '+N,240,115,18,'#e8f4d8');text(cur[0]+' = ?',240,200,62,good?'#ffd23f':'#fff');g.restore();
  for(let i=0;i<N;i++)circ(60+i*40,300,10,i<n?'#ffd23f':'rgba(255,255,255,.25)');
  opts.forEach((v,i)=>button(String(v),40+(i%2)*210,370+(i/2|0)*110,190,90,()=>pick(v),['#2f7fb5','#e8413c','#2f9e44','#e8a13c'][i],40));
  kid(save.who,420,700,.6,0);face(other(save.who),60,670,.6);
  topbar(LEVELS[lv][0],'⏱ '+(time+pen).toFixed(1)+' s');
  if(state==='done')panel('Super gerechnet!',[(time+pen).toFixed(1)+' Sekunden','Strafzeit '+pen+' s',rec?'★ Neuer Rekord! ★':'Rekord '+save.best[bkey('schule'+lv)].toFixed(1)+' s'],[['Nochmal',()=>launch('schuleLv',lv)],['Karte',toMap]])}}}

/* ---------- 4. guitar: repeat the melody (Yaro) ---------- */
const STR=[['E',82.41],['A',110],['D',146.83],['G',196],['H',246.94],['e',329.63]],STRC=['#e8413c','#f28c28','#ffd23f','#2f9e44','#2f7fb5','#8e5cc4'];
const plucks={};
function pluck(i){try{audio();if(!plucks[i]){const f=STR[i][1]*2,sr=ac.sampleRate,N=Math.round(sr/f),len=sr*1.6|0,b=ac.createBuffer(1,len,sr),d=b.getChannelData(0),buf=new Float32Array(N);for(let k=0;k<N;k++)buf[k]=Math.random()*2-1;let p=0;for(let k=0;k<len;k++){const nx=(p+1)%N;d[k]=buf[p];buf[p]=(buf[p]+buf[nx])*.498;p=nx}plucks[i]=b}
 const s=ac.createBufferSource(),v=ac.createGain();s.buffer=plucks[i];v.gain.value=.5;s.connect(v);v.connect(ac.destination);s.start()}catch(e){}}
function gitarreScene(){let seq=[],i=0,phase='intro',t=0,wait=1.2,lit=-1,lt=0,rec=false,shake=0,vib=[0,0,0,0,0,0];
 const SY=k=>300+k*52;
 function add(){seq.push(R()*6|0);i=0;phase='show';wait=.9}
 function play(k){pluck(k);lit=k;lt=.35;vib[k]=1}
 function tap(k){if(phase!=='you')return;play(k);if(k===seq[i]){i++;if(i>=seq.length){phase='good';wait=1;if(seq.length%5===0)fanfare()}}else{phase='over';shake=.5;rec=record('gitarre',seq.length-1,true);result(seq.length-1,false,(seq.length-1)+' Töne');setTimeout(sad,350)}}
 return{_s:()=>({seq,phase,i}),key(k){if('123456'.includes(k))tap(+k-1)},down(p){if(p.y>SY(0)-26&&p.y<SY(5)+26)tap(Math.max(0,Math.min(5,Math.round((p.y-300)/52))))},
 draw(dt){t+=dt;lt-=dt;shake=Math.max(0,shake-dt);for(let k=0;k<6;k++)vib[k]=Math.max(0,vib[k]-dt*1.5);
  if(phase==='intro'){wait-=dt;if(wait<=0)add()}
  else if(phase==='show'){wait-=dt;if(wait<=0){if(i<seq.length){play(seq[i]);i++;wait=Math.max(.32,.7-seq.length*.02)}else{phase='you';i=0}}}
  else if(phase==='good'){wait-=dt;if(wait<=0)add()}
  // inside the chalet
  g.fillStyle='#d9a066';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=40)line(x,52,x,250,'#b98048',3);rr(330,80,110,90,4,'#bfe3f5','#7a4a2b',6);line(385,80,385,170,'#7a4a2b',4);line(330,125,440,125,'#7a4a2b',4);pine(370,165,.8);
  text('Viktoriastrasse 43',120,90,16,'#5b2f12');
  kid('yaro',100,250,.9,0);guitar(120,205,.75,-.35);
  if(save.who==='mira')face('mira',250,170,.6);
  bubble(phase==='show'?'Hör gut zu …':phase==='you'?'Jetzt du! Ton '+(i+1)+' von '+seq.length:phase==='good'?'Super! Noch ein Ton dazu …':phase==='over'?'Oh, falsche Saite!':'Bereit?',190,70,130,15,null);
  // fretboard
  g.save();if(shake)g.translate(Math.sin(shake*60)*6,0);
  rr(10,270,460,320,10,'#5a3620',INK,3);for(let f=1;f<6;f++)line(10+f*78,272,10+f*78,588,'#c8c2b6',4);for(const fx of[127,283,439])circ(fx,430,7,'#e8dcc4');
  for(let k=0;k<6;k++){const y=SY(k),a=vib[k]*4*Math.sin(t*80);if(lit===k&&lt>0)rr(12,y-22,456,44,8,STRC[k]+'88');
   g.beginPath();g.moveTo(10,y);g.quadraticCurveTo(240,y+a,470,y);g.strokeStyle='#e8e2d0';g.lineWidth=1.5+(5-k)*.7;g.stroke();
   rr(16,y-15,30,30,8,STRC[k],INK,2);text(STR[k][0],31,y+1,16)}
  g.restore();
  text(phase==='show'?'Schau und hör zu':'Tippe auf die richtige Saite',240,615,18,'#14304a');
  for(let k=0;k<seq.length&&k<20;k++)circ(240-(Math.min(seq.length,20)-1)*11+k*22,650,7,phase==='you'&&k<i?STRC[seq[k]]:'rgba(20,48,74,.25)');
  topbar('Gitarre mit Yaro','Töne '+seq.length);
  if(phase==='over'&&shake<=0)panel('Fast!',[(seq.length-1)+' Töne geschafft',rec?'★ Neuer Rekord! ★':'Rekord '+save.best[bkey('gitarre')]+' Töne'],[['Nochmal',()=>launch('gitarre')],['Karte',toMap]],'yaro')}}}
