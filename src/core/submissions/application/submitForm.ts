import type { ZodError, ZodType } from 'zod';
import type { FieldErrors, SubmissionKind, SubmissionResult } from '../domain/submission';
import type { SubmissionGateway } from '../domain/submissionGateway';

export type FormDefinition<Data = unknown> = {
  kind: SubmissionKind;
  schema: ZodType<Data>;
  /** Maps raw form data to the shape the schema expects. */
  read: (formData: FormData) => unknown;
};

const INVALID_MESSAGE = 'Please check the highlighted fields.';
const UNDELIVERED_MESSAGE =
  'We couldn’t send this right now. Please try again, or email us at the address below.';

const toFieldErrors = (error: ZodError): FieldErrors => {
  const fieldErrors: FieldErrors = {};
  for (const issue of error.issues) {
    fieldErrors[issue.path.join('.')] ??= issue.message;
  }
  return fieldErrors;
};

export const submitForm = async <Data>(
  definition: FormDefinition<Data>,
  formData: FormData,
  gateway: SubmissionGateway<Data>,
): Promise<SubmissionResult> => {
  const parsed = definition.schema.safeParse(definition.read(formData));
  if (!parsed.success) {
    return { status: 'error', message: INVALID_MESSAGE, fieldErrors: toFieldErrors(parsed.error) };
  }

  try {
    await gateway.deliver({
      kind: definition.kind,
      submittedAt: new Date().toISOString(),
      data: parsed.data,
    });
  } catch (error) {
    console.error(`Failed to deliver "${definition.kind}" submission`, error);
    return { status: 'error', message: UNDELIVERED_MESSAGE, fieldErrors: {} };
  }

  return { status: 'success' };
};
