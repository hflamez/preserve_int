'use client';

import { useEffect, type FC } from 'react';
import { hasFinePointer, prefersReducedMotion } from '@/shared/lib/media';

const TILT_X_DEG = 5;
const TILT_Y_DEG = 6;
const MAGNET_X = 0.18;
const MAGNET_Y = 0.25;

const closest = (event: PointerEvent, selector: string): HTMLElement | null =>
  event.target instanceof Element ? event.target.closest<HTMLElement>(selector) : null;

const moveSpotlight = (event: PointerEvent) => {
  const element = closest(event, '[data-spot]');
  if (!element) return;
  const bounds = element.getBoundingClientRect();
  element.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
  element.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
};

const tiltCard = (event: PointerEvent) => {
  const element = closest(event, '[data-lift]');
  if (!element) return;
  const bounds = element.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  element.style.transform = `perspective(900px) rotateX(${-y * TILT_X_DEG}deg) rotateY(${x * TILT_Y_DEG}deg) translateY(-6px)`;
};

const pullButton = (event: PointerEvent) => {
  const element = closest(event, '[data-magnetic]');
  if (!element) return;
  const bounds = element.getBoundingClientRect();
  element.style.setProperty('--magnet-x', `${(event.clientX - bounds.left - bounds.width / 2) * MAGNET_X}px`);
  element.style.setProperty('--magnet-y', `${(event.clientY - bounds.top - bounds.height / 2) * MAGNET_Y}px`);
};

const handlePointerMove = (event: PointerEvent) => {
  moveSpotlight(event);
  tiltCard(event);
  pullButton(event);
};

const handlePointerOut = (event: PointerEvent) => {
  const hasLeft = (element: HTMLElement) =>
    !(event.relatedTarget instanceof Node && element.contains(event.relatedTarget));

  const card = closest(event, '[data-lift]');
  if (card && hasLeft(card)) card.style.transform = '';

  const button = closest(event, '[data-magnetic]');
  if (button && hasLeft(button)) {
    button.style.removeProperty('--magnet-x');
    button.style.removeProperty('--magnet-y');
  }
};

/** One delegated listener drives every [data-spot], [data-lift] and [data-magnetic] element. */
export const PointerEffects: FC = () => {
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerout', handlePointerOut);
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerout', handlePointerOut);
    };
  }, []);

  return null;
};
