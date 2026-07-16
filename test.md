# Fullstack Developer Coding Test: Interactive Menu Application

Welcome! This coding challenge evaluates your engineering fundamentals across a React frontend and an Elixir Phoenix backend.

You don't need prior experience with Elixir or Phoenix — the tasks are scoped so you can learn the basics as you go. We care more about how you approach a problem, structure your code, and use the tools available than about getting every detail perfect.

We recommend spending **3 to 4 hours** on this task. If you get stuck on something for a long time, write a short note about where you got stuck and what you tried in `SUBMISSION.md` and move on — partial, well-reasoned progress is better than a blocked afternoon.

---

## 🎯 Objectives

By the end of this test, we'd like to see that you can:

1. **Manage shared state in React cleanly** — search, category filters, and dietary filters should be driven from one place (e.g. React Context) rather than passed down through many layers of props.
2. **Build a working CRUD flow end-to-end** — from a form in the browser, through an authenticated API call, into a Postgres row, and back.
3. **Handle the unhappy paths, not just the happy path** — a failed fetch, an invalid form submission, or a broken image URL should never crash the page or leave the user confused.
4. **Make a safe, additive schema change** — add a column to a table that "already shipped" without touching the original migration.
5. **Add basic write protection** — separate endpoints that just read data from endpoints that change it, and gate the latter behind a simple token check.
6. **Leave behind work you can prove works** — get the provided automated tests passing, and use Storybook to show your component in its different states.
7. **Design like this has to hold up under real load** — the seed data is 11 items, but treat the backend as if it needs to serve a much larger catalog and a lot more traffic than that. There's no single "correct" architecture here — we're interested in what you reach for and why.

We're not expecting a distributed-systems thesis — we're looking for clean fundamentals, good judgment, and how you reason about a real (if small) full-stack feature as it might need to grow.

---

## 🤖 Using AI Tools

Use whatever tools you'd normally use to write code — Copilot, ChatGPT, Claude, Cursor, whatever. We're not pretending that's not how software gets written, and we're not trying to detect or ban it.

What we will do instead:
- **Ask you to modify your own code live.** In the follow-up interview, we'll ask you to open your submission, unaided, and make a small, specific change on the spot (e.g. "add a fifth category" or "flip this filter from AND to OR"). This is the main thing we're evaluating — not whether a tool helped you write it, but whether you understand it well enough to change it under light pressure.
- **Ask you to defend one decision.** Your `SUBMISSION.md` should include 2-3 sentences on a choice you made that you'd be comfortable defending in a code review (e.g. why you validated where you did, why you structured your Context the way you did). Answer in terms of *your* code, not a general textbook explanation.
- **Grade understanding over green checkmarks.** All tests passing with no ability to explain the implementation will score worse than most tests passing with a clear, specific explanation of what's left and why.

None of the tasks below are secret, and there's nothing wrong with getting AI help on the mechanical parts. What isn't outsourceable is being able to stand behind what you submit.

---

## 🛠️ Technology Stack Explained

You don't need to be an expert in any of these going in — here's what each one does and why it's in this project, so the tasks below make sense in context.

### Backend
- **Elixir** — the programming language the backend is written in. If you've used JavaScript/TypeScript before, the biggest adjustment is that Elixir is functional (no mutation, no classes) and everything is built around pattern matching. Don't worry about writing idiomatic Elixir on your first try — working, readable code is what matters.
- **Phoenix** — the web framework (comparable to Express or Rails) that gives you routing, controllers, and JSON rendering. You'll mainly touch the **router** (`router.ex`, deciding which requests go where) and **Plugs** (small, composable pieces of request-handling middleware — used here for the owner-token check in Task 6).
- **Ecto** — the database library for Elixir. Three concepts you'll use directly:
  - **Migrations** — versioned, ordered scripts that change the database schema (Task 5).
  - **Schemas** — Elixir structs that map to a database table's columns.
  - **Changesets** — the pipeline that casts incoming params and validates them (e.g. "price must be > 0") *before* anything touches the database.
- **PostgreSQL** — the relational database, already wired up via Docker Compose. All menu items live here.

### Frontend
- **Next.js (App Router)** — the React framework serving the app, using file-based routing under `src/app`.
- **TypeScript** — adds static types on top of JavaScript. Please avoid `any` — if you're not sure how to type something, ask yourself what shape the data actually has and start from there.
- **Tailwind CSS** — utility-class styling; you'll style directly in JSX via class names rather than separate CSS files.
- **SWR** (`stale-while-revalidate`) — a data-fetching library from Vercel that handles loading/error state and caching for you. You `fetch` once via a hook, and call `mutate()` to tell SWR "the data changed, go refresh it" after a create/update/delete.

### Testing & Tooling
- **Vitest + React Testing Library** — the frontend test runner. Tests render your component and interact with it the way a user would (clicking, typing), then assert on what's visible on screen.
- **ExUnit** — Elixir's built-in test framework, used for the backend unit and controller tests.
- **Storybook** — a tool for viewing one component in isolation, in each of its different states (loading/success/error), without running the whole app.
- **Docker Compose** — starts Postgres, the Phoenix backend, and the Next.js frontend together with one command.

---

## 🚀 Getting Started

