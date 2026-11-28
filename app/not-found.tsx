import Link from "next/link";
import { PrimaryButton } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80dvh] max-w-2xl flex-col items-center justify-center px-5 pt-[72px] text-center">
      <p className="font-display text-7xl font-bold text-brand-500">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold md:text-4xl">Cette page a perdu le cap</h1>
      <p className="mt-4 text-lg">La page que vous cherchez n&apos;existe pas ou a été déplacée.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
        <PrimaryButton />
        <Link href="/" className="font-semibold text-brand-700 hover:text-brand-900">
          Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  );
}
