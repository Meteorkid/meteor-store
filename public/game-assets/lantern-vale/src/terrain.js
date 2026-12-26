// terrain.js — the vale's ground: patchwork fields, grassy hills with
// shaded slopes, a northern mountain wall with snow caps, cliff shelves
// along the river and a waterfall into the lake. Pure drawing + data;
// main.js owns state and entities.
export function makeTerrain(rnd, WORLD) {
  const fields = [], hills = [], peaks = [], cliffs = [];
  const fieldColors = ['#a8b95e', '#c2a95c', '#8fae4e', '#b7c46a', '#9aa860', '#cbb26a'];
  for (let i = 0; i < 46; i++)
    fields.push({ x: rnd() * WORLD.w, y: rnd() * WORLD.h, w: 260 + rnd() * 420,
      h: 150 + rnd() * 240, a: (rnd() - .5) * .7, c: fieldColors[i % fieldColors.length] });
  for (let i = 0; i < 26; i++)
    hills.push({ x: rnd() * WORLD.w, y: rnd() * WORLD.h, r: 150 + rnd() * 260, h: .5 + rnd() * .8 });
  // northern mountain wall: two parallax rows of peaks along the top edge
  for (let x = -200; x < WORLD.w + 300; x += 210 + rnd() * 160)
    peaks.push({ x, y: 30 + rnd() * 90, w: 340 + rnd() * 300, h: 300 + rnd() * 260, back: true });
  for (let x = -120; x < WORLD.w + 300; x += 260 + rnd() * 200)
    peaks.push({ x, y: 150 + rnd() * 80, w: 300 + rnd() * 260, h: 230 + rnd() * 200, back: false });
  for (let i = 0; i < 18; i++)
    cliffs.push({ x: 350 + rnd() * 2700, y: 950 + rnd() * 800, w: 120 + rnd() * 200, h: 34 + rnd() * 30 });
  return { fields, hills, peaks, cliffs };
}

export function drawFields(ctx, terrain, view) {
  for (const f of terrain.fields) {
    if (f.x < view.x - 500 || f.x > view.x + view.w + 500 || f.y < view.y - 400 || f.y > view.y + view.h + 400) continue;
    ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.a);
    ctx.fillStyle = f.c; ctx.globalAlpha = .5;
    ctx.fillRect(-f.w / 2, -f.h / 2, f.w, f.h);
    ctx.globalAlpha = .28; ctx.strokeStyle = '#5d6e3a'; ctx.lineWidth = 3;
    for (let x = -f.w / 2 + 22; x < f.w / 2; x += 34) {
      ctx.beginPath(); ctx.moveTo(x, -f.h / 2); ctx.lineTo(x, f.h / 2); ctx.stroke();
    }
    ctx.globalAlpha = 1; ctx.strokeStyle = 'rgba(90,80,50,.55)'; ctx.lineWidth = 4;
    ctx.strokeRect(-f.w / 2, -f.h / 2, f.w, f.h);
    ctx.restore();
  }
}

