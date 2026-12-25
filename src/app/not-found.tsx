import type { Metadata } from 'next';
import { routes } from '@/shared/config/routes';
import { PageHeader } from '@/shared/layout/PageHeader';
import { SiteShell } from '@/shared/layout/SiteShell';
import { ButtonLink } from '@/shared/ui/Button';
import { Column, Row, Section } from '@/shared/ui/Section';
import { Lead } from '@/shared/ui/Typography';

export const metadata: Metadata = { title: 'Page not found' };

const NotFoundPage = () => {
  return (
    <SiteShell>
      <PageHeader eyebrow="404" title="Page not found" />
      <Section>
        <Column>
          <Lead>This page doesn’t exist or has moved.</Lead>
          <Row>
            <ButtonLink href={routes.home} variant="forest">
              Back to home
            </ButtonLink>
          </Row>
        </Column>
      </Section>
    </SiteShell>
  );
};

export default NotFoundPage;
