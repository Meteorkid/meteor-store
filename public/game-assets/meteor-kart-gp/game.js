"use strict";
// Meteor Kart GP — an original top-down kart racer. No assets, no network:
// the track, karts, scenery and sounds are all generated in this file.
const cv=document.getElementById('game'),ctx=cv.getContext('2d');
const statusEl=document.getElementById('status');
let W=0,H=0,DPR=1;
function resize(){DPR=Math.min(devicePixelRatio||1,2);W=Math.max(900,cv.clientWidth);H=W*cv.clientHeight/Math.max(1,cv.clientWidth);cv.width=W*DPR;cv.height=H*DPR;}
addEventListener('resize',resize);resize();
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const TAU=Math.PI*2;
function angDiff(a,b){let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d;}
// Seeded RNG so scenery is stable between frames and visits.
let seed=20261223;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};

// ---------- Track: a closed Catmull-Rom spline ----------
const CTRL=[[0,-950],[520,-880],[880,-560],[700,-160],[980,180],[820,580],[420,720],[470,1080],[0,1300],[-470,1080],[-420,660],[-830,520],[-980,110],[-720,-260],[-920,-660],[-460,-920]];
const N=900,SAMP=[];
for(let i=0;i<N;i++){
  const t=i/N*CTRL.length,k=Math.floor(t),f=t-k;
  const p0=CTRL[(k-1+CTRL.length)%CTRL.length],p1=CTRL[k%CTRL.length],p2=CTRL[(k+1)%CTRL.length],p3=CTRL[(k+2)%CTRL.length];
  const cr=(a,b,c,d)=>0.5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f*f+(-a+3*b-3*c+d)*f*f*f);
  SAMP.push({x:cr(p0[0],p1[0],p2[0],p3[0]),y:cr(p0[1],p1[1],p2[1],p3[1])});
}
let trackLen=0;
for(let i=0;i<N;i++){const a=SAMP[i],b=SAMP[(i+1)%N];a.tx=b.x-a.x;a.ty=b.y-a.y;const l=Math.hypot(a.tx,a.ty)||1;a.tx/=l;a.ty/=l;a.nx=-a.ty;a.ny=a.tx;a.seg=l;trackLen+=l;a.dist=trackLen;}
const HALF=98; // road half width
const at=(idx,lat)=>{const s=SAMP[((idx%N)+N)%N];return{x:s.x+s.nx*lat,y:s.y+s.ny*lat,s};};
function nearestIdx(x,y,hint){
  let best=hint,bd=1e18;
  for(let o=-70;o<=70;o++){const i=((hint+o)%N+N)%N,s=SAMP[i],d=(s.x-x)**2+(s.y-y)**2;if(d<bd){bd=d;best=i;}}
  return best;
}
// Scenery placed off-road once.
const TREES=[],ROCKS=[],FLOWERS=[];
for(let i=0;i<900;i++){
  const x=(rnd()-0.5)*3000,y=(rnd()-0.5)*3400+150;
  let md=1e9;for(let j=0;j<N;j+=6){const s=SAMP[j],d=(s.x-x)**2+(s.y-y)**2;if(d<md)md=d;}
  if(md<(HALF+55)**2)continue;
  const r=rnd();
  if(r<0.62)TREES.push({x,y,r:16+rnd()*22,h:rnd()});
  else if(r<0.74)ROCKS.push({x,y,r:8+rnd()*13,a:rnd()*TAU});
  else FLOWERS.push({x,y,c:['#ffd166','#ff8fab','#ffffff','#c77dff'][i%4]});
}
// Item boxes and boost pads sit on the racing surface.
const BOXROWS=[0.09,0.30,0.52,0.74,0.93];
let boxes=[],pads=[];
function placePickups(){
  boxes=[];pads=[];
  for(const f of BOXROWS)for(const lat of[-52,0,52]){const p=at(Math.floor(f*N),lat);boxes.push({x:p.x,y:p.y,t:0});}
  for(const f of[0.20,0.44,0.66,0.86]){const p=at(Math.floor(f*N),0);pads.push({x:p.x,y:p.y,a:Math.atan2(p.s.ty,p.s.tx)});}
}

