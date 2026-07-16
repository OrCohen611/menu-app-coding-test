'use client';

import { FormEvent, useState } from 'react';
import { useMenu } from '@/contexts/MenuContext';
import { MenuItem, MenuItemFormValues } from '@/types/menu';
import { CATEGORIES, DIETARY_TAGS } from '@/lib/constants';
import { centsToDollarsInput } from '@/lib/currency';

const EMPTY_FORM: MenuItemFormValues = {
  name: '',
  description: '',
  price: '',
  image_url: '',
  category: '',
  dietary_attributes: [],
};

function buildInitialValues(editingItem: MenuItem | null): MenuItemFormValues {
  if (!editingItem) return EMPTY_FORM;
  return {
    name: editingItem.name,
    description: editingItem.description,
    price: centsToDollarsInput(editingItem.price),
    image_url: editingItem.image_url,
    category: editingItem.category,
    dietary_attributes: editingItem.dietary_attributes,
  };
}

// Rendered with `key={editingItem?.id ?? 'create'}` by the parent so switching between
// create/edit (or between two items) remounts this form instead of syncing state via an effect.
export default function MenuItemForm() {
  const { editingItem, cancelEditing, formError, isSubmitting, createMenuItem, updateMenuItem } = useMenu();
  const [values, setValues] = useState<MenuItemFormValues>(() => buildInitialValues(editingItem));
  const isEditing = editingItem !== null;

  const updateField = <K extends keyof MenuItemFormValues>(field: K, value: MenuItemFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const toggleFormDiet = (tag: string) => {
    setValues((prev) => ({
      ...prev,
      dietary_attributes: prev.dietary_attributes.includes(tag)
        ? prev.dietary_attributes.filter((t) => t !== tag)
        : [...prev.dietary_attributes, tag],
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (isEditing && editingItem) {
      await updateMenuItem(editingItem.id, values);
    } else {
      const success = await createMenuItem(values);
      if (success) setValues(EMPTY_FORM);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-zinc-200 dark:border-zinc-800 p-5">
      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
        {isEditing ? 'Edit Menu Item' : 'Add Menu Item'}
      </h3>

      {formError && (
        <div className="rounded-lg border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 p-3 text-sm text-rose-700 dark:text-rose-300">
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="item-name" className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Item Name
          </label>
          <input
            id="item-name"
            type="text"
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="item-price" className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Price ($ USD)
          </label>
          <input
            id="item-price"
            type="number"
            step="0.01"
            min="0"
            value={values.price}
            onChange={(e) => updateField('price', e.target.value)}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1 sm:col-span-2">
          <label htmlFor="item-description" className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Description
          </label>
          <textarea
            id="item-description"
            value={values.description}
            onChange={(e) => updateField('description', e.target.value)}
            rows={2}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="item-category" className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Category
          </label>
          <select
            id="item-category"
            value={values.category}
            onChange={(e) => updateField('category', e.target.value)}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm"
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="item-image-url" className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Image URL
          </label>
          <input
            id="item-image-url"
            type="text"
            value={values.image_url}
            onChange={(e) => updateField('image_url', e.target.value)}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <fieldset className="flex flex-wrap gap-x-4 gap-y-2">
        <legend className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1 w-full">Dietary tags</legend>
        {DIETARY_TAGS.map((tag) => {
          const inputId = `item-diet-${tag}`;
          return (
            <label
              key={tag}
              htmlFor={inputId}
              className="flex items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300 cursor-pointer select-none"
            >
              <input
                id={inputId}
                type="checkbox"
                checked={values.dietary_attributes.includes(tag)}
                onChange={() => toggleFormDiet(tag)}
                className="h-4 w-4 rounded border-zinc-300 text-emerald-500 focus:ring-emerald-500/50"
              />
              {tag}
            </label>
          );
        })}
      </fieldset>

      <div className="flex items-center gap-2 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-600 disabled:opacity-60"
        >
          {isEditing ? 'Update Menu Item' : 'Create Menu Item'}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={cancelEditing}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
