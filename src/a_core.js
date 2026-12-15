"use strict";
const cv=document.getElementById('c'),g=cv.getContext('2d'),W=480,H=720;
function fit(){const s=Math.min(innerWidth/W,innerHeight/H),d=Math.min(devicePixelRatio||1,2);cv.style.width=W*s+'px';cv.style.height=H*s+'px';cv.width=Math.round(W*s*d);cv.height=Math.round(H*s*d);g.setTransform(cv.width/W,0,0,cv.height/H,0,0)}
addEventListener('resize',fit);fit();

/* ---------- storage, sound ---------- */
let save={who:'yaro',best:{}};
try{Object.assign(save,JSON.parse(localStorage.getItem('wabern')||'{}'))}catch(e){}
const persist=()=>{try{localStorage.setItem('wabern',JSON.stringify(save))}catch(e){}};
const bkey=k=>save.who+'_'+k;
function record(k,v,higher){const o=save.best[bkey(k)];if(o===undefined||(higher?v>o:v<o)){save.best[bkey(k)]=v;persist();return true}return false}
let ac;function audio(){ac=ac||new AudioContext();ac.resume();return ac}
function beep(f,d=.08,type='square',when=0){try{audio();const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.value=f;v.gain.setValueAtTime(.05,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
const fanfare=()=>[523,659,784,1047].forEach((f,i)=>beep(f,.18,'triangle',i*.12));
const sad=()=>{beep(220,.25,'sawtooth');beep(150,.4,'sawtooth',.2)};

/* ---------- drawing helpers ---------- */
const rnd=(a,b)=>a+Math.random()*(b-a);
function rr(x,y,w,h,r,fill,stroke,lw){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}}
function circ(x,y,r,fill,stroke,lw){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}}
function ell(x,y,a,b,fill,stroke,lw,rot){g.beginPath();g.ellipse(x,y,a,b,rot||0,0,7);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}}
function poly(pts,fill,stroke,lw){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}}
function line(x1,y1,x2,y2,c,lw){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=lw||2;g.lineCap='round';g.stroke()}
function stroke(a,c,w){g.beginPath();a.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()}
function text(s,x,y,size,col,align,outline){g.font=`900 ${size}px "Trebuchet MS",sans-serif`;g.textAlign=align||'center';g.textBaseline='middle';if(outline){g.lineJoin='round';g.lineWidth=size/5;g.strokeStyle=outline;g.strokeText(s,x,y)}g.fillStyle=col||'#fff';g.fillText(s,x,y)}
function wrap(s,w,size){g.font=`900 ${size}px "Trebuchet MS",sans-serif`;const out=[];let l='';for(const word of s.split(' ')){const n=l?l+' '+word:word;if(l&&g.measureText(n).width>w){out.push(l);l=word}else l=n}out.push(l);return out}
function rng(seed){let s=seed>>>0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- the stars: Yaro (guitar) and Mira (karate) ---------- */
const INK='#2b1d17',SKIN='#f6cfae';
const WHO={
 yaro:{name:'Yaro',hair:'#4a2f1d',hi:'#7a5434',eye:'#5b7a4a',top:'#e8413c',shirt:'#e8413c',legs:'#33507a'},
 mira:{name:'Mira',hair:'#5a3622',hi:'#8d5d3a',eye:'#6f5a3a',top:'#8e5cc4',shirt:'#8e5cc4',legs:'#2f3f5a'}};
const other=k=>k==='yaro'?'mira':'yaro';
// head centred at 0,0, radius ~30
function head(k){const c=WHO[k];
 if(k==='mira'){ // ponytail behind
  g.save();g.translate(24,-20);g.rotate(.5);ell(14,26,12,30,c.hair,INK,3);g.restore();circ(26,-18,7,'#e8413c',INK,2)}
 circ(0,-4,32,c.hair,INK,3);
 circ(-28,4,7,SKIN,INK,2.5);circ(28,4,7,SKIN,INK,2.5);
 ell(0,4,27,30,SKIN,INK,2.5);
 if(k==='mira'){g.beginPath();g.moveTo(-28,8);g.quadraticCurveTo(-34,-34,0,-34);g.quadraticCurveTo(34,-34,28,8);g.quadraticCurveTo(22,-14,4,-20);g.quadraticCurveTo(-8,-10,-28,8);g.fillStyle=c.hair;g.fill();g.strokeStyle=INK;g.lineWidth=2.5;g.stroke();stroke([[-14,-26],[-22,-6]],c.hi,2);stroke([[8,-28],[20,-14]],c.hi,2)}
 else{ // short tousled hair with a fringe
  g.beginPath();g.moveTo(-29,4);g.quadraticCurveTo(-33,-36,0,-35);g.quadraticCurveTo(33,-36,29,4);g.lineTo(24,-10);g.lineTo(18,-6);g.lineTo(12,-14);g.lineTo(4,-8);g.lineTo(-4,-15);g.lineTo(-12,-8);g.lineTo(-18,-14);g.lineTo(-24,-6);g.closePath();g.fillStyle=c.hair;g.fill();g.strokeStyle=INK;g.lineWidth=2.5;g.stroke();
  stroke([[-10,-30],[-4,-36]],INK,2.5);stroke([[2,-31],[8,-38]],INK,2.5);stroke([[-16,-24],[-6,-28]],c.hi,2);stroke([[6,-26],[16,-22]],c.hi,2)}
 for(const s of[-1,1]){ell(s*11,3,6,5,'#fff',INK,1.5);circ(s*11,3.5,3.6,c.eye);circ(s*11,3.5,1.7,INK);circ(s*11+1.3,2,1.1,'#fff');line(s*5,-6,s*17,-7,'#4a2f1d',2.5)}
 g.beginPath();g.moveTo(1,7);g.quadraticCurveTo(5,14,-1,14);g.strokeStyle='#b98366';g.lineWidth=2;g.stroke();
 g.beginPath();g.moveTo(-11,19);g.quadraticCurveTo(0,22,11,19);g.quadraticCurveTo(0,33,-11,19);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#a4524a';g.lineWidth=2.5;g.stroke();
 circ(-18,14,4,'rgba(230,120,110,.3)');circ(18,14,4,'rgba(230,120,110,.3)');
}
// full figure: feet at x,y; s=1 is about 130px tall. gi=true draws Mira's white karate suit with a belt colour
function kid(k,x,y,s,step,gi){const c=WHO[k];g.save();g.translate(x,y);g.scale(s,s);
 const sw=Math.sin(step||0)*6,top=gi?'#fafafa':c.top,legs=gi?'#f0f0f0':c.legs;
 line(-8,-30,-10-sw,-3,INK,15);line(8,-30,10+sw,-3,INK,15);line(-8,-30,-10-sw,-3,legs,10);line(8,-30,10+sw,-3,legs,10);
 if(gi){circ(-10-sw,-4,6,SKIN,INK,2);circ(10+sw,-4,6,SKIN,INK,2)}else{rr(-18-sw,-6,16,9,4,'#f4f4f4',INK,2);rr(2+sw,-6,16,9,4,'#f4f4f4',INK,2)}
 line(-17,-58,-26,-36+sw/2,INK,13);line(17,-58,26,-36-sw/2,INK,13);line(-17,-58,-26,-36+sw/2,top,8);line(17,-58,26,-36-sw/2,top,8);
 circ(-27,-33+sw/2,5,SKIN,INK,2);circ(27,-33-sw/2,5,SKIN,INK,2);
 rr(-18,-66,36,40,10,top,INK,2.5);
 if(gi){poly([[-12,-66],[0,-50],[12,-66]],SKIN);stroke([[-12,-66],[2,-46],[10,-28]],INK,2);rr(-19,-38,38,7,2,gi===true?'#fff':gi,INK,1.5);line(-4,-34,-8,-24,gi===true?'#fff':gi,4)}
 else if(k==='yaro'){poly([[-9,-66],[0,-58],[9,-66]],'#fff');line(-5,-50,-6,-38,'#fff',2);line(5,-50,6,-38,'#fff',2)}
 else{circ(0,-48,6,'#ffd23f',INK,1.5)}
 g.translate(0,-92);head(k);g.restore()}
function face(k,x,y,s){g.save();g.translate(x,y);g.scale(s,s);head(k);g.restore()}
// a guitar, centred on its body, neck pointing right
function guitar(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s,s);
 rr(14,-5,62,10,3,'#6b4429',INK,2);rr(74,-8,18,16,4,'#3a2414',INK,2);for(const px of[78,84,90])for(const sy of[-1,1])circ(px,sy*10,2.5,'#ccc');
 ell(-8,0,18,15,'#d9822b',INK,2.5);ell(10,0,13,11,'#d9822b',INK,2.5);ell(-2,0,16,13,'#d9822b');circ(4,0,5,'#3a2414');rr(-20,-4,5,8,1,'#3a2414');
 for(let i=-2;i<=2;i++)line(-18,i*1.6,90,i*1.6*.8,'rgba(255,255,255,.7)',.8);g.restore()}

