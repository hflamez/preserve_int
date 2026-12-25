import type { Metadata } from 'next';
import { ProjectPreserveOverview } from '@/features/work';

export const metadata: Metadata = {
  title: 'Project Preserve',
  description: 'Our annual 1–2 week international outreach, partnering with local believers in a host nation.',
};

const ProjectPreservePage = () => {
  return <ProjectPreserveOverview />;
};

export default ProjectPreservePage;
