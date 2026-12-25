'use client';

import { useEffect, useRef, type FC } from 'react';
import { prefersReducedMotion } from '@/shared/lib/media';
import { createSaltSimulation } from './saltSimulation';
import styles from './SaltField.module.css';

const FRAME_INTERVAL_MS = 30;
const MAX_PIXEL_RATIO = 2;

/** Ambient particles filling the parent element. Pauses while off screen. */
export const SaltField: FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !host || !context || prefersReducedMotion()) return;

    const simulation = createSaltSimulation(context);
    let frameId = 0;
    let lastFrameAt = 0;

    const renderFrame = (now: number) => {
      frameId = requestAnimationFrame(renderFrame);
      if (now - lastFrameAt < FRAME_INTERVAL_MS) return;
      lastFrameAt = now;
      simulation.step();
    };

    const resizeObserver = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = host;
      const pixelRatio = Math.min(devicePixelRatio, MAX_PIXEL_RATIO);
      canvas.width = clientWidth * pixelRatio;
      canvas.height = clientHeight * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      simulation.resize(clientWidth, clientHeight);
    });

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frameId);
      if (entry?.isIntersecting) frameId = requestAnimationFrame(renderFrame);
    });

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      simulation.movePointer(event.clientX - bounds.left, event.clientY - bounds.top);
    };

    resizeObserver.observe(host);
    visibilityObserver.observe(host);
    host.addEventListener('pointermove', handlePointerMove);
    host.addEventListener('pointerleave', simulation.clearPointer);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      host.removeEventListener('pointermove', handlePointerMove);
      host.removeEventListener('pointerleave', simulation.clearPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
};
