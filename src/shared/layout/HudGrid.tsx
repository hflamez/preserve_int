import type { FC } from 'react';
import styles from './HudGrid.module.css';

export const HudGrid: FC = () => {
  return <div className={styles.grid} aria-hidden="true" />;
};
