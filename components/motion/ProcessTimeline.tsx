"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PhoneCall, ClipboardText, Target, Plant } from "@phosphor-icons/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  {
    icon: PhoneCall,
    title: "Premier contact",
    body: "Un appel ou un message pour comprendre votre besoin et vérifier que nos services vous conviennent.",
  },
  {
    icon: ClipboardText,
    title: "Évaluation",
    body: "Entrevue, observation et tests standardisés pour dresser un portrait clair de vos capacités et de votre environnement.",
  },
  {
    icon: Target,
    title: "Plan d'intervention",
    body: "Des objectifs fixés avec vous, concrets et mesurables, qui ciblent les activités qui comptent dans votre vie.",
  },
  {
    icon: Plant,
    title: "Suivi et autonomie",
    body: "Exercices, stratégies, aides techniques ou adaptations. On ajuste en continu jusqu'à l'atteinte de vos objectifs.",
  },
];

/**
 * Parcours en 4 étapes. La ligne verte se remplit au défilement (raconte la progression du client)
 * et chaque étape s'allume quand la ligne l'atteint.
 */
export function ProcessTimeline() {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".tl-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 65%", end: "bottom 65%", scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>(".tl-step").forEach((step) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: step, start: "top 65%", toggleActions: "play none none reverse" },
          });
          tl.to(step.querySelector(".tl-dot"), {
            backgroundColor: "var(--color-brand-700)",
            color: "#ffffff",
            borderColor: "var(--color-brand-700)",
            scale: 1.08,
            duration: 0.4,
            ease: "back.out(2)",
          }).from(step.querySelector(".tl-body"), { opacity: 0.25, x: 18, duration: 0.6, ease: "expo.out" }, 0);
        });
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="relative mx-auto max-w-3xl">
      <span aria-hidden className="absolute bottom-8 left-7 top-8 w-px bg-line md:left-8" />
      <span
        aria-hidden
        className="tl-fill absolute bottom-8 left-7 top-8 w-[3px] -translate-x-px origin-top rounded-full bg-brand-500 md:left-8"
      />
      {steps.map(({ icon: Icon, title, body }, i) => (
        <li key={title} className="tl-step relative grid grid-cols-[56px_1fr] gap-6 pb-14 last:pb-0 md:grid-cols-[64px_1fr] md:gap-8">
          <span className="tl-dot relative z-10 grid size-14 place-items-center rounded-full border-2 border-brand-200 bg-paper text-brand-700 md:size-16">
            <Icon size={26} weight="duotone" aria-hidden />
          </span>
          <div className="tl-body pt-2">
            <p className="text-sm font-semibold text-brand-700">Étape {i + 1}</p>
            <h3 className="mt-1 font-display text-2xl font-bold md:text-[1.7rem]">{title}</h3>
            <p className="mt-2 max-w-[52ch] leading-relaxed text-ink">{body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
