import type { Metadata } from 'next';
import { ContactSection } from '@/features/contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Ask about a training, a project, or partnering with Project Preserve Institute.',
};

const ContactPage = () => {
  return <ContactSection />;
};

export default ContactPage;
