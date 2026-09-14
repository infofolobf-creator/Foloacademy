/**
 * FOLO Academy - Catalogue Officiel des Formations
 * Pôle d'Excellence : Leadership, Management & Transformation Digitale
 */

import { createWhatsAppLink } from '../lib/whatsapp';

export type FormationFormat = 'presentiel' | 'distanciel' | 'hybride';

export interface FormationModuleItem {
  number: number;
  title: string;
  duration: string;
  topics: string[];
}

export interface Formation {
  id: string;
  slug: string;
  title: string;
  category: 'Leadership' | 'Management' | 'Digital & IA' | 'Soft Skills' | 'Finance & Vente';
  format: FormationFormat;
  duration: string;
  hours: number;
  price: number;
  priceFormatted: string;
  isPublished: boolean;
  featured: boolean;
  tagline: string;
  summary: string;
  problemSolved: string;
  targetAudience: string[];
  prerequisites: string[];
  outcomes: string[];
  program: FormationModuleItem[];
  location?: string;
  whatsappLink?: string;
}

export const FORMATIONS: Formation[] = [
  {
    id: 'folo-01',
    slug: 'leadership-strategique-haute-performance',
    title: 'Leadership Stratégique & Prise de Décision Haute Performance',
    category: 'Leadership',
    format: 'presentiel',
    duration: '3 Jours Intensifs',
    hours: 21,
    price: 150000,
    priceFormatted: '150 000 FCFA',
    isPublished: true,
    featured: true,
    tagline: 'Développez une vision managériale d’impact et pilotez les décisions critiques avec autorité.',
    summary:
      'Une immersion réservée aux directeurs et managers pour structurer leur posture de dirigeant, maîtriser l’arbitrage sous pression et aligner leurs équipes sur des objectifs stratégiques ambitieux.',
    problemSolved:
      'Comble le déficit d’alignement stratégique, l’hésitation décisionnelle en environnement volatile et le manque d’autorité naturelle dans la conduite des comités de direction.',
    targetAudience: [
      'Directeurs Généraux et Membres de CODIR',
      'Chefs de départements et Managers expérimentés',
      'Entrepreneurs et Dirigeants de PME en forte croissance',
      'Cadres supérieurs à fort potentiel d’évolution'
    ],
    prerequisites: [
      'Expérience avérée de management d’équipe (minimum 2 ans)',
      'Responsabilité opérationnelle ou stratégique en entreprise'
    ],
    outcomes: [
      'Définir et cascader une vision d’entreprise mobilisatrice',
      'Arbitrer sereinement les situations de crise et conflits d’intérêts',
      'Affirmer une posture de leader inspirant et respecté',
      'Piloter la gouvernance d’objectifs grâce aux frameworks OKR & KPI de direction'
    ],
    program: [
      {
        number: 1,
        title: 'Posture du Dirigeant & Cartographie Stratégique',
        duration: 'Jour 1 (7h)',
        topics: [
          'Diagnostic de son style de leadership personnel',
          'Méthodologie de cadrage stratégique en environnement incertain (VUCA)',
          'Communication descendante et ascendante avec le conseil d’administration'
        ]
      },
      {
        number: 2,
        title: 'Prise de Décision sous Pression & Gestion des Risques',
        duration: 'Jour 2 (7h)',
        topics: [
          'Modèles cognitifs et détection des biais de décision majeurs',
          'Matrices d’arbitrage pondérées et analyse de scénarios critiques',
          'Étude de cas réelle : Sauvetage opérationnel d’un projet en dérive'
        ]
      },
      {
        number: 3,
        title: 'Gouvernance, Mobilisation & Alignement des Équipes',
        duration: 'Jour 3 (7h)',
        topics: [
          'Engagement durable des collaborateurs clés et rétention des talents',
          'Définition des rituels managériaux de haute performance',
          'Élaboration de votre Plan d’Action Exécutif Personnel (PAEP)'
        ]
      }
    ],
    location: 'Ouagadougou, Burkina Faso - Espace Conférence FOLO Academy'
  },
  {
    id: 'folo-02',
    slug: 'management-equipe-intelligence-emotionnelle',
    title: 'Management d’Équipe & Intelligence Émotionnelle',
    category: 'Management',
    format: 'presentiel',
    duration: '2 Jours',
    hours: 14,
    price: 125000,
    priceFormatted: '125 000 FCFA',
    isPublished: true,
    featured: true,
    tagline: 'Transformez la dynamique humaine de vos collaborateurs en un moteur de productivité durable.',
    summary:
      'Maîtrisez les ressorts psychologiques de la motivation collective, développez votre quotient émotionnel et prévenez l’épuisement professionnel tout en maintenant l’exigence de résultats.',
    problemSolved:
      'Résout les conflits interpersonnels chroniques, la démobilisation post-crise et le désengagement silencieux des équipes dans les environnements de travail exigeants.',
    targetAudience: [
      'Managers de proximité et chefs de pôles opérationnels',
      'Responsables des Ressources Humaines & Talent Managers',
      'Chefs d’agences et superviseurs d’unités commerciales'
    ],
    prerequisites: ['Encadrer au moins un collaborateur ou projet transverse'],
    outcomes: [
      'Identifier ses déclencheurs émotionnels et développer son écoute active',
      'Conduire des entretiens de cadrage et de recadrage avec bienveillance et fermeté',
      'Instaurer une culture de feedback continu stimulant la performance collective',
      'Gérer et désamorcer les tensions interpersonnelles avant le conflit ouvert'
    ],
    program: [
      {
        number: 1,
        title: 'Les Fondements de l’Intelligence Émotionnelle en Milieu Professionnel',
        duration: 'Jour 1 (7h)',
        topics: [
          'Auto-évaluation du quotient émotionnel (QE) managérial',
          'Reconnaissance des dynamiques d’équipe et signaux faibles de stress',
          'La communication non-violente appliquée aux exigences de rentabilité'
        ]
      },
      {
        number: 2,
        title: 'Techniques Avancées de Conduite d’Hommes & Résolution de Crises',
        duration: 'Jour 2 (7h)',
        topics: [
          'Conduire un entretien difficile sans rupture relationnelle',
          'Atelier immersif : Mises en situation vidéo avec debriefing personnalisé',
          'Construction de la charte de coopération de votre département'
        ]
      }
    ],
    location: 'Ouagadougou, Burkina Faso - Campus FOLO Academy'
  },
  {
    id: 'folo-03',
    slug: 'transformation-digitale-intelligence-artificielle',
    title: 'Transformation Digitale & Intégration de l’Intelligence Artificielle',
    category: 'Digital & IA',
    format: 'presentiel',
    duration: '3 Jours Intensifs',
    hours: 21,
    price: 175000,
    priceFormatted: '175 000 FCFA',
    isPublished: true,
    featured: true,
    tagline: 'Modernisez vos processus d’affaires et exploitez les outils IA génératifs pour démultiplier vos résultats.',
    summary:
      'Une formation haut de gamme concrète pour intégrer l’intelligence artificielle dans les opérations quotidiennes de votre entreprise, automatiser les flux répétitifs et sécuriser la valeur immatérielle.',
    problemSolved:
      'Remédie au retard d’automatisation, à la dépendance aux tâches manuelles chronophages et à la peur d’obsolescence face à la montée en puissance de l’IA.',
    targetAudience: [
      'Dirigeants et Directeurs de la Transformation Digitale',
      'Directeurs des Systèmes d’Information et Responsables Opérations',
      'Consultants stratégiques et Chefs de projets modernisation'
    ],
    prerequisites: ['Aisance avec l’environnement informatique professionnel'],
    outcomes: [
      'Cartographier les processus automatisables au sein de votre organisation',
      'Maîtriser le prompt engineering avancé pour la rédaction, l’analyse et le reporting',
      'Mettre en place des agents et workflows automatisés sans compétences de code lourd',
      'Établir une charte éthique et sécuritaire des données d’entreprise'
    ],
    program: [
      {
        number: 1,
        title: 'Panorama de la Révolution IA & Enjeux d’Entreprise',
        duration: 'Jour 1 (7h)',
        topics: [
          'Démystification de l’IA générative et cas d’usages concrets en Afrique de l’Ouest',
          'Audit des gisements de productivité dans votre département',
          'Sécurité, confidentialité des données clients et conformité réglementaire'
        ]
      },
      {
        number: 2,
        title: 'Pratique Avancée : Prompting Stratégique & Copilotes Métiers',
        duration: 'Jour 2 (7h)',
        topics: [
          'Maîtrise des modèles de pointe pour la synthèse de rapports complexes',
          'Génération de tableaux de bord financiers et analyses de marché',
          'Atelier pratique : Création d’un assistant virtuel dédié aux procédures internes'
        ]
      },
      {
        number: 3,
        title: 'Automatisation des Workflows & Stratégie de Déploiement',
        duration: 'Jour 3 (7h)',
        topics: [
          'Connexion d’outils d’automatisation (no-code / API)',
          'Accompagnement du changement auprès des collaborateurs réticents',
          'Roadmap de digitalisation à 90 jours pour votre structure'
        ]
      }
    ],
    location: 'Ouagadougou, Burkina Faso - Lab Numérique FOLO Academy'
  },
  {
    id: 'folo-04',
    slug: 'eloquence-prise-de-parole-pitch',
    title: 'Prise de Parole en Public, Pitch & Éloquence Professionnelle',
    category: 'Soft Skills',
    format: 'presentiel',
    duration: '2 Jours',
    hours: 14,
    price: 95000,
    priceFormatted: '95 000 FCFA',
    isPublished: true,
    featured: true,
    tagline: 'Captivez votre auditoire, maîtrisez votre langage corporel et persuadez en toute circonstance.',
    summary:
      'Un entraînement immersif fondé sur les techniques des orateurs d’élite pour vaincre le trac, structurer des discours percutants et emporter l’adhésion de partenaires institutionnels ou investisseurs.',
    problemSolved:
      'Élimine le trac paralysant, les présentations confuses et soporifiques, et le manque d’impact verbal lors de soutenances d’appels d’offres ou de conventions.',
    targetAudience: [
      'Porteurs de projets et dirigeants en levée de fonds',
      'Porte-paroles, cadres communicants et directeurs des relations publiques',
      'Avocats, consultants et professionnels de la relation client haut de gamme'
    ],
    prerequisites: ['Aucun prérequis technique, volonté d’engagement corporel et oral'],
    outcomes: [
      'Canaliser le stress et l’adrénaline avant une intervention publique majeure',
      'Structurer une argumentation captivante selon les règles du storytelling exécutif',
      'Optimiser le non-verbal : regard, voix, silence, ancrage et gestuelle assurée',
      'Répondre avec brio et répartie aux questions déstabilisantes des contradicteurs'
    ],
    program: [
      {
        number: 1,
        title: 'L’Architecture du Discours Mémorable & Gestion du Trac',
        duration: 'Jour 1 (7h)',
        topics: [
          'Les 3 leviers aristotéliciens : Ethos, Pathos, Logos revisités pour le business',
          'Techniques respiratoires et ancrage postural du conférencier',
          'Construire une accroche magnétique et une conclusion inoubliable'
        ]
      },
      {
        number: 2,
        title: 'Laboratoire de Pratique & Soutenance Devant Jury',
        duration: 'Jour 2 (7h)',
        topics: [
          'Passage individuel sur scène sous captation vidéo haute définition',
          'Analyse image par image des micro-expressions et du débit vocal',
          'Le grand pitch final : 5 minutes pour convaincre un comité d’investisseurs'
        ]
      }
    ],
    location: 'Ouagadougou, Burkina Faso - Amphithéâtre FOLO Academy'
  },
  {
    id: 'folo-05',
    slug: 'gestion-projets-conduite-du-changement',
    title: 'Gestion Stratégique de Projets & Conduite du Changement',
    category: 'Management',
    format: 'presentiel',
    duration: '3 Jours Intensifs',
    hours: 21,
    price: 140000,
    priceFormatted: '140 000 FCFA',
    isPublished: true,
    featured: false,
    tagline: 'Passez de l’idée au livrable dans le respect strict des coûts, des délais et de l’adhésion des équipes.',
    summary:
      'Une méthodologie hybride alliant rigueur prédictive (PMBOK) et réactivité agile (Scrum/Kanban) pour sécuriser vos projets complexes et surmonter les résistances internes au changement.',
    problemSolved:
      'Met fin aux dépassements budgétaires réguliers, aux retards de livraison chroniques et aux rejets des nouveaux outils par les utilisateurs finaux.',
    targetAudience: [
      'Chefs de projets et Directeurs de programmes',
      'Ingénieurs travaux, logistique et technologies',
      'Responsables qualité et organisation'
    ],
    prerequisites: ['Connaissance générale de l’organisation d’un projet'],
    outcomes: [
      'Bâtir un diagramme WBS et chemin critique infaillibles',
      'Maîtriser la courbe du deuil organisationnel et lever les blocages sociologiques',
      'Superviser les risques fournisseurs et les dérives de périmètre contractuel',
      'Mettre en place des tableaux de bord synthétiques pour les sponsors'
    ],
    program: [
      {
        number: 1,
        title: 'Cadrage, Gouvernance & Planification Opérationnelle',
        duration: 'Jour 1 (7h)',
        topics: [
          'Élaboration de la charte de projet et matrice RACI',
          'Planification prédictive vs sprints itératifs : choisir le modèle optimal',
          'Estimation budgétaire et provisions pour aléas'
        ]
      },
      {
        number: 2,
        title: 'Conduite de l’Adhésion & Facteur Humain',
        duration: 'Jour 2 (7h)',
        topics: [
          'Modèle ADKAR et stratégie d’accompagnement des acteurs clés',
          'Communication de projet : créer des victoires rapides (quick wins)',
          'Gestion des coalitions et désamorçage de l’inertie administrative'
        ]
      },
      {
        number: 3,
        title: 'Pilotage Budgétaire, Suivi des Livrables & Clôture',
        duration: 'Jour 3 (7h)',
        topics: [
          'Calcul de la valeur acquise (EVM) et contrôle de conformité',
          'Revue finale, capitalisation d’expérience (Retrospective) et transfert'
        ]
      }
    ],
    location: 'Ouagadougou, Burkina Faso - Campus FOLO Academy'
  },
  {
    id: 'folo-06',
    slug: 'finance-gestion-budgetaire-non-financiers',
    title: 'Finance & Gestion Budgétaire pour Dirigeants et Non-Financiers',
    category: 'Finance & Vente',
    format: 'presentiel',
    duration: '2 Jours',
    hours: 14,
    price: 130000,
    priceFormatted: '130 000 FCFA',
    isPublished: true,
    featured: false,
    tagline: 'Décodez les états financiers, négociez vos budgets et mesurez la rentabilité réelle de vos actions.',
    summary:
      'Démystifiez les bilans, comptes de résultat et flux de trésorerie pour dialoguer d’égal à égal avec votre DAF, vos banquiers et vos actionnaires sans jargon inutile.',
    problemSolved:
      'Corrige la mauvaise allocation des ressources budgétaires, l’incompréhension des ratios de solvabilité et l’incapacité à justifier financièrement un investissement auprès du conseil.',
    targetAudience: [
      'Directeurs Opérationnels, Commerciaux et Techniques',
      'Directeurs d’usines, de filiales ou d’agences régionales',
      'Professionnels libéraux et fondateurs d’entreprises'
    ],
    prerequisites: ['Aucun prérequis comptable préalable requis'],
    outcomes: [
      'Lire et interpréter instantanément un bilan et compte de résultat',
      'Calculer le Besoin en Fonds de Roulement (BFR) et préserver la trésorerie',
      'Construire un business case chiffré (ROI, VAN, TRI) irréprochable',
      'Défendre efficacement ses enveloppes budgétaires annuelles'
    ],
    program: [
      {
        number: 1,
        title: 'Comprendre la Mécanique Financière de l’Entreprise',
        duration: 'Jour 1 (7h)',
        topics: [
          'La structure patrimoniale : Actif, Passif, Capitaux propres',
          'Du chiffre d’affaires au résultat net : les Soldes Intermédiaires de Gestion',
          'La trésorerie reine : cash-flow opérationnel vs rentabilité comptable'
        ]
      },
      {
        number: 2,
        title: 'Arbitrages d’Investissement & Pilotage Budgétaire',
        duration: 'Jour 2 (7h)',
        topics: [
          'Analyse des coûts fixes, variables et calcul du point mort (seuil de rentabilité)',
          'Simulation financière sur tableur pour tester la viabilité d’un nouveau projet',
          'Techniques de négociation budgétaire face au contrôleur de gestion'
        ]
      }
    ],
    location: 'Ouagadougou, Burkina Faso - Campus FOLO Academy'
  },
  {
    id: 'folo-07',
    slug: 'negociation-strategique-vente-b2b-grands-comptes',
    title: 'Négociation Stratégique & Vente Grands Comptes B2B',
    category: 'Finance & Vente',
    format: 'presentiel',
    duration: '2 Jours',
    hours: 14,
    price: 120000,
    priceFormatted: '120 000 FCFA',
    isPublished: true,
    featured: false,
    tagline: 'Signez des contrats d’envergure avec les institutions et préservez vos marges commerciales.',
    summary:
      'Méthode complète de prospection, de découverte des enjeux politiques internes chez le client et de négociation de haut niveau inspirée des protocoles de Harvard.',
    problemSolved:
      'Remédie aux cycles de vente interminables sans signature, aux remises commerciales excessives qui érodent la rentabilité et aux blocages avec les comités d’achat.',
    targetAudience: [
      'Directeurs Commerciaux et Key Account Managers',
      'Consultants d’affaires et ingénieurs commerciaux B2B',
      'Dirigeants impliqués personnellement dans la signature de gros contrats'
    ],
    prerequisites: ['Expérience de la relation client ou de la vente professionnelle'],
    outcomes: [
      'Cartographier l’échiquier politique du client (décideur, payeur, utilisateur, saboteur)',
      'Construire une proposition de valeur basée sur le coût de l’inaction',
      'Tenir ses prix et négocier les contreparties systématiques',
      'Conclure des accords durables renforçant la relation partenariale'
    ],
    program: [
      {
        number: 1,
        title: 'Diagnostic de l’Écosystème Client & Découverte Approfondie',
        duration: 'Jour 1 (7h)',
        topics: [
          'Identifier les motivations profondes des comités d’attribution',
          'Techniques de questionnement stratégique pour révéler les douleurs cachées',
          'Préparation de sa Zone d’Accord Possible (ZAP) et BATNA (MESORE)'
        ]
      },
      {
        number: 2,
        title: 'Affrontement Tactique & Concession-Contrepartie',
        duration: 'Jour 2 (7h)',
        topics: [
          'Répondre aux objections agressives de prix des acheteurs aguerris',
          'Atelier simulation live : Duel de négociation chronométré avec débriefing',
          'Formalisation et verrouillage juridique et financier du closing'
        ]
      }
    ],
    location: 'Ouagadougou, Burkina Faso - Campus FOLO Academy'
  },
  {
    id: 'folo-08',
    slug: 'marketing-digital-acquisition-personal-branding',
    title: 'Marketing Digital, Acquisition & Personal Branding Exécutif',
    category: 'Digital & IA',
    format: 'presentiel',
    duration: '2 Jours',
    hours: 14,
    price: 110000,
    priceFormatted: '110 000 FCFA',
    isPublished: true,
    featured: false,
    tagline: 'Bâtissez une autorité sectorielle incontestable et attirez les meilleures opportunités.',
    summary:
      'Positionnez votre marque personnelle et celle de votre entreprise comme leader d’opinion, générez des leads qualifiés et maîtrisez les leviers d’influence sur LinkedIn et les canaux digitaux modernes.',
    problemSolved:
      'Résout l’invisibilité numérique des dirigeants, le manque de crédibilité sur les réseaux professionnels et le coût d’acquisition excessif des canaux traditionnels.',
    targetAudience: [
      'Dirigeants et cadres souhaitant asseoir leur leadership d’opinion',
      'Responsables Communication et Marketing d’entreprise',
      'Consultants indépendants désireux de multiplier leurs missions'
    ],
    prerequisites: ['Profil LinkedIn actif'],
    outcomes: [
      'Refondre son profil professionnel en une page de vente haut de gamme',
      'Mettre en place une ligne éditoriale captivante sans y passer des heures',
      'Exploiter le social selling pour entrer en contact direct avec les décideurs',
      'Mesurer l’impact de son influence sur la réputation et le business de sa structure'
    ],
    program: [
      {
        number: 1,
        title: 'Positionnement Stratégique & Ligne Éditoriale Exécutive',
        duration: 'Jour 1 (7h)',
        topics: [
          'Définir sa proposition de valeur unique et son territoire de marque',
          'Les algorithmes de visibilité professionnelle décortiqués',
          'Atelier : Rédaction de 3 posts d’autorité avec aide de l’IA'
        ]
      },
      {
        number: 2,
        title: 'Social Selling & Conversion en Opportunités d’Affaires',
        duration: 'Jour 2 (7h)',
        topics: [
          'Séquences de messages privés pour initier des partenariats prestigieux',
          'Gestion de la e-réputation et communication en cas de bad buzz',
          'Plan d’action 30 jours pour faire rayonner votre expertise'
        ]
      }
    ],
    location: 'Ouagadougou, Burkina Faso - Lab Numérique FOLO Academy'
  },
  {
    id: 'folo-09',
    slug: 'productivite-numerique-ia-en-ligne',
    title: 'Fondamentaux de la Productivité Numérique & Outils IA en Ligne',
    category: 'Digital & IA',
    format: 'distanciel',
    duration: '10 Heures en Ligne',
    hours: 10,
    price: 15000,
    priceFormatted: '15 000 FCFA',
    isPublished: false, // Modular unpublished digital course (15 000 FCFA)
    featured: false,
    tagline: 'Gagnez 5 heures par semaine en automatisant vos tâches bureautiques courantes à votre rythme.',
    summary:
      'Un parcours 100% en ligne structuré en micro-modules vidéo pour maîtriser les raccourcis, la gestion documentaire moderne et les assistants IA de bureau.',
    problemSolved:
      'Éradique la lenteur administrative quotidienne, la dispersion numérique et l’accumulation de courriels sans réponse.',
    targetAudience: [
      'Employés et étudiants préparant leur entrée dans le monde des affaires',
      'Assistants de direction et secrétaires administratifs',
      'Toute personne souhaitant gagner en efficacité numérique'
    ],
    prerequisites: ['Accès à un ordinateur et une connexion Internet stable'],
    outcomes: [
      'Organiser ses fichiers et tâches avec des méthodes agiles simples',
      'Rédiger des courriers professionnels parfaits en quelques clics',
      'Exploiter les tableurs et assistants virtuels sans blocage'
    ],
    program: [
      {
        number: 1,
        title: 'Organisation & Zéro Boîte de Réception',
        duration: 'Module 1 (3h)',
        topics: ['Gestion avancée des emails', 'Automatisation des règles de tri']
      },
      {
        number: 2,
        title: 'Les Meilleurs Outils IA Quotidiens',
        duration: 'Module 2 (4h)',
        topics: ['Génération de comptes-rendus', 'Correction orthographique et stylistique']
      },
      {
        number: 3,
        title: 'Automatisation & Gains de Temps',
        duration: 'Module 3 (3h)',
        topics: ['Modèles réutilisables', 'Planification synchronisée']
      }
    ]
  }
];

