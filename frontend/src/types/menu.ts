export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number; // In cents (e.g., 1050 for $10.50)
  image_url: string;
  category: string;
  dietary_attributes: string[];
  inserted_at: string;
  updated_at: string;
}

/** Shape of the owner's add/edit form fields. Price is a raw dollar string ("9.50") from the input. */
export interface MenuItemFormValues {
  name: string;
  description: string;
  price: string;
  image_url: string;
  category: string;
  dietary_attributes: string[];
}

/** Shape sent to the API — price converted to integer cents. */
export interface MenuItemPayload {
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  dietary_attributes: string[];
}

/** Ecto changeset validation errors, e.g. { "price": ["must be greater than 0"] }. */
export type ApiFieldErrors = Record<string, string[]>;