// ---------- Karts ----------
const RACERS=[
  {name:'You',   color:'#ffcf3f',dark:'#d99a06',skill:1.00,you:true},
  {name:'Nova',  color:'#ef476f',dark:'#b81f47',skill:0.985},
  {name:'Bolt',  color:'#118ab2',dark:'#0a5a75',skill:0.975},
  {name:'Juniper',color:'#06d6a0',dark:'#048a68',skill:0.965},
  {name:'Miso',  color:'#f4a261',dark:'#c46a2b',skill:0.955},
  {name:'Vega',  color:'#9b5de5',dark:'#6a34b8',skill:0.945},
  {name:'Pico',  color:'#4cc9f0',dark:'#2386ad',skill:0.935},
  {name:'Orbit', color:'#e0e1dd',dark:'#9aa39c',skill:0.925},
];
const ITEMS=['boost','shield','oil','comet'];
const ITEM_LABEL={boost:'★ BOOST',shield:'◎ SHIELD',oil:'● OIL SLICK',comet:'☄ COMET'};
let karts=[],oils=[],comets=[],parts=[],skids=[];
let state='title',countT=0,raceT=0,banner='',bannerT=0,shake=0;
const LAPS=3;
function gridKart(r,i){
  const row=Math.floor(i/2),col=i%2;
  const idx=N-14-row*9,lat=col?42:-42,p=at(idx,lat);
  return{...r,x:p.x,y:p.y,a:Math.atan2(p.s.ty,p.s.tx),vx:0,vy:0,idx,lap:1,prog:idx-N,
    item:null,boost:0,shield:0,spin:0,drift:0,driftDir:0,charge:0,off:false,finished:0,
    latBias:(rnd()-0.5)*70,wob:rnd()*TAU,place:i+1,bestLap:0,lapStart:0};
}
function resetRace(){
  seed=987654;placePickups();oils=[];comets=[];parts=[];skids=[];
  karts=RACERS.map(gridKart);raceT=0;banner='';bannerT=0;
}
resetRace();
const player=()=>karts[0];

// ---------- Input ----------
const keys={};
addEventListener('blur', () => { for (const key in keys) keys[key] = false; });
addEventListener('keydown',e=>{
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();
  keys[e.key.toLowerCase()]=true;initAudio();
  if(e.key==='Enter'||e.key===' '){
    if(state==='title')startCountdown();
    else if(state==='finished'){resetRace();startCountdown();}
  }
  if((e.key==='r'||e.key==='R')&&state!=='title'){resetRace();startCountdown();}
  if(e.key==='m'||e.key==='M')muted=!muted;
});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
cv.addEventListener('pointerdown',()=>{initAudio();if(state==='title')startCountdown();else if(state==='finished'){resetRace();startCountdown();}});
function startCountdown(){window.dispatchEvent(new Event('gamestart'));state='count';countT=3.6;statusEl.textContent='Race starting';}

// ---------- Sound (synthesised, starts on first input) ----------
let AC=null,engOsc=null,engGain=null,muted=false;
addEventListener('gamepause',()=>{ for(const key in keys) keys[key]=false; AC?.suspend(); });
addEventListener('gameresume',()=>AC?.resume());
function initAudio(){
  if(AC||demo)return;
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();
    engOsc=AC.createOscillator();engOsc.type='sawtooth';
    const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;
    engGain=AC.createGain();engGain.gain.value=0;
    engOsc.connect(f).connect(engGain).connect(AC.destination);engOsc.start();
  }catch{AC=null;}
}
function beep(freq,dur,type='square',vol=0.12){
  if(!AC||muted)return;const o=AC.createOscillator(),g=AC.createGain();
  o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(vol,AC.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+dur);
  o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+dur);
}
function jingle(notes){notes.forEach((n,i)=>setTimeout(()=>beep(n,0.22,'triangle',0.16),i*130));}

