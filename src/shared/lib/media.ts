export const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const hasFinePointer = (): boolean => matchMedia('(hover: hover) and (pointer: fine)').matches;
