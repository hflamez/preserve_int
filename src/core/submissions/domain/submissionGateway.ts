import type { Submission } from './submission';

/** Port: anything that can deliver a submission to the ministry team. Rejects if delivery fails. */
export type SubmissionGateway<Data = unknown> = {
  deliver: (submission: Submission<Data>) => Promise<void>;
};
