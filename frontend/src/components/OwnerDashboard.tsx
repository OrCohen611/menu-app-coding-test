'use client';

import { useMenu } from '@/contexts/MenuContext';
import MenuItemForm from '@/components/MenuItemForm';
import MenuItemDirectory from '@/components/MenuItemDirectory';

export default function OwnerDashboard() {
  const { editingItem } = useMenu();

  return (
    <div className="w-full bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Restaurant Owner Dashboard</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Manage your menu items — create, edit, and delete entries. Changes appear on the customer menu instantly.
        </p>
      </div>
      <MenuItemForm key={editingItem ? `edit-${editingItem.id}` : 'create'} />
      <MenuItemDirectory />
    </div>
  );
}
