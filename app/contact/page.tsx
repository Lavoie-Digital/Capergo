import type { Metadata } from "next";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Clock, EnvelopeSimple, FacebookLogo, InstagramLogo, MapPin, Phone, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact et rendez-vous",
  description:
    "Prenez rendez-vous en ergothérapie à Chicoutimi. Capergo, 110, rue Racine Est, bureau 271. Téléphone : (581) 560-2273.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-mist pt-[72px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-60 bottom-0 size-[640px] rounded-full border-[80px] border-brand-100/70"
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 data-reveal className="text-balance font-display text-4xl font-bold leading-[1.08] md:text-6xl">
            Prenons rendez-vous
          </h1>
          <p data-reveal className="mt-6 max-w-[46ch] text-lg leading-relaxed">
            Remplissez le formulaire ou appelez-nous. Nous vous répondons rapidement pour planifier
            votre première rencontre.
          </p>

          <ul data-reveal="stagger" className="mt-10 grid gap-4">
            <li>
              <a href={site.phoneHref} className="group flex items-center gap-4 rounded-2xl bg-white p-5 transition-shadow hover:shadow-[0_16px_40px_-24px_rgba(47,63,18,0.5)]">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-700 text-white">
                  <Phone size={24} weight="duotone" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm">Téléphone</span>
                  <span className="font-display text-xl font-bold text-ink-strong">{site.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-4 rounded-2xl bg-white p-5 transition-shadow hover:shadow-[0_16px_40px_-24px_rgba(47,63,18,0.5)]">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <EnvelopeSimple size={24} weight="duotone" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm">Courriel</span>
                  <span className="font-display text-lg font-bold text-ink-strong">{site.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl bg-white p-5 transition-shadow hover:shadow-[0_16px_40px_-24px_rgba(47,63,18,0.5)]">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <MapPin size={24} weight="duotone" aria-hidden />
                </span>
                <span className="flex-1">
                  <span className="block text-sm">Adresse</span>
                  <span className="font-semibold text-ink-strong">
                    {site.address.street}, {site.address.city} (Québec) {site.address.postalCode}
                  </span>
                </span>
                <ArrowUpRight size={20} weight="bold" className="text-brand-700" aria-hidden />
              </a>
            </li>
          </ul>

          <div data-reveal className="mt-8 rounded-2xl border border-line bg-white/60 p-5">
            <p className="flex items-center gap-2 font-display font-semibold text-ink-strong">
              <Clock size={20} weight="duotone" className="text-brand-700" aria-hidden />
              Heures d&apos;ouverture
            </p>
            <dl className="mt-3 grid gap-1.5 text-[15px]">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt>{h.days}</dt>
                  <dd className="font-medium text-ink-strong">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-reveal className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900"
            >
              <FacebookLogo size={20} weight="fill" aria-hidden />
              Facebook
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900"
            >
              <InstagramLogo size={20} weight="fill" aria-hidden />
              Instagram
            </a>
          </div>
        </div>

        <div id="rendez-vous" className="scroll-mt-28 lg:col-span-7">
          <div data-reveal className="rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-48px_rgba(47,63,18,0.45)] md:p-10">
            <h2 className="font-display text-2xl font-bold md:text-3xl">Demande de rendez-vous</h2>
            <p className="mb-8 mt-2">Réponse habituellement sous 2 jours ouvrables.</p>
            <ContactForm />
          </div>
        </div>
      </div>
      <ScrollReveal />
    </section>
  );
}