The easiest way to boot the complete stack (Database, API, and Frontend) is via Docker Compose:
```bash
docker compose up --build
```
This command automatically runs database setup, seeds mock menu items, and boots the servers.
- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:4000/api/menu_items](http://localhost:4000/api/menu_items)

*(If you prefer manual setup, refer to the root `README.md` for instructions)*

---

## 📋 Tasks & Specifications

### 1. State Management & Component Architecture (React)
- **Centralized State**: Design and implement a client-side state layer (e.g. React Context, or a custom hook + provider) to coordinate menu item data, search queries, active category selection, and dietary filters.
- **Clean Architecture**: Have the UI components read state and handlers from your central store rather than passing the same props down through several layers.
- **Graceful UI Fallbacks**:
  - Catch API fetch errors and display a friendly, non-blocking message instead of a blank/broken page.
  - **Graceful Image Fallback**: Implement an image component that catches loading errors (e.g. a broken `image_url`) and swaps in a default placeholder image automatically.

### 2. Data Fetching with SWR
- **Fetching**: Use SWR (already installed) to fetch the menu list from the backend, and drive your loading/error UI from its returned state.
- **Keep the UI in sync**: After a successful create/update/delete, call SWR's `mutate()` so the list reflects the change without a full page reload.

### 3. Interactive Catalog (Customer View)
- **Category Tabs**: Filter items by category.
- **Diet Filters**: Multiple checkbox selections. The filters must support strict logical **AND** filtering (e.g. show items that are *both* `vegetarian` AND `gluten-free`).
  - *Note*: one seeded item (the burger) has **no** dietary tags at all — an empty array, not a missing field. Make sure your filtering logic handles that case (it should simply disappear once any diet filter is checked, not throw or render blank).
- **Search**: Instantly filter menu items by name or description as the user types.

### 4. Admin Management (Owner View)
- Implement a view toggle allowing users to switch between the **Customer View** and the **Restaurant Owner View**.
- In the **Owner View**, build a management dashboard:
  - Show a list of all items with options to Edit (loads item values into the form) and Delete.
  - Provide a form to add new items or edit existing item fields (Name, Description, Price, Category, Image URL, and Dietary tags).
  - *Note*: Prices are stored on the backend in integer cents. The frontend must convert decimal dollar values (e.g. `12.50`) to cents when sending data to the API, and format cent values back to a friendly currency string for display.

### 5. Backend Database Schema & Migration Fixes (Elixir/Ecto)
- **Migration & Schema**: Implement the Ecto migration and schema for the menu items table (`name`, `description`, `price`, `image_url`, `category`).
- **Schema Discrepancy & Fix**:
  - The initial migration is missing the dietary tags column.
  - To simulate a real-world database lifecycle, **do not modify the initial migration** to fix this. Instead, generate and apply a **new** migration that alters the table to add `dietary_attributes` (an array of strings).
- **Ecto Schema Validations**: Add changeset validations:
  - Price must be greater than `0`.
  - Category must be one of the permitted categories (`Appetizers`, `Mains`, `Desserts`, `Drinks`).

### 6. Security & Route Protection
- **API Authorization**: Protect the menu-modifying endpoints (POST, PUT, DELETE) using a custom check — e.g. a secret owner token expected in a request header.
- **Route Pipelines**: Split your routes so read operations (GET) stay public while write operations run through a separate, protected pipeline.
- **Frontend Integration**: Send the owner token from the client's Owner View dashboard on every write request.

### 7. Automated Testing & Storybook
- **Vitest Unit Tests**: Get all unit tests inside `frontend/src/__tests__/MenuContainer.test.tsx` compiling and passing.
- **Storybook Stories**: Complete the stories in `MenuContainer.stories.tsx` to preview the Loading, Success, and Error states under both Customer and Owner views.

---

## ⛔ Frozen Files & Automated Grading

To prevent cheating and maintain a uniform grading standard, the following files are **frozen** and must not be modified. Any changes to these files will be discarded during evaluation. Your code must satisfy their interfaces out of the box:
- `backend/lib/backend_web/controllers/menu_item_controller.ex` (locked routing controller)
- `frontend/src/__tests__/MenuContainer.test.tsx` (locked Vitest frontend test suite)
- `backend/test/backend/menu_test.exs` (locked Ecto context unit tests)
- `backend/test/backend_web/controllers/menu_item_controller_test.exs` (locked controller security integration tests)

---

## 🎯 What We Are Evaluating

1. **State Management**: How cleanly you manage filters, search inputs, and view/selection state in React.
2. **Component Architecture**: How you break the UI into smaller, single-responsibility components.
3. **TypeScript Usage**: Reasonably strict, type-safe code; avoid `any`.
4. **Test-Passing Rigor**: Getting the automated test suite green (19 backend tests, 10 frontend tests).
5. **Code Style**: Readable, well-formatted, self-explanatory code.
6. **Git Hygiene**: A handful of clear, atomic commits telling the story of how you built the feature — not one giant commit at the end.
7. **Scalability Thinking**: Whether your design would hold up under a lot more data and traffic than the seed set — open-ended, no single expected answer, and not something the automated tests check for.

---

## 📤 Submission Deliverables

When finished, please provide:
1. A brief `SUBMISSION.md` file summarizing:
   - What features you implemented (and anything you didn't get to, with a note on why).
   - One decision you made along the way that you'd defend in a code review (see "Using AI Tools" above) — a couple of sentences, specific to your code.
   - How to run and verify your work.
2. A ZIP file of the repository (excluding `node_modules`, `.next`, `deps`, and `_build` folders) OR a link to a private Git repository.
