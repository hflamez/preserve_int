'use server';

import { refresh } from 'next/cache';
import { z } from 'zod';
import { requiredLongText } from '@/core/submissions';
import { canSetStatus, testimonyStatuses, type Testimony, type TestimonyStatus } from '@/core/testimonies/testimony';
import { testimonyStore } from '@/core/testimonies/testimonyStore';
import { requireAdmin } from './session';

const statusChange = z.object({ ids: z.array(z.string()), status: z.enum(testimonyStatuses) });
const textChange = z.object({ id: z.string(), text: requiredLongText('Write the testimony.') });

const update = async (id: string, change: (testimony: Testimony) => Testimony): Promise<void> => {
  const testimony = await testimonyStore.find(id);
  if (testimony) await testimonyStore.save(change(testimony));
};

export const setTestimonyStatus = async (ids: string[], status: TestimonyStatus): Promise<void> => {
  await requireAdmin();
  const change = statusChange.parse({ ids, status });
  await Promise.all(
    change.ids.map((id) =>
      update(id, (testimony) =>
        canSetStatus(testimony, change.status)
          ? { ...testimony, status: change.status, isUnread: false }
          : testimony,
      ),
    ),
  );
  refresh();
};

export const saveTestimonyText = async (id: string, text: string): Promise<void> => {
  await requireAdmin();
  const change = textChange.parse({ id, text });
  await update(change.id, (testimony) => ({ ...testimony, text: change.text }));
  refresh();
};

export const markTestimoniesRead = async (): Promise<void> => {
  await requireAdmin();
  const testimonies = await testimonyStore.list();
  const unread = testimonies.filter(({ isUnread }) => isUnread);
  await Promise.all(unread.map(({ id }) => update(id, (testimony) => ({ ...testimony, isUnread: false }))));
  refresh();
};
