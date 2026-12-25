import type { Metadata } from 'next';
import { TrainingOverview, UpcomingTrainings } from '@/features/work';

export const metadata: Metadata = {
  title: 'Evangelism Training',
  description: 'Biblical teachings, practical workshops, and prayer that equip believers to share the Gospel.',
};

const EvangelismTrainingPage = () => {
  return (
    <>
      <TrainingOverview />
      <UpcomingTrainings />
    </>
  );
};

export default EvangelismTrainingPage;
