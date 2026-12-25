type Grain = { x: number; y: number; radius: number; velocityX: number; velocityY: number; phase: number };

export type SaltSimulation = {
  resize: (width: number, height: number) => void;
  movePointer: (x: number, y: number) => void;
  clearPointer: () => void;
  step: () => void;
};

const MAX_GRAINS = 140;
const AREA_PER_GRAIN = 9000;
const LINK_DISTANCE_SQ = 9000;
const REPEL_DISTANCE_SQ = 14000;
const REPEL_STRENGTH = 1.6;
const EDGE = 10;
const FULL_CIRCLE = Math.PI * 2;

const createGrain = (width: number, height: number): Grain => ({
  x: Math.random() * width,
  y: Math.random() * height,
  radius: 0.6 + Math.random() * 1.8,
  velocityX: (Math.random() - 0.5) * 0.15,
  velocityY: -(0.12 + Math.random() * 0.35),
  phase: Math.random() * FULL_CIRCLE,
});

/** Drifting salt grains that link to their neighbours and shy away from the pointer. */
export const createSaltSimulation = (context: CanvasRenderingContext2D): SaltSimulation => {
  let width = 0;
  let height = 0;
  let grains: Grain[] = [];
  let pointer: { x: number; y: number } | null = null;

  const repel = (grain: Grain) => {
    if (!pointer) return;
    const dx = grain.x - pointer.x;
    const dy = grain.y - pointer.y;
    const distanceSq = dx * dx + dy * dy;
    if (distanceSq >= REPEL_DISTANCE_SQ) return;
    const push = ((REPEL_DISTANCE_SQ - distanceSq) / REPEL_DISTANCE_SQ) * REPEL_STRENGTH;
    const distance = Math.sqrt(distanceSq + 1);
    grain.x += (dx / distance) * push;
    grain.y += (dy / distance) * push;
  };

  const wrapAroundEdges = (grain: Grain) => {
    if (grain.y < -EDGE) {
      grain.y = height + EDGE;
      grain.x = Math.random() * width;
    }
    if (grain.x < -EDGE) grain.x = width + EDGE;
    else if (grain.x > width + EDGE) grain.x = -EDGE;
  };

  const moveGrains = () => {
    for (const grain of grains) {
      repel(grain);
      grain.x += grain.velocityX;
      grain.y += grain.velocityY;
      grain.phase += 0.05;
      wrapAroundEdges(grain);
    }
  };

  const drawLinks = () => {
    context.lineWidth = 0.6;
    grains.forEach((from, index) => {
      for (const to of grains.slice(index + 1)) {
        const dx = from.x - to.x;
        const dy = from.y - to.y;
        const distanceSq = dx * dx + dy * dy;
        if (distanceSq >= LINK_DISTANCE_SQ) continue;
        context.strokeStyle = `rgba(194,137,86,${(1 - distanceSq / LINK_DISTANCE_SQ) * 0.28})`;
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(to.x, to.y);
        context.stroke();
      }
    });
  };

  const drawGrains = () => {
    context.shadowColor = 'rgba(214,160,100,.9)';
    context.shadowBlur = 8;
    for (const grain of grains) {
      context.fillStyle = `rgba(250,232,200,${0.45 + Math.sin(grain.phase) * 0.35})`;
      context.beginPath();
      context.arc(grain.x, grain.y, grain.radius, 0, FULL_CIRCLE);
      context.fill();
    }
    context.shadowBlur = 0;
  };

  return {
    resize: (nextWidth, nextHeight) => {
      width = nextWidth;
      height = nextHeight;
      const count = Math.round(Math.min(MAX_GRAINS, (width * height) / AREA_PER_GRAIN));
      grains = Array.from({ length: count }, () => createGrain(width, height));
    },
    movePointer: (x, y) => {
      pointer = { x, y };
    },
    clearPointer: () => {
      pointer = null;
    },
    step: () => {
      moveGrains();
      context.clearRect(0, 0, width, height);
      drawLinks();
      drawGrains();
    },
  };
};
