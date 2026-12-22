// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

// Permet d'écrire `import pdf from './fichier.pdf?base64'` : le fichier est
// intégré dans la fonction serveur (sans être publié comme page du site).
// Fichier absent = chaîne vide (le site se construit quand même).
const base64 = {
  name: 'base64',
  enforce: /** @type {const} */ ('pre'),
  resolveId(/** @type {string} */ source, /** @type {string | undefined} */ importer) {
    if (source.endsWith('?base64') && importer) return resolve(dirname(importer), source);
  },
  load(/** @type {string} */ id) {
    if (!id.endsWith('?base64')) return;
    const file = id.slice(0, -'?base64'.length);
    if (existsSync(file)) this.addWatchFile(file);
    const data = existsSync(file) ? readFileSync(file).toString('base64') : '';
    return `export default ${JSON.stringify(data)};`;
  },
};

// Le site est statique (rapide, gratuit). Seules les routes /api/contact et
// /api/guide tournent côté serveur sur Vercel pour envoyer les e-mails.
export default defineConfig({
  site: 'https://tanguycanton.fr',
  output: 'static',
  // Les adresses de l'ancien site en plusieurs pages mènent à la bonne section
  redirects: { '/about': '/#about', '/work': '/#work', '/services': '/#services', '/contact': '/#contact' },
  adapter: vercel({ maxDuration: 60 }),
  vite: { plugins: [base64] },
});
