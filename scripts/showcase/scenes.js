// 只由 render.mjs 在本地 Chromium 中加载。所有数据都是固定示例，不接真实账号或相机。
// 960 × 600 设计坐标，输出 1280 × 800。保持首尾构图完整，自动播放被拒时也有清晰封面。
const surface = document.querySelector('canvas');
const c = surface.getContext('2d', { alpha: true });
const sans = '-apple-system, "Helvetica Neue", "PingFang SC", sans-serif';
const mono = '"SF Mono", Menlo, monospace';
const serif = 'Georgia, "Songti SC", serif';
const pi = Math.PI;
const ease = value => {
  const v = Math.min(1, Math.max(0, value));
  return v * v * (3 - 2 * v);
};
const at = (t, start, end) => ease((t - start) / (end - start));
const repeat = (count, fn) => { for (let i = 0; i < count; i++) fn(i); };

function layer(draw, alpha = 1) {
  c.save();
  c.globalAlpha *= alpha;
  draw();
  c.restore();
}
function shape(path, color, line = 0) {
  if (line) {
    c.lineWidth = line;
    c.strokeStyle = color;
    c.stroke(path);
  } else {
    c.fillStyle = color;
    c.fill(path);
  }
}
function box(x, y, w, h, r, color, border) {
  const path = new Path2D();
  path.roundRect(x, y, w, h, r);
  shape(path, color);
  if (border) shape(path, border, 1.4);
}
function dot(x, y, r, color, line = 0) {
  const p = new Path2D();
  p.arc(x, y, r, 0, 2 * pi);
  shape(p, color, line);
}
function curve(d, color, line) {
  shape(new Path2D(d), color, line);
}
function text(value, x, y, size, color, weight = 500, align = 'left', font = sans) {
  c.fillStyle = color;
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(String(value), x, y);
}
function gradient(x1, y1, x2, y2, ...colors) {
  const g = c.createLinearGradient(x1, y1, x2, y2);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function glow(x, y, radius, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + '00');
  dot(x, y, radius, g);
}
function card(x, y, w, h, radius, color, border = '#ffffff44') {
  layer(() => {
    c.shadowColor = '#030a2055';
    c.shadowBlur = 48;
    c.shadowOffsetY = 24;
    box(x, y, w, h, radius, color, border);
  });
}
function image(asset, x, y, w, h, r = 0) {
  layer(() => {
    const clip = new Path2D();
    clip.roundRect(x, y, w, h, r);
    c.clip(clip);
    c.drawImage(asset, x, y, w, h);
  });
}
function check(x, y, size, color) {
  layer(() => {
    c.translate(x, y);
    c.scale(size, size);
    curve('M-8 0l5 5 12-12', color, 3);
  });
}
function chip(x, y, w, label, color, bg, size = 19) {
  box(x, y - 20, w, 40, 20, bg);
  text(label, x + w / 2, y + 1, size, color, 600, 'center');
}
function dots(x, y) {
  ['#ff685e', '#ffbd42', '#35c957'].forEach((color, i) => dot(x + i * 25, y, 7, color));
}
function wave(x, y, width, count, height, color, phase = 0) {
  const gap = width / count;
  repeat(count, i => {
    const f = i / count;
    const value = .09 + Math.abs(Math.sin(i * .53 + phase) * Math.sin(i * .213 - phase) * Math.sin(f * pi)) * .9;
    box(x + i * gap, y - height * value / 2, gap * .62, value * height, gap * .3, color);
  });
}
const skies = {
  xisland: ['#101637','#334ccd','#fb96a7','#fab578'],
  xnook: ['#245581','#71bada','#f6c9a4','#faf1cd'],
  statux: ['#0b172d','#045067','#2355ab','#37ddb0'],
  'claude-phone-control': ['#321733','#bc4a39','#fe975e','#ffdeae'],
  'cursor-source-analyzer': ['#101326','#443891','#4f65ca','#8ee5fa'],
  omnicrawl: ['#091e29','#32677a','#248c91','#68eec1'],
  'ex-memory': ['#170f38','#49348b','#995bce','#ffc4e4'],
  'ui-design-system': ['#f9ecf1','#f7cab5','#b8bdfa','#fdffef'],
  tollow: ['#b79979','#dec8a6','#eee2cf','#fff8dc'],
  maclike: ['#cfeffa','#8eaff9','#8b8cf6','#ffffff'],
  duocast: ['#11171b','#263439','#4a5345','#f3af66'],
  'selection-translator': ['#283a6b','#6d9dd1','#adb7ca','#ffdebf'],
  'wechat-bridge': ['#06262b','#194c4b','#0f9475','#50edb0'],
  'muse-wechat-bridge': ['#111734','#223e8a','#7b68cc','#e7b6f8'],
};

