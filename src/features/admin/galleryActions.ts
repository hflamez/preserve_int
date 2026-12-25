'use server';

import { randomUUID } from 'node:crypto';
import { refresh } from 'next/cache';
import { z } from 'zod';
import { galleryVideoCategories } from '@/core/gallery/galleryVideo';
import { galleryVideoStore } from '@/core/gallery/galleryVideoStore';
import { optionalText, readTexts, requiredText, submitForm, type SubmissionResult } from '@/core/submissions';
import { toYouTubeEmbedUrl } from '@/core/video/videoLink';
import { requireAdmin } from './session';

const schema = z.object({
  title: requiredText('Enter a title.'),
  category: z.enum(galleryVideoCategories, 'Choose a category.'),
  event: optionalText(),
  embedUrl: z.string('Paste a YouTube link (youtube.com or youtu.be).'),
});

const readVideo = (formData: FormData) => {
  const { url = '', ...fields } = readTexts(formData, ['title', 'category', 'event', 'url']);
  return { ...fields, embedUrl: toYouTubeEmbedUrl(url) };
};

export const addGalleryVideo = async (formData: FormData): Promise<SubmissionResult> => {
  await requireAdmin();
  const result = await submitForm({ kind: 'gallery-video', schema, read: readVideo }, formData, {
    deliver: ({ data, submittedAt }) =>
      galleryVideoStore.save({ ...data, id: randomUUID(), addedAt: submittedAt }),
  });
  if (result.status === 'success') refresh();
  return result;
};

export const removeGalleryVideo = async (id: string): Promise<void> => {
  await requireAdmin();
  await galleryVideoStore.remove(z.string().parse(id));
  refresh();
};
