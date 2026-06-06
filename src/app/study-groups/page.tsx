import type { Metadata } from 'next';
import StudyGroupsPage from '../pages/StudyGroups';

export const metadata: Metadata = {
  title: 'Study Groups | MindLedger',
  description:
    'Create and collaborate in study groups with discussions, resources, and challenges.',
};

export default function Page() {
  return <StudyGroupsPage />;
}
