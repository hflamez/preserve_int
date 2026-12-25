import { createRecordStore } from '../storage/recordStore';
import { createSampleTestimonies } from './sampleTestimonies';
import type { Testimony } from './testimony';

/** Server only. Replace this one export to move testimonies to a database. */
export const testimonyStore = createRecordStore<Testimony>('testimonies', createSampleTestimonies);
