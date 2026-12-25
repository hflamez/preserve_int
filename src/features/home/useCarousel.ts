'use client';

import { useRef, useState, type KeyboardEvent } from 'react';

const ARROW_STEPS: Partial<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };

/** Distance between the start of one slide and the next, gap included. */
const measureStride = (track: HTMLElement): number => {
  const [first, second] = track.children;
  if (!first || !second) return track.clientWidth;
  return second.getBoundingClientRect().left - first.getBoundingClientRect().left;
};

/** Drives a native scroll-snap track, so touch and trackpad scrolling keep working. */
export const useCarousel = () => {
  const trackRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const move = (steps: number) => {
    const track = trackRef.current;
    track?.scrollBy({ left: steps * measureStride(track), behavior: 'smooth' });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (track) setActiveIndex(Math.round(track.scrollLeft / measureStride(track)));
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    const steps = ARROW_STEPS[event.key];
    if (!steps) return;
    event.preventDefault();
    move(steps);
  };

  return {
    activeIndex,
    showPrevious: () => move(-1),
    showNext: () => move(1),
    trackProps: { ref: trackRef, onScroll: handleScroll, onKeyDown: handleKeyDown },
  };
};
