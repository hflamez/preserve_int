'use client';

import Link from 'next/link';
import type { FC } from 'react';
import { routes } from '@/shared/config/routes';
import { PlusIcon } from '@/shared/ui/icons';
import styles from './RoleCard.module.css';
import type { Role } from './roles';
import { useRoleSelection } from './RoleSelection';

type RoleCardProps = { role: Role };

export const RoleCard: FC<RoleCardProps> = ({ role }) => {
  const { selectRole } = useRoleSelection();

  return (
    <details data-spot className={styles.role}>
      <summary className={styles.summary}>
        <h3 className={styles.name}>{role.name}</h3>
        <span className={styles.toggle}>
          <PlusIcon />
        </span>
      </summary>
      <div className={styles.body}>
        <div>
          <h4 className={styles.label}>Purpose</h4>
          <p>{role.purpose}</p>
          <Link href={routes.joinApplication} className={styles.apply} onClick={() => selectRole(role.id)}>
            Apply for this role →
          </Link>
        </div>
        <div>
          <h4 className={styles.label}>Key responsibilities</h4>
          <ul className={styles.responsibilities}>
            {role.responsibilities.map(({ title, text }) => (
              <li key={text}>
                {title && <b>{title}. </b>}
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </details>
  );
};
