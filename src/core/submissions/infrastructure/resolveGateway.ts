import type { SubmissionGateway } from '../domain/submissionGateway';
import { consoleGateway } from './consoleGateway';
import { createWebhookGateway } from './webhookGateway';

/** Fails loudly in production, so visitors are never told an undelivered form was received. */
const unconfiguredGateway: SubmissionGateway = {
  deliver: async () => {
    throw new Error('FORM_WEBHOOK_URL is not set');
  },
};

export const resolveGateway = (): SubmissionGateway => {
  const webhookUrl = process.env.FORM_WEBHOOK_URL;
  if (webhookUrl) return createWebhookGateway(webhookUrl);
  return process.env.NODE_ENV === 'production' ? unconfiguredGateway : consoleGateway;
};
