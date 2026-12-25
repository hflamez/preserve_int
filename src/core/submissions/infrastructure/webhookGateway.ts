import type { SubmissionGateway } from '../domain/submissionGateway';

const TIMEOUT_MS = 10_000;

export const createWebhookGateway = (url: string): SubmissionGateway => ({
  deliver: async (submission) => {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submission),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`Webhook responded with ${response.status}`);
  },
});
