export interface Faq {
  question: string;
  answer: string;
}

export interface Highlight {
  title: string;
  description: string;
}

export interface Step {
  text: string;
}

export interface Partner {
  name: string;
  sector: string;
}

export const faqs: Faq[] = [
  {
    question: 'Comment sont vérifiées les entreprises ?',
    answer:
      "Chaque entreprise s'inscrit avec son NINEA. L'équipe JobsInc vérifie le dossier avant l'activation du compte.",
  },
  {
    question: 'La plateforme est-elle gratuite pour les candidats ?',
    answer: "Oui. L'inscription et la candidature aux offres sont gratuites pour les candidats.",
  },
  {
    question: "Quels types d'opportunités puis-je trouver ?",
    answer:
      'Des emplois, stages, alternances et missions freelance publiés par des entreprises vérifiées.',
  },
];

export const highlights: Highlight[] = [
  {
    title: 'Ateliers & formations',
    description: 'Des sessions pratiques animées par des professionnels pour monter en compétence.',
  },
  {
    title: 'Défis & hackathons',
    description: 'Montrez votre savoir-faire sur des projets concrets et faites-vous remarquer.',
  },
  {
    title: 'Communauté',
    description:
      "Échangez avec d'autres candidats et recruteurs, posez vos questions, partagez vos projets.",
  },
];

export const candidateSteps: Step[] = [
  { text: 'Créez votre profil en quelques minutes.' },
  { text: 'Postulez aux offres qui vous correspondent.' },
  { text: 'Suivez vos candidatures et participez aux activités.' },
];

export const companySteps: Step[] = [
  { text: 'Inscrivez votre entreprise avec son NINEA.' },
  { text: 'Publiez vos offres et activités après validation.' },
  { text: 'Recevez des candidatures et gérez vos recrutements.' },
];

export const partners: Partner[] = [
  { name: 'Sonatel', sector: 'Télécom & Digital' },
  { name: 'Wave', sector: 'Fintech' },
  { name: 'Banque Atlantique', sector: 'Banque' },
  { name: 'Auchan Sénégal', sector: 'Grande distribution' },
  { name: 'Jumia', sector: 'E-commerce' },
  { name: 'Orange Digital Center', sector: 'Innovation' },
  { name: 'CBAO', sector: 'Banque' },
  { name: 'Deloitte', sector: 'Conseil & Audit' },
];
