import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

config({ path: ['.env.local', '.env'] });

const directUrl = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!directUrl) {
  throw new Error(
    'DATABASE_URL (ou DATABASE_URL_UNPOOLED) est absent. Renseignez .env.local (voir .env.example).',
  );
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    url: directUrl,
  },
});