import type { ComponentPropsWithoutRef, FC } from 'react';
import styles from './Form.module.css';

type CheckboxFieldProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'className'> & {
  label: string;
  error?: string;
};

export const CheckboxField: FC<CheckboxFieldProps> = ({ label, error, required, ...rest }) => {
  return (
    <div>
      <label className={styles.check}>
        <input {...rest} type="checkbox" required={required} aria-invalid={error ? true : undefined} />
        <span>
          {label}
          {required && ' *'}
        </span>
      </label>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
};