// Enrich with direct WhatsApp links
export const ENRICHED_FORMATIONS: Formation[] = FORMATIONS.map((formation) => ({
  ...formation,
  whatsappLink: createWhatsAppLink(formation.title, formation.format)
}));

/**
 * Filter helpers
 */
export function getPublishedFormations(): Formation[] {
  return ENRICHED_FORMATIONS.filter((item) => item.isPublished);
}

export function getFeaturedFormations(): Formation[] {
  return ENRICHED_FORMATIONS.filter((item) => item.isPublished && item.featured);
}

export function getFormationBySlug(slug: string): Formation | undefined {
  if (!slug) return undefined;
  const clean = slug.trim().toLowerCase();
  // 1. Exact match
  const exact = ENRICHED_FORMATIONS.find((item) => item.slug.toLowerCase() === clean);
  if (exact) return exact;

  // 2. Prefix match (e.g. "leadership-strategique" matches "leadership-strategique-haute-performance")
  const prefixMatch = ENRICHED_FORMATIONS.find(
    (item) => item.slug.toLowerCase().startsWith(clean) || clean.startsWith(item.slug.toLowerCase())
  );
  if (prefixMatch) return prefixMatch;

  // 3. Keyword/partial match if reasonable
  return ENRICHED_FORMATIONS.find((item) => item.slug.toLowerCase().includes(clean));
}
