'use client';

import type { FC } from 'react';
import { InputField, SelectField, TextareaField } from '@/shared/forms/Field';
import { FormShell } from '@/shared/forms/FormShell';
import { SubmissionSuccess } from '@/shared/forms/SubmissionSuccess';
import { useSubmission } from '@/shared/forms/useSubmission';
import { contactTopics } from './content';
import { submitContactMessage } from './submitContactMessage';

export const ContactForm: FC = () => {
  const { formRef, handleSubmit, reset, isPending, isSubmitted, errorMessage, fieldErrors } =
    useSubmission(submitContactMessage);

  if (isSubmitted) {
    return (
      <SubmissionSuccess
        title="Message sent"
        message="Thank you for reaching out. A team member will get back to you soon."
        resetLabel="Send another"
        onReset={reset}
      />
    );
  }

  return (
    <FormShell
      ref={formRef}
      onSubmit={handleSubmit}
      submitLabel="Send message"
      isPending={isPending}
      errorMessage={errorMessage}
    >
      <InputField label="Name" name="name" autoComplete="name" required error={fieldErrors.name} />
      <InputField label="Email" name="email" type="email" autoComplete="email" required error={fieldErrors.email} />
      <SelectField label="Topic" name="topic" options={contactTopics} full error={fieldErrors.topic} />
      <TextareaField label="Message" name="message" rows={6} required error={fieldErrors.message} />
    </FormShell>
  );
};
