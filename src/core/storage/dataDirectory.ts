import path from 'node:path';

/** Where submissions and uploads are kept. Must be a persistent disk in production. */
export const resolveDataPath = (...segments: string[]): string => {
  const root = process.env.DATA_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), '.data');
  return path.join(/* turbopackIgnore: true */ root, ...segments);
};
