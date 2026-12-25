import Image, { type StaticImageData } from 'next/image';
import type { FC, ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import { SaltField } from '@/shared/motion/SaltField';
import { Container } from '@/shared/ui/Section';
import styles from './Hero.module.css';
import { HudGrid } from './HudGrid';

type HeroProps = {
  image: StaticImageData;
  imageAlt: string;
  height?: 'full' | 'tall' | 'auto';
  shade?: 'gradient' | 'solid';
  /** Pinned to the hero's top corner instead of flowing with the content. */
  corner?: ReactNode;
  children: ReactNode;
};

export const Hero: FC<HeroProps> = ({
  image,
  imageAlt,
  height = 'full',
  shade = 'gradient',
  corner,
  children,
}) => {
  return (
    <section data-tone="dark" className={cn(styles.hero, styles[height])}>
      <Image src={image} alt={imageAlt} fill preload sizes="100vw" className={cn(styles.image, 'ken')} />
      <div className={cn(styles.shade, styles[shade])} />
      <HudGrid />
      <SaltField />
      {corner}
      <Container className={styles.content}>{children}</Container>
    </section>
  );
};
