import { AdvancedSearchInterface } from '@/components/search/AdvancedSearchInterface';

export const metadata = {
  title: 'Advanced Search | MindLedger',
  description: 'Powerful multi-dimensional search for the MindLedger ecosystem.',
};

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-slate-50/50">
      <AdvancedSearchInterface />
    </main>
  );
}
