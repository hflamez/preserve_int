'use server';

import { z } from 'zod';
import {
  emailAddress,
  readTexts,
  requiredText,
  resolveGateway,
  submitForm,
  type FormDefinition,
} from '@/core/submissions';

const berlinApplicationForm: FormDefinition = {
  kind: 'berlin-application',
  schema: z.object({
    firstName: requiredText('Enter your first name.'),
    lastName: requiredText('Enter your last name.'),
    email: emailAddress(),
    phone: requiredText('Enter your phone number.'),
  }),
  read: (formData) => readTexts(formData, ['firstName', 'lastName', 'email', 'phone']),
};

export const submitBerlinApplication = async (formData: FormData) =>
  submitForm(berlinApplicationForm, formData, resolveGateway());
