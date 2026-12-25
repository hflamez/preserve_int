const YOUTUBE_HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com'];
const YOUTUBE_ID = /^[\w-]{6,}$/;
const YOUTUBE_PATH = /^\/(?:shorts|live|embed)\/([\w-]+)/;
const DRIVE_FILE_PATH = /^\/file\/d\/([\w-]+)/;

const parseLink = (link: string): URL | null => {
  const text = link.trim();
  const address = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  return URL.canParse(address) ? new URL(address) : null;
};

const findYouTubeId = ({ hostname, pathname, searchParams }: URL): string | null | undefined => {
  if (hostname === 'youtu.be') return pathname.slice(1);
  if (!YOUTUBE_HOSTS.includes(hostname)) return null;
  return pathname === '/watch' ? searchParams.get('v') : YOUTUBE_PATH.exec(pathname)?.[1];
};

/** Turns a YouTube page link into its player URL, or `null` if it isn't one. */
export const toYouTubeEmbedUrl = (link: string): string | null => {
  const url = parseLink(link);
  const id = url && findYouTubeId(url);
  return id && YOUTUBE_ID.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
};

const toDriveEmbedUrl = (link: string): string | null => {
  const url = parseLink(link);
  if (url?.hostname !== 'drive.google.com') return null;
  const id = DRIVE_FILE_PATH.exec(url.pathname)?.[1] ?? url.searchParams.get('id');
  return id && /^[\w-]+$/.test(id) ? `https://drive.google.com/file/d/${id}/preview` : null;
};

/** Accepts YouTube and Google Drive links. */
export const toVideoEmbedUrl = (link: string): string | null =>
  toYouTubeEmbedUrl(link) ?? toDriveEmbedUrl(link);
