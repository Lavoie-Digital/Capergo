import Link from "next/link";
import { FacebookLogo, InstagramLogo, MapPin, Phone, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./Logo";
import { CurrentYear } from "./CurrentYear";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-brand-950 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <Logo variant="white" />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed">
            Clinique d&apos;ergothérapie au centre-ville de Chicoutimi. Nous vous aidons à
            reprendre le cap vers les activités qui comptent pour vous.
          </p>
          <p className="mt-6 text-sm font-medium text-white">Suivez-nous</p>
          <ul className="mt-3 flex gap-3">
            {[
              { href: site.facebook, label: "Capergo sur Facebook", Icon: FacebookLogo },
              { href: site.instagram, label: "Capergo sur Instagram", Icon: InstagramLogo },
            ].map(({ href, label, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-brand-300 hover:bg-white/10 hover:text-brand-300"
                >
                  <Icon size={20} weight="fill" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Liens du pied de page" className="md:col-span-2">
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
            Navigation
          </h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-brand-300">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
            Nous joindre
          </h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-brand-300">
                <MapPin size={20} weight="duotone" className="mt-0.5 shrink-0 text-brand-300" aria-hidden />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.city} (Québec) {site.address.postalCode}
                </span>
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="flex gap-3 hover:text-brand-300">
                <Phone size={20} weight="duotone" className="shrink-0 text-brand-300" aria-hidden />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-brand-300">
                <EnvelopeSimple size={20} weight="duotone" className="shrink-0 text-brand-300" aria-hidden />
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
            Heures d&apos;ouverture
          </h2>
          <dl className="mt-4 space-y-2 text-[15px]">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4">
                <dt>{h.days}</dt>
                <dd className="text-white">{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-white/60">Sur rendez-vous seulement.</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© <CurrentYear /> Capergo. Tous droits réservés.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/politique-de-confidentialite" className="hover:text-white">
                Politique de confidentialité
              </Link>
            </li>
            <li>
              <a href="https://www.oeq.org" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Ordre des ergothérapeutes du Québec
              </a>
            </li>
            <li>
              Création de{" "}
              <a href="https://lavoiedigital.ca" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-white">
                Lavoie Digital
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
