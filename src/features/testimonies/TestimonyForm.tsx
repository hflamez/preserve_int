'use client';

import type { FC } from 'react';
import { testimonySources } from '@/core/testimonies/testimony';
import { CheckboxField } from '@/shared/forms/CheckboxField';
import { InputField, SelectField, TextareaField } from '@/shared/forms/Field';
import { FormShell } from '@/shared/forms/FormShell';
import { SubmissionSuccess } from '@/shared/forms/SubmissionSuccess';
import { useSubmission } from '@/shared/forms/useSubmission';
import { HONEYPOT_FIELD } from './content';
import { postTestimony } from './postTestimony';
import styles from './TestimonyForm.module.css';
import { VideoPicker } from './VideoPicker';

export const TestimonyForm: FC = () => {
  const { formRef, handleSubmit, reset, isPending, isSubmitted, errorMessage, fieldErrors } =
    useSubmission(postTestimony);

  if (isSubmitted) {
    return (
      <SubmissionSuccess
        title="Thank you for sharing"
        message="Your testimony is now with our team for review."
        resetLabel="Share another"
        onReset={reset}
      />
    );
  }

  return (
    <FormShell
      ref={formRef}
      onSubmit={handleSubmit}
      submitLabel="Submit testimony"
      isPending={isPending}
      errorMessage={errorMessage}
    >
      <InputField label="Name" name="name" autoComplete="name" required error={fieldErrors.name} />
      <InputField
        label="Email"
        hint="Only used to contact you. Never shown on the site."
        name="email"
        type="email"
        autoComplete="email"
        required
        error={fieldErrors.email}
      />
      <div className={styles.full}>
        <CheckboxField label="Post my testimony as anonymous" name="isAnonymous" />
      </div>
      <InputField label="City or country" name="place" error={fieldErrors.place} />
      <SelectField
        label="Where did God meet you?"
        name="source"
        options={testimonySources}
        placeholder="Choose one"
        required
        error={fieldErrors.source}
      />
      <TextareaField
        label="Your testimony"
        name="text"
        rows={6}
        placeholder="Tell us what happened and what changed."
        required
        error={fieldErrors.text}
      />
      <VideoPicker linkError={fieldErrors.videoLink} fileError={fieldErrors.videoFile} />
      <div className={styles.permission}>
        <CheckboxField
          label="I give Project Preserve Institute permission to share my testimony on its website and social media."
          name="hasPermission"
          required
          error={fieldErrors.hasPermission}
        />
      </div>
      <div className={styles.spamCheck}>
        <CheckboxField label="I’m not a robot" name="isHuman" required error={fieldErrors.isHuman} />
        <small>Spam check</small>
      </div>
      <div className="visually-hidden" aria-hidden="true">
        <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </div>
    </FormShell>
  );
};
