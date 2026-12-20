// Envoi d'e-mails côté serveur.
// - Si GMAIL_USER et GMAIL_APP_PASSWORD sont définis (variables Vercel), l'e-mail part
//   de la boîte Gmail (il apparaît dans « Messages envoyés »).
// - Sinon, il part par Resend (RESEND_API_KEY, expéditeur CONTACT_FROM).
import nodemailer from 'nodemailer';

const env = (k: string): string | undefined => {
  const v = (import.meta.env as Record<string, string | undefined>)[k] ?? process.env[k];
  // Enlève espaces et guillemets collés par erreur dans Vercel
  return v?.trim().replace(/^["']|["']$/g, '') || undefined;
};

export interface Mail {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  attachments?: { filename: string; content: string /* base64 */ }[];
}

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const adresseTanguy = () => env('CONTACT_TO') ?? env('GMAIL_USER');

// Raison courte d'un échec, sans donnée sensible (renvoyée au navigateur pour diagnostiquer).
export function raison(e: unknown): string {
  const err = e as { code?: string; responseCode?: number; message?: string };
  if (err?.responseCode === 535 || err?.code === 'EAUTH') return 'gmail-identifiants-refuses';
  if (err?.code === 'ETIMEDOUT' || err?.code === 'ECONNECTION' || err?.code === 'ESOCKET') return 'gmail-connexion';
  if (err?.message?.startsWith('Resend')) return `resend-${err.message.split(' ')[1]}`;
  if (err?.message?.startsWith('Ni Gmail')) return 'aucun-envoi-configure';
  return 'inconnu';
}

export async function envoyer(m: Mail): Promise<void> {
  const gmailUser = env('GMAIL_USER');
  const gmailPass = env('GMAIL_APP_PASSWORD');

  if (gmailUser && gmailPass) {
    const transport = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailPass.replace(/\s+/g, '') },
    });
    await transport.sendMail({
      from: { name: env('MAIL_FROM_NAME') ?? 'Tanguy Canton', address: gmailUser },
      to: m.to,
      replyTo: m.replyTo,
      subject: m.subject,
      text: m.text,
      html: m.html,
      attachments: m.attachments?.map((a) => ({ filename: a.filename, content: a.content, encoding: 'base64' })),
    });
    return;
  }

  const apiKey = env('RESEND_API_KEY');
  if (!apiKey) throw new Error('Ni Gmail ni Resend configuré');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env('CONTACT_FROM') ?? 'Tanguy Canton <onboarding@resend.dev>',
      to: [m.to],
      reply_to: m.replyTo,
      subject: m.subject,
      text: m.text,
      html: m.html,
      attachments: m.attachments,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status} ${await res.text()}`);
}
