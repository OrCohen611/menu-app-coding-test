'use client';

import { useMenu } from '@/contexts/MenuContext';
import CategoryTabs from '@/components/CategoryTabs';
import SearchBar from '@/components/SearchBar';
import DietaryFilters from '@/components/DietaryFilters';
import MenuItemCard from '@/components/MenuItemCard';

export default function CustomerMenuView() {
  const { filteredItems } = useMenu();

  return (
    <div className="w-full bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 space-y-6">
      <div className="space-y-4">
        <SearchBar />
        <CategoryTabs />
        <DietaryFilters />
      </div>

      {filteredItems.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">No menu items match your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
