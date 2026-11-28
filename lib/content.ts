export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  image: string;
  imageAlt: string;
  icon: "child" | "brain" | "briefcase" | "house" | "hand";
};

export const services: Service[] = [
  {
    slug: "pediatrie",
    title: "Enfants et adolescents",
    short: "Motricité fine, écriture, autonomie et régulation sensorielle.",
    description:
      "Nous aidons votre enfant à développer les habiletés dont il a besoin pour jouer, apprendre et gagner en autonomie, à la maison comme à l'école.",
    points: [
      "Motricité fine et graphomotricité (tenue du crayon, écriture)",
      "Autonomie : habillage, repas, routines",
      "Régulation sensorielle et attention",
      "TDAH, TSA, trouble développemental de la coordination",
      "Recommandations pour l'école et la garderie",
    ],
    image: "/images/enfant-motricite.jpg",
    imageAlt: "Enfant qui manipule des blocs de couleur lors d'une séance d'ergothérapie",
    icon: "child",
  },
  {
    slug: "sante-mentale",
    title: "Santé mentale",
    short: "Retrouver un équilibre et des routines qui vous ressemblent.",
    description:
      "Anxiété, épuisement ou période de transition : l'ergothérapie vous aide à rebâtir des routines réalistes et à reprendre les activités qui vous font du bien.",
    points: [
      "Gestion de l'énergie et du stress",
      "Structuration de la routine et du sommeil",
      "Reprise graduelle des activités significatives",
      "Accompagnement lors d'un arrêt de travail",
    ],
    image: "/images/marche-nature.jpg",
    imageAlt: "Femme qui marche sur un sentier forestier en automne",
    icon: "brain",
  },
  {
    slug: "retour-au-travail",
    title: "Travail et retour au travail",
    short: "Ergonomie, retour progressif, dossiers CNESST et SAAQ.",
    description:
      "Après une blessure, un accident ou un arrêt, nous planifions avec vous un retour au travail sécuritaire et durable, en lien avec votre employeur et les assureurs.",
    points: [
      "Évaluation des capacités fonctionnelles",
      "Plan de retour progressif au travail",
      "Évaluation ergonomique du poste de travail",
      "Dossiers CNESST, SAAQ, IVAC et assureurs privés",
    ],
    image: "/images/ergonomie-debout.jpg",
    imageAlt: "Travailleuse à un poste de travail assis-debout",
    icon: "briefcase",
  },
  {
    slug: "aines-domicile",
    title: "Aînés et maintien à domicile",
    short: "Sécurité, prévention des chutes et adaptation du domicile.",
    description:
      "Rester chez soi plus longtemps, en sécurité. Nous évaluons votre domicile et vos habitudes pour proposer des solutions simples et efficaces.",
    points: [
      "Prévention des chutes",
      "Recommandation d'aides techniques (bain, toilette, marche)",
      "Adaptation du domicile",
      "Soutien aux proches aidants",
    ],
    image: "/images/aine-domicile.jpg",
    imageAlt: "Aîné accompagné pour ses soins personnels à la maison",
    icon: "house",
  },
  {
    slug: "readaptation-physique",
    title: "Réadaptation physique",
    short: "Main, poignet, épaule : retrouver vos gestes du quotidien.",
    description:
      "À la suite d'une blessure, d'une chirurgie ou d'une condition chronique, nous travaillons la fonction de vos membres supérieurs pour que vous repreniez vos activités.",
    points: [
      "Réadaptation de la main et du membre supérieur",
      "Exercices de dextérité, de force et d'amplitude",
      "Gestion de la douleur au quotidien",
      "Stratégies et outils pour simplifier les tâches",
    ],
    image: "/images/bras-reeducation.jpg",
    imageAlt: "Ergothérapeute qui travaille la mobilité du bras et de l'épaule d'une cliente",
    icon: "hand",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Qu'est-ce qu'un ergothérapeute fait, concrètement?",
    a: "L'ergothérapeute aide les personnes de tous âges à réaliser les activités importantes de leur vie (se laver, s'habiller, écrire, travailler, se divertir) malgré une difficulté physique, mentale ou développementale. Il évalue vos capacités et votre environnement, puis propose des exercices, des stratégies, des aides techniques ou des adaptations.",
  },
  {
    q: "Ai-je besoin d'une référence médicale pour consulter?",
    a: "Non. Vous pouvez consulter une ergothérapeute en clinique privée sans référence. Certains assureurs exigent toutefois une prescription médicale pour rembourser les soins : vérifiez votre contrat avant le premier rendez-vous.",
  },
  {
    q: "L'ergothérapie est-elle remboursée par les assurances?",
    a: "La plupart des assurances collectives couvrent l'ergothérapie, en tout ou en partie. Un reçu officiel vous est remis après chaque rencontre. Si votre situation relève de la CNESST, de la SAAQ ou de l'IVAC, les frais peuvent être assumés par l'organisme selon votre admissibilité.",
  },
  {
    q: "Comment se déroule la première rencontre?",
    a: "La première rencontre sert à l'évaluation. Nous discutons de vos besoins et de vos objectifs, puis nous observons vos capacités à l'aide d'outils adaptés. Vous repartez avec une compréhension claire de la situation et des prochaines étapes.",
  },
  {
    q: "Quelle est la différence entre ergothérapie et physiothérapie?",
    a: "La physiothérapie se concentre surtout sur le mouvement et la condition physique. L'ergothérapie part de vos activités : elle vise à ce que vous puissiez les accomplir de façon autonome et sécuritaire, en agissant sur la personne, la tâche ou l'environnement.",
  },
  {
    q: "Offrez-vous des services à domicile, à l'école ou au travail?",
    a: "Selon votre besoin, certaines évaluations et interventions peuvent se faire directement dans votre milieu de vie. Contactez-nous pour en discuter.",
  },
];
