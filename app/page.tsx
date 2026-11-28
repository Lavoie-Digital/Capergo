import Image from "next/image";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  HandHeart,
  MapPin,
  Receipt,
  UsersThree,
  Certificate,
} from "@phosphor-icons/react/dist/ssr";
import { HeroVideo } from "@/components/motion/HeroVideo";
import { ProcessTimeline } from "@/components/motion/ProcessTimeline";
import { CtaBand, FaqList, PrimaryButton, ServiceIcon } from "@/components/ui";
import { faqs, services } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <HeroVideo />

      {/* L'ergothérapie, c'est quoi? */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <div className="relative md:col-span-6">
          <div data-reveal className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-3xl">
            <Image
              src="/images/main-reeducation.jpg"
              alt="Ergothérapeute qui mobilise la main et le poignet d’un client"
              fill
              sizes="(min-width: 768px) 40vw, 80vw"
              className="scale-110 object-cover"
              data-parallax="6"
            />
          </div>
          <div
            data-reveal
            className="absolute -bottom-10 right-0 aspect-square w-[46%] overflow-hidden rounded-3xl border-8 border-paper"
          >
            <Image
              src="/images/ergo-enfant-blocs.jpg"
              alt="Une adulte et un enfant qui manipulent des blocs de bois"
              fill
              sizes="(min-width: 768px) 22vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-6 md:pl-6">
          <h2 data-reveal className="text-balance font-display text-4xl font-bold leading-[1.08] md:text-5xl">
            L&apos;ergothérapie, pour <span className="text-brand-700">faire ce qui compte</span> pour vous
          </h2>
          <p data-reveal className="mt-6 max-w-[56ch] text-lg leading-relaxed">
            S&apos;habiller, écrire, cuisiner, travailler, jouer : ce sont vos occupations.
            Quand une blessure, une condition ou une étape de vie les rend difficiles,
            l&apos;ergothérapeute trouve avec vous des solutions concrètes.
          </p>
          <ul data-reveal="stagger" className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { icon: UsersThree, t: "Pour tous les âges", d: "De la petite enfance aux aînés." },
              { icon: HandHeart, t: "Approche humaine", d: "Vos objectifs guident l'intervention." },
              { icon: Receipt, t: "Reçus pour assurances", d: "Remis après chaque rencontre." },
              { icon: Certificate, t: "Professionnelle membre de l'OEQ", d: "Pratique encadrée par un ordre." },
            ].map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                  <Icon size={24} weight="duotone" aria-hidden />
                </span>
                <span>
                  <span className="block font-display font-semibold text-ink-strong">{t}</span>
                  <span className="text-[15px]">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services : grille bento */}
      <section className="bg-mist py-24 md:py-32" aria-labelledby="services-titre">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
              Nos services
            </p>
            <h2 id="services-titre" data-reveal className="text-balance font-display text-4xl font-bold leading-[1.08] md:text-5xl">
              Un accompagnement adapté à chaque étape de la vie
            </h2>
          </div>

          <div data-reveal="stagger" className="mt-14 grid auto-rows-[minmax(260px,auto)] gap-5 md:grid-cols-6">
            {services.map((s, i) => {
              // Rythme : 2 grandes tuiles avec photo, puis 3 tuiles compactes (dont une teintée)
              const big = i < 2;
              const tinted = i === 3;
              return (
                <Link
                  key={s.slug}
                  href={`/services#${s.slug}`}
                  className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl p-7 transition-shadow hover:shadow-[0_24px_60px_-28px_rgba(47,63,18,0.45)] ${
                    big ? "min-h-[380px] text-white md:col-span-3" : "md:col-span-2"
                  } ${!big && tinted ? "bg-brand-700 text-white" : ""} ${!big && !tinted ? "border border-line bg-white" : ""}`}
                >
                  {big && (
                    <>
                      <Image
                        src={s.image}
                        alt={s.imageAlt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/35 to-transparent" />
                    </>
                  )}
                  <span
                    className={`relative mb-auto grid size-12 place-items-center rounded-2xl ${
                      big ? "bg-white/15 text-white backdrop-blur" : tinted ? "bg-white/15 text-white" : "bg-brand-50 text-brand-700"
                    }`}
                  >
                    <ServiceIcon name={s.icon} />
                  </span>
                  <span className="relative mt-10 flex items-end justify-between gap-4">
                    <span>
                      <h3 className={`font-display text-2xl font-bold ${big || tinted ? "text-white" : ""}`}>{s.title}</h3>
                      <span className={`mt-2 block max-w-[38ch] text-[15px] leading-relaxed ${big || tinted ? "text-white/85" : ""}`}>
                        {s.short}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={26}
                      weight="bold"
                      aria-hidden
                      className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Processus */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32" aria-labelledby="processus-titre">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 id="processus-titre" data-reveal className="text-balance font-display text-4xl font-bold leading-[1.08] md:text-5xl">
            Comment ça se passe?
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-[52ch] text-lg leading-relaxed">
            Un parcours clair, du premier appel jusqu&apos;à l&apos;atteinte de vos objectifs.
          </p>
        </div>
        <ProcessTimeline />
      </section>

      {/* À propos : la propriétaire */}
      <section className="relative overflow-hidden bg-brand-50/60 py-24 md:py-32" aria-labelledby="apropos-titre">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-48 top-1/2 size-[620px] -translate-y-1/2 rounded-full border-[80px] border-brand-100"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-12 md:px-8">
          <div data-reveal className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-[2rem] bg-white md:col-span-5">
            <Image
              src="/proprio.jpg"
              alt={`${site.owner.name || "La fondatrice de Capergo"}, ergothérapeute`}
              fill
              sizes="(min-width: 768px) 36vw, 90vw"
              className="object-cover object-top"
            />
          </div>
          <div className="md:col-span-7 md:pl-8">
            <h2 id="apropos-titre" data-reveal className="text-balance font-display text-4xl font-bold leading-[1.08] md:text-5xl">
              Une ergothérapeute d&apos;ici, à votre écoute
            </h2>
            <p data-reveal className="mt-6 max-w-[56ch] text-lg leading-relaxed">
              J&apos;ai fondé Capergo avec une idée simple : offrir au Saguenay des soins
              d&apos;ergothérapie accessibles, humains et centrés sur ce qui compte vraiment pour
              chaque personne.
            </p>
            <blockquote data-reveal className="mt-8 border-l-4 border-brand-500 pl-6 font-display text-2xl font-semibold leading-snug text-ink-strong">
              « Mon rôle, c&apos;est de vous aider à reprendre le cap vers vos occupations. »
            </blockquote>
            <p data-reveal className="mt-3 pl-7 text-[15px]">
              {site.owner.name ? (
                <>
                  <span className="font-semibold text-ink-strong">{site.owner.name}</span>, {site.owner.title.toLowerCase()}
                </>
              ) : (
                <span className="font-semibold text-ink-strong">{site.owner.title}</span>
              )}
            </p>
            <div data-reveal className="mt-10">
              <Link
                href="/a-propos"
                className="group inline-flex items-center gap-2 rounded-full border border-brand-700 px-6 py-3.5 font-semibold text-brand-800 transition-colors hover:bg-brand-700 hover:text-white"
              >
                Faire connaissance
                <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + localisation */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32" aria-labelledby="faq-titre">
        <div className="md:col-span-4">
          <h2 id="faq-titre" data-reveal className="font-display text-4xl font-bold leading-[1.08] md:text-5xl">
            Vos questions
          </h2>
          <p data-reveal className="mt-5 leading-relaxed">
            Les réponses aux questions les plus fréquentes avant une première consultation.
          </p>
          <div data-reveal className="mt-8 rounded-3xl bg-mist p-6">
            <MapPin size={28} weight="duotone" className="text-brand-700" aria-hidden />
            <p className="mt-3 font-display text-lg font-semibold text-ink-strong">Au centre-ville de Chicoutimi</p>
            <p className="mt-1 text-[15px] leading-relaxed">
              {site.address.street}
              <br />
              {site.address.city} (Québec) {site.address.postalCode}
            </p>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-700 hover:text-brand-900"
            >
              Voir l&apos;itinéraire <ArrowUpRight size={16} weight="bold" aria-hidden />
            </a>
          </div>
        </div>
        <div data-reveal className="md:col-span-8">
          <FaqList items={faqs.slice(0, 4)} />
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PrimaryButton />
            <Link href="/faq" className="font-semibold text-brand-700 hover:text-brand-900">
              Toutes les questions
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
      <ScrollReveal />
    </>
  );
}