function sky(id) {
  const [a,b,d,e] = skies[id];
  box(0, 0, 960, 600, 0, gradient(50, 550, 710, -40, a, b, d));
  glow(870, 36, 600, e + 'b0');
  glow(524, 634, 510, a + 'b0');
  // 分层弧面为不同材质提供独立的明暗交界。
  layer(() => {
    c.translate(425, 322);
    c.rotate(-.32);
    repeat(4, i => {
      const offset = i * 100;
      curve(`M-840 ${170+offset} Q-90 ${-330+offset} 840 ${40+offset}V800H-840Z`,
        gradient(0,-110+offset,0,155+offset, '#ffffff20', a + '00'));
    });
  });
  let seed = 407;
  const next = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  c.fillStyle = '#ffffff19';
  repeat(22000, () => c.fillRect(next() * 960, next() * 600, .8, .8));
}

function island(t) {
  const expand = at(t,.3,1.2);
  const done = at(t,2.65,3.1);
  const y = 132 - expand * 31;
  card(133,y,694,338+expand*58,67,'#080910','#ffffff48');
  const blue = '#61bdff';
  wave(175,y+58,52,9,38,blue,t*3);
  text('XIsland',245,y+61,29,'#fafaff',600);
  chip(627,y+59,156,done>.5?'1 active':'2 active', '#c9cede','#272831');
  const row = y+106;
  box(166,row,628,130+58*expand,32,'#1a1c27','#ffffff1f');
  // 与实际工具一样，让需要用户操作的请求保持可见。
  const orange = '#f4a486';
  layer(() => {
    c.translate(218,row+46);
    repeat(12, () => {
      c.rotate(pi/6);
      box(-2.5,-25,5,49,2,orange);
    });
  });
  text('Claude Code',263,row+46,28,'#ffffff',600);
  text('Refactor the settings panel',201,row+93,25,'#cbd0db');
  layer(() => {
    chip(201,row+146,242,'Review changes','#081224','#a8dbff',21);
    text('Later',477,row+147,21,'#bdc1cf');
    if (done>0) layer(() => {
      chip(201,row+146,242,'Reviewed','#a6f4c9','#174733',21);
      check(238,row+146,1,'#a6f4c9');
    },done);
  },expand);
  const lower=row+184+58*expand;
  box(197,lower-21,44,44,14,'#dceaff');
  text('>_',219,lower,21,'#18274c',700,'center',mono);
  text('Codex',263,lower,28,'#f9faff',600);
  wave(602,lower,150,31,46,blue,t*3);
}

function nook(t, art) {
  const shift=at(t,.45,1.9);
  card(103,142,754,304,56,'#07121df7');
  image(art,141,182,157,157,22);
  text('Now Playing',333,201,19,'#95caff',600);
  text('Violin Masters',333,248,36,'#fff',600);
  text('Classical',333,293,21,'#bfc7d2');
  wave(667,242,141,26,86,'#91c9ff',t*2.4);
  box(147,372,664,7,4,'#ffffff25');
  box(147,372,223+21*t,7,4,'#ffffff');
  const x=582+shift*47,y=358-shift*24;
  layer(()=>{
    card(x,y,240,130,25,'#f1f6ffed','#ffffff');
    box(x+24,y+50,69,54,9,'#439ced');
    box(x+24,y+39,32,29,7,'#439ced');
    box(x+34,y+51,52,33,3,'#dbebff');
    box(x+24,y+58,69,47,8,gradient(0,y+60,0,y+103,'#84d1ff','#35a0ef'));
    text('Shelf',x+116,y+55,26,'#273c53',650);
    text('1 file',x+116,y+86,20,'#4f647e');
  },shift);
}

