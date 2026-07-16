import { MenuItem } from '@/types/menu';
import { formatCurrency } from '@/lib/currency';
import MenuItemImage from '@/components/MenuItemImage';

export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
      <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <MenuItemImage src={item.image_url} alt={item.name} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{item.name}</h3>
          <span className="whitespace-nowrap font-semibold text-emerald-600 dark:text-emerald-400">
            {formatCurrency(item.price)}
          </span>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.description}</p>
        {item.dietary_attributes.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {item.dietary_attributes.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
