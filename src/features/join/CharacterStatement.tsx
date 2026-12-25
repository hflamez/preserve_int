import type { FC } from 'react';
import { CheckboxField } from '@/shared/forms/CheckboxField';
import styles from './CharacterStatement.module.css';
import { characterStatement } from './content';

type CharacterStatementProps = { error?: string };

export const CharacterStatement: FC<CharacterStatementProps> = ({ error }) => {
  return (
    <div className={styles.statement}>
      <h3 className={styles.title}>Project Preserve’s Character Statement</h3>
      <p className={styles.text}>{characterStatement}</p>
      <CheckboxField
        label="I affirm the Character Statement and understand that all roles are volunteer and unpaid."
        name="affirmed"
        required
        error={error}
      />
    </div>
  );
};
