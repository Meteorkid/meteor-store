// The sky-lantern route: a chain of arcs in the sky linking the five
// landmarks in errand order. Lighting a landmark ignites its arc, and
// paper lanterns drift along every lit arc toward the next dark stop —
// the whole valley can read your progress from anywhere. The night wall
// gets a face too: a crescent moon that watches the cart it is hunting.

// Errand order is the landmark array order; arcs join consecutive stops.
export function routeSegments(landmarks, delivered, quest) {
  const segs = [];
  for (let i = 0; i < landmarks.length - 1; i++) {
    const a = landmarks[i], b = landmarks[i + 1];
    const lit = delivered.includes(b.id) || (i === 0 && quest > 0 && delivered.length > 0);
    const next = quest === i + 1;
    segs.push({ a, b, lit, next });
  }
  return segs;
}

export function routeLitCount(landmarks, delivered, quest) {
  return routeSegments(landmarks, delivered, quest).filter(s => s.lit).length;
}

// Point on the sky arc between two landmarks, t in 0..1, bowed upward.
export function arcPoint(a, b, t) {
  const x = a.x + (b.x - a.x) * t;
  const y = a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * 190 - 120;
  return { x, y };
}

// World-space: dashed sky arcs, gold where lit, faint where still dark,
// with drifting lanterns riding the lit arcs.
export function drawSkyRoute(ctx, landmarks, delivered, quest, t) {
  for (const s of routeSegments(landmarks, delivered, quest)) {
    ctx.save();
    ctx.lineWidth = s.lit ? 6.5 : 3.6;
    ctx.strokeStyle = s.lit ? 'rgba(255,196,84,.92)'
      : s.next ? 'rgba(255,233,168,.65)' : 'rgba(220,228,255,.45)';
    ctx.setLineDash(s.lit ? [3, 13] : [2, 16]);
    ctx.lineDashOffset = -t * (s.lit ? 46 : 14);
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const p = arcPoint(s.a, s.b, i / 24);
      if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    if (s.lit) { // lanterns drifting along the lit arc
      for (let k = 0; k < 3; k++) {
        const u = (t * 0.045 + k / 3 + s.a.x * 0.0001) % 1;
        const p = arcPoint(s.a, s.b, u);
        const g = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, 34);
        g.addColorStop(0, 'rgba(255,205,100,.85)');
        g.addColorStop(1, 'rgba(255,205,100,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, 34, 0, 6.29); ctx.fill();
        ctx.fillStyle = '#ffb84d';
        ctx.beginPath(); ctx.ellipse(p.x, p.y, 8, 10.5, 0, 0, 6.29); ctx.fill();
        ctx.strokeStyle = '#c46a1e'; ctx.lineWidth = 1.4; ctx.stroke();
      }
    }
    ctx.restore();
  }
}

// Screen-space HUD spine: six stops, lit ones gold, next one pulsing.
export function drawRouteSpine(ctx, landmarks, delivered, quest, t, W, H) {
  const x0 = W - 560, x1 = W - 40, y = H - 46;
  ctx.save();
  ctx.fillStyle = 'rgba(18,28,34,.78)';
  ctx.beginPath(); ctx.roundRect(x0 - 18, y - 34, (x1 - x0) + 36, 66, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(255,205,80,.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#cdbcf2'; ctx.font = '600 13px Georgia'; ctx.textAlign = 'left';
  ctx.fillText('SKY-LANTERN ROUTE — light every stop to hold back the night', x0, y - 18);
  const step = (x1 - x0) / (landmarks.length - 1);
  for (let i = 0; i < landmarks.length - 1; i++) {
    const seg = routeSegments(landmarks, delivered, quest)[i];
    ctx.strokeStyle = seg.lit ? '#ffcd50' : 'rgba(220,228,255,.35)';
    ctx.lineWidth = seg.lit ? 4 : 2.4;
    ctx.setLineDash(seg.lit ? [] : [3, 6]);
    ctx.beginPath();
    ctx.moveTo(x0 + i * step, y + 8);
    ctx.quadraticCurveTo(x0 + (i + .5) * step, y - 8, x0 + (i + 1) * step, y + 8);
    ctx.stroke(); ctx.setLineDash([]);
  }
  landmarks.forEach((l, i) => {
    const x = x0 + i * step;
    const lit = delivered.includes(l.id) || (l.id === 'village' && quest > 0);
    const isNext = quest === i;
    const r = isNext ? 9 + Math.sin(t * 4) * 1.8 : 7.5;
    ctx.fillStyle = lit ? '#ffd97a' : isNext ? '#fff6df' : '#5a6a86';
    ctx.beginPath(); ctx.arc(x, y + 8, r, 0, 6.29); ctx.fill();
    ctx.strokeStyle = '#20302a'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = lit || isNext ? '#ffe9b8' : '#9fb0c8';
    ctx.font = '600 11.5px Georgia'; ctx.textAlign = 'center';
    ctx.fillText(l.name.split(' ').pop(), x, y + 25);
  });
  ctx.restore();
}

// The wall's face: a crescent moon with sleepy eyes riding the front's
// edge, so screenshots read "the night itself is chasing you" at a glance.
export function drawNightFace(ctx, fx, H, t) {
  if (fx < 90 || fx > 1400) return;
  const x = fx - 74, y = H * 0.44 + Math.sin(t * .7) * 10;
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 6, x, y, 120);
  g.addColorStop(0, 'rgba(240,236,255,.34)');
  g.addColorStop(1, 'rgba(240,236,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, 120, 0, 6.29); ctx.fill();
  ctx.fillStyle = '#efe9d8';
  ctx.beginPath(); ctx.arc(x, y, 54, 0, 6.29); ctx.fill();
  ctx.fillStyle = 'rgba(16,20,52,.92)';
  ctx.beginPath(); ctx.arc(x + 30, y - 12, 47, 0, 6.29); ctx.fill();
  ctx.strokeStyle = '#4a4232'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  const blink = Math.sin(t * 1.3) > .96 ? 1 : 4.5;
  ctx.beginPath(); // sleepy eye on the crescent
  ctx.moveTo(x - 34, y - 8); ctx.quadraticCurveTo(x - 24, y - 8 + blink, x - 14, y - 8);
  ctx.stroke();
  ctx.beginPath(); // small round mouth, mid-yawn
  ctx.arc(x - 26, y + 16, 5.5, 0, 6.29); ctx.stroke();
  ctx.fillStyle = '#cdbcf2'; ctx.font = 'bold 15px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('NIGHT WALKS', x - 6, y + 88);
  ctx.restore();
}
