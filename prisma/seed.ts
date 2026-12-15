import { config } from 'dotenv';
import { PrismaPg } from '@prisma/adapter-pg';
import { hash } from 'bcryptjs';
import { PrismaClient } from '../src/generated/prisma/client';

config({ path: ['.env.local', '.env'] });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL est manquant. Renseignez jobsinc-web/.env.local.');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  const passwordHash = await hash('Password123!', 12);

  // Admin
  await prisma.user.upsert({
    where: { email: 'admin@jobsinc.sn' },
    update: { name: 'Admin JobsInc', role: 'ADMIN', status: 'ACTIVE', passwordHash },
    create: {
      email: 'admin@jobsinc.sn',
      name: 'Admin JobsInc',
      role: 'ADMIN',
      status: 'ACTIVE',
      passwordHash,
    },
  });

  // Candidat
  const candidate = await prisma.user.upsert({
    where: { email: 'candidat@jobsinc.sn' },
    update: {
      name: 'Awa Diop',
      role: 'CANDIDATE',
      status: 'ACTIVE',
      passwordHash,
      city: 'Dakar',
      headline: 'Développeuse web junior',
      bio: 'Passionnée par le numérique et la création de produits utiles.',
      skills: ['JavaScript', 'React', 'Communication'],
    },
    create: {
      email: 'candidat@jobsinc.sn',
      name: 'Awa Diop',
      role: 'CANDIDATE',
      status: 'ACTIVE',
      passwordHash,
      city: 'Dakar',
      headline: 'Développeuse web junior',
      bio: 'Passionnée par le numérique et la création de produits utiles.',
      skills: ['JavaScript', 'React', 'Communication'],
    },
  });

  // Entreprise vérifiée (owner)
  const companyOwner = await prisma.user.upsert({
    where: { email: 'entreprise@jobsinc.sn' },
    update: { name: 'Moussa Ndiaye', role: 'COMPANY', status: 'ACTIVE', passwordHash, phone: '+221770000001' },
    create: {
      email: 'entreprise@jobsinc.sn',
      name: 'Moussa Ndiaye',
      role: 'COMPANY',
      status: 'ACTIVE',
      passwordHash,
      phone: '+221770000001',
    },
  });

  const company = await prisma.company.upsert({
    where: { ownerId: companyOwner.id },
    update: {
      name: 'Teranga Tech',
      ninea: 'NINEA-TEST-001',
      rccm: 'RCCM-TEST-001',
      sector: 'Technologie',
      city: 'Dakar',
      phone: '+221338000000',
      description: 'Entreprise sénégalaise spécialisée dans les solutions numériques.',
      website: 'https://terangatech.sn',
      status: 'VERIFIED',
      verifiedAt: new Date(),
      rejectionReason: null,
    },
    create: {
      ownerId: companyOwner.id,
      name: 'Teranga Tech',
      ninea: 'NINEA-TEST-001',
      rccm: 'RCCM-TEST-001',
      sector: 'Technologie',
      city: 'Dakar',
      phone: '+221338000000',
      description: 'Entreprise sénégalaise spécialisée dans les solutions numériques.',
      website: 'https://terangatech.sn',
      status: 'VERIFIED',
      verifiedAt: new Date(),
    },
  });

  // Entreprise en attente
  const pendingOwner = await prisma.user.upsert({
    where: { email: 'pending@jobsinc.sn' },
    update: { name: 'Fatou Sarr', role: 'COMPANY', status: 'ACTIVE', passwordHash },
    create: {
      email: 'pending@jobsinc.sn',
      name: 'Fatou Sarr',
      role: 'COMPANY',
      status: 'ACTIVE',
      passwordHash,
    },
  });

  await prisma.company.upsert({
    where: { ownerId: pendingOwner.id },
    update: {
      name: 'Sénégal Services',
      ninea: 'NINEA-TEST-002',
      sector: 'Services',
      city: 'Thiès',
      status: 'PENDING',
      verifiedAt: null,
    },
    create: {
      ownerId: pendingOwner.id,
      name: 'Sénégal Services',
      ninea: 'NINEA-TEST-002',
      sector: 'Services',
      city: 'Thiès',
      description: "Entreprise de services en attente de vérification.",
      status: 'PENDING',
    },
  });

  // Offres
  await prisma.offer.upsert({
    where: { id: 'seed-offer-1' },
    update: {},
    create: {
      id: 'seed-offer-1',
      companyId: company.id,
      title: 'Développeur·se Frontend React',
      type: 'EMPLOI',
      city: 'Dakar',
      description:
        "Vous participerez au développement d'interfaces web modernes pour nos clients. Travail en équipe, code review et bonnes pratiques.",
      profile: 'Maîtrise de JavaScript/TypeScript, React, HTML/CSS. 1 à 2 ans d’expérience souhaités.',
      conditions: 'CDI, hybride, tickets restaurant.',
      salary: '400 000 - 600 000 FCFA',
      status: 'PUBLISHED',
    },
  });

  await prisma.offer.upsert({
    where: { id: 'seed-offer-2' },
    update: {},
    create: {
      id: 'seed-offer-2',
      companyId: company.id,
      title: 'Stage Marketing Digital',
      type: 'STAGE',
      city: 'Dakar',
      description:
        "Accompagnez l'équipe marketing sur les campagnes digitales, les réseaux sociaux et l'analyse des performances.",
      profile: 'Étudiant·e en marketing/communication, curieux·se et créatif·ve.',
      conditions: 'Stage 3 mois, gratification mensuelle.',
      salary: '100 000 FCFA',
      status: 'PUBLISHED',
    },
  });

  // Post communauté
  await prisma.post.upsert({
    where: { id: 'seed-post-1' },
    update: {},
    create: {
      id: 'seed-post-1',
      authorId: candidate.id,
      category: 'QUESTION',
      title: 'Comment préparer un entretien technique ?',
      content:
        "Bonjour la communauté ! Je passe bientôt un entretien pour un poste de développeuse junior. Avez-vous des conseils ?",
      status: 'PUBLISHED',
    },
  });

  // Activité
  await prisma.activity.upsert({
    where: { id: 'seed-activity-1' },
    update: {},
    create: {
      id: 'seed-activity-1',
      companyId: company.id,
      title: 'Atelier : Réussir son CV tech',
      type: 'ATELIER',
      description: 'Un atelier pratique pour construire un CV clair et efficace pour les métiers du numérique.',
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      location: 'Dakar, Plateau',
      capacity: 30,
      status: 'PUBLISHED',
    },
  });

  console.log('Seed terminé.');
  console.log('Comptes de démonstration :');
  console.log('- Admin      : admin@jobsinc.sn / Password123!');
  console.log('- Candidat   : candidat@jobsinc.sn / Password123!');
  console.log('- Entreprise : entreprise@jobsinc.sn / Password123! (vérifiée)');
  console.log('- Entreprise : pending@jobsinc.sn / Password123! (en attente)');
}

main()
  .catch((e) => {
    console.error('Erreur seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
