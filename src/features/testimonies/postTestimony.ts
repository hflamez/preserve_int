import type { SubmissionResult } from '@/core/submissions';

/** A route handler rather than a server action: actions cap the body far below a video's size. */
export const postTestimony = async (formData: FormData): Promise<SubmissionResult> => {
  const response = await fetch('/api/testimonies', { method: 'POST', body: formData });
  return response.json();
};
