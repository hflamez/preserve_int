import { Fragment, type CSSProperties, type FC } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './AnimatedHeading.module.css';

type AnimatedHeadingProps = { text: string; glow?: boolean; className?: string };

type LetterStyle = CSSProperties & { '--delay': string };

const START_DELAY_S = 0.1;
const LETTER_STAGGER_S = 0.035;

const letterStyle = (position: number): LetterStyle => ({
  '--delay': `${(START_DELAY_S + position * LETTER_STAGGER_S).toFixed(3)}s`,
});

/** Page title whose letters come into focus one by one. Screen readers get the plain text. */
export const AnimatedHeading: FC<AnimatedHeadingProps> = ({ text, glow = false, className }) => {
  const words = text.split(' ');

  return (
    <h1 className={cn(glow && styles.glow, className)}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          const lettersBefore = words.slice(0, wordIndex).join('').length;
          return (
            <Fragment key={wordIndex}>
              <span className={styles.word}>
                {[...word].map((letter, letterIndex) => (
                  <span key={letterIndex} className={styles.letter} style={letterStyle(lettersBefore + letterIndex)}>
                    {letter}
                  </span>
                ))}
              </span>{' '}
            </Fragment>
          );
        })}
      </span>
    </h1>
  );
};
