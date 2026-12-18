import Link from 'next/link';
import { notFound } from 'next/navigation';
import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth/session';
import { Badge, Button, Monogram, PageContainer, Pill } from '@/components/ui';
import { ApplicationStatusSelect } from '@/features/company/components/ApplicationStatusSelect';
import {
  applicationStatusLabels,
  applicationStatusTones,
  initialsFor,
  relativeTime,
} from '@/lib/format';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function asString(value: string | string[] | undefined): string {
  return typeof value === 'string' ? value : '';
}

export async function ApplicantProfilePage({ searchParams }: { searchParams?: SearchParams }) {
  const user = await requireUser(['COMPANY']);
  const params = (await searchParams) ?? {};
  const id = asString(params.id).trim();
  if (!id) notFound();

  const company = await db().company.findUnique({
    where: { ownerId: user.id },
    select: { id: true },
  });
  if (!company) notFound();

  const application = await db().application.findFirst({
    where: { id, offer: { companyId: company.id } },
    include: {
      candidate: {
        select: {
          name: true,
          email: true,
          phone: true,
          city: true,
          headline: true,
          bio: true,
          skills: true,
          cvUrl: true,
        },
      },
      offer: { select: { title: true } },
    },
  });

  if (!application) notFound();

  const candidate = application.candidate;

  return (
    <PageContainer as="section" style={{ paddingTop: 32 }}>
      <div style={{ maxWidth: 760 }}>
        <Link
          href={routes.company.applications}
          className="text-muted"
          style={{ fontWeight: 500, textDecoration: 'underline' }}
        >
          Retour aux candidatures
        </Link>

        <div
          style={{
            marginTop: 24,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <Monogram
            aria-hidden="true"
            style={{ width: 72, height: 72, borderRadius: 999, fontSize: 26 }}
          >
            {initialsFor(candidate.name)}
          </Monogram>
          <div style={{ minWidth: 0, flex: '1 1 260px' }}>
            <h1 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.1 }}>{candidate.name}</h1>
            <p className="text-muted" style={{ marginTop: 4 }}>
              Candidature : {application.offer.title}
              {candidate.city ? ` · ${candidate.city}` : ''}
            </p>
            {candidate.headline ? (
              <p style={{ marginTop: 6, fontWeight: 500 }}>{candidate.headline}</p>
            ) : null}
          </div>
          <Badge tone={applicationStatusTones[application.status] ?? 'neutral'}>
            {applicationStatusLabels[application.status] ?? application.status}
          </Badge>
        </div>

        <div
          style={{
            marginTop: 24,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            alignItems: 'flex-end',
          }}
        >
          {candidate.cvUrl ? (
            <Button href={candidate.cvUrl} variant="outline">
              Voir le CV
            </Button>
          ) : (
            <span className="text-muted" style={{ fontSize: 14 }}>
              Aucun CV renseigné.
            </span>
          )}
          <ApplicationStatusSelect
            applicationId={application.id}
            initialStatus={application.status}
          />
        </div>

        <h2 style={{ fontSize: 24, fontWeight: 700, marginTop: 36 }}>À propos</h2>
        <div style={{ marginTop: 12 }}>
          <p className="text-muted" style={{ whiteSpace: 'pre-wrap' }}>
            {candidate.bio || 'Aucune présentation renseignée.'}
          </p>
        </div>

        <h2 style={{ fontSize: 24, fontWeight: 700, marginTop: 36 }}>Compétences</h2>
        <div style={{ marginTop: 12 }}>
          {candidate.skills.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {candidate.skills.map((skill) => (
                <Pill key={skill}>{skill}</Pill>
              ))}
            </div>
          ) : (
            <p className="text-muted">Aucune compétence renseignée.</p>
          )}
        </div>

        <h2 style={{ fontSize: 24, fontWeight: 700, marginTop: 36 }}>Coordonnées</h2>
        <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
          <p>
            <strong>Email :</strong> {candidate.email}
          </p>
          <p>
            <strong>Téléphone :</strong> {candidate.phone || 'Non renseigné'}
          </p>
        </div>

        <h2 style={{ fontSize: 24, fontWeight: 700, marginTop: 36 }}>Lettre de motivation</h2>
        <div style={{ marginTop: 12 }}>
          <p className="text-muted" style={{ whiteSpace: 'pre-wrap' }}>
            {application.coverLetter || 'Aucune lettre de motivation fournie.'}
          </p>
          <p className="text-muted" style={{ fontSize: 13, marginTop: 12 }}>
            Candidature reçue {relativeTime(application.createdAt)}.
          </p>
        </div>
      </div>
    </PageContainer>
  );
}
