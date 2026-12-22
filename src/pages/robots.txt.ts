import type { APIRoute } from 'astro';
import { site } from '../data/site';

export const GET: APIRoute = () =>
  new Response(site.cache ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', import.meta.env.SITE).href}\n`, {
    headers: { 'Content-Type': 'text/plain' },
  });
