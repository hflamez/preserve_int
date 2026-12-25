import { randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdir, rm, stat, writeFile } from 'node:fs/promises';
import { Readable } from 'node:stream';
import type { ReadableStream as NodeReadableStream } from 'node:stream/web';
import { resolveDataPath } from './dataDirectory';

const UPLOADS = 'uploads';

type ByteRange = { start: number; end: number };

/** Stores a file under a random name and returns that name. */
export const saveUpload = async (file: File, extension: string): Promise<string> => {
  const fileName = `${randomUUID()}.${extension}`;
  await mkdir(resolveDataPath(UPLOADS), { recursive: true });
  try {
    await writeFile(resolveDataPath(UPLOADS, fileName), Readable.fromWeb(file.stream() as NodeReadableStream));
  } catch (error) {
    await deleteUpload(fileName);
    throw error;
  }
  return fileName;
};

export const deleteUpload = (fileName: string): Promise<void> =>
  rm(resolveDataPath(UPLOADS, fileName), { force: true });

/** `null` when the header asks for something this file can't provide. */
const parseRange = (header: string, size: number): ByteRange | null => {
  const [, from = '', to = ''] = /^bytes=(\d*)-(\d*)$/.exec(header) ?? [];
  if (!from && !to) return null;
  const start = from ? Number(from) : Math.max(size - Number(to), 0);
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  return start <= end ? { start, end } : null;
};

/** Serves an upload with range support, which browsers need to seek (and Safari to play at all). */
export const createUploadResponse = async (
  fileName: string,
  contentType: string,
  rangeHeader: string | null,
): Promise<Response> => {
  const file = resolveDataPath(UPLOADS, fileName);
  const { size } = await stat(file);
  const range = rangeHeader ? parseRange(rangeHeader, size) : { start: 0, end: size - 1 };
  if (!range) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });

  const headers = new Headers({
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'private, no-cache',
    'Content-Length': String(range.end - range.start + 1),
    'Content-Type': contentType,
    'X-Content-Type-Options': 'nosniff',
  });
  if (rangeHeader) headers.set('Content-Range', `bytes ${range.start}-${range.end}/${size}`);

  const body = Readable.toWeb(createReadStream(file, range)) as ReadableStream;
  return new Response(body, { status: rangeHeader ? 206 : 200, headers });
};
