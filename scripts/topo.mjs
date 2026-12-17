// Génère public/topo.svg : des lignes de niveau façon carte topographique,
// en motif qui se répète sans couture. Lancer : node scripts/topo.mjs
import { contours } from 'd3-contour';
import { writeFileSync } from 'node:fs';

const T = 1200;        // taille du motif en px
const N = 150;         // résolution de la grille
const PAD = 4;         // marge pour que les bords des courbes sortent du cadre
const W = N + 2 * PAD + 1;
const cell = T / N;

// Relief périodique (somme de vagues entières -> se raccorde sur les bords)
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const waves = Array.from({ length: 14 }, () => {
  const kx = Math.floor(rnd() * 5) - 2, ky = Math.floor(rnd() * 5) - 2;
  return { kx: kx || 1, ky, a: 1 / Math.hypot(kx || 1, ky) ** 1.3, ph: rnd() * Math.PI * 2 };
});
const values = new Float64Array(W * W);
for (let j = 0; j < W; j++)
  for (let i = 0; i < W; i++) {
    const x = (i - PAD) / N, y = (j - PAD) / N;
    let v = 0;
    for (const w of waves) v += w.a * Math.sin(2 * Math.PI * (w.kx * x + w.ky * y) + w.ph);
    values[j * W + i] = v;
  }
let min = Infinity, max = -Infinity;
for (const v of values) { min = Math.min(min, v); max = Math.max(max, v); }
const levels = 22;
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
