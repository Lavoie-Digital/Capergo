import { NextResponse } from "next/server";
import { escapeHtml, sendMail } from "@/lib/email";
import { site } from "@/lib/site";

const SERVICES = [
  "Enfants et adolescents",
  "Santé mentale",
  "Travail et retour au travail",
  "Aînés et maintien à domicile",
  "Réadaptation physique",
  "Je ne sais pas encore",
];
const FOR_WHOM = ["Moi-même", "Mon enfant", "Un proche", "Un employé ou client (référent)"];

// Limitation simple du débit, en mémoire (suffisant pour une démo ; utiliser un service partagé en production)
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Pot de miel anti-robots : champ invisible qui doit rester vide
  if (clean(data.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  const phone = clean(data.phone, 40);
  const forWhom = clean(data.forWhom, 60);
  const service = clean(data.service, 60);
  const message = clean(data.message, 2000);
  const consent = data.consent === true;

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Indiquez votre nom.";
  if (!isEmail(email)) errors.email = "Indiquez une adresse courriel valide.";
  if (forWhom && !FOR_WHOM.includes(forWhom)) errors.forWhom = "Choix invalide.";
  if (service && !SERVICES.includes(service)) errors.service = "Choix invalide.";
  if (message.length < 10) errors.message = "Décrivez brièvement votre besoin (10 caractères minimum).";
  if (!consent) errors.consent = "Votre consentement est requis pour traiter votre demande.";
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Trop de demandes. Réessayez dans quelques minutes." }, { status: 429 });
  }

  const rows: [string, string][] = [
    ["Nom", name],
    ["Courriel", email],
    ["Téléphone", phone || "Non fourni"],
    ["Pour qui", forWhom || "Non précisé"],
    ["Service", service || "Non précisé"],
    ["Message", message],
    ["Consentement", `Oui, le ${new Date().toLocaleString("fr-CA", { timeZone: "America/Toronto" })}`],
  ];

  const notify = await sendMail({
    to: process.env.CONTACT_TO_EMAIL ?? site.email,
    replyTo: email,
    subject: `Nouvelle demande de rendez-vous : ${name}`,
    text: rows.map(([k, v]) => `${k} : ${v}`).join("\n"),
    html: `<h2 style="font-family:sans-serif;color:#5b7c1e">Nouvelle demande via capergo.ca</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top"><strong>${k}</strong></td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join("")}</table>`,
  });

  if (!notify.ok) {
    return NextResponse.json(
      { error: `L'envoi a échoué. Écrivez-nous à ${site.email} ou appelez au ${site.phone}.` },
      { status: 502 },
    );
  }

  // Accusé de réception au client (échec non bloquant)
  const firstName = name.split(" ")[0];
  await sendMail({
    to: email,
    subject: "Nous avons bien reçu votre demande | Capergo",
    templateId: process.env.SENDGRID_TEMPLATE_CONFIRMATION || undefined,
    templateData: { firstName, service: service || "ergothérapie" },
    text: `Bonjour ${firstName},\n\nMerci d'avoir communiqué avec Capergo. Nous avons bien reçu votre demande et nous vous répondrons dans les plus brefs délais (habituellement sous 2 jours ouvrables).\n\nPour toute urgence, appelez-nous au ${site.phone}.\n\nL'équipe Capergo\n${site.address.street}, ${site.address.city}`,
    html: `<div style="font-family:sans-serif;color:#4d4d4d;line-height:1.6"><p>Bonjour ${escapeHtml(firstName)},</p><p>Merci d'avoir communiqué avec <strong style="color:#5b7c1e">Capergo</strong>. Nous avons bien reçu votre demande et nous vous répondrons dans les plus brefs délais (habituellement sous 2 jours ouvrables).</p><p>Pour toute question, appelez-nous au ${site.phone}.</p><p>L'équipe Capergo<br><small>${site.address.street}, ${site.address.city}</small></p></div>`,
  }).catch(() => undefined);

  return NextResponse.json({ ok: true, demo: notify.demo ?? false });
}
