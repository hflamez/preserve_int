import { createRecordStore } from '../storage/recordStore';
import type { GalleryVideo } from './galleryVideo';

/** Server only. Videos added in the dashboard; the built-in items live in the gallery feature. */
export const galleryVideoStore = createRecordStore<GalleryVideo>('gallery-videos');
