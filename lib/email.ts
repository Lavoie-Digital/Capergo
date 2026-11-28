import "server-only";

/**
 * Envoi de courriels via l'API v3 de SendGrid (sans dépendance : simple fetch).
 *
 * Variables d'environnement (voir .env.example) :
 *  - SENDGRID_API_KEY              clé API (permission « Mail Send » uniquement)
 *  - SENDGRID_FROM_EMAIL           expéditeur vérifié (ex. noreply@capergo.ca, domaine authentifié)
 *  - CONTACT_TO_EMAIL              destinataire des demandes (défaut : contact@capergo.ca)
 *  - SENDGRID_TEMPLATE_CONFIRMATION (optionnel) ID d'un Dynamic Template pour l'accusé de réception
 *
 * Sans SENDGRID_API_KEY, l'envoi est simulé (mode démo) et rien ne quitte le serveur.
 */

type Mail = {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  templateId?: string;
  templateData?: Record<string, unknown>;
};

export function emailConfigured() {
  return Boolean(process.env.SENDGRID_API_KEY && process.env.SENDGRID_FROM_EMAIL);
}

export async function sendMail(mail: Mail): Promise<{ ok: boolean; demo?: boolean }> {
  if (!emailConfigured()) {
    // Mode démo : on ne journalise aucun renseignement personnel.
    console.info(`[email:demo] « ${mail.subject} » non envoyé (SendGrid non configuré).`);
    return { ok: true, demo: true };
  }

  const body: Record<string, unknown> = {
    personalizations: [
      {
        to: [{ email: mail.to }],
        ...(mail.templateId ? { dynamic_template_data: mail.templateData ?? {} } : {}),
      },
    ],
    from: { email: process.env.SENDGRID_FROM_EMAIL, name: "Capergo" },
    ...(mail.replyTo ? { reply_to: { email: mail.replyTo } } : {}),
    // Pas de suivi des ouvertures ni des clics : minimisation des données (Loi 25).
    tracking_settings: {
      click_tracking: { enable: false, enable_text: false },
      open_tracking: { enable: false },
    },
  };

  if (mail.templateId) {
    body.template_id = mail.templateId;
  } else {
    body.subject = mail.subject;
    body.content = [
      { type: "text/plain", value: mail.text },
      { type: "text/html", value: mail.html },
    ];
  }

  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!res.ok) {
    console.error(`[email] Échec SendGrid (${res.status})`);
    return { ok: false };
  }
  return { ok: true };
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
