"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CalendarCheck, ArrowRight } from "@phosphor-icons/react";
import { CTA_LABEL } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const headline = ["Reprenez", "le", "cap", "vers", "vos", "occupations"];

/**
 * Hero plein écran : vidéo en boucle, logo au centre, titre et CTA.
 * Animation d'entrée : le logo apparaît dans un anneau qui se dessine (rappel du cercle de la charte),
 * puis le titre monte mot par mot. Au défilement, le contenu s'estompe pour passer à la suite.
 */
export function HeroVideo() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(".hero-media", { scale: 1.12, duration: 2.4, ease: "power2.out" }, 0)
          .fromTo(".hero-ring", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power3.inOut" }, 0.15)
          .from(".hero-logo", { scale: 0.6, opacity: 0, rotate: -25, duration: 1.3 }, 0.45)
          .from(".hero-eyebrow", { y: 16, opacity: 0, duration: 0.8 }, 0.9)
          .from(".hero-word", { yPercent: 110, duration: 1, stagger: 0.07 }, 0.95)
          .from(".hero-sub", { y: 20, opacity: 0, duration: 0.9 }, 1.35)
          .from(".hero-cta > *", { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 }, 1.5);

        gsap.to(".hero-content", {
          yPercent: -18,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 30%", scrub: true },
        });
        gsap.to(".hero-media", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-titre"
      className="relative isolate flex min-h-[100dvh] items-center justify-center overflow-hidden bg-brand-950 text-white"
    >
      <div className="hero-media absolute inset-0 -z-20">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          aria-hidden
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </div>
      {/* Voile vert foncé pour garantir la lisibilité du texte sur la vidéo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(27,37,10,0.55)_0%,rgba(27,37,10,0.82)_70%)]"
      />

      <div className="hero-content mx-auto flex max-w-4xl flex-col items-center px-5 pb-16 pt-28 text-center md:pt-24">
        <div className="relative mb-8 grid size-36 place-items-center md:size-44">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden>
            <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            <circle
              className="hero-ring"
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="var(--color-brand-400)"
              strokeWidth="1.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="0"
            />
          </svg>
          <div className="hero-logo grid size-[72%] place-items-center rounded-full bg-white/95 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
            <Image
              src="/images/logo-icon.png"
              alt="Logo Capergo"
              width={120}
              height={136}
              priority
              className="h-[62%] w-auto"
            />
          </div>
        </div>

        <p className="hero-eyebrow mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-brand-200">
          Ergothérapie à Chicoutimi
        </p>
        <h1
          id="hero-titre"
          className="text-balance font-display text-[2.6rem] font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
        >
          {headline.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
              <span className={`hero-word inline-block ${w === "occupations" ? "text-brand-300" : ""}`}>
                {w}
              </span>
              {i < headline.length - 1 && " "}
            </span>
          ))}
        </h1>
        <p className="hero-sub mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/85 md:text-xl">
          Évaluation et accompagnement en ergothérapie pour enfants, adultes et aînés. Plus
          d&apos;autonomie, au quotidien.
        </p>
        <div className="hero-cta mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/contact#rendez-vous"
            className="group inline-flex items-center gap-2.5 rounded-full bg-brand-500 px-7 py-4 text-base font-semibold text-brand-950 shadow-[0_12px_40px_-12px_rgba(127,168,54,0.9)] transition-colors hover:bg-brand-400"
          >
            <CalendarCheck size={20} weight="bold" aria-hidden />
            {CTA_LABEL}
          </Link>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
          >
            Découvrir nos services
            <ArrowRight size={18} weight="bold" className="transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