function terminal(t, crawler) {
  const mint='#71e7bc';
  card(88,105,784,390,31,'#0c1220','#e5ffff4a');
  dots(129,147);
  text(crawler?'OmniCrawl':'statux',480,148,22,'#c3cfdc',500,'center',mono);
  box(89,184,782,1,0,'#ffffff22');
  text('❯',130,234,29,mint,600);
  const command=crawler?'omnicrawl --help':'statux doctor';
  const n=Math.floor(command.length*at(t,0,1.15));
  text(command.slice(0,n),172,234,30,'#f7fafc',500,'left',mono);
  box(173+n*18.1,217,13,31,2,mint);
  if(crawler) {
    ['fetch','convert','version'].forEach((key,i)=>{
      layer(()=>{
        const y=301+i*64;
        text(key,171,y,25,mint,600,'left',mono);
        text(['Read one page','Convert a local file','Show package version'][i],375,y,23,'#d3dfeb',400,'left',mono);
      },at(t,1.2+i*.36,1.6+i*.36));
    });
  } else {
    ['Claude Code','Codex','iTerm2'].forEach((key,i)=>{
      const x=[132,420,632][i];
      layer(()=>{
        dot(x+10,308,15,'#184541');
        check(x+10,308,.87,mint);
        text(key,x+38,308,23,'#dce6f1',500,'left',mono);
      },at(t,1.1+i*.28,1.48+i*.28));
    });
    layer(()=>{
      box(126,364,708,77,15,'#172331');
      chip(144,402,154,'Sonnet','#dcd5ff','#403666',21);
      text('Context',325,403,22,'#d6e5ef',500,'left',mono);
      const progress=at(t,1.8,3.65);
      repeat(18,i=> box(455+i*13,386,9,31,2,i<12*progress?mint:'#364356'));
      text(`${Math.round(67*progress)}%`,789,403,25,mint,650,'right',mono);
    },at(t,1.75,2.1));
  }
}

function graph(t) {
  const nodes=[
    [101,118,222,'Editor'],[632,118,219,'Index'],
    [278,254,398,'Context builder'],[101,393,222,'Model'],[632,393,219,'Diff'],
  ];
  const path='M215 185V305H744V185M215 396V305M744 396V305';
  curve(path,'#bdefff90',3);
  layer(()=>{
    c.setLineDash([14,96]);
    c.lineDashOffset=-70*t;
    curve(path,'#f4ffff',5);
  });
  nodes.forEach(([x,y,w,label],i)=>{
    const active=i===2, h=active?105:91;
    const intensity=.8+.2*Math.sin(t*3-i);
    if(active) glow(x+w/2,y+h/2,212,`#65f3ff${Math.round(intensity*100).toString(16)}`);
    card(x,y,w,h,21,active?'#d5f5ff':'#121a38f5',active?'#f8ffff':'#88bcfa9c');
    dot(x+36,y+h/2,7,active?'#008196':'#85d2ff');
    text(label,x+62,y+h/2+1,active?31:26,active?'#132346':'#e7f3ff',600);
  });
}

function memories(t) {
  const y=96;
  repeat(5,i=>dot(447,290,166+i*80,'#e1d9ff2d',1.3));
  card(191,y,578,405,37,'#19172cf5');
  dot(245,148,21,'#c2a8fb');
  text('Ex-Memory',283,150,27,'#f9f6ff',600);
  box(218,194,514,1,0,'#ffffff25');
  box(370,221,355,68,24,'#7252bc');
  text('Where did we meet?',397,257,26,'#fff');
  const progress=at(t,1.2,2.6);
  box(231,317,116+271*progress,67,24,'#333049');
  if(progress<.63) repeat(3,i=>dot(265+i*24,352+4*Math.sin(t*7-i),5,'#d2c9ef'));
  else layer(()=>text('At the corner bookshop.',258,352,26,'#faf4ff'),at(t,2,2.65));
  layer(()=>{
    const dy=18*(1-at(t,2.1,3.1));
    chip(232,437+dy,245,'Memory  ·  1 source','#deceff','#473963',20);
  },at(t,2.1,3.1));
}

