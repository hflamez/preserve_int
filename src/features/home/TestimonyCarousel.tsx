'use client';

import { useState, type FC } from 'react';
import { routes } from '@/shared/config/routes';
import { cn } from '@/shared/lib/cn';
import { ButtonLink } from '@/shared/ui/Button';
import { IconButton } from '@/shared/ui/IconButton';
import { ChevronLeftIcon, ChevronRightIcon } from '@/shared/ui/icons';
import { MediaDialog, type Media } from '@/shared/ui/MediaDialog';
import { Section, Stack } from '@/shared/ui/Section';
import { Lead, SectionHeading } from '@/shared/ui/Typography';
import { TestimonyCard } from './TestimonyCard';
import styles from './TestimonyCarousel.module.css';
import { useCarousel } from './useCarousel';

export type PublicTestimony = {
  id: string;
  quote: string;
  author: string;
  context: string;
  isFeatured: boolean;
  /** `null` for written testimonies. */
  media: Media | null;
};

type TestimonyCarouselProps = { testimonies: PublicTestimony[] };

export const TestimonyCarousel: FC<TestimonyCarouselProps> = ({ testimonies }) => {
  const { activeIndex, showPrevious, showNext, trackProps } = useCarousel();
  const [openMedia, setOpenMedia] = useState<Media | null>(null);
  const isEmpty = testimonies.length === 0;

  return (
    <Section background="forest" id="testimonies">
      <Stack>
        <div className={styles.header}>
          <SectionHeading eyebrow="Testimonies" title="Lives preserved" />
          {!isEmpty && (
            <div className={styles.controls}>
              <div className={styles.dots} aria-hidden="true">
                {testimonies.map(({ id }, index) => (
                  <span key={id} className={cn(styles.dot, index === activeIndex && styles.active)} />
                ))}
              </div>
              <IconButton label="Previous testimony" onClick={showPrevious}>
                <ChevronLeftIcon />
              </IconButton>
              <IconButton label="Next testimony" onClick={showNext}>
                <ChevronRightIcon />
              </IconButton>
            </div>
          )}
        </div>
        {isEmpty ? (
          <Lead>No testimonies yet.</Lead>
        ) : (
          <ul {...trackProps} tabIndex={0} aria-label="Testimonies, scroll sideways" className={styles.track}>
            {testimonies.map((testimony) => (
              <TestimonyCard
                key={testimony.id}
                testimony={testimony}
                onPlay={() => setOpenMedia(testimony.media)}
              />
            ))}
          </ul>
        )}
        <div className={styles.footer}>
          <p className={styles.caption}>
            Approved testimonies appear here automatically. Featured ones come first, then the newest.
          </p>
          <ButtonLink href={routes.shareTestimony} variant="gold">
            Share your testimony
          </ButtonLink>
        </div>
      </Stack>
      {openMedia && <MediaDialog media={openMedia} onClose={() => setOpenMedia(null)} />}
    </Section>
  );
};
