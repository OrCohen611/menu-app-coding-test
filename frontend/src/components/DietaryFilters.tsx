'use client';

import { useMenu } from '@/contexts/MenuContext';
import { DietaryTag, DIETARY_TAGS } from '@/lib/constants';

function formatTagLabel(tag: DietaryTag): string {
  return tag
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('-');
}

export default function DietaryFilters() {
  const { selectedDiets, toggleDietFilter } = useMenu();

  return (
    <fieldset className="flex flex-wrap gap-x-4 gap-y-2">
      <legend className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5 w-full">
        Dietary restrictions
      </legend>
      {DIETARY_TAGS.map((tag) => {
        const inputId = `diet-filter-${tag}`;
        const isChecked = selectedDiets.includes(tag);
        return (
          <label
            key={tag}
            htmlFor={inputId}
            className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-full border cursor-pointer select-none shadow-sm transition-all duration-150 hover:shadow-md hover:-translate-y-0.5 ${
              isChecked
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-emerald-300'
            }`}
          >
            <input
              id={inputId}
              type="checkbox"
              checked={isChecked}
              onChange={() => toggleDietFilter(tag)}
              className="h-4 w-4 rounded border-zinc-300 dark:border-zinc-600 text-emerald-500 accent-emerald-500 cursor-pointer transition-shadow focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30"
            />
            {formatTagLabel(tag)}
          </label>
        );
      })}
    </fieldset>
  );
}
