// Fonction serveur (Vercel) : reçoit le formulaire et envoie l'e-mail via Resend.
// La clé est lue dans les variables d'environnement, jamais écrite dans le code.
import type { APIRoute } from 'astro';

export const prerender = false;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const POST: APIRoute = async ({ request }) => {
  const json = (status: number, body: object) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json(400, { error: 'Requête invalide' });
  }

  // Champ piège rempli = robot : on fait semblant que tout va bien.
  if (typeof data.website === 'string' && data.website.trim() !== '') return json(200, { ok: true });

  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return json(400, { error: 'E-mail invalide' });
  if (message.length < 5 || message.length > 5000) return json(400, { error: 'Message invalide' });

  const apiKey = import.meta.env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  const to = import.meta.env.CONTACT_TO ?? process.env.CONTACT_TO;
  const from = import.meta.env.CONTACT_FROM ?? process.env.CONTACT_FROM ?? 'Site Tanguy Canton <onboarding@resend.dev>';
  if (!apiKey || !to) {
    console.error('RESEND_API_KEY ou CONTACT_TO manquant');
    return json(500, { error: 'Configuration manquante' });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Nouveau message du site : ${email}`,
      text: `De : ${email}\n\n${message}`,
      html: `<p><strong>De :</strong> ${esc(email)}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    }),
  });

  if (!res.ok) {
    console.error('Resend', res.status, await res.text());
    return json(502, { error: 'Envoi impossible' });
  }
  return json(200, { ok: true });
};
