# Submission: Interactive Menu Application

A full-stack CRUD menu builder — Next.js (App Router, TypeScript, Tailwind) on the frontend, Elixir/Phoenix + Ecto + PostgreSQL on the backend, wired together through a token-protected JSON API.

---

## 1. What Was Implemented

### Backend (Elixir / Phoenix / Ecto)

- **Schema & migrations** — `menu_items` table (`name`, `description`, `price`, `image_url`, `category`) created in the initial migration. The `dietary_attributes` column (string array) was **not** back-filled into that migration; instead it was added via a second, additive migration (`add_dietary_attributes_to_menu_items`), matching how a schema change would actually ship against a table that's already in production.
- **Changeset validations** — `price` must be greater than `0`; `category` must be one of `Appetizers`, `Mains`, `Desserts`, `Drinks`. Both are enforced in `Backend.Menu.MenuItem.changeset/2` and surfaced to callers as structured `422` responses.
- **Route protection** — the router splits `GET /api/menu_items` (public) from `POST` / `PUT` / `DELETE` (protected). Writes run through a `RequireOwnerToken` plug that checks an `x-owner-token` header against a configured secret and halts with `401` if it's missing or wrong.
- **Tests** — `mix test` → **19/19 passing**, covering the Ecto context, changeset validations, and controller-level security (rejecting unauthenticated writes).

### Frontend (Next.js / TypeScript / Tailwind / SWR)

- **Centralized state (`MenuContext` + `useMenu()`)** — a single provider owns the SWR fetch, search/category/diet filter state, view mode, the item being edited, and every CRUD handler. Components read from `useMenu()` directly instead of receiving the same props threaded through multiple layers.
- **Customer view** — category tabs, an instant name/description search, and dietary-restriction checkboxes that combine with strict logical **AND** (e.g. `vegetarian` + `vegan` narrows to items with both tags). Items with an empty `dietary_attributes` array (the seeded burger) correctly disappear the moment any diet filter is active, rather than throwing or rendering blank.
- **Owner dashboard** — a view toggle switches between Customer and Owner. The Owner view lists every item with Edit/Delete actions and a single form that handles both create and edit. Dollar input (`"9.50"`) is converted to integer cents (`950`) before it's sent to the API; stored cents are formatted back to `"$9.50"` for display.
- **Graceful failure handling** — a failed catalog fetch renders a friendly inline message instead of a blank page; a broken `image_url` is caught by an `<img onError>` handler and swapped for a local placeholder SVG; failed create/update/delete calls surface the backend's changeset errors (e.g. `"price must be greater than 0"`) inline on the form instead of failing silently.
- **Testing & Storybook** — `frontend/src/__tests__/MenuContainer.test.tsx` → **10/10 passing** (locked file, unmodified). `MenuContainer.stories.tsx` covers Loading, Success, and Error states via Storybook `loaders` that mock `window.fetch`, plus an `OwnerView` story that drives into the management dashboard via a `play` function.

### Not Implemented / Known Gaps

- **Server-side pagination and filtering.** The catalog list endpoint returns the full table and all filtering happens client-side in `MenuContext`. This is fine at the seeded scale (11 items) but is the first thing I'd change for a larger catalog — see the scalability note below.
- **Owner authentication is a static shared token**, not a real login/session. That's what the spec asks for ("a simple token check"), but it's not something I'd ship to production as-is.

---

## 2. Architectural Decision I'd Defend

**Decision:** Filtering (search, category, dietary tags) happens entirely client-side, against the full item list already held in `MenuContext`, computed once via a memoized `filteredItems` derived from `menuItems` + the active filters (`frontend/src/contexts/MenuContext.tsx`).

**Why:** At 11 seeded items, round-tripping every keystroke or checkbox click to the server would add latency and complexity (debouncing, query-param serialization, loading states per filter change) for no real benefit — the entire catalog fits comfortably in memory and a `useMemo` recomputes in microseconds. It also keeps the public `GET /api/menu_items` endpoint trivially cacheable, since it always returns the same payload regardless of what any individual customer is filtering by.

**Where I'd change it:** This decision is explicitly scoped to the current data size, not a claim that it scales. If the catalog grew to the "much larger, much more traffic" scenario the assignment asks us to design for, I'd move filtering server-side — `category`, `dietary_attributes` (GIN-indexed), and a trigram or full-text index on `name`/`description` — and paginate the response (cursor-based, since owners will be actively inserting/deleting rows). The client-side shape wouldn't need to change much: `MenuContext` would swap its `useMemo` filter for query params passed into the SWR key (e.g. `` `${API_URL}/menu_items?category=Mains&diet=vegan` ``), and SWR's key-based caching keeps working the same way. I'd defend keeping the simpler version now because building the paginated/indexed version against 11 rows would be speculative complexity with no way to validate it's actually correct.

---

## 3. How to Run and Verify

### Run everything with Docker Compose (recommended)

```bash
docker compose up --build
```

This starts Postgres, runs backend migrations + seeds, and boots both servers:

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:4000/api/menu_items](http://localhost:4000/api/menu_items)

The owner token used by the frontend (`owner-secret-token`) matches the backend's dev/test default in `backend/config/config.exs`, so write actions from the Owner Dashboard work out of the box.

### Run the test suites

```bash
# Backend — 19 tests
docker compose run --rm -e MIX_ENV=test backend mix test

# Frontend — 10 tests
cd frontend
npm install
npx vitest run
```

### Manually verify the feature set

1. Open [http://localhost:3000](http://localhost:3000) — the catalog loads via SWR from the Phoenix API.
2. In the **Customer View**: search for an item by name/description, click between category tabs, and combine dietary checkboxes (e.g. `vegetarian` + `vegan`) to confirm AND-filtering narrows the list correctly.
3. Switch to **Restaurant Owner View**: create a new item (dollar price is converted to cents on submit), click **Edit** on an existing item to load it back into the form, and **Delete** an item (with a confirmation prompt) — the customer catalog updates immediately via SWR's `mutate()`, no page reload.
4. Try an invalid write (e.g. price `0`, or stop the backend container) to see the inline error handling rather than a crash.
5. Run `npm run storybook` inside `frontend/` and open `Components/MenuContainer` to inspect the Loading, Success, Error, and Owner-view states in isolation.
