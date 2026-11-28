import type { Metadata } from "next";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import Image from "next/image";
import { CheckCircle, Receipt, FileText, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { CtaBand, PageHero, PrimaryButton, ServiceIcon } from "@/components/ui";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services d'ergothérapie",
  description:
    "Ergothérapie à Chicoutimi pour enfants, adultes et aînés : motricité fine, santé mentale, retour au travail (CNESST, SAAQ), maintien à domicile et réadaptation physique.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Des solutions concrètes pour <span className="text-brand-700">chaque étape de vie</span>
          </>
        }
        intro="Chaque intervention commence par une évaluation complète et se construit autour de vos objectifs. Voici les principaux champs dans lesquels nous vous accompagnons."
      />

      {/* Navigation rapide entre services (pastilles défilantes sur mobile) */}
      <nav aria-label="Aller à un service" className="sticky top-[72px] z-30 border-b border-line bg-paper/90 backdrop-blur-md">
        <ul className="mx-auto flex max-w-7xl snap-x gap-2 overflow-x-auto px-5 py-3 md:px-8">
          {services.map((s) => (
            <li key={s.slug} className="snap-start">
              <a
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-brand-300 hover:text-brand-800"
              >
                <ServiceIcon name={s.icon} size={18} className="text-brand-700" />
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-titre`}
            className="grid scroll-mt-36 items-center gap-10 border-b border-line py-20 last:border-0 md:grid-cols-12 md:gap-16 md:py-28"
          >
            <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl md:col-span-6 ${i % 2 ? "md:order-2" : ""}`} data-reveal>
              <Image
                src={s.image}
                alt={s.imageAlt}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="scale-110 object-cover"
                data-parallax="5"
              />
            </div>
            <div className="md:col-span-6">
              <span data-reveal className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                <ServiceIcon name={s.icon} size={30} />
              </span>
              <h2 id={`${s.slug}-titre`} data-reveal className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl">
                {s.title}
              </h2>
              <p data-reveal className="mt-4 max-w-[56ch] text-lg leading-relaxed">
                {s.description}
              </p>
              <ul data-reveal="stagger" className="mt-7 grid gap-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <CheckCircle size={22} weight="duotone" className="mt-0.5 shrink-0 text-brand-600" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {/* Assurances et organismes */}
      <section className="bg-mist py-24 md:py-28" aria-labelledby="couverture-titre">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 id="couverture-titre" data-reveal className="max-w-2xl text-balance font-display text-4xl font-bold leading-[1.08] md:text-5xl">
            Assurances, CNESST et SAAQ
          </h2>
          <div data-reveal="stagger" className="mt-12 grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl bg-brand-700 p-8 text-white md:row-span-2">
              <Receipt size={36} weight="duotone" aria-hidden />
              <h3 className="mt-6 font-display text-2xl font-bold text-white">Assurances collectives</h3>
              <p className="mt-3 leading-relaxed text-white/85">
                La plupart des régimes d&apos;assurance couvrent l&apos;ergothérapie à titre de soin
                paramédical. Un reçu vous est remis après chaque rencontre. Vérifiez votre couverture
                et l&apos;exigence d&apos;une prescription auprès de votre assureur.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-white p-8 md:col-span-2">
              <FileText size={32} weight="duotone" className="text-brand-700" aria-hidden />
              <h3 className="mt-5 font-display text-xl font-bold">SAAQ et CNESST</h3>
              <p className="mt-2 leading-relaxed">
                À la suite d&apos;un accident de la route ou d&apos;une lésion professionnelle, les
                soins d&apos;ergothérapie peuvent être pris en charge selon votre admissibilité et la
                recommandation de votre médecin.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-white p-8 md:col-span-2">
              <ShieldCheck size={32} weight="duotone" className="text-brand-700" aria-hidden />
              <h3 className="mt-5 font-display text-xl font-bold">Sans référence médicale</h3>
              <p className="mt-2 leading-relaxed">
                Aucune référence n&apos;est nécessaire pour consulter en clinique privée. Appelez-nous
                directement pour planifier une évaluation.
              </p>
            </div>
          </div>
          <div data-reveal className="mt-10">
            <PrimaryButton />
          </div>
        </div>
      </section>

      <div className="pt-20 md:pt-28">
        <CtaBand />
      </div>
      <ScrollReveal />
    </>
  );
}
