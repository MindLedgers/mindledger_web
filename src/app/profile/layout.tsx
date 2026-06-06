import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Profile | MindLedger',
  description: 'Manage your MindLedger profile, preferences, and account settings.',
  openGraph: {
    title: 'Profile | MindLedger',
    description: 'Manage your MindLedger profile and account settings.',
    type: 'profile',
  },
  twitter: {
    card: 'summary',
    title: 'Profile | MindLedger',
    description: 'Manage your MindLedger profile and account settings.',
  },
};

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