/* ---------- input ---------- */
let btns=[],keys={},held=null,scene,drag=null;
function button(label,x,y,w,h,fn,col,size){btns.push({x,y,w,h,fn});rr(x,y+4,w,h,12,'rgba(0,0,0,.3)');rr(x,y,w,h,12,col||'#e8413c','#fff',3);text(label,x+w/2,y+h/2+1,size||20)}
function hold(label,x,y,w,h,key,col,size){btns.push({x,y,w,h,key});rr(x,y+4,w,h,12,'rgba(0,0,0,.3)');rr(x,y,w,h,12,keys[key]?'#ffd23f':(col||'rgba(20,48,74,.8)'),'#fff',3);text(label,x+w/2,y+h/2+1,size||20)}
function dpad(cx,cy,only){for(const[d,dx,dy,a]of[['ArrowUp',0,-1,'▲'],['ArrowDown',0,1,'▼'],['ArrowLeft',-1,0,'◀'],['ArrowRight',1,0,'▶']]){if(only&&!only.includes(d))continue;const x=cx+dx*62-29,y=cy+dy*(only?0:50)-24;btns.push({x,y,w:58,h:48,key:d});rr(x,y,58,48,12,keys[d]?'#ffd23f':'rgba(20,48,74,.75)','#fff',2);text(a,x+29,y+25,20)}}
const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
function press(k){if(!keys[k]){keys[k]=true;scene.key&&scene.key(k)}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}try{audio()}catch(_){}
 const p=pos(e);for(let i=btns.length-1;i>=0;i--){const b=btns[i];if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){if(b.key){held=b.key;press(b.key)}else{beep(440,.05);b.fn()}return}}
 drag={sx:p.x,sy:p.y};scene.down&&scene.down(p)});
