import { site } from "@/lib/site";

/** Données structurées Schema.org pour le référencement local (Google, moteurs IA). */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "LocalBusiness"],
    "@id": `${site.url}/#clinique`,
    name: "Capergo Ergothérapie",
    alternateName: "Capergo",
    slogan: site.slogan,
    description:
      "Clinique d'ergothérapie à Chicoutimi offrant évaluation et intervention pour enfants, adultes et aînés.",
    url: site.url,
    logo: `${site.url}/images/logo-icon.png`,
    image: `${site.url}/opengraph-image`,
    telephone: "+1-581-560-2273",
    email: site.email,
    medicalSpecialty: "OccupationalTherapy",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: ["Chicoutimi", "Jonquière", "La Baie", "Saguenay", "Saguenay–Lac-Saint-Jean"].map(
      (name) => ({ "@type": "City", name }),
    ),
    sameAs: [site.facebook, site.instagram],
    availableLanguage: ["fr", "en"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
