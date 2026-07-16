'use client';

import { useMenu } from '@/contexts/MenuContext';
import CustomerMenuView from '@/components/CustomerMenuView';
import OwnerDashboard from '@/components/OwnerDashboard';

export default function MenuContainer() {
  const { isLoading, error, viewMode, setViewMode } = useMenu();

  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center py-16 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-emerald-500"></div>
        <p className="text-sm text-zinc-500 mt-4">Connecting to Phoenix server...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-50 dark:bg-rose-950/20 border-l-4 border-rose-500 p-4 rounded-lg my-6">
        <p className="text-rose-800 dark:text-rose-200 font-semibold">Error loading menu items:</p>
        <p className="text-rose-600 dark:text-rose-400 text-sm mt-1">{error.message || 'Something went wrong.'}</p>
        <p className="text-xs text-rose-500 mt-2 font-mono">
          Make sure your Phoenix server is running and the database is seeded.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* View Selector Tabs */}
      <div className="flex bg-white dark:bg-zinc-900 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800">
        <button
          onClick={() => setViewMode('customer')}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
            viewMode === 'customer'
              ? 'bg-emerald-500 text-white shadow-sm'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900'
          }`}
        >
          🍴 Customer View
        </button>
        <button
          onClick={() => setViewMode('owner')}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
            viewMode === 'owner'
              ? 'bg-emerald-500 text-white shadow-sm'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900'
          }`}
        >
          ⚙️ Restaurant Owner View
        </button>
      </div>

      {viewMode === 'customer' ? <CustomerMenuView /> : <OwnerDashboard />}
    </div>
  );
}
