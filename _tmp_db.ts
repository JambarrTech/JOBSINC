import { config } from 'dotenv';
import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from './src/generated/prisma/client';

config({ path: ['.env.local', '.env'] });
const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL manquant');

const prisma = new PrismaClient({
  adapter: new PrismaNeon({ connectionString }),
});

async function main() {
  const start = Date.now();
  const [offers, companies] = await Promise.all([
    prisma.offer.findMany({
      where: { status: 'PUBLISHED' },
      include: { company: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
      take: 6,
    }),
    prisma.company.count({ where: { status: 'VERIFIED' } }),
  ]);
  const [users, applications] = await prisma.$transaction([
    prisma.user.count(),
    prisma.application.count(),
  ]);
  console.log({
    offers: offers.length,
    firstOffer: offers[0]?.title ?? null,
    companies,
    users,
    applications,
    ms: Date.now() - start,
  });
  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
