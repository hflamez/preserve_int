import type { FC } from 'react';
import type { Testimony } from '@/core/testimonies/testimony';
import { cn } from '@/shared/lib/cn';
import { StatusPill } from './StatusPill';
import { formatDay } from './testimonyFilters';
import styles from './TestimonyTable.module.css';

type TestimonyTableProps = {
  testimonies: Testimony[];
  selectedIds: ReadonlySet<string>;
  onSelect: (ids: string[], isSelected: boolean) => void;
  onOpen: (id: string) => void;
};

const COLUMNS = ['Submitter', 'Testimony', 'Type', 'Source', 'Submitted', 'Permission', 'Status'];

export const TestimonyTable: FC<TestimonyTableProps> = ({ testimonies, selectedIds, onSelect, onOpen }) => {
  const isAllSelected = testimonies.length > 0 && testimonies.every(({ id }) => selectedIds.has(id));

  return (
    <div className={styles.frame}>
      <table>
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                aria-label="Select all"
                checked={isAllSelected}
                onChange={(event) =>
                  onSelect(
                    testimonies.map(({ id }) => id),
                    event.target.checked,
                  )
                }
              />
            </th>
            {COLUMNS.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {testimonies.map((testimony) => {
            const { id, name, email, isAnonymous, text, video, source, hasPermission, status, isUnread } = testimony;
            return (
              // The name is a real button; the row click only makes the target bigger.
              <tr key={id} className={cn(isUnread && styles.unread)} onClick={() => onOpen(id)}>
                <td onClick={(event) => event.stopPropagation()}>
                  <input
                    type="checkbox"
                    aria-label={`Select ${name}`}
                    checked={selectedIds.has(id)}
                    onChange={(event) => onSelect([id], event.target.checked)}
                  />
                </td>
                <td>
                  <button type="button" className={styles.name}>
                    {name}
                    {isAnonymous && <span> (anonymous)</span>}
                  </button>
                  <span className={styles.email}>{email}</span>
                </td>
                <td>
                  <p className={styles.excerpt}>{text}</p>
                </td>
                <td>{video ? 'Video' : 'Written'}</td>
                <td>{source}</td>
                <td className={styles.date}>{formatDay(testimony)}</td>
                <td className={hasPermission ? styles.given : styles.notGiven}>
                  {hasPermission ? 'Given' : 'Not given'}
                </td>
                <td>
                  <StatusPill status={status} />
                </td>
              </tr>
            );
          })}
          {testimonies.length === 0 && (
            <tr className={styles.empty}>
              <td colSpan={COLUMNS.length + 1}>No testimonies match these filters.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
