'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState, useTransition, type FC } from 'react';
import { PlayIcon } from '@/shared/ui/icons';
import { AddVideoForm } from './AddVideoForm';
import { removeGalleryVideo } from './galleryActions';
import styles from './GalleryManager.module.css';

type ManagedItem = {
  id: string;
  caption: string;
  image: StaticImageData;
  category: string;
  detail?: string;
  videoUrl?: string;
  isAdded?: boolean;
};

type GalleryManagerProps = { items: ManagedItem[] };

const categoryLabels: Partial<Record<string, string>> = {
  outreach: 'Outreach',
  training: 'Training',
  prayer: 'Prayer & worship',
  video: 'Video',
};

export const GalleryManager: FC<GalleryManagerProps> = ({ items }) => {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState('');

  const remove = ({ id, caption }: ManagedItem) => {
    if (!confirm(`Remove “${caption}” from the gallery?`)) return;
    startTransition(async () => {
      try {
        await removeGalleryVideo(id);
        setError('');
      } catch {
        setError(`“${caption}” wasn’t removed. Check your connection and try again.`);
      }
    });
  };

  return (
    <>
      <h1 className={styles.title}>Gallery &amp; videos</h1>
      <div className={styles.columns}>
        <AddVideoForm />
        <section className={styles.current}>
          <h2 className={styles.subtitle}>On the website now</h2>
          <p role="alert" className={styles.error}>
            {error}
          </p>
          <ul className={styles.grid}>
            {items.toReversed().map((item) => (
              <li key={item.id} className={styles.item}>
                <div className={styles.still}>
                  <Image src={item.image} alt="" fill sizes="300px" />
                  {(item.videoUrl || item.category === 'video') && (
                    <span className={styles.badge}>
                      <PlayIcon size={12} />
                    </span>
                  )}
                </div>
                <div className={styles.caption}>
                  {item.caption}
                  <span>{item.detail ?? categoryLabels[item.category]}</span>
                  {item.isAdded && (
                    <button type="button" disabled={isPending} onClick={() => remove(item)}>
                      Remove
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
};
