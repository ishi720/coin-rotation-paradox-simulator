// The share card: the page's own drawing, frozen partway round 3 inner coins.
import '../../src/app.css';
import { drawFrame } from '../../src/lib/renderer.js';
import { buildLayout } from '../../src/lib/geometry.js';
import goldUrl from '../../src/assets/bird-gold.webp';
import silverUrl from '../../src/assets/bird-silver.webp';

const load = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.src = src;
  });

const [gold, silver] = await Promise.all([
  load(goldUrl),
  load(silverUrl),
  document.fonts.load('600 62px "Klee One"'),
]);
const layout = buildLayout(3);
const ctx = document.querySelector('canvas').getContext('2d');
drawFrame(ctx, { gold, silver }, layout, layout.length * 0.62);
