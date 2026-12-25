import type { ComponentPropsWithoutRef, FC } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Typography.module.css';

type ParagraphProps = ComponentPropsWithoutRef<'p'>;

type HeadingProps = ComponentPropsWithoutRef<'h2'> & { size?: 'compact' | 'section' | 'display' };

type SectionHeadingProps = { eyebrow: string; title: string };

type VerseProps = ParagraphProps & { reference?: string };

export const Eyebrow: FC<ParagraphProps> = ({ className, ...rest }) => {
  return <p {...rest} className={cn(styles.eyebrow, className)} />;
};

export const Heading: FC<HeadingProps> = ({ size = 'section', className, children, ...rest }) => {
  return (
    <h2 {...rest} className={cn(styles[size], className)}>
      {children}
    </h2>
  );
};

export const SectionHeading: FC<SectionHeadingProps> = ({ eyebrow, title }) => {
  return (
    <div className={styles.sectionHeading}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading>{title}</Heading>
    </div>
  );
};

export const Lead: FC<ParagraphProps> = ({ className, ...rest }) => {
  return <p {...rest} className={cn(styles.lead, className)} />;
};

export const Verse: FC<VerseProps> = ({ reference, className, children, ...rest }) => {
  return (
    <p {...rest} className={cn(styles.verse, className)}>
      {children}
      {reference && (
        <>
          {' '}
          <span className={styles.reference}>{reference}</span>
        </>
      )}
    </p>
  );
};

export const Tag: FC<ComponentPropsWithoutRef<'span'>> = ({ className, ...rest }) => {
  return <span {...rest} className={cn(styles.tag, className)} />;
};
