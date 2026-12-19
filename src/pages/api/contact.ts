// Fonction serveur (Vercel) : reçoit le formulaire de contact et t'envoie le message.
// Les identifiants sont lus dans les variables d'environnement, jamais écrits dans le code.
import type { APIRoute } from 'astro';
import { envoyer, esc, adresseTanguy } from '../../lib/mail';

export const prerender = false;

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

  const to = adresseTanguy();
  if (!to) {
    console.error('CONTACT_TO manquant');
    return json(500, { error: 'Configuration manquante' });
  }

  try {
    await envoyer({
      to,
      replyTo: email,
      subject: `Nouveau message du site : ${email}`,
      text: `De : ${email}\n\n${message}`,
      html: `<p><strong>De :</strong> ${esc(email)}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    });
  } catch (e) {
    console.error(e);
    return json(502, { error: 'Envoi impossible' });
  }
  return json(200, { ok: true });
};
