'use client';

import { useMenu } from '@/contexts/MenuContext';
import { ALL_CATEGORIES, CATEGORIES } from '@/lib/constants';

export default function CategoryTabs() {
  const { selectedCategory, setSelectedCategory } = useMenu();
  const tabs = [ALL_CATEGORIES, ...CATEGORIES];

  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
      {tabs.map((category) => {
        const isActive = category === selectedCategory;
        return (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            aria-pressed={isActive}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-full border transition-colors ${
              isActive
                ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-emerald-300'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
