export const site = {
  name: "Capergo",
  slogan: "Cap vers vos occupations",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://capergo.ca",
  phone: "(581) 560-2273",
  phoneHref: "tel:+15815602273",
  email: "contact@capergo.ca",
  address: {
    street: "110, rue Racine Est, bureau 271",
    city: "Chicoutimi",
    region: "QC",
    postalCode: "G7H 1R2",
    country: "CA",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=110+Rue+Racine+E+suite+271+Chicoutimi+QC+G7H+1R2",
  facebook: "https://www.facebook.com/profile.php?id=61595626928309",
  instagram: "https://www.instagram.com/capergo.ca/",
  geo: { lat: 48.4277, lng: -71.0636 },
  // À CONFIRMER avec la cliente
  hours: [
    { days: "Lundi au jeudi", time: "8 h à 17 h" },
    { days: "Vendredi", time: "8 h à 12 h" },
    { days: "Samedi et dimanche", time: "Fermé" },
  ],
  owner: {
    // À CONFIRMER : nom de la propriétaire (laisser vide = textes génériques)
    name: "" as string,
    title: "Ergothérapeute, fondatrice de Capergo",
  },
} as const;

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

/** Libellé unique pour l'intention « réserver » sur tout le site. */
export const CTA_LABEL = "Prendre rendez-vous";