// ---------- Driving model ----------
function drive(k,ctl,dt){
  const fx=Math.cos(k.a),fy=Math.sin(k.a);
  let fSpeed=k.vx*fx+k.vy*fy;
  const latX=k.vx-fx*fSpeed,latY=k.vy-fy*fSpeed;
  const maxF=(k.boost>0?560:392)*k.skill*(k.off?0.52:1);
  if(k.spin>0){k.spin-=dt;k.a+=dt*11;k.vx*=Math.pow(0.25,dt);k.vy*=Math.pow(0.25,dt);}
  else{
    if(ctl.up)fSpeed+= (k.boost>0?520:340)*dt*(1-clamp(fSpeed/maxF,0,1)*0.55);
    if(ctl.down)fSpeed-= (fSpeed>10?460:200)*dt;
    fSpeed=clamp(fSpeed,-120,maxF+ (k.boost>0?60:0));
    const steer=ctl.left?-1:ctl.right?1:0;
    const grip=ctl.drift&&Math.abs(fSpeed)>150&&steer!==0;
    if(grip){if(!k.drift)k.driftDir=steer;k.drift=Math.min(1,k.drift+dt*3);k.charge=Math.min(1.6,k.charge+dt);}
    else{if(k.drift>0.4&&k.charge>0.55){k.boost=Math.max(k.boost,k.charge>1.15?1.15:0.6);burst(k,'#ffd166',10);}
      k.drift=Math.max(0,k.drift-dt*5);k.charge=0;}
    const turn=(grip?2.55:1.85)*clamp(Math.abs(fSpeed)/170,0,1)*(fSpeed<0?-1:1);
    k.a+=steer*turn*dt*(grip?1:1);
    if(grip)k.a+=k.driftDir*0.55*dt;
    const slide=grip?0.965:0.80; // lateral velocity kept: drift keeps the slide
    k.vx=fx*fSpeed+latX*Math.pow(slide,dt*60);
    k.vy=fy*fSpeed+latY*Math.pow(slide,dt*60);
    if(grip&&Math.random()<0.7)parts.push({x:k.x-fx*16,y:k.y-fy*16,vx:-k.vx*0.1,vy:-k.vy*0.1,t:0.45,c:k.charge>1.15?'#ff9f1c':k.charge>0.55?'#4cc9f0':'#ffffff',r:3.5});
    if(grip)skids.push({x:k.x,y:k.y,a:k.a,t:6});
  }
  if(!ctl.up&&!ctl.down){k.vx*=Math.pow(0.55,dt);k.vy*=Math.pow(0.55,dt);}
  if(k.off){k.vx*=Math.pow(0.72,dt);k.vy*=Math.pow(0.72,dt);
    if(Math.random()<0.4)parts.push({x:k.x,y:k.y,vx:(Math.random()-0.5)*60,vy:(Math.random()-0.5)*60,t:0.5,c:'#8a6d3b',r:3});}
  k.x+=k.vx*dt;k.y+=k.vy*dt;
  k.boost=Math.max(0,k.boost-dt);k.shield=Math.max(0,k.shield-dt);
  const ni=nearestIdx(k.x,k.y,k.idx);
  let dIdx=ni-k.idx;if(dIdx>N/2)dIdx-=N;if(dIdx<-N/2)dIdx+=N;
  k.prog+=dIdx;k.idx=ni;
  const s=SAMP[ni],distC=Math.hypot(k.x-s.x,k.y-s.y);
  k.off=distC>HALF+6;
  const newLap=Math.floor(k.prog/N)+1;
  if(newLap>k.lap&&k.prog>0){
    k.lap=newLap;
    if(k.lap>LAPS) {
      // 首次越线即锁定用时。同一物理帧内按越线时刻比较，不按车手数组顺序结算。
      k.finished=raceT-dt*(k.prog-LAPS*N)/dIdx;
    } else if(k.you){
      banner=k.lap===LAPS?'FINAL LAP!':'LAP '+k.lap;
      bannerT=2.2;beep(880,0.18,'triangle',0.16);
    }
  }
}
function burst(k,c,n){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=40+Math.random()*130;
  parts.push({x:k.x,y:k.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0.5,c,r:3});}}
