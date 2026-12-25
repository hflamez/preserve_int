'use client';

import { useEffect, useState, useTransition, type FC } from 'react';
import { canSetStatus, testimonyStatuses, type Testimony, type TestimonyStatus } from '@/core/testimonies/testimony';
import { BellIcon } from '@/shared/ui/icons';
import { markTestimoniesRead, setTestimonyStatus } from './testimonyActions';
import styles from './TestimonyDashboard.module.css';
import { TestimonyDrawer } from './TestimonyDrawer';
import { TestimonyFilterBar } from './TestimonyFilterBar';
import { matchesFilters, NO_FILTERS, statusLabels, type StatusFilter } from './testimonyFilters';
import { TestimonyTable } from './TestimonyTable';

type TestimonyDashboardProps = { testimonies: Testimony[] };

const TOAST_MS = 5000;
const NOTHING_SELECTED: ReadonlySet<string> = new Set();
const STATUS_FILTERS: StatusFilter[] = ['all', ...testimonyStatuses];

const BULK_ACTIONS: { status: TestimonyStatus; label: string }[] = [
  { status: 'approved', label: 'Approve' },
  { status: 'featured', label: 'Feature' },
  { status: 'rejected', label: 'Reject' },
];

export const TestimonyDashboard: FC<TestimonyDashboardProps> = ({ testimonies }) => {
  const [status, setStatus] = useState<StatusFilter>('pending');
  const [filters, setFilters] = useState(NO_FILTERS);
  const [selectedIds, setSelectedIds] = useState(NOTHING_SELECTED);
  const [openId, setOpenId] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  const withStatus = (filter: StatusFilter) =>
    filter === 'all' ? testimonies : testimonies.filter((testimony) => testimony.status === filter);

  const visible = withStatus(status).filter((testimony) => matchesFilters(testimony, filters));
  // Only what is on screen, so a bulk action never touches rows a filter has hidden.
  const selected = visible.filter(({ id }) => selectedIds.has(id));
  const openTestimony = testimonies.find(({ id }) => id === openId);
  const unreadCount = testimonies.filter(({ isUnread }) => isUnread).length;

  const run = (action: () => Promise<void>) =>
    startTransition(async () => {
      try {
        await action();
      } catch {
        setToast('That didn’t save. Check your connection and try again.');
      }
    });

  const showStatus = (nextStatus: StatusFilter) => {
    setStatus(nextStatus);
    setSelectedIds(NOTHING_SELECTED);
  };

  const select = (ids: string[], isSelected: boolean) => {
    const next = new Set(selectedIds);
    for (const id of ids) {
      if (isSelected) next.add(id);
      else next.delete(id);
    }
    setSelectedIds(next);
  };

  const applyToSelected = (nextStatus: TestimonyStatus) => {
    const blocked = selected.filter((testimony) => !canSetStatus(testimony, nextStatus));
    if (blocked.length > 0) {
      const names = blocked.map(({ name }) => name).join(', ');
      setToast(`Not published: ${names}. No permission to share was given.`);
    }
    run(() => setTestimonyStatus(selected.map(({ id }) => id), nextStatus));
    setSelectedIds(NOTHING_SELECTED);
  };

  const handleBellClick = () => {
    showStatus('pending');
    setFilters(NO_FILTERS);
    if (unreadCount > 0) run(markTestimoniesRead);
  };

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>Testimonies</h1>
        <button
          type="button"
          className={styles.bell}
          aria-label={`Notifications: ${unreadCount} new`}
          onClick={handleBellClick}
        >
          <BellIcon />
          {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
        </button>
      </div>
      <div role="group" aria-label="Filter by status" className={styles.statuses}>
        {STATUS_FILTERS.map((filter) => (
          <button key={filter} type="button" aria-pressed={filter === status} onClick={() => showStatus(filter)}>
            {filter === 'all' ? 'All' : statusLabels[filter]}
            <span>{withStatus(filter).length}</span>
          </button>
        ))}
      </div>
      <TestimonyFilterBar filters={filters} onChange={setFilters} />
      {selected.length > 0 && (
        <div className={styles.bulk}>
          <b>{selected.length} selected</b>
          {BULK_ACTIONS.map((action) => (
            <button
              key={action.status}
              type="button"
              disabled={isPending}
              onClick={() => applyToSelected(action.status)}
            >
              {action.label}
            </button>
          ))}
          <button type="button" className={styles.clear} onClick={() => setSelectedIds(NOTHING_SELECTED)}>
            Clear
          </button>
        </div>
      )}
      <TestimonyTable testimonies={visible} selectedIds={selectedIds} onSelect={select} onOpen={setOpenId} />
      <p className={styles.footnote}>
        Only approved and featured testimonies with permission show on the website. Featured ones are pinned first; the
        rest show newest first.
      </p>
      {openTestimony && (
        <TestimonyDrawer
          key={openTestimony.id}
          testimony={openTestimony}
          isPending={isPending}
          onSetStatus={(nextStatus) => run(() => setTestimonyStatus([openTestimony.id], nextStatus))}
          onClose={() => setOpenId(null)}
        />
      )}
      <p role="status" className={styles.toast}>
        {toast}
      </p>
    </>
  );
};