function writing(t, translate) {
  const p=at(t,.25,2.25);
  const ink='#422e27';
  const y=translate?100:78;
  card(119,y,translate?568:722,translate?401:444,14,'#fffbf1','#fffbed');
  if(!translate) {
    box(184,78,46,73,0,'#ad492c');
    curve('M184 151l23-16 23 16Z','#fffbf1');
    text('Tollow',268,121,26,'#8c5135',600,'left',serif);
    text('Practice',774,120,20,'#887364',500,'right');
    box(184,174,593,1,0,'#dbc7af');
  }
  const left=translate?162:184;
  text(translate?'The Quiet River':'A page at dawn',left,translate?174:244,translate?43:48,ink,600,'left',serif);
  if(translate){
    const focus='river bank';
    c.font=`30px ${serif}`;
    const intro='We sat by the ';
    const x=left+c.measureText(intro).width;
    box(x-2,232,c.measureText(focus).width*p+4,40,4,'#bfdcfa');
    text(intro+focus+'.',left,253,30,ink,400,'left',serif);
    repeat(4,i=>box(left,317+i*33,385-i*30,7,3,'#e7dcce'));
    const show=at(t,1.35,2.25);
    layer(()=>{
      const y=266+24*(1-show);
      card(454,y,389,212,23,'#14263eee','#d8edff96');
      text('river bank',488,y+52,31,'#f1f7ff',600);
      text('EN   →   中文',488,y+96,20,'#b7c8dd');
      text('河岸',488,y+156,33,'#cff0fc',600);
      const star='M0-16 5-5 17-5 8 3 11 16 0 9 -11 16 -8 3 -17-5 -5-5Z';
      c.translate(794,y+52);
      shape(new Path2D(star), '#ffcd65', t<3?2:0);
    },show);
  } else {
    const line='Light spills over the hills.';
    const n=Math.floor(5+18*at(t,0,3.96));
    text(line,left,327,38,'#958477',400,'left',serif);
    text(line.slice(0,n),left,327,38,ink,400,'left',serif);
    const x=left+c.measureText(line.slice(0,n)).width;
    box(x+2,304,2.5,44,1,'#b14323');
    text('A new chapter begins.',left,387,38,'#b6a796',400,'left',serif);
    box(left,461,591,5,3,'#eae2d4');
    box(left,461,591*n/line.length,5,3,'#b14e32');
  }
}

function sound(t) {
  card(93,89,774,422,36,'#131716f8');
  text('DuoCast',139,151,31,'#fffcf2',650);
  wave(620,148,186,48,76,'#ccf4d6',t*2.5);
  const levels=[.7,.45+at(t,.7,2.8)*.22];
  for(const [i,label] of ['Speakers','Headphones','Waiting for device'].entries()) {
    const y=244+i*95;
    box(126,y-41,708,82,17,i===2?'#ffffff06':'#ffffff0e');
    if(i===2) {text('+',163,y,27,'#94a09d',400,'center');text(label,196,y,22,'#94a09d');continue;}
    const color=['#ffca7a','#85edbc'][i];
    dot(163,y,7,color);
    text(label,194,y,23,'#f4f7f4',550);
    const x=395, w=278;
    box(x,y-4,w,8,4,'#444949');
    box(x,y-4,w*levels[i],8,4,color);
    dot(x+w*levels[i],y,11,color);
    text(Math.round(100*levels[i])+'%',793,y,25,color,500,'right',mono);
  }
}

