import type { Metadata } from 'next';
import { ShareTestimonySection } from '@/features/testimonies';
import { PageHeader } from '@/shared/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Share your testimony',
  description: 'Tell us how God met you through an outreach, a training, or Project Preserve.',
};

const ShareTestimonyPage = () => {
  return (
    <>
      <PageHeader eyebrow="Testimonies" title="Share your testimony" />
      <ShareTestimonySection />
    </>
  );
};

export default ShareTestimonyPage;
