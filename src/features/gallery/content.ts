import { images } from '@/shared/config/images';
import type { Media } from '@/shared/ui/MediaDialog';

export type GalleryCategory = 'outreach' | 'training' | 'prayer' | 'video';

export type GalleryFilter = GalleryCategory | 'all';

export type GalleryItem = Media & {
  id: string;
  category: GalleryCategory;
  featured?: boolean;
  /** Extra line shown in the dashboard. */
  detail?: string;
  /** Added in the dashboard, so it can be removed there. */
  isAdded?: boolean;
};

export const isVideo = ({ category, videoUrl }: GalleryItem): boolean =>
  category === 'video' || videoUrl !== undefined;

export const galleryFilters: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'outreach', label: 'Outreaches' },
  { id: 'training', label: 'Trainings' },
  { id: 'prayer', label: 'Prayer & worship' },
  { id: 'video', label: 'Videos' },
];

/** Add a `videoUrl` (an embed URL) to play a video in the viewer; without one its still is shown. */
export const galleryItems: GalleryItem[] = [
  { id: 'street', caption: 'Street evangelism', category: 'outreach', image: images.street, featured: true },
  { id: 'worship', caption: 'Worship night', category: 'prayer', image: images.worship },
  { id: 'workshop', caption: 'Training workshop', category: 'training', image: images.training },
  { id: 'team', caption: 'Outreach team', category: 'outreach', image: images.outreach },
  { id: 'recap', caption: 'Event recap video', category: 'video', image: images.berlinGate },
  { id: 'prayer-walk', caption: 'City prayer walk', category: 'prayer', image: images.heroCity },
  { id: 'testimony', caption: 'Testimony video', category: 'video', image: images.testimony },
  { id: 'equipping', caption: 'Equipping session', category: 'training', image: images.training },
];
