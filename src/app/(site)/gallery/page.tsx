import type { Metadata } from 'next';
import { Gallery, getGalleryItems } from '@/features/gallery';
import { PageHeader } from '@/shared/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos and videos from our outreaches, trainings, and prayer and worship gatherings.',
};

const GalleryPage = async () => {
  return (
    <>
      <PageHeader eyebrow="Ministry in action" title="Gallery" />
      <Gallery items={await getGalleryItems()} />
    </>
  );
};

export default GalleryPage;
