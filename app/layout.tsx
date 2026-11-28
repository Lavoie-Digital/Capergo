import type { Metadata, Viewport } from "next";
import { Urbanist, Livvic } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

// next/font auto-héberge les polices : aucune requête vers Google côté visiteur (Loi 25).
const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const livvic = Livvic({
  variable: "--font-livvic",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Capergo | Ergothérapie à Chicoutimi (Saguenay)",
    template: "%s | Capergo Ergothérapie Chicoutimi",
  },
  description:
    "Clinique d'ergothérapie à Chicoutimi. Évaluation et suivi pour enfants, adultes et aînés : autonomie, retour au travail, adaptation du domicile. Prenez rendez-vous.",
  keywords: [
    "ergothérapie Chicoutimi",
    "ergothérapeute Saguenay",
    "ergothérapie enfant Chicoutimi",
    "ergothérapeute privé Saguenay",
    "retour au travail ergothérapie",
    "adaptation domicile Saguenay",
    "Capergo",
  ],
  applicationName: "Capergo",
  authors: [{ name: "Capergo" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_CA",
    url: site.url,
    siteName: "Capergo",
    title: "Capergo | Ergothérapie à Chicoutimi",
    description:
      "Cap vers vos occupations. Ergothérapie pour enfants, adultes et aînés au Saguenay.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  themeColor: "#5b7c1e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr-CA"
      className={`${urbanist.variable} ${livvic.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Ajoute la classe .js avant le rendu pour éviter le flash des éléments animés */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-700 focus:px-5 focus:py-3 focus:text-white"
        >
          Aller au contenu
        </a>
        <JsonLd />
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
