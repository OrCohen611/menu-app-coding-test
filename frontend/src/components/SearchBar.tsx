'use client';

import { useMenu } from '@/contexts/MenuContext';

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useMenu();

  return (
    <input
      type="search"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Search items..."
      aria-label="Search menu items"
      className="w-full px-4 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
    />
  );
}
