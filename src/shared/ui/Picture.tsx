import Image, { type StaticImageData } from 'next/image';
import type { FC } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Picture.module.css';
import { Tag } from './Typography';

type PictureProps = {
  src: StaticImageData;
  alt: string;
  /** Give either a minimum pixel height or a CSS aspect ratio, e.g. "4 / 5". */
  minHeight?: number;
  ratio?: string;
  badge?: string;
  sizes?: string;
  className?: string;
};

const HALF_WIDTH = '(max-width: 960px) 100vw, 50vw';

export const Picture: FC<PictureProps> = ({
  src,
  alt,
  minHeight,
  ratio,
  badge,
  sizes = HALF_WIDTH,
  className,
}) => {
  return (
    <div className={cn(styles.picture, className)} style={{ minHeight, aspectRatio: ratio }}>
      <Image src={src} alt={alt} fill sizes={sizes} className={styles.image} />
      {badge && <Tag className={styles.badge}>{badge}</Tag>}
    </div>
  );
};