function maclike(t) {
  const apply=at(t,.45,2.9);
  const ink='#1e344f';
  card(111,83,738,430,28,'#f6f8fd');
  text('MacLike',154,132,29,ink,650);
  chip(652,132,159,'Windows','#224880','#e0ebfc',18);
  const scape=gradient(190,186,190,402,'#4884eb','#ffa2a0','#ffe6b4');
  box(149,185,662,247,17,scape);
  for(let i=0;i<3;i++) {
    const h=235+i*41;
    curve(`M149 ${h+37}L240 ${h+12} 350 ${h+54} 538 ${h-11} 664 ${h+25} 811 ${h-29} V402H149Z`,['#746cb3','#514e87','#25335f'][i]);
  }
  box(149,391,662,33,0,'#25335f');
  box(149,414,662,18,9,'#25335f');
  const x=149+136*apply, y=397-45*apply, w=662-272*apply;
  box(x,y,w,35+30*apply,16*apply,'#ffffffb9','#ffffffdb');
  const size=23+20*apply;
  const colors=['#3183fa','#fc9861','#02b5ab','#f45b82','#8182ec','#435372'];
  colors.forEach((color,i)=>{
    const cx=x+w/2+(i-2.5)*(size+16), cy=y+(35+30*apply)/2;
    box(cx-size/2,cy-size/2,size,size,10,color);
    if(i%2) dot(cx,cy,size*.24,'#ffffffef',size*.08);
    else box(cx-size*.25,cy-size*.22,size*.5,size*.44,3,'#ffffffef');
  });
  text(apply>.9?'Theme preview':'Desktop',154,471,23,ink,600);
  repeat(5,i=>dot(650+35*i,470,11,colors[i]));
}

function palette(t) {
  const ink='#242437';
  card(117,72,723,456,29,'#fffcfa');
  const colors=['#ee7257','#a68cf0','#2ca594'];
  const i=Math.min(2,Math.floor((t+.3)/1.55));
  text('Aa',162,166,87,ink,550,'left',serif);
  text('Typography',165,241,24,'#736c7c');
  box(469,105,1,147,0,'#ebdfde');
  text('Components',513,142,24,'#736c7c');
  box(512,186,210,61,12,colors[i]);
  text('Create',617,217,25,'#fff',650,'center');
  box(742,186,58,61,12,colors[i]+'1b');
  text('+',771,217,35,colors[i],500,'center');
  box(164,282,634,1,0,'#eadedf');
  text('Color scale',165,330,25,ink,600);
  colors.forEach((color,j)=>{
    dot(683+49*j,328,15,color);
    if(j===i)dot(683+49*j,328,21,color,2);
  });
  repeat(8,j=>{
    const x=165+j*80;
    box(x,379,72,99,12,colors[i]);
    box(x,379,72,99,12,j<5?`rgba(255,255,255,${.88-j*.19})`:`rgba(20,13,38,${(j-4)*.21})`);
  });
}

function phone(t, scene) {
  const stage=scene??(t<1.35?0:t<3?1:2);
  const mint='#ffbd91';
  const messages=['Local check','Pair devices','End session'];
  const detail=['Mac / PC','Mobile browser','Connection closed'];
  const state=['Setup','Connected','Offline'];
  card(76,133,527,340,29,'#07141ef7');
  dots(119,175);
  text('Claude Code',561,178,22,'#e0e6f0',600,'right');
  box(78,213,522,1,0,'#ffffff26');
  text('>',118,277,30,mint,700,'left',mono);
  text(messages[stage],155,277,29,'#f5f8ff',500,'left',mono);
  text(detail[stage],117,340,25,'#becfdd',500);
  chip(116,410,169,'Terminal',mint,mint+'1e');
  // 手机端只示意状态，不放可扫描的二维码、地址或凭据。
  const y=73;
  card(636,y,241,454,42,'#0d1922','#dfe9f494');
  box(648,y+12,217,430,32,gradient(640,y,847,y+402,'#254254','#101927'));
  box(716,y+24,82,19,10,'#09131d');
  glow(757,240,106,mint+'36');
  dot(757,231,55,mint);
  curve('M732 220l16 13-16 13 M756 248h23','#152737',6);
  text(state[stage],757,339,25,'#fff',600,'center');
  wave(690,409,133,24,53,mint,t*2.3);
  box(719,492,75,5,3,'#fff8');
  curve('M508 410H674',mint+'85',2);
  repeat(4,i=>{
    const a=(t*.7+i/4)%1;
    dot(508+166*a,410,4,mint);
  });
}

