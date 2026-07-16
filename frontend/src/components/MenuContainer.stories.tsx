import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { within, userEvent } from 'storybook/test';
import { SWRConfig } from 'swr';
import MenuContainer from './MenuContainer';
import { MenuProvider } from '../contexts/MenuContext';
import { MenuItem } from '../types/menu';

const mockMenuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Truffle Parmesan Fries',
    description: 'Crispy double-cooked hand-cut fries, white truffle oil, grated parmesan, fresh parsley, served with garlic aioli.',
    price: 850,
    image_url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600',
    category: 'Appetizers',
    dietary_attributes: ['vegetarian', 'gluten-free'],
    inserted_at: '2026-06-28T00:00:00Z',
    updated_at: '2026-06-28T00:00:00Z',
  },
  {
    id: 2,
    name: 'Avocado Toast',
    description: 'Toasted sourdough bread, smashed fresh Hass avocados, cherry tomatoes, microgreens, chia seeds, lemon zest drizzle.',
    price: 1100,
    image_url: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600',
    category: 'Appetizers',
    dietary_attributes: ['vegetarian', 'vegan', 'dairy-free'],
    inserted_at: '2026-06-28T00:00:00Z',
    updated_at: '2026-06-28T00:00:00Z',
  },
  {
    id: 3,
    name: 'Classic Prime Beef Burger',
    description: '8oz grass-fed beef patty, sharp cheddar cheese, butter lettuce, heirloom tomato, house pickle, brioche bun, served with fries.',
    price: 1650,
    image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    category: 'Mains',
    dietary_attributes: [],
    inserted_at: '2026-06-28T00:00:00Z',
    updated_at: '2026-06-28T00:00:00Z',
  },
];

// Small helpers to build a mock `window.fetch` for each story's loader.
const jsonResponse = (data: unknown) =>
  (async () => ({ ok: true, json: async () => data })) as unknown as typeof fetch;

const neverResolvingFetch = (() => new Promise<Response>(() => {})) as unknown as typeof fetch;

const rejectingFetch = (() => Promise.reject(new Error('Network connection refused'))) as unknown as typeof fetch;

const meta: Meta<typeof MenuContainer> = {
  title: 'Components/MenuContainer',
  component: MenuContainer,
  decorators: [
    (Story) => (
      <SWRConfig value={{ provider: () => new Map(), shouldRetryOnError: false }}>
        <MenuProvider>
          <div className="max-w-3xl mx-auto p-6 bg-zinc-50 dark:bg-zinc-950 min-h-screen">
            <Story />
          </div>
        </MenuProvider>
      </SWRConfig>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MenuContainer>;

// Loading state — fetch never resolves, so the loading spinner stays visible.
export const Loading: Story = {
  loaders: [
    async () => {
      window.fetch = neverResolvingFetch;
      return {};
    },
  ],
};

// Success state — fetch resolves with the mock catalog, rendered in the Customer view.
export const Success: Story = {
  loaders: [
    async () => {
      window.fetch = jsonResponse({ data: mockMenuItems });
      return {};
    },
  ],
};

// Error state — fetch rejects, so the friendly error fallback is shown.
export const ErrorState: Story = {
  loaders: [
    async () => {
      window.fetch = rejectingFetch;
      return {};
    },
  ],
};

// Owner view — same successful fetch, but switched to the management dashboard.
export const OwnerView: Story = {
  loaders: Success.loaders,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ownerTab = await canvas.findByRole('button', { name: /Restaurant Owner View/i });
    await userEvent.click(ownerTab);
  },
};
