// Génère public/topo.svg : des lignes de niveau façon carte topographique,
// en motif qui se répète sans couture. Lancer : node scripts/topo.mjs
import { contours } from 'd3-contour';
import { writeFileSync } from 'node:fs';

const T = 1200;        // taille du motif en px
const N = 180;         // résolution de la grille
const PAD = 4;         // marge pour que les bords des courbes sortent du cadre
const W = N + 2 * PAD + 1;
const cell = T / N;

// Relief périodique (somme de vagues entières -> se raccorde sur les bords)
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
// Plusieurs octaves (grandes collines + petits reliefs) pour un rendu irrégulier
const makeWaves = (n, maxK) => Array.from({ length: n }, () => {
  const kx = Math.floor(rnd() * (2 * maxK + 1)) - maxK, ky = Math.floor(rnd() * (2 * maxK + 1)) - maxK;
  const k = { kx: kx || 1, ky };
  return { ...k, a: 1 / Math.hypot(k.kx, k.ky) ** 1.6, ph: rnd() * Math.PI * 2 };
});
const waves = makeWaves(40, 7);
const warpX = makeWaves(10, 3), warpY = makeWaves(10, 3);
const sum = (ws, x, y) => ws.reduce((v, w) => v + w.a * Math.sin(2 * Math.PI * (w.kx * x + w.ky * y) + w.ph), 0);
const values = new Float64Array(W * W);
for (let j = 0; j < W; j++)
  for (let i = 0; i < W; i++) {
    let x = (i - PAD) / N, y = (j - PAD) / N;
    // Déformation du terrain : casse la régularité des courbes
    const dx = 0.045 * sum(warpX, x, y), dy = 0.045 * sum(warpY, x, y);
    // on reste sur des entiers de période : la déformation est elle-même périodique
    values[j * W + i] = sum(waves, x + dx, y + dy);
  }
let min = Infinity, max = -Infinity;
for (const v of values) { min = Math.min(min, v); max = Math.max(max, v); }
const levels = 26;
const thresholds = Array.from({ length: levels }, (_, k) => min + ((k + 0.5) * (max - min)) / levels);

const r = (n) => Math.round(n * 10) / 10;
const paths = contours().size([W, W]).thresholds(thresholds)(values).map((c, k) => {
  const d = c.coordinates.flat().map((ring) =>
    'M' + ring.map(([x, y]) => `${r((x - PAD) * cell)} ${r((y - PAD) * cell)}`).join('L') + 'Z').join('');
  const major = k % 5 === 0;
  return `<path d="${d}" stroke-width="${major ? 1.4 : 0.8}"/>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${T}" height="${T}" viewBox="0 0 ${T} ${T}"><g fill="none" stroke="#F7F7F5" stroke-opacity="1" stroke-linejoin="round">${paths.join('')}</g></svg>`;
writeFileSync(new URL('../public/topo.svg', import.meta.url), svg);
console.log('topo.svg', (svg.length / 1024).toFixed(0), 'Ko');