export function drawHills(ctx, terrain, view) {
  for (const hill of terrain.hills) {
    if (hill.x < view.x - 500 || hill.x > view.x + view.w + 500 || hill.y < view.y - 400 || hill.y > view.y + view.h + 400) continue;
    for (let i = 4; i >= 1; i--) {
      const r = hill.r * i / 4;
      ctx.fillStyle = `rgba(${70 + i * 9},${105 + i * 10},52,${.16 + (4 - i) * .05})`;
      ctx.beginPath(); ctx.ellipse(hill.x, hill.y - (4 - i) * 13 * hill.h, r, r * .58, 0, 0, 6.29); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,255,220,.18)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(hill.x, hill.y - 39 * hill.h, hill.r * .28, hill.r * .16, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
}

export function drawMountains(ctx, terrain, view, dusk) {
  for (const p of terrain.peaks) {
    if (p.x < view.x - 600 || p.x > view.x + view.w + 600 || p.y > view.y + view.h + 200) continue;
    const base = p.y + p.h;
    ctx.fillStyle = p.back ? `rgba(96,110,150,${.75 - dusk * .25})` : `rgba(70,92,116,${.92 - dusk * .3})`;
    ctx.beginPath();
    ctx.moveTo(p.x - p.w / 2, base);
    ctx.lineTo(p.x - p.w * .18, p.y + p.h * .42);
    ctx.lineTo(p.x, p.y);
    ctx.lineTo(p.x + p.w * .22, p.y + p.h * .5);
    ctx.lineTo(p.x + p.w / 2, base);
    ctx.closePath(); ctx.fill();
    // shaded east face
    ctx.fillStyle = 'rgba(30,42,70,.28)';
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.w * .22, p.y + p.h * .5);
    ctx.lineTo(p.x + p.w / 2, base); ctx.lineTo(p.x + p.w * .08, base); ctx.closePath(); ctx.fill();
    // snow cap
    ctx.fillStyle = 'rgba(250,252,255,.92)';
    ctx.beginPath();
    ctx.moveTo(p.x - p.w * .09, p.y + p.h * .2);
    ctx.lineTo(p.x, p.y);
    ctx.lineTo(p.x + p.w * .1, p.y + p.h * .24);
    ctx.lineTo(p.x + p.w * .03, p.y + p.h * .17);
    ctx.lineTo(p.x - p.w * .03, p.y + p.h * .26);
    ctx.closePath(); ctx.fill();
  }
}

export function drawCliffs(ctx, terrain, view) {
  for (const c of terrain.cliffs) {
    if (c.x < view.x - 400 || c.x > view.x + view.w + 400 || c.y < view.y - 300 || c.y > view.y + view.h + 300) continue;
    ctx.fillStyle = '#8d7d68';
    ctx.beginPath();
    ctx.moveTo(c.x - c.w / 2, c.y);
    ctx.lineTo(c.x - c.w * .32, c.y - c.h);
    ctx.lineTo(c.x + c.w * .3, c.y - c.h * 1.15);
    ctx.lineTo(c.x + c.w / 2, c.y);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.16)';
    ctx.beginPath();
    ctx.moveTo(c.x - c.w * .32, c.y - c.h);
    ctx.lineTo(c.x + c.w * .3, c.y - c.h * 1.15);
    ctx.lineTo(c.x + c.w * .34, c.y - c.h * .82);
    ctx.lineTo(c.x - c.w * .26, c.y - c.h * .7);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(70,58,44,.5)'; ctx.lineWidth = 2.5;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(c.x + i * c.w * .16, c.y - c.h * .75);
      ctx.lineTo(c.x + i * c.w * .19, c.y - 4); ctx.stroke();
    }
  }
}

export function drawWaterfall(ctx, x, y, t) {
  ctx.fillStyle = '#7d6f5c';
  ctx.beginPath(); ctx.moveTo(x - 70, y + 120); ctx.lineTo(x - 44, y - 90);
  ctx.lineTo(x + 52, y - 90); ctx.lineTo(x + 78, y + 120); ctx.closePath(); ctx.fill();
  const g = ctx.createLinearGradient(0, y - 84, 0, y + 118);
  g.addColorStop(0, 'rgba(210,238,255,.95)'); g.addColorStop(1, 'rgba(120,180,220,.75)');
  ctx.fillStyle = g; ctx.fillRect(x - 17, y - 84, 34, 202);
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    for (let s = 0; s <= 8; s++) {
      const yy = y - 80 + s * 25, xx = x + i * 11 + Math.sin(t * 6 + s * 1.4 + i) * 3;
      if (s) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy);
    }
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(235,248,255,.85)';
  ctx.beginPath(); ctx.ellipse(x, y + 124, 58, 15, 0, 0, 6.29); ctx.fill();
}
