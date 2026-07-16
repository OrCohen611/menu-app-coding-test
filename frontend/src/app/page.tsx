import MenuContainer from "@/components/MenuContainer";
import { MenuProvider } from "@/contexts/MenuContext";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 text-white p-2 rounded-lg font-bold text-lg leading-none shadow-sm shadow-emerald-500/20">
              FS
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Fullstack Developer Test</h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Next.js & Elixir Phoenix</p>
            </div>
          </div>
          <div className="text-sm font-medium bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full border border-emerald-200/50 dark:border-emerald-800/30">
            Interactive Menu Task
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Instructions Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
                📋 Candidate Instructions
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                Welcome! Your task is to build an interactive food and beverage menu using Next.js and Elixir Phoenix. This panel is just a quick summary — see <code className="bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded text-zinc-700 dark:text-zinc-300">test.md</code> in the project root for the full task list, tech stack notes, and what we&apos;re evaluating.
              </p>

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">1. Fetch and Display Data</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Connect the frontend to the Elixir backend API endpoint <code className="bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded text-zinc-700 dark:text-zinc-300">/api/menu_items</code> and display the menu catalog via React Context (no prop-drilling).
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">2. Interactive Menu Features</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Implement search, category tabs (e.g. Appetizers, Mains, Desserts, Drinks), and responsive card designs with images and prices.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">3. Implement Diet Filters</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Allow filtering items by dietary restrictions (e.g., Vegan, Vegetarian, Gluten-Free, Keto). Support selecting multiple filters with strict AND logic.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">4. Backend Schema, Auth & Tests</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Add the missing Ecto migration and validations, protect write endpoints with an owner token, and get the automated test suite green.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50/50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-emerald-100 dark:border-zinc-800">
              <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-400 mb-2">💡 Tips for Success</h3>
              <ul className="text-xs text-emerald-700 dark:text-zinc-400 space-y-2 list-disc list-inside">
                <li>Create reusable, modular components.</li>
                <li>Design premium, interactive UI layouts.</li>
                <li>Write clean TypeScript type-safe structures.</li>
                <li>Ensure smooth transition animations.</li>
              </ul>
            </div>
          </div>

          {/* Interactive Component Column */}
          <div className="lg:col-span-2 space-y-6">
            <MenuProvider>
              <MenuContainer />
            </MenuProvider>
          </div>
        </div>
      </main>
    </div>
  );
}
