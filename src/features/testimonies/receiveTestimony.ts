import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import {
  emailAddress,
  optionalText,
  readText,
  readTexts,
  requiredLongText,
  requiredText,
  submitForm,
  type FormDefinition,
  type SubmissionGateway,
  type SubmissionResult,
} from '@/core/submissions';
import { deleteUpload, saveUpload } from '@/core/storage/uploads';
import {
  MAX_VIDEO_BYTES,
  MAX_VIDEO_MB,
  testimonySources,
  videoExtensions,
  type TestimonyVideo,
} from '@/core/testimonies/testimony';
import { testimonyStore } from '@/core/testimonies/testimonyStore';
import { toVideoEmbedUrl } from '@/core/video/videoLink';
import { HONEYPOT_FIELD } from './content';

const FILE_MESSAGE = 'Choose an MP4 or MOV file, or pick “No video”.';
const SIZE_MESSAGE = `Choose a file under ${MAX_VIDEO_MB} MB.`;

/** Room for the text fields that travel with the video. */
const MAX_BODY_BYTES = MAX_VIDEO_BYTES + 1024 * 1024;

const schema = z.object({
  name: requiredText('Enter your name.'),
  email: emailAddress(),
  isAnonymous: z.boolean(),
  place: optionalText(),
  source: z.enum(testimonySources, 'Choose where God met you.'),
  text: requiredLongText('Tell us your testimony.'),
  videoLink: z
    .string()
    .refine((link) => toVideoEmbedUrl(link) !== null, 'Paste a YouTube or Google Drive link, or pick “No video”.')
    .nullable(),
  videoFile: z
    .instanceof(File, { error: FILE_MESSAGE })
    .refine(({ size, type }) => size > 0 && videoExtensions.has(type), FILE_MESSAGE)
    .refine(({ size }) => size <= MAX_VIDEO_BYTES, SIZE_MESSAGE)
    .nullable(),
  hasPermission: z.literal(true, 'Please give permission so we can share your testimony.'),
  isHuman: z.literal(true, 'Please confirm you’re not a robot.'),
});

type TestimonyInput = z.infer<typeof schema>;

const testimonyForm: FormDefinition<TestimonyInput> = {
  kind: 'testimony',
  schema,
  read: (formData) => {
    const videoMode = readText(formData, 'videoMode');
    return {
      ...readTexts(formData, ['name', 'email', 'place', 'source', 'text']),
      isAnonymous: formData.has('isAnonymous'),
      videoLink: videoMode === 'link' ? readText(formData, 'videoLink') : null,
      videoFile: videoMode === 'upload' ? formData.get('videoFile') ?? '' : null,
      hasPermission: formData.has('hasPermission'),
      isHuman: formData.has('isHuman'),
    };
  },
};

const storeVideo = async ({ videoLink, videoFile }: TestimonyInput): Promise<TestimonyVideo | null> => {
  if (videoFile) {
    const fileName = await saveUpload(videoFile, videoExtensions.get(videoFile.type) ?? 'mp4');
    return { kind: 'file', fileName, originalName: videoFile.name, contentType: videoFile.type };
  }
  const embedUrl = videoLink && toVideoEmbedUrl(videoLink);
  return embedUrl ? { kind: 'link', url: videoLink, embedUrl } : null;
};

/** Delivers to the review queue in the admin dashboard. */
const reviewQueue: SubmissionGateway<TestimonyInput> = {
  deliver: async ({ data, submittedAt }) => {
    const video = await storeVideo(data);
    try {
      await testimonyStore.save({
        id: randomUUID(),
        name: data.name,
        email: data.email,
        isAnonymous: data.isAnonymous,
        place: data.place,
        source: data.source,
        text: data.text,
        video,
        hasPermission: data.hasPermission,
        status: 'pending',
        submittedAt,
        isUnread: true,
      });
    } catch (error) {
      if (video?.kind === 'file') await deleteUpload(video.fileName);
      throw error;
    }
  },
};

export const receiveTestimony = async (request: Request): Promise<SubmissionResult> => {
  // Checked first, so an oversized upload is refused before it is read into memory.
  const bodySize = Number(request.headers.get('content-length') ?? Infinity);
  if (bodySize > MAX_BODY_BYTES) {
    return { status: 'error', message: SIZE_MESSAGE, fieldErrors: { videoFile: SIZE_MESSAGE } };
  }

  const formData = await request.formData();
  if (readText(formData, HONEYPOT_FIELD)) return { status: 'success' };
  return submitForm(testimonyForm, formData, reviewQueue);
};
