import Link from 'next/link';
import { notFound } from 'next/navigation';
import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { Badge, Button } from '@/components/ui';
import { DossierField } from '@/features/admin/components/DossierField';
import { AdminCompanyActions } from '@/features/admin/components/AdminCompanyActions';
import { companyStatusLabels, companyStatusTones, formatDate } from '@/lib/format';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function asString(value: string | string[] | undefined): string {
  return typeof value === 'string' ? value : '';
}

export async function AdminCompanyReviewPage({ searchParams }: { searchParams?: SearchParams }) {
  const params = (await searchParams) ?? {};
  const id = asString(params.id).trim();
  if (!id) notFound();

  const company = await db().company.findUnique({
    where: { id },
    include: {
      owner: { select: { name: true, email: true, phone: true, createdAt: true } },
      _count: { select: { offers: true, activities: true } },
    },
  });

  if (!company) notFound();

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>{company.name}</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>
            Dossier d&apos;inscription
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <Badge tone={companyStatusTones[company.status] ?? 'neutral'}>
            {companyStatusLabels[company.status] ?? company.status}
          </Badge>
          <Button href={routes.admin.companies} variant="outline">
            Retour à la liste
          </Button>
        </div>
      </div>

      <div
        style={{
          marginTop: 24,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 20,
          alignItems: 'flex-start',
        }}
      >
        <div className="card" style={{ flex: '2 1 420px' }}>
          <h3 style={{ fontSize: 20, fontWeight: 700 }}>Informations transmises</h3>
          <div style={{ marginTop: 8 }}>
            <DossierField label="Raison sociale" value={company.name} />
            <DossierField label="NINEA" value={company.ninea ?? ''} />
            <DossierField label="RCCM" value={company.rccm ?? 'Non renseigné'} />
            <DossierField label="Secteur d'activité" value={company.sector ?? ''} />
            <DossierField label="Ville" value={company.city ?? ''} />
            <DossierField label="Description" value={company.description ?? 'Non renseignée'} />
            <DossierField label="Date d'inscription" value={formatDate(company.createdAt)} />
          </div>
        </div>

        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <h3 style={{ fontSize: 20, fontWeight: 700 }}>Contact</h3>
            <div style={{ marginTop: 8 }}>
              <DossierField label="Nom du contact" value={company.owner.name} />
              <DossierField label="E-mail" value={company.owner.email} />
              <DossierField
                label="Téléphone"
                value={company.owner.phone ?? company.phone ?? 'Non renseigné'}
              />
              <DossierField label="Compte créé le" value={formatDate(company.owner.createdAt)} />
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: 20, fontWeight: 700 }}>Activité sur la plateforme</h3>
            <div style={{ marginTop: 8 }}>
              <DossierField label="Offres publiées" value={String(company._count.offers)} />
              <DossierField label="Activités publiées" value={String(company._count.activities)} />
            </div>
            <AdminCompanyActions companyId={company.id} currentStatus={company.status} />
            <div style={{ marginTop: 12 }}>
              <Link
                href={routes.admin.companies}
                style={{ fontWeight: 600, textDecoration: 'underline' }}
              >
                Ouvrir la liste des entreprises
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
