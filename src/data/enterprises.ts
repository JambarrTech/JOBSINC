export interface EnterpriseStat {
  value: string;
  label: string;
  note: string;
}

export interface EnterpriseBenefit {
  title: string;
  description: string;
}

export interface EnterpriseStep {
  title: string;
  description: string;
}

export interface PublishType {
  label: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  badge?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
}

export interface EnterpriseFaq {
  question: string;
  answer: string;
}

export const enterpriseStats: EnterpriseStat[] = [
  { value: '2 500+', label: 'Candidats inscrits', note: 'Profils prêts à être contactés' },
  { value: '120+', label: 'Entreprises vérifiées', note: 'NINEA contrôlé par notre équipe' },
  { value: '350+', label: 'Offres publiées', note: 'Emploi, stages et alternances' },
  { value: '48 h', label: 'Délai moyen de validation', note: 'Pour activer votre compte' },
];

export const enterpriseBenefits: EnterpriseBenefit[] = [
  {
    title: 'Entreprise vérifiée, confiance renforcée',
    description:
      'Chaque recruteur est contrôlé via le NINEA avant activation. Le badge « Vérifiée » rassure les candidats et valorise vos offres.',
  },
  {
    title: 'Publiez tous vos besoins',
    description:
      'Offres d’emploi, stages, alternances ou missions : publiez en quelques minutes et touchez des profils qualifiés au Sénégal.',
  },
  {
    title: 'Gérez les candidatures au même endroit',
    description:
      'Un espace dédié pour suivre les candidatures, consulter les profils et avancer sereinement dans vos recrutements.',
  },
  {
    title: 'Plus de visibilité que l’offre seule',
    description:
      'Animez des ateliers, hackathons et activités d’employabilité pour faire connaître votre marque employeur auprès des talents.',
  },
];

export const enterpriseSteps: EnterpriseStep[] = [
  {
    title: 'Inscrivez votre entreprise',
    description:
      'Créez votre compte en renseignant les informations de votre structure (NINEA, RCCM, coordonnées).',
  },
  {
    title: 'Validation par notre équipe',
    description:
      'Nous vérifions votre dossier sous 48 h en moyenne. Vous êtes notifié dès que votre compte est activé.',
  },
  {
    title: 'Publiez et recevez des candidatures',
    description:
      'Diffusez vos offres et activités, puis suivez les candidatures reçues depuis votre espace entreprise.',
  },
];

export const publishTypes: PublishType[] = [
  {
    label: "Offres d'emploi",
    description: 'CDI, CDD et missions pour renforcer vos équipes.',
  },
  {
    label: 'Stages',
    description: 'Accueillez des étudiants et jeunes diplômés motivés.',
  },
  {
    label: 'Alternances',
    description: 'Formez vos futurs talents en alternance.',
  },
  {
    label: 'Activités',
    description: 'Ateliers, job dating et hackathons pour rencontrer les candidats.',
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Lancement',
    price: 'Gratuit',
    period: 'pendant la phase de lancement',
    description: 'Tout ce qu’il faut pour commencer à recruter sur JobsInc.',
    features: [
      'Compte entreprise vérifié (NINEA)',
      'Publication d’offres, stages et alternances',
      'Réception et suivi des candidatures',
      'Publication d’activités d’employabilité',
      'Support par e-mail',
    ],
    ctaLabel: 'Créer mon compte entreprise',
    ctaHref: '/inscription',
    highlighted: true,
    badge: 'Offre de lancement',
  },
];

export const enterpriseTestimonials: Testimonial[] = [
  {
    quote:
      'Nous avons reçu des candidatures qualifiées dès la première semaine. La vérification NINEA inspire vraiment confiance.',
    author: 'Aïssatou Ndiaye',
    role: 'Responsable RH',
    company: 'Teranga Tech',
    initials: 'TN',
  },
  {
    quote:
      'Publier un stage et suivre les candidats au même endroit nous a fait gagner un temps précieux.',
    author: 'Mamadou Diop',
    role: 'Directeur des opérations',
    company: 'Sahel Services',
    initials: 'SS',
  },
  {
    quote:
      'L’espace entreprise est simple et clair. Nos offres sont visibles auprès de profils locaux motivés.',
    author: 'Fatou Sow',
    role: 'Fondatrice',
    company: 'Dakar Impact',
    initials: 'DI',
  },
];

export const enterprisePartnersExamples: string[] = [
  'Teranga Tech',
  'Sahel Services',
  'Dakar Impact',
  'Baobab Finances',
  'Niokolo Agro',
];

export const enterpriseFaqs: EnterpriseFaq[] = [
  {
    question: 'Pourquoi le NINEA est-il obligatoire ?',
    answer:
      'Le NINEA permet de vérifier que votre structure est bien enregistrée. C’est ce qui garantit un espace de recrutement fiable pour les candidats.',
  },
  {
    question: 'Quel est le délai de validation du compte ?',
    answer:
      'Nos équipes vérifient votre dossier sous 48 h en moyenne. Vous recevez une notification dès que votre compte est activé.',
  },
  {
    question: 'Combien coûte l’inscription ?',
    answer:
      'L’inscription est gratuite pendant la phase de lancement. Vous pouvez créer votre compte et publier vos offres sans frais.',
  },
  {
    question: 'Combien d’offres puis-je publier ?',
    answer:
      'Pendant le lancement, vous pouvez publier vos offres, stages et alternances selon vos besoins de recrutement. Contactez-nous pour les besoins spécifiques.',
  },
  {
    question: 'Comment contacter le support ?',
    answer:
      'Écrivez-nous depuis votre espace entreprise ou par e-mail. Notre équipe vous accompagne pour la création du compte et la publication de vos offres.',
  },
];
