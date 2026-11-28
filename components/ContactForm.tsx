"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle, PaperPlaneTilt, WarningCircle, Info } from "@phosphor-icons/react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const services = [
  "Enfants et adolescents",
  "Santé mentale",
  "Travail et retour au travail",
  "Aînés et maintien à domicile",
  "Réadaptation physique",
  "Je ne sais pas encore",
];
const forWhom = ["Moi-même", "Mon enfant", "Un proche", "Un employé ou client (référent)"];

const field =
  "w-full rounded-xl border border-[#c9cfbf] bg-white px-4 py-3.5 text-ink-strong placeholder:text-[#7a7a7a] transition-colors focus:border-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-100 aria-[invalid=true]:border-red-700";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      forWhom: fd.get("forWhom"),
      service: fd.get("service"),
      message: fd.get("message"),
      consent: fd.get("consent") === "on",
      website: fd.get("website"),
    };
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (res.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      if (json.errors) setErrors(json.errors);
      setMessage(json.error ?? "Veuillez corriger les champs indiqués.");
      setStatus("error");
    } catch {
      setMessage(`Connexion impossible. Écrivez-nous à ${site.email} ou appelez au ${site.phone}.`);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start rounded-3xl border border-brand-200 bg-brand-50 p-8 md:p-10">
        <CheckCircle size={48} weight="duotone" className="text-brand-700" aria-hidden />
        <h3 className="mt-5 font-display text-2xl font-bold">Merci, votre demande est envoyée!</h3>
        <p className="mt-3 max-w-[48ch] leading-relaxed">
          Nous vous répondrons dans les plus brefs délais pour planifier votre rendez-vous. Un courriel
          de confirmation vient de vous être envoyé.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-semibold text-brand-700 underline-offset-4 hover:underline"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-err`} className="flex items-center gap-1.5 text-sm text-red-700">
        <WarningCircle size={16} weight="fill" aria-hidden />
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-describedby="form-note">
      {status === "error" && (
        <div role="alert" className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <WarningCircle size={20} weight="fill" className="shrink-0" aria-hidden />
          {message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="name" className="text-sm font-semibold text-ink-strong">
            Nom complet <span aria-hidden className="text-brand-700">*</span>
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
          {err("name")}
        </div>
        <div className="grid gap-2">
          <label htmlFor="email" className="text-sm font-semibold text-ink-strong">
            Courriel <span aria-hidden className="text-brand-700">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
          {err("email")}
        </div>
        <div className="grid gap-2">
          <label htmlFor="phone" className="text-sm font-semibold text-ink-strong">
            Téléphone <span className="font-normal text-ink-soft">(facultatif)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div className="grid gap-2">
          <label htmlFor="forWhom" className="text-sm font-semibold text-ink-strong">
            La consultation est pour
          </label>
          <select id="forWhom" name="forWhom" className={field} defaultValue="">
            <option value="">Choisir</option>
            {forWhom.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor="service" className="text-sm font-semibold text-ink-strong">
          Service qui vous intéresse
        </label>
        <select id="service" name="service" className={field} defaultValue="">
          <option value="">Choisir</option>
          {services.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="text-sm font-semibold text-ink-strong">
          Votre besoin en quelques mots <span aria-hidden className="text-brand-700">*</span>
        </label>
        <textarea id="message" name="message" rows={5} required maxLength={2000} className={field} aria-invalid={!!errors.message} aria-describedby={`message-help${errors.message ? " message-err" : ""}`} />
        <p id="message-help" className="flex gap-1.5 text-sm text-ink-soft">
          <Info size={16} weight="duotone" className="mt-0.5 shrink-0" aria-hidden />
          Merci de ne pas inclure de renseignements médicaux détaillés. Nous en discuterons de façon
          confidentielle lors du premier contact.
        </p>
        {err("message")}
      </div>

      {/* Pot de miel anti-robots */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Site web</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-2">
        <label className="flex cursor-pointer gap-3 text-sm leading-relaxed">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-0.5 size-5 shrink-0 accent-brand-700"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-err" : undefined}
          />
          <span>
            J&apos;accepte que Capergo utilise ces renseignements pour répondre à ma demande et
            planifier un rendez-vous, conformément à la{" "}
            <Link href="/politique-de-confidentialite" className="font-semibold text-brand-700 underline underline-offset-2">
              politique de confidentialité
            </Link>
            . <span aria-hidden className="text-brand-700">*</span>
          </span>
        </label>
        {err("consent")}
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-xs text-ink-soft">
          * Champs obligatoires
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-brand-700 px-8 py-4 text-base font-semibold text-white shadow-[0_12px_32px_-12px_rgba(71,95,27,0.8)] transition-all hover:bg-brand-800 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
        >
          <PaperPlaneTilt size={20} weight="bold" aria-hidden className={status === "sending" ? "animate-pulse" : ""} />
          {status === "sending" ? "Envoi en cours" : "Envoyer ma demande"}
        </button>
      </div>
    </form>
  );
}
