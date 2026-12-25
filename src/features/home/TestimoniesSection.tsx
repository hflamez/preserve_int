import type { StaticImageData } from 'next/image';
import { connection } from 'next/server';
import {
  byFeaturedThenNewest,
  isPublished,
  publicName,
  uploadedVideoUrl,
  type Testimony,
  type TestimonySource,
} from '@/core/testimonies/testimony';
import { testimonyStore } from '@/core/testimonies/testimonyStore';
import { images } from '@/shared/config/images';
import { TestimonyCarousel, type PublicTestimony } from './TestimonyCarousel';

const stills: Record<TestimonySource, StaticImageData> = {
  Outreach: images.testimony,
  Training: images.training,
  'Project Preserve Berlin': images.berlinGate,
  Other: images.worship,
};

/** Picks what visitors may see. The email, and an anonymous submitter's name, never reach the browser. */
const toPublicTestimony = (testimony: Testimony): PublicTestimony => {
  const { id, text, source, place, status, video } = testimony;
  const author = publicName(testimony);

  return {
    id,
    quote: text,
    author,
    context: place ? `${source}, ${place}` : source,
    isFeatured: status === 'featured',
    media: video && {
      caption: `Testimony from ${author}`,
      image: stills[source],
      videoUrl: video.kind === 'link' ? video.embedUrl : undefined,
      videoFile: video.kind === 'file' ? uploadedVideoUrl(id) : undefined,
    },
  };
};

export const TestimoniesSection = async () => {
  await connection();
  const testimonies = await testimonyStore.list();
  const published = testimonies.filter(isPublished).sort(byFeaturedThenNewest);

  return <TestimonyCarousel testimonies={published.map(toPublicTestimony)} />;
};
