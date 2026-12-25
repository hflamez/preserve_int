import { useId, type ComponentPropsWithoutRef, type FC, type ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Form.module.css';

type FieldLook = {
  label: string;
  hint?: string;
  error?: string;
  /** Spans the whole form width. */
  full?: boolean;
};

type ControlProps = { id: string; 'aria-invalid'?: true; 'aria-describedby'?: string };

type FieldProps = FieldLook & { required?: boolean; children: (control: ControlProps) => ReactNode };

type InputFieldProps = FieldLook & ComponentPropsWithoutRef<'input'>;
type TextareaFieldProps = FieldLook & ComponentPropsWithoutRef<'textarea'>;
type SelectFieldProps = FieldLook &
  ComponentPropsWithoutRef<'select'> & {
    options: readonly string[];
    /** Text to show for an option, when it differs from its value. */
    optionLabels?: Partial<Record<string, string>>;
    placeholder?: string;
  };

const Field: FC<FieldProps> = ({ label, hint, error, full = false, required, children }) => {
  const id = useId();
  const hintId = hint && `${id}-hint`;
  const errorId = error && `${id}-error`;

  return (
    <div className={cn(styles.field, full && styles.full)}>
      <label htmlFor={id}>
        {label}
        {required && ' *'}
      </label>
      {hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
      {children({
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': cn(hintId, errorId) || undefined,
      })}
      {error && (
        <span id={errorId} className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
};

export const InputField: FC<InputFieldProps> = ({ label, hint, error, full, required, type = 'text', ...rest }) => {
  return (
    <Field label={label} hint={hint} error={error} full={full} required={required}>
      {(control) => <input {...rest} {...control} type={type} required={required} />}
    </Field>
  );
};

export const TextareaField: FC<TextareaFieldProps> = ({ label, hint, error, full = true, required, ...rest }) => {
  return (
    <Field label={label} hint={hint} error={error} full={full} required={required}>
      {(control) => <textarea {...rest} {...control} required={required} />}
    </Field>
  );
};

export const SelectField: FC<SelectFieldProps> = ({
  label,
  hint,
  error,
  full,
  required,
  options,
  optionLabels,
  placeholder,
  ...rest
}) => {
  return (
    <Field label={label} hint={hint} error={error} full={full} required={required}>
      {(control) => (
        <select {...rest} {...control} required={required}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option} value={option}>
              {optionLabels?.[option] ?? option}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
};
