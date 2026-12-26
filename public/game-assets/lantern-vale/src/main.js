// Lantern Vale — night walks. A wall of dusk sweeps the valley west to east;
// only lit landmarks hold it back, each throwing a light-dome refuge. Race the
// front on foot or by lantern-cart, hang 5 festival lanterns, keep your flame
// alive in the dark (where wish-stars count double), talk to 14 named villagers,
// gather 24 wish-stars and 90 fireflies, cross 3 bridges, ride out wind gusts,
// and finish with a 60 sky-lantern festival and an S-grade score receipt.
// v4: patchwork fields, hills and a snow-capped northern mountain wall
// (terrain.js), a fox companion who sniffs out wish-stars, synth audio
// (audio.js) and a zooming camera that frames the distance.
import { makeTerrain, drawFields, drawHills, drawMountains, drawCliffs, drawWaterfall } from './terrain.js';
import { tone, chime, setWind } from './audio.js';
import { FAVORS, makeFavorState, favorProgress, favorComplete } from './quests.js';
import { comboNext, comboAlive, makeFlock, sheepPos, startle, ferryPos, ferryDock, FERRY } from './events.js';
import { drawSkyRoute, drawRouteSpine, drawNightFace } from './route.js';
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const W = 1280, H = 720;
const params = new URLSearchParams(location.search);
const shot = params.get('shot') || '';

// ---------- deterministic world ----------
let seed = 20261224;
const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
const WORLD = { w: 3400, h: 2500 };

const LANDMARKS = [
  { id:'village', name:'Ember Village', x:760, y:1500, kind:'village', color:'#e8a04c',
    task:'Pick up the five festival lanterns from Elder Wen.' },
  { id:'windmill', name:'Wheatwind Mill', x:1500, y:820, kind:'windmill', color:'#d9c26a',
    task:'Hang a lantern on the mill door for the miller.' },
  { id:'lighthouse', name:'Gullrest Light', x:2920, y:560, kind:'lighthouse', color:'#e6e2d4',
    task:'Carry a lantern up to the lighthouse keeper.' },
  { id:'shrine', name:'Pine Shrine', x:1180, y:420, kind:'shrine', color:'#b5543c',
    task:'Light the shrine lantern among the pines.' },
  { id:'market', name:'River Market', x:2050, y:1750, kind:'market', color:'#7fb069',
    task:'Deliver a lantern to the river-market stalls.' },
  { id:'observatory', name:'Star Observatory', x:2680, y:2050, kind:'observatory', color:'#8ea7d6',
    task:'Bring the last lantern to the astronomer.' },
];

// roads: polylines between landmarks (the route the minimap draws)
const ROADS = [
  [[760,1500],[1100,1280],[1500,820]], [[1500,820],[1180,420]],
  [[1500,820],[2150,700],[2920,560]], [[760,1500],[1400,1680],[2050,1750]],
  [[2050,1750],[2380,1920],[2680,2050]], [[2050,1750],[2350,1200],[2920,560]],
  [[1180,420],[1900,380],[2920,560]],
];
const river = []; for (let i=0;i<=40;i++){ const t=i/40; river.push([300+2900*t, 1080+Math.sin(t*9)*180+ t*500]); }

const trees=[], houses=[], rocks=[], flowers=[], npcs=[], fireflies=[];
for (let i=0;i<520;i++){ const x=rnd()*WORLD.w, y=rnd()*WORLD.h;
  if (LANDMARKS.some(l=>Math.hypot(l.x-x,l.y-y)<230)) continue;
  if (Math.hypot(1420-x,1060-y)<170||Math.hypot(1420-x,900-y)<150) continue; // keep hero clearings readable
  trees.push({x,y,s:.5+rnd()*.55,hue:rnd()}); }
for (let i=0;i<26;i++){ const a=rnd()*6.28, r=90+rnd()*260;
  houses.push({x:760+Math.cos(a)*r, y:1500+Math.sin(a)*r*.7, w:64+rnd()*40, hue:rnd()}); }
for (let i=0;i<160;i++) rocks.push({x:rnd()*WORLD.w,y:rnd()*WORLD.h,s:6+rnd()*22});
for (let i=0;i<700;i++) flowers.push({x:rnd()*WORLD.w,y:rnd()*WORLD.h,c:['#f2d16b','#e88ca0','#f5f0e1','#c39bd3'][i%4]});
const VILLAGERS = [
  ['Elder Wen','Before dark, child — the vale is counting on you.'],
  ['Miller Bram','Mind the sails! They turn faster when the wind smells of festival.'],
  ['Keeper Sella','From my light you can see every roof in the valley.'],
  ['Sister Pine','The shrine pines hum when a lantern is near. Listen…'],
  ['Trader Moss','River-market rule: a lit stall sells twice the plums.'],
  ['Astronomer Vale','Tonight the stars lean close. Bring my lantern, stargazer.'],
  ['Baker June','Festival buns at dusk — follow the smell of honey.'],
  ['Ferryman Cole','Three bridges, one river, and my boat for the lazy.'],
  ['Shepherd Ada','The sheep follow gold light. So do I, some evenings.'],
  ['Smith Rook','I forged the cart axles. Drive it like you stole the moon.'],
  ['Poet Lin','Five lanterns, five wishes — the sixth wish is yours.'],
  ['Gardener Rue','Wish-stars fall where the meadow is kindest. Gather them!'],
  ['Fisher Tam','Fireflies bite better than fish at dusk. Catch a jarful.'],
  ['Widow Hart','My husband hung the first lantern. Yours will be the finest.'],
];
for (let i=0;i<14;i++){ const l=LANDMARKS[i%LANDMARKS.length];
  npcs.push({x:l.x+(rnd()-.5)*300,y:l.y+(rnd()-.5)*220,ph:rnd()*6.28,home:l,
    name:VILLAGERS[i][0], line:VILLAGERS[i][1],
    c:['#c96f4a','#5b8e7d','#bc4b51','#4a6fa5','#e0b458'][i%5]}); }
for (let i=0;i<90;i++) fireflies.push({x:rnd()*WORLD.w,y:rnd()*WORLD.h,ph:rnd()*6.28});
// 24 wish-stars scattered along roads and meadows — a collectible detour chain
const wishStars=[];
for (let i=0;i<24;i++){ const r=ROADS[i%ROADS.length], p=r[i%r.length];
  wishStars.push({x:p[0]+(rnd()-.5)*520, y:p[1]+(rnd()-.5)*420, ph:rnd()*6.28, got:false}); }
// 3 plank bridges where the roads meet the river
const BRIDGES=[[1180,1210],[2050,1420],[2680,1560]];
const petals=[], dust=[], bursts=[], skyLanterns=[];
const flock=makeFlock(9);
const terrain = makeTerrain(rnd, WORLD);
// Ember the fox: follows you, sniffs the nearest wish-star, barks at the dark
const fox = { x: 720, y: 1660, ph: 0, sniff: null };
for (let i=0;i<60;i++) petals.push({x:rnd()*W, y:rnd()*H, ph:rnd()*6.28, s:3+rnd()*5});

// ---------- state ----------
const S = {
  mode: shot ? 'play' : 'title', t: 0, dayT: 0.32, // 0 dawn .. 1 night
  px: 760, py: 1620, dir: 1, walkPh: 0, moving:false,
  inCart:false, cartX: 860, cartY: 1560, cartA: -0.4, speed: 0,
  quest: 0, lanterns: 0, delivered: [], firefliesGot: 0, starsGot: 0,
  msg: '', msgT: 0, camX: 760, camY: 1500, keys:{}, done:false, bubble:null,
  flame: 100, caught: 0, vx: 0, vy: 0, gustT: 14, gust: 0, warnT: 0, startT: 0, zoom: 1, fav: makeFavorState(),
  combo: 0, comboT: 99, comboBonus: 0, sheepScatter: 0, ferryRides: 0,
};
if (shot==='start'){ S.mode='title'; S.dayT=.52; S.delivered=['windmill','shrine']; S.quest=2; S.lanterns=3; }
if (shot==='cover'){ // cover = real gameplay, wide: cart, fox, mill, river, front, map, task
  S.inCart=true; S.px=S.cartX=1420; S.py=S.cartY=1060; S.cartA=-.62; S.speed=360;
  S.quest=2; S.lanterns=4; S.delivered=['windmill']; S.dayT=.50; S.starsGot=9; S.firefliesGot=6;
  S.flame=78; S.zoom=.84; fox.x=1318; fox.y=1146;
  S.msg='The dusk front is coming — only lit landmarks hold it back!'; S.msgT=99;
  S.fav.active='jar'; S.fav.base={fireflies:1}; S.fav.done=['plums']; S.fav.upgrades={swiftCart:true};
  S.combo=5; S.comboT=1.2; S.comboBonus=320; }
