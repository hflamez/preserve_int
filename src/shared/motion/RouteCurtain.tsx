'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type AnimationEvent, type FC } from 'react';
import { prefersReducedMotion } from '@/shared/lib/media';
import styles from './RouteCurtain.module.css';

type Transition = { from: string; href: string };

const findPageLink = (event: MouseEvent): HTMLAnchorElement | null => {
  const isPlainClick =
    event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  if (!isPlainClick || !(event.target instanceof Element)) return null;

  const link = event.target.closest('a');
  if (!link || link.target || link.origin !== location.origin || 'instant' in link.dataset) return null;
  return link.pathname === location.pathname ? null : link;
};

/**
 * Sweeps a curtain over the page, navigates once it is covered, then lifts it on the new page.
 * Add `data-instant` to a link to skip the transition.
 */
export const RouteCurtain: FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [transition, setTransition] = useState<Transition | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    // Capture phase: runs before next/link, which then leaves the prevented click alone.
    const handleClick = (event: MouseEvent) => {
      const link = findPageLink(event);
      if (!link) return;
      event.preventDefault();
      setTransition({ from: location.pathname, href: link.pathname + link.search + link.hash });
    };

    document.addEventListener('click', handleClick, { capture: true });
    return () => document.removeEventListener('click', handleClick, { capture: true });
  }, []);

  if (!transition) return null;

  const isCovering = transition.from === pathname;

  const handleAnimationEnd = (event: AnimationEvent) => {
    if (event.pseudoElement) return;
    if (isCovering) router.push(transition.href);
    else setTransition(null);
  };

  return (
    <div
      aria-hidden="true"
      className={`${styles.curtain} ${isCovering ? styles.cover : styles.uncover}`}
      onAnimationEnd={handleAnimationEnd}
    />
  );
};
