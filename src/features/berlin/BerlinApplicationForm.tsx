'use client';

import type { FC } from 'react';
import { InputField } from '@/shared/forms/Field';
import { FormShell } from '@/shared/forms/FormShell';
import { SubmissionSuccess } from '@/shared/forms/SubmissionSuccess';
import { useSubmission } from '@/shared/forms/useSubmission';
import styles from './BerlinApplicationForm.module.css';
import { submitBerlinApplication } from './submitBerlinApplication';

export const BerlinApplicationForm: FC = () => {
  const { formRef, handleSubmit, isPending, isSubmitted, errorMessage, fieldErrors } =
    useSubmission(submitBerlinApplication);

  if (isSubmitted) {
    return (
      <SubmissionSuccess
        title="Application received"
        message="Thank you! We’ll be in touch about next steps for Project: Preserve Berlin."
      />
    );
  }

  return (
    <FormShell
      ref={formRef}
      onSubmit={handleSubmit}
      submitLabel="Submit application"
      isPending={isPending}
      errorMessage={errorMessage}
    >
      <InputField label="First name" name="firstName" autoComplete="given-name" required error={fieldErrors.firstName} />
      <InputField label="Last name" name="lastName" autoComplete="family-name" required error={fieldErrors.lastName} />
      <InputField label="Email" name="email" type="email" autoComplete="email" required error={fieldErrors.email} />
      <InputField label="Phone number" name="phone" type="tel" autoComplete="tel" required error={fieldErrors.phone} />
      <p className={styles.placeholder}>
        [Project: Preserve Berlin application questions go here once provided.]
      </p>
    </FormShell>
  );
};
