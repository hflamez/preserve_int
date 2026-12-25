export type SubmissionKind = 'contact' | 'berlin-application' | 'serve-application' | 'testimony' | 'gallery-video';

export type Submission<Data = unknown> = {
  kind: SubmissionKind;
  submittedAt: string;
  data: Data;
};

/** Keyed by form field name, e.g. `email` or `motivations.creative`. */
export type FieldErrors = Partial<Record<string, string>>;

export type SubmissionResult =
  | { status: 'success' }
  | { status: 'error'; message: string; fieldErrors: FieldErrors };
