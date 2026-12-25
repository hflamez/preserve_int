'use client';

import { useEffect, useRef, type FC } from 'react';
import styles from './SiteHeader.module.css';

export const ScrollProgress: FC = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - innerHeight;
      const progress = scrollable > 0 ? scrollY / scrollable : 0;
      barRef.current?.style.setProperty('transform', `scaleX(${progress})`);
    };
    addEventListener('scroll', updateProgress, { passive: true });
    return () => removeEventListener('scroll', updateProgress);
  }, []);

  return <div ref={barRef} className={styles.progress} aria-hidden="true" />;
};
