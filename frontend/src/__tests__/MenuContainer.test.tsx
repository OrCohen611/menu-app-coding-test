import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { SWRConfig } from 'swr';
import MenuContainer from '@/components/MenuContainer';
import { MenuItem } from '@/types/menu';
import { MenuProvider } from '@/contexts/MenuContext';

// Mock data matching the database schema
const mockMenuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Truffle Parmesan Fries',
    description: 'Crispy hand-cut fries with truffle oil and parmesan.',
    price: 850,
    image_url: 'https://example.com/fries.jpg',
    category: 'Appetizers',
    dietary_attributes: ['vegetarian', 'gluten-free'],
    inserted_at: '2026-06-28T00:00:00Z',
    updated_at: '2026-06-28T00:00:00Z',
  },
  {
    id: 2,
    name: 'Classic Prime Beef Burger',
    description: 'Grass-fed beef patty on a brioche bun.',
    price: 1650,
    image_url: 'https://example.com/burger.jpg',
    category: 'Mains',
    dietary_attributes: [],
    inserted_at: '2026-06-28T00:00:00Z',
    updated_at: '2026-06-28T00:00:00Z',
  },
  {
    id: 3,
    name: 'Superfood Quinoa Bowl',
    description: 'Quinoa, roasted sweet potatoes, kale, and tahini.',
    price: 1450,
    image_url: 'https://example.com/quinoa.jpg',
    category: 'Mains',
    dietary_attributes: ['vegetarian', 'vegan', 'gluten-free', 'dairy-free'],
    inserted_at: '2026-06-28T00:00:00Z',
    updated_at: '2026-06-28T00:00:00Z',
  },
];

// Custom render helper to clear SWR cache and disable retries
const renderWithSWR = (ui: React.ReactElement) => {
  return render(
    <SWRConfig value={{ provider: () => new Map(), shouldRetryOnError: false }}>
      <MenuProvider>
        {ui}
      </MenuProvider>
    </SWRConfig>
  );
};

