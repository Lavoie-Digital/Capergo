import Link from "next/link";
import Image from "next/image";
import {
  Baby,
  Brain,
  Briefcase,
  HouseLine,
  HandGrabbing,
  CalendarCheck,
  Phone,
  Plus,
} from "@phosphor-icons/react/dist/ssr";
import type { Service, Faq } from "@/lib/content";
import { CTA_LABEL, site } from "@/lib/site";

const icons = {
  child: Baby,
  brain: Brain,
  briefcase: Briefcase,
  house: HouseLine,
  hand: HandGrabbing,
} as const;

export function ServiceIcon({ name, size = 26, className = "" }: { name: Service["icon"]; size?: number; className?: string }) {
  const Icon = icons[name];
  return <Icon size={size} weight="duotone" className={className} aria-hidden />;
}

export function PrimaryButton({ href = "/contact#rendez-vous", children = CTA_LABEL }: { href?: string; children?: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-brand-700 px-7 py-4 text-base font-semibold text-white shadow-[0_12px_32px_-12px_rgba(71,95,27,0.8)] transition-all hover:bg-brand-800 active:scale-[0.98]"
    >
      <CalendarCheck size={20} weight="bold" aria-hidden />
      {children}
    </Link>
  );
}

/** En-tête des pages intérieures. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-mist pt-[72px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full border-[70px] border-brand-100/70"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
        <div className={image ? "md:col-span-7" : "md:col-span-9"}>
          {eyebrow && (
            <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
              {eyebrow}
            </p>
          )}
          <h1 data-reveal className="text-balance font-display text-4xl font-bold leading-[1.08] md:text-6xl">
            {title}
          </h1>
          <p data-reveal className="mt-6 max-w-[58ch] text-lg leading-relaxed">
            {intro}
          </p>
        </div>
        {image && (
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl md:col-span-5">
            <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-6 md:px-8">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 font-display text-lg font-semibold text-ink-strong md:text-xl">
            {f.q}
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition-transform duration-300 group-open:rotate-45">
              <Plus size={18} weight="bold" aria-hidden />
            </span>
          </summary>
          <p className="max-w-[70ch] pb-6 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Bandeau d'appel à l'action final, présent sur chaque page. */
export function CtaBand() {
  return (
    <section className="px-5 pb-20 md:px-8 md:pb-28">
      <div
        data-reveal
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-800 px-6 py-16 text-white md:px-16 md:py-20"
      >
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full border-[56px] border-brand-500/30" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 right-40 size-[300px] rounded-full bg-brand-500/20 blur-3xl" />
        <div className="relative grid items-end gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-balance font-display text-4xl font-bold leading-[1.05] text-white md:text-5xl">
              Prêt à reprendre le cap?
            </h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-white/85">
              Parlez-nous de votre situation. Nous vous répondons rapidement pour planifier une
              première rencontre.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <Link
              href="/contact#rendez-vous"
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-7 py-4 text-base font-semibold text-brand-900 transition-all hover:bg-brand-50 active:scale-[0.98]"
            >
              <CalendarCheck size={20} weight="bold" aria-hidden />
              {CTA_LABEL}
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-white/30 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone size={20} weight="duotone" aria-hidden />
              {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