function gestures(t) {
  box(0,0,960,600,0,gradient(0,500,930,60,'#180d23','#151231','#211538'));
  glow(228,348,380,'#d445392f');
  glow(735,202,390,'#824afa55');
  const progress=at(t,.32,2.25);
  // 21 个手部关键点；只呈现手势轨迹，不嵌入角色素材。
  const fingers=[
    [[-42,56],[-82,18],[-108,-9],[-120,-37]],
    [[-47,-13],[-62,-82],[-65,-123],[-70,-162]],
    [[0,-32],[-1,-110],[-1,-155],[1,-197]],
    [[44,-15],[54,-84],[60,-127],[67,-154]],
    [[78,15],[100,-34],[115,-56],[126,-78]],
  ];
  for (const s of [-1,1]) {
    const color=s===1?'#ae91ff':'#ff9b74';
    const x=480+s*(225-63*progress);
    layer(()=>{
      c.translate(x,350);
      c.scale(s,1);
      c.rotate(-.18-.11*progress);
      const wrist=[0,122];
      const line=coords=>curve('M'+coords.map(p=>p.join(' ')).join('L'),color,3);
      glow(0,-20,210,color+'3a');
      line(fingers.slice(1).map(f=>f[0]));
      fingers.forEach(f=>{
        line([wrist,...f]);
        f.forEach(([x,y])=>dot(x,y,6,'#fff'));
      });
      dot(0,122,7,'#fff');
    });
  }
  glow(480,300,190,'#d460f98c');
  glow(480,300,90,'#ffc38bd9');
  glow(480,300,32+progress*23,'#fffff9');
  layer(()=>{
    c.translate(480,300);
    c.rotate(t*.6);
    repeat(7,i=>{
      c.rotate(pi*2/7);
      curve('M-2 11 Q-100 42 -40 -101 Q-66 1 -2 11',i%2?'#ffe6b9b8':'#b69affaf');
    });
  },progress);
  repeat(120,i=>{
    const a=i*2.4+t/8;
    const r=(82+i*37%396)*(1+.04*Math.sin(t*3+i));
    dot(480+Math.cos(a)*r,300+Math.sin(a)*r,i%3*.78+.6,i%2?'#ffb99285':'#cbbaff88');
  });
}

function logo(id) {
  const isGame=id==='lantern-vale'||id==='meteor-kart-gp';
  const colors=isGame
    ? (id==='lantern-vale'?['#191638','#413057','#a3474e']:['#173252','#713555','#eb5a32'])
    : skies[id];
  c.scale(1/4,1/4);
  const mask = new Path2D();
  mask.roundRect(0,0,768,768,166);
  c.clip(mask);
  box(0,0,768,768,0,gradient(0,768,690,0,...colors));
  glow(435,330,458,'#ffffff26');
  if(id==='lantern-vale') {
    glow(384,399,360,'#ff6637bc');
    curve('M288 242Q382 32 480 242','#ffcb7e',24);
    box(259,191,250,52,24,'#382038');
    box(259,526,250,52,24,'#382038');
    box(369,570,30,100,15,'#ffae4d');
    box(180,224,408,315,156,gradient(199,472,518,231,'#ff8630','#fff08a'));
    curve('M328 236C262 300 262 486 328 528M440 236C506 300 506 486 440 528','#b73722ab',15);
    curve('M384 321 Q390 375 434 381 Q385 394 384 445 Q381 394 334 381 Q381 375 384 321','#fff');
  } else if(id==='meteor-kart-gp') {
    layer(()=>{
      c.transform(1,0,-.24,1,113,0);
      repeat(5,i=>repeat(3,j=>box(213+86*i,185+j*86,87,87,0,(i+j)%2?'#1d1c33':'#fff8de')));
      curve('M216 180V590','#fcf3ed',33);
      curve('M135 486H23M134 378H74','#ffbd5a',36);
      curve('M291 503H540L432 689H287L345 589H241Z','#ffd048');
    });
  } else {
    const muse=id==='muse-wechat-bridge';
    const tint=muse?'#d7ccff':'#99f8dc';
    box(92,169,386,288,118,'#fcffff');
    curve('M145 368L122 532 273 410Z','#fcffff');
    box(281,326,389,271,124,tint);
    curve('M600 490L646 659 493 557Z',tint);
    if(muse){
      curve('M474 352Q484 450 581 463Q484 468 474 566Q465 474 366 463Q465 449 474 352','#453b9f');
    }else{
      curve('M380 417L417 458 380 497M465 500H551','#155c58',31);
    }
    repeat(3,i=>dot(192+i*75,294,19,muse?'#453b9f':'#155c58'));
  }
}

