import type { FC } from 'react';
import { cn } from '@/shared/lib/cn';
import { PlayIcon } from '@/shared/ui/icons';
import { Picture } from '@/shared/ui/Picture';
import { Tag } from '@/shared/ui/Typography';
import styles from './TestimonyCard.module.css';
import type { PublicTestimony } from './TestimonyCarousel';

type TestimonyCardProps = { testimony: PublicTestimony; onPlay: () => void };

const PLAY_ICON_SIZE = 28;

export const TestimonyCard: FC<TestimonyCardProps> = ({ testimony, onPlay }) => {
  const { quote, author, context, isFeatured, media } = testimony;

  return (
    <li data-spot className={styles.card}>
      {media && (
        <div className={styles.media}>
          <Picture src={media.image} alt="" minHeight={250} sizes="440px" className={styles.still} />
          <button type="button" className={styles.play} aria-label={`Play ${author}’s testimony`} onClick={onPlay}>
            <PlayIcon size={PLAY_ICON_SIZE} />
          </button>
        </div>
      )}
      <div className={cn(styles.body, !media && styles.written)}>
        <Tag>
          {isFeatured && 'Featured · '}
          {media ? 'Video' : 'Written'}
        </Tag>
        <blockquote className={styles.quote}>{quote}</blockquote>
        <p className={styles.author}>
          <b>{author}</b> · {context}
        </p>
      </div>
    </li>
  );
};
