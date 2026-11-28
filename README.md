# Capergo · Site Web (démo)

Site vitrine de Capergo, clinique d'ergothérapie à Chicoutimi.
Next.js 16 (App Router, Cache Components) · Tailwind CSS 4 · GSAP · Framer Motion · Phosphor Icons.

```bash
npm install
cp .env.example .env.local   # puis remplir les valeurs
npm run dev                  # http://localhost:3000
```

## Pages

| Route | Contenu |
|---|---|
| `/` | Hero vidéo + logo, ergothérapie, services (bento), processus (GSAP), propriétaire, FAQ, CTA |
| `/services` | Détail des 5 services, assurances / CNESST / SAAQ |
| `/a-propos` | Propriétaire, valeurs, clinique |
| `/faq` | Questions fréquentes (données structurées FAQPage) |
| `/contact` | Formulaire de rendez-vous (SendGrid), coordonnées, heures |
| `/politique-de-confidentialite` | Politique conforme à la Loi 25 |

Les textes et coordonnées sont centralisés dans `lib/site.ts` et `lib/content.ts`.

## SendGrid (automatisation courriel)

Le formulaire envoie un `POST /api/contact` (`app/api/contact/route.ts`) qui :
1. valide les champs et le consentement, filtre les robots (pot de miel) et limite le débit;
2. envoie la demande à `CONTACT_TO_EMAIL` (avec *reply-to* = client);
3. envoie un accusé de réception au client (texte intégré ou Dynamic Template).

Sans `SENDGRID_API_KEY`, l'envoi est **simulé** (mode démo, rien n'est transmis).

Mise en production :
1. Créer un compte SendGrid, authentifier le domaine `capergo.ca` (SPF/DKIM).
2. Créer une clé API avec la seule permission **Mail Send**.
3. Remplir `.env.local` (ou les variables de l'hébergeur).
4. (Optionnel) Créer un Dynamic Template pour l'accusé de réception (variables `firstName`, `service`) et indiquer son ID dans `SENDGRID_TEMPLATE_CONFIRMATION`.
5. Pour des séquences automatisées (rappels, infolettre), utiliser SendGrid Marketing Campaigns **avec un consentement distinct** (LCAP). Le formulaire actuel ne vaut pas consentement à recevoir des messages promotionnels.

Le suivi des ouvertures et des clics est désactivé dans les envois (minimisation des données).

## Loi 25 : à confirmer avant la mise en ligne

- Nom de la personne responsable de la protection des renseignements personnels (`/politique-de-confidentialite`, section 1).
- Hébergeur retenu et localisation des serveurs (section 6).
- Réaliser et conserver l'évaluation des facteurs relatifs à la vie privée (EFVP) pour SendGrid (É.-U.) et l'hébergeur.
- Aucun témoin ni traceur n'est utilisé. Si Google Analytics, Meta Pixel, etc. sont ajoutés, il faut un bandeau de consentement (refus par défaut).

## Contenu à valider avec la cliente

- Nom et parcours de la propriétaire (`lib/site.ts` → `owner`, texte de `/a-propos`).
- Heures d'ouverture (`lib/site.ts` → `hours`).
- Services réellement offerts (`lib/content.ts`), clientèles, services à domicile ou en télépratique.
- Reçus d'assurance, dossiers CNESST / SAAQ / IVAC acceptés, tarifs.

## Crédits photos et vidéo (Pexels, licence gratuite usage commercial)

| Fichier | Photographe | Source |
|---|---|---|
| enfant-motricite.jpg | Ron Lach | pexels.com/photo/9196725 |
| enfant-tri-bois.jpg | Karolina Grabowska | pexels.com/photo/7296764 |
| ergo-enfant-blocs.jpg | Ksenia Chernaya | pexels.com/photo/7301359 |
| enfant-ciseaux.jpg | Ksenia Chernaya | pexels.com/photo/8535164 |
| main-reeducation.jpg | Cansu Hangül | pexels.com/photo/30483047 |
| bras-reeducation.jpg | Yan Krukov | pexels.com/photo/5793700 |
| evaluation-posture.jpg | Yan Krukov | pexels.com/photo/5793651 |
| aine-domicile.jpg | Kampus Production | pexels.com/photo/7551654 |
| ergonomie-debout.jpg | Standsome Worklifestyle | pexels.com/photo/5301775 |
| salle-therapie.jpg | Polina Zimmerman | pexels.com/photo/3958468 |
| marche-nature.jpg | introspectivedsgn | pexels.com/photo/13850027 |
| videos/hero.mp4 | Özgür Sürmeli | pexels.com/video/11265968 |
