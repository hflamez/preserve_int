import type { ComponentPropsWithoutRef, FC } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Section.module.css';

type DivProps = ComponentPropsWithoutRef<'div'>;

type SectionProps = ComponentPropsWithoutRef<'section'> & {
  background?: 'parchment' | 'sand' | 'forest';
  flushTop?: boolean;
};

type SplitProps = DivProps & { align?: 'center' | 'start' };

export const Container: FC<DivProps> = ({ className, ...rest }) => {
  return <div {...rest} className={cn(styles.container, className)} />;
};

/** A full-bleed band. Its background decides the tone every nested component inherits. */
export const Section: FC<SectionProps> = ({
  background = 'parchment',
  flushTop = false,
  className,
  children,
  ...rest
}) => {
  return (
    <section
      {...rest}
      data-tone={background === 'forest' ? 'dark' : 'light'}
      className={cn(
        styles.section,
        background !== 'parchment' && styles[background],
        flushTop && styles.flushTop,
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
};

export const Stack: FC<DivProps> = ({ className, ...rest }) => {
  return <div {...rest} className={cn(styles.stack, className)} />;
};

/** Two columns that wrap when they get narrow. */
export const Split: FC<SplitProps> = ({ align = 'center', className, ...rest }) => {
  return <div {...rest} className={cn(styles.split, align === 'start' && styles.alignStart, className)} />;
};

export const Column: FC<DivProps> = ({ className, ...rest }) => {
  return <div {...rest} className={cn(styles.column, className)} />;
};

export const Row: FC<DivProps> = ({ className, ...rest }) => {
  return <div {...rest} className={cn(styles.row, className)} />;
};