describe('MenuContainer Component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe('Loading and Error States', () => {
    it('renders loading state initially', async () => {
      // Mock fetch with a delayed response
      vi.spyOn(window, 'fetch').mockImplementation(() => 
        new Promise((resolve) => 
          setTimeout(() => 
            resolve({
              ok: true,
              json: async () => ({ data: mockMenuItems }),
            } as Response), 50
          )
        )
      );

      renderWithSWR(<MenuContainer />);
      
      expect(screen.getByText(/Connecting to Phoenix server.../i)).toBeInTheDocument();
    });

    it('fetches and displays menu items on success', async () => {
      vi.spyOn(window, 'fetch').mockResolvedValue({
        ok: true,
        json: async () => ({ data: mockMenuItems }),
      } as Response);

      renderWithSWR(<MenuContainer />);

      await waitFor(() => {
        expect(screen.queryByText(/Connecting to Phoenix/i)).not.toBeInTheDocument();
      });

      // Verifies mock menu items are loaded and rendered
      expect(screen.getByText('Truffle Parmesan Fries')).toBeInTheDocument();
      expect(screen.getByText('Classic Prime Beef Burger')).toBeInTheDocument();
      expect(screen.getByText('Superfood Quinoa Bowl')).toBeInTheDocument();
    });

    it('renders error state when fetch fails', async () => {
      vi.spyOn(window, 'fetch').mockRejectedValue(new Error('Network connection refused'));

      renderWithSWR(<MenuContainer />);

      await waitFor(() => {
        expect(screen.getByText(/Error loading menu items/i)).toBeInTheDocument();
      });
      expect(screen.getByText(/Network connection refused/i)).toBeInTheDocument();
    });
  });

  describe('Filtering and Search Functionality', () => {
    beforeEach(() => {
      vi.spyOn(window, 'fetch').mockResolvedValue({
        ok: true,
        json: async () => ({ data: mockMenuItems }),
      } as Response);
    });

    it('filters items by category tab when clicked', async () => {
      renderWithSWR(<MenuContainer />);

      await waitFor(() => {
        expect(screen.getByText('Truffle Parmesan Fries')).toBeInTheDocument();
      });

      // Click "Mains" category tab
      const mainsTab = screen.getByRole('button', { name: /^Mains$/i });
      fireEvent.click(mainsTab);

      // Appetizer should disappear, Mains should remain
      expect(screen.queryByText('Truffle Parmesan Fries')).not.toBeInTheDocument();
      expect(screen.getByText('Classic Prime Beef Burger')).toBeInTheDocument();
      expect(screen.getByText('Superfood Quinoa Bowl')).toBeInTheDocument();
    });

    it('filters items by search query matching name or description', async () => {
      renderWithSWR(<MenuContainer />);

      await waitFor(() => {
        expect(screen.getByText('Truffle Parmesan Fries')).toBeInTheDocument();
      });

      // Type "quinoa" in search bar
      const searchInput = screen.getByPlaceholderText(/Search items.../i);
      fireEvent.change(searchInput, { target: { value: 'quinoa' } });

      // Only Quinoa Bowl should display
      expect(screen.queryByText('Truffle Parmesan Fries')).not.toBeInTheDocument();
      expect(screen.queryByText('Classic Prime Beef Burger')).not.toBeInTheDocument();
      expect(screen.getByText('Superfood Quinoa Bowl')).toBeInTheDocument();
    });

    it('filters items by multiple dietary restrictions (logical AND)', async () => {
      renderWithSWR(<MenuContainer />);

      await waitFor(() => {
        expect(screen.getByText('Truffle Parmesan Fries')).toBeInTheDocument();
      });

      // Select "vegetarian" checkbox
      const vegetarianCheckbox = screen.getByLabelText(/vegetarian/i);
      fireEvent.click(vegetarianCheckbox);

      // "Classic Prime Beef Burger" should disappear (not vegetarian), others remain
      expect(screen.queryByText('Classic Prime Beef Burger')).not.toBeInTheDocument();
      expect(screen.getByText('Truffle Parmesan Fries')).toBeInTheDocument();
      expect(screen.getByText('Superfood Quinoa Bowl')).toBeInTheDocument();

      // Additionally select "vegan" checkbox
      const veganCheckbox = screen.getByLabelText(/vegan/i);
      fireEvent.click(veganCheckbox);

      // Now "Truffle Parmesan Fries" (only vegetarian + gluten-free) should disappear, only "Superfood Quinoa Bowl" remains
      expect(screen.queryByText('Truffle Parmesan Fries')).not.toBeInTheDocument();
      expect(screen.getByText('Superfood Quinoa Bowl')).toBeInTheDocument();
    });

    it('displays prices correctly formatted as currency', async () => {
      renderWithSWR(<MenuContainer />);

      await waitFor(() => {
        expect(screen.getByText('Truffle Parmesan Fries')).toBeInTheDocument();
      });

      // 850 cents -> $8.50, 1650 cents -> $16.50
      expect(screen.getByText('$8.50')).toBeInTheDocument();
      expect(screen.getByText('$16.50')).toBeInTheDocument();
    });
  });

  describe('Restaurant Owner View', () => {
    beforeEach(() => {
      vi.spyOn(window, 'fetch').mockResolvedValue({
        ok: true,
        json: async () => ({ data: mockMenuItems }),
      } as Response);
    });

    it('toggles to owner view and lists directory items with Edit/Delete buttons', async () => {
      renderWithSWR(<MenuContainer />);

      await waitFor(() => {
        expect(screen.getByText('Truffle Parmesan Fries')).toBeInTheDocument();
      });

      // Click "Restaurant Owner View" tab
      const ownerTab = screen.getByRole('button', { name: /Restaurant Owner View/i });
      fireEvent.click(ownerTab);

      // Verify form elements are shown
      expect(screen.getByText(/Add Menu Item/i)).toBeInTheDocument();
      expect(screen.getByLabelText('Item Name')).toBeInTheDocument();
      expect(screen.getByLabelText('Price ($ USD)')).toBeInTheDocument();
      expect(screen.getByLabelText('Description')).toBeInTheDocument();

      // Verify directory list items are shown
      expect(screen.getByText(/Menu Directory \(3 items\)/i)).toBeInTheDocument();
      
      // Verify edit and delete buttons are rendered
      const editButtons = screen.getAllByRole('button', { name: /Edit/i });
      const deleteButtons = screen.getAllByRole('button', { name: /Delete/i });
      expect(editButtons.length).toBe(3);
      expect(deleteButtons.length).toBe(3);
    });

    it('submits form to create a new item with correct headers', async () => {
      const fetchSpy = vi.spyOn(window, 'fetch').mockImplementation(async (url, init) => {
        if (init?.method === 'POST') {
          return {
            ok: true,
            json: async () => ({ data: { id: 4, name: 'New Cake', price: 950, category: 'Desserts', dietary_attributes: [] } }),
          } as Response;
        }
        return {
          ok: true,
          json: async () => ({ data: mockMenuItems }),
        } as Response;
      });

      renderWithSWR(<MenuContainer />);
      await waitFor(() => {
        expect(screen.getByText('Truffle Parmesan Fries')).toBeInTheDocument();
      });

      // Switch to Owner View
      fireEvent.click(screen.getByRole('button', { name: /Restaurant Owner View/i }));

      // Fill in the form
      fireEvent.change(screen.getByLabelText('Item Name'), { target: { value: 'New Cake' } });
      fireEvent.change(screen.getByLabelText('Price ($ USD)'), { target: { value: '9.50' } });
      fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Delicious chocolate cake.' } });
      fireEvent.change(screen.getByLabelText('Category'), { target: { value: 'Desserts' } });

      // Click submit
      fireEvent.click(screen.getByRole('button', { name: /Create Menu Item/i }));

      await waitFor(() => {
        expect(fetchSpy).toHaveBeenCalledWith(
          expect.stringContaining('/api/menu_items'),
          expect.objectContaining({
            method: 'POST',
            headers: expect.objectContaining({
              'Content-Type': 'application/json',
              'x-owner-token': 'owner-secret-token',
            }),
            body: expect.stringContaining('"price":950'),
          })
        );
      });
    });

    it('sends DELETE request with correct headers on delete confirmation', async () => {
      const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true);
      const fetchSpy = vi.spyOn(window, 'fetch').mockImplementation(async (url, init) => {
        if (init?.method === 'DELETE') {
          return {
            ok: true,
            json: async () => ({}),
          } as Response;
        }
        return {
          ok: true,
          json: async () => ({ data: mockMenuItems }),
        } as Response;
      });

      renderWithSWR(<MenuContainer />);
      await waitFor(() => {
        expect(screen.getByText('Truffle Parmesan Fries')).toBeInTheDocument();
      });

      // Switch to Owner View
      fireEvent.click(screen.getByRole('button', { name: /Restaurant Owner View/i }));

      // Click first delete button
      const deleteButtons = screen.getAllByRole('button', { name: /Delete/i });
      fireEvent.click(deleteButtons[0]);

      expect(confirmSpy).toHaveBeenCalled();
      await waitFor(() => {
        expect(fetchSpy).toHaveBeenCalledWith(
          expect.stringContaining('/api/menu_items/1'),
          expect.objectContaining({
            method: 'DELETE',
            headers: expect.objectContaining({
              'x-owner-token': 'owner-secret-token',
            }),
          })
        );
      });
    });
  });
});
