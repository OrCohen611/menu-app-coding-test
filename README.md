# Fullstack Developer Coding Test: Interactive Menu

This repository contains the starter code for a Fullstack Developer coding test. The application is split into a **Next.js frontend** and an **Elixir Phoenix backend**, with a **PostgreSQL database**.

## 🚀 Quick Start with Docker Compose

The easiest way to get everything up and running is using Docker Compose. This starts PostgreSQL, builds the backend (runs migrations and seeds the database), and starts the Next.js development server.

1. Make sure you have [Docker](https://www.docker.com/) installed and running.
2. Run the following command in the root directory:
   ```bash
   docker compose up --build
   ```
3. Once fully booted, open your browser and navigate to:
   - **Frontend:** [http://localhost:3000](http://localhost:3000)
   - **Backend API Endpoint:** [http://localhost:4000/api/menu_items](http://localhost:4000/api/menu_items)

---

## 🛠️ Project Structure

- **`backend/`**: Elixir Phoenix API application using Ecto and PostgreSQL.
  - API endpoint: `/api/menu_items` returning a list of menu items.
  - Data seeding configuration located in `backend/priv/repo/seeds.exs`.
- **`frontend/`**: Next.js App Router project using TypeScript and Tailwind CSS.
  - Main view: `frontend/src/app/page.tsx`.
  - Your workspace: `frontend/src/components/MenuContainer.tsx`.
  - Type definitions: `frontend/src/types/menu.ts`.

---

## 🎯 Candidate Tasks

Please refer to the [test.md](test.md) file in the root of the repository for the detailed coding test requirements, architectural tasks, and authentication guidelines. 

The starter files contain stubs and comments pointing to what needs to be implemented. Your progress can be tracked by running the automated unit and integration tests as described below.

---

## 🧪 Testing & Storybook (Optional but Recommended)

This project includes pre-configured testing setups and Storybook stories to help you build and verify your work.

### 1. Running Storybook
Storybook allows you to develop and inspect your components in isolation.
- **Start Storybook**: Run `npm run storybook` inside the `frontend/` directory.
- Open [http://localhost:6006](http://localhost:6006) to view the `MenuContainer` rendered under **Loading**, **Success** (with mock catalog data), and **Error** states.

### 2. Running Automated Tests

#### Frontend Tests (Vitest & React Testing Library)
Unit tests are configured to verify component behavior.
- **Run Unit Tests**: Run `npx vitest run` inside the `frontend/` directory.
- **Tasks**: Check `frontend/src/__tests__/MenuContainer.test.tsx`. The tests are fully written against the *finished* feature, so most of them will fail against the starter stub — that's expected. Implementing the interactive menu features should make them pass one by one.

#### Backend Tests (Phoenix ExUnit)
Integrations and unit database tests are fully configured.
- **Run Tests via Docker**: Run `docker compose run --rm -e MIX_ENV=test backend mix test` from the root directory.
- **Run Tests Locally**: Run `MIX_ENV=test mix test` inside the `backend/` directory.

---

## 💻 Manual Setup (Running Outside Docker)

If you prefer to run the applications locally on your machine, follow these steps:

### Backend Setup (Elixir/Phoenix)
1. Ensure Erlang/OTP and Elixir are installed (versions specified in `.tool-versions`).
2. Install dependencies:
   ```bash
   cd backend
   mix deps.get
   ```
3. Set up and seed your local PostgreSQL database:
   ```bash
   mix ecto.setup
   ```
4. Start the server:
   ```bash
   mix phx.server
   ```

### Frontend Setup (Next.js)
1. Ensure Node.js (v20+) is installed.
2. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Access the frontend at [http://localhost:3000](http://localhost:3000).

---

## 💡 Evaluation Criteria

- **Functional Correctness:** Does the menu fetch data correctly? Do multiple filters compile and filter correctly?
- **UI/UX Design:** Is the application polished and delightful to use?
- **Code Quality:** Is your code modular, readable, and properly typed (TypeScript)?
- **Git Hygiene:** Use clear, descriptive commits.
