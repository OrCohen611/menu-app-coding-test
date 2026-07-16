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
        return (
          <label
            key={tag}
            htmlFor={inputId}
            className="flex items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300 cursor-pointer select-none"
          >
            <input
              id={inputId}
              type="checkbox"
              checked={selectedDiets.includes(tag)}
              onChange={() => toggleDietFilter(tag)}
              className="h-4 w-4 rounded border-zinc-300 text-emerald-500 focus:ring-emerald-500/50"
            />
            {formatTagLabel(tag)}
          </label>
        );
      })}
    </fieldset>
  );
}
