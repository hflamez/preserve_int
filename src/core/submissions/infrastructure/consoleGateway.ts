import type { SubmissionGateway } from '../domain/submissionGateway';

/** Development only: prints submissions instead of sending them. */
export const consoleGateway: SubmissionGateway = {
  deliver: async (submission) => {
    console.info('[submission not sent: FORM_WEBHOOK_URL is unset]', JSON.stringify(submission, null, 2));
  },
};