if (shot==='play'){ S.px=2930; S.py=2130; S.quest=5; S.lanterns=1; S.dayT=.68; S.starsGot=15; S.firefliesGot=14;
  S.delivered=['windmill','lighthouse','shrine','market']; S.zoom=.92; fox.x=2840; fox.y=2180;
  S.bubble={name:'Astronomer Vale', text:'Your dome holds, stargazer. One lantern left — mine!', x:2680, y:2050, t:99};
  S.fav.active='stars'; S.fav.base={stars:10}; S.fav.done=['jar','plums','sheep']; S.fav.upgrades={flameGuard:true,swiftCart:true,brightDome:true};
  S.combo=3; S.comboT=2; S.comboBonus=180; }
if (shot==='drive'){ S.inCart=true; S.px=S.cartX=1880; S.py=S.cartY=1470; S.cartA=.18; S.speed=470; S.quest=4; S.lanterns=2; S.delivered=['windmill','lighthouse','shrine']; S.dayT=.60; S.starsGot=12; S.firefliesGot=9; S.flame=66; S.zoom=.88; fox.x=1760; fox.y=1550;
  S.msg='Sheep on the road — and the dusk front behind you. Drive!'; S.msgT=99;
  S.combo=7; S.comboT=.8; S.comboBonus=520; }
S.camX=S.px; S.camY=S.py;
if (shot==='cover'){ S.camX=1560; S.camY=920; }
if (shot==='drive'){ S.camX=2050; S.camY=1500; }
if (shot==='play'){ S.camX=2720; S.camY=1870; }
if (shot==='dusk'||shot==='festival'){ S.px=2560; S.py=2030; S.quest=6; S.lanterns=0;
  S.delivered=['windmill','lighthouse','shrine','market','observatory']; S.dayT=.80; S.done=true;
  S.starsGot=22; S.firefliesGot=38; S.zoom=.9; S.comboBonus=640;
  S.fav.done=['jar','plums','stars','sheep','letters','flame']; S.fav.bonus=400;
  for (let i=0;i<44;i++) skyLanterns.push({x:1850+rnd()*1400, y:1350+rnd()*850, ph:rnd()*6.28, s:.42+rnd()*.45}); }
if (shot && !['cover','drive','play'].includes(shot)){ S.camX=S.px; S.camY=S.py; }

addEventListener('gamepause', () => { S.keys = {}; });
addEventListener('blur', () => { S.keys = {}; });
addEventListener('keydown', e=>{ S.keys[e.key.toLowerCase()]=true;
  if (S.mode==='title' && (e.key==='Enter'||e.key===' ')) startGame();
  if (e.key.toLowerCase()==='e') interact();
  if (e.key.toLowerCase()==='m') S.showMap=!S.showMap;
});
addEventListener('keyup', e=>S.keys[e.key.toLowerCase()]=false);
cv.addEventListener('click', ()=>{ if (S.mode==='title') startGame(); });
function startGame(){ window.dispatchEvent(new Event('gamestart')); S.mode='play'; S.dayT=.18; S.startT=S.t; say('Night is walking in from the west. Get the lanterns from Elder Wen — fast!'); tone(523,.15); }
function say(m){ S.msg=m; S.msgT=6; }


function objective(){ return LANDMARKS[S.quest] || null; }
function interact(){
  if (S.mode!=='play') return;
  const nearCart = Math.hypot(S.px-S.cartX,S.py-S.cartY)<70;
  if (!S.inCart && nearCart){ S.inCart=true; say('You climb into the lantern-cart. W/S drive, A/D steer, E step down.'); tone(392); return; }
  if (S.inCart){ S.inCart=false; S.px=S.cartX+40; S.py=S.cartY+30; say('On foot again. The cart waits where you left it.'); return; }
  const o=objective();
  if (o && Math.hypot(S.px-o.x,S.py-o.y)<130){
    if (S.quest===0){ window.dispatchEvent(new Event('lanternpickup')); S.lanterns=5; S.quest=1; say('Elder Wen hands you five paper lanterns. "Before dark, child."'); }
    else { S.delivered.push(o.id); S.lanterns--; S.quest++; spawnBurst(o.x,o.y-70);
      say(S.quest>=LANDMARKS.length ? 'Every landmark glows. The festival can begin!' :
          `Lantern hung at ${o.name}. ${S.lanterns} to go — follow the gold route.`);
      if (S.quest>=LANDMARKS.length){ S.done=true; S.dayT=Math.max(S.dayT,.9); releaseSkyLanterns(60);} }
    chime([784,1046,1318]);
    return;
  }
  const dock=ferryDock(S.px,S.py);
  if (dock){ S.px=dock.x; S.py=dock.y; S.ferryRides++; spawnBurst(S.px,S.py-50);
    say(`Cole poles you across to the ${dock.side}. "Mind the lanterns, mind the dark."`); tone(440,.2); return; }
  talkToVillager();
}
function talkToVillager(){
  let best=null, bd=110;
  for (const n of npcs){ const d=Math.hypot(S.px-n.x,S.py-n.y); if (d<bd){ bd=d; best=n; } }
  if (best){ const fav=FAVORS.find(f=>f.giver===best.name && !S.fav.done.includes(f.id));
    if (fav && S.fav.active!==fav.id){ S.fav.active=fav.id;
      S.fav.base={fireflies:S.firefliesGot, stars:S.starsGot};
      S.bubble={name:best.name, text:`Favor — ${fav.name}: ${fav.ask}`, x:best.x, y:best.y, t:7};
      say(`New favor: ${fav.name} (reward: ${fav.rewardName})`); }
    else S.bubble={name:best.name, text:best.line, x:best.x, y:best.y, t:6};
    tone(659,.15); }
  else say('No one near. Villagers gather by the landmarks — press E to chat.');
}
function spawnBurst(x,y){ for (let i=0;i<26;i++){ const a=rnd()*6.28, v=40+rnd()*130;
  bursts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,t:0}); } }
function releaseSkyLanterns(n){ for (let i=0;i<n;i++)
  skyLanterns.push({x:S.px+(rnd()-.5)*1500, y:S.py+200+rnd()*500, ph:rnd()*6.28, s:.6+rnd()*.9}); }

function frontX(){ return -520 + Math.max(0,(S.dayT-.18)/.77)*4320; }
function inDome(x,y){ return LANDMARKS.some(l=>(S.delivered.includes(l.id)||(l.id==='village'&&S.quest>0)) && Math.hypot(x-l.x,y-l.y)<(S.fav.upgrades.brightDome?530:400)); }
function inDark(){ return !S.done && S.px < frontX() && !inDome(S.px,S.py); }
function checkFavor(){ const fav=FAVORS.find(f=>f.id===S.fav.active); if (!fav) return;
  if (favorComplete(fav,S)){ S.fav.done.push(fav.id); S.fav.active=null;
    if (fav.reward==='score') S.fav.bonus+=400; else S.fav.upgrades[fav.reward]=true;
    spawnBurst(S.px,S.py-60); chime([1046,1318,1568]);
    say(`Favor done: ${fav.name}! ${fav.rewardName}`); } }
function score(){ const timeBonus=S.done?Math.max(0,Math.round((1-S.dayT)*3000)):0;
  return S.delivered.length*1000 + S.starsGot*60 + S.firefliesGot*25 - S.caught*350 + timeBonus + S.fav.bonus + S.fav.done.length*150 + S.comboBonus; }
