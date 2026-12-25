import type { ChangeEvent, FC } from 'react';
import { testimonySources } from '@/core/testimonies/testimony';
import type { TestimonyFilters } from './testimonyFilters';
import styles from './TestimonyFilterBar.module.css';

type TestimonyFilterBarProps = { filters: TestimonyFilters; onChange: (filters: TestimonyFilters) => void };

export const TestimonyFilterBar: FC<TestimonyFilterBarProps> = ({ filters, onChange }) => {
  const bind = (name: keyof TestimonyFilters) => ({
    value: filters[name],
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      onChange({ ...filters, [name]: event.target.value }),
  });

  return (
    <div role="search" className={styles.filters}>
      <label>
        Type
        <select {...bind('type')}>
          <option value="">All types</option>
          <option value="written">Written</option>
          <option value="video">Video</option>
        </select>
      </label>
      <label>
        Source
        <select {...bind('source')}>
          <option value="">All sources</option>
          {testimonySources.map((source) => (
            <option key={source}>{source}</option>
          ))}
        </select>
      </label>
      <label>
        Permission
        <select {...bind('permission')}>
          <option value="">Any</option>
          <option value="yes">Permission given</option>
          <option value="no">No permission</option>
        </select>
      </label>
      <label>
        From
        <input type="date" {...bind('from')} />
      </label>
      <label>
        To
        <input type="date" {...bind('to')} />
      </label>
      <label className={styles.search}>
        Search
        <input type="search" placeholder="Name, email or words in the testimony" {...bind('search')} />
      </label>
    </div>
  );
};
