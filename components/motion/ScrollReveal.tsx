"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Révèle en douceur tous les éléments [data-reveal] quand ils entrent à l'écran.
 * Motivation : guider la lecture section par section. Désactivé si mouvement réduit.
 * Option : data-reveal="stagger" sur un parent anime ses enfants directs en cascade.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const singles = gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .filter((el) => el.dataset.reveal !== "stagger");
      ScrollTrigger.batch(singles, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.08,
            overwrite: true,
          }),
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((group) => {
        gsap.set(group, { opacity: 1, y: 0 });
        gsap.from(group.children, {
          opacity: 0,
          y: 32,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      // Parallaxe légère sur les images marquées data-parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax || 8);
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => mm.revert();
  }, [pathname]);

  return null;
}
