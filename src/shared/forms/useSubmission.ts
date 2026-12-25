'use client';

import { useEffect, useRef, useState, useTransition, type FormEvent } from 'react';
import type { FieldErrors, SubmissionResult } from '@/core/submissions';

export type SubmitAction = (formData: FormData) => Promise<SubmissionResult>;

const NO_ERRORS: FieldErrors = {};

const CONNECTION_ERROR: SubmissionResult = {
  status: 'error',
  message: 'We couldn’t reach the server. Check your connection and try again.',
  fieldErrors: NO_ERRORS,
};

/** Runs a form's server action while keeping what the visitor typed if it fails. */
export const useSubmission = (action: SubmitAction) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (result?.status !== 'error') return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [result]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const nextResult = await action(formData).catch(() => CONNECTION_ERROR);
      setResult(nextResult);
    });
  };

  const error = result?.status === 'error' ? result : null;

  return {
    formRef,
    handleSubmit,
    reset: () => setResult(null),
    isPending,
    isSubmitted: result?.status === 'success',
    errorMessage: error?.message,
    fieldErrors: error?.fieldErrors ?? NO_ERRORS,
  };
};