cv.addEventListener('pointermove',e=>{if(drag&&scene.move)scene.move(pos(e))});
function up(e){if(held){keys[held]=false;held=null;return}if(drag){const p=pos(e),d=drag;drag=null;scene.up&&scene.up(p,p.x-d.sx,p.y-d.sy)}}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
addEventListener('keydown',e=>{const m={w:'ArrowUp',a:'ArrowLeft',s:'ArrowDown',d:'ArrowRight'},k=m[e.key]||e.key;if(k.startsWith('Arrow')||k===' '||k==='Enter'){e.preventDefault();if(!e.repeat)press(k)}else if(!e.repeat&&scene.key)scene.key(k);if(k==='Escape')toMap()});
addEventListener('keyup',e=>{const m={w:'ArrowUp',a:'ArrowLeft',s:'ArrowDown',d:'ArrowRight'};keys[m[e.key]||e.key]=false});
function go(s){scene=s;keys={};held=null;drag=null;btns=[]}

function topbar(title,right){rr(0,0,W,52,0,'#14304a');button('Karte',8,8,70,36,toMap,'#2f7fb5',17);text(title,200,27,20);if(right)text(right,W-10,27,17,'#ffd23f','right')}
function panel(title,lines,buttons,who){rr(40,200,400,320,22,'rgba(255,255,255,.96)','#14304a',4);text(title,240,240,30,'#e8413c');
 kid(who||save.who,100,420,1);lines.forEach((l,i)=>text(l,285,300+i*30,18,'#14304a'));buttons.forEach((b,i)=>button(b[0],70+i*(340/buttons.length+5),445,340/buttons.length-5,48,b[1],i?'#2f7fb5':'#e8413c',18))}
