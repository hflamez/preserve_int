'use server';

import { z } from 'zod';
import {
  emailAddress,
  readTexts,
  requiredLongText,
  requiredText,
  resolveGateway,
  submitForm,
  type FormDefinition,
} from '@/core/submissions';
import { contactTopics } from './content';

const contactForm: FormDefinition = {
  kind: 'contact',
  schema: z.object({
    name: requiredText('Enter your name.'),
    email: emailAddress(),
    topic: z.enum(contactTopics, 'Choose a topic.'),
    message: requiredLongText('Write a message.'),
  }),
  read: (formData) => readTexts(formData, ['name', 'email', 'topic', 'message']),
};

export const submitContactMessage = async (formData: FormData) =>
  submitForm(contactForm, formData, resolveGateway());
