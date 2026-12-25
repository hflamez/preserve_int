import { randomUUID } from 'node:crypto';
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { resolveDataPath } from './dataDirectory';

type StoredRecord = { id: string };

export type RecordStore<Item extends StoredRecord> = {
  list: () => Promise<Item[]>;
  find: (id: string) => Promise<Item | null>;
  save: (item: Item) => Promise<void>;
  remove: (id: string) => Promise<void>;
};

const SAFE_ID = /^[\w-]+$/;

const isMissing = (error: unknown): boolean =>
  error instanceof Error && 'code' in error && error.code === 'ENOENT';

/**
 * Keeps each record in its own JSON file, so saving one never risks the others.
 * `samples` fill an empty store in development only.
 */
export const createRecordStore = <Item extends StoredRecord>(
  name: string,
  samples: () => Item[] = () => [],
): RecordStore<Item> => {
  const fileOf = (id: string): string => {
    if (!SAFE_ID.test(id)) throw new Error(`Invalid record id: ${id}`);
    return resolveDataPath(name, `${id}.json`);
  };

  const save = async (item: Item) => {
    const file = fileOf(item.id);
    const draft = `${file}.${randomUUID()}.tmp`;
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(draft, JSON.stringify(item, null, 2));
    await rename(draft, file);
  };

  const find = async (id: string): Promise<Item | null> => {
    if (!SAFE_ID.test(id)) return null;
    try {
      return JSON.parse(await readFile(fileOf(id), 'utf8'));
    } catch (error) {
      if (isMissing(error)) return null;
      throw error;
    }
  };

  const list = async (): Promise<Item[]> => {
    try {
      const files = await readdir(resolveDataPath(name));
      const ids = files.filter((file) => file.endsWith('.json')).map((file) => path.basename(file, '.json'));
      const items = await Promise.all(ids.map(find));
      return items.filter((item) => item !== null);
    } catch (error) {
      if (!isMissing(error)) throw error;
      if (process.env.NODE_ENV === 'production') return [];
      const items = samples();
      await Promise.all(items.map(save));
      return items;
    }
  };

  return { list, find, save, remove: (id) => rm(fileOf(id), { force: true }) };
};
