import { byNewest, type Testimony } from '@/core/testimonies/testimony';
import { testimonyStore } from '@/core/testimonies/testimonyStore';
import { requireAdmin } from './session';

/** Includes private details, so it checks access itself. */
export const getTestimonies = async (): Promise<Testimony[]> => {
  await requireAdmin();
  const testimonies = await testimonyStore.list();
  return testimonies.sort(byNewest);
};
