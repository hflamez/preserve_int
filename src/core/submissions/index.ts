export type { FieldErrors, SubmissionResult } from './domain/submission';
export type { SubmissionGateway } from './domain/submissionGateway';
export * from './domain/fields';
export { submitForm, type FormDefinition } from './application/submitForm';
export { readText, readTexts } from './application/readFormData';
export { resolveGateway } from './infrastructure/resolveGateway';