function activateItem(k){
  if(!k.item||k.spin>0)return;const it=k.item;k.item=null;
  if(it==='boost'){k.boost=Math.max(k.boost,1.5);burst(k,'#ffd166',14);if(k.you)beep(660,0.25,'sawtooth',0.08);}
  if(it==='shield'){k.shield=9;if(k.you)beep(520,0.2,'sine',0.14);}
  if(it==='oil'){oils.push({x:k.x-Math.cos(k.a)*30,y:k.y-Math.sin(k.a)*30,t:25,owner:k});}
  if(it==='comet'){
    const ahead=karts.filter(o=>!o.finished&&o!==k&&o.prog>k.prog).sort((a,b)=>a.prog-b.prog)[0];
    comets.push({x:k.x+Math.cos(k.a)*26,y:k.y+Math.sin(k.a)*26,a:k.a,target:ahead||null,t:6,owner:k});
    if(k.you)beep(990,0.3,'sawtooth',0.07);
  }
}
function aiControl(k,dt){
  const look=Math.floor(26+Math.hypot(k.vx,k.vy)*0.075);
  const wob=Math.sin(raceT*0.35+k.wob)*26;
  const t=at(k.idx+look,clamp(k.latBias+wob,-58,58));
  const want=Math.atan2(t.y-k.y,t.x-k.x),diff=angDiff(want,k.a);
  const ctl={up:true,down:false,left:diff<-0.06,right:diff>0.06,drift:Math.abs(diff)>0.62&&Math.hypot(k.vx,k.vy)>240};
  // 转向取决于车速，急弯减速后需要重新给油，避免被道具打转后永久停在原地。
  if(Math.abs(diff)>1.05 && Math.hypot(k.vx,k.vy)>210){ctl.up=false;ctl.down=true;}
  // Mild rubber-banding keeps the pack honest but beatable.
  const gap=player().prog-k.prog;
  k.skill=RACERS[karts.indexOf(k)].skill*(k.you?1:clamp(1+gap*0.000012,0.965,1.035));
  if(k.item&&Math.random()<dt*0.25)activateItem(k);
  return ctl;
}
function playerControl(){
  return{up:!!(keys['arrowup']||keys['w']),down:!!(keys['arrowdown']||keys['s']),
    left:!!(keys['arrowleft']||keys['a']),right:!!(keys['arrowright']||keys['d']),
    drift:!!(keys['shift']||keys['x'])};
}
let itemLatch=false;
function step(dt){
  if(state==='count'){
    const before=Math.ceil(countT);countT-=dt;
    if(Math.ceil(countT)!==before&&countT>0)beep(440,0.15);
    if(countT<=0){state='race';banner='GO!';bannerT=1.1;beep(880,0.4,'square',0.16);statusEl.textContent='Go';}
    return;
  }
  if(state!=='race')return;
  raceT+=dt;bannerT=Math.max(0,bannerT-dt);
  const use=!!(keys[' ']||keys['c']);
  if(use&&!itemLatch)activateItem(player());itemLatch=use;
  for (const k of karts) {
    if (!k.finished) drive(k,(k.you&&!demo)?playerControl():aiControl(k,dt),dt);
  }
  const order=[...karts].sort((a,b)=>{
    if(a.finished && b.finished) return a.finished-b.finished;
    if(a.finished || b.finished) return a.finished ? -1 : 1;
    return b.prog-a.prog;
  });
  order.forEach((k,i)=>k.place=i+1);
  if (player().finished) { finishRace(); return; }
  const racing=karts.filter(k=>!k.finished);
  // Kart-to-kart bumps.
  for(let i=0;i<racing.length;i++)for(let j=i+1;j<racing.length;j++){
    const a=racing[i],b=racing[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
    if(d>0&&d<34){const push=(34-d)/2,ux=dx/d,uy=dy/d;
      a.x-=ux*push;a.y-=uy*push;b.x+=ux*push;b.y+=uy*push;
      const rvx=b.vx-a.vx,rvy=b.vy-a.vy,imp=(rvx*ux+rvy*uy)*0.55;
      a.vx+=ux*imp;a.vy+=uy*imp;b.vx-=ux*imp;b.vy-=uy*imp;
      if(a.you||b.you){shake=Math.min(6,shake+2.5);beep(140,0.08,'square',0.06);}
    }
  }
  for(const b of boxes){b.t=Math.max(0,b.t-dt);
    if(b.t===0)for(const k of racing)if(!k.item&&Math.hypot(k.x-b.x,k.y-b.y)<30){
      b.t=7;const behind=clamp((k.place-1)/7,0,1);
      k.item=ITEMS[Math.floor(Math.pow(Math.random(),1-behind*0.55)*ITEMS.length)]||'boost';
      if(k.you){beep(1175,0.16,'triangle',0.15);statusEl.textContent='Item: '+ITEM_LABEL[k.item];}
      burst(k,'#ffffff',8);break;
    }}
  for(const p of pads)for(const k of racing)
    if(Math.hypot(k.x-p.x,k.y-p.y)<34&&Math.abs(angDiff(k.a,p.a))<1.2)k.boost=Math.max(k.boost,0.85);
  for(const o of oils){o.t-=dt;
    for(const k of racing)if(k!==o.owner&&k.spin<=0&&Math.hypot(k.x-o.x,k.y-o.y)<24){
      if(k.shield>0){k.shield=0;o.t=0;burst(k,'#4cc9f0',12);}
      else{k.spin=1.15;o.t=0;burst(k,'#222222',10);if(k.you){shake=6;beep(220,0.3,'sawtooth',0.1);}}
    }}
  oils=oils.filter(o=>o.t>0);
  for(const c of comets){c.t-=dt;
    if(c.target&&!c.target.finished&&c.target.spin<=0){const want=Math.atan2(c.target.y-c.y,c.target.x-c.x);
      c.a+=clamp(angDiff(want,c.a),-2.6*dt,2.6*dt);}
    c.x+=Math.cos(c.a)*560*dt;c.y+=Math.sin(c.a)*560*dt;
    parts.push({x:c.x,y:c.y,vx:0,vy:0,t:0.35,c:'#ffb703',r:4});
    for(const k of racing)if(k!==c.owner&&Math.hypot(k.x-c.x,k.y-c.y)<26){
      if(k.shield>0){k.shield=0;burst(k,'#4cc9f0',14);}
      else{k.spin=1.3;burst(k,'#ff8500',18);if(k.you){shake=7;beep(180,0.35,'sawtooth',0.12);}}
      c.t=0;break;
    }}
  comets=comets.filter(c=>c.t>0);
  for(const p of parts){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}
  parts=parts.filter(p=>p.t>0);
  for(const s of skids)s.t-=dt;skids=skids.filter(s=>s.t>0);
  shake=Math.max(0,shake-dt*14);
  if(engOsc&&!muted){const sp=Math.hypot(player().vx,player().vy);
    engOsc.frequency.value=55+sp*0.42+(player().boost>0?40:0);
    engGain.gain.value=state==='race'?0.035:0;}
  else if(engGain)engGain.gain.value=0;
}
function finishRace(){
  state='finished';
  const p=player();
  raceT=p.finished;
  if (engGain) engGain.gain.value=0;
  window.dispatchEvent(new Event('gamefinish'));
  statusEl.textContent='Finished in position '+p.place;
  jingle(p.place===1?[523,659,784,1047]:[392,523,659]);
}

// ---------- Rendering ----------
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function drawKart(k){
  ctx.save();ctx.translate(k.x,k.y);ctx.rotate(k.a);
  ctx.fillStyle='rgba(0,0,0,0.25)';ctx.beginPath();ctx.ellipse(2,5,20,13,0,0,TAU);ctx.fill();
  ctx.fillStyle='#1c1c22';
  for(const[wx,wy]of[[11,-13],[11,13],[-12,-13],[-12,13]]){rr(wx-6,wy-4,12,8,3);ctx.fill();}
  ctx.fillStyle=k.dark;rr(-19,-13,38,26,9);ctx.fill();                 // chassis
  ctx.fillStyle=k.color;rr(-15,-10,32,20,8);ctx.fill();                // body
  ctx.beginPath();ctx.moveTo(17,0);ctx.lineTo(4,-8);ctx.lineTo(4,8);ctx.closePath();ctx.fill(); // nose
  ctx.fillStyle='#ffffff';rr(-6,-3,20,6,3);ctx.fill();                 // stripe
  ctx.fillStyle=k.dark;rr(-21,-14,6,28,3);ctx.fill();                  // spoiler
  ctx.fillStyle='#263238';ctx.beginPath();ctx.arc(-4,0,8.5,0,TAU);ctx.fill(); // seat
  ctx.fillStyle=k.color;ctx.beginPath();ctx.arc(-4,0,6.8,0,TAU);ctx.fill();   // helmet
  ctx.fillStyle='rgba(255,255,255,0.85)';ctx.beginPath();ctx.arc(-6,-2,2.4,0,TAU);ctx.fill();
  if(k.boost>0){ctx.fillStyle='rgba(255,150,0,0.85)';
    ctx.beginPath();ctx.moveTo(-20,-6);ctx.lineTo(-20-22-Math.random()*16,0);ctx.lineTo(-20,6);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,220,120,0.9)';
    ctx.beginPath();ctx.moveTo(-20,-3);ctx.lineTo(-20-12-Math.random()*8,0);ctx.lineTo(-20,3);ctx.closePath();ctx.fill();}
  ctx.restore();
  if(k.shield>0){ctx.strokeStyle='rgba(76,201,240,0.8)';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(k.x,k.y,27+Math.sin(raceT*6)*2,0,TAU);ctx.stroke();}
  if(k.you){ctx.fillStyle='#fff';ctx.strokeStyle='rgba(0,0,0,0.35)';ctx.lineWidth=3;
    ctx.font='bold 13px system-ui';ctx.textAlign='center';
    const bob=Math.sin(performance.now()/280)*3;
    ctx.strokeText('▼ YOU',k.x,k.y-34+bob);ctx.fillText('▼ YOU',k.x,k.y-34+bob);}
}
function drawWorld(cam){
  ctx.fillStyle='#79b657';ctx.fillRect(cam.x-W/2/cam.z-40,cam.y-H/2/cam.z-40,W/cam.z+80,H/cam.z+80);
  // Mow stripes
  ctx.fillStyle='rgba(255,255,255,0.05)';
  for(let i=-8;i<9;i++)if(i%2===0)ctx.fillRect(i*260,-1900,260,3800);
  for(const f of FLOWERS){ctx.fillStyle=f.c;ctx.beginPath();ctx.arc(f.x,f.y,3,0,TAU);ctx.fill();}
  // Road: kerb, asphalt, edge lines, centre dashes
  const path=()=>{ctx.beginPath();SAMP.forEach((s,i)=>i?ctx.lineTo(s.x,s.y):ctx.moveTo(s.x,s.y));ctx.closePath();};
  ctx.lineJoin='round';
  path();ctx.strokeStyle='#e63946';ctx.lineWidth=HALF*2+26;ctx.stroke();
  path();ctx.strokeStyle='#f1fa8c';ctx.setLineDash([46,46]);ctx.lineWidth=HALF*2+26;ctx.stroke();ctx.setLineDash([]);
  path();ctx.strokeStyle='#3d405b';ctx.lineWidth=HALF*2;ctx.stroke();
  path();ctx.strokeStyle='rgba(255,255,255,0.9)';ctx.lineWidth=HALF*2-8;ctx.setLineDash([2,9999]);ctx.stroke();ctx.setLineDash([]);
  path();ctx.strokeStyle='rgba(255,255,255,0.55)';ctx.lineWidth=5;ctx.setLineDash([34,40]);ctx.stroke();ctx.setLineDash([]);
  // Start/finish chequers
  const s0=SAMP[0];
  ctx.save();ctx.translate(s0.x,s0.y);ctx.rotate(Math.atan2(s0.ty,s0.tx));
  for(let r=0;r<4;r++)for(let c=0;c<10;c++){ctx.fillStyle=(r+c)%2?'#111':'#fff';
    ctx.fillRect(-14+r*7,-HALF+c*(HALF*2/10),7,HALF*2/10);}
  ctx.restore();
  // Skid marks, oil, pads, boxes
  ctx.strokeStyle='rgba(20,20,20,0.35)';ctx.lineWidth=5;
  for(const s of skids){ctx.beginPath();ctx.moveTo(s.x-Math.cos(s.a)*8,s.y-Math.sin(s.a)*8);
    ctx.lineTo(s.x+Math.cos(s.a)*8,s.y+Math.sin(s.a)*8);ctx.stroke();}
  for(const o of oils){ctx.fillStyle='rgba(15,15,25,0.85)';ctx.beginPath();
    ctx.ellipse(o.x,o.y,17,12,o.x%3,0,TAU);ctx.fill();
    ctx.fillStyle='rgba(140,120,255,0.35)';ctx.beginPath();ctx.ellipse(o.x-4,o.y-3,7,4,0,0,TAU);ctx.fill();}
  for(const p of pads){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);
    ctx.fillStyle='#ff9f1c';rr(-24,-30,48,60,8);ctx.fill();
    ctx.fillStyle='#fff3d6';for(const ox of[-12,4]){ctx.beginPath();
      ctx.moveTo(ox,-18);ctx.lineTo(ox+14,0);ctx.lineTo(ox,18);ctx.lineTo(ox+7,0);ctx.closePath();ctx.fill();}
    ctx.restore();}
  for(const b of boxes){if(b.t>0)continue;
    const bob=Math.sin(performance.now()/300+b.x)*3;
    ctx.save();ctx.translate(b.x,b.y+bob);ctx.rotate(performance.now()/900+b.x);
    ctx.fillStyle='rgba(0,0,0,0.25)';rr(-13,-9,28,28,7);ctx.fill();
    const g=ctx.createLinearGradient(-15,-15,15,15);
    g.addColorStop(0,'#ffe45e');g.addColorStop(0.5,'#ff9f1c');g.addColorStop(1,'#ff5d8f');
    ctx.fillStyle=g;rr(-15,-15,30,30,7);ctx.fill();
    ctx.fillStyle='#fff';ctx.font='bold 21px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText('?',0,1);ctx.restore();}
  for(const r of ROCKS){ctx.fillStyle='#8d99ae';ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.a);
    ctx.beginPath();ctx.ellipse(0,0,r.r,r.r*0.75,0,0,TAU);ctx.fill();
    ctx.fillStyle='#aeb8c6';ctx.beginPath();ctx.ellipse(-r.r*0.25,-r.r*0.25,r.r*0.55,r.r*0.4,0,0,TAU);ctx.fill();ctx.restore();}
  for(const c of comets){ctx.fillStyle='#ffb703';ctx.beginPath();ctx.arc(c.x,c.y,9,0,TAU);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(c.x,c.y,4.5,0,TAU);ctx.fill();}
  for(const p of parts){ctx.globalAlpha=clamp(p.t*2,0,1);ctx.fillStyle=p.c;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,TAU);ctx.fill();}
  ctx.globalAlpha=1;
  karts.filter(k=>!k.finished || k.you).sort((a,b)=>a.y-b.y).forEach(drawKart);
  for(const t of TREES){
    ctx.fillStyle='rgba(0,0,0,0.18)';ctx.beginPath();ctx.ellipse(t.x+6,t.y+8,t.r,t.r*0.7,0,0,TAU);ctx.fill();
    ctx.fillStyle='#6d4c2f';ctx.beginPath();ctx.arc(t.x,t.y,5,0,TAU);ctx.fill();
    ctx.fillStyle=t.h>0.5?'#2d6a4f':'#40916c';ctx.beginPath();ctx.arc(t.x,t.y,t.r,0,TAU);ctx.fill();
    ctx.fillStyle=t.h>0.5?'#40916c':'#52b788';ctx.beginPath();ctx.arc(t.x-t.r*0.3,t.y-t.r*0.3,t.r*0.62,0,TAU);ctx.fill();
  }
}
function fmt(t){const m=Math.floor(t/60),s=t-m*60;return m+':'+s.toFixed(1).padStart(4,'0');}
function panel(x,y,w,h){ctx.fillStyle='rgba(16,20,32,0.72)';rr(x,y,w,h,14);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=1;ctx.stroke();}
function drawHUD(){
  const p=player();
  ctx.textBaseline='alphabetic';
  panel(18,18,168,92);
  ctx.fillStyle='#fff';ctx.textAlign='left';ctx.font='800 44px system-ui';
  ctx.fillText(p.place+'',34,66);
  ctx.font='700 17px system-ui';ctx.fillStyle='#ffd166';
  ctx.fillText('/ 8',34+ctx.measureText(p.place+'').width+44,66);
  ctx.font='600 16px system-ui';ctx.fillStyle='#e8ecf4';
  ctx.fillText('LAP '+clamp(p.lap,1,LAPS)+' / '+LAPS,34,94);
  panel(W-196,18,178,92);
  ctx.textAlign='right';ctx.fillStyle='#fff';ctx.font='800 30px system-ui';
  ctx.fillText(fmt(raceT),W-34,58);
  ctx.font='600 15px system-ui';ctx.fillStyle='#b9c4d8';
  ctx.fillText(Math.round(Math.hypot(p.vx,p.vy)*0.36)+' km/h',W-34,86);
  // Item slot
  panel(18,H-96,196,78);
  ctx.textAlign='left';ctx.font='600 13px system-ui';ctx.fillStyle='#b9c4d8';
  ctx.fillText('ITEM — SPACE',34,H-68);
  ctx.font='800 24px system-ui';ctx.fillStyle=p.item?'#ffd166':'#5b6b84';
  ctx.fillText(p.item?ITEM_LABEL[p.item]:'— empty —',34,H-36);
  // Standings
  const order=[...karts].sort((a,b)=>a.place-b.place);
  panel(W-196,H-252,178,234);
  ctx.font='700 14px system-ui';ctx.fillStyle='#b9c4d8';ctx.textAlign='left';
  ctx.fillText('STANDINGS',W-180,H-226);
  order.forEach((k,i)=>{const y=H-198+i*25;
    ctx.fillStyle=k.color;ctx.beginPath();ctx.arc(W-172,y-5,6,0,TAU);ctx.fill();
    ctx.font=(k.you?'800':'600')+' 16px system-ui';ctx.fillStyle=k.you?'#ffd166':'#eef2f8';
    ctx.fillText((i+1)+'. '+k.name,W-158,y);});
  // Minimap
  const mx=W/2-86,my=14,mw=172,mh=118;
  panel(mx,my,mw,mh);
  const sx=mw/2300,sy=mh/2900,sc=Math.min(sx,sy);
  ctx.beginPath();SAMP.forEach((s,i)=>{const x=mx+mw/2+s.x*sc,y=my+mh/2+(s.y-175)*sc;
    if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);});ctx.closePath();
  ctx.strokeStyle='rgba(255,255,255,0.75)';ctx.lineWidth=5;ctx.stroke();
  for(const k of karts){ctx.fillStyle=k.color;ctx.beginPath();
    ctx.arc(mx+mw/2+k.x*sc,my+mh/2+(k.y-175)*sc,k.you?5:3.5,0,TAU);ctx.fill();
    if(k.you){ctx.strokeStyle='#fff';ctx.lineWidth=1.6;ctx.stroke();}}
  if(bannerT>0){ctx.textAlign='center';ctx.font='900 64px system-ui';
    ctx.lineWidth=10;ctx.strokeStyle='rgba(16,20,32,0.85)';
    ctx.strokeText(banner,W/2,H*0.30);ctx.fillStyle='#ffd166';ctx.fillText(banner,W/2,H*0.30);}
  if(state==='count'){
    const n=Math.ceil(countT);
    for(let i=0;i<3;i++){ctx.fillStyle=i<4-n?'#ef476f':'rgba(255,255,255,0.25)';
      ctx.beginPath();ctx.arc(W/2+(i-1)*64,H*0.30,24,0,TAU);ctx.fill();
      ctx.strokeStyle='rgba(0,0,0,0.4)';ctx.lineWidth=3;ctx.stroke();}
    ctx.textAlign='center';ctx.font='900 54px system-ui';ctx.fillStyle='#fff';
    ctx.fillText(n>0?n:'',W/2,H*0.30+110);
  }
}
function drawTitle(){
  ctx.fillStyle='rgba(10,16,28,0.45)';ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';
  ctx.font='900 92px system-ui';ctx.lineWidth=14;ctx.strokeStyle='rgba(16,20,32,0.9)';
  ctx.strokeText('METEOR KART GP',W/2,H*0.34);
  const g=ctx.createLinearGradient(W/2-420,0,W/2+420,0);
  g.addColorStop(0,'#ffd166');g.addColorStop(0.55,'#ff9f1c');g.addColorStop(1,'#ef476f');
  ctx.fillStyle=g;ctx.fillText('METEOR KART GP',W/2,H*0.34);
  ctx.font='700 25px system-ui';ctx.fillStyle='#fff';
  ctx.fillText('3 laps · 8 karts · drift for boost · grab the ? boxes',W/2,H*0.34+52);
  panel(W/2-330,H*0.34+86,660,118);
  ctx.font='600 21px system-ui';ctx.fillStyle='#e8ecf4';
  ctx.fillText('Drive   ↑ ↓ ← →   or   W A S D',W/2,H*0.34+126);
  ctx.fillText('Drift   SHIFT      Use item   SPACE      Restart   R',W/2,H*0.34+162);
  const pulse=0.72+Math.sin(performance.now()/320)*0.28;
  ctx.globalAlpha=pulse;ctx.font='900 34px system-ui';ctx.fillStyle='#ffd166';
  ctx.fillText('TAP OR PRESS ENTER TO RACE',W/2,H*0.34+262);ctx.globalAlpha=1;
}
function drawFinish(){
  ctx.fillStyle='rgba(10,16,28,0.55)';ctx.fillRect(0,0,W,H);
  const p=player(),order=[...karts].sort((a,b)=>a.place-b.place);
  ctx.save();
  const fit=Math.min(1,H/574,W/624);
  ctx.translate(W/2,H/2);
  ctx.scale(fit,fit);
  ctx.translate(-W/2,-201);
  ctx.textAlign='center';ctx.font='900 72px system-ui';
  ctx.lineWidth=12;ctx.strokeStyle='rgba(16,20,32,0.9)';
  const head=p.place===1?'YOU WIN!':'FINISHED '+p.place+({2:'nd',3:'rd'}[p.place] ?? 'th');
  ctx.strokeText(head,W/2,0);ctx.fillStyle='#ffd166';ctx.fillText(head,W/2,0);
  ctx.font='700 24px system-ui';ctx.fillStyle='#fff';
  ctx.fillText('Your time  '+fmt(raceT),W/2,44);
  panel(W/2-230,70,460,8*40+26);
  order.forEach((k,i)=>{const y=112+i*40;
    ctx.fillStyle=k.color;ctx.beginPath();ctx.arc(W/2-186,y-7,9,0,TAU);ctx.fill();
    ctx.textAlign='left';ctx.font=(k.you?'800':'600')+' 23px system-ui';
    ctx.fillStyle=k.you?'#ffd166':'#eef2f8';
    ctx.fillText((i+1)+'.  '+k.name,W/2-162,y);
    ctx.textAlign='right';ctx.fillStyle='#b9c4d8';ctx.font='600 19px system-ui';
    ctx.fillText(k.finished?fmt(k.finished):'lap '+clamp(k.lap,1,LAPS),W/2+196,y);});
  ctx.textAlign='center';ctx.font='800 27px system-ui';ctx.fillStyle='#ffd166';
  ctx.fillText('TAP OR ENTER — race again',W/2,464);
  ctx.restore();
}
function render(){
  ctx.setTransform(DPR,0,0,DPR,0,0);
  const p=player();
  const look=0.32;
  const cam={x:p.x+p.vx*look,y:p.y+p.vy*look,z:clamp(Math.min(W,H)/880,0.62,1.05)};
  if(state==='title'){cam.x=SAMP[N-30].x;cam.y=SAMP[N-30].y;cam.z=clamp(Math.min(W,H)/1050,0.55,0.9);}
  ctx.save();
  ctx.translate(W/2+(Math.random()-0.5)*shake,H/2+(Math.random()-0.5)*shake);
  ctx.scale(cam.z,cam.z);ctx.translate(-cam.x,-cam.y);
  drawWorld(cam);
  ctx.restore();
  if(state==='title')drawTitle();
  else{drawHUD();if(state==='finished')drawFinish();}
}

// ---------- Demo / screenshot modes (?shot=start|play|end) ----------
const q=new URLSearchParams(location.search);
const demo=q.has('shot');
if(demo){
  const shot=q.get('shot');
  if(shot==='play'||shot==='end'){
    state='race';
    const steps=shot==='play'?60*11:60*240;
    for(let i=0;i<steps && state==='race';i++)step(1/60);
    banner='';bannerT=0;
  }
}
let last=performance.now(),acc=0;
function frame(now){
  if (document.body.hasAttribute('data-paused') || document.hidden) {
    last=now; requestAnimationFrame(frame); return;
  }

  acc+=Math.min(0.1,(now-last)/1000);last=now;
  while(acc>=1/120){step(1/120);acc-=1/120;}
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
