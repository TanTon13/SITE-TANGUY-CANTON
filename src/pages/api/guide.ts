// Fonction serveur (Vercel) : envoie le guide des prestations (PDF en pièce jointe)
// au prospect, puis t'envoie une alerte avec ses coordonnées.
import type { APIRoute } from 'astro';
import { envoyer, esc, adresseTanguy, raison } from '../../lib/mail';
// Le PDF : remplace src/guide/guide-prestations.pdf pour changer de guide.
import guidePdf from '../../guide/guide-prestations.pdf?base64';

export const prerender = false;

const NOM_FICHIER = 'Guide des prestations - Tanguy Canton.pdf';

export const POST: APIRoute = async ({ request }) => {
  const json = (status: number, body: object) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json(400, { error: 'Requête invalide' });
  }

  if (typeof data.website === 'string' && data.website.trim() !== '') return json(200, { ok: true });

  const champ = (k: string) => (typeof data[k] === 'string' ? (data[k] as string).trim().replace(/\s+/g, ' ') : '');
  const prenom = champ('prenom');
  const nom = champ('nom');
  const email = champ('email');
  if (!prenom || !nom || prenom.length > 80 || nom.length > 80) return json(400, { error: 'Nom invalide' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return json(400, { error: 'E-mail invalide' });

  if (!guidePdf) {
    console.error('src/guide/guide-prestations.pdf manquant');
    return json(503, { error: 'Guide indisponible' });
  }

  const qui = `${prenom} ${nom}`;
  const texte = [
    `Bonjour ${qui},`,
    '',
    'Je vous remercie de l’intérêt que vous portez pour mon activité.',
    'Je vous transmets mon guide des prestations en pièce jointe de ce mail.',
    '',
    'Bien cordialement,',
    'Tanguy Canton',
  ].join('\n');

  try {
    await envoyer({
      to: email,
      replyTo: adresseTanguy(),
      subject: 'Tanguy Canton - Mon guide de prestation',
      text: texte,
      html: texte
        .split('\n\n')
        .map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)
        .join(''),
      attachments: [{ filename: NOM_FICHIER, content: guidePdf }],
    });
  } catch (e) {
    console.error('Envoi du guide', raison(e), e);
    return json(502, { error: 'Envoi impossible', raison: raison(e) });
  }

  // Alerte pour toi : une erreur ici ne doit pas gêner le prospect.
  // Deux essais (Resend limite le nombre d'envois par seconde).
  const toi = adresseTanguy();
  let alerte = toi ? 'ok' : 'contact-to-manquant';
  if (toi) {
    const mail = {
      to: toi,
      replyTo: email,
      subject: `Guide des prestations demandé : ${qui}`,
      text: `${qui} (${email}) vient de recevoir ton guide des prestations depuis le site.\nRéponds à ce mail pour lui écrire directement.`,
      html: `<p><strong>${esc(qui)}</strong> (${esc(email)}) vient de recevoir ton guide des prestations depuis le site.</p><p>Réponds à ce mail pour lui écrire directement.</p>`,
    };
    for (let essai = 1; essai <= 2; essai++) {
      try {
        await envoyer(mail);
        alerte = 'ok';
        break;
      } catch (e) {
        alerte = raison(e);
        console.error(`Alerte guide (essai ${essai})`, alerte, e);
        if (essai === 1) await new Promise((r) => setTimeout(r, 1500));
      }
    }
  } else {
    console.error('CONTACT_TO manquant : pas d\'alerte envoyée');
  }

  return json(200, { ok: true, alerte });
};