function grade(){ const v=score(); return v>=8200?'S':v>=6800?'A':v>=5200?'B':v>=3600?'C':'D'; }
function update(dt){
  S.t+=dt; if (S.msgT>0) S.msgT-=dt;
  if (S.mode!=='play') return;
  if (!shot) S.dayT=Math.min(1, S.dayT + dt/780); // afternoon into night; the front rides this clock
  const dark=inDark();
  if (dark){ S.flame-=(S.fav.upgrades.flameGuard?6.5:13)*dt; S.warnT-=dt;
    if (S.warnT<=0){ S.warnT=2.2; tone(196,.3); }
    if (S.flame<=0){ S.caught++; S.flame=100;
      const safe=LANDMARKS.filter(l=>S.delivered.includes(l.id)||l.id==='village')
        .sort((a,b)=>Math.hypot(a.x-S.px,a.y-S.py)-Math.hypot(b.x-S.px,b.y-S.py))[0];
      S.px=safe.x+60; S.py=safe.y+80; if (S.inCart){ S.cartX=S.px; S.cartY=S.py; S.speed=0; }
      say(`The dark took your flame! You wake in the light of ${safe.name}.`); tone(147,.5); } }
  else S.flame=Math.min(100,S.flame+16*dt);
  // wind gusts: telegraphed, push east, stronger in the cart
  S.gustT-=dt; if (S.gustT<=0){ S.gustT=15+rnd()*8; S.gust=3; say('Wind gust! The vale pushes you east — steer into it.'); tone(880,.12); }
  if (S.gust>0){ S.gust-=dt; const push=(S.inCart?95:55)*dt;
    S.px=clamp(S.px+push,40,WORLD.w-40); if (S.inCart) S.cartX=S.px; }
  const k=S.keys, run=k['shift']?1.7:1;
  if (S.inCart){
    if (k['w']||k['arrowup']) S.speed=Math.min(dark?270:(S.fav.upgrades.swiftCart?545:460),S.speed+300*dt);
    else if (k['s']||k['arrowdown']) S.speed=Math.max(-120,S.speed-320*dt);
    else S.speed*=Math.pow(.4,dt);
    if (k['a']||k['arrowleft']) S.cartA-=1.9*dt*Math.sign(S.speed||1);
    if (k['d']||k['arrowright']) S.cartA+=1.9*dt*Math.sign(S.speed||1);
    S.cartX=clamp(S.cartX+Math.cos(S.cartA)*S.speed*dt,60,WORLD.w-60);
    S.cartY=clamp(S.cartY+Math.sin(S.cartA)*S.speed*dt,60,WORLD.h-60);
    S.px=S.cartX; S.py=S.cartY; S.moving=Math.abs(S.speed)>10;
  } else {
    let dx=(k['d']||k['arrowright']?1:0)-(k['a']||k['arrowleft']?1:0);
    let dy=(k['s']||k['arrowdown']?1:0)-(k['w']||k['arrowup']?1:0);
    S.moving=!!(dx||dy);
    const m=Math.hypot(dx,dy)||1, sp=(dark?150:228)*run;
    S.vx+=((S.moving?dx/m*sp:0)-S.vx)*Math.min(1,dt*9);
    S.vy+=((S.moving?dy/m*sp:0)-S.vy)*Math.min(1,dt*9);
    S.px=clamp(S.px+S.vx*dt,40,WORLD.w-40); S.py=clamp(S.py+S.vy*dt,40,WORLD.h-40);
    if (S.moving){ if (dx) S.dir=Math.sign(dx); S.walkPh+=dt*11*run; }
  }
  for (const n of npcs){ n.x=n.home.x+Math.sin(S.t*.14+n.ph)*150; n.y=n.home.y+Math.cos(S.t*.11+n.ph)*95; }
  S.comboT+=dt; if (!comboAlive(S.comboT)) S.combo=0;
  const scattered=startle(flock,S.px,S.py,S.inCart?Math.abs(S.speed):Math.hypot(S.vx,S.vy),S.t);
  if (scattered>2 && S.t-S.sheepScatter>9){ S.sheepScatter=S.t; say('The flock scatters! Shepherd Ada laughs somewhere behind you.'); tone(988,.14); }
  updateFox(dt); setWind(S.gust>0);
  if (S.bubble){ S.bubble.t-=dt; if (S.bubble.t<=0) S.bubble=null; }
  collectWishStars(); collectFireflies(); checkFavor();
  if (S.inCart && Math.abs(S.speed)>90 && rnd()<.6)
    dust.push({x:S.cartX-Math.cos(S.cartA)*46, y:S.cartY-Math.sin(S.cartA)*46+14, t:0});
  for (let i=dust.length-1;i>=0;i--){ dust[i].t+=dt; if (dust[i].t>.8) dust.splice(i,1); }
  for (let i=bursts.length-1;i>=0;i--){ const b=bursts[i]; b.t+=dt; b.x+=b.vx*dt; b.y+=b.vy*dt; b.vy+=90*dt;
    if (b.t>1.1) bursts.splice(i,1); }
  for (const l of skyLanterns){ l.y-=dt*26*l.s; l.x+=Math.sin(S.t*.7+l.ph)*dt*14; }
  S.camX += (S.px-S.camX)*Math.min(1,dt*4); S.camY += (S.py-S.camY)*Math.min(1,dt*4);
}
function updateFox(dt){
  const tx=S.px-56*S.dir, ty=S.py+34, d=Math.hypot(tx-fox.x,ty-fox.y);
  if (d>26){ const sp=Math.min(430,120+d*1.6);
    fox.x+=(tx-fox.x)/d*sp*dt; fox.y+=(ty-fox.y)/d*sp*dt; fox.ph+=dt*13; }
  // sniff: point at the nearest ungathered wish-star within scent range
  fox.sniff=null; let bd=S.fav.upgrades.starMagnet?980:620;
  for (const s of wishStars){ if (s.got) continue;
    const dd=Math.hypot(s.x-fox.x,s.y-fox.y); if (dd<bd){ bd=dd; fox.sniff=s; } }
}
function drawFox(){
  shadow(fox.x,fox.y+8,24);
  const bob=Math.abs(Math.sin(fox.ph))*3, wag=Math.sin(S.t*7)*.5;
  ctx.save(); ctx.translate(fox.x,fox.y-bob);
  ctx.scale(S.px>=fox.x?1:-1,1);
  ctx.strokeStyle='#c96a2e'; ctx.lineWidth=9; ctx.lineCap='round'; // tail
  ctx.beginPath(); ctx.moveTo(-20,0); ctx.quadraticCurveTo(-40,-12+wag*8,-44,-26+wag*10); ctx.stroke();
  ctx.strokeStyle='#f5ead8'; ctx.lineWidth=7;
  ctx.beginPath(); ctx.moveTo(-42,-22+wag*10); ctx.lineTo(-44,-26+wag*10); ctx.stroke();
  ctx.fillStyle='#e07f35'; ctx.beginPath(); ctx.ellipse(0,0,27,15,0,0,6.29); ctx.fill(); // body
  ctx.fillStyle='#f5ead8'; ctx.beginPath(); ctx.ellipse(2,6,20,9,0,0,6.29); ctx.fill();
  ctx.strokeStyle='#b85c24'; ctx.lineWidth=6; // legs
  const lp=Math.sin(fox.ph)*8;
  ctx.beginPath(); ctx.moveTo(-16,10); ctx.lineTo(-16+lp,24); ctx.moveTo(16,10); ctx.lineTo(16-lp,24); ctx.stroke();
  ctx.fillStyle='#e07f35'; ctx.beginPath(); ctx.arc(28,-12,13,0,6.29); ctx.fill(); // head
  ctx.beginPath(); ctx.moveTo(20,-22); ctx.lineTo(24,-36); ctx.lineTo(30,-23); ctx.closePath(); ctx.fill(); // ears
  ctx.beginPath(); ctx.moveTo(30,-23); ctx.lineTo(37,-35); ctx.lineTo(39,-20); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#f5ead8'; ctx.beginPath(); ctx.ellipse(39,-8,9,6,0,0,6.29); ctx.fill(); // muzzle
  ctx.fillStyle='#2c2118'; ctx.beginPath(); ctx.arc(46,-10,3,0,6.29); ctx.fill();
  ctx.beginPath(); ctx.arc(31,-15,2.6,0,6.29); ctx.fill(); // eye
  ctx.restore();
  if (fox.sniff && S.mode==='play'){ // scent trail to the star Ember smells
    ctx.strokeStyle='rgba(255,233,138,.75)'; ctx.lineWidth=3; ctx.setLineDash([2,11]);
    ctx.lineDashOffset=-S.t*34; ctx.beginPath();
    ctx.moveTo(fox.x,fox.y-26);
    ctx.quadraticCurveTo((fox.x+fox.sniff.x)/2, Math.min(fox.y,fox.sniff.y)-90, fox.sniff.x, fox.sniff.y-18);
    ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#ffe98a'; ctx.font='bold 15px Georgia'; ctx.textAlign='center';
    ctx.fillText('Ember smells a wish-star!', fox.x, fox.y-52); }
}
function bumpCombo(){ const c=comboNext(S.combo,S.comboT);
  S.combo=c.chain; S.comboT=0; S.comboBonus+=c.bonus; return c; }
function collectWishStars(){ for (const s of wishStars){
  if (!s.got && Math.hypot(s.x-S.px,s.y-S.py)<(S.fav.upgrades.starMagnet?96:42)){ s.got=true; const dbl=inDark()?2:1;
    const c=bumpCombo();
    S.starsGot=Math.min(24,S.starsGot+dbl); spawnBurst(s.x,s.y);
    say(dbl>1?`Wish-star in the dark counts double! ${S.starsGot}/24`:
        c.mult>1?`Star chain x${c.mult}! ${S.starsGot}/24 — keep the combo alive!`:
        `Wish-star gathered! ${S.starsGot}/24 — the meadow keeps your wish.`); tone(1568,.18); } } }
function collectFireflies(){ for (const f of fireflies){
  if (Math.hypot(f.x-S.px,f.y-S.py)<36 && S.dayT>.55){ f.x=-999; S.firefliesGot++; bumpCombo(); tone(1318,.12);} } }
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
function mix(c1,c2,t){ const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
  const A=p(c1),B=p(c2); return `rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],t))).join(',')})`; }
function skyColors(){ const d=S.dayT;
  if (d<.5) return {grass:mix('#79a95c','#8fae4e',d*2), dark:0};
  if (d<.8) return {grass:mix('#8fae4e','#5d6e46',(d-.5)/.3), dark:(d-.5)/.3*.45};
  return {grass:mix('#5d6e46','#2c3a34',(d-.8)/.2), dark:.45+(d-.8)/.2*.4};
}

