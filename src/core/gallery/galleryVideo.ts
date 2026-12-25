export const galleryVideoCategories = ['outreach', 'training', 'prayer', 'project-preserve'] as const;
export type GalleryVideoCategory = (typeof galleryVideoCategories)[number];

export const galleryVideoCategoryLabels: Record<GalleryVideoCategory, string> = {
  outreach: 'Outreach',
  training: 'Training',
  prayer: 'Prayer & worship',
  'project-preserve': 'Project Preserve',
};

export type GalleryVideo = {
  id: string;
  title: string;
  category: GalleryVideoCategory;
  event: string;
  embedUrl: string;
  addedAt: string;
};