function frame(id,t,art,scene) {
  c.resetTransform();
  c.clearRect(0,0,surface.width,surface.height);
  c.lineCap='round';
  c.lineJoin='round';
  if(scene==='logo') return logo(id);
  c.scale(4/3,4/3);
  if(skies[id]) sky(id);
  switch (id) {
    case 'xisland': return island(t);
    case 'xnook': return nook(t,art);
    case 'statux': return terminal(t,false);
    case 'omnicrawl': return terminal(t,true);
    case 'cursor-source-analyzer': return graph(t);
    case 'ex-memory': return memories(t);
    case 'tollow': return writing(t,false);
    case 'selection-translator': return writing(t,true);
    case 'duocast': return sound(t);
    case 'maclike': return maclike(t);
    case 'ui-design-system': return palette(t);
    case 'chakra-visualizer': return gestures(t);
    case 'muse-wechat-bridge': return muse(t,scene);
    case 'wechat-bridge': return bridge(t,scene);
    case 'claude-phone-control': return phone(t,scene);
    default: throw new Error(id);
  }
}

window.renderProduct = async (id,t,scene) => {
  const isLogo=scene==='logo';
  surface.width=isLogo?192:1280;
  surface.height=isLogo?192:800;
  if(id==='xnook') await document.images[0].decode();
  frame(id,t,document.images[0],scene);
  return surface.toDataURL('image/png').split(',')[1];
};

function bridge(t, scene) {
  const stage = scene ?? (t < 1.3 ? 0 : t < 3 ? 1 : 2);
  const active = stage === 1 ? 1 : 0;
  const cyan = '#a5f8dd';
  [189,411].forEach((y,i) => {
    const selected=i===active;
    const path=`M348 300 Q462 300 462 ${(300+y)/2} T589 ${y}`;
    curve(path,selected?'#c8fcda95':'#d8fff343',4);
    if(selected) layer(()=>{
      c.setLineDash([20,220]);
      c.lineDashOffset=-100*t;
      curve(path,'#fff',7);
    });
    card(590,y-63,285,126,28,selected?'#defff5':'#092627cb',selected?'#fff':'#9cffe638');
    const ink=selected?'#06473c':'#b0d1c6';
    dot(637,y,16,selected?'#108662':'#7cb8aa',2);
    if(selected) check(637,y,1,ink);
    text(['Codex','Antigravity'][i],676,y+1,28,ink,600);
  });
  layer(()=>{
    card(79,206,282,190,36,'#071e20');
    curve('M119 372L103 432L180 377','#071e20');
    text('ClawBot',121,260,24,cyan,550);
    text(['/status','/use agy','/use codex'][stage],119,327,29,'#fff',600,'left',mono);
  });
}

function muse(t, scene) {
  const stage = scene ?? (t < 1.3 ? 0 : t < 3 ? 1 : 2);
  const dx = Math.sin(t*2)*7;
  const white='#f8f5ff';
  repeat(3,i=>dot(480,295,170+i*97,'#fff2',1.5));
  glow(480,295,234,'#a797ff9f');
  card(294,106+dx,518,129,37,'#eeeaff');
  text(['Check local setup','A message for Muse','Waiting for a reply'][stage],341,172+dx,33,'#241744',570);
  card(128,276-dx,569,154,37,'#121936f8');
  dot(205,352-dx,39,'#897df7');
  layer(()=>{
    c.translate(205,352-dx);
    c.rotate(.15*Math.sin(2*t));
    curve('M0 -28Q5 -5 27 0Q5 4 0 28Q-4 5 -27 0Q-5 -5 0 -28',white);
  });
  text('Muse',269,330-dx,27,white,600);
  text(['ilink.py preflight','ClawBot  →  hook','ilink.py deferred'][stage],269,382-dx,27,'#c4c5ff',500,'left',mono);
  wave(401,495,155,30,44,'#e5ddff',t*2);
}
