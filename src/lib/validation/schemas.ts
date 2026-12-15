import { z } from 'zod';

const emailField = z
  .string()
  .trim()
  .min(1, 'L’adresse e-mail est obligatoire.')
  .max(254)
  .email('Adresse e-mail invalide.')
  .transform((value) => value.toLowerCase());

const passwordField = z
  .string()
  .min(8, 'Le mot de passe doit contenir au moins 8 caractères.')
  .max(72, 'Le mot de passe ne peut pas dépasser 72 caractères.');

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value ? value : undefined));

const optionalDate = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date invalide (format attendu : AAAA-MM-JJ).')
  .optional()
  .or(z.literal(''))
  .transform((value) => (value ? value : undefined));

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .optional()
  .or(z.literal(''))
  .transform((value) => (value ? value : undefined))
  .pipe(z.string().url('L’URL est invalide.').optional());

const signupBase = {
  name: z.string().trim().min(2, 'Le nom est obligatoire.').max(120),
  email: emailField,
  password: passwordField,
  phone: optionalText(30),
};

export const signupSchema = z.discriminatedUnion('role', [
  z.object({
    role: z.literal('CANDIDATE'),
    ...signupBase,
    city: optionalText(80),
  }),
  z.object({
    role: z.literal('COMPANY'),
    ...signupBase,
    contactName: optionalText(120),
    companyName: z.string().trim().min(2, 'La raison sociale est obligatoire.').max(160),
    ninea: z.string().trim().min(5, 'Le NINEA est obligatoire.').max(50),
    rccm: optionalText(80),
    sector: z.string().trim().min(2, 'Le secteur d’activité est obligatoire.').max(120),
    city: z.string().trim().min(2, 'La ville est obligatoire.').max(80),
    companyPhone: optionalText(30),
  }),
]);

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Le mot de passe est obligatoire.').max(72),
  adminOnly: z.boolean().optional().default(false),
});

export const forgotPasswordSchema = z.object({ email: emailField });

export const resetPasswordSchema = z.object({
  token: z.string().min(20, 'Jeton invalide.').max(200),
  password: passwordField,
});

export const profileSchema = z.object({
  name: z.string().trim().min(2, 'Le nom est obligatoire.').max(120),
  phone: optionalText(30),
  city: optionalText(80),
  headline: optionalText(140),
  bio: optionalText(3000),
  skills: z
    .string()
    .trim()
    .max(500)
    .optional()
    .transform((value) =>
      value
        ? value
            .split(',')
            .map((skill) => skill.trim())
            .filter(Boolean)
            .slice(0, 20)
        : [],
    ),
  cvUrl: optionalUrl,
});

const offerType = z.enum(['EMPLOI', 'STAGE', 'ALTERNANCE', 'FREELANCE']);

export const offerSchema = z.object({
  title: z.string().trim().min(3, 'Le titre est obligatoire.').max(160),
  type: offerType,
  city: z.string().trim().min(2, 'La ville est obligatoire.').max(80),
  description: z
    .string()
    .trim()
    .min(20, 'Décrivez les missions (20 caractères minimum).')
    .max(5000),
  profile: z.string().trim().min(10, 'Décrivez le profil recherché.').max(5000),
  conditions: optionalText(2000),
  salary: optionalText(120),
  deadline: optionalDate,
});

export const applicationSchema = z.object({
  coverLetter: optionalText(3000),
});

export const applicationUpdateSchema = z.object({
  status: z.enum(['SENT', 'REVIEWING', 'INTERVIEW', 'HIRED', 'REJECTED']),
});

export const postSchema = z.object({
  category: z.enum(['FORUM', 'PROJECT', 'QUESTION', 'HACKATHON']),
  title: z.string().trim().min(5, 'Le titre est obligatoire.').max(160),
  content: z.string().trim().min(10, 'Le contenu est trop court.').max(5000),
});

const activityType = z.enum(['ATELIER', 'FORMATION', 'JOB_DATING', 'HACKATHON']);

export const activitySchema = z.object({
  title: z.string().trim().min(3, 'Le titre est obligatoire.').max(160),
  type: activityType,
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date invalide (format attendu : AAAA-MM-JJ).'),
  location: z.string().trim().min(2, 'Le lieu est obligatoire.').max(200),
  capacity: z.coerce.number().int().positive().max(10000).optional(),
  description: z.string().trim().min(10, 'La description est trop courte.').max(3000),
});

export const adminCompanySchema = z.object({
  status: z.enum(['VERIFIED', 'REJECTED', 'PENDING']),
  reason: optionalText(500),
});

export const adminUserSchema = z.object({
  status: z.enum(['ACTIVE', 'SUSPENDED']),
});

export const adminOfferSchema = z.object({
  status: z.enum(['PUBLISHED', 'CLOSED', 'DRAFT']),
});

export const adminPostSchema = z.object({
  status: z.enum(['PUBLISHED', 'HIDDEN']),
});

export const adminActivitySchema = z.object({
  status: z.enum(['PUBLISHED', 'CANCELLED']),
});
