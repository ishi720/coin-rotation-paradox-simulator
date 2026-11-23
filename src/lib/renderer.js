import { R_COIN, TAU, positionAt, rotationAngle } from './geometry.js';

const GOLD = {
  shadow: 'rgba(120,80,10,.3)',
  stops: ['#ffe39a', '#f2b632', '#c98a12'],
  reed: 'rgba(120,78,0,.45)',
  ring: 'rgba(255,240,200,.8)',
};

const SILVER = {
  shadow: 'rgba(60,66,74,.3)',
  stops: ['#ffffff', '#d3d8de', '#9aa3ad'],
  reed: 'rgba(70,78,88,.45)',
  ring: 'rgba(255,255,255,.9)',
};

const PENCIL = '#c23b2c';

/**
 * Draws one frame onto a canvas.
 * @param {CanvasRenderingContext2D} ctx
 * @param {{gold: HTMLImageElement, silver: HTMLImageElement}} images
 * @param {ReturnType<import('./geometry.js').buildLayout>} layout
 * @param {number} distance how far the rolling coin's center has travelled
 */
export function drawFrame(ctx, images, layout, distance) {
  const { width: W, height: H } = ctx.canvas;
  const scale = Math.min(W, H) / 2 / layout.extent;
  const tx = (x) => W / 2 + x * scale;
  const ty = (y) => H / 2 - y * scale;
  const rr = R_COIN * scale;

  ctx.clearRect(0, 0, W, H);

  // the path of the rolling coin's center: red pencil dots
  const dotWidth = Math.max(2.5, scale * 0.045);
  ctx.save();
  ctx.setLineDash([0.1, scale * 0.16]);
  ctx.lineCap = 'round';
  ctx.lineWidth = dotWidth;
  ctx.strokeStyle = 'rgba(194,59,44,.6)';
  ctx.beginPath();
  for (const a of layout.arcs) {
    ctx.arc(tx(a.c[0]), ty(a.c[1]), 2 * R_COIN * scale, -a.a0, -(a.a0 + a.span), true);
  }
  if (layout.arcs.length === 1) ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // afterimages: left behind each time the bird is upright or upside down
  const halfTurn = Math.PI * R_COIN;
  for (let g = 0; g < layout.length - 1e-6 && g <= distance; g += halfTurn) {
    const p = positionAt(layout, layout.start + g);
    stamp(ctx, images.gold, tx(p[0]), ty(p[1]), rr, rotationAngle(g));
  }

  for (const c of layout.centers) {
    coin(ctx, images.silver, tx(c[0]), ty(c[1]), rr, 0, SILVER);
  }

  // dents: a red dot a little larger than the path's dots
  ctx.save();
  ctx.fillStyle = PENCIL;
  for (const p of layout.dents) {
    ctx.beginPath();
    ctx.arc(tx(p[0]), ty(p[1]), dotWidth * 0.85, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  const p = positionAt(layout, layout.start + distance);
  coin(ctx, images.gold, tx(p[0]), ty(p[1]), rr, rotationAngle(distance), GOLD);
}

/**
 * The gold coin on its own, as a PNG data URL (used for the favicon).
 * @param {HTMLImageElement} img the gold bird picture
 * @param {number} size width and height in pixels
 */
export function coinIcon(img, size = 64) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  // leave a little room for the shadow below the coin
  coin(canvas.getContext('2d'), img, size / 2, size / 2, size * 0.45, 0, GOLD);
  return canvas.toDataURL('image/png');
}

function coin(ctx, img, cx, cy, rr, rotation, look) {
  ctx.save();
  ctx.shadowColor = look.shadow;
  ctx.shadowBlur = rr * 0.15;
  ctx.shadowOffsetY = rr * 0.05;
  const g = ctx.createRadialGradient(cx - rr * 0.35, cy - rr * 0.4, rr * 0.05, cx, cy, rr);
  g.addColorStop(0, look.stops[0]);
  g.addColorStop(0.55, look.stops[1]);
  g.addColorStop(1, look.stops[2]);
  ctx.beginPath();
  ctx.arc(cx, cy, rr, 0, TAU);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // reeded edge, turning with the coin
  ctx.strokeStyle = look.reed;
  ctx.lineWidth = Math.max(1, rr * 0.022);
  for (let k = 0; k < 60; k++) {
    const t = rotation + (TAU * k) / 60;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(t) * rr * 0.88, cy - Math.sin(t) * rr * 0.88);
    ctx.lineTo(cx + Math.cos(t) * rr, cy - Math.sin(t) * rr);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, rr * 0.84, 0, TAU);
  ctx.lineWidth = rr * 0.03;
  ctx.strokeStyle = look.ring;
  ctx.stroke();

  face(ctx, img, cx, cy, rr, rotation, 1);
  ctx.restore();
}

function stamp(ctx, img, cx, cy, rr, rotation) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, rr, 0, TAU);
  ctx.fillStyle = 'rgba(242,182,50,.10)';
  ctx.fill();
  ctx.lineWidth = Math.max(1.5, rr * 0.035);
  ctx.strokeStyle = 'rgba(201,138,18,.55)';
  ctx.stroke();
  ctx.restore();
  face(ctx, img, cx, cy, rr, rotation, 0.4);
}

// the bird picture, clipped inside the coin and turning with it
function face(ctx, img, cx, cy, rr, rotation, alpha) {
  if (!img || !img.complete || !img.naturalWidth) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(cx, cy, rr * 0.83, 0, TAU);
  ctx.clip();
  ctx.translate(cx, cy);
  ctx.rotate(-rotation);
  const s = rr * 1.5;
  ctx.drawImage(img, -s / 2, -s / 2 - rr * 0.02, s, s);
  ctx.restore();
}
