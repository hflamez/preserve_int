import type { FC } from 'react';
import { marqueeWords } from './content';
import styles from './Marquee.module.css';

/** Even, so the loop from 0 to -50% is seamless; enough copies to outrun wide screens. */
const COPIES = 8;

export const Marquee: FC = () => {
  const words = Array.from({ length: COPIES }, () => marqueeWords).flat();

  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        {words.map((word, index) => (
          <span key={index} className={styles.word}>
            {word}
          </span>
        ))}
      </div>
    </div>
  );
};
