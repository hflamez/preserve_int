'use client';

import type { FC } from 'react';
import { InputField, SelectField, TextareaField } from '@/shared/forms/Field';
import { FormShell } from '@/shared/forms/FormShell';
import { SubmissionSuccess } from '@/shared/forms/SubmissionSuccess';
import { useSubmission } from '@/shared/forms/useSubmission';
import { Heading } from '@/shared/ui/Typography';
import { CharacterStatement } from './CharacterStatement';
import { countries } from './countries';
import { RolePicker } from './RolePicker';
import styles from './ServeApplicationForm.module.css';
import { submitServeApplication } from './submitServeApplication';

export const ServeApplicationForm: FC = () => {
  const { formRef, handleSubmit, reset, isPending, isSubmitted, errorMessage, fieldErrors } =
    useSubmission(submitServeApplication);

  if (isSubmitted) {
    return (
      <SubmissionSuccess
        title="Application received"
        message="Thank you for your heart to serve. A member of our team will be in touch."
        resetLabel="Back to the form"
        onReset={reset}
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
      <div className={styles.intro}>
        <Heading size="compact">Apply to serve</Heading>
        <p>Fields marked * are required.</p>
      </div>
      <InputField label="First name" name="firstName" autoComplete="given-name" required error={fieldErrors.firstName} />
      <InputField label="Last name" name="lastName" autoComplete="family-name" required error={fieldErrors.lastName} />
      <InputField label="Email" name="email" type="email" autoComplete="email" required error={fieldErrors.email} />
      <InputField label="Phone number" name="phone" type="tel" autoComplete="tel" required error={fieldErrors.phone} />
      <InputField label="City" name="city" autoComplete="address-level2" required error={fieldErrors.city} />
      <InputField label="State" name="state" autoComplete="address-level1" error={fieldErrors.state} />
      <SelectField
        label="Country"
        name="country"
        autoComplete="country-name"
        options={countries}
        placeholder="Select a country"
        required
        error={fieldErrors.country}
      />
      <InputField label="Age" name="age" type="number" inputMode="numeric" required error={fieldErrors.age} />
      <InputField
        label="Do you attend a local church? If so, please list it below."
        name="church"
        full
        error={fieldErrors.church}
      />
      <TextareaField
        label="Social media handles"
        hint="Instagram, X (Twitter), LinkedIn, YouTube, TikTok, Facebook, etc."
        name="socialHandles"
        rows={2}
        error={fieldErrors.socialHandles}
      />
      <RolePicker fieldErrors={fieldErrors} />
      <TextareaField
        label="Why do you want to serve with Project Preserve Institute?"
        name="reason"
        rows={4}
        required
        error={fieldErrors.reason}
      />
      <TextareaField
        label="Relevant experience, skills, or background"
        name="experience"
        rows={3}
        error={fieldErrors.experience}
      />
      <TextareaField
        label="What does Matthew 5:13 mean to you?"
        name="verseMeaning"
        rows={3}
        required
        error={fieldErrors.verseMeaning}
      />
      <TextareaField
        label="Are there any questions you have about Project Preserve Institute?"
        name="questions"
        rows={2}
        error={fieldErrors.questions}
      />
      <CharacterStatement error={fieldErrors.affirmed} />
    </FormShell>
  );
};
