'use client';

import React, { createContext, useContext, useMemo, useState } from 'react';
import useSWR from 'swr';
import { MenuItem, MenuItemFormValues, MenuItemPayload } from '@/types/menu';
import { API_URL, ALL_CATEGORIES, OWNER_TOKEN } from '@/lib/constants';
import { dollarsToCents } from '@/lib/currency';

type ViewMode = 'customer' | 'owner';

interface MenuContextType {
  // Data + fetch state
  menuItems: MenuItem[];
  filteredItems: MenuItem[];
  isLoading: boolean;
  error: Error | undefined;

  // View
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  // Filters
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedDiets: string[];
  toggleDietFilter: (tag: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Owner form / CRUD
  editingItem: MenuItem | null;
  startEditing: (item: MenuItem) => void;
  cancelEditing: () => void;
  formError: string | null;
  isSubmitting: boolean;
  createMenuItem: (values: MenuItemFormValues) => Promise<boolean>;
  updateMenuItem: (id: number, values: MenuItemFormValues) => Promise<boolean>;
  deleteMenuItem: (id: number) => Promise<boolean>;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

const fetcher = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch menu items');
  }
  const result = await response.json();
  return result.data || [];
};

function toPayload(values: MenuItemFormValues): MenuItemPayload {
  return {
    name: values.name.trim(),
    description: values.description.trim(),
    price: dollarsToCents(values.price),
    image_url: values.image_url.trim(),
    category: values.category,
    dietary_attributes: values.dietary_attributes,
  };
}

function validateForm(values: MenuItemFormValues): string | null {
  if (!values.name.trim()) return 'Name is required.';
  if (!values.description.trim()) return 'Description is required.';
  if (!values.category) return 'Category is required.';
  const cents = dollarsToCents(values.price);
  if (Number.isNaN(cents) || cents <= 0) return 'Price must be a number greater than $0.00.';
  return null;
}

async function parseApiError(response: Response, fallback: string): Promise<string> {
  try {
    const body = await response.json();
    if (body?.errors && typeof body.errors === 'object') {
      return Object.entries(body.errors as Record<string, string[]>)
        .map(([field, messages]) => `${field} ${messages.join(', ')}`)
        .join('; ');
    }
    if (typeof body?.error === 'string') return body.error;
  } catch {
    // Response had no JSON body — fall back below.
  }
  return fallback;
}

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const { data: menuItems = [], error, isLoading, mutate } = useSWR<MenuItem[]>(
    `${API_URL}/menu_items`,
    fetcher
  );

  const [viewMode, setViewMode] = useState<ViewMode>('customer');
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORIES);
  const [selectedDiets, setSelectedDiets] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return menuItems.filter((item) => {
      if (selectedCategory !== ALL_CATEGORIES && item.category !== selectedCategory) {
        return false;
      }

      if (selectedDiets.length > 0) {
        const attributes = item.dietary_attributes ?? [];
        const matchesAllDiets = selectedDiets.every((tag) => attributes.includes(tag));
        if (!matchesAllDiets) return false;
      }

      if (query) {
        const matchesQuery =
          item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      return true;
    });
  }, [menuItems, selectedCategory, selectedDiets, searchQuery]);

  const toggleDietFilter = (tag: string) => {
    setSelectedDiets((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const startEditing = (item: MenuItem) => {
    setFormError(null);
    setEditingItem(item);
  };

  const cancelEditing = () => {
    setFormError(null);
    setEditingItem(null);
  };

  const createMenuItem = async (values: MenuItemFormValues): Promise<boolean> => {
    const validationError = validateForm(values);
    if (validationError) {
      setFormError(validationError);
      return false;
    }

    setIsSubmitting(true);
    setFormError(null);
    try {
      const response = await fetch(`${API_URL}/menu_items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-owner-token': OWNER_TOKEN },
        body: JSON.stringify({ menu_item: toPayload(values) }),
      });

      if (!response.ok) {
        setFormError(await parseApiError(response, 'Could not create the menu item.'));
        return false;
      }

      await mutate();
      return true;
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not create the menu item.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateMenuItem = async (id: number, values: MenuItemFormValues): Promise<boolean> => {
    const validationError = validateForm(values);
    if (validationError) {
      setFormError(validationError);
      return false;
    }

    setIsSubmitting(true);
    setFormError(null);
    try {
      const response = await fetch(`${API_URL}/menu_items/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-owner-token': OWNER_TOKEN },
        body: JSON.stringify({ menu_item: toPayload(values) }),
      });

      if (!response.ok) {
        setFormError(await parseApiError(response, 'Could not update the menu item.'));
        return false;
      }

      await mutate();
      setEditingItem(null);
      return true;
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not update the menu item.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteMenuItem = async (id: number): Promise<boolean> => {
    setFormError(null);
    try {
      const response = await fetch(`${API_URL}/menu_items/${id}`, {
        method: 'DELETE',
        headers: { 'x-owner-token': OWNER_TOKEN },
      });

      if (!response.ok) {
        setFormError('Could not delete the menu item.');
        return false;
      }

      await mutate();
      if (editingItem?.id === id) setEditingItem(null);
      return true;
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not delete the menu item.');
      return false;
    }
  };

  const value: MenuContextType = {
    menuItems,
    filteredItems,
    isLoading,
    error,
    viewMode,
    setViewMode,
    selectedCategory,
    setSelectedCategory,
    selectedDiets,
    toggleDietFilter,
    searchQuery,
    setSearchQuery,
    editingItem,
    startEditing,
    cancelEditing,
    formError,
    isSubmitting,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
  };

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
}
