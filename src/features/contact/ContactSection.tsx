import type { FC } from 'react';
import { site } from '@/shared/config/site';
import { SocialLink } from '@/shared/layout/SocialLink';
import { AnimatedHeading } from '@/shared/motion/AnimatedHeading';
import { Column, Section, Split } from '@/shared/ui/Section';
import { Eyebrow, Lead } from '@/shared/ui/Typography';
import { ContactForm } from './ContactForm';
import styles from './ContactSection.module.css';

export const ContactSection: FC = () => {
  return (
    <Section>
      <Split align="start">
        <Column>
          <Eyebrow className="rise">Contact</Eyebrow>
          <AnimatedHeading text="Let’s talk." className={styles.title} />
          <Lead className="rise rise-2">
            Questions about a training, a project, or partnering with us? Send a message and a team member will get
            back to you!
          </Lead>
          <div className={styles.follow}>
            <p className={styles.followLabel}>Follow</p>
            <p className={styles.networks}>
              {site.socialProfiles.map(({ network, url }) => (
                <SocialLink key={network} url={url}>
                  {network}
                </SocialLink>
              ))}
            </p>
          </div>
        </Column>
        <div className="rise rise-3">
          <ContactForm />
        </div>
      </Split>
    </Section>
  );
};
