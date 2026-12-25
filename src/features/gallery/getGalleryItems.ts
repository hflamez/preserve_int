import type { StaticImageData } from 'next/image';
import { connection } from 'next/server';
import {
  galleryVideoCategoryLabels,
  type GalleryVideo,
  type GalleryVideoCategory,
} from '@/core/gallery/galleryVideo';
import { galleryVideoStore } from '@/core/gallery/galleryVideoStore';
import { galleryVideoStills } from '@/shared/config/images';
import { galleryItems, type GalleryCategory, type GalleryItem } from './content';

const filterCategories: Record<GalleryVideoCategory, GalleryCategory> = {
  outreach: 'outreach',
  training: 'training',
  prayer: 'prayer',
  'project-preserve': 'outreach',
};

const toGalleryItem = ({ id, title, category, event, embedUrl }: GalleryVideo): GalleryItem => {
  const image: StaticImageData = galleryVideoStills[category];
  return {
    id,
    caption: title,
    category: filterCategories[category],
    detail: [galleryVideoCategoryLabels[category], event].filter(Boolean).join(' · '),
    image,
    videoUrl: embedUrl,
    isAdded: true,
  };
};

/** The built-in items, followed by the videos added in the dashboard, oldest first. */
export const getGalleryItems = async (): Promise<GalleryItem[]> => {
  await connection();
  const videos = await galleryVideoStore.list();
  videos.sort((a, b) => a.addedAt.localeCompare(b.addedAt));
  return [...galleryItems, ...videos.map(toGalleryItem)];
};