function bubble(str,x,y,w,size,tail){const l=wrap(str,w-24,size),h=l.length*(size+4)+18;rr(x,y,w,h,14,'#fff',INK,2.5);if(tail!=null){poly([[tail-10,y+h-2],[tail+10,y+h-2],[tail,y+h+16]],'#fff',INK,2);g.fillStyle='#fff';g.fillRect(tail-9,y+h-4,18,3)}l.forEach((s,i)=>text(s,x+w/2,y+11+size/2+i*(size+4),size,'#14304a'));return h}

/* ---------- scenery ---------- */
function tree(x,y,s){rr(x-3*s,y-10*s,6*s,12*s,1,'#6b4429');circ(x,y-22*s,14*s,'#2f8a4a','#1d5e31',1.5);circ(x-8*s,y-14*s,9*s,'#3a9c55');circ(x+8*s,y-15*s,9*s,'#2f8a4a')}
function pine(x,y,s){rr(x-3*s,y-8*s,6*s,10*s,1,'#6b4429');for(let i=0;i<3;i++){const t=y-8*s-i*10*s;poly([[x-(17-i*3)*s,t],[x+(17-i*3)*s,t],[x,t-18*s]],'#1f6b4a','#134a33',1.5)}}
function chalet(x,y,s){g.save();g.translate(x,y);g.scale(s,s); // foot centre at x,y; about 80 wide
 rr(-34,-38,68,38,2,'#f3e7d0',INK,2);rr(-34,-62,68,24,2,'#b4733d',INK,2);for(let i=-30;i<34;i+=8)line(i,-62,i,-38,'#8a5428',1.5);
 rr(-38,-40,76,5,1,'#8a5428',INK,1.5);for(let i=-34;i<36;i+=6)line(i,-40,i,-46,'#8a5428',1.5);
 poly([[-46,-60],[0,-92],[46,-60],[40,-56],[0,-84],[-40,-56]],'#7a3b22',INK,2);poly([[-40,-58],[0,-84],[40,-58]],'#b4733d',INK,1.5);circ(0,-70,5,'#ffe89a',INK,1.5);
 for(const wx of[-22,14]){rr(wx,-30,10,12,1,'#bfe3f5',INK,1.5);rr(wx-5,-30,4,12,1,'#2f8a4a');rr(wx+11,-30,4,12,1,'#2f8a4a');rr(wx-1,-17,12,4,1,'#e8413c')}
 rr(-6,-22,12,22,2,'#6b4429',INK,1.5);g.restore()}
function car(x,y,w,h,col){const hz=w>h;rr(x+2,y+2,w-4,h-4,10,col,INK,2.5);
 if(hz){rr(x+w*.24,y+7,w*.18,h-14,4,'#bfe3f5',INK,1.5);rr(x+w*.62,y+7,w*.13,h-14,4,'#bfe3f5',INK,1.5)}
 else{rr(x+7,y+h*.22,w-14,h*.18,4,'#bfe3f5',INK,1.5);rr(x+7,y+h*.62,w-14,h*.13,4,'#bfe3f5',INK,1.5)}}
// a Bernese tram seen from the side
function tram(x,y,w){rr(x,y-30,w,30,8,'#e8413c',INK,2.5);rr(x,y-12,w,5,0,'#fff');for(let i=8;i<w-14;i+=24)rr(x+i,y-26,18,11,3,'#bfe3f5',INK,1.5);line(x+w/2,y-30,x+w/2-10,y-44,INK,2);line(x+w/2-20,y-44,x+w/2+4,y-44,INK,2);circ(x+14,y,5,'#333');circ(x+w-14,y,5,'#333')}
function bear(x,y,s){g.save();g.translate(x,y);g.scale(s,s);circ(-9,-10,6,'#8a5a32',INK,2);circ(9,-10,6,'#8a5a32',INK,2);circ(0,0,14,'#8a5a32',INK,2);ell(0,5,7,5,'#d9a46c');circ(0,3,2.5,INK);circ(-5,-3,2,INK);circ(5,-3,2,INK);g.restore()}
