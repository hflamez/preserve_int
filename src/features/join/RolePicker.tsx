'use client';

import type { FC } from 'react';
import type { FieldErrors } from '@/core/submissions';
import { TextareaField } from '@/shared/forms/Field';
import styles from './RolePicker.module.css';
import { roles } from './roles';
import { useRoleSelection } from './RoleSelection';

type RolePickerProps = { fieldErrors: FieldErrors };

export const RolePicker: FC<RolePickerProps> = ({ fieldErrors }) => {
  const { selectedIds, toggleRole } = useRoleSelection();

  return (
    <fieldset className={styles.picker}>
      <legend className={styles.legend}>
        Area(s) of interest * <span className={styles.hint}>Choose all that apply</span>
      </legend>
      <div className={styles.chips}>
        {roles.map(({ id, name }) => (
          <label key={id} className={styles.chip}>
            <input
              type="checkbox"
              name="roles"
              value={id}
              checked={selectedIds.has(id)}
              onChange={() => toggleRole(id)}
              aria-invalid={fieldErrors.roles ? true : undefined}
              className="visually-hidden"
            />
            {name}
          </label>
        ))}
      </div>
      {fieldErrors.roles && <p className={styles.error}>{fieldErrors.roles}</p>}
      {/* Hidden rather than unmounted, so an answer survives deselecting and reselecting its role. */}
      {roles.map(({ id, name }) => (
        <div key={id} hidden={!selectedIds.has(id)}>
          <TextareaField
            label={`Why do you want to apply to the ${name} role?`}
            name={`motivations.${id}`}
            rows={3}
            required
            error={fieldErrors[`motivations.${id}`]}
          />
        </div>
      ))}
    </fieldset>
  );
};
