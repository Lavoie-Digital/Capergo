import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment Capergo recueille, utilise, protège et conserve vos renseignements personnels, conformément à la Loi 25 du Québec.",
  alternates: { canonical: "/politique-de-confidentialite" },
};

// À METTRE À JOUR à chaque modification
const UPDATED = "28 novembre 2026";

const sections = [
  { id: "responsable", title: "Responsable de la protection des renseignements personnels" },
  { id: "renseignements", title: "Renseignements recueillis" },
  { id: "fins", title: "Fins de la collecte" },
  { id: "consentement", title: "Consentement" },
  { id: "temoins", title: "Témoins (cookies) et technologies de suivi" },
  { id: "communication", title: "Communication à des tiers et hors Québec" },
  { id: "conservation", title: "Conservation et destruction" },
  { id: "securite", title: "Mesures de sécurité" },
  { id: "droits", title: "Vos droits" },
  { id: "incident", title: "Incidents de confidentialité" },
  { id: "plainte", title: "Plaintes" },
  { id: "modifications", title: "Modifications" },
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-14 scroll-mt-28 font-display text-2xl font-bold md:text-3xl">
      {children}
    </h2>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-mist pt-[72px]">
        <div className="mx-auto max-w-4xl px-5 py-16 md:py-20">
          <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl">Politique de confidentialité</h1>
          <p className="mt-4 text-lg">Dernière mise à jour : {UPDATED}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:py-20 lg:grid-cols-[260px_1fr]">
        <nav aria-label="Sommaire" className="hidden lg:block">
          <ul className="sticky top-28 grid gap-2 border-l border-line pl-5 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-brand-700">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="max-w-[72ch] text-[17px] leading-relaxed [&_li]:mt-2 [&_p]:mt-4 [&_strong]:text-ink-strong [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
          <p className="!mt-0">
            Capergo (« nous ») accorde une grande importance à la protection de vos renseignements
            personnels. La présente politique explique comment nous les recueillons, les utilisons,
            les communiquons, les conservons et les protégeons lorsque vous utilisez le site{" "}
            <strong>capergo.ca</strong>, conformément à la <em>Loi sur la protection des
            renseignements personnels dans le secteur privé</em> (RLRQ, c. P-39.1), modifiée par la Loi
            25.
          </p>
          <p>
            Les renseignements de santé que vous nous confiez dans le cadre de vos soins sont aussi
            protégés par le secret professionnel et consignés dans un dossier tenu selon les règles de
            l&apos;Ordre des ergothérapeutes du Québec. Cette politique porte principalement sur les
            renseignements recueillis par le site Web.
          </p>

          <H2 id="responsable">1. Responsable de la protection des renseignements personnels</H2>
          <p>
            La personne responsable de la protection des renseignements personnels chez Capergo est
            la propriétaire de la clinique. Pour toute question, demande d&apos;accès ou plainte :
          </p>
          <ul>
            {/* À COMPLÉTER : nom de la responsable (la propriétaire par défaut) */}
            <li>
              <strong>Titre :</strong> Responsable de la protection des renseignements personnels
            </li>
            <li>
              <strong>Courriel :</strong> <a className="text-brand-700 underline" href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <strong>Téléphone :</strong> {site.phone}
            </li>
            <li>
              <strong>Adresse :</strong> {site.address.street}, {site.address.city} (Québec){" "}
              {site.address.postalCode}
            </li>
          </ul>

          <H2 id="renseignements">2. Renseignements recueillis</H2>
          <p>Nous recueillons uniquement les renseignements nécessaires aux fins indiquées.</p>
          <p>
            <strong>Formulaire de demande de rendez-vous :</strong> nom, adresse courriel, numéro de
            téléphone (facultatif), personne visée par la consultation (facultatif), service
            d&apos;intérêt (facultatif), contenu de votre message ainsi que la date et l&apos;heure de
            votre consentement. Nous vous demandons de ne pas inscrire de renseignements médicaux
            détaillés dans le formulaire.
          </p>
          <p>
            <strong>Données techniques :</strong> lorsque vous visitez le site, notre hébergeur
            enregistre automatiquement certaines données dans ses journaux (adresse IP, type de
            navigateur, pages consultées, date et heure) afin d&apos;assurer la sécurité et le bon
            fonctionnement du site. Ces données ne servent pas à vous identifier ni à établir un
            profil.
          </p>
          <p>
            <strong>Communications directes :</strong> si vous nous écrivez par courriel, par
            téléphone, sur Facebook ou sur Instagram, nous recevons les renseignements que vous choisissez de nous
            transmettre.
          </p>

          <H2 id="fins">3. Fins de la collecte</H2>
          <ul>
            <li>Répondre à vos questions et à vos demandes de rendez-vous;</li>
            <li>Vous envoyer un accusé de réception et communiquer avec vous au sujet de votre demande;</li>
            <li>Assurer la sécurité du site et prévenir les envois abusifs;</li>
            <li>Respecter nos obligations légales et professionnelles.</li>
          </ul>
          <p>
            Nous n&apos;utilisons pas vos renseignements à des fins de prospection commerciale, nous
            ne les vendons pas et nous ne les louons pas. Aucune décision n&apos;est prise à votre
            sujet de façon entièrement automatisée.
          </p>

          <H2 id="consentement">4. Consentement</H2>
          <p>
            En cochant la case de consentement du formulaire, vous acceptez que vos renseignements
            soient utilisés aux fins décrites ci-dessus. Vous pouvez retirer votre consentement en
            tout temps en écrivant à {site.email}; nous cesserons alors d&apos;utiliser vos
            renseignements, sous réserve de nos obligations légales.
          </p>
          <p>
            Pour une personne de moins de 14 ans, le consentement doit être donné par le titulaire de
            l&apos;autorité parentale ou le tuteur.
          </p>

          <H2 id="temoins">5. Témoins (cookies) et technologies de suivi</H2>
          <p>
            Le site <strong>n&apos;utilise aucun témoin publicitaire ou analytique</strong>, aucun
            pixel de suivi (Facebook, Google ou autre) et aucun outil de profilage. Les polices de
            caractères et la vidéo sont hébergées sur nos propres serveurs : aucune donnée
            n&apos;est transmise à Google ou à une autre plateforme lors de votre visite.
          </p>
          <p>
            Les liens vers Facebook, Instagram et Google Maps ouvrent ces services dans un nouvel onglet; leurs
            propres politiques de confidentialité s&apos;appliquent alors. Si nous ajoutons un jour
            un outil de mesure d&apos;audience, il sera désactivé par défaut et ne sera activé
            qu&apos;avec votre consentement explicite.
          </p>

          <H2 id="communication">6. Communication à des tiers et hors Québec</H2>
          <p>
            Vos renseignements ne sont accessibles qu&apos;aux personnes de Capergo qui en ont besoin
            dans l&apos;exercice de leurs fonctions. Nous faisons appel aux fournisseurs suivants, liés
            par contrat à des obligations de confidentialité et de sécurité :
          </p>
          <ul>
            <li>
              <strong>Twilio SendGrid</strong> (États-Unis) : acheminement des courriels générés par le
              formulaire. Le suivi des ouvertures et des clics est désactivé.
            </li>
            <li>
              {/* À CONFIRMER selon l'hébergeur retenu */}
              <strong>Hébergeur du site</strong> : hébergement et journaux techniques. Les serveurs
              peuvent être situés à l&apos;extérieur du Québec.
            </li>
          </ul>
          <p>
            Avant de communiquer des renseignements à l&apos;extérieur du Québec, nous avons évalué
            les facteurs relatifs à la vie privée, notamment la sensibilité des renseignements, les
            fins de leur utilisation et les mesures de protection offertes, afin de nous assurer
            qu&apos;ils bénéficient d&apos;une protection adéquate. Nous ne communiquons aucun
            renseignement à d&apos;autres tiers sans votre consentement, sauf lorsque la loi
            l&apos;exige ou le permet.
          </p>

          <H2 id="conservation">7. Conservation et destruction</H2>
          <ul>
            <li>
              Demandes reçues par le formulaire qui ne mènent pas à une consultation : conservées
              au plus 12 mois, puis détruites de façon sécuritaire.
            </li>
            <li>
              Si vous devenez client, vos renseignements sont versés à votre dossier et conservés
              pendant la durée prévue par la réglementation de l&apos;Ordre des ergothérapeutes du
              Québec.
            </li>
            <li>Journaux techniques de l&apos;hébergeur : selon sa durée de rétention standard, généralement courte.</li>
          </ul>

          <H2 id="securite">8. Mesures de sécurité</H2>
          <p>
            Nous appliquons des mesures raisonnables pour protéger vos renseignements : connexion
            chiffrée (HTTPS), accès restreint aux seules personnes autorisées, comptes protégés par
            des mots de passe robustes et l&apos;authentification à deux facteurs lorsque possible,
            fournisseurs reconnus et destruction sécuritaire des renseignements qui ne sont plus
            nécessaires.
          </p>

          <H2 id="droits">9. Vos droits</H2>
          <p>Vous pouvez en tout temps, sous réserve des exceptions prévues par la loi :</p>
          <ul>
            <li>Savoir si nous détenons des renseignements à votre sujet et y accéder;</li>
            <li>Faire rectifier un renseignement inexact, incomplet ou équivoque;</li>
            <li>Retirer votre consentement;</li>
            <li>Demander la cessation de la diffusion ou la désindexation d&apos;un renseignement;</li>
            <li>
              Recevoir les renseignements informatisés que vous nous avez fournis dans un format
              technologique structuré et couramment utilisé (portabilité);
            </li>
            <li>Être informé des renseignements utilisés et de leur provenance.</li>
          </ul>
          <p>
            Pour exercer ces droits, écrivez à la personne responsable (section 1). Nous répondrons
            par écrit dans un délai de 30 jours suivant la réception de votre demande. Une preuve
            d&apos;identité pourrait vous être demandée.
          </p>

          <H2 id="incident">10. Incidents de confidentialité</H2>
          <p>
            En cas d&apos;incident de confidentialité, nous prendrons rapidement les mesures pour
            réduire les risques de préjudice. Si l&apos;incident présente un risque de préjudice
            sérieux, nous aviserons la Commission d&apos;accès à l&apos;information et les personnes
            concernées. Nous tenons un registre de ces incidents.
          </p>

          <H2 id="plainte">11. Plaintes</H2>
          <p>
            Pour toute plainte concernant le traitement de vos renseignements, communiquez
            d&apos;abord avec la personne responsable (section 1). Si vous n&apos;êtes pas satisfait de
            notre réponse, vous pouvez vous adresser à la{" "}
            <a href="https://www.cai.gouv.qc.ca" target="_blank" rel="noopener noreferrer" className="text-brand-700 underline">
              Commission d&apos;accès à l&apos;information du Québec
            </a>
            .
          </p>

          <H2 id="modifications">12. Modifications</H2>
          <p>
            Nous pouvons modifier cette politique pour refléter l&apos;évolution de nos pratiques ou
            de la loi. La date de la dernière mise à jour figure en haut de la page. En cas de
            changement important, un avis sera publié sur le site.
          </p>

          <p className="!mt-14 rounded-2xl bg-mist p-6">
            Des questions? <Link href="/contact" className="font-semibold text-brand-700 underline">Contactez-nous</Link>{" "}
            ou écrivez à {site.email}.
          </p>
        </article>
      </div>
    </>
  );
}
