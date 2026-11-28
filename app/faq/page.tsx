import type { Metadata } from "next";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CtaBand, FaqList, PageHero } from "@/components/ui";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Questions fréquentes sur l'ergothérapie",
  description:
    "Référence médicale, assurances, CNESST, SAAQ, déroulement de l'évaluation : les réponses à vos questions sur l'ergothérapie à Chicoutimi.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero
        title="Questions fréquentes"
        intro="Tout ce qu'il faut savoir avant votre première consultation en ergothérapie. Vous ne trouvez pas votre réponse? Écrivez-nous."
      />
      <section className="mx-auto max-w-4xl px-5 py-20 md:py-28">
        <div data-reveal>
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBand />
      <ScrollReveal />
    </>
  );
}
