// First, so the cascade layers are declared before any component styles load.
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/motion.css';
import type { Metadata } from 'next';
import { Barlow_Condensed, Inter, Newsreader } from 'next/font/google';
import type { ReactNode } from 'react';
import { site } from '@/shared/config/site';
import { cn } from '@/shared/lib/cn';
import { PointerEffects } from '@/shared/motion/PointerEffects';
import { RouteCurtain } from '@/shared/motion/RouteCurtain';

const barlow = Barlow_Condensed({ subsets: ['latin'], weight: '700', variable: '--font-barlow' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const newsreader = Newsreader({ subsets: ['latin'], style: 'italic', variable: '--font-newsreader' });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.tagline,
};

type RootLayoutProps = { children: ReactNode };

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    // Browser extensions (Grammarly, wallets) add attributes to these two tags before React loads.
    <html
      suppressHydrationWarning
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(barlow.variable, inter.variable, newsreader.variable)}
    >
      <body suppressHydrationWarning>
        {children}
        <PointerEffects />
        <RouteCurtain />
      </body>
    </html>
  );
};

export default RootLayout;
