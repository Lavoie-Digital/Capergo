"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { List, X, Phone, CalendarCheck } from "@phosphor-icons/react";
import { Logo } from "./Logo";
import { nav, site, CTA_LABEL } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // IntersectionObserver plutôt qu'un écouteur de scroll
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Ferme le menu mobile au changement de page (ajustement d'état pendant le rendu)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const overHero = isHome && !scrolled && !open;

  return (
    <>
      <div ref={sentinel} aria-hidden className="pointer-events-none absolute left-0 top-0 h-16 w-px" />
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-500 ${
          overHero
            ? "bg-transparent text-white"
            : "bg-paper/90 text-ink shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
          <Link href="/" className="shrink-0 rounded-lg" aria-label="Capergo, retour à l'accueil">
            <Logo variant={overHero ? "white" : "color"} />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.slice(1).map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                        overHero ? "hover:bg-white/10" : "hover:bg-brand-50 hover:text-brand-800"
                      } ${active ? (overHero ? "bg-white/10" : "text-brand-800") : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={site.phoneHref}
              className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-[15px] font-medium transition-colors ${
                overHero ? "hover:bg-white/10" : "hover:text-brand-800"
              }`}
            >
              <Phone size={18} weight="duotone" aria-hidden />
              {site.phone}
            </a>
            <Link
              href="/contact#rendez-vous"
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_-10px_rgba(71,95,27,0.7)] transition-all hover:bg-brand-800 active:scale-[0.98]"
            >
              <CalendarCheck size={18} weight="bold" aria-hidden />
              {CTA_LABEL}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className={`inline-flex size-11 items-center justify-center rounded-full lg:hidden ${
              overHero ? "bg-white/15 text-white" : "bg-brand-50 text-brand-800"
            }`}
          >
            {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-50 overflow-y-auto bg-paper px-5 pb-10 pt-6 lg:hidden"
          >
            <nav aria-label="Navigation mobile">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="block border-b border-line py-4 font-display text-3xl font-semibold text-ink-strong aria-[current=page]:text-brand-700"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-8 grid gap-3">
              <Link
                href="/contact#rendez-vous"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 px-6 py-4 text-lg font-semibold text-white"
              >
                <CalendarCheck size={20} weight="bold" aria-hidden />
                {CTA_LABEL}
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-4 text-lg font-semibold text-ink-strong"
              >
                <Phone size={20} weight="duotone" aria-hidden />
                {site.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
