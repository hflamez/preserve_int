import type { Metadata } from 'next';
import { GiveHero, OtherWaysSection } from '@/features/give';

export const metadata: Metadata = {
  title: 'Give',
  description: 'Your giving trains believers, funds outreaches, and sends workers to share the Gospel.',
};

const GivePage = () => {
  return (
    <>
      <GiveHero />
      <OtherWaysSection />
    </>
  );
};

export default GivePage;