// ---------- drawing ----------
function draw(){
  const sky=skyColors();
  ctx.fillStyle=sky.grass; ctx.fillRect(0,0,W,H);
  const z=S.zoom, cx=S.camX-W/2/z, cy=S.camY-H/2/z;
  const view={x:cx,y:cy,w:W/z,h:H/z};
  ctx.save(); ctx.translate(W/2,H/2); ctx.scale(z,z); ctx.translate(-S.camX,-S.camY);
  drawFields(ctx,terrain,view); drawHills(ctx,terrain,view);
  for (let i=0;i<9;i++){ // cloud shadows drift at parallax speed over the vale
    const px=((i*613+S.t*26)%(WORLD.w+900))-450, py=(i*431)%WORLD.h;
    ctx.fillStyle='rgba(30,48,66,.13)'; ctx.beginPath();
    ctx.ellipse(px,py,300,105,.3,0,6.29); ctx.ellipse(px+170,py+36,200,80,.3,0,6.29); ctx.fill(); }
  drawMountains(ctx,terrain,view,sky.dark);
  // meadow patches
  for (let i=0;i<70;i++){ const x=(i*977)%WORLD.w, y=(i*613)%WORLD.h;
    ctx.fillStyle=i%2?'rgba(255,255,220,.05)':'rgba(30,60,30,.07)';
    ctx.beginPath(); ctx.ellipse(x,y,240,130,i,0,6.29); ctx.fill(); }
  // river + lake
  ctx.strokeStyle='#5d94b8'; ctx.lineWidth=54; ctx.lineCap='round'; ctx.beginPath();
  river.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=6; ctx.stroke();
  ctx.fillStyle='#5d94b8'; ctx.beginPath(); ctx.ellipse(3050,700,330,210,.4,0,6.29); ctx.fill();
  drawCliffs(ctx,terrain,view); drawWaterfall(ctx,2960,760,S.t);
  ctx.fillStyle='rgba(255,240,190,.55)'; // low-sun sparkle on the river
  for (let i=0;i<46;i++){ const p=river[i%river.length];
    const sx=p[0]+Math.sin(i*7.3+S.t*2)*20, sy=p[1]+Math.cos(i*5.1)*16;
    if (sx>cx&&sx<cx+view.w&&sy>cy&&sy<cy+view.h) ctx.fillRect(sx,sy,9,2.4); }
  for (const b of BRIDGES) drawBridge(b[0],b[1]);
  // roads
  for (const r of ROADS){ ctx.strokeStyle='#c9a86a'; ctx.lineWidth=30; ctx.beginPath();
    r.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke();
    ctx.strokeStyle='rgba(120,90,50,.5)'; ctx.lineWidth=3; ctx.setLineDash([16,20]); ctx.stroke(); ctx.setLineDash([]); }
  drawSkyRoute(ctx, LANDMARKS, S.delivered, S.quest, S.t);
  // route to objective
  const o=objective();
  if (o && S.mode==='play'){ ctx.strokeStyle='rgba(255,205,80,.9)'; ctx.lineWidth=5; ctx.setLineDash([4,14]);
    ctx.lineDashOffset=-S.t*40; ctx.beginPath(); ctx.moveTo(S.px,S.py); ctx.lineTo(o.x,o.y); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#ffcd50'; ctx.beginPath(); ctx.arc(o.x,o.y-90+Math.sin(S.t*3)*8,13,0,6.29); ctx.fill();
    ctx.fillStyle='#5a3d00'; ctx.font='bold 17px Georgia'; ctx.textAlign='center'; ctx.fillText('!',o.x,o.y-84+Math.sin(S.t*3)*8); }
  for (const f of flowers){ if (f.x<cx-20||f.x>cx+view.w+20||f.y<cy-20||f.y>cy+view.h+20) continue;
    ctx.fillStyle=f.c; ctx.beginPath(); ctx.arc(f.x,f.y,3,0,6.29); ctx.fill(); }
  for (const r of rocks){ ctx.fillStyle='#8d9299'; ctx.beginPath(); ctx.ellipse(r.x,r.y,r.s,r.s*.65,0,0,6.29); ctx.fill(); }
  for (const h of houses) drawHouse(h);
  // depth-sorted: trees, landmarks, npcs, cart, player
  const ents=[];
  for (const t of trees) if (t.x>cx-80&&t.x<cx+view.w+80&&t.y>cy-140&&t.y<cy+view.h+80) ents.push({y:t.y,f:()=>drawTree(t)});
  for (const l of LANDMARKS) ents.push({y:l.y+40,f:()=>drawLandmark(l)});
  for (const n of npcs) ents.push({y:n.y,f:()=>drawPerson(n.x,n.y,n.c,Math.sin(S.t*4+n.ph)*.4,1)});
  for (const sh of flock){ const p=sheepPos(sh,S.t);
    if (p.x>cx-60&&p.x<cx+view.w+60&&p.y>cy-60&&p.y<cy+view.h+60) ents.push({y:p.y,f:()=>drawSheep(p,sh)}); }
  ents.push({y:ferryPos(S.t).y+8,f:drawFerry});
  ents.push({y:S.cartY+10,f:drawCart});
  ents.push({y:fox.y+6,f:drawFox});
  if (!S.inCart) ents.push({y:S.py,f:()=>drawPerson(S.px,S.py,'#31556e',S.moving?Math.sin(S.walkPh):0,S.dir,true)});
  ents.sort((a,b)=>a.y-b.y).forEach(e=>e.f());
  drawWishStars(); drawCartDust(); drawBursts();
  if (S.bubble) drawSpeechBubble(S.bubble);
  // fireflies + lantern glow at night
  if (S.dayT>.5){ for (const f of fireflies){ if (f.x<0) continue;
      const a=.35+.65*Math.abs(Math.sin(S.t*2+f.ph));
      ctx.fillStyle=`rgba(255,230,140,${a})`; ctx.beginPath();
      ctx.arc(f.x+Math.sin(S.t+f.ph)*22,f.y+Math.cos(S.t*1.3+f.ph)*16,3.2,0,6.29); ctx.fill(); } }
  ctx.restore();
  if (sky.dark>0){ ctx.fillStyle=`rgba(16,24,54,${sky.dark})`; ctx.fillRect(0,0,W,H); }
  drawDuskFront();
  drawSkyLanterns(); drawDriftingPetals();
  if (S.dayT>.55){ // warm lantern light around player
    const g=ctx.createRadialGradient(W/2,H/2,40,W/2,H/2,340);
    g.addColorStop(0,'rgba(255,190,90,.30)'); g.addColorStop(1,'rgba(255,190,90,0)');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H); }
  drawHorizon(); drawForegroundCanopy();
  if (S.mode==='title') drawTitle(); else drawHUD(o);
}
function drawHorizon(){ // distant peaks strip, parallax against the camera
  if (S.camY>1550) return;
  const a=Math.max(0,Math.min(.8,(1550-S.camY)/800));
  ctx.save(); ctx.globalAlpha=a;
  for (const [par,base,col] of [[.18,118,'rgba(110,128,168,.55)'],[.34,150,'rgba(74,96,128,.75)']]){
    ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(0,base);
    for (let x=0;x<=W;x+=40){ const wx=x+S.camX*par;
      ctx.lineTo(x, base-46-Math.abs(Math.sin(wx*.004+par*9))*74-Math.abs(Math.sin(wx*.011))*26); }
    ctx.lineTo(W,base); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle='rgba(250,252,255,.8)';
  for (let x=20;x<W;x+=160){ const wx=x+S.camX*.34, y=150-46-Math.abs(Math.sin(wx*.004+3.06))*74-Math.abs(Math.sin(wx*.011))*26;
    ctx.beginPath(); ctx.moveTo(x-16,y+17); ctx.lineTo(x,y); ctx.lineTo(x+16,y+17); ctx.lineTo(x+5,y+11); ctx.lineTo(x-4,y+19); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
function drawForegroundCanopy(){ // near leaves frame the shot, slowest parallax
  ctx.save();
  for (const [cx0,flip] of [[-30,1],[W+30,-1]]){
    for (let i=0;i<16;i++){ const x=cx0+flip*((i*47)%190), y=H-((i*61)%170)+30;
      ctx.fillStyle=i%3?'rgba(24,52,34,.5)':'rgba(46,84,44,.55)';
      ctx.beginPath(); ctx.ellipse(x,y,58,30,flip*.6,0,6.29); ctx.fill(); } }
  ctx.restore(); }
function drawDuskFront(){
  const z=S.zoom, fx=S.done?-9999:W/2+(frontX()-S.camX)*z;
  if (fx>-80){ // the wall of night, wavy edge, stars inside
    const g=ctx.createLinearGradient(Math.max(0,fx-520),0,Math.max(1,fx),0);
    g.addColorStop(0,'rgba(8,12,38,.88)'); g.addColorStop(.82,'rgba(20,22,58,.80)'); g.addColorStop(1,'rgba(64,44,96,.55)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(0,0);
    for (let y=0;y<=H;y+=36) ctx.lineTo(fx+Math.sin(y*.018+S.t*1.6)*26,y);
    ctx.lineTo(0,H); ctx.closePath(); ctx.fill();
    ctx.fillStyle='rgba(255,244,200,.9)';
    for (let i=0;i<90;i++){ const x=(i*173)%Math.max(1,fx-10), y=(i*271)%H;
      if (x<fx-24) ctx.fillRect(x,y,2.2,2.2); }
    ctx.strokeStyle='rgba(255,170,90,.75)'; ctx.lineWidth=3; ctx.beginPath();
    for (let y=0;y<=H;y+=36){ const x=fx+Math.sin(y*.018+S.t*1.6)*26; if(y)ctx.lineTo(x,y);else ctx.moveTo(x,y); } ctx.stroke();
    if (fx>60&&fx<W-40){ ctx.save(); ctx.translate(fx-16,H/2); ctx.rotate(-Math.PI/2);
      ctx.fillStyle='#cdbcf2'; ctx.font='bold 19px Georgia'; ctx.textAlign='center';
      ctx.fillText('☾  T H E   D U S K   F R O N T  ☾',0,0); ctx.restore(); }
    drawNightFace(ctx, fx, H, S.t); }
  // light domes over lit landmarks hold the night back
  for (const l of LANDMARKS){ if (!S.delivered.includes(l.id)&&!(l.id==='village'&&S.quest>0)) continue;
    const x=W/2+(l.x-S.camX)*z, y=H/2+(l.y-S.camY)*z; if (x<-440||x>W+440||y<-440||y>H+440) continue;
    const g=ctx.createRadialGradient(x,y-40*z,30,x,y-40*z,400*z);
    g.addColorStop(0,'rgba(255,205,110,.34)'); g.addColorStop(.75,'rgba(255,190,90,.13)'); g.addColorStop(1,'rgba(255,190,90,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y-40*z,400*z,0,6.29); ctx.fill();
    ctx.strokeStyle='rgba(255,215,140,.35)'; ctx.lineWidth=2; ctx.setLineDash([7,11]);
    ctx.beginPath(); ctx.arc(x,y-40*z,392*z,0,6.29); ctx.stroke(); ctx.setLineDash([]); }
  if (S.gust>0){ ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=2.5;
    for (let i=0;i<14;i++){ const y=(i*97+S.t*260)%H, x=(i*211+S.t*900)%(W+160)-80;
      ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+64,y-7); ctx.stroke(); } }
}
function shadow(x,y,rx){ ctx.fillStyle='rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x,y,rx,rx*.32,0,0,6.29); ctx.fill(); }
function drawSheep(p,sh){ shadow(p.x,p.y+10,22);
  const graze=Math.sin(S.t*.9+sh.ph)>.2?7:0, hop=Math.min(10,Math.hypot(sh.fleeX,sh.fleeY)*.06);
  ctx.fillStyle='#f4efe2'; for (const [dx,dy,r] of [[0,-14,17],[-13,-8,12],[13,-8,12],[0,-22,13]]){
    ctx.beginPath(); ctx.arc(p.x+dx,p.y+dy-hop,r,0,6.29); ctx.fill(); }
  ctx.fillStyle='#4a3a30'; ctx.beginPath(); ctx.ellipse(p.x+19,p.y-12+graze-hop,8,6.5,.4,0,6.29); ctx.fill();
  ctx.strokeStyle='#4a3a30'; ctx.lineWidth=4; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(p.x-9,p.y+2-hop); ctx.lineTo(p.x-9,p.y+13); ctx.moveTo(p.x+9,p.y+2-hop); ctx.lineTo(p.x+9,p.y+13); ctx.stroke(); }
function drawFerry(){ const f=ferryPos(S.t);
  for (const [dx,dy,label] of [[FERRY.ax,FERRY.ay,'FERRY'],[FERRY.bx,FERRY.by,'FERRY']]){
    ctx.fillStyle='#6b4a2f'; ctx.fillRect(dx-6,dy-34,12,40);
    ctx.fillStyle='#f0e2c8'; roundRect(dx-34,dy-62,68,26,6); ctx.fill();
    ctx.fillStyle='#5a4030'; ctx.font='bold 14px Georgia'; ctx.textAlign='center'; ctx.fillText(label,dx,dy-44); }
  shadow(f.x,f.y+12,44);
  ctx.fillStyle='#8a5a3c'; ctx.beginPath();
  ctx.moveTo(f.x-52,f.y); ctx.lineTo(f.x+52,f.y); ctx.lineTo(f.x+38,f.y+22); ctx.lineTo(f.x-38,f.y+22); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#a8744c'; ctx.fillRect(f.x-46,f.y-7,92,9);
  drawPerson(f.x+16,f.y-4,'#4a6fa5',0,1);
  ctx.strokeStyle='#6b4a2f'; ctx.lineWidth=4; ctx.beginPath();
  ctx.moveTo(f.x+24,f.y-46); ctx.lineTo(f.x+40,f.y+18); ctx.stroke();
  drawLantern(f.x-34,f.y-26); }
function drawTree(t){ // long dusk shadow raking east
  ctx.fillStyle='rgba(38,52,40,.28)'; ctx.beginPath();
  ctx.ellipse(t.x+52*t.s,t.y+8*t.s,58*t.s,13*t.s,.12,0,6.29); ctx.fill();
  shadow(t.x,t.y,26*t.s);
  ctx.fillStyle='#6b4a2f'; ctx.fillRect(t.x-4*t.s,t.y-26*t.s,8*t.s,28*t.s);
  const c=t.hue>.75?'#c97b4a':(t.hue>.4?'#3f7a44':'#2f6338');
  ctx.fillStyle=c; for (const [dx,dy,r] of [[0,-58,34],[-24,-38,24],[24,-38,24]]){
    ctx.beginPath(); ctx.arc(t.x+dx*t.s,t.y+dy*t.s,r*t.s,0,6.29); ctx.fill(); }
  ctx.fillStyle='rgba(255,255,255,.14)'; ctx.beginPath(); ctx.arc(t.x-10*t.s,t.y-66*t.s,15*t.s,0,6.29); ctx.fill(); }
function drawHouse(h){ shadow(h.x,h.y+24,h.w*.62);
  ctx.fillStyle='#f0e2c8'; ctx.fillRect(h.x-h.w/2,h.y-h.w*.42,h.w,h.w*.72);
  ctx.fillStyle=h.hue>.5?'#a6503c':'#7d5a43'; ctx.beginPath();
  ctx.moveTo(h.x-h.w*.62,h.y-h.w*.42); ctx.lineTo(h.x,h.y-h.w*.95); ctx.lineTo(h.x+h.w*.62,h.y-h.w*.42); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#5a4030'; ctx.fillRect(h.x-9,h.y-4,18,34);
  ctx.fillStyle=S.dayT>.55?'#ffd97a':'#bcd6e8'; ctx.fillRect(h.x-h.w*.34,h.y-h.w*.24,15,15); ctx.fillRect(h.x+h.w*.2,h.y-h.w*.24,15,15); }
function drawLandmark(l){ const lit=S.delivered.includes(l.id);
  ctx.font='600 19px Georgia'; ctx.textAlign='center';
  ctx.fillStyle='rgba(20,30,20,.55)'; const w=ctx.measureText(l.name).width+22;
  roundRect(l.x-w/2,l.y-178,w,28,8); ctx.fill();
  ctx.fillStyle='#fff6df'; ctx.fillText(l.name,l.x,l.y-158);
  if (l.kind==='windmill'){ shadow(l.x,l.y,52);
    ctx.fillStyle='#e8dcc0'; ctx.beginPath(); ctx.moveTo(l.x-34,l.y); ctx.lineTo(l.x-20,l.y-128);
    ctx.lineTo(l.x+20,l.y-128); ctx.lineTo(l.x+34,l.y); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#8a5a3c'; ctx.beginPath(); ctx.moveTo(l.x-28,l.y-126); ctx.lineTo(l.x,l.y-162); ctx.lineTo(l.x+28,l.y-126); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.translate(l.x,l.y-128); ctx.rotate(S.t*.5);
    ctx.fillStyle='#f5efe0'; for (let i=0;i<4;i++){ ctx.rotate(Math.PI/2); ctx.fillRect(4,-6,62,12); ctx.strokeStyle='#c9b489'; ctx.strokeRect(4,-6,62,12);} ctx.restore();
    ctx.fillStyle='#5a4030'; ctx.fillRect(l.x-11,l.y-38,22,38); }
  else if (l.kind==='lighthouse'){ shadow(l.x,l.y,46);
    for (let i=0;i<5;i++){ ctx.fillStyle=i%2?'#c94f42':'#f2ead8';
      const w0=44-i*5; ctx.fillRect(l.x-w0/2,l.y-30-i*30,w0,30); }
    ctx.fillStyle='#33424f'; ctx.fillRect(l.x-17,l.y-196,34,20);
    ctx.fillStyle=lit||S.dayT>.6?'#ffe08a':'#9fb6c4'; ctx.beginPath(); ctx.arc(l.x,l.y-186,10,0,6.29); ctx.fill();
    if (S.dayT>.55){ ctx.fillStyle='rgba(255,224,138,.16)'; ctx.beginPath();
      ctx.moveTo(l.x,l.y-186); ctx.arc(l.x,l.y-186,330,S.t*.35,S.t*.35+.42); ctx.closePath(); ctx.fill(); } }
  else if (l.kind==='shrine'){ shadow(l.x,l.y,60);
    ctx.fillStyle='#b5543c'; ctx.fillRect(l.x-58,l.y-104,12,104); ctx.fillRect(l.x+46,l.y-104,12,104);
    ctx.fillRect(l.x-78,l.y-122,156,14); ctx.fillRect(l.x-64,l.y-88,128,10);
    ctx.fillStyle='#e8dcc0'; ctx.fillRect(l.x-30,l.y-52,60,52);
    ctx.fillStyle='#7d5a43'; ctx.beginPath(); ctx.moveTo(l.x-44,l.y-52); ctx.lineTo(l.x,l.y-84); ctx.lineTo(l.x+44,l.y-52); ctx.closePath(); ctx.fill(); }
  else if (l.kind==='market'){ for (let i=-1;i<=1;i++){ const x=l.x+i*118;
      shadow(x,l.y,58); ctx.fillStyle='#8a6a48'; ctx.fillRect(x-46,l.y-34,92,34);
      ctx.fillStyle=['#c96f4a','#7fb069','#e0b458'][i+1]; ctx.beginPath();
      ctx.moveTo(x-58,l.y-34); ctx.lineTo(x,l.y-84); ctx.lineTo(x+58,l.y-34); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#f2d16b'; for (let j=0;j<5;j++){ ctx.beginPath(); ctx.arc(x-32+j*16,l.y-18,7,0,6.29); ctx.fill(); } } }
  else if (l.kind==='observatory'){ shadow(l.x,l.y,62);
    ctx.fillStyle='#cfd6e4'; ctx.fillRect(l.x-52,l.y-76,104,76);
    ctx.fillStyle='#8ea7d6'; ctx.beginPath(); ctx.arc(l.x,l.y-76,56,Math.PI,0); ctx.fill();
    ctx.save(); ctx.translate(l.x+8,l.y-108); ctx.rotate(-.7);
    ctx.fillStyle='#e8c872'; ctx.fillRect(0,-8,104,16); ctx.fillStyle='#33424f'; ctx.fillRect(96,-11,14,22); ctx.restore();
    ctx.fillStyle='#5a4030'; ctx.fillRect(l.x-11,l.y-40,22,40); }
  else { // village well + elder
    shadow(l.x,l.y,44); ctx.fillStyle='#9aa0a6'; ctx.beginPath(); ctx.ellipse(l.x,l.y,42,20,0,0,6.29); ctx.fill();
    ctx.fillStyle='#5d94b8'; ctx.beginPath(); ctx.ellipse(l.x,l.y-3,32,14,0,0,6.29); ctx.fill();
    ctx.fillStyle='#6b4a2f'; ctx.fillRect(l.x-40,l.y-72,7,72); ctx.fillRect(l.x+33,l.y-72,7,72);
    ctx.fillStyle='#a6503c'; ctx.beginPath(); ctx.moveTo(l.x-52,l.y-70); ctx.lineTo(l.x,l.y-104); ctx.lineTo(l.x+52,l.y-70); ctx.closePath(); ctx.fill();
    drawPerson(l.x+66,l.y+16,'#7a4a6e',0,-1); }
  if (lit) drawFestivalBunting(l);
  if (lit || (l.id==='village'&&S.quest>0)) drawLantern(l.x+52,l.y-64);
}
function drawLantern(x,y){ const g=ctx.createRadialGradient(x,y,2,x,y,54);
  g.addColorStop(0,'rgba(255,205,100,.85)'); g.addColorStop(1,'rgba(255,205,100,0)');
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,54,0,6.29); ctx.fill();
  ctx.fillStyle='#ffb84d'; ctx.beginPath(); ctx.ellipse(x,y,13,17,0,0,6.29); ctx.fill();
  ctx.strokeStyle='#c46a1e'; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle='#8a4a12'; ctx.fillRect(x-7,y-21,14,5); }
function drawPerson(x,y,color,ph,dir,hero){
  shadow(x,y+4,17);
  const bob=Math.abs(ph)*3, leg=ph*9;
  ctx.strokeStyle='#3c3a44'; ctx.lineWidth=7; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(x,y-16-bob); ctx.lineTo(x-7+leg,y+2); ctx.moveTo(x,y-16-bob); ctx.lineTo(x+7-leg,y+2); ctx.stroke();
  ctx.fillStyle=color; roundRect(x-13,y-46-bob,26,34,9); ctx.fill();
  ctx.fillStyle='#f0c297'; ctx.beginPath(); ctx.arc(x,y-56-bob,11,0,6.29); ctx.fill();
  ctx.fillStyle=hero?'#e8a04c':'#4a3a30'; ctx.beginPath(); ctx.arc(x,y-60-bob,11.5,Math.PI,0); ctx.fill();
  if (hero){ ctx.fillRect(x-17,y-62-bob,34,5); // straw hat brim
    ctx.fillStyle='#c94f42'; roundRect(x-12,y-50-bob,24,8,4); ctx.fill(); // red scarf
    ctx.strokeStyle='#6b4a2f'; ctx.lineWidth=3.5; // lantern pole over the shoulder
    ctx.beginPath(); ctx.moveTo(x-dir*8,y-44-bob); ctx.lineTo(x+dir*30,y-72-bob); ctx.stroke();
    if (S.lanterns>0) drawLantern(x+dir*30,y-52-bob); }
}
function drawCart(){ ctx.save(); ctx.translate(S.cartX,S.cartY); ctx.rotate(S.cartA);
  shadow(0,16,52);
  ctx.fillStyle='#8a5a3c'; roundRect(-46,-26,92,52,10); ctx.fill();
  ctx.fillStyle='#a8744c'; roundRect(-40,-20,80,40,8); ctx.fill();
  ctx.fillStyle='#5d94b8'; roundRect(18,-18,24,36,7); ctx.fill(); // driver bench side
  ctx.fillStyle='#c96f4a'; ctx.beginPath(); // striped festival canopy
  ctx.moveTo(-44,-24); ctx.quadraticCurveTo(0,-58,44,-24); ctx.lineTo(36,-16);
  ctx.quadraticCurveTo(0,-42,-36,-16); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#f2e3c2'; for (let i=-3;i<=3;i+=2) ctx.fillRect(i*11-4,-46+Math.abs(i)*3,8,22);
  for (let i=0;i<5;i++){ ctx.fillStyle=['#ffb84d','#e88ca0','#7fb069','#8ea7d6','#f2d16b'][i];
    ctx.beginPath(); ctx.ellipse(-36+i*18,-13,5.5,7,0,0,6.29); ctx.fill(); } // canopy lanterns
  for (const [x,y] of [[-30,-30],[30,-30],[-30,30],[30,30]]){
    ctx.fillStyle='#3c3a44'; ctx.beginPath(); ctx.arc(x,y,12,0,6.29); ctx.fill();
    ctx.fillStyle='#c9a86a'; ctx.beginPath(); ctx.arc(x,y,5,0,6.29); ctx.fill(); }
  ctx.restore();
  if (S.inCart) drawPerson(S.cartX,S.cartY-6,'#31556e',0,1,true);
  drawLantern(S.cartX+Math.cos(S.cartA)*52,S.cartY+Math.sin(S.cartA)*52-18);
}
function roundRect(x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }

function drawBridge(x,y){ ctx.save(); ctx.translate(x,y); ctx.rotate(.5);
  ctx.fillStyle='#8a6a48'; roundRect(-78,-27,156,54,8); ctx.fill();
  ctx.fillStyle='#a8845c'; for (let i=-3;i<=3;i++) ctx.fillRect(i*21-8,-25,16,50);
  ctx.strokeStyle='#6b4a2f'; ctx.lineWidth=5;
  ctx.beginPath(); ctx.moveTo(-78,-27); ctx.lineTo(78,-27); ctx.moveTo(-78,27); ctx.lineTo(78,27); ctx.stroke();
  ctx.fillStyle='#6b4a2f'; for (const px of [-70,-24,24,70]){ ctx.fillRect(px-4,-38,8,16); ctx.fillRect(px-4,22,8,16); }
  ctx.restore(); drawLantern(x-58,y-44); drawLantern(x+58,y+24); }
function drawWishStars(){ for (const s of wishStars){ if (s.got) continue;
    const bobY=s.y-16+Math.sin(S.t*2.4+s.ph)*6;
    const g=ctx.createRadialGradient(s.x,bobY,2,s.x,bobY,42);
    g.addColorStop(0,'rgba(255,225,130,.8)'); g.addColorStop(1,'rgba(255,225,130,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(s.x,bobY,42,0,6.29); ctx.fill();
    ctx.fillStyle='#ffe98a'; ctx.beginPath();
    for (let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, r=i%2?7:16;
      const px=s.x+Math.cos(a)*r, py=bobY+Math.sin(a)*r; if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py); }
    ctx.closePath(); ctx.fill(); ctx.strokeStyle='#c9962e'; ctx.lineWidth=1.6; ctx.stroke(); } }
function drawFestivalBunting(l){ // string of mini-lanterns strung up once lit
  ctx.strokeStyle='rgba(90,64,40,.9)'; ctx.lineWidth=3;
  for (const dir of [-1,1]){ ctx.beginPath(); ctx.moveTo(l.x,l.y-120);
    ctx.quadraticCurveTo(l.x+dir*80,l.y-72,l.x+dir*158,l.y-104); ctx.stroke();
    for (let i=1;i<=5;i++){ const t=i/6, x=lerp(l.x,l.x+dir*158,t),
        y=lerp(l.y-120,l.y-104,t)+Math.sin(t*Math.PI)*34;
      ctx.fillStyle=['#ffb84d','#e88ca0','#7fb069','#8ea7d6','#f2d16b'][i-1];
      ctx.beginPath(); ctx.ellipse(x,y+9,8,10.5,0,0,6.29); ctx.fill(); } } }
function drawSpeechBubble(b){ ctx.font='600 16px Georgia';
  const lines=[]; let line='';
  for (const w of b.text.split(' ')){ if (ctx.measureText(line+' '+w).width>300){ lines.push(line); line=w; } else line=line?line+' '+w:w; }
  lines.push(line);
  const w=Math.max(...lines.map(l=>ctx.measureText(l).width),ctx.measureText(b.name).width)+30;
  const h=34+lines.length*21, x=b.x-w/2, y=b.y-96-h;
  ctx.fillStyle='rgba(255,248,230,.96)'; roundRect(x,y,w,h,12); ctx.fill();
  ctx.beginPath(); ctx.moveTo(b.x-9,y+h-2); ctx.lineTo(b.x+9,y+h-2); ctx.lineTo(b.x,y+h+16); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#c9962e'; ctx.lineWidth=2; roundRect(x,y,w,h,12); ctx.stroke();
  ctx.textAlign='left'; ctx.fillStyle='#a6503c'; ctx.font='bold 15px Georgia'; ctx.fillText(b.name,x+15,y+23);
  ctx.fillStyle='#3c3428'; ctx.font='600 16px Georgia';
  lines.forEach((l,i)=>ctx.fillText(l,x+15,y+47+i*21)); }
function drawCartDust(){ for (const d of dust){
  ctx.fillStyle=`rgba(210,190,150,${.35*(1-d.t/.8)})`;
  ctx.beginPath(); ctx.arc(d.x,d.y,8+d.t*22,0,6.29); ctx.fill(); } }
function drawBursts(){ for (const b of bursts){
  ctx.fillStyle=`rgba(255,214,110,${1-b.t/1.1})`;
  ctx.beginPath(); ctx.arc(b.x,b.y,3.4,0,6.29); ctx.fill(); } }
function drawSkyLanterns(){ const z=S.zoom;
  for (const l of skyLanterns){ const x=W/2+(l.x-S.camX)*z, y=H/2+(l.y-S.camY)*z; if (x<-60||x>W+60||y<-80||y>H+60) continue;
    const g=ctx.createRadialGradient(x,y,2,x,y,58*l.s);
    g.addColorStop(0,'rgba(255,205,100,.75)'); g.addColorStop(1,'rgba(255,205,100,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,58*l.s,0,6.29); ctx.fill();
    ctx.fillStyle='#ffb84d'; ctx.beginPath(); ctx.ellipse(x,y,14*l.s,18*l.s,0,0,6.29); ctx.fill();
    ctx.strokeStyle='#c46a1e'; ctx.lineWidth=1.6; ctx.stroke();
    ctx.fillStyle='#8a4a12'; ctx.fillRect(x-7*l.s,y+16*l.s,14*l.s,4); } }
function drawDriftingPetals(){ for (const p of petals){
    const x=(p.x+S.t*22+p.ph*40)%(W+40)-20, y=(p.y+Math.sin(S.t*.8+p.ph)*26+S.t*7)%(H+30);
    ctx.save(); ctx.translate(x,y); ctx.rotate(S.t+p.ph);
    ctx.fillStyle=S.dayT>.6?'rgba(255,220,150,.5)':'rgba(255,205,215,.65)';
    ctx.beginPath(); ctx.ellipse(0,0,p.s,p.s*.55,0,0,6.29); ctx.fill(); ctx.restore(); } }
function drawHUD(o){
  // quest card
  ctx.fillStyle='rgba(18,28,34,.78)'; roundRect(22,20,470,104,14); ctx.fill();
  ctx.strokeStyle='rgba(255,205,80,.65)'; ctx.lineWidth=2; ctx.stroke();
  ctx.textAlign='left'; ctx.fillStyle='#ffcd50'; ctx.font='bold 15px Georgia';
  ctx.fillText(S.done?'✦ FESTIVAL NIGHT':'✦ LANTERN ERRAND',42,50);
  ctx.fillStyle='#fff6df'; ctx.font='600 21px Georgia';
  ctx.fillText(o?o.task:'Every landmark is lit. Wander the vale!',42,80);
  ctx.font='16px Georgia'; ctx.fillStyle='#cfd8ce';
  ctx.fillText(`Lanterns: ${S.lanterns}   Lit: ${S.delivered.length}/5   ★ ${S.starsGot}/24   Fireflies: ${S.firefliesGot}   Score: ${score()}`,42,106);
  // flame meter + dusk-front distance
  ctx.fillStyle='rgba(18,28,34,.78)'; roundRect(186,138,372,42,11); ctx.fill();
  ctx.fillStyle='#fff6df'; ctx.font='600 15px Georgia'; ctx.fillText('🔥 flame',200,166);
  ctx.fillStyle='rgba(255,255,255,.18)'; roundRect(268,152,110,13,6); ctx.fill();
  ctx.fillStyle=S.flame>35?'#ffb84d':'#e2543e'; roundRect(268,152,110*Math.max(0,S.flame)/100,13,6); ctx.fill();
  const fd=Math.round((S.px-frontX())/10);
  ctx.fillStyle=fd<0?'#ff9d8a':'#cdbcf2'; ctx.font='600 15px Georgia';
  ctx.fillText(S.done?'☾ night held back':fd<0?'☾ IN THE DARK!':`☾ dusk front ${fd} m behind`,388,166);
  // clock
  const hrs=15+S.dayT*7, hh=Math.floor(hrs), mm=Math.floor((hrs-hh)*60);
  ctx.fillStyle='rgba(18,28,34,.78)'; roundRect(22,138,150,42,11); ctx.fill();
  ctx.fillStyle='#fff6df'; ctx.font='600 18px Georgia';
  ctx.fillText(`${S.dayT>.8?'☾':S.dayT>.55?'◐':'☀'} ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`,40,166);
  // controls
  ctx.fillStyle='rgba(18,28,34,.66)'; roundRect(22,H-56,560,38,10); ctx.fill();
  ctx.fillStyle='#e8e2d0'; ctx.font='16px Georgia';
  ctx.fillText(S.inCart?'W/S drive · A/D steer · E step down':'WASD walk · Shift run · E chat / hang lantern / cart · M map · Ember the fox sniffs wish-stars',40,H-31);
  // message toast
  if (S.msgT>0 && S.msg){ ctx.font='600 19px Georgia';
    const w=ctx.measureText(S.msg).width+44;
    ctx.fillStyle='rgba(40,30,16,.88)'; roundRect(W/2-w/2,H-118,w,46,12); ctx.fill();
    ctx.fillStyle='#ffe9b8'; ctx.textAlign='center'; ctx.fillText(S.msg,W/2,H-88); ctx.textAlign='left'; }
  const fav=FAVORS.find(f=>f.id===S.fav.active);
  if (fav){ const p=favorProgress(fav,S);
    ctx.fillStyle='rgba(40,30,16,.85)'; roundRect(22,190,470,40,11); ctx.fill();
    ctx.strokeStyle='rgba(255,205,80,.5)'; ctx.lineWidth=1.5; ctx.stroke();
    ctx.fillStyle='#ffe9b8'; ctx.font='600 16px Georgia'; ctx.textAlign='left';
    ctx.fillText(`♥ Favor: ${fav.name} — ${Math.min(p.have,p.need)}/${p.need}  (reward: ${fav.rewardName.split(' —')[0]})`,40,216); }
  const badges=Object.keys(S.fav.upgrades);
  if (badges.length){ ctx.font='600 14px Georgia';
    badges.forEach((b,i)=>{ const label={flameGuard:'🔥 Flame Guard',swiftCart:'🛒 Swift Cart',starMagnet:'★ Star Magnet',brightDome:'☀ Bright Dome'}[b];
      const w=ctx.measureText(label).width+26;
      ctx.fillStyle='rgba(18,28,34,.82)'; roundRect(22+i*178,H-104,w,32,16); ctx.fill();
      ctx.strokeStyle='#ffcd50'; ctx.lineWidth=1.5; ctx.stroke();
      ctx.fillStyle='#ffe9b8'; ctx.fillText(label,35+i*178,H-83); }); }
  if (S.combo>=2 && comboAlive(S.comboT)){ const label=`★ COMBO x${Math.min(5,1+Math.floor(S.combo/2))} · chain ${S.combo}`;
    ctx.font='bold 17px Georgia'; const w=ctx.measureText(label).width+34;
    ctx.fillStyle='rgba(90,44,10,.88)'; roundRect(W/2-w/2,20,w,40,20); ctx.fill();
    ctx.strokeStyle='#ffcd50'; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle='#ffe9b8'; ctx.textAlign='center'; ctx.fillText(label,W/2,46); ctx.textAlign='left';
    ctx.fillStyle='#ffcd50'; roundRect(W/2-w/2+8,52,(w-16)*Math.max(0,1-S.comboT/7),4,2); ctx.fill(); }
  drawRouteSpine(ctx, LANDMARKS, S.delivered, S.quest, S.t, W, H);
  drawMinimap(o);
  if (S.showMap) drawBigMap();
  if (S.done){ ctx.fillStyle='rgba(10,16,34,.16)'; ctx.fillRect(0,0,W,H);
    ctx.textAlign='center'; ctx.fillStyle='#ffe9b8'; ctx.font='bold 44px Georgia';
    ctx.shadowColor='rgba(0,0,0,.6)'; ctx.shadowBlur=14;
    ctx.fillText('The Vale Is Lit ✦',W/2,238); ctx.shadowBlur=0;
    ctx.font='21px Georgia'; ctx.fillStyle='#fff6df';
    ctx.fillText('Five lanterns, five landmarks, one festival night. Thank you for playing.',W/2,276);
    ctx.fillStyle='rgba(18,28,34,.85)'; roundRect(W/2-250,300,500,104,16); ctx.fill();
    ctx.strokeStyle='#ffcd50'; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle='#ffcd50'; ctx.font='bold 28px Georgia';
    ctx.fillText(`GRADE ${grade()}  ·  SCORE ${score()}`,W/2,342);
    ctx.fillStyle='#fff6df'; ctx.font='18px Georgia';
    ctx.fillText(`★ wish-stars ${S.starsGot}/24 · fireflies ${S.firefliesGot} · caught by dark ${S.caught}×`,W/2,374);
    ctx.textAlign='left'; }
}
function drawMinimap(o){
  const mw=264,mh=196,x0=W-mw-22,y0=20,sx=mw/WORLD.w,sy=mh/WORLD.h;
  ctx.fillStyle='rgba(24,42,36,.85)'; roundRect(x0-6,y0-6,mw+12,mh+34,14); ctx.fill();
  ctx.strokeStyle='rgba(255,205,80,.6)'; ctx.lineWidth=2; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(x0,y0,mw,mh); ctx.clip();
  ctx.strokeStyle='#5d94b8'; ctx.lineWidth=5; ctx.beginPath();
  river.forEach((p,i)=>i?ctx.lineTo(x0+p[0]*sx,y0+p[1]*sy):ctx.moveTo(x0+p[0]*sx,y0+p[1]*sy)); ctx.stroke();
  ctx.strokeStyle='#c9a86a'; ctx.lineWidth=3;
  for (const r of ROADS){ ctx.beginPath(); r.forEach((p,i)=>i?ctx.lineTo(x0+p[0]*sx,y0+p[1]*sy):ctx.moveTo(x0+p[0]*sx,y0+p[1]*sy)); ctx.stroke(); }
  ctx.fillStyle='rgba(20,22,64,.72)'; ctx.fillRect(x0,y0,Math.max(0,Math.min(mw,frontX()*sx)),mh);
  ctx.strokeStyle='#b79ced'; ctx.lineWidth=2.5; ctx.beginPath();
  ctx.moveTo(x0+frontX()*sx,y0); ctx.lineTo(x0+frontX()*sx,y0+mh); ctx.stroke();
  if (o){ ctx.strokeStyle='#ffcd50'; ctx.lineWidth=2.5; ctx.setLineDash([4,4]);
    ctx.beginPath(); ctx.moveTo(x0+S.px*sx,y0+S.py*sy); ctx.lineTo(x0+o.x*sx,y0+o.y*sy); ctx.stroke(); ctx.setLineDash([]); }
  for (const l of LANDMARKS){ ctx.fillStyle=S.delivered.includes(l.id)?'#ffd97a':l.color;
    ctx.beginPath(); ctx.arc(x0+l.x*sx,y0+l.y*sy,l===o?7:5,0,6.29); ctx.fill();
    ctx.strokeStyle='#20302a'; ctx.lineWidth=1.5; ctx.stroke(); }
  ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x0+S.px*sx,y0+S.py*sy,5.5,0,6.29); ctx.fill();
  ctx.strokeStyle='#c94f42'; ctx.lineWidth=2.5; ctx.stroke();
  ctx.restore();
  ctx.fillStyle='#fff6df'; ctx.font='600 14px Georgia'; ctx.textAlign='left';
  ctx.fillText('LANTERN VALE — gold dot: next lantern',x0,y0+mh+22);
}
function drawBigMap(){
  ctx.fillStyle='rgba(14,24,28,.92)'; roundRect(190,60,900,600,18); ctx.fill();
  ctx.strokeStyle='#ffcd50'; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle='#ffe9b8'; ctx.font='bold 30px Georgia'; ctx.textAlign='center';
  ctx.fillText('Map of Lantern Vale',W/2,112); ctx.textAlign='left';
  const x0=250,y0=140,sx=780/WORLD.w,sy=450/WORLD.h;
  ctx.strokeStyle='#5d94b8'; ctx.lineWidth=9; ctx.beginPath();
  river.forEach((p,i)=>i?ctx.lineTo(x0+p[0]*sx,y0+p[1]*sy):ctx.moveTo(x0+p[0]*sx,y0+p[1]*sy)); ctx.stroke();
  ctx.strokeStyle='#c9a86a'; ctx.lineWidth=5;
  for (const r of ROADS){ ctx.beginPath(); r.forEach((p,i)=>i?ctx.lineTo(x0+p[0]*sx,y0+p[1]*sy):ctx.moveTo(x0+p[0]*sx,y0+p[1]*sy)); ctx.stroke(); }
  for (const l of LANDMARKS){ ctx.fillStyle=S.delivered.includes(l.id)?'#ffd97a':l.color;
    ctx.beginPath(); ctx.arc(x0+l.x*sx,y0+l.y*sy,9,0,6.29); ctx.fill();
    ctx.fillStyle='#fff6df'; ctx.font='600 17px Georgia'; ctx.fillText(l.name,x0+l.x*sx+14,y0+l.y*sy+6); }
  ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x0+S.px*sx,y0+S.py*sy,8,0,6.29); ctx.fill();
  ctx.fillStyle='#c94f42'; ctx.font='bold 16px Georgia'; ctx.fillText('YOU',x0+S.px*sx+12,y0+S.py*sy-8);
  ctx.fillStyle='#cfd8ce'; ctx.font='17px Georgia'; ctx.textAlign='center';
  ctx.fillText('Press M to close · roads suit the cart, meadows suit your feet',W/2,632); ctx.textAlign='left';
}
function drawTitle(){
  if (!shot){ S.camX=1500+Math.sin(S.t*.05)*500; S.camY=1150+Math.cos(S.t*.04)*260; } else { S.camX=1650; S.camY=1050; }
  const g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'rgba(16,32,44,.25)'); g.addColorStop(1,'rgba(10,20,26,.78)');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';
  ctx.fillStyle='#ffcd50'; ctx.font='600 21px Georgia';
  ctx.fillText('✦  L A N T E R N   V A L E  ✦',W/2,196);
  ctx.fillStyle='#fff6df'; ctx.font='bold 104px Georgia';
  ctx.shadowColor='rgba(0,0,0,.5)'; ctx.shadowBlur=18;
  ctx.fillText('Night Walks',W/2,292); ctx.shadowBlur=0;
  ctx.font='24px Georgia'; ctx.fillStyle='#f2e8cf';
  ctx.fillText('The night itself is walking in — a living wall with a moon for a face.',W/2,344);
  ctx.fillText('Light five landmarks, ignite the sky-lantern route, hold it back.',W/2,378);
  ctx.fillText('Race it by cart, keep your flame alive — in the dark, wish-stars count double.',W/2,412);
  const pulse=.75+.25*Math.sin(S.t*3);
  ctx.fillStyle=`rgba(255,205,80,${pulse})`; roundRect(W/2-190,462,380,62,31); ctx.fill();
  ctx.fillStyle='#4a3200'; ctx.font='bold 25px Georgia';
  ctx.fillText('▶  Press Enter to begin',W/2,503);
  ctx.fillStyle='#e8e2d0'; ctx.font='18px Georgia';
  ctx.fillText('sky-lantern route · 14 villagers · 6 favors · star combos · sheep & ferry · S-grade receipt',W/2,572);
  ctx.fillText('WASD walk · Shift run · E chat & cart · M map · catch fireflies at dusk',W/2,602);
  ctx.textAlign='left';
  drawMinimap(objective());
}

let last=performance.now();
function frame(now){
  if (document.body.hasAttribute('data-paused') || document.hidden) {
    last=now; requestAnimationFrame(frame); return;
  }
  const dt=Math.min(.05,(now-last)/1000); last=now;
  update(dt); draw(); requestAnimationFrame(frame); }
requestAnimationFrame(frame);
