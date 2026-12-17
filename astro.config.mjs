// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Le site est statique (rapide, gratuit). Seule la route /api/contact
// tourne côté serveur sur Vercel pour envoyer les e-mails via Resend.
export default defineConfig({
  site: 'https://tanguycanton.fr',
  output: 'static',
  adapter: vercel(),
});
