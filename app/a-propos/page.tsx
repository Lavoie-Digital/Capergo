import type { Metadata } from "next";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import Image from "next/image";
import { Compass, Heart, Leaf, Handshake, GraduationCap, MapPin } from "@phosphor-icons/react/dist/ssr";
import { CtaBand, PrimaryButton } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Rencontrez la fondatrice de Capergo, ergothérapeute membre de l'OEQ à Chicoutimi. Une approche humaine, centrée sur vos occupations et vos objectifs.",
  alternates: { canonical: "/a-propos" },
};

const values = [
  {
    icon: Compass,
    title: "Vos objectifs d'abord",
    body: "Le plan d'intervention part de ce qui compte pour vous, pas d'un protocole standard.",
  },
  {
    icon: Heart,
    title: "Bienveillance",
    body: "Un espace où vous vous sentez écouté, sans jugement, à votre rythme.",
  },
  {
    icon: Leaf,
    title: "Autonomie durable",
    body: "Des stratégies que vous pouvez appliquer seul, longtemps après nos rencontres.",
  },
  {
    icon: Handshake,
    title: "Collaboration",
    body: "Nous travaillons avec vos proches, votre école, votre employeur et vos autres professionnels.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Présentation de la propriétaire */}
      <section className="relative overflow-hidden bg-mist pt-[72px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-56 top-10 size-[720px] rounded-full border-[90px] border-brand-100/80"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
          <div className="md:col-span-7">
            <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
              À propos
            </p>
            <h1 data-reveal className="text-balance font-display text-4xl font-bold leading-[1.08] md:text-6xl">
              Bonjour, je suis <span className="text-brand-700">{site.owner.name || "votre ergothérapeute"}</span>
            </h1>
            <p data-reveal className="mt-6 max-w-[58ch] text-lg leading-relaxed">
              Ergothérapeute et fondatrice de Capergo, j&apos;accompagne les gens du Saguenay pour
              qu&apos;ils retrouvent l&apos;autonomie et le plaisir dans leurs activités de tous les
              jours.
            </p>
            <div data-reveal className="mt-9">
              <PrimaryButton />
            </div>
          </div>
          <div data-reveal className="relative mx-auto w-full max-w-sm md:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_80px_-40px_rgba(47,63,18,0.45)]">
              <Image
                src="/proprio.jpg"
                alt={`${site.owner.name || "La fondatrice de Capergo"}, ergothérapeute`}
                fill
                priority
                sizes="(min-width: 768px) 30vw, 90vw"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_20px_40px_-20px_rgba(47,63,18,0.4)]">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <GraduationCap size={24} weight="duotone" aria-hidden />
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-display font-bold text-ink-strong">Membre de l&apos;OEQ</span>
                Ordre des ergothérapeutes du Québec
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Histoire */}
      <section className="mx-auto max-w-3xl px-5 py-24 md:py-32">
        <h2 data-reveal className="font-display text-3xl font-bold leading-tight md:text-4xl">
          Pourquoi Capergo?
        </h2>
        {/* À COMPLÉTER avec la cliente : parcours, formation, expérience, motivations */}
        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          <p data-reveal>
            Le nom dit tout : <strong className="text-ink-strong">cap</strong>, pour la direction que
            l&apos;on se donne ensemble, et <strong className="text-ink-strong">ergo</strong>, pour
            l&apos;ergothérapie. Notre mission est de vous aider à garder le cap vers vos occupations,
            ces activités qui donnent du sens à votre quotidien.
          </p>
          <p data-reveal>
            J&apos;ai voulu créer une clinique à échelle humaine,
            au cœur de Chicoutimi, où chaque personne est accueillie avec le temps et
            l&apos;attention qu&apos;elle mérite.
          </p>
          <p data-reveal>
            Enfant qui apprend à écrire, travailleur qui prépare son retour, aîné qui souhaite
            rester chez lui : chaque histoire est différente, et c&apos;est ce qui rend ce métier si
            riche.
          </p>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-brand-950 py-24 text-white md:py-32" aria-labelledby="valeurs-titre">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 id="valeurs-titre" data-reveal className="max-w-xl font-display text-4xl font-bold leading-[1.08] text-white md:text-5xl">
            Ce qui guide notre pratique
          </h2>
          <ul data-reveal="stagger" className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, body }) => (
              <li key={title} className="bg-brand-950 p-8 md:p-10">
                <Icon size={34} weight="duotone" className="text-brand-300" aria-hidden />
                <h3 className="mt-5 font-display text-2xl font-bold text-white">{title}</h3>
                <p className="mt-2 max-w-[42ch] leading-relaxed text-white/75">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* La clinique */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <div data-reveal className="relative aspect-[16/11] overflow-hidden rounded-3xl md:col-span-7">
          <Image
            src="/images/salle-therapie.jpg"
            alt="Rencontre d'ergothérapie dans un bureau lumineux"
            fill
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="md:col-span-5">
          <h2 data-reveal className="font-display text-3xl font-bold leading-tight md:text-4xl">
            Une clinique accessible au centre-ville
          </h2>
          <p data-reveal className="mt-5 text-lg leading-relaxed">
            Nos bureaux sont situés sur la rue Racine, au cœur de Chicoutimi, facilement accessibles
            pour les gens de Jonquière, La Baie et des environs.
          </p>
          <p data-reveal className="mt-6 flex gap-3 font-medium text-ink-strong">
            <MapPin size={24} weight="duotone" className="shrink-0 text-brand-700" aria-hidden />
            {site.address.street}, {site.address.city} (Québec) {site.address.postalCode}
          </p>
        </div>
      </section>

      <CtaBand />
      <ScrollReveal />
    </>
  );
}
