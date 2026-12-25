'use client';

import Image from 'next/image';
import { useState, type FC } from 'react';
import { cn } from '@/shared/lib/cn';
import { PlayIcon } from '@/shared/ui/icons';
import { MediaDialog } from '@/shared/ui/MediaDialog';
import { Section, Stack } from '@/shared/ui/Section';
import { galleryFilters, isVideo, type GalleryFilter, type GalleryItem } from './content';
import styles from './Gallery.module.css';

type GalleryProps = { items: GalleryItem[] };

const matches = (item: GalleryItem, filter: GalleryFilter): boolean =>
  filter === 'all' || item.category === filter || (filter === 'video' && isVideo(item));

export const Gallery: FC<GalleryProps> = ({ items }) => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [openItem, setOpenItem] = useState<GalleryItem | null>(null);

  const isUnfiltered = filter === 'all';
  const visibleItems = items.filter((item) => matches(item, filter));

  return (
    <Section>
      <Stack>
        <div role="group" aria-label="Filter gallery" className={styles.filters}>
          {galleryFilters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === filter}
              className={styles.filter}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              data-spot
              aria-label={`Open ${item.caption}`}
              className={cn(styles.item, isUnfiltered && item.featured && styles.wide)}
              onClick={() => setOpenItem(item)}
            >
              <Image src={item.image} alt="" fill sizes="(max-width: 640px) 100vw, 600px" className={styles.image} />
              {isVideo(item) && (
                <span className={styles.videoBadge}>
                  <PlayIcon />
                </span>
              )}
              <span className={styles.caption}>{item.caption}</span>
            </button>
          ))}
        </div>
      </Stack>
      {openItem && <MediaDialog media={openItem} onClose={() => setOpenItem(null)} />}
    </Section>
  );
};
