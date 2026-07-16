export const CATEGORIES = ['Appetizers', 'Mains', 'Desserts', 'Drinks'] as const;
export type Category = (typeof CATEGORIES)[number];

export const ALL_CATEGORIES = 'All';

export const DIETARY_TAGS = ['vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'keto'] as const;
export type DietaryTag = (typeof DIETARY_TAGS)[number];

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// Matches the backend's default dev/test token (see backend/config/config.exs).
// In a real deployment this would come from an authenticated owner session, not a static env var.
export const OWNER_TOKEN = process.env.NEXT_PUBLIC_OWNER_TOKEN || 'owner-secret-token';

export const PLACEHOLDER_IMAGE = '/placeholder-dish.svg';
