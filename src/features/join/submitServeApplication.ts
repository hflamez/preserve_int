'use server';

import { z } from 'zod';
import {
  emailAddress,
  optionalLongText,
  optionalText,
  readText,
  readTexts,
  requiredLongText,
  requiredText,
  resolveGateway,
  submitForm,
  type FormDefinition,
} from '@/core/submissions';
import { countries } from './countries';
import { roles } from './roles';

const MIN_AGE = 13;
const MAX_AGE = 120;
const AGE_MESSAGE = `Enter an age between ${MIN_AGE} and ${MAX_AGE}.`;

const TEXT_FIELDS = [
  'firstName',
  'lastName',
  'email',
  'phone',
  'city',
  'state',
  'country',
  'age',
  'church',
  'socialHandles',
  'reason',
  'experience',
  'verseMeaning',
  'questions',
] as const;

const readRoleIds = (formData: FormData): string[] => {
  const submitted = formData.getAll('roles');
  return roles.map(({ id }) => id).filter((id) => submitted.includes(id));
};

const serveApplicationForm: FormDefinition = {
  kind: 'serve-application',
  schema: z.object({
    firstName: requiredText('Enter your first name.'),
    lastName: requiredText('Enter your last name.'),
    email: emailAddress(),
    phone: requiredText('Enter your phone number.'),
    city: requiredText('Enter your city.'),
    state: optionalText(),
    country: z.enum(countries, 'Select your country.'),
    age: z.coerce.number(AGE_MESSAGE).int(AGE_MESSAGE).min(MIN_AGE, AGE_MESSAGE).max(MAX_AGE, AGE_MESSAGE),
    church: optionalText(),
    socialHandles: optionalLongText(),
    roles: z.array(z.string()).min(1, 'Choose at least one area of interest.'),
    motivations: z.record(z.string(), requiredLongText('Tell us why you’d like this role.')),
    reason: requiredLongText('Tell us why you want to serve.'),
    experience: optionalLongText(),
    verseMeaning: requiredLongText('Share what this verse means to you.'),
    questions: optionalLongText(),
    affirmed: z.literal(true, 'Please affirm the Character Statement to apply.'),
  }),
  read: (formData) => {
    const roleIds = readRoleIds(formData);
    return {
      ...readTexts(formData, TEXT_FIELDS),
      roles: roleIds,
      motivations: Object.fromEntries(roleIds.map((id) => [id, readText(formData, `motivations.${id}`)])),
      affirmed: formData.has('affirmed'),
    };
  },
};

export const submitServeApplication = async (formData: FormData) =>
  submitForm(serveApplicationForm, formData, resolveGateway());
